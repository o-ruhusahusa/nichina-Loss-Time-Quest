export type TrainDirection = 'up' | 'down';

export interface TrainDeparture {
  time: string; // "HH:MM"
  direction: TrainDirection; // 'up' = 上り（宮崎・南宮崎方面）, 'down' = 下り（油津・南郷・志布志方面）
  trainType: '普通' | '快速';
  trainName?: string;
  dest: string; // 行先 (e.g. "宮崎", "南宮崎", "油津", "南郷", "志布志")
  note?: string;
}

export interface NextTrainEntry extends TrainDeparture {
  minutesUntil: number;
  isTomorrow: boolean;
}

export const JR_KYUSHU_NICHINAN_TIMETABLE_URL =
  'https://www.jrkyushu-timetable.jp/jr-k_time/r_nitinan.html';

export const JR_KYUSHU_STATION_TIMETABLE_URLS: Record<string, string> = {
  '油津駅': 'https://www.jrkyushu-timetable.jp/cgi-bin/jr-k_time/tt_dep.cgi?c=28820',
  '飫肥駅': 'https://www.jrkyushu-timetable.jp/cgi-bin/jr-k_time/tt_dep.cgi?c=28832',
  '日南駅': 'https://www.jrkyushu-timetable.jp/cgi-bin/jr-k_time/tt_dep.cgi?c=28869',
  '南郷駅': 'https://www.jrkyushu-timetable.jp/cgi-bin/jr-k_time/tt_dep.cgi?c=28865',
  '北郷駅': 'https://www.jrkyushu-timetable.jp/cgi-bin/jr-k_time/tt_dep.cgi?c=28843',
  '伊比井駅': 'https://www.jrkyushu-timetable.jp/cgi-bin/jr-k_time/tt_dep.cgi?c=28824',
};

export function getStationTimetableUrl(stationName: string): string {
  return JR_KYUSHU_STATION_TIMETABLE_URLS[stationName] || JR_KYUSHU_NICHINAN_TIMETABLE_URL;
}

/**
 * JR日南線 主要6駅の実際の定期列車ダイヤ（普通・快速日南マリーン号）
 * ※観光特急「海幸山幸」は車両リニューアル工事（2026年12月〜2027年春予定）に伴う運休中のため除外しています。
 * ※平日・土休日の基本ダイヤは共通ですが、保守工事による計画運休や臨時変更・遅延がある場合があります。
 */
