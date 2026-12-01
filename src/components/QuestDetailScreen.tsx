import React, { useState, useRef } from 'react';
import {
  Camera,
  Trash2,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  Users,
  User,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Quest, MemoryPost, Group, UserProfile } from '../types';
import { compressImageFile } from '../utils/imageCompression';
import { COMMONS_IMAGE_CATALOG, CommonsImageAsset } from '../data/commonsAssets';
import { checkTexts } from '../utils/moderation';
import { PostSafetyNotice } from './PostSafetyNotice';

interface QuestDetailScreenProps {
  quest: Quest | null;
  selectedStation: string;
  onCompleteQuest: (
    post: Omit<MemoryPost, 'id' | 'createdAt' | 'likes' | 'isLikedByMe'>
  ) => Promise<void> | void;
  onCancelQuest: () => void;
  activeGroup?: Group | null;
  profile: UserProfile;
  onOpenProfile: () => void;
}

export const QuestDetailScreen: React.FC<QuestDetailScreenProps> = ({
  quest,
  selectedStation,
  onCompleteQuest,
  onCancelQuest,
  activeGroup,
  profile,
  onOpenProfile,
}) => {
  const [previewSrc, setPreviewSrc] = useState<string>('');
  const [selectedAsset, setSelectedAsset] = useState<CommonsImageAsset | null>(null);
  const [caption, setCaption] = useState<string>('');
  const [shareDestination, setShareDestination] = useState<
    'public' | 'private' | 'both' | 'group'
  >(activeGroup ? 'both' : 'public');
  const [isCompressing, setIsCompressing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showError, setShowError] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [agreedToRules, setAgreedToRules] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!quest) {
    return (
      <div className="text-center py-12 space-y-4">
        <p className="text-gray-500 font-bold text-sm">現在進行中のクエストはありません</p>
        <button
          type="button"
          onClick={onCancelQuest}
          className="min-h-[44px] px-6 py-3 btn-vibrant-mint text-white rounded-full text-sm font-black shadow-sm cursor-pointer"
        >
          クエストを探す
        </button>
      </div>
    );
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsCompressing(true);
    setShowError(false);
    setImageError(false);
    setSelectedAsset(null);
    try {
      const compressed = await compressImageFile(file, 800, 0.72);
      setPreviewSrc(compressed);
    } catch {
      setShowError(true);
    } finally {
      setIsCompressing(false);
    }
  };

  const handleUseSamplePhoto = (asset: CommonsImageAsset) => {
    setSelectedAsset(asset);
    setPreviewSrc(asset.imageSrc);
    setShowError(false);
    setImageError(false);
  };

  const handleSubmit = async () => {
    if (!previewSrc) {
      setShowError(true);
      return;
    }
    const textCheck = checkTexts(caption);
    if (!textCheck.ok) {
      setSubmitError(textCheck.reason || '入力内容を見直してください');
      return;
    }
    if (!agreedToRules) {
      setSubmitError('「投稿する前に確認しよう」のルールを確認して、チェックを入れてください');
      return;
    }
    setSubmitError('');

    setIsSubmitting(true);

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF6B6B', '#4ECDC4', '#FFE066', '#FF9F43'],
      });
    } catch {
      // ignore
    }

    const isGroupScope =
      Boolean(activeGroup) &&
      (shareDestination === 'both' || shareDestination === 'group');
    const assignedGroupId = isGroupScope && activeGroup ? activeGroup.id : undefined;
    const finalScope = isGroupScope
      ? shareDestination
      : shareDestination === 'private'
        ? 'private'
        : 'public';

    try {
      await onCompleteQuest({
        questTitle: quest.title,
        imageSrc: previewSrc,
        imageCredit: selectedAsset?.credit,
        imageSourceUrl: selectedAsset?.sourceUrl,
        caption: caption.trim() || `日南ロスタイムでクリア！ (${selectedStation})`,
        pts: quest.pts,
        authorId: profile.id,
        author: profile.name,
        authorAvatar: profile.avatar,
        station: selectedStation,
        minutes: quest.minutes,
        groupId: assignedGroupId,
        scope: finalScope,
        reactions: { '❤️': 1 },
        myReactions: ['❤️'],
        comments: [],
      });
    } catch (err) {
      setSubmitError(err instanceof Error && err.message ? err.message : '投稿できませんでした');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="quest-detail-screen" className="space-y-4 animate-in fade-in duration-150">
      {/* Top back link */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onCancelQuest}
          className="min-h-[40px] text-xs font-black text-gray-600 hover:text-[#FF6B6B] flex items-center gap-1.5 transition-colors bg-white px-3.5 py-2 rounded-full border-2 border-[#FFE0D1] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>ホームへ戻る</span>
        </button>
        <span className="text-xs font-black text-[#FF6B6B]">挑戦中のクエスト</span>
      </div>

      {/* Quest Detail Card */}
      <div className="bg-[#FFFAEC] border-2 border-[#FF6B6B]/60 p-5 rounded-3xl shadow-xs space-y-3">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-[#0d9488] font-black">
            {quest.categoryLabel} · {selectedStation}
          </span>
          <span className="font-black text-[#FF6B6B] tabular-nums">
            報酬 +{quest.pts} pt
          </span>
        </div>

        <h3 id="current-quest-title" className="text-lg sm:text-xl font-black text-[#2D3436] leading-snug">
          {quest.title}
        </h3>

        <p id="current-quest-desc" className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
          {quest.desc}
        </p>

        <div className="bg-white rounded-2xl p-3 text-xs text-gray-700 border border-[#FFE0D1] space-y-1">
          <p className="font-black text-[#0d9488]">攻略のヒント</p>
          <p className="text-gray-600 font-bold">{quest.tips}</p>
        </div>
      </div>

      {/* Photo Upload Section */}
      <div className="bg-white rounded-3xl p-5 shadow-xs border-2 border-[#FFE0D1] space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <label className="block text-sm font-black text-[#2D3436]">
              写真を撮影・選択してクリア報告
            </label>
            <p className="text-[11px] font-bold text-gray-500">
              高画質写真は自動で軽量化・圧縮して保存します
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenProfile}
            className="min-h-[38px] px-3 py-1.5 rounded-full bg-[#FFF9F2] border border-[#FFE0D1] hover:border-[#4ECDC4] text-xs font-black text-[#2D3436] flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <span>{profile.avatar}</span>
            <span className="max-w-[90px] truncate">{profile.name}</span>
            <User className="w-3 h-3 text-gray-400" />
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          id="photo-input"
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
            className={`w-full border-2 border-dashed rounded-3xl p-6 flex flex-col items-center justify-center gap-2 text-center cursor-pointer transition-all ${
              showError
                ? 'border-red-400 bg-red-50/60'
                : 'border-[#4ECDC4] hover:border-[#3CBFB6] bg-[#F0FDFD] hover:bg-[#e6fcfc]'
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-white text-[#4ECDC4] flex items-center justify-center shadow-xs border border-[#4ECDC4]">
              <Camera className="w-6 h-6" />
            </div>
            <p className="text-sm font-black text-[#2D3436]">
              {isCompressing ? '写真を最適化中...' : 'タップして写真を撮影 / アルバムから選択'}
            </p>
            <p className="text-xs font-bold text-[#0d9488]">
              自動リサイズ機能付き
            </p>
          </button>
        ) : (
          <div className="relative rounded-3xl overflow-hidden border-2 border-[#4ECDC4] bg-gray-100 shadow-sm">
            {!imageError ? (
              <img
                id="image-preview"
                src={previewSrc}
                alt="クエスト報告写真プレビュー"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full max-h-[280px] object-cover block"
              />
            ) : (
              <div className="h-44 bg-gradient-to-br from-[#FFF5EC] to-[#F0FDFD] flex flex-col items-center justify-center gap-2 text-gray-500 p-4">
                <Camera className="w-8 h-8 text-[#4ECDC4]" />
                <span className="text-xs font-black">写真を読み込みました</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                setPreviewSrc('');
                setImageError(false);
                if (fileInputRef.current) fileInputRef.current.value = '';
              }}
              className="absolute top-3 right-3 min-w-[40px] min-h-[40px] bg-black/70 hover:bg-black text-white p-2 rounded-xl transition-colors cursor-pointer flex items-center justify-center"
              title="写真を削除"
              aria-label="写真を削除"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <div className="absolute bottom-3 left-3 bg-black/70 text-white text-xs font-black px-3 py-1 rounded-full flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#4ECDC4]" />
              <span>写真準備完了</span>
            </div>
          </div>
        )}

        {/* Quick sample photo selector using curated Wikimedia Commons photos */}
        {!previewSrc && (
          <div className="pt-1">
            <p className="text-[11px] text-gray-500 font-black mb-2">
              日南スポット実写サンプル（Wikimedia Commons）：
            </p>
            <div className="flex flex-wrap gap-2">
              {COMMONS_IMAGE_CATALOG.slice(0, 6).map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  onClick={() => handleUseSamplePhoto(asset)}
                  className="min-h-[36px] text-xs px-3 py-1.5 rounded-full bg-[#FFF9F2] hover:bg-[#FFE0D1] text-[#2D3436] font-bold border border-[#FFE0D1] transition-colors cursor-pointer"
                >
                  📷 {asset.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {showError && (
          <div className="flex items-center gap-2 text-xs font-bold text-red-600 bg-red-50 p-3 rounded-2xl border border-red-200">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>クリア写真をアップロードまたは選択してください</span>
          </div>
        )}

        {/* Sharing Destination Selector (Solo & Group) */}
        <div className="space-y-1.5 pt-1">
          <label className="block text-xs font-black text-[#2D3436] flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#4ECDC4]" />
            <span>思い出の保存・共有先：</span>
          </label>
          <div className="grid grid-cols-1 gap-2">
            <button
              type="button"
              onClick={() => setShareDestination('public')}
              className={`p-3 rounded-2xl text-left border-2 transition-all flex items-center justify-between cursor-pointer ${
                shareDestination === 'public'
                  ? 'border-[#FF6B6B] bg-[#FFF5EC]'
                  : 'border-[#FFE0D1] bg-white'
              }`}
            >
              <div>
                <p className="text-xs font-black text-[#2D3436]">
                  🌍 個人で記録（全体ギャラリーに公開）
                </p>
                <p className="text-[11px] text-gray-500 font-bold">
                  グループに属さず個人としてみんなに共有
                </p>
              </div>
              {shareDestination === 'public' && (
                <CheckCircle2 className="w-4 h-4 text-[#FF6B6B] shrink-0 ml-2" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setShareDestination('private')}
              className={`p-3 rounded-2xl text-left border-2 transition-all flex items-center justify-between cursor-pointer ${
                shareDestination === 'private'
                  ? 'border-[#4ECDC4] bg-[#F0FDFD]'
                  : 'border-[#FFE0D1] bg-white'
              }`}
            >
              <div>
                <p className="text-xs font-black text-[#2D3436]">
                  🔒 自分だけの非公開マイ記録
                </p>
                <p className="text-[11px] text-gray-500 font-bold">
                  他の人には見せず、自分の思い出ログだけに保存
                </p>
              </div>
              {shareDestination === 'private' && (
                <CheckCircle2 className="w-4 h-4 text-[#4ECDC4] shrink-0 ml-2" />
              )}
            </button>

            {activeGroup && (
              <>
                <button
                  type="button"
                  onClick={() => setShareDestination('both')}
                  className={`p-3 rounded-2xl text-left border-2 transition-all flex items-center justify-between cursor-pointer ${
                    shareDestination === 'both'
                      ? 'border-[#FF6B6B] bg-[#FFF5EC]'
                      : 'border-[#FFE0D1] bg-white'
                  }`}
                >
                  <div>
                    <p className="text-xs font-black text-[#2D3436]">
                      👥 グループ「{activeGroup.name}」＆全体ギャラリー
                    </p>
                    <p className="text-[11px] text-gray-500 font-bold">
                      グループの仲間とみんなのギャラリーの両方に公開
                    </p>
                  </div>
                  {shareDestination === 'both' && (
                    <CheckCircle2 className="w-4 h-4 text-[#FF6B6B] shrink-0 ml-2" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShareDestination('group')}
                  className={`p-3 rounded-2xl text-left border-2 transition-all flex items-center justify-between cursor-pointer ${
                    shareDestination === 'group'
                      ? 'border-[#4ECDC4] bg-[#F0FDFD]'
                      : 'border-[#FFE0D1] bg-white'
                  }`}
                >
                  <div>
                    <p className="text-xs font-black text-[#2D3436]">
                      🔐 グループ「{activeGroup.name}」限定
                    </p>
                    <p className="text-[11px] text-gray-500 font-bold">
                      全体ギャラリーには表示せず、グループの友達だけに共有
                    </p>
                  </div>
                  {shareDestination === 'group' && (
                    <CheckCircle2 className="w-4 h-4 text-[#4ECDC4] shrink-0 ml-2" />
                  )}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Optional caption */}
        <div className="space-y-1 pt-1">
          <label className="block text-xs font-black text-[#2D3436]">
            ひとことメモ・エピソード (任意)
          </label>
          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="例: 油津駅前で友達とアイス！美味しかった！"
            maxLength={120}
            className="w-full text-xs font-bold px-3.5 py-2.5 rounded-2xl border-2 border-[#FFE0D1] bg-[#FFF9F2] focus:bg-white focus:border-[#4ECDC4] focus:outline-none transition-colors"
          />
        </div>

        <PostSafetyNotice agreed={agreedToRules} onChange={setAgreedToRules} />

        {submitError && (
          <div className="flex items-center gap-1.5 text-xs font-bold text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-200">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{submitError}</span>
          </div>
        )}

        <button
          id="complete-quest-btn"
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting || isCompressing}
          className="w-full min-h-[48px] py-4 px-5 rounded-full text-white font-black text-base btn-vibrant-coral shadow-md cursor-pointer flex items-center justify-center gap-2 transition-all mt-2 disabled:opacity-60"
        >
          <Sparkles className="w-5 h-5" />
          <span>
            {isSubmitting ? '投稿中...' : `写真を投稿してクリア (+${quest.pts}pt)`}
          </span>
        </button>
      </div>
    </div>
  );
};
