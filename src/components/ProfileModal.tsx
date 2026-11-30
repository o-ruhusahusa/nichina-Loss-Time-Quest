import React, { useState, useEffect } from 'react';
import { X, User, Check } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSaveProfile: (updated: UserProfile) => void;
  points: number;
}

const AVATAR_OPTIONS = ['🐱', '🐶', '🦊', '🐻', '🐼', '🎒', '🚃', '📸', '⚽️', '🎷', '🍓', '🚲'];

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
  points,
}) => {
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
      setError('ニックネームを入力してください');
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
      <div className="bg-[#FFF9F2] rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl border-2 border-[#FFE0D1]">
        <div className="bg-[#FF6B6B] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5" />
            <h3 className="text-base font-black">マイプロフィール設定</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] rounded-full bg-black/20 hover:bg-black/35 flex items-center justify-center transition-colors text-white cursor-pointer"
            aria-label="閉じる"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-[#FFE0D1]">
            <div className="w-12 h-12 rounded-2xl bg-[#FFE0D1] flex items-center justify-center text-2xl shrink-0">
              {avatar}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-black text-[#2D3436] truncate">
                {name.trim() || '探検隊メンバー'}
              </p>
              <p className="text-xs font-bold text-gray-500 tabular-nums">
                保有ポイント: {points} pt
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-[#2D3436] mb-1.5">
              アイコンを選択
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
              ニックネーム <span className="text-[#FF6B6B]">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="例: 日南振徳・りく"
              maxLength={20}
              className="w-full text-sm font-bold px-3.5 py-2.5 rounded-2xl border-2 border-[#FFE0D1] bg-white focus:border-[#4ECDC4] focus:outline-none transition-colors"
            />
            {error && <p className="text-xs font-bold text-red-600 mt-1">{error}</p>}
            <p className="text-[11px] font-bold text-gray-500 mt-1.5">
              クエスト投稿・グループタイムライン・コメントに共通で使われます
            </p>
          </div>

          <button
            type="submit"
            className="w-full min-h-[44px] py-3 px-4 rounded-full text-white font-black text-sm btn-vibrant-coral shadow-md cursor-pointer flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            <span>プロフィールを保存</span>
          </button>
        </form>
      </div>
    </div>
  );
};
