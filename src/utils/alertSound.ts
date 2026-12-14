import { AlertSoundId } from '../types';

type AudioContextConstructor = new () => AudioContext;

export interface AlertSoundPreset {
  id: AlertSoundId;
  emoji: string;
  labelKey: string;
  descKey: string;
}

export const ALERT_SOUND_PRESETS: AlertSoundPreset[] = [
  {
    id: 'station_chime',
    emoji: '🚃',
    labelKey: 'sound.stationChime.name',
    descKey: 'sound.stationChime.desc',
  },
  {
    id: 'gentle_bell',
    emoji: '🔔',
    labelKey: 'sound.gentleBell.name',
    descKey: 'sound.gentleBell.desc',
  },
  {
    id: 'retro_8bit',
    emoji: '👾',
    labelKey: 'sound.retro8bit.name',
    descKey: 'sound.retro8bit.desc',
  },
  {
    id: 'sea_breeze',
    emoji: '🌊',
    labelKey: 'sound.seaBreeze.name',
    descKey: 'sound.seaBreeze.desc',
  },
  {
    id: 'double_beep',
    emoji: '⏰',
    labelKey: 'sound.doubleBeep.name',
    descKey: 'sound.doubleBeep.desc',
  },
];

export function isValidAlertSoundId(value: string | null): value is AlertSoundId {
  return (
    value === 'station_chime' ||
    value === 'gentle_bell' ||
    value === 'retro_8bit' ||
    value === 'sea_breeze' ||
    value === 'double_beep'
  );
}

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (sharedCtx) return sharedCtx;

  const win = window as unknown as {
    AudioContext?: AudioContextConstructor;
    webkitAudioContext?: AudioContextConstructor;
  };
  const Ctor = win.AudioContext || win.webkitAudioContext;
  if (!Ctor) return null;

  try {
    sharedCtx = new Ctor();
    return sharedCtx;
  } catch {
    return null;
  }
}

export async function unlockAlertAudio(): Promise<boolean> {
  const ctx = getAudioContext();
  if (!ctx) return false;

  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      return false;
    }
  }
  return ctx.state === 'running';
}

function scheduleTone(
  ctx: AudioContext,
  masterGain: GainNode,
  freq: number,
  startTime: number,
  durationSec: number,
  options?: {
    wave?: OscillatorType;
    harmonicWave?: OscillatorType;
    harmonicMult?: number;
    harmonicLevel?: number;
    peakGain?: number;
    attackSec?: number;
  }
): void {
  const wave = options?.wave ?? 'triangle';
  const harmonicWave = options?.harmonicWave ?? 'sawtooth';
  const harmonicMult = options?.harmonicMult ?? 2;
  const harmonicLevel = options?.harmonicLevel ?? 0.22;
  const peakGain = options?.peakGain ?? 0.34;
  const attackSec = options?.attackSec ?? 0.008;

  const osc = ctx.createOscillator();
  const noteGain = ctx.createGain();

  osc.type = wave;
  osc.frequency.setValueAtTime(freq, startTime);

  noteGain.gain.setValueAtTime(0.0001, startTime);
  noteGain.gain.exponentialRampToValueAtTime(peakGain, startTime + attackSec);
  noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

  osc.connect(noteGain);

  if (harmonicLevel > 0) {
    const harmonic = ctx.createOscillator();
    const harmonicGain = ctx.createGain();
    harmonic.type = harmonicWave;
    harmonic.frequency.setValueAtTime(freq * harmonicMult, startTime);
    harmonicGain.gain.setValueAtTime(harmonicLevel, startTime);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    harmonic.start(startTime);
    harmonic.stop(startTime + durationSec + 0.02);
  }

  noteGain.connect(masterGain);

  osc.start(startTime);
  osc.stop(startTime + durationSec + 0.02);
}

/**
 * Urgent JR-departure-melody hurry-up chime (fast rising arpeggio + insistent closing pulses)
 */
