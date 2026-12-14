import React, { useState } from 'react';
import { X, KeyRound, Check, AlertCircle } from 'lucide-react';
import { Group } from '../types';
import { useI18n } from '../i18n/LanguageContext';

interface JoinGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJoinGroup: (code: string) => Promise<boolean> | boolean;
  availableGroups: Group[];
}

export const JoinGroupModal: React.FC<JoinGroupModalProps> = ({
  isOpen,
  onClose,
  onJoinGroup,
  availableGroups,
}) => {
  const { t } = useI18n();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isJoining, setIsJoining] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      setError(t('joinGroup.codeErr'));
      return;
    }

    setIsJoining(true);
    setError('');
    try {
      const success = await onJoinGroup(code.trim().toUpperCase());
      if (success) {
        setCode('');
        setError('');
        onClose();
      } else {
        setError(t('joinGroup.notFoundErr'));
      }
    } finally {
      setIsJoining(false);
    }
  };

  const handleQuickJoin = async (groupCode: string) => {
    setIsJoining(true);
    setError('');
    try {
      const success = await onJoinGroup(groupCode);
      if (success) {
        setCode('');
        setError('');
        onClose();
      } else {
        setError(t('joinGroup.failedErr'));
      }
    } finally {
      setIsJoining(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-[#FFF9F2] rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl relative border-4 border-[#FFE0D1]">
        {/* Header */}
        <div className="bg-[#4ECDC4] text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <KeyRound className="w-5 h-5" />
            <h3 className="text-base font-black">{t('joinGroup.title')}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] rounded-full bg-black/20 hover:bg-black/40 flex items-center justify-center transition-colors text-white cursor-pointer"
            aria-label={t('common.close')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-black text-[#2D3436] mb-1">
                {t('joinGroup.codeLabel')}
              </label>
              <input
                type="text"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value.toUpperCase());
                  if (error) setError('');
                }}
                placeholder="NICHI-01"
                disabled={isJoining}
                className="w-full min-h-[48px] text-center text-lg font-black tracking-widest px-3.5 py-2.5 rounded-2xl border-2 border-[#FFE0D1] bg-white focus:border-[#4ECDC4] focus:outline-none transition-colors uppercase placeholder:text-sm placeholder:normal-case placeholder:tracking-normal placeholder:font-bold"
              />
              {error && (
                <div className="flex items-center gap-1.5 text-xs font-bold text-red-500 mt-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isJoining}
              className="w-full min-h-[48px] py-3 px-4 rounded-full text-white font-black text-sm btn-vibrant-mint shadow-md cursor-pointer flex items-center justify-center gap-2 transition-all disabled:opacity-60"
            >
              <Check className="w-4 h-4" />
              <span>{isJoining ? t('joinGroup.joining') : t('joinGroup.submitBtn')}</span>
            </button>
          </form>

          {/* Quick Demo Groups to Join */}
          <div className="pt-2 border-t border-[#FFE0D1] space-y-2">
            <p className="text-[11px] font-black text-gray-500">
              {t('joinGroup.quickJoinTitle')}
            </p>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-0.5">
              {availableGroups.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  disabled={isJoining}
                  onClick={() => handleQuickJoin(g.code)}
                  className="w-full min-h-[48px] text-left p-2.5 rounded-2xl bg-white border-2 border-[#FFE0D1] hover:border-[#4ECDC4] hover:bg-[#F0FDFD] transition-all flex items-center justify-between gap-2 group cursor-pointer disabled:opacity-60"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {g.coverImage ? (
                      <img
                        src={g.coverImage}
                        alt={g.name}
                        className="w-10 h-10 rounded-xl object-cover shrink-0 border border-[#FFE0D1]"
                      />
                    ) : (
                      <span className="text-xl shrink-0">{g.emoji}</span>
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-black text-[#2D3436] truncate">
                        {g.emoji} {g.name}
                      </p>
                      <p className="text-[11px] font-bold text-gray-500 font-mono">
                        {t('joinGroup.codePrefix', { code: g.code })}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-black px-3 py-1 rounded-full bg-[#FFE0D1] text-[#FF6B6B] shrink-0 group-hover:bg-[#FF6B6B] group-hover:text-white transition-colors">
                    {t('joinGroup.joinBtn')}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
