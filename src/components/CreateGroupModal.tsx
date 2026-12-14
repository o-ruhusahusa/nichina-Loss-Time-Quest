import React, { useState } from 'react';
import { X, Sparkles, Users } from 'lucide-react';
import { Group } from '../types';
import { COMMONS_IMAGE_CATALOG } from '../data/commonsAssets';
import { useI18n } from '../i18n/LanguageContext';

interface CreateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateGroup: (
    newGroup: Omit<Group, 'id' | 'createdAt' | 'members' | 'totalPoints' | 'level' | 'levelTitle'>
  ) => void;
}

const EMOJI_OPTIONS = ['🎒', '🚃', '🍧', '📸', '🍰', '🌸', '☕️', '🌊', '🎨', '🐾', '⚽️', '🚲'];

export const CreateGroupModal: React.FC<CreateGroupModalProps> = ({
  isOpen,
  onClose,
  onCreateGroup,
}) => {
  const { t, translateSampleLabel } = useI18n();
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('🎒');
  const [coverIdx, setCoverIdx] = useState(0);
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(t('createGroup.nameErr'));
      return;
    }

    const randomCode = `NICHI-${Math.floor(100 + Math.random() * 900)}`;
    const selectedCover = COMMONS_IMAGE_CATALOG[coverIdx] || COMMONS_IMAGE_CATALOG[0];

    onCreateGroup({
      name: name.trim(),
      emoji,
      coverImage: selectedCover.imageSrc,
      coverCredit: selectedCover.credit,
      coverSourceUrl: selectedCover.sourceUrl,
      description: description.trim() || t('createGroup.defaultDesc'),
      code: randomCode,
    });

    setName('');
    setDescription('');
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-[#FFF9F2] rounded-3xl max-w-sm w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border-4 border-[#FFE0D1] animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-[#FF6B6B] text-white p-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            <h3 className="text-base font-black">{t('createGroup.title')}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-black/20 hover:bg-black/40 flex items-center justify-center transition-colors text-white cursor-pointer"
            aria-label={t('common.close')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Cover Photo Selection */}
          <div>
            <label className="block text-xs font-black text-[#2D3436] mb-1.5">
              {t('createGroup.coverLabel')}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {COMMONS_IMAGE_CATALOG.slice(0, 6).map((asset, idx) => {
                const label = translateSampleLabel(asset.id, asset.label);
                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => setCoverIdx(idx)}
                    className={`relative aspect-4/3 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                      coverIdx === idx
                        ? 'border-[#FF6B6B] ring-2 ring-[#FF6B6B]/40'
                        : 'border-[#FFE0D1] opacity-85 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={asset.imageSrc}
                      alt={label}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-black/65 text-white text-[9px] font-black px-1 py-0.5 truncate">
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Emoji Selection */}
          <div>
            <label className="block text-xs font-black text-[#2D3436] mb-1.5">
              {t('createGroup.iconLabel')}
            </label>
            <div className="grid grid-cols-6 gap-2 bg-white p-3 rounded-2xl border-2 border-[#FFE0D1]">
              {EMOJI_OPTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setEmoji(item)}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all cursor-pointer ${
                    emoji === item
                      ? 'bg-[#FFE0D1] border-2 border-[#FF6B6B] scale-110 shadow-xs'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Group Name */}
          <div>
            <label className="block text-xs font-black text-[#2D3436] mb-1">
              {t('createGroup.nameLabel')} <span className="text-[#FF6B6B]">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder={t('createGroup.namePlaceholder')}
              maxLength={24}
              className="w-full text-xs font-bold px-3.5 py-2.5 rounded-2xl border-2 border-[#FFE0D1] bg-white focus:border-[#4ECDC4] focus:outline-none transition-colors"
            />
            {error && <p className="text-[11px] font-bold text-red-500 mt-1">{error}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-black text-[#2D3436] mb-1">
              {t('createGroup.descLabel')}
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('createGroup.descPlaceholder')}
              rows={2}
              maxLength={80}
              className="w-full text-xs font-bold px-3.5 py-2 rounded-2xl border-2 border-[#FFE0D1] bg-white focus:border-[#4ECDC4] focus:outline-none transition-colors resize-none"
            />
          </div>

          <div className="bg-[#4ECDC4]/15 border border-[#4ECDC4]/40 rounded-2xl p-3 text-[11px] font-bold text-[#0d9488] leading-relaxed">
            {t('createGroup.infoTip')}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 px-4 rounded-full text-white font-black text-sm btn-vibrant-coral shadow-md cursor-pointer flex items-center justify-center gap-2 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t('createGroup.submitBtn')}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