function playStationChime(ctx: AudioContext, masterGain: GainNode, t0: number, isTest: boolean): void {
  const opts = { wave: 'triangle' as OscillatorType, harmonicMult: 2, harmonicLevel: 0.24, peakGain: 0.34 };

  // Fast hurry-up departure phrase
  scheduleTone(ctx, masterGain, 659.25, t0 + 0.0, 0.1, opts);
  scheduleTone(ctx, masterGain, 783.99, t0 + 0.09, 0.1, opts);
  scheduleTone(ctx, masterGain, 1046.5, t0 + 0.18, 0.12, opts);
  scheduleTone(ctx, masterGain, 1318.51, t0 + 0.28, 0.14, { ...opts, peakGain: 0.38 });

  // Urgent repeating high pulse ("hurry to platform!")
  scheduleTone(ctx, masterGain, 1046.5, t0 + 0.44, 0.09, opts);
  scheduleTone(ctx, masterGain, 1318.51, t0 + 0.54, 0.18, { ...opts, peakGain: 0.4 });

  if (!isTest) {
    // Second faster burst
    scheduleTone(ctx, masterGain, 783.99, t0 + 0.82, 0.09, opts);
    scheduleTone(ctx, masterGain, 1046.5, t0 + 0.91, 0.09, opts);
    scheduleTone(ctx, masterGain, 1318.51, t0 + 1.0, 0.11, { ...opts, peakGain: 0.4 });
    scheduleTone(ctx, masterGain, 1567.98, t0 + 1.11, 0.14, { ...opts, peakGain: 0.42 });

    // Final rapid triple ring
    scheduleTone(ctx, masterGain, 1567.98, t0 + 1.35, 0.09, { ...opts, peakGain: 0.4 });
    scheduleTone(ctx, masterGain, 1567.98, t0 + 1.46, 0.09, { ...opts, peakGain: 0.4 });
    scheduleTone(ctx, masterGain, 1567.98, t0 + 1.57, 0.26, { ...opts, peakGain: 0.42 });
  }
}

/**
 * Rapid, insistent bell chime (like a closing-door / hurry-up station bell)
 */
function playGentleBell(ctx: AudioContext, masterGain: GainNode, t0: number, isTest: boolean): void {
  const bellOpts = {
    wave: 'sine' as OscillatorType,
    harmonicWave: 'triangle' as OscillatorType,
    harmonicMult: 3,
    harmonicLevel: 0.18,
    attackSec: 0.006,
    peakGain: 0.34,
  };

  // Brisk triple-bell ring
  scheduleTone(ctx, masterGain, 1174.66, t0 + 0.0, 0.14, bellOpts);
  scheduleTone(ctx, masterGain, 1396.91, t0 + 0.11, 0.14, bellOpts);
  scheduleTone(ctx, masterGain, 1567.98, t0 + 0.22, 0.18, { ...bellOpts, peakGain: 0.36 });
  scheduleTone(ctx, masterGain, 1567.98, t0 + 0.38, 0.2, { ...bellOpts, peakGain: 0.38 });

  if (!isTest) {
    // Accelerating urgent bell repeat
    scheduleTone(ctx, masterGain, 1174.66, t0 + 0.7, 0.12, bellOpts);
    scheduleTone(ctx, masterGain, 1396.91, t0 + 0.8, 0.12, bellOpts);
    scheduleTone(ctx, masterGain, 1567.98, t0 + 0.9, 0.13, { ...bellOpts, peakGain: 0.38 });
    scheduleTone(ctx, masterGain, 1760.0, t0 + 1.03, 0.14, { ...bellOpts, peakGain: 0.4 });
    scheduleTone(ctx, masterGain, 1760.0, t0 + 1.18, 0.14, { ...bellOpts, peakGain: 0.4 });
    scheduleTone(ctx, masterGain, 1760.0, t0 + 1.33, 0.32, { ...bellOpts, peakGain: 0.42 });
  }
}

/**
 * High-speed arcade/RPG "low time!" hurry-up alarm
 */
