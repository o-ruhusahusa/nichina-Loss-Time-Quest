import React, { useState, useEffect, useMemo } from 'react';
import {
  Clock,
  RefreshCw,
  ChevronRight,
  Compass,
  ShieldAlert,
  Play,
  Train,
  BellRing,
  X,
  MapPin,
  Award,
  Minus,
  Plus,
  ExternalLink,
  ArrowUpRight,
  Volume2,
  VolumeX,
  CheckCircle2,
} from 'lucide-react';
import { Quest, QuestMinutes, Group, UserProfile, AlertSoundId } from '../types';
import { ALL_QUESTS } from '../data/quests';
import {
  TrainDirection,
  getStationTimetable,
  getStationTimetableUrl,
  getUpcomingTrainsForStation,
} from '../data/timetable';
import { STATION_STAMPS, STAMP_MILESTONES } from '../data/stamps';
import { ALERT_SOUND_PRESETS } from '../utils/alertSound';
import { useI18n } from '../i18n/LanguageContext';

interface HomeScreenProps {
  onStartQuest: (quest: Quest) => void;
  activeQuest: Quest | null;
  onResumeActiveQuest: () => void;
  selectedStation: string;
  activeGroup?: Group | null;
  profile: UserProfile;
  points: number;
  soloPostCount: number;
  onNavigateToGroup?: () => void;
  departureTime: string;
  onSetDepartureTime: (timeStr: string) => void;
  stationCounts: Record<string, number>;
  claimedMilestones: string[];
  onOpenStampBook: () => void;
  alertSoundEnabled: boolean;
  onToggleAlertSound: () => void;
  onTestAlertSound: () => void;
  alertSoundId: AlertSoundId;
  onChangeAlertSound: (soundId: AlertSoundId) => void;
}

