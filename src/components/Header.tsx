import React, { useState } from 'react';
import { Train, Sparkles, MapPin, Info, X, LocateFixed } from 'lucide-react';
import { NICHINAN_STATIONS } from '../data/quests';
import { UserProfile } from '../types';
import { formatDistanceKm } from '../utils/stationGeo';

export type GeoStatus = 'idle' | 'locating' | 'active' | 'denied' | 'unavailable' | 'error';

interface HeaderProps {
  points: number;
  selectedStation: string;
  onSelectStation: (stationName: string) => void;
  profile: UserProfile;
  onOpenProfile: () => void;
  autoLocateEnabled: boolean;
  geoStatus: GeoStatus;
  nearestDistanceKm: number | null;
  onToggleOrRefreshGeo: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  points,
  selectedStation,
  onSelectStation,
  profile,
  onOpenProfile,
  autoLocateEnabled,
  geoStatus,
  nearestDistanceKm,
  onToggleOrRefreshGeo,
}) => {
  const [showInfoModal, setShowInfoModal] = useState(false);

  const getRankInfo = (pts: number) => {
    if (pts >= 500) return { title: '日南レジェンド' };
    if (pts >= 300) return { title: '油津マスター' };
    if (pts >= 150) return { title: '飫肥探検家' };
    if (pts >= 50) return { title: '待ち時間ルーキー' };
    return { title: '見習い冒険者' };
  };

  const rank = getRankInfo(points);

  const geoLabel = (() => {
    if (!autoLocateEnabled) return 'GPS自動';
    if (geoStatus === 'locating') return '測位中...';
    if (geoStatus === 'denied') return '位置未許可';
    if (geoStatus === 'unavailable' || geoStatus === 'error') return 'GPS再試行';
    if (nearestDistanceKm !== null) return `GPS ${formatDistanceKm(nearestDistanceKm)}`;
    return 'GPS自動';
  })();

  return (
    <>
      <header className="bg-[#FF6B6B] text-white px-4 py-2.5 shadow-sm sticky top-0 z-30">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="bg-white p-1.5 rounded-xl shadow-sm flex items-center justify-center shrink-0">
              <Train className="w-5 h-5 text-[#FF6B6B]" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-black tracking-tight leading-tight text-white truncate">
                日南ロスタイム・クエスト
              </h1>
              <div className="flex items-center gap-1.5 text-[11px] text-white/95 font-bold mt-0.5 flex-wrap">
                <div className="flex items-center gap-1 min-w-0">
                  <MapPin className="w-3 h-3 text-[#FFE066] shrink-0" />
                  <select
                    id="station-selector"
                    value={selectedStation}
                    onChange={(e) => onSelectStation(e.target.value)}
                    className="bg-black/15 text-white font-black rounded-lg px-2 py-0.5 text-[11px] outline-none cursor-pointer border border-white/30 focus:ring-2 focus:ring-[#FFE066] max-w-[155px] sm:max-w-none truncate"
                    aria-label="乗車駅を選択"
                  >
                    {NICHINAN_STATIONS.map((s) => (
                      <option key={s.id} value={s.name} className="text-[#2D3436] bg-white font-bold">
                        {s.name} ({s.note})
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={onToggleOrRefreshGeo}
                  title={
                    autoLocateEnabled
                      ? '現在地から最寄り駅を自動選択中（タップで再測位 / OFF）'
                      : '現在地から最寄り駅へ自動切替する'
                  }
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-black flex items-center gap-1 cursor-pointer transition-colors border shrink-0 tabular-nums ${
                    autoLocateEnabled && geoStatus === 'active'
                      ? 'bg-[#0d9488] text-white border-white/40'
                      : autoLocateEnabled && geoStatus === 'locating'
                        ? 'bg-[#FFE066] text-[#6B4E16] border-[#FFCC00]'
                        : 'bg-black/20 hover:bg-black/35 text-white border-white/30'
                  }`}
                >
                  <LocateFixed className="w-3 h-3 shrink-0" />
                  <span>{geoLabel}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenProfile}
              className="min-h-[40px] px-2.5 py-1 rounded-full bg-white/20 hover:bg-white/30 active:scale-95 flex items-center gap-1.5 text-white transition-all cursor-pointer border border-white/25"
              title="プロフィールを編集"
            >
              <span className="text-sm leading-none">{profile.avatar}</span>
              <span className="text-xs font-black max-w-[72px] truncate hidden xs:inline sm:inline">
                {profile.name}
              </span>
            </button>

            <button
              id="app-info-btn"
              type="button"
              onClick={() => setShowInfoModal(true)}
              className="min-w-[40px] min-h-[40px] rounded-full bg-white/20 hover:bg-white/30 active:scale-95 flex items-center justify-center text-white transition-all cursor-pointer"
              title="アプリについて"
              aria-label="アプリについて"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Non-sticky Point & Status Strip so sticky chrome stays compact on mobile */}
      <div className="bg-[#FFF9F2] border-b border-[#FFE0D1] px-4 py-2 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#FF9F43] shrink-0" />
          <span className="font-bold text-[#6B4E16]">保有ポイント:</span>
          <span id="point-display" className="text-lg font-black text-[#FF6B6B] tabular-nums">
            {points}
          </span>
          <span className="font-black text-gray-500">pt</span>
        </div>

        <div className="flex items-center gap-1.5 font-black text-[#6B4E16] tabular-nums">
          <span className="text-[11px] text-[#A0522D]">ランク</span>
          <span aria-hidden="true">·</span>
          <span>{rank.title}</span>
        </div>
      </div>

      {/* Info Modal */}
      {showInfoModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-[#FFF9F2] rounded-3xl max-w-sm w-full p-6 shadow-2xl relative border-4 border-[#FFE0D1]">
            <button
              type="button"
              onClick={() => setShowInfoModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full hover:bg-white transition-colors cursor-pointer"
              aria-label="閉じる"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2.5 text-[#FF6B6B] mb-3">
              <div className="bg-white p-2 rounded-xl shadow-xs">
                <Train className="w-6 h-6 text-[#FF6B6B]" />
              </div>
              <h3 className="font-black text-lg text-[#2D3436] pr-6">日南ロスタイム・クエスト</h3>
            </div>
            <p className="text-xs text-gray-600 font-medium leading-relaxed mb-4">
              JR日南線は運行本数が限られ、次の列車まで30分〜2時間以上待つこともあります。
              そんな「ロスタイム（待ち時間）」を日南の魅力発見クエストや友達との思い出づくりに変えるローカル体験アプリです！
            </p>
            <div className="bg-[#F0FDFD] border-2 border-[#4ECDC4]/50 rounded-2xl p-3.5 text-xs text-gray-700 space-y-2 mb-4">
              <div className="font-black text-[#0d9488]">あそびかたの流れ</div>
              <p className="font-bold">1. 駅と「次の発車時刻」または待ち時間を選ぶ</p>
              <p className="font-bold">2. 駅にぴったりのおすすめクエストに挑戦！</p>
              <p className="font-bold">3. 写真を撮ってクリア報告＆グループで共有</p>
              <p className="font-bold">4. 貯まったポイントでお得な限定クーポンと交換！</p>
            </div>
            <div className="bg-[#FFF4E5] border border-[#FFD3A3] text-xs text-[#A0522D] rounded-xl p-2.5 font-bold mb-4">
              注意: 列車の発車5分前にはホームへ戻りましょう！
            </div>
            <button
              type="button"
              onClick={() => setShowInfoModal(false)}
              className="w-full min-h-[44px] py-3 rounded-full text-white font-black text-sm btn-vibrant-coral shadow-md cursor-pointer"
            >
              わかった！冒険をはじめる
            </button>
          </div>
        </div>
      )}
    </>
  );
};