export const NICHINAN_STATION_TIMETABLE: Record<string, TrainDeparture[]> = {
  '油津駅': [
    // 上り（宮崎・南宮崎方面）
    { time: '05:28', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '06:24', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '07:10', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '07:37', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '08:53', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '10:59', direction: 'up', trainType: '普通', dest: '南宮崎', note: '当駅始発' },
    { time: '14:50', direction: 'up', trainType: '普通', dest: '南宮崎', note: '当駅始発' },
    { time: '16:40', direction: 'up', trainType: '普通', dest: '宮崎', note: '当駅始発' },
    { time: '17:47', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '18:40', direction: 'up', trainType: '普通', dest: '南宮崎', note: '当駅始発' },
    { time: '19:40', direction: 'up', trainType: '普通', dest: '宮崎', note: '当駅始発' },
    { time: '20:45', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '21:29', direction: 'up', trainType: '快速', trainName: '日南マリーン号', dest: '南宮崎' },
    // 下り（南郷・志布志方面）
    { time: '06:21', direction: 'down', trainType: '普通', dest: '志布志' },
    { time: '06:45', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '07:37', direction: 'down', trainType: '普通', dest: '志布志' },
    { time: '14:01', direction: 'down', trainType: '普通', dest: '志布志', note: '当駅始発' },
    { time: '15:11', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '16:18', direction: 'down', trainType: '普通', dest: '志布志', note: '当駅始発' },
    { time: '17:02', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '18:24', direction: 'down', trainType: '普通', dest: '志布志', note: '当駅始発' },
    { time: '20:00', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '20:24', direction: 'down', trainType: '普通', dest: '志布志', note: '当駅始発' },
    { time: '21:05', direction: 'down', trainType: '普通', dest: '南郷' },
  ],
  '飫肥駅': [
    // 上り（宮崎・南宮崎方面）
    { time: '05:38', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '06:35', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '07:28', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '07:52', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '09:03', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '11:09', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '15:00', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '16:52', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '17:57', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '18:50', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '19:50', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '20:55', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '21:40', direction: 'up', trainType: '快速', trainName: '日南マリーン号', dest: '南宮崎' },
    // 下り（油津・南郷・志布志方面）
    { time: '06:11', direction: 'down', trainType: '普通', dest: '志布志', note: '当駅始発' },
    { time: '06:34', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '07:27', direction: 'down', trainType: '普通', dest: '志布志' },
    { time: '09:50', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '13:14', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '15:00', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '16:00', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '16:52', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '17:58', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '18:50', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '19:50', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '20:55', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '22:56', direction: 'down', trainType: '普通', dest: '油津' },
  ],
  '日南駅': [
    // 上り（宮崎・南宮崎方面）
    { time: '05:32', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '06:28', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '07:14', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '07:41', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '08:57', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '11:03', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '14:54', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '16:44', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '17:51', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '18:44', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '19:44', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '20:49', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '21:34', direction: 'up', trainType: '快速', trainName: '日南マリーン号', dest: '南宮崎' },
    // 下り（油津・南郷・志布志方面）
    { time: '06:17', direction: 'down', trainType: '普通', dest: '志布志' },
    { time: '06:41', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '07:33', direction: 'down', trainType: '普通', dest: '志布志' },
    { time: '09:56', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '13:20', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '15:06', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '16:06', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '16:58', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '18:04', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '18:56', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '19:56', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '21:01', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '23:02', direction: 'down', trainType: '普通', dest: '油津' },
  ],
  '南郷駅': [
    // 上り（油津・宮崎方面）
    { time: '05:15', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '06:05', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '06:58', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '07:20', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '08:41', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '10:24', direction: 'up', trainType: '普通', dest: '油津' },
    { time: '17:35', direction: 'up', trainType: '普通', dest: '宮崎', note: '当駅始発' },
    { time: '17:51', direction: 'up', trainType: '普通', dest: '油津' },
    { time: '19:01', direction: 'up', trainType: '普通', dest: '油津' },
    { time: '20:32', direction: 'up', trainType: '普通', dest: '南宮崎', note: '当駅始発' },
    { time: '21:17', direction: 'up', trainType: '快速', trainName: '日南マリーン号', dest: '南宮崎' },
    // 下り（串間・志布志方面）
    { time: '06:34', direction: 'down', trainType: '普通', dest: '志布志' },
    { time: '07:50', direction: 'down', trainType: '普通', dest: '志布志' },
    { time: '14:14', direction: 'down', trainType: '普通', dest: '志布志' },
    { time: '16:30', direction: 'down', trainType: '普通', dest: '志布志' },
    { time: '18:37', direction: 'down', trainType: '普通', dest: '志布志' },
    { time: '20:43', direction: 'down', trainType: '普通', dest: '志布志' },
  ],
  '北郷駅': [
    // 上り（宮崎・南宮崎方面）
    { time: '05:49', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '06:46', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '07:39', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '08:03', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '09:14', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '11:20', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '15:11', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '17:03', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '18:08', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '19:01', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '20:01', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '21:06', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '21:49', direction: 'up', trainType: '快速', trainName: '日南マリーン号', dest: '南宮崎' },
    // 下り（飫肥・油津・志布志方面）
    { time: '06:18', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '07:16', direction: 'down', trainType: '普通', dest: '志布志' },
    { time: '09:39', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '13:03', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '14:40', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '15:41', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '16:41', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '17:36', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '18:36', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '19:35', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '20:35', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '22:45', direction: 'down', trainType: '普通', dest: '油津' },
  ],
  '伊比井駅': [
    // 上り（青島・南宮崎・宮崎方面）
    { time: '06:04', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '07:02', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '07:51', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '08:15', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '09:26', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '11:32', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '15:28', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '17:23', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '18:23', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '19:23', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '20:22', direction: 'up', trainType: '普通', dest: '宮崎' },
    { time: '21:18', direction: 'up', trainType: '普通', dest: '南宮崎' },
    { time: '22:01', direction: 'up', trainType: '快速', trainName: '日南マリーン号', dest: '南宮崎' },
    // 下り（北郷・油津・志布志方面）
    { time: '06:04', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '07:03', direction: 'down', trainType: '普通', dest: '志布志' },
    { time: '09:26', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '12:50', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '14:19', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '15:28', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '16:28', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '17:23', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '18:23', direction: 'down', trainType: '普通', dest: '油津' },
    { time: '19:22', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '20:22', direction: 'down', trainType: '普通', dest: '南郷' },
    { time: '22:32', direction: 'down', trainType: '普通', dest: '油津' },
  ],
};