function getSecondsUntilDeparture(timeStr: string): number | null {
  if (!timeStr || !/^\d{2}:\d{2}$/.test(timeStr)) return null;
  const [h, m] = timeStr.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  const now = new Date();
  const target = new Date(now);
  target.setHours(h, m, 0, 0);
  const diffSec = Math.floor((target.getTime() - now.getTime()) / 1000);
  if (diffSec < -600) {
    target.setDate(target.getDate() + 1);
    return Math.floor((target.getTime() - now.getTime()) / 1000);
  }
  return Math.max(0, diffSec);
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onStartQuest,
  activeQuest,
  onResumeActiveQuest,
  selectedStation,
  activeGroup,
  profile,
  points,
  soloPostCount,
  onNavigateToGroup,
  departureTime,
  onSetDepartureTime,
  stationCounts,
  claimedMilestones,
  onOpenStampBook,
  alertSoundEnabled,
  onToggleAlertSound,
  onTestAlertSound,
  alertSoundId,
  onChangeAlertSound,
}) => {
  const {
    t,
    translateStation,
    translateStationShort,
    translateTrainDest,
    translateTrainType,
    translateTrainName,
    translateTrainNote,
    translateQuest,
    getQuestClearCondition,
    formatDuration,
    formatMinutesUntil,
    formatCountdown,
  } = useI18n();

  const [selectedMinutes, setSelectedMinutes] = useState<QuestMinutes>(() => {
    try {
      const saved = localStorage.getItem('nichinan_selected_minutes');
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (!Number.isNaN(parsed) && parsed >= 5 && parsed <= 240) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return 30;
  });
  const [minutesInput, setMinutesInput] = useState<string>(String(selectedMinutes));
  const [stationPriorityOnly, setStationPriorityOnly] = useState<boolean>(true);
  const [directionFilter, setDirectionFilter] = useState<'all' | TrainDirection>('all');
  const [showAllUpcoming, setShowAllUpcoming] = useState<boolean>(false);
  const [showCustomTimeInput, setShowCustomTimeInput] = useState<boolean>(false);
  const [showAllStationQuests, setShowAllStationQuests] = useState<boolean>(false);
  const [nowTick, setNowTick] = useState<number>(Date.now());

  useEffect(() => {
    setMinutesInput(String(selectedMinutes));
    try {
      localStorage.setItem('nichinan_selected_minutes', String(selectedMinutes));
    } catch {
      // ignore
    }
  }, [selectedMinutes]);

  // Real-time countdown ticker (1s when timer active, 15s otherwise so upcoming trains stay fresh)
  useEffect(() => {
    const intervalMs = departureTime ? 1000 : 15000;
    const interval = setInterval(() => {
      setNowTick(Date.now());
    }, intervalMs);
    return () => clearInterval(interval);
  }, [departureTime]);

  const secondsLeft = useMemo(() => {
    void nowTick;
    return getSecondsUntilDeparture(departureTime);
  }, [departureTime, nowTick]);

  const minutesLeft = secondsLeft !== null ? Math.ceil(secondsLeft / 60) : null;
  const isFiveMinuteAlert = secondsLeft !== null && secondsLeft > 0 && secondsLeft <= 300;
  const isDeparted = secondsLeft === 0;

  // Auto-sync free duration to actual remaining minutes when departure time changes
  useEffect(() => {
    if (minutesLeft === null) return;
    const clamped = Math.max(5, Math.min(240, minutesLeft));
    setSelectedMinutes(clamped);
  }, [departureTime]); // eslint-disable-line react-hooks/exhaustive-deps

  const stationMatchedQuests = useMemo(() => {
    const maxTime = Math.max(10, selectedMinutes);
    const fitting = ALL_QUESTS.filter((q) => q.minutes <= maxTime);

    const pool = stationPriorityOnly
      ? fitting.filter(
          (q) => q.stations.includes(selectedStation) || q.stations.includes('全駅')
        )
      : fitting;

    return [...pool].sort((a, b) => {
      const aStationRank = a.stations.includes(selectedStation)
        ? 0
        : a.stations.includes('全駅')
          ? 1
          : 2;
      const bStationRank = b.stations.includes(selectedStation)
        ? 0
        : b.stations.includes('全駅')
          ? 1
          : 2;
      if (aStationRank !== bStationRank) return aStationRank - bStationRank;

      const aDiff = Math.abs(selectedMinutes - a.minutes);
      const bDiff = Math.abs(selectedMinutes - b.minutes);
      if (aDiff !== bDiff) return aDiff - bDiff;
      return b.pts - a.pts;
    });
  }, [selectedMinutes, selectedStation, stationPriorityOnly]);

  const [recommendedQuest, setRecommendedQuest] = useState<Quest | null>(() => {
    return stationMatchedQuests[0] || ALL_QUESTS[0];
  });

  useEffect(() => {
    if (stationMatchedQuests.length > 0) {
      setRecommendedQuest((prev) => {
        if (prev && stationMatchedQuests.some((q) => q.id === prev.id)) {
          return prev;
        }
        return stationMatchedQuests[0];
      });
    } else {
      setRecommendedQuest(null);
    }
  }, [stationMatchedQuests]);

  const handleSelectMinutes = (minutes: number) => {
    const clamped = Math.max(5, Math.min(240, Math.round(minutes)));
    setSelectedMinutes(clamped);
  };

  const handleShuffle = () => {
    if (stationMatchedQuests.length <= 1) return;
    let nextQuest =
      stationMatchedQuests[Math.floor(Math.random() * stationMatchedQuests.length)];
    if (recommendedQuest) {
      let attempts = 0;
      while (nextQuest.id === recommendedQuest.id && attempts < 10) {
        nextQuest =
          stationMatchedQuests[Math.floor(Math.random() * stationMatchedQuests.length)];
        attempts++;
      }
    }
    setRecommendedQuest(nextQuest);
  };

  const handleSetQuickMinutesFromNow = (mins: number) => {
    const future = new Date(Date.now() + mins * 60 * 1000);
    const hh = String(future.getHours()).padStart(2, '0');
    const mm = String(future.getMinutes()).padStart(2, '0');
    onSetDepartureTime(`${hh}:${mm}`);
  };

  const currentDate = useMemo(() => new Date(nowTick), [nowTick]);

  const currentTimeLabel = useMemo(() => {
    const hh = String(currentDate.getHours()).padStart(2, '0');
    const mm = String(currentDate.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  }, [currentDate]);

  const upcomingTrains = useMemo(
    () =>
      getUpcomingTrainsForStation(
        selectedStation,
        directionFilter,
        currentDate,
        showAllUpcoming ? 10 : 4
      ),
    [selectedStation, directionFilter, currentDate, showAllUpcoming]
  );

  const selectedTrainInfo = useMemo(() => {
    if (!departureTime) return null;
    const list = getStationTimetable(selectedStation);
    return (
      list.find(
        (tItem) =>
          tItem.time === departureTime &&
          (directionFilter === 'all' || tItem.direction === directionFilter)
      ) ||
      list.find((tItem) => tItem.time === departureTime) ||
      null
    );
  }, [selectedStation, departureTime, directionFilter]);

  const stationTimetableUrl = useMemo(
    () => getStationTimetableUrl(selectedStation),
    [selectedStation]
  );

  const displayStation = translateStation(selectedStation);
  const displayActiveQuest = activeQuest ? translateQuest(activeQuest) : null;
  const displayRecommended = recommendedQuest ? translateQuest(recommendedQuest) : null;
  const recommendedCondition = recommendedQuest
    ? getQuestClearCondition(recommendedQuest)
    : null;

  const selectedTrainDetailText = selectedTrainInfo
    ? ` (${translateTrainType(selectedTrainInfo.trainType)}${
        selectedTrainInfo.trainName ? ` ${translateTrainName(selectedTrainInfo.trainName)}` : ''
      } · ${t('home.boundFor', { dest: translateTrainDest(selectedTrainInfo.dest) })})`
    : '';

  return (
    <div id="home-screen" className="space-y-4 animate-in fade-in duration-150">
      {/* 5-Minute Departure Alert Banner */}
      {isFiveMinuteAlert && (
        <div
          role="alert"
          className="bg-red-50 border-2 border-red-400 text-red-900 rounded-2xl p-4 shadow-sm flex items-start justify-between gap-3"
        >
          <div className="flex items-start gap-3 min-w-0">
            <BellRing className="w-5 h-5 text-red-600 shrink-0 mt-0.5 animate-bounce" />
            <div className="space-y-0.5 min-w-0">
              <p className="text-sm font-black text-red-700">
                {t('home.alert5minTitle', { countdown: formatCountdown(secondsLeft!) })}
              </p>
              <p className="text-xs font-bold text-red-800">
                {t('home.alert5minBody', { station: displayStation, time: departureTime })}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onTestAlertSound}
            className="shrink-0 min-h-[34px] px-2.5 py-1 rounded-full bg-white border border-red-300 hover:bg-red-100 text-red-700 text-[11px] font-black flex items-center gap-1 cursor-pointer"
            title={t('home.replayAlertSound')}
          >
            <Volume2 className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">{t('home.replayAlertSound')}</span>
          </button>
        </div>
      )}

      {isDeparted && departureTime && (
        <div className="bg-amber-50 border-2 border-amber-300 text-amber-900 rounded-2xl p-3.5 flex items-center justify-between gap-3">
          <div className="text-xs font-bold">
            {t('home.departedNotice', { time: departureTime })}
          </div>
          <button
            type="button"
            onClick={() => onSetDepartureTime('')}
            className="text-xs font-black px-3 py-1.5 rounded-full bg-white border border-amber-300 text-amber-800 cursor-pointer shrink-0"
          >
            {t('home.reset')}
          </button>
        </div>
      )}

      {/* Ongoing active quest notice */}
      {activeQuest && displayActiveQuest && (
        <div className="bg-[#FFF4E5] border-2 border-[#FFD3A3] text-[#2D3436] rounded-3xl p-4 shadow-xs flex items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <span className="text-[11px] font-black text-[#FF6B6B] uppercase tracking-wider">
              {t('home.ongoingQuest')}
            </span>
            <h3 className="font-black text-sm sm:text-base text-[#2D3436] truncate">
              {displayActiveQuest.title}
            </h3>
            <p className="text-xs font-bold text-[#A0522D]">
              {t('home.ongoingReward', { pts: activeQuest.pts })}
            </p>
          </div>
          <button
            type="button"
            onClick={onResumeActiveQuest}
            className="shrink-0 min-h-[44px] bg-[#FF6B6B] hover:bg-[#FF5252] text-white font-black text-xs sm:text-sm px-4 py-2.5 rounded-full shadow-sm flex items-center gap-1 transition-transform active:scale-95 cursor-pointer"
          >
            <span>{t('home.resume')}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top Row: Responsive 2-column on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {/* Train Departure & Countdown Card */}
        <div className="bg-white rounded-3xl p-4.5 border-2 border-[#FFE0D1] shadow-xs space-y-3 flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-9 h-9 rounded-2xl bg-[#F0FDFD] text-[#0d9488] flex items-center justify-center shrink-0">
                  <Train className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm sm:text-base font-black text-[#2D3436] leading-tight">
                    {t('home.nextTrainTitle')}
                  </h2>
                  <p className="text-[11px] font-bold text-gray-500 truncate">
                    {t('home.nextTrainSub', { station: displayStation })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={stationTimetableUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[34px] px-2.5 py-1 rounded-full bg-[#F0FDFD] hover:bg-[#4ECDC4]/20 border border-[#4ECDC4]/40 text-[11px] font-black text-[#0d9488] flex items-center gap-1 whitespace-nowrap transition-colors"
                  title={t('home.jrOfficialTimetableTooltip', { station: displayStation })}
                >
                  <span>{t('home.jrOfficialTimetable')}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                {departureTime && (
                  <button
                    type="button"
                    onClick={() => onSetDepartureTime('')}
                    className="min-w-[34px] min-h-[34px] rounded-full text-gray-400 hover:text-[#FF6B6B] hover:bg-[#FFF9F2] flex items-center justify-center cursor-pointer"
                    title={t('home.clearTimerAria')}
                    aria-label={t('home.clearTimerAria')}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* 5-Minute Alert Sound Controls */}
            <div className="flex items-center justify-between gap-1.5 flex-wrap sm:flex-nowrap bg-[#FFF9F2] px-2.5 py-1.5 rounded-xl border border-[#FFE0D1]">
              <button
                type="button"
                onClick={onToggleAlertSound}
                title={t('home.soundToggleTooltip')}
                className={`min-h-[30px] px-2.5 py-1 rounded-full text-[11px] font-black flex items-center gap-1 transition-colors cursor-pointer shrink-0 ${
                  alertSoundEnabled
                    ? 'bg-[#E6F9F7] text-[#0d9488] border border-[#4ECDC4]/50'
                    : 'bg-gray-100 text-gray-500 border border-gray-200'
                }`}
              >
                {alertSoundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{alertSoundEnabled ? t('home.soundOn') : t('home.soundOff')}</span>
              </button>

              <select
                value={alertSoundId}
                onChange={(e) => onChangeAlertSound(e.target.value as AlertSoundId)}
                aria-label={t('home.soundSelectAria')}
                className="flex-1 min-w-[115px] min-h-[30px] bg-white text-[#2D3436] text-[11px] font-black px-2.5 py-1 rounded-full border border-[#FFE0D1] focus:border-[#4ECDC4] focus:outline-none cursor-pointer truncate"
              >
                {ALERT_SOUND_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.emoji} {t(preset.labelKey)}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={onTestAlertSound}
                title={t('home.testSoundTooltip')}
                className="min-h-[30px] px-2.5 py-1 rounded-full bg-white hover:bg-[#FFE0D1]/40 border border-[#FFE0D1] text-[#FF6B6B] text-[11px] font-black flex items-center gap-1 transition-colors cursor-pointer shrink-0"
              >
                <BellRing className="w-3 h-3 shrink-0" />
                <span>{t('home.testSound')}</span>
              </button>
            </div>

            {secondsLeft !== null && secondsLeft > 0 ? (
              <div
                className={`rounded-2xl p-3 border text-center space-y-1 ${
                  isFiveMinuteAlert
                    ? 'bg-red-50 border-red-300'
                    : 'bg-[#F0FDFD] border-[#4ECDC4]/40'
                }`}
              >
                <p className="text-[11px] font-bold text-gray-700">
                  {t('home.untilDeparture', {
                    station: displayStation,
                    time: departureTime,
                    trainDetail: selectedTrainDetailText,
                  })}
                </p>
                <p
                  className={`text-2xl font-black tabular-nums tracking-tight ${
                    isFiveMinuteAlert ? 'text-red-600' : 'text-[#0d9488]'
                  }`}
                >
                  {formatCountdown(secondsLeft)}
                </p>
              </div>
            ) : (
              upcomingTrains[0] && (
                <div className="rounded-2xl p-3 border border-[#4ECDC4]/40 bg-[#F0FDFD] flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[10px] font-black text-[#0d9488] uppercase tracking-wider">
                      {t('home.earliestNextTrain', { now: currentTimeLabel })}
                    </p>
                    <p className="text-sm font-black text-[#2D3436] tabular-nums truncate">
                      {upcomingTrains[0].isTomorrow ? t('home.tomorrowPrefix') : ''}
                      {upcomingTrains[0].time} ·{' '}
                      {t('home.boundFor', { dest: translateTrainDest(upcomingTrains[0].dest) })}
                      <span className="ml-1.5 text-xs font-bold text-[#0d9488]">
                        ({formatMinutesUntil(upcomingTrains[0].minutesUntil)})
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSetDepartureTime(upcomingTrains[0].time)}
                    className="shrink-0 min-h-[38px] px-3 py-1.5 rounded-xl bg-[#4ECDC4] hover:bg-[#3CBFB6] text-white text-xs font-black cursor-pointer whitespace-nowrap shadow-2xs"
                  >
                    {t('home.setThisTrain')}
                  </button>
                </div>
              )
            )}

            {/* Real JR Nichinan Line upcoming timetable sorted earliest-first */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <p className="text-[11px] font-bold text-gray-500 tabular-nums">
                  {t('home.upcomingListTitle', {
                    station: displayStation,
                    now: currentTimeLabel,
                  })}
                </p>
                <button
                  type="button"
                  onClick={() => setShowCustomTimeInput((v) => !v)}
                  className="text-[11px] font-black text-[#FF6B6B] hover:underline cursor-pointer"
                >
                  {showCustomTimeInput ? t('home.closeCustomTime') : t('home.openCustomTime')}
                </button>
              </div>

              {/* Direction filter tabs */}
              <div className="grid grid-cols-3 gap-1 bg-[#FFF9F2] p-1 rounded-xl border border-[#FFE0D1]">
                {(
                  [
                    { id: 'all', key: 'home.dirAll' },
                    { id: 'up', key: 'home.dirUp' },
                    { id: 'down', key: 'home.dirDown' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDirectionFilter(tab.id)}
                    className={`py-1.5 px-1.5 rounded-lg text-[10px] sm:text-[11px] font-black transition-colors cursor-pointer truncate ${
                      directionFilter === tab.id
                        ? 'bg-white text-[#0d9488] shadow-2xs border border-[#4ECDC4]/30'
                        : 'text-gray-500 hover:text-[#2D3436]'
                    }`}
                  >
                    {t(tab.key)}
                  </button>
                ))}
              </div>

              {/* Chronological upcoming trains list */}
              <div className="space-y-1.5">
                {upcomingTrains.map((dep, idx) => {
                  const isSelected = departureTime === dep.time;
                  const localizedTrainName = translateTrainName(dep.trainName);
                  const localizedTrainNote = translateTrainNote(dep.note);
                  return (
                    <button
                      key={`${dep.direction}-${dep.time}-${dep.isTomorrow ? 'tmr' : 'tdy'}`}
                      type="button"
                      onClick={() => onSetDepartureTime(dep.time)}
                      className={`w-full px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                        isSelected
                          ? 'bg-[#4ECDC4] text-white border-[#3CBFB6] shadow-2xs'
                          : idx === 0
                            ? 'bg-[#FFF9F2] text-[#2D3436] border-[#4ECDC4]/60 hover:bg-[#F0FDFD]'
                            : 'bg-[#FFF9F2] text-[#2D3436] border-[#FFE0D1] hover:bg-[#FFE0D1]/40'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-sm font-black tabular-nums shrink-0">
                          {dep.time}
                        </span>
                        <span
                          className={`text-[10px] font-black px-1.5 py-0.5 rounded-md shrink-0 ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : dep.trainType === '快速'
                                ? 'bg-[#FFE0D1] text-[#FF6B6B]'
                                : dep.direction === 'up'
                                  ? 'bg-[#E6F9F7] text-[#0d9488]'
                                  : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {dep.trainType === '快速'
                            ? t('home.dirRapid')
                            : dep.direction === 'up'
                              ? t('home.dirUpShort')
                              : t('home.dirDownShort')}
                        </span>
                        <span className="text-xs font-black truncate">
                          {t('home.boundFor', { dest: translateTrainDest(dep.dest) })}
                          {localizedTrainName ? ` (${localizedTrainName})` : ''}
                          {localizedTrainNote ? ` · ${localizedTrainNote}` : ''}
                        </span>
                      </div>
                      <span
                        className={`text-[11px] font-black tabular-nums shrink-0 ${
                          isSelected ? 'text-white' : 'text-[#0d9488]'
                        }`}
                      >
                        {dep.isTomorrow ? t('home.tomorrowPrefix') : ''}
                        {formatMinutesUntil(dep.minutesUntil)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => setShowAllUpcoming((v) => !v)}
                  className="text-[11px] font-black text-[#0d9488] hover:underline cursor-pointer"
                >
                  {showAllUpcoming ? t('home.showTop4') : t('home.showMoreTrains')}
                </button>
                <a
                  href={stationTimetableUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-bold text-gray-500 hover:text-[#0d9488] flex items-center gap-0.5 underline underline-offset-2"
                >
                  <span>{t('home.checkOfficialStation', { station: displayStation })}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>

              {showCustomTimeInput && (
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="time"
                    value={departureTime}
                    onChange={(e) => onSetDepartureTime(e.target.value)}
                    className="flex-1 min-h-[42px] text-sm font-black px-3 py-1.5 rounded-xl border-2 border-[#FFE0D1] bg-[#FFF9F2] focus:border-[#4ECDC4] focus:outline-none tabular-nums"
                    aria-label={t('home.customTimeAria')}
                  />
                  <button
                    type="button"
                    onClick={() => handleSetQuickMinutesFromNow(35)}
                    className="min-h-[42px] px-3 py-1.5 rounded-xl bg-[#F0FDFD] hover:bg-[#4ECDC4]/20 text-[#0d9488] border border-[#4ECDC4]/40 text-xs font-black cursor-pointer whitespace-nowrap"
                  >
                    {t('home.setPlus35')}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Group or Solo Adventure shortcut inside left/top column */}
          {onNavigateToGroup && (
            activeGroup ? (
              <button
                type="button"
                onClick={onNavigateToGroup}
                className="w-full text-left bg-[#FFF5EC] border border-[#FFE0D1] hover:border-[#4ECDC4] p-2.5 rounded-2xl cursor-pointer transition-all flex items-center justify-between gap-2.5 group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {activeGroup.coverImage ? (
                    <div className="relative w-11 h-11 rounded-xl overflow-hidden shrink-0 border border-[#FFE0D1]">
                      <img
                        src={activeGroup.coverImage}
                        alt={activeGroup.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute -bottom-0.5 -right-0.5 text-xs bg-white rounded-full px-0.5 shadow-2xs">
                        {activeGroup.emoji}
                      </span>
                    </div>
                  ) : (
                    <span className="text-xl shrink-0">{activeGroup.emoji}</span>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-black text-[#2D3436] truncate">
                      {activeGroup.name}
                    </p>
                    <p className="text-[11px] font-bold text-gray-500 truncate tabular-nums">
                      {t('home.groupShortcutSub', {
                        level: activeGroup.level,
                        pts: activeGroup.totalPoints,
                      })}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#FF6B6B] shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onNavigateToGroup}
                className="w-full text-left bg-[#FFF5EC] border border-[#FFE0D1] hover:border-[#4ECDC4] p-3 rounded-2xl cursor-pointer transition-all flex items-center justify-between gap-2.5 group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#FFE0D1] flex items-center justify-center text-xl shrink-0">
                    {profile.avatar}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-black text-[#2D3436] truncate">
                      {t('home.soloShortcutTitle', { name: profile.name })}
                    </p>
                    <p className="text-[11px] font-bold text-gray-500 truncate tabular-nums">
                      {t('home.soloShortcutSub', { pts: points, count: soloPostCount })}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#FF6B6B] shrink-0" />
              </button>
            )
          )}
        </div>

        {/* Free Duration Selection Card */}
        <div className="bg-white rounded-3xl p-4.5 border-2 border-[#FFE0D1] shadow-xs flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-2xl bg-[#FFE0D1] text-[#FF6B6B] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-black text-[#2D3436] leading-tight">
                  {t('home.durationTitle')}
                </h2>
                <p className="text-[11px] font-bold text-gray-500 truncate">
                  {minutesLeft !== null
                    ? t('home.durationSyncHint', { mins: minutesLeft })
                    : t('home.durationFreeHint')}
                </p>
              </div>
            </div>
          </div>

          {/* Stepper + Direct Input */}
          <div className="bg-[#FFF9F2] rounded-2xl p-3 border border-[#FFE0D1] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleSelectMinutes(selectedMinutes - 5)}
                disabled={selectedMinutes <= 5}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-white border-2 border-[#FFE0D1] hover:border-[#4ECDC4] text-[#2D3436] flex items-center justify-center cursor-pointer disabled:opacity-40"
                aria-label={t('home.minus5Aria')}
                title="-5"
              >
                <Minus className="w-4 h-4" />
              </button>

              <div className="flex items-baseline justify-center gap-1.5">
                <input
                  id="custom-minutes-input"
                  type="number"
                  min={5}
                  max={240}
                  value={minutesInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    setMinutesInput(val);
                    const num = parseInt(val, 10);
                    if (!Number.isNaN(num) && num >= 5 && num <= 240) {
                      setSelectedMinutes(num);
                    }
                  }}
                  onBlur={() => {
                    const num = parseInt(minutesInput, 10);
                    if (Number.isNaN(num)) {
                      setMinutesInput(String(selectedMinutes));
                    } else {
                      const clamped = Math.max(5, Math.min(240, num));
                      setSelectedMinutes(clamped);
                      setMinutesInput(String(clamped));
                    }
                  }}
                  aria-label={t('home.minutesInputAria')}
                  className="w-20 text-center text-2xl font-black text-[#FF6B6B] bg-white rounded-xl border-2 border-[#FFE0D1] focus:border-[#4ECDC4] focus:outline-none py-1 tabular-nums"
                />
                <span className="text-sm font-black text-[#2D3436]">{t('home.minutesUnit')}</span>
                {selectedMinutes >= 60 && (
                  <span className="text-xs font-bold text-gray-500 tabular-nums">
                    ({formatDuration(selectedMinutes)})
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleSelectMinutes(selectedMinutes + 5)}
                disabled={selectedMinutes >= 240}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-white border-2 border-[#FFE0D1] hover:border-[#4ECDC4] text-[#2D3436] flex items-center justify-center cursor-pointer disabled:opacity-40"
                aria-label={t('home.plus5Aria')}
                title="+5"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Smooth Slider */}
            <div className="space-y-1 px-1">
              <input
                type="range"
                min={5}
                max={180}
                step={5}
                value={Math.min(180, selectedMinutes)}
                onChange={(e) => handleSelectMinutes(Number(e.target.value))}
                aria-label={t('home.sliderAria')}
                className="w-full accent-[#4ECDC4] cursor-pointer h-2"
              />
              <div className="flex justify-between text-[10px] font-bold text-gray-400 tabular-nums">
                <span>{formatDuration(5)}</span>
                <span>{formatDuration(45)}</span>
                <span>{formatDuration(90)}</span>
                <span>{formatDuration(180)}+</span>
              </div>
            </div>

            {/* Quick Preset Chips */}
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {[15, 30, 45, 60, 90, 120].map((preset) => (
                <button
                  key={preset}
                  id={`time-btn-${preset}`}
                  type="button"
                  onClick={() => handleSelectMinutes(preset)}
                  className={`flex-1 min-w-[48px] min-h-[34px] px-2 py-1 rounded-xl text-xs font-black transition-all cursor-pointer tabular-nums ${
                    selectedMinutes === preset
                      ? 'btn-vibrant-mint text-white shadow-xs'
                      : 'bg-white hover:bg-[#F0FDFD] text-[#2D3436] border border-[#FFE0D1]'
                  }`}
                >
                  {formatDuration(preset)}
                </button>
              ))}
            </div>
          </div>

          {selectedMinutes < 10 && (
            <p className="text-[11px] font-bold text-[#FF6B6B] bg-[#FFF2F0] px-3 py-1.5 rounded-xl border border-[#FF6B6B]/30">
              {t('home.shortTimeWarning')}
            </p>
          )}

          <div className="flex items-center justify-between pt-1 text-xs gap-2">
            <span className="font-bold text-gray-500 flex items-center gap-1 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-[#FF6B6B] shrink-0" />
              <span className="truncate">{t('home.stationPriorityLabel', { station: displayStation })}</span>
            </span>
            <button
              type="button"
              onClick={() => setStationPriorityOnly((v) => !v)}
              className={`px-3 py-1 rounded-lg font-black text-[11px] cursor-pointer transition-colors border shrink-0 ${
                stationPriorityOnly
                  ? 'bg-[#FFE0D1] text-[#FF6B6B] border-[#FF6B6B]/40'
                  : 'bg-gray-100 text-gray-600 border-gray-200'
              }`}
            >
              {stationPriorityOnly ? t('home.stationOnlyBtn') : t('home.allStationsBtn')}
            </button>
          </div>
        </div>
      </div>

      {/* Recommended Quest Container */}
      <div className="bg-white rounded-3xl p-5 border-2 border-[#FFE0D1] shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-black text-[#2D3436]">
              {t('home.recommendedFor', { station: displayStation })}
            </h3>
            <p className="text-xs font-bold text-gray-500 tabular-nums">
              {t('home.candidatesCount', {
                mins: selectedMinutes,
                count: stationMatchedQuests.length,
              })}
            </p>
          </div>

          <button
            id="shuffle-quest-btn"
            type="button"
            onClick={handleShuffle}
            disabled={stationMatchedQuests.length <= 1}
            className="min-h-[40px] flex items-center gap-1.5 text-xs font-black text-[#0d9488] hover:bg-[#4ECDC4]/15 px-3.5 py-2 rounded-full bg-[#F0FDFD] border border-[#4ECDC4]/40 transition-colors cursor-pointer disabled:opacity-50 shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{t('home.shuffle')}</span>
          </button>
        </div>

        {recommendedQuest && displayRecommended ? (
          <div className="border-2 border-[#FFE0D1] rounded-2xl p-4.5 bg-[#FFF9F2] space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-gray-600 gap-2">
              <span className="flex items-center gap-1.5 font-black text-[#2D3436] min-w-0">
                <Compass className="w-4 h-4 text-[#4ECDC4] shrink-0" />
                <span className="truncate">
                  {recommendedQuest.stations.includes(selectedStation)
                    ? t('home.exclusiveBadge', { station: displayStation })
                    : t('home.aroundStation', { station: displayStation })}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-gray-500 truncate">{displayRecommended.categoryLabel}</span>
              </span>
              <span className="font-black text-[#6B4E16] tabular-nums shrink-0">
                {t('home.approxDuration', { duration: formatDuration(recommendedQuest.minutes) })}
              </span>
            </div>

            <div className="space-y-1.5">
              <h4 id="quest-title" className="text-lg font-black text-[#2D3436] leading-snug">
                {displayRecommended.title}
              </h4>
              <p id="quest-desc" className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                {displayRecommended.desc}
              </p>
            </div>

            {recommendedCondition && (
              <div className="bg-white rounded-xl p-3 border border-[#FFE0D1] space-y-1.5">
                <p className="text-[11px] font-black text-[#0d9488] flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#FF6B6B] shrink-0" />
                  <span>{t('home.clearConditionsTitle')}</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-[11px] font-bold text-[#2D3436]">
                  <div className="bg-[#FFF9F2] rounded-lg px-2.5 py-1.5 border border-[#FFE0D1]/80 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0d9488] shrink-0" />
                    <span className="truncate">{t('home.condTagCheck2')}</span>
                  </div>
                  <div className="bg-[#FFF9F2] rounded-lg px-2.5 py-1.5 border border-[#FFE0D1]/80 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF6B6B] shrink-0" />
                    <span className="truncate">
                      {recommendedCondition.challenge.type === 'quiz'
                        ? t('home.condTagQuiz')
                        : recommendedCondition.challenge.type === 'timer'
                          ? t('home.condTagTimer')
                          : t('home.condTagReport')}
                    </span>
                  </div>
                  <div className="bg-[#FFF9F2] rounded-lg px-2.5 py-1.5 border border-[#FFE0D1]/80 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4ECDC4] shrink-0" />
                    <span className="truncate">{t('home.condTagPhoto')}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="pt-2 border-t border-[#FFE0D1] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
              <div className="text-gray-600 font-bold">
                <span className="text-[#0d9488] font-black">{t('home.areaHintLabel')}</span>
                <span>{displayRecommended.locationHint}</span>
              </div>
              <div className="flex items-baseline gap-1 shrink-0">
                <span className="text-xs text-gray-500 font-bold">{t('home.reward')}</span>
                <span className="text-xl font-black text-[#FF6B6B] tabular-nums">
                  +{recommendedQuest.pts}
                </span>
                <span className="text-xs font-black text-gray-500">{t('common.pt')}</span>
              </div>
            </div>

            <button
              id="start-quest-btn"
              type="button"
              onClick={() => onStartQuest(recommendedQuest)}
              className="w-full min-h-[48px] mt-2 py-3.5 px-5 rounded-full text-white font-black text-sm sm:text-base btn-vibrant-coral shadow-md cursor-pointer flex items-center justify-center gap-2 transition-all"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>{t('home.startQuest')}</span>
            </button>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-400 font-bold text-xs">
            {t('home.noMatchingQuests')}
          </div>
        )}

        {stationMatchedQuests.length > 1 && (
          <div className="pt-1 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-black text-[#2D3436]">
                {t('home.otherCandidates', { count: stationMatchedQuests.length })}
              </p>
              {stationMatchedQuests.length > 4 && (
                <button
                  type="button"
                  onClick={() => setShowAllStationQuests((v) => !v)}
                  className="text-xs font-black text-[#0d9488] hover:underline cursor-pointer"
                >
                  {showAllStationQuests
                    ? t('home.collapse')
                    : t('home.showAll', { count: stationMatchedQuests.length - 4 })}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(showAllStationQuests
                ? stationMatchedQuests
                : stationMatchedQuests.slice(0, 4)
              ).map((q) => {
                const isActivePick = recommendedQuest?.id === q.id;
                const isExclusive = q.stations.includes(selectedStation);
                const tq = translateQuest(q);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setRecommendedQuest(q)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      isActivePick
                        ? 'bg-[#FFF4E5] border-[#FF6B6B] shadow-2xs'
                        : 'bg-[#FFF9F2] border-[#FFE0D1] hover:border-[#4ECDC4]'
                    }`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-1.5 text-[10px] font-black">
                        <span
                          className={`px-1.5 py-0.5 rounded-md shrink-0 ${
                            isExclusive
                              ? 'bg-[#FFE0D1] text-[#FF6B6B]'
                              : 'bg-[#E6F9F7] text-[#0d9488]'
                          }`}
                        >
                          {isExclusive
                            ? t('home.stationTagExclusive', {
                                station: translateStationShort(selectedStation),
                              })
                            : t('home.stationTagAll')}
                        </span>
                        <span className="text-gray-500 tabular-nums shrink-0">
                          {t('home.approxDuration', { duration: formatDuration(q.minutes) })}
                        </span>
                        <span className="text-gray-400">·</span>
                        <span className="text-gray-500 truncate">{tq.categoryLabel}</span>
                      </div>
                      <p className="text-xs font-black text-[#2D3436] truncate">
                        {tq.title}
                      </p>
                    </div>
                    <span className="text-xs font-black text-[#FF6B6B] shrink-0 tabular-nums">
                      +{q.pts}{t('common.pt')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Station Stamp Book Summary Card */}
      {(() => {
        const unlockedCount = STATION_STAMPS.filter(
          (s) => (stationCounts[s.stationName] || 0) > 0
        ).length;
        const hasClaimableBonus = STAMP_MILESTONES.some(
          (m) => unlockedCount >= m.requiredStations && !claimedMilestones.includes(m.id)
        );

        return (
          <div className="bg-white rounded-3xl p-4.5 border-2 border-[#FFE0D1] shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-9 h-9 rounded-2xl bg-[#FFF4E5] text-[#FF9F43] flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm sm:text-base font-black text-[#2D3436] truncate">
                      {t('home.stampBookTitle')}
                    </h3>
                    {hasClaimableBonus && (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#FF6B6B] text-white shrink-0">
                        {t('home.stampBonusReady')}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-bold text-gray-500 tabular-nums">
                    {t('home.stampProgress', {
                      done: unlockedCount,
                      total: STATION_STAMPS.length,
                    })}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenStampBook}
                className="min-h-[40px] px-3.5 py-2 rounded-full bg-[#FFF9F2] hover:bg-[#FFE0D1]/60 border border-[#FFE0D1] text-xs font-black text-[#FF6B6B] cursor-pointer shrink-0 flex items-center gap-1"
              >
                <span>{t('home.stampDetails')}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {STATION_STAMPS.map((stamp) => {
                const count = stationCounts[stamp.stationName] || 0;
                const isStamped = count > 0;
                const isCurrent = selectedStation === stamp.stationName;

                return (
                  <button
                    key={stamp.stationId}
                    type="button"
                    onClick={onOpenStampBook}
                    className={`min-h-[68px] p-2 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                      isStamped
                        ? `${stamp.colorClass} shadow-2xs`
                        : 'bg-[#FFF9F2] border-dashed border-[#FFE0D1] hover:border-[#4ECDC4]'
                    } ${isCurrent ? 'ring-2 ring-[#FF6B6B]' : ''}`}
                  >
                    <span
                      className={`text-xl leading-none ${
                        isStamped ? '' : 'grayscale opacity-45'
                      }`}
                    >
                      {stamp.emoji}
                    </span>
                    <span className="text-[11px] font-black text-[#2D3436] leading-tight truncate max-w-full">
                      {translateStationShort(stamp.stationName)}
                    </span>
                    <span className="text-[10px] font-bold text-gray-500 tabular-nums">
                      {isStamped
                        ? t('home.stampCount', { count })
                        : t('home.stampUnvisited')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })()}

      {/* Safety Notice */}
      <div className="bg-[#F0FDFD] border border-[#FFE0D1] rounded-2xl p-3.5 flex items-start gap-3 text-xs text-[#2D3436]">
        <ShieldAlert className="w-4 h-4 text-[#FF6B6B] shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="font-black text-[#2D3436]">{t('home.promiseTitle')}</p>
          <p className="text-gray-600 font-medium leading-normal">
            {t('home.promiseBody')}
          </p>
        </div>
      </div>
    </div>
  );
};
