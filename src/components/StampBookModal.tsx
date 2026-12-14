import React from 'react';
import { X, Award, CheckCircle2, MapPin, Sparkles, Compass } from 'lucide-react';
import confetti from 'canvas-confetti';
import { STATION_STAMPS, STAMP_MILESTONES } from '../data/stamps';
import { StampMilestone } from '../types';
import { useI18n } from '../i18n/LanguageContext';

interface StampBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  stationCounts: Record<string, number>;
  claimedMilestones: string[];
  onClaimMilestone: (milestone: StampMilestone) => void;
  selectedStation: string;
  onSelectStation: (stationName: string) => void;
}

export const StampBookModal: React.FC<StampBookModalProps> = ({
  isOpen,
  onClose,
  stationCounts,
  claimedMilestones,
  onClaimMilestone,
  selectedStation,
  onSelectStation,
}) => {
  const { t, translateStation, translateStamp, translateStampMilestone } = useI18n();

  if (!isOpen) return null;

  const unlockedCount = STATION_STAMPS.filter(
    (s) => (stationCounts[s.stationName] || 0) > 0
  ).length;
  const totalStations = STATION_STAMPS.length;
  const progressPct = Math.round((unlockedCount / totalStations) * 100);

  const handleClaim = (milestone: StampMilestone) => {
    try {
      confetti({
        particleCount: 80,
        spread: 75,
        origin: { y: 0.55 },
        colors: ['#FF6B6B', '#4ECDC4', '#FFE066', '#FF9F43'],
      });
    } catch {
      // ignore
    }
    onClaimMilestone(milestone);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-[#FFF9F2] rounded-3xl max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border-2 border-[#FFE0D1]">
        {/* Header */}
        <div className="bg-[#FF6B6B] text-white px-5 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <Award className="w-5 h-5 text-[#FFE066] shrink-0" />
            <div className="min-w-0">
              <h3 className="text-base font-black leading-tight truncate">
                {t('stamp.title')}
              </h3>
              <p className="text-[11px] font-bold text-white/90">
                {t('stamp.subtitle')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] rounded-full bg-black/20 hover:bg-black/35 flex items-center justify-center text-white cursor-pointer shrink-0"
            aria-label={t('common.close')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-5">
          {/* Progress Banner */}
          <div className="bg-white rounded-2xl p-4 border-2 border-[#FFE0D1] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-[#2D3436]">
                {t('stamp.challengeLabel')}
              </span>
              <span className="text-sm font-black text-[#FF6B6B] tabular-nums">
                {t('stamp.progressRatio', {
                  done: unlockedCount,
                  total: totalStations,
                  pct: progressPct,
                })}
              </span>
            </div>
            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#4ECDC4] to-[#FF6B6B] rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* 6 Station Stamps Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {STATION_STAMPS.map((stamp) => {
              const count = stationCounts[stamp.stationName] || 0;
              const isStamped = count > 0;
              const isCurrent = selectedStation === stamp.stationName;
              const ls = translateStamp(stamp);

              return (
                <button
                  key={stamp.stationId}
                  type="button"
                  onClick={() => {
                    onSelectStation(stamp.stationName);
                    onClose();
                  }}
                  className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    isStamped
                      ? `${stamp.colorClass} shadow-xs`
                      : 'bg-white border-dashed border-[#FFD3A3] hover:border-[#4ECDC4]'
                  } ${isCurrent ? 'ring-2 ring-[#FF6B6B] ring-offset-1' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center text-2xl border-2 ${
                        isStamped
                          ? 'bg-white border-current shadow-xs'
                          : 'bg-gray-50 border-gray-200 grayscale opacity-55'
                      }`}
                    >
                      {stamp.emoji}
                    </div>
                    {isStamped ? (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-white/90 border border-current tabular-nums">
                        {t('stamp.clearedTimes', { count })}
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-gray-400">
                        {t('stamp.unvisited')}
                      </span>
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-black text-[#2D3436] flex items-center gap-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="truncate">{translateStation(stamp.stationName)}</span>
                    </p>
                    <p className="text-[11px] font-bold text-gray-600 leading-tight mt-0.5">
                      {ls.stampTitle}
                    </p>
                  </div>

                  <span className="text-[10px] font-black text-[#0d9488] flex items-center gap-1">
                    <Compass className="w-3 h-3 shrink-0" />
                    <span>{isCurrent ? t('stamp.currentStation') : t('stamp.switchStation')}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Milestone Badges & Bonus Points */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-black text-[#2D3436]">
              <Sparkles className="w-4 h-4 text-[#FF9F43]" />
              <span>{t('stamp.milestonesTitle')}</span>
            </div>

            <div className="space-y-2.5">
              {STAMP_MILESTONES.map((milestone) => {
                const isReached = unlockedCount >= milestone.requiredStations;
                const isClaimed = claimedMilestones.includes(milestone.id);
                const lm = translateStampMilestone(milestone);

                return (
                  <div
                    key={milestone.id}
                    className={`p-3.5 rounded-2xl border-2 flex items-center justify-between gap-3 ${
                      isClaimed
                        ? 'bg-[#F0FDFD] border-[#4ECDC4]'
                        : isReached
                          ? 'bg-[#FFF4E5] border-[#FF9F43]'
                          : 'bg-white border-[#FFE0D1]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-xl shrink-0 ${
                          isReached ? 'bg-white shadow-xs' : 'bg-gray-100 grayscale opacity-60'
                        }`}
                      >
                        {milestone.badgeEmoji}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-black text-[#2D3436] truncate">
                            {lm.badgeTitle}
                          </span>
                          <span className="text-[10px] font-black text-[#FF6B6B] tabular-nums shrink-0">
                            +{milestone.rewardPts}{t('common.pt')}
                          </span>
                        </div>
                        <p className="text-[11px] font-bold text-gray-500 leading-snug">
                          {lm.desc}
                        </p>
                      </div>
                    </div>

                    {isClaimed ? (
                      <span className="text-xs font-black text-[#0d9488] flex items-center gap-1 shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                        {t('stamp.claimed')}
                      </span>
                    ) : isReached ? (
                      <button
                        type="button"
                        onClick={() => handleClaim(milestone)}
                        className="min-h-[40px] px-3.5 py-2 rounded-full text-xs font-black text-white btn-vibrant-coral shadow-sm cursor-pointer shrink-0 tabular-nums"
                      >
                        {t('stamp.claimBtn', { pts: milestone.rewardPts })}
                      </button>
                    ) : (
                      <span className="text-[11px] font-black text-gray-400 tabular-nums shrink-0">
                        {t('stamp.remainingStations', {
                          count: milestone.requiredStations - unlockedCount,
                        })}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
