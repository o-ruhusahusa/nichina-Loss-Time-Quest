import React, { useState } from 'react';
import { Train, Sparkles, MapPin, Info, X, Type, Globe, Check } from 'lucide-react';
import { NICHINAN_STATIONS } from '../data/quests';
import { UserProfile, TextSizePreset } from '../types';
import { useI18n } from '../i18n/LanguageContext';

const TEXT_SIZE_OPTIONS: {
  id: TextSizePreset;
  key: string;
  subLabel: string;
  samplePx: number;
}[] = [
  { id: 'small', key: 'header.textSize.small', subLabel: '90%', samplePx: 12 },
  { id: 'medium', key: 'header.textSize.medium', subLabel: '100%', samplePx: 14 },
  { id: 'large', key: 'header.textSize.large', subLabel: '115%', samplePx: 16 },
  { id: 'xlarge', key: 'header.textSize.xlarge', subLabel: '130%', samplePx: 18 },
];

interface HeaderProps {
  points: number;
  selectedStation: string;
  onSelectStation: (stationName: string) => void;
  profile: UserProfile;
  onOpenProfile: () => void;
  textSize: TextSizePreset;
  onChangeTextSize: (size: TextSizePreset) => void;
}

export const Header: React.FC<HeaderProps> = ({
  points,
  selectedStation,
  onSelectStation,
  profile,
  onOpenProfile,
  textSize,
  onChangeTextSize,
}) => {
  const {
    lang,
    setLang,
    languageOptions,
    currentLanguageOption,
    t,
    translateStation,
    translateStationNote,
    translateRankTitle,
  } = useI18n();

  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showTextSizeMenu, setShowTextSizeMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  const getRankInfo = (pts: number) => {
    if (pts >= 500) return { title: '日南レジェンド' };
    if (pts >= 300) return { title: '油津マスター' };
    if (pts >= 150) return { title: '飫肥探検家' };
    if (pts >= 50) return { title: '待ち時間ルーキー' };
    return { title: '見習い冒険者' };
  };

  const rank = getRankInfo(points);

  const activeTextSizeOption = TEXT_SIZE_OPTIONS.find((o) => o.id === textSize);

  return (
    <>
      <header className="bg-[#FF6B6B] text-white px-3.5 sm:px-4 py-2.5 shadow-sm sticky top-0 z-30">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <div className="bg-white p-1.5 rounded-xl shadow-sm flex items-center justify-center shrink-0">
              <Train className="w-5 h-5 text-[#FF6B6B]" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-lg font-black tracking-tight leading-tight text-white truncate">
                {t('app.title')}
              </h1>
              <div className="flex items-center gap-1.5 text-[11px] text-white/95 font-bold mt-0.5 flex-wrap">
                <div className="flex items-center gap-1 min-w-0">
                  <MapPin className="w-3 h-3 text-[#FFE066] shrink-0" />
                  <select
                    id="station-selector"
                    value={selectedStation}
                    onChange={(e) => onSelectStation(e.target.value)}
                    className="bg-black/15 text-white font-black rounded-lg px-2 py-0.5 text-[11px] outline-none cursor-pointer border border-white/30 focus:ring-2 focus:ring-[#FFE066] max-w-[145px] sm:max-w-none truncate"
                    aria-label={t('header.selectStationAria')}
                  >
                    {NICHINAN_STATIONS.map((s) => (
                      <option key={s.id} value={s.name} className="text-[#2D3436] bg-white font-bold">
                        {translateStation(s.name)} ({translateStationNote(s.note)})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0 relative">
            {/* Language Switcher Button */}
            <button
              id="language-switcher-btn"
              type="button"
              onClick={() => {
                setShowLangMenu((prev) => !prev);
                setShowTextSizeMenu(false);
              }}
              className={`min-h-[40px] px-2 sm:px-2.5 py-1 rounded-full flex items-center gap-1 transition-all cursor-pointer border ${
                showLangMenu || lang !== 'ja'
                  ? 'bg-white text-[#FF6B6B] border-white shadow-xs'
                  : 'bg-white/20 hover:bg-white/30 text-white border-white/25'
              }`}
              title={t('header.languageAria')}
              aria-label={t('header.languageAria')}
              aria-expanded={showLangMenu}
            >
              <Globe className="w-4 h-4 shrink-0" />
              <span className="text-[11px] font-black leading-none whitespace-nowrap">
                {currentLanguageOption.shortBadge}
              </span>
            </button>

            {/* Text Size Button */}
            <button
              type="button"
              onClick={() => {
                setShowTextSizeMenu((prev) => !prev);
                setShowLangMenu(false);
              }}
              className={`min-h-[40px] px-2 sm:px-2.5 py-1 rounded-full flex items-center gap-1 transition-all cursor-pointer border ${
                showTextSizeMenu || textSize !== 'medium'
                  ? 'bg-white text-[#FF6B6B] border-white shadow-xs'
                  : 'bg-white/20 hover:bg-white/30 text-white border-white/25'
              }`}
              title={t('header.textSizeAria')}
              aria-label={t('header.textSizeAria')}
              aria-expanded={showTextSizeMenu}
            >
              <Type className="w-4 h-4 shrink-0" />
              <span className="text-[11px] font-black leading-none hidden sm:inline">
                {activeTextSizeOption ? t(activeTextSizeOption.key) : t('header.textSize.medium')}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenProfile}
              className="min-h-[40px] px-2 sm:px-2.5 py-1 rounded-full bg-white/20 hover:bg-white/30 active:scale-95 flex items-center gap-1.5 text-white transition-all cursor-pointer border border-white/25"
              title={t('header.profileTooltip')}
            >
              <span className="text-sm leading-none">{profile.avatar}</span>
              <span className="text-xs font-black max-w-[72px] truncate hidden sm:inline">
                {profile.name}
              </span>
            </button>

            <button
              id="app-info-btn"
              type="button"
              onClick={() => setShowInfoModal(true)}
              className="min-w-[40px] min-h-[40px] rounded-full bg-white/20 hover:bg-white/30 active:scale-95 flex items-center justify-center text-white transition-all cursor-pointer"
              title={t('header.aboutTooltip')}
              aria-label={t('header.aboutTooltip')}
            >
              <Info className="w-4 h-4" />
            </button>

            {/* Language Selector Dropdown */}
            {showLangMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowLangMenu(false)}
                  aria-hidden="true"
                />
                <div
                  role="dialog"
                  aria-label={t('header.languageTitle')}
                  className="absolute right-0 top-12 z-50 w-60 bg-[#FFF9F2] text-[#2D3436] rounded-2xl shadow-2xl border-2 border-[#FFE0D1] p-3.5 space-y-2.5 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#2D3436] flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-[#FF6B6B]" />
                      {t('header.languageTitle')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowLangMenu(false)}
                      className="text-gray-400 hover:text-gray-700 p-1 rounded-full cursor-pointer"
                      aria-label={t('common.close')}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    {languageOptions.map((opt) => {
                      const active = lang === opt.code;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => {
                            setLang(opt.code);
                            setShowLangMenu(false);
                          }}
                          className={`w-full min-h-[40px] px-3 py-2 rounded-xl border-2 flex items-center justify-between text-xs font-black cursor-pointer transition-all ${
                            active
                              ? 'bg-[#4ECDC4] text-white border-[#3CBFB6] shadow-xs'
                              : 'bg-white text-[#2D3436] border-[#FFE0D1] hover:border-[#4ECDC4]'
                          }`}
                        >
                          <span>{opt.nativeName}</span>
                          {active && <Check className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-[10px] font-bold text-gray-500 text-center">
                    {t('header.languageHint')}
                  </p>
                </div>
              </>
            )}

            {/* Text Size Dropdown */}
            {showTextSizeMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowTextSizeMenu(false)}
                  aria-hidden="true"
                />
                <div
                  role="dialog"
                  aria-label={t('header.textSizeTitle')}
                  className="absolute right-0 top-12 z-50 w-64 bg-[#FFF9F2] text-[#2D3436] rounded-2xl shadow-2xl border-2 border-[#FFE0D1] p-3.5 space-y-2.5 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#2D3436] flex items-center gap-1.5">
                      <Type className="w-3.5 h-3.5 text-[#FF6B6B]" />
                      {t('header.textSizeTitle')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowTextSizeMenu(false)}
                      className="text-gray-400 hover:text-gray-700 p-1 rounded-full cursor-pointer"
                      aria-label={t('common.close')}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-1.5">
                    {TEXT_SIZE_OPTIONS.map((opt) => {
                      const active = textSize === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onChangeTextSize(opt.id)}
                          className={`min-h-[52px] rounded-xl border-2 flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all ${
                            active
                              ? 'bg-[#4ECDC4] text-white border-[#3CBFB6] shadow-xs'
                              : 'bg-white text-[#2D3436] border-[#FFE0D1] hover:border-[#4ECDC4]'
                          }`}
                        >
                          <span
                            className="font-black leading-none"
                            style={{ fontSize: `${opt.samplePx}px` }}
                          >
                            {t('header.textSizeSample')}
                          </span>
                          <span className="text-[10px] font-black leading-tight">
                            {t(opt.key)}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="text-[10px] font-bold text-gray-500 text-center">
                    {t('header.textSizeHint')}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Non-sticky Point & Status Strip so sticky chrome stays compact on mobile */}
      <div className="bg-[#FFF9F2] border-b border-[#FFE0D1] px-4 py-2 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#FF9F43] shrink-0" />
          <span className="font-bold text-[#6B4E16]">{t('header.pointsLabel')}</span>
          <span id="point-display" className="text-lg font-black text-[#FF6B6B] tabular-nums">
            {points}
          </span>
          <span className="font-black text-gray-500">{t('common.pt')}</span>
        </div>

        <div className="flex items-center gap-1.5 font-black text-[#6B4E16] tabular-nums">
          <span className="text-[11px] text-[#A0522D]">{t('header.rankLabel')}</span>
          <span aria-hidden="true">·</span>
          <span>{translateRankTitle(rank.title)}</span>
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
              aria-label={t('common.close')}
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2.5 text-[#FF6B6B] mb-3">
              <div className="bg-white p-2 rounded-xl shadow-xs">
                <Train className="w-6 h-6 text-[#FF6B6B]" />
              </div>
              <h3 className="font-black text-lg text-[#2D3436] pr-6">{t('app.title')}</h3>
            </div>
            <p className="text-xs text-gray-600 font-medium leading-relaxed mb-4">
              {t('header.aboutDesc')}
            </p>
            <div className="bg-[#F0FDFD] border-2 border-[#4ECDC4]/50 rounded-2xl p-3.5 text-xs text-gray-700 space-y-2 mb-4">
              <div className="font-black text-[#0d9488]">{t('header.howToPlayTitle')}</div>
              <p className="font-bold">{t('header.howToPlay1')}</p>
              <p className="font-bold">{t('header.howToPlay2')}</p>
              <p className="font-bold">{t('header.howToPlay3')}</p>
              <p className="font-bold">{t('header.howToPlay4')}</p>
            </div>
            <div className="bg-[#FFF4E5] border border-[#FFD3A3] text-xs text-[#A0522D] rounded-xl p-2.5 font-bold mb-4">
              {t('header.aboutWarning')}
            </div>
            <button
              type="button"
              onClick={() => setShowInfoModal(false)}
              className="w-full min-h-[44px] py-3 rounded-full text-white font-black text-sm btn-vibrant-coral shadow-md cursor-pointer"
            >
              {t('header.aboutBtn')}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