function toMinutesOfDay(timeStr: string): number {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

export function getStationTimetable(stationName: string): TrainDeparture[] {
  return NICHINAN_STATION_TIMETABLE[stationName] || [];
}

export function getNextTrainByDirection(
  stationName: string,
  direction: TrainDirection,
  now: Date = new Date()
): NextTrainEntry | null {
  const list = getStationTimetable(stationName)
    .filter((d) => d.direction === direction)
    .sort((a, b) => toMinutesOfDay(a.time) - toMinutesOfDay(b.time));

  if (list.length === 0) return null;

  const currentMins = now.getHours() * 60 + now.getMinutes();

  const todayNext = list.find((item) => toMinutesOfDay(item.time) > currentMins);
  if (todayNext) {
    return {
      ...todayNext,
      minutesUntil: toMinutesOfDay(todayNext.time) - currentMins,
      isTomorrow: false,
    };
  }

  // All today's trains have departed -> return tomorrow's first train
  const firstTomorrow = list[0];
  return {
    ...firstTomorrow,
    minutesUntil: 24 * 60 - currentMins + toMinutesOfDay(firstTomorrow.time),
    isTomorrow: true,
  };
}

export function getUpcomingTrainsForStation(
  stationName: string,
  directionFilter: 'all' | TrainDirection = 'all',
  now: Date = new Date(),
  limit = 4
): NextTrainEntry[] {
  const list = getStationTimetable(stationName).filter((d) =>
    directionFilter === 'all' ? true : d.direction === directionFilter
  );

  if (list.length === 0) return [];

  const currentMins = now.getHours() * 60 + now.getMinutes();

  const upcomingToday: NextTrainEntry[] = list
    .filter((item) => toMinutesOfDay(item.time) > currentMins)
    .sort((a, b) => toMinutesOfDay(a.time) - toMinutesOfDay(b.time))
    .map((item) => ({
      ...item,
      minutesUntil: toMinutesOfDay(item.time) - currentMins,
      isTomorrow: false,
    }));

  if (upcomingToday.length >= limit) {
    return upcomingToday.slice(0, limit);
  }

  // Fill remaining slots with tomorrow's earliest trains if late evening
  const tomorrowList: NextTrainEntry[] = [...list]
    .sort((a, b) => toMinutesOfDay(a.time) - toMinutesOfDay(b.time))
    .map((item) => ({
      ...item,
      minutesUntil: 24 * 60 - currentMins + toMinutesOfDay(item.time),
      isTomorrow: true,
    }));

  return [...upcomingToday, ...tomorrowList].slice(0, limit);
}

export function formatMinutesUntilLabel(minutes: number): string {
  if (minutes < 60) return `あと${minutes}分`;
  const hrs = Math.floor(minutes / 60);
  const rem = minutes % 60;
  return rem === 0 ? `あと${hrs}時間` : `あと${hrs}時間${rem}分`;
}
