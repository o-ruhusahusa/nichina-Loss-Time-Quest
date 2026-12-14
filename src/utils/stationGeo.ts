import { NICHINAN_STATIONS, NichinanStation } from '../data/quests';
import { Quest, QuestTargetLocation } from '../types';

const EARTH_RADIUS_KM = 6371;

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function calculateDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

export function formatDistanceMeters(meters: number): string {
  if (meters < 1000) {
    return `約${Math.max(1, Math.round(meters))}m`;
  }
  return `約${(meters / 1000).toFixed(1)}km`;
}

export function getStationInfo(stationName: string): NichinanStation {
  return (
    NICHINAN_STATIONS.find((s) => s.name === stationName) || NICHINAN_STATIONS[0]
  );
}

export function calculateBearingDegrees(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const phi1 = toRadians(lat1);
  const phi2 = toRadians(lat2);
  const dLambda = toRadians(lng2 - lng1);
  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
  const theta = Math.atan2(y, x);
  return ((theta * 180) / Math.PI + 360) % 360;
}

const COMPASS_DIRECTIONS = [
  { label: '北', shortLabel: 'N' },
  { label: '北東', shortLabel: 'NE' },
  { label: '東', shortLabel: 'E' },
  { label: '南東', shortLabel: 'SE' },
  { label: '南', shortLabel: 'S' },
  { label: '南西', shortLabel: 'SW' },
  { label: '西', shortLabel: 'W' },
  { label: '北西', shortLabel: 'NW' },
] as const;

export function getCompassDirection(degrees: number): {
  label: string;
  shortLabel: string;
  degrees: number;
} {
  const normalized = ((degrees % 360) + 360) % 360;
  const idx = Math.round(normalized / 45) % 8;
  return {
    ...COMPASS_DIRECTIONS[idx],
    degrees: Math.round(normalized),
  };
}

export function estimateWalkingStats(straightDistanceMeters: number): {
  roadMeters: number;
  oneWayMinutes: number;
  roundTripMinutes: number;
} {
  if (straightDistanceMeters <= 30) {
    return {
      roadMeters: Math.max(0, Math.round(straightDistanceMeters)),
      oneWayMinutes: 1,
      roundTripMinutes: 2,
    };
  }
  const roadMeters = Math.round(straightDistanceMeters * 1.22);
  const oneWayMinutes = Math.max(1, Math.round(roadMeters / 75));
  return {
    roadMeters,
    oneWayMinutes,
    roundTripMinutes: oneWayMinutes * 2,
  };
}

export function resolveQuestTarget(
  quest: Quest,
  selectedStation: string
): QuestTargetLocation {
  if (quest.targetLocation) {
    return quest.targetLocation;
  }

  const station = getStationInfo(selectedStation);

  const radiusMeters =
    quest.minutes <= 15 ? 350 : quest.minutes <= 35 ? 600 : 1200;

  return {
    name: `${station.name}周辺（${quest.locationHint}）`,
    lat: station.lat,
    lng: station.lng,
    radiusMeters,
  };
}

