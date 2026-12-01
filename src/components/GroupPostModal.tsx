import React, { useState, useRef, useEffect } from 'react';
import { X, Camera, Trash2, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Group, MemoryPost, QuestMinutes, UserProfile } from '../types';
import { compressImageFile } from '../utils/imageCompression';
import { COMMONS_IMAGE_CATALOG, CommonsImageAsset } from '../data/commonsAssets';
import { checkTexts } from '../utils/moderation';
import { PostSafetyNotice } from './PostSafetyNotice';

interface GroupPostModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeGroup?: Group | null;
  defaultScope?: 'public' | 'private' | 'both' | 'group';
  profile: UserProfile;
  defaultStation: string;
  onAddPost: (
    post: Omit<MemoryPost, 'id' | 'createdAt' | 'likes' | 'isLikedByMe'>
  ) => Promise<void> | void;
}

const STATIONS = ['油津駅', '飫肥駅', '日南駅', '南郷駅', '北郷駅', '伊比井駅'];

export const GroupPostModal: React.FC<GroupPostModalProps> = ({
  isOpen,
  onClose,
  activeGroup,
  defaultScope,
  profile,
  defaultStation,
  onAddPost,
}) => {
  const [previewSrc, setPreviewSrc] = useState<string>('');
  const [selectedAsset, setSelectedAsset] = useState<CommonsImageAsset | null>(null);
  const [title, setTitle] = useState<string>('');
  const [caption, setCaption] = useState<string>('');
  const [station, setStation] = useState<string>(defaultStation || '油津駅');
  const [minutes, setMinutes] = useState<QuestMinutes>(30);
  const [shareScope, setShareScope] = useState<'public' | 'private' | 'both' | 'group'>(
    defaultScope || (activeGroup ? 'both' : 'public')
  );
  const [isCompressing, setIsCompressing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>('');
  const [agreedToRules, setAgreedToRules] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setStation(defaultStation || '油津駅');
      if (defaultScope) {
        setShareScope(defaultScope);
      } else {
        setShareScope(activeGroup ? 'both' : 'public');
      }
      setError('');
    }
  }, [isOpen, defaultStation, defaultScope, activeGroup]);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsCompressing(true);
    setError('');
    setSelectedAsset(null);
    try {
      const compressed = await compressImageFile(file, 800, 0.72);
      setPreviewSrc(compressed);
    } catch {
      setError('画像の読み込みに失敗しました');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleUseSamplePhoto = (asset: CommonsImageAsset) => {
    setSelectedAsset(asset);
    setPreviewSrc(asset.imageSrc);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!previewSrc) {
      setError('写真を選択してください');
      return;
    }
    if (!title.trim()) {
      setError('タイトルを入力してください');
      return;
    }
    const textCheck = checkTexts(title, caption);
    if (!textCheck.ok) {
      setError(textCheck.reason || '入力内容を見直してください');
      return;
    }
    if (!agreedToRules) {
      setError('「投稿する前に確認しよう」のルールを確認して、チェックを入れてください');
      return;
    }

    setIsSubmitting(true);

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#FF6B6B', '#4ECDC4', '#FFE066'],
      });
    } catch {
      // ignore
    }

    const isGroupPost =
      Boolean(activeGroup) && (shareScope === 'both' || shareScope === 'group');

    try {
      await onAddPost({
        questTitle: title.trim(),
        imageSrc: previewSrc,
        imageCredit: selectedAsset?.credit,
        imageSourceUrl: selectedAsset?.sourceUrl,
        caption:
          caption.trim() ||
          (isGroupPost && activeGroup
            ? `${activeGroup.name}の仲間とシェア！`
            : `${station}での待ち時間の思い出！`),
        pts: 50,
        authorId: profile.id,
        author: profile.name,
        authorAvatar: profile.avatar,
        station,
        minutes,
        groupId: isGroupPost && activeGroup ? activeGroup.id : undefined,
        scope: isGroupPost ? shareScope : shareScope === 'private' ? 'private' : 'public',
        reactions: { '❤️': 1 },
        myReactions: ['❤️'],
        comments: [],
      });

      setPreviewSrc('');
      setSelectedAsset(null);
      setTitle('');
      setCaption('');
      setError('');
      setAgreedToRules(false);
      onClose();
    } catch (err) {
      // サーバーで断られた場合は入力内容を残したまま理由を表示する
      setError(err instanceof Error && err.message ? err.message : '投稿できませんでした');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isPostingToGroup =
    Boolean(activeGroup) && (shareScope === 'both' || shareScope === 'group');

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-[#FFF9F2] rounded-3xl max-w-sm w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border-2 border-[#FFE0D1]">
        {/* Header */}
        <div className="bg-[#FF6B6B] text-white p-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xl shrink-0">
              {isPostingToGroup && activeGroup ? activeGroup.emoji : profile.avatar}
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-black leading-tight">
                {isPostingToGroup ? 'グループに思い出を投稿' : '思い出を記録・投稿'}
              </h3>
              <p className="text-[11px] text-white/90 font-bold truncate">
                {isPostingToGroup && activeGroup
                  ? `${activeGroup.name} · ${profile.name}`
                  : `個人投稿 · ${profile.avatar} ${profile.name}`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] rounded-full bg-black/20 hover:bg-black/40 flex items-center justify-center transition-colors text-white cursor-pointer shrink-0"
            aria-label="閉じる"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-3.5">
          <div>
            <label className="block text-xs font-black text-[#2D3436] mb-1">
              写真を選択 <span className="text-[#FF6B6B]">*</span>
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="hidden"
            />

            {!previewSrc ? (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isCompressing}
                className="w-full border-2 border-dashed border-[#4ECDC4] hover:border-[#3CBFB6] bg-[#F0FDFD] p-5 rounded-2xl flex flex-col items-center justify-center gap-2 text-center cursor-pointer transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-white text-[#4ECDC4] flex items-center justify-center shadow-xs border border-[#4ECDC4]/50">
                  <Camera className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-black text-[#2D3436]">
                    {isCompressing ? '写真を軽量化中...' : '写真を撮影または選択'}
                  </p>
                  <p className="text-[11px] font-bold text-[#0d9488]">
                    自動で圧縮して安全に保存します
                  </p>
                </div>
              </button>
            ) : (
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#4ECDC4] bg-gray-900 shadow-md">
                <img
                  src={previewSrc}
                  alt="投稿写真プレビュー"
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[200px] object-cover block"
                />
                <button
                  type="button"
                  onClick={() => {
                    setPreviewSrc('');
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  className="absolute top-2 right-2 min-w-[36px] min-h-[36px] bg-black/70 hover:bg-black text-white p-1.5 rounded-lg transition-colors cursor-pointer flex items-center justify-center"
                  aria-label="写真を削除"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="absolute bottom-2 left-2 bg-black/70 text-white text-[11px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-[#4ECDC4]" />
                  <span>写真セット完了</span>
                </div>
              </div>
            )}

            {!previewSrc && (
              <div className="pt-2">
                <p className="text-[11px] text-gray-500 font-black mb-1.5">
                  日南スポット実写サンプル（Wikimedia Commons）：
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {COMMONS_IMAGE_CATALOG.slice(0, 6).map((asset) => (
                    <button
                      key={asset.id}
                      type="button"
                      onClick={() => handleUseSamplePhoto(asset)}
                      className="text-xs px-2.5 py-1.5 rounded-full bg-white hover:bg-[#FFE0D1] text-[#2D3436] font-bold border border-[#FFE0D1] cursor-pointer"
                    >
                      📷 {asset.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-black text-[#2D3436] mb-1">
              タイトル <span className="text-[#FF6B6B]">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="例: 油津駅で電車の待ち時間にアイス！"
              maxLength={30}
              className="w-full text-xs font-bold px-3 py-2.5 rounded-xl border-2 border-[#FFE0D1] bg-white focus:border-[#4ECDC4] focus:outline-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-black text-[#2D3436] mb-1">
                撮影した駅
              </label>
              <select
                value={station}
                onChange={(e) => setStation(e.target.value)}
                className="w-full min-h-[40px] text-xs font-bold px-3 py-2 rounded-xl border-2 border-[#FFE0D1] bg-white focus:border-[#4ECDC4] focus:outline-none transition-colors"
              >
                {STATIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-[#2D3436] mb-1">
                ロスタイムの時間 (分)
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min={5}
                  max={240}
                  value={minutes}
                  onChange={(e) => {
                    const num = parseInt(e.target.value, 10);
                    if (!Number.isNaN(num)) {
                      setMinutes(Math.max(1, Math.min(240, num)));
                    }
                  }}
                  onBlur={() => {
                    if (!minutes || minutes < 5) setMinutes(5);
                  }}
                  className="w-full min-h-[40px] text-xs font-black px-3 py-2 rounded-xl border-2 border-[#FFE0D1] bg-white focus:border-[#4ECDC4] focus:outline-none transition-colors tabular-nums"
                />
                <span className="text-xs font-black text-gray-600 shrink-0">分</span>
              </div>
              <div className="flex flex-wrap gap-1 mt-1.5">
                {[15, 30, 45, 60, 120].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setMinutes(preset)}
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-black cursor-pointer transition-colors border tabular-nums ${
                      minutes === preset
                        ? 'bg-[#4ECDC4] text-white border-[#3CBFB6]'
                        : 'bg-white text-gray-600 border-[#FFE0D1]'
                    }`}
                  >
                    {preset}分
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-[#2D3436] mb-1">
              メッセージ・エピソード (任意)
            </label>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="友達へのひとことやオススメポイントを書いてね！"
              rows={2}
              maxLength={120}
              className="w-full text-xs font-bold px-3 py-2 rounded-xl border-2 border-[#FFE0D1] bg-white focus:border-[#4ECDC4] focus:outline-none transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-[#2D3436] mb-1">
              共有・保存先
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              <button
                type="button"
                onClick={() => setShareScope('public')}
                className={`min-h-[44px] p-2 rounded-xl border-2 text-center transition-all cursor-pointer ${
                  shareScope === 'public'
                    ? 'border-[#FF6B6B] bg-[#FFE0D1] text-[#2D3436] font-black'
                    : 'border-[#FFE0D1] bg-white text-gray-600'
                }`}
              >
                🌍 個人で全体公開
              </button>
              <button
                type="button"
                onClick={() => setShareScope('private')}
                className={`min-h-[44px] p-2 rounded-xl border-2 text-center transition-all cursor-pointer ${
                  shareScope === 'private'
                    ? 'border-[#4ECDC4] bg-[#4ECDC4]/20 text-[#0d9488] font-black'
                    : 'border-[#FFE0D1] bg-white text-gray-600'
                }`}
              >
                🔒 自分だけ記録
              </button>
              {activeGroup && (
                <>
                  <button
                    type="button"
                    onClick={() => setShareScope('both')}
                    className={`min-h-[44px] p-2 rounded-xl border-2 text-center transition-all cursor-pointer ${
                      shareScope === 'both'
                        ? 'border-[#FF6B6B] bg-[#FFE0D1] text-[#2D3436] font-black'
                        : 'border-[#FFE0D1] bg-white text-gray-600'
                    }`}
                  >
                    👥 グループ＆全体
                  </button>
                  <button
                    type="button"
                    onClick={() => setShareScope('group')}
                    className={`min-h-[44px] p-2 rounded-xl border-2 text-center transition-all cursor-pointer ${
                      shareScope === 'group'
                        ? 'border-[#4ECDC4] bg-[#4ECDC4]/20 text-[#0d9488] font-black'
                        : 'border-[#FFE0D1] bg-white text-gray-600'
                    }`}
                  >
                    🔐 グループ限定
                  </button>
                </>
              )}
            </div>
          </div>

          <PostSafetyNotice agreed={agreedToRules} onChange={setAgreedToRules} />

          {error && (
            <div className="flex items-center gap-1.5 text-xs font-bold text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-200">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting || isCompressing}
            className="w-full min-h-[44px] py-3.5 px-4 rounded-full text-white font-black text-sm btn-vibrant-coral shadow-md cursor-pointer flex items-center justify-center gap-2 transition-all mt-2 disabled:opacity-60"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {isSubmitting
                ? '投稿中...'
                : isPostingToGroup
                  ? 'グループに思い出を投稿 (+50pt)'
                  : '思い出を投稿して保存 (+50pt)'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
};
