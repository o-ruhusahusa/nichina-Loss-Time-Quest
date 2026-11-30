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
} from 'lucide-react';
import { Quest, QuestMinutes, Group, UserProfile } from '../types';
import {
  ALL_QUESTS,
  STATION_SAMPLE_DEPARTURES,
  formatDurationLabel,
} from '../data/quests';
import { STATION_STAMPS, STAMP_MILESTONES } from '../data/stamps';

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
}

function getSecondsUntilDeparture(timeStr: string): number | null {
  if (!timeStr || !/^\d{2}:\d{2}$/.test(timeStr)) return null;
  const [h, m] = timeStr.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  const now = new Date();
  const target = new Date(now);
  target.setHours(h, m, 0, 0);
  // If selected time already passed earlier today by more than 10 minutes, assume next occurrence or treat as passed
  const diffSec = Math.floor((target.getTime() - now.getTime()) / 1000);
  if (diffSec < -600) {
    // Next day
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
}) => {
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
  const [nowTick, setNowTick] = useState<number>(Date.now());

  useEffect(() => {
    setMinutesInput(String(selectedMinutes));
    try {
      localStorage.setItem('nichinan_selected_minutes', String(selectedMinutes));
    } catch {
      // ignore
    }
  }, [selectedMinutes]);

  // Real-time countdown ticker
  useEffect(() => {
    if (!departureTime) return;
    const interval = setInterval(() => {
      setNowTick(Date.now());
    }, 1000);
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
  }, [departureTime]); // only on explicit change of departureTime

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

      // Prefer quests whose duration closely matches the chosen lost time
      const aDiff = Math.abs(selectedMinutes - a.minutes);
      const bDiff = Math.abs(selectedMinutes - b.minutes);
      if (aDiff !== bDiff) return aDiff - bDiff;
      return b.pts - a.pts;
    });
  }, [selectedMinutes, selectedStation, stationPriorityOnly]);

  const [recommendedQuest, setRecommendedQuest] = useState<Quest | null>(() => {
    return stationMatchedQuests[0] || ALL_QUESTS[0];
  });

  // Update recommended quest when station or minutes filter changes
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

  const formatCountdown = (sec: number) => {
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const remSec = sec % 60;
    if (hrs > 0) {
      return `${hrs}時間 ${String(mins).padStart(2, '0')}分 ${String(remSec).padStart(2, '0')}秒`;
    }
    return `${String(mins).padStart(2, '0')}分 ${String(remSec).padStart(2, '0')}秒`;
  };

  const sampleDepartures = STATION_SAMPLE_DEPARTURES[selectedStation] || [];

  return (
    <div id="home-screen" className="space-y-4 animate-in fade-in duration-150">
      {/* 5-Minute Departure Alert Banner */}
      {isFiveMinuteAlert && (
        <div
          role="alert"
          className="bg-red-50 border-2 border-red-400 text-red-900 rounded-2xl p-4 shadow-sm flex items-start gap-3"
        >
          <BellRing className="w-5 h-5 text-red-600 shrink-0 mt-0.5 animate-bounce" />
          <div className="flex-1 space-y-0.5">
            <p className="text-sm font-black text-red-700">
              発車5分前アラート（残り {formatCountdown(secondsLeft!)}）
            </p>
            <p className="text-xs font-bold text-red-800">
              {selectedStation} {departureTime}発の列車が近づいています。安全のためホームへ移動しましょう！
            </p>
          </div>
        </div>
      )}

      {isDeparted && departureTime && (
        <div className="bg-amber-50 border-2 border-amber-300 text-amber-900 rounded-2xl p-3.5 flex items-center justify-between gap-3">
          <div className="text-xs font-bold">
            設定した発車時刻（{departureTime}）になりました。次の便を設定しますか？
          </div>
          <button
            type="button"
            onClick={() => onSetDepartureTime('')}
            className="text-xs font-black px-3 py-1.5 rounded-full bg-white border border-amber-300 text-amber-800 cursor-pointer shrink-0"
          >
            リセット
          </button>
        </div>
      )}

      {/* Ongoing active quest notice */}
      {activeQuest && (
        <div className="bg-[#FFF4E5] border-2 border-[#FFD3A3] text-[#2D3436] rounded-3xl p-4 shadow-xs flex items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <span className="text-[11px] font-black text-[#FF6B6B] uppercase tracking-wider">
              進行中のクエスト
            </span>
            <h3 className="font-black text-sm sm:text-base text-[#2D3436] truncate">
              {activeQuest.title}
            </h3>
            <p className="text-xs font-bold text-[#A0522D]">
              クリアで <span className="text-[#FF6B6B] font-black">+{activeQuest.pts}pt</span> ゲット！
            </p>
          </div>
          <button
            type="button"
            onClick={onResumeActiveQuest}
            className="shrink-0 min-h-[44px] bg-[#FF6B6B] hover:bg-[#FF5252] text-white font-black text-xs sm:text-sm px-4 py-2.5 rounded-full shadow-sm flex items-center gap-1 transition-transform active:scale-95 cursor-pointer"
          >
            <span>再開</span>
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
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-2xl bg-[#F0FDFD] text-[#0d9488] flex items-center justify-center shrink-0">
                  <Train className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm sm:text-base font-black text-[#2D3436] leading-tight">
                    次の列車の発車時刻
                  </h2>
                  <p className="text-[11px] font-bold text-gray-500">
                    {selectedStation} · 5分前アラート付き
                  </p>
                </div>
              </div>
              {departureTime && (
                <button
                  type="button"
                  onClick={() => onSetDepartureTime('')}
                  className="min-w-[36px] min-h-[36px] rounded-full text-gray-400 hover:text-[#FF6B6B] hover:bg-[#FFF9F2] flex items-center justify-center cursor-pointer"
                  title="タイマー解除"
                  aria-label="タイマー解除"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {secondsLeft !== null && secondsLeft > 0 ? (
              <div
                className={`rounded-2xl p-3.5 border text-center space-y-1 ${
                  isFiveMinuteAlert
                    ? 'bg-red-50 border-red-300'
                    : 'bg-[#F0FDFD] border-[#4ECDC4]/40'
                }`}
              >
                <p className="text-[11px] font-bold text-gray-600">
                  {selectedStation} {departureTime}発 まであと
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
              <div className="flex items-center gap-2">
                <input
                  type="time"
                  value={departureTime}
                  onChange={(e) => onSetDepartureTime(e.target.value)}
                  className="flex-1 min-h-[44px] text-sm font-black px-3 py-2 rounded-xl border-2 border-[#FFE0D1] bg-[#FFF9F2] focus:border-[#4ECDC4] focus:outline-none tabular-nums"
                  aria-label="次の列車の発車時刻を入力"
                />
                <button
                  type="button"
                  onClick={() => handleSetQuickMinutesFromNow(35)}
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-[#F0FDFD] hover:bg-[#4ECDC4]/20 text-[#0d9488] border border-[#4ECDC4]/40 text-xs font-black cursor-pointer whitespace-nowrap"
                >
                  35分後に設定
                </button>
              </div>
            )}

            {/* Quick sample timetable chips */}
            <div className="space-y-1">
              <p className="text-[11px] font-bold text-gray-500">
                {selectedStation}の目安発車時刻から選ぶ：
              </p>
              <div className="flex flex-wrap gap-1.5">
                {sampleDepartures.map((dep) => (
                  <button
                    key={dep.time}
                    type="button"
                    onClick={() => onSetDepartureTime(dep.time)}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-black border transition-colors cursor-pointer tabular-nums ${
                      departureTime === dep.time
                        ? 'bg-[#4ECDC4] text-white border-[#3CBFB6]'
                        : 'bg-[#FFF9F2] text-[#2D3436] border-[#FFE0D1] hover:bg-[#FFE0D1]/60'
                    }`}
                  >
                    {dep.time} {dep.dest}
                  </button>
                ))}
              </div>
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
                      Lv.{activeGroup.level} · {activeGroup.totalPoints}pt · 個人・仲間へ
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
                      {profile.name} の個人チャレンジ
                    </p>
                    <p className="text-[11px] font-bold text-gray-500 truncate tabular-nums">
                      {points}pt · 記録 {soloPostCount}件 · ソロミッション＆仲間へ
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
                  ロスタイムの長さを自由に設定
                </h2>
                <p className="text-[11px] font-bold text-gray-500 truncate">
                  {minutesLeft !== null
                    ? `発車まで残り約${minutesLeft}分に合わせて提案中`
                    : '5分〜240分まで好きな時間で設定できます'}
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
                aria-label="5分減らす"
                title="-5分"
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
                  aria-label="ロスタイムの分数"
                  className="w-20 text-center text-2xl font-black text-[#FF6B6B] bg-white rounded-xl border-2 border-[#FFE0D1] focus:border-[#4ECDC4] focus:outline-none py-1 tabular-nums"
                />
                <span className="text-sm font-black text-[#2D3436]">分</span>
                {selectedMinutes >= 60 && (
                  <span className="text-xs font-bold text-gray-500 tabular-nums">
                    （{formatDurationLabel(selectedMinutes)}）
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleSelectMinutes(selectedMinutes + 5)}
                disabled={selectedMinutes >= 240}
                className="min-w-[44px] min-h-[44px] rounded-xl bg-white border-2 border-[#FFE0D1] hover:border-[#4ECDC4] text-[#2D3436] flex items-center justify-center cursor-pointer disabled:opacity-40"
                aria-label="5分増やす"
                title="+5分"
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
                aria-label="ロスタイムの長さをスライダーで調整"
                className="w-full accent-[#4ECDC4] cursor-pointer h-2"
              />
              <div className="flex justify-between text-[10px] font-bold text-gray-400 tabular-nums">
                <span>5分</span>
                <span>45分</span>
                <span>90分</span>
                <span>180分+</span>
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
                  {formatDurationLabel(preset)}
                </button>
              ))}
            </div>
          </div>

          {selectedMinutes < 10 && (
            <p className="text-[11px] font-bold text-[#FF6B6B] bg-[#FFF2F0] px-3 py-1.5 rounded-xl border border-[#FF6B6B]/30">
              残り時間が短いため、ホーム付近でサッと撮れる10分クエストを表示しています。乗り遅れにご注意ください！
            </p>
          )}

          <div className="flex items-center justify-between pt-1 text-xs">
            <span className="font-bold text-gray-500 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#FF6B6B]" />
              <span>{selectedStation}に合うクエスト優先</span>
            </span>
            <button
              type="button"
              onClick={() => setStationPriorityOnly((v) => !v)}
              className={`px-3 py-1 rounded-lg font-black text-[11px] cursor-pointer transition-colors border ${
                stationPriorityOnly
                  ? 'bg-[#FFE0D1] text-[#FF6B6B] border-[#FF6B6B]/40'
                  : 'bg-gray-100 text-gray-600 border-gray-200'
              }`}
            >
              {stationPriorityOnly ? 'この駅向けのみ' : '全駅のクエスト'}
            </button>
          </div>
        </div>
      </div>

      {/* Recommended Quest Container */}
      <div className="bg-white rounded-3xl p-5 border-2 border-[#FFE0D1] shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-black text-[#2D3436]">
              {selectedStation}のおすすめクエスト
            </h3>
            <p className="text-xs font-bold text-gray-500 tabular-nums">
              {selectedMinutes}分以内で挑戦できる候補 {stationMatchedQuests.length} 件から提案中
            </p>
          </div>

          <button
            id="shuffle-quest-btn"
            type="button"
            onClick={handleShuffle}
            disabled={stationMatchedQuests.length <= 1}
            className="min-h-[40px] flex items-center gap-1.5 text-xs font-black text-[#0d9488] hover:bg-[#4ECDC4]/15 px-3.5 py-2 rounded-full bg-[#F0FDFD] border border-[#4ECDC4]/40 transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>シャッフル</span>
          </button>
        </div>

        {recommendedQuest ? (
          <div className="border-2 border-[#FFE0D1] rounded-2xl p-4.5 bg-[#FFF9F2] space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-gray-600">
              <span className="flex items-center gap-1.5 font-black text-[#2D3436]">
                <Compass className="w-4 h-4 text-[#4ECDC4]" />
                <span>
                  {recommendedQuest.stations.includes(selectedStation)
                    ? `${selectedStation}限定おすすめ`
                    : `${selectedStation}周辺`}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-gray-500">{recommendedQuest.categoryLabel}</span>
              </span>
              <span className="font-black text-[#6B4E16] tabular-nums">
                目安 約{formatDurationLabel(recommendedQuest.minutes)}
              </span>
            </div>

            <div className="space-y-1.5">
              <h4 id="quest-title" className="text-lg font-black text-[#2D3436] leading-snug">
                {recommendedQuest.title}
              </h4>
              <p id="quest-desc" className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                {recommendedQuest.desc}
              </p>
            </div>

            <div className="pt-2 border-t border-[#FFE0D1] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
              <div className="text-gray-600 font-bold">
                <span className="text-[#0d9488] font-black">目安エリア: </span>
                <span>{recommendedQuest.locationHint}</span>
              </div>
              <div className="flex items-baseline gap-1 shrink-0">
                <span className="text-xs text-gray-500 font-bold">報酬</span>
                <span className="text-xl font-black text-[#FF6B6B] tabular-nums">
                  +{recommendedQuest.pts}
                </span>
                <span className="text-xs font-black text-gray-500">pt</span>
              </div>
            </div>

            <button
              id="start-quest-btn"
              type="button"
              onClick={() => onStartQuest(recommendedQuest)}
              className="w-full min-h-[48px] mt-2 py-3.5 px-5 rounded-full text-white font-black text-sm sm:text-base btn-vibrant-coral shadow-md cursor-pointer flex items-center justify-center gap-2 transition-all"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>このクエストに挑戦する</span>
            </button>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-400 font-bold text-xs">
            条件に合うクエストがありません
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
                      日南線 駅スタンプ帳
                    </h3>
                    {hasClaimableBonus && (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#FF6B6B] text-white shrink-0">
                        ボーナス受取可
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-bold text-gray-500 tabular-nums">
                    現在 {unlockedCount} / {STATION_STAMPS.length} 駅達成 · クエストクリアで押印
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenStampBook}
                className="min-h-[40px] px-3.5 py-2 rounded-full bg-[#FFF9F2] hover:bg-[#FFE0D1]/60 border border-[#FFE0D1] text-xs font-black text-[#FF6B6B] cursor-pointer shrink-0 flex items-center gap-1"
              >
                <span>詳細・報酬</span>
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
                    <span className="text-[11px] font-black text-[#2D3436] leading-tight">
                      {stamp.stationName.replace('駅', '')}
                    </span>
                    <span className="text-[10px] font-bold text-gray-500 tabular-nums">
                      {isStamped ? `${count}回` : '未'}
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
          <p className="font-black text-[#2D3436]">日南線ロスタイムのお約束</p>
          <p className="text-gray-600 font-medium leading-normal">
            列車は発車の5分前にはホームへ！上の発車時刻タイマーを設定しておくと5分前にお知らせします。
          </p>
        </div>
      </div>
    </div>
  );
};