function playRetro8bit(ctx: AudioContext, masterGain: GainNode, t0: number, isTest: boolean): void {
  const retroOpts = {
    wave: 'square' as OscillatorType,
    harmonicLevel: 0,
    attackSec: 0.004,
    peakGain: 0.18,
  };

  // Classic "time running out" frantic chromatic/arpeggio rush
  scheduleTone(ctx, masterGain, 880.0, t0 + 0.0, 0.075, retroOpts);
  scheduleTone(ctx, masterGain, 1046.5, t0 + 0.07, 0.075, retroOpts);
  scheduleTone(ctx, masterGain, 1318.51, t0 + 0.14, 0.075, retroOpts);
  scheduleTone(ctx, masterGain, 1567.98, t0 + 0.21, 0.09, { ...retroOpts, peakGain: 0.2 });
  scheduleTone(ctx, masterGain, 1318.51, t0 + 0.31, 0.075, retroOpts);
  scheduleTone(ctx, masterGain, 1760.0, t0 + 0.39, 0.16, { ...retroOpts, peakGain: 0.21 });

  if (!isTest) {
    // Urgent alternating siren bursts
    const burst2 = t0 + 0.66;
    scheduleTone(ctx, masterGain, 1174.66, burst2 + 0.0, 0.07, retroOpts);
    scheduleTone(ctx, masterGain, 1567.98, burst2 + 0.07, 0.07, retroOpts);
    scheduleTone(ctx, masterGain, 1174.66, burst2 + 0.14, 0.07, retroOpts);
    scheduleTone(ctx, masterGain, 1567.98, burst2 + 0.21, 0.07, retroOpts);
    scheduleTone(ctx, masterGain, 1318.51, burst2 + 0.29, 0.07, retroOpts);
    scheduleTone(ctx, masterGain, 1760.0, burst2 + 0.37, 0.07, { ...retroOpts, peakGain: 0.21 });
    scheduleTone(ctx, masterGain, 1760.0, burst2 + 0.46, 0.07, { ...retroOpts, peakGain: 0.21 });
    scheduleTone(ctx, masterGain, 2093.0, burst2 + 0.55, 0.24, { ...retroOpts, peakGain: 0.22 });
  }
}

/**
 * Brisk, urgent coastal rhythm chime (fast rising rush + repeated high cues)
 */
function playSeaBreeze(ctx: AudioContext, masterGain: GainNode, t0: number, isTest: boolean): void {
  const breezeOpts = {
    wave: 'triangle' as OscillatorType,
    harmonicWave: 'sine' as OscillatorType,
    harmonicMult: 2,
    harmonicLevel: 0.22,
    attackSec: 0.008,
    peakGain: 0.32,
  };

  scheduleTone(ctx, masterGain, 739.99, t0 + 0.0, 0.11, breezeOpts);
  scheduleTone(ctx, masterGain, 880.0, t0 + 0.09, 0.11, breezeOpts);
  scheduleTone(ctx, masterGain, 1174.66, t0 + 0.18, 0.12, breezeOpts);
  scheduleTone(ctx, masterGain, 1479.98, t0 + 0.28, 0.15, { ...breezeOpts, peakGain: 0.36 });
  scheduleTone(ctx, masterGain, 1174.66, t0 + 0.44, 0.1, breezeOpts);
  scheduleTone(ctx, masterGain, 1479.98, t0 + 0.54, 0.18, { ...breezeOpts, peakGain: 0.38 });

  if (!isTest) {
    scheduleTone(ctx, masterGain, 880.0, t0 + 0.82, 0.1, breezeOpts);
    scheduleTone(ctx, masterGain, 1174.66, t0 + 0.91, 0.1, breezeOpts);
    scheduleTone(ctx, masterGain, 1479.98, t0 + 1.0, 0.12, { ...breezeOpts, peakGain: 0.38 });
    scheduleTone(ctx, masterGain, 1760.0, t0 + 1.12, 0.14, { ...breezeOpts, peakGain: 0.4 });
    scheduleTone(ctx, masterGain, 1479.98, t0 + 1.28, 0.1, breezeOpts);
    scheduleTone(ctx, masterGain, 1760.0, t0 + 1.39, 0.28, { ...breezeOpts, peakGain: 0.4 });
  }
}

