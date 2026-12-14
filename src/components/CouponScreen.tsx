import React, { useState, useMemo } from 'react';
import { Tag, AlertCircle, CheckCircle2, Store, Clock, MapPin } from 'lucide-react';
import { Coupon, RedeemedCoupon } from '../types';
import { CouponModal } from './CouponModal';
import { useI18n } from '../i18n/LanguageContext';

interface CouponScreenProps {
  points: number;
  coupons: Coupon[];
  redeemedHistory: RedeemedCoupon[];
  onUseCoupon: (coupon: Coupon) => void;
  selectedStation: string;
}

export const CouponScreen: React.FC<CouponScreenProps> = ({
  points,
  coupons,
  redeemedHistory,
  onUseCoupon,
  selectedStation,
}) => {
  const { t, translateStation, translateStationShort, translateCoupon } = useI18n();
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
  const [insufficientError, setInsufficientError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'available' | 'history'>('available');
  const [stationFilter, setStationFilter] = useState<'all' | 'nearby'>('all');

  const displayStation = translateStation(selectedStation);

  const couponById = useMemo(() => {
    const map = new Map<string, Coupon>();
    for (const c of coupons) {
      map.set(c.id, c);
    }
    return map;
  }, [coupons]);

  const handleAttemptUse = (coupon: Coupon) => {
    const localized = translateCoupon(coupon);
    if (points >= coupon.cost) {
      setInsufficientError(null);
      setSelectedCoupon(coupon);
    } else {
      setInsufficientError(
        t('coupon.needMoreErr', {
          title: localized.title,
          diff: coupon.cost - points,
        })
      );
      setTimeout(() => {
        setInsufficientError(null);
      }, 4000);
    }
  };

  const { nearbyCoupons, otherCoupons } = useMemo(() => {
    const nearby: Coupon[] = [];
    const others: Coupon[] = [];

    for (const c of coupons) {
      if (c.stations.includes(selectedStation) || c.stations.includes('全駅')) {
        nearby.push(c);
      } else {
        others.push(c);
      }
    }

    nearby.sort((a, b) => {
      const aExact = a.stations.includes(selectedStation) ? 0 : 1;
      const bExact = b.stations.includes(selectedStation) ? 0 : 1;
      return aExact - bExact;
    });

    return { nearbyCoupons: nearby, otherCoupons: others };
  }, [coupons, selectedStation]);

  const renderCouponCard = (coupon: Coupon, isNearby: boolean) => {
    const canAfford = points >= coupon.cost;
    const isExactStation = coupon.stations.includes(selectedStation);
    const lc = translateCoupon(coupon);
    const localizedStationsText = coupon.stations
      .map((st) => translateStationShort(st))
      .join(' · ');

    return (
      <div
        key={coupon.id}
        className={`card border-2 p-5 rounded-3xl shadow-xs flex flex-col justify-between gap-3 transition-all ${
          isExactStation
            ? 'border-[#FF6B6B]/60 bg-[#FFF4E5]'
            : isNearby
              ? 'border-[#FFD3A3] bg-[#FFF8EE]'
              : 'border-[#FFE0D1] bg-white'
        }`}
      >
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center flex-wrap gap-1.5 text-[11px] font-black">
                <span className="text-[#FF9F43] uppercase tracking-wider">
                  {lc.category}
                </span>
                {isExactStation ? (
                  <>
                    <span aria-hidden="true" className="text-gray-300">·</span>
                    <span className="text-[#FF6B6B]">
                      {t('coupon.exactStationBadge', { station: displayStation })}
                    </span>
                  </>
                ) : coupon.stations.includes('全駅') ? (
                  <>
                    <span aria-hidden="true" className="text-gray-300">·</span>
                    <span className="text-[#0d9488]">{t('coupon.allStationsBadge')}</span>
                  </>
                ) : (
                  <>
                    <span aria-hidden="true" className="text-gray-300">·</span>
                    <span className="text-gray-500">
                      {t('coupon.areaBadge', { stations: localizedStationsText })}
                    </span>
                  </>
                )}
              </div>

              <h3 className="text-base sm:text-lg font-black text-[#2D3436] mt-1 leading-snug">
                {lc.title}
              </h3>

              <div className="text-xs text-gray-600 font-bold space-y-0.5 mt-1">
                <p className="flex items-center gap-1.5">
                  <Store className="w-3.5 h-3.5 text-[#FF9F43] shrink-0" />
                  <span>{lc.shop}</span>
                </p>
                <p className="flex items-center gap-1.5 text-[11px] text-[#0d9488]">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{lc.distanceHint}</span>
                </p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <span className="text-[10px] text-gray-500 block font-black uppercase">
                {t('coupon.costLabel')}
              </span>
              <span className="text-xl font-black text-[#FF6B6B] tabular-nums">
                {coupon.cost}{' '}
                <span className="text-xs font-bold text-gray-500 uppercase">
                  {t('common.pt')}
                </span>
              </span>
            </div>
          </div>

          <p className="text-xs text-gray-700 font-bold leading-relaxed bg-[#FFF9F2] rounded-2xl p-3 border border-[#FFD3A3]/60">
            {lc.desc}
          </p>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={() => handleAttemptUse(coupon)}
            className={`w-full min-h-[46px] py-3 px-5 rounded-full font-black text-sm cursor-pointer transition-all flex items-center justify-center gap-2 ${
              canAfford
                ? 'btn-vibrant-mint text-white shadow-md'
                : 'bg-gray-50 text-gray-400 border-2 border-[#FFE0D1] hover:bg-gray-100 cursor-not-allowed'
            }`}
          >
            <Tag className="w-4 h-4" />
            <span className="tabular-nums">
              {canAfford
                ? t('coupon.useBtn')
                : t('coupon.notEnoughBtn', { cost: coupon.cost })}
            </span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div id="coupon-screen" className="space-y-4 animate-in fade-in duration-150">
      {/* Header Info */}
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-base sm:text-lg font-black text-[#2D3436] leading-tight">
            {t('coupon.title')}
          </h2>
          <p className="text-xs font-bold text-gray-500">
            {t('coupon.subtitle', { station: displayStation })}
          </p>
        </div>
        <div className="bg-[#FFE066] border-2 border-[#FFCC00] rounded-2xl px-3.5 py-1.5 text-right shadow-xs shrink-0">
          <span className="text-[10px] font-black uppercase tracking-wider text-[#A0522D] block">
            {t('coupon.yourPoints')}
          </span>
          <span className="text-base font-black text-[#6B4E16] tabular-nums">
            {points} {t('common.pt')}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b-2 border-[#FFE0D1] text-xs">
        <button
          type="button"
          onClick={() => setActiveTab('available')}
          className={`min-h-[44px] py-2 px-4 font-black transition-colors cursor-pointer ${
            activeTab === 'available'
              ? 'border-b-4 border-[#FF6B6B] text-[#FF6B6B]'
              : 'text-gray-500 hover:text-[#2D3436]'
          }`}
        >
          {t('coupon.tabAvailable', { count: coupons.length })}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('history')}
          className={`min-h-[44px] py-2 px-4 font-black transition-colors cursor-pointer ${
            activeTab === 'history'
              ? 'border-b-4 border-[#FF6B6B] text-[#FF6B6B]'
              : 'text-gray-500 hover:text-[#2D3436]'
          }`}
        >
          {t('coupon.tabHistory', { count: redeemedHistory.length })}
        </button>
      </div>

      {/* Station Filter Pills */}
      {activeTab === 'available' && (
        <div className="flex items-center gap-2 text-xs flex-wrap">
          <button
            type="button"
            onClick={() => setStationFilter('all')}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-full font-black cursor-pointer transition-colors ${
              stationFilter === 'all'
                ? 'bg-[#FF6B6B] text-white shadow-xs'
                : 'bg-white text-[#2D3436] border border-[#FFE0D1]'
            }`}
          >
            {t('coupon.filterAll', { count: coupons.length })}
          </button>
          <button
            type="button"
            onClick={() => setStationFilter('nearby')}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-full font-black cursor-pointer transition-colors flex items-center gap-1 ${
              stationFilter === 'nearby'
                ? 'bg-[#4ECDC4] text-white shadow-xs'
                : 'bg-white text-[#2D3436] border border-[#FFE0D1]'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>
              {t('coupon.filterNearby', {
                station: displayStation,
                count: nearbyCoupons.length,
              })}
            </span>
          </button>
        </div>
      )}

      {/* Error alert for insufficient points */}
      {insufficientError && (
        <div className="bg-red-50 border-2 border-red-200 text-red-700 p-3.5 rounded-2xl text-xs flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
          <span className="font-bold">{insufficientError}</span>
        </div>
      )}

      {activeTab === 'available' ? (
        <div className="space-y-5">
          {/* Section 1: Nearby / Station-Matched Coupons */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black text-[#FF6B6B] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {t('coupon.nearbyHeading', {
                    station: displayStation,
                    count: nearbyCoupons.length,
                  })}
                </span>
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {nearbyCoupons.map((coupon) => renderCouponCard(coupon, true))}
            </div>
          </div>

          {/* Section 2: Other Stations */}
          {stationFilter === 'all' && otherCoupons.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-[#FFE0D1]">
              <h3 className="text-xs font-black text-gray-500">
                {t('coupon.otherHeading', { count: otherCoupons.length })}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {otherCoupons.map((coupon) => renderCouponCard(coupon, false))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {redeemedHistory.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl border-2 border-[#FFE0D1] p-6 space-y-2 text-gray-400">
              <Clock className="w-9 h-9 mx-auto text-[#FFD3A3] mb-1" />
              <p className="text-sm font-black text-[#2D3436]">{t('coupon.emptyHistoryTitle')}</p>
              <p className="text-xs font-bold text-gray-500">
                {t('coupon.emptyHistorySub')}
              </p>
            </div>
          ) : (
            redeemedHistory.map((item) => {
              const matched = couponById.get(item.couponId);
              const lc = matched ? translateCoupon(matched) : null;
              return (
                <div
                  key={item.id}
                  className="bg-white border-2 border-[#FFE0D1] rounded-3xl p-4 shadow-xs flex items-center justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#4ECDC4]" />
                      <h4 className="text-xs sm:text-sm font-black text-[#2D3436]">
                        {lc ? lc.title : item.couponTitle}
                      </h4>
                    </div>
                    <p className="text-[11px] text-gray-500 font-bold pl-6">
                      {lc ? lc.shop : item.shop} · {item.redeemedAt}
                    </p>
                  </div>
                  <span className="text-xs font-black text-[#FF6B6B] bg-[#FFF9F2] px-3 py-1 rounded-full border border-[#FFE0D1] tabular-nums">
                    -{item.cost}{t('common.pt')}
                  </span>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Modal for barcode display */}
      {selectedCoupon && (
        <CouponModal
          coupon={selectedCoupon}
          onClose={() => setSelectedCoupon(null)}
          onConfirmUse={(coupon) => {
            onUseCoupon(coupon);
          }}
        />
      )}
    </div>
  );
};
