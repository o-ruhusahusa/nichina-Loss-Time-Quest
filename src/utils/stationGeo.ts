import { NICHINAN_STATIONS, NichinanStation } from '../data/quests';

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

export function findNearestStation(
  lat: number,
  lng: number
): { station: NichinanStation; distanceKm: number } {
  let bestStation = NICHINAN_STATIONS[0];
  let minDistanceKm = calculateDistanceKm(lat, lng, bestStation.lat, bestStation.lng);

  for (let i = 1; i < NICHINAN_STATIONS.length; i++) {
    const candidate = NICHINAN_STATIONS[i];
    const dist = calculateDistanceKm(lat, lng, candidate.lat, candidate.lng);
    if (dist < minDistanceKm) {
      minDistanceKm = dist;
      bestStation = candidate;
    }
  }

  return { station: bestStation, distanceKm: minDistanceKm };
}

export function formatDistanceKm(distanceKm: number): string {
  if (distanceKm < 1) {
    const meters = Math.max(10, Math.round((distanceKm * 1000) / 10) * 10);
    return `約${meters}m`;
  }
  if (distanceKm < 10) {
    return `約${distanceKm.toFixed(1)}km`;
  }
  return `約${Math.round(distanceKm)}km`;
}