/**
 * Rapid-fire urgent digital alarm ("Pi-pi-pi-pi!" high-priority countdown beep)
 */
function playDoubleBeep(ctx: AudioContext, masterGain: GainNode, t0: number, isTest: boolean): void {
  const beepOpts = {
    wave: 'sawtooth' as OscillatorType,
    harmonicWave: 'square' as OscillatorType,
    harmonicMult: 1.5,
    harmonicLevel: 0.14,
    attackSec: 0.004,
    peakGain: 0.24,
  };

  // Urgent 4-pulse rapid beep ("PI-PI-PI-PI!")
  scheduleTone(ctx, masterGain, 1318.51, t0 + 0.0, 0.075, beepOpts);
  scheduleTone(ctx, masterGain, 1567.98, t0 + 0.085, 0.075, beepOpts);
  scheduleTone(ctx, masterGain, 1318.51, t0 + 0.17, 0.075, beepOpts);
  scheduleTone(ctx, masterGain, 1760.0, t0 + 0.255, 0.14, { ...beepOpts, peakGain: 0.28 });

  if (!isTest) {
    // Repeat two more escalating rapid-fire bursts
    const b2 = t0 + 0.52;
    scheduleTone(ctx, masterGain, 1318.51, b2 + 0.0, 0.07, beepOpts);
    scheduleTone(ctx, masterGain, 1567.98, b2 + 0.08, 0.07, beepOpts);
    scheduleTone(ctx, masterGain, 1318.51, b2 + 0.16, 0.07, beepOpts);
    scheduleTone(ctx, masterGain, 1760.0, b2 + 0.24, 0.13, { ...beepOpts, peakGain: 0.3 });

    const b3 = t0 + 0.96;
    scheduleTone(ctx, masterGain, 1567.98, b3 + 0.0, 0.065, { ...beepOpts, peakGain: 0.28 });
    scheduleTone(ctx, masterGain, 1760.0, b3 + 0.075, 0.065, { ...beepOpts, peakGain: 0.28 });
    scheduleTone(ctx, masterGain, 1567.98, b3 + 0.15, 0.065, { ...beepOpts, peakGain: 0.28 });
    scheduleTone(ctx, masterGain, 1760.0, b3 + 0.225, 0.065, { ...beepOpts, peakGain: 0.3 });
    scheduleTone(ctx, masterGain, 2093.0, b3 + 0.3, 0.24, { ...beepOpts, peakGain: 0.32 });
  }
}

/**
 * Plays the selected urgent 5-minute departure alert sound via Web Audio API.
 * Returns true if audio context is running and playback was scheduled.
 */
export async function playDepartureAlertChime(
  isTest = false,
  soundId: AlertSoundId = 'station_chime'
): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(isTest ? [90, 45, 90] : [160, 60, 160, 60, 160, 60, 280]);
    }
  } catch {
    // ignore unsupported vibrate errors
  }

  const ctx = getAudioContext();
  if (!ctx) return false;

  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      return false;
    }
  }

  if (ctx.state !== 'running') {
    return false;
  }

  try {
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.95, ctx.currentTime);
    masterGain.connect(ctx.destination);

    const t0 = ctx.currentTime + 0.015;

    switch (soundId) {
      case 'gentle_bell':
        playGentleBell(ctx, masterGain, t0, isTest);
        break;
      case 'retro_8bit':
        playRetro8bit(ctx, masterGain, t0, isTest);
        break;
      case 'sea_breeze':
        playSeaBreeze(ctx, masterGain, t0, isTest);
        break;
      case 'double_beep':
        playDoubleBeep(ctx, masterGain, t0, isTest);
        break;
      case 'station_chime':
      default:
        playStationChime(ctx, masterGain, t0, isTest);
        break;
    }

    return true;
  } catch {
    return false;
  }
}
