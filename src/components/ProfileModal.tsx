import React, { useState, useEffect } from 'react';
import { X, User, Check, Type, Globe, Volume2, VolumeX, BellRing } from 'lucide-react';
import { UserProfile, TextSizePreset, AlertSoundId } from '../types';
import { ALERT_SOUND_PRESETS } from '../utils/alertSound';
import { useI18n } from '../i18n/LanguageContext';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSaveProfile: (updated: UserProfile) => void;
  points: number;
  textSize: TextSizePreset;
  onChangeTextSize: (size: TextSizePreset) => void;
  alertSoundEnabled: boolean;
  onToggleAlertSound: () => void;
  onTestAlertSound: () => void;
  alertSoundId: AlertSoundId;
  onChangeAlertSound: (soundId: AlertSoundId) => void;
}

const AVATAR_OPTIONS = ['🐱', '🐶', '🦊', '🐻', '🐼', '🎒', '🚃', '📸', '⚽️', '🎷', '🍓', '🚲'];
const TEXT_SIZE_CHOICES: { id: TextSizePreset; key: string; desc: string }[] = [
  { id: 'small', key: 'header.textSize.small', desc: '90%' },
  { id: 'medium', key: 'header.textSize.medium', desc: '100%' },
  { id: 'large', key: 'header.textSize.large', desc: '115%' },
  { id: 'xlarge', key: 'header.textSize.xlarge', desc: '130%' },
];

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
  points,
  textSize,
  onChangeTextSize,
  alertSoundEnabled,
  onToggleAlertSound,
  onTestAlertSound,
  alertSoundId,
  onChangeAlertSound,
}) => {
  const { lang, setLang, languageOptions, t } = useI18n();
  const [name, setName] = useState(profile.name);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName(profile.name);
      setAvatar(profile.avatar);
      setError('');
    }
  }, [isOpen, profile]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(t('profile.nicknameErr'));
      return;
    }
    onSaveProfile({
      ...profile,
      name: name.trim().slice(0, 20),
      avatar,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-[#FFF9F2] rounded-3xl max-w-sm w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border-2 border-[#FFE0D1]">
        <div className="bg-[#FF6B6B] text-white px-5 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5" />
            <h3 className="text-base font-black">{t('profile.title')}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] rounded-full bg-black/20 hover:bg-black/35 flex items-center justify-center transition-colors text-white cursor-pointer"
            aria-label={t('common.close')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
          <div className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-[#FFE0D1]">
            <div className="w-12 h-12 rounded-2xl bg-[#FFE0D1] flex items-center justify-center text-2xl shrink-0">
              {avatar}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-black text-[#2D3436] truncate">
                {name.trim() || t('profile.defaultName')}
              </p>
              <p className="text-xs font-bold text-gray-500 tabular-nums">
                {t('header.pointsLabel')} {points} {t('common.pt')}
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-[#2D3436] mb-1.5">
              {t('profile.selectAvatar')}
            </label>
            <div className="grid grid-cols-6 gap-2 bg-white p-3 rounded-2xl border border-[#FFE0D1]">
              {AVATAR_OPTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setAvatar(item)}
                  className={`min-h-[44px] rounded-xl flex items-center justify-center text-xl transition-all cursor-pointer ${
                    avatar === item
                      ? 'bg-[#FFE0D1] border-2 border-[#FF6B6B] scale-105'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-[#2D3436] mb-1">
              {t('profile.nickname')} <span className="text-[#FF6B6B]">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder={t('profile.nicknamePlaceholder')}
              maxLength={20}
              className="w-full text-sm font-bold px-3.5 py-2.5 rounded-2xl border-2 border-[#FFE0D1] bg-white focus:border-[#4ECDC4] focus:outline-none transition-colors"
            />
            {error && <p className="text-xs font-bold text-red-600 mt-1">{error}</p>}
            <p className="text-[11px] font-bold text-gray-500 mt-1.5">
              {t('profile.nicknameHint')}
            </p>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-black text-[#2D3436] mb-1.5">
              <Type className="w-3.5 h-3.5 text-[#0d9488]" />
              <span>{t('header.textSizeTitle')}</span>
            </label>
            <div className="grid grid-cols-4 gap-2 bg-white p-2 rounded-2xl border border-[#FFE0D1]">
              {TEXT_SIZE_CHOICES.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeTextSize(opt.id)}
                  className={`min-h-[44px] py-1.5 rounded-xl border-2 flex flex-col items-center justify-center transition-all cursor-pointer ${
                    textSize === opt.id
                      ? 'bg-[#4ECDC4] text-white border-[#3CBFB6] shadow-xs'
                      : 'bg-[#FFF9F2] text-[#2D3436] border-[#FFE0D1] hover:border-[#4ECDC4]'
                  }`}
                >
                  <span className="text-xs font-black leading-tight">{t(opt.key)}</span>
                  <span className="text-[10px] font-bold opacity-85">{opt.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-black text-[#2D3436] mb-1.5">
              <Globe className="w-3.5 h-3.5 text-[#0d9488]" />
              <span>{t('profile.languageLabel')}</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 bg-white p-2 rounded-2xl border border-[#FFE0D1]">
              {languageOptions.map((opt) => {
                const active = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    className={`min-h-[40px] px-2 py-1.5 rounded-xl border-2 text-xs font-black flex items-center justify-center transition-all cursor-pointer ${
                      active
                        ? 'bg-[#4ECDC4] text-white border-[#3CBFB6] shadow-xs'
                        : 'bg-[#FFF9F2] text-[#2D3436] border-[#FFE0D1] hover:border-[#4ECDC4]'
                    }`}
                  >
                    {opt.nativeName}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-black text-[#2D3436] mb-1.5">
              {alertSoundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#0d9488]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-gray-400" />
              )}
              <span>{t('profile.alertSoundLabel')}</span>
            </label>
            <div className="bg-white p-3 rounded-2xl border border-[#FFE0D1] space-y-2.5">
              <p className="text-[11px] font-bold text-gray-500">
                {t('profile.alertSoundDesc')}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleAlertSound}
                  className={`flex-1 min-h-[40px] px-3 py-1.5 rounded-xl border-2 text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    alertSoundEnabled
                      ? 'bg-[#4ECDC4] text-white border-[#3CBFB6] shadow-xs'
                      : 'bg-[#FFF9F2] text-gray-600 border-[#FFE0D1]'
                  }`}
                >
                  {alertSoundEnabled ? (
                    <Volume2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <VolumeX className="w-4 h-4 shrink-0" />
                  )}
                  <span>{alertSoundEnabled ? t('home.soundOn') : t('home.soundOff')}</span>
                </button>
                <button
                  type="button"
                  onClick={onTestAlertSound}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#FFF9F2] hover:bg-[#FFE0D1]/40 border-2 border-[#FFE0D1] text-[#FF6B6B] text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <BellRing className="w-3.5 h-3.5 shrink-0" />
                  <span>{t('home.testSound')}</span>
                </button>
              </div>

              <div className="pt-1 space-y-1.5">
                <p className="text-[11px] font-black text-[#2D3436]">
                  {t('profile.soundTypeLabel')}
                </p>
                <div className="space-y-1.5">
                  {ALERT_SOUND_PRESETS.map((preset) => {
                    const active = alertSoundId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => onChangeAlertSound(preset.id)}
                        className={`w-full px-3 py-2 rounded-xl border-2 text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                          active
                            ? 'bg-[#F0FDFD] border-[#4ECDC4] shadow-2xs'
                            : 'bg-[#FFF9F2] border-[#FFE0D1] hover:border-[#4ECDC4]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="text-base leading-none shrink-0">{preset.emoji}</span>
                          <div className="min-w-0">
                            <p className="text-xs font-black text-[#2D3436] truncate">
                              {t(preset.labelKey)}
                            </p>
                            <p className="text-[10px] font-bold text-gray-500 truncate">
                              {t(preset.descKey)}
                            </p>
                          </div>
                        </div>
                        {active && <Check className="w-4 h-4 text-[#0d9488] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[44px] py-3 px-4 rounded-full text-white font-black text-sm btn-vibrant-coral shadow-md cursor-pointer flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            <span>{t('profile.saveBtn')}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
