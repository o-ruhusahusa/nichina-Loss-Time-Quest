import React, { useState } from 'react';
import {
  Heart,
  MapPin,
  X,
  MessageCircle,
  Users,
  Camera,
  Trash2,
  Lock,
  ExternalLink,
  Plus,
  Send,
  User,
} from 'lucide-react';
import { MemoryPost, Group, UserProfile } from '../types';
import { ReportPostButton } from './ReportPostButton';

const REACTION_EMOJIS = ['❤️', '👏', '🍦', '🚃', '🏃'];

interface GalleryScreenProps {
  memories: MemoryPost[];
  onToggleLike: (postId: string) => void;
  onToggleReaction: (memoryId: string, emoji: string) => void;
  onAddComment: (memoryId: string, commentText: string) => void;
  onDeleteMemory: (memoryId: string) => void;
  onReportMemory: (memoryId: string, reason: string) => void;
  onOpenPostModal: (defaultScope?: 'public' | 'private') => void;
  activeGroup?: Group | null;
  profile: UserProfile;
  onNavigateToGroup?: () => void;
}

export const GalleryScreen: React.FC<GalleryScreenProps> = ({
  memories,
  onToggleLike,
  onToggleReaction,
  onAddComment,
  onDeleteMemory,
  onReportMemory,
  onOpenPostModal,
  activeGroup,
  profile,
  onNavigateToGroup,
}) => {
  const [viewScope, setViewScope] = useState<'all' | 'mine' | 'group'>('all');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'short' | 'medium' | 'long'>('all');
  const [activeModalPostId, setActiveModalPostId] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [modalComment, setModalComment] = useState('');

  // Privacy-safe filtering:
  // 'all' NEVER shows group-only ('group') or personal private ('private') posts!
  // 'mine' shows only posts created by the current user (including private memos).
  // 'group' shows ONLY posts whose groupId strictly matches activeGroup.id.
  const scopeMemories = memories.filter((m) => {
    if (viewScope === 'mine') {
      return m.authorId === profile.id;
    }
    if (viewScope === 'group' && activeGroup) {
      return m.groupId === activeGroup.id;
    }
    return m.scope !== 'group' && m.scope !== 'private';
  });

  const filteredMemories = scopeMemories.filter((m) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'short') return m.minutes <= 30;
    if (selectedFilter === 'medium') return m.minutes > 30 && m.minutes <= 60;
    return m.minutes > 60;
  });

  const activeModalPost = activeModalPostId
    ? memories.find((m) => m.id === activeModalPostId) || null
    : null;

  return (
    <div id="gallery-screen" className="space-y-4 animate-in fade-in duration-150">
      {/* Title & Direct Post Action */}
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-base sm:text-lg font-black text-[#2D3436] leading-tight">
            みんなの思い出
          </h2>
          <p className="text-xs font-bold text-gray-500">
            日南線ロスタイムで生まれた素敵な瞬間 ({filteredMemories.length}件)
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenPostModal(viewScope === 'mine' ? 'private' : 'public')}
          className="min-h-[40px] px-3.5 py-2 rounded-full text-white font-black text-xs btn-vibrant-coral shadow-sm flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>思い出を投稿</span>
        </button>
      </div>

      {/* Scope Selector: 全体 vs 自分の記録 (always available) vs グループ */}
      <div
        className={`grid gap-1.5 bg-white p-1 rounded-2xl border-2 border-[#FFE0D1] ${
          activeGroup ? 'grid-cols-3' : 'grid-cols-2'
        }`}
      >
        <button
          type="button"
          onClick={() => setViewScope('all')}
          className={`min-h-[40px] py-2 px-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${
            viewScope === 'all'
              ? 'bg-[#FF6B6B] text-white shadow-xs'
              : 'text-gray-600 hover:text-[#2D3436]'
          }`}
        >
          <span>🌍 全体</span>
        </button>
        <button
          type="button"
          onClick={() => setViewScope('mine')}
          className={`min-h-[40px] py-2 px-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${
            viewScope === 'mine'
              ? 'bg-[#FF9F43] text-white shadow-xs'
              : 'text-gray-600 hover:text-[#2D3436]'
          }`}
        >
          <User className="w-3.5 h-3.5 shrink-0" />
          <span>自分の記録</span>
        </button>
        {activeGroup && (
          <button
            type="button"
            onClick={() => setViewScope('group')}
            className={`min-h-[40px] py-2 px-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${
              viewScope === 'group'
                ? 'bg-[#4ECDC4] text-white shadow-xs'
                : 'text-gray-600 hover:text-[#2D3436]'
            }`}
          >
            <Users className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{activeGroup.name}</span>
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
        <button
          type="button"
          onClick={() => setSelectedFilter('all')}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-full font-black transition-all cursor-pointer whitespace-nowrap ${
            selectedFilter === 'all'
              ? 'bg-[#FF6B6B] text-white shadow-xs'
              : 'bg-white text-[#2D3436] border border-[#FFE0D1] hover:bg-[#FFE0D1]/60'
          }`}
        >
          すべて
        </button>
        <button
          type="button"
          onClick={() => setSelectedFilter('short')}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-full font-black transition-all cursor-pointer whitespace-nowrap ${
            selectedFilter === 'short'
              ? 'bg-[#FF6B6B] text-white shadow-xs'
              : 'bg-white text-[#2D3436] border border-[#FFE0D1] hover:bg-[#FFE0D1]/60'
          }`}
        >
          〜30分
        </button>
        <button
          type="button"
          onClick={() => setSelectedFilter('medium')}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-full font-black transition-all cursor-pointer whitespace-nowrap ${
            selectedFilter === 'medium'
              ? 'bg-[#FF6B6B] text-white shadow-xs'
              : 'bg-white text-[#2D3436] border border-[#FFE0D1] hover:bg-[#FFE0D1]/60'
          }`}
        >
          31〜60分
        </button>
        <button
          type="button"
          onClick={() => setSelectedFilter('long')}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-full font-black transition-all cursor-pointer whitespace-nowrap ${
            selectedFilter === 'long'
              ? 'bg-[#FF6B6B] text-white shadow-xs'
              : 'bg-white text-[#2D3436] border border-[#FFE0D1] hover:bg-[#FFE0D1]/60'
          }`}
        >
          61分〜
        </button>
      </div>

      {/* Gallery Grid: 2 cols mobile, 3 cols desktop */}
      <div id="gallery-list" className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {filteredMemories.map((item) => {
          const isLiked =
            item.isLikedByMe || (item.likedBy?.includes(profile.id) ?? false);

          return (
            <div
              key={item.id}
              className="gallery-item border-2 border-[#FFE0D1] rounded-3xl overflow-hidden bg-white shadow-xs hover:border-[#4ECDC4] transition-all flex flex-col group cursor-pointer"
              onClick={() => {
                setConfirmDelete(false);
                setActiveModalPostId(item.id);
              }}
            >
              <div className="relative aspect-4/3 bg-gray-100 overflow-hidden">
                {!brokenImages[item.id] ? (
                  <img
                    src={item.imageSrc}
                    alt={item.questTitle}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#FFF5EC] to-[#F0FDFD] flex flex-col items-center justify-center gap-1 p-3 text-center">
                    <Camera className="w-6 h-6 text-[#FF6B6B]" />
                    <span className="text-[11px] font-black text-[#2D3436] line-clamp-1">
                      {item.questTitle}
                    </span>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-2.5 flex items-end justify-between text-white text-[10px] font-bold">
                  <span className="flex items-center gap-1 truncate">
                    {item.station && (
                      <>
                        <MapPin className="w-2.5 h-2.5 text-[#4ECDC4] shrink-0" />
                        <span className="truncate">{item.station}</span>
                      </>
                    )}
                  </span>
                  <span className="font-black text-[#FFE066] tabular-nums shrink-0">
                    +{item.pts}pt
                  </span>
                </div>

                {(item.scope === 'group' || item.scope === 'private') && (
                  <span className="absolute top-2 right-2 bg-black/70 text-white text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-0.5">
                    <Lock className="w-2.5 h-2.5 text-[#4ECDC4]" />
                    {item.scope === 'private' ? '自分だけ' : '限定'}
                  </span>
                )}
              </div>

              <div className="p-3 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <p className="text-xs font-black text-[#2D3436] line-clamp-1 leading-snug">
                    {item.questTitle}
                  </p>
                  {item.caption && (
                    <p className="text-[11px] text-gray-500 font-bold line-clamp-1 mt-0.5">
                      {item.caption}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#FFE0D1] text-[11px] text-gray-500 font-bold">
                  <span className="truncate max-w-[85px]">{item.author}</span>
                  <div className="flex items-center gap-2 shrink-0 tabular-nums">
                    {item.comments && item.comments.length > 0 && (
                      <span className="flex items-center gap-0.5 text-gray-400">
                        <MessageCircle className="w-3 h-3" />
                        <span>{item.comments.length}</span>
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleLike(item.id);
                      }}
                      className={`flex items-center gap-1 font-black transition-colors cursor-pointer ${
                        isLiked ? 'text-[#FF6B6B]' : 'text-gray-400 hover:text-[#FF6B6B]'
                      }`}
                      title="いいね"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${isLiked ? 'fill-[#FF6B6B]' : ''}`}
                      />
                      <span>{item.likes}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredMemories.length === 0 && (
        <div className="text-center py-12 bg-white rounded-3xl border-2 border-[#FFE0D1] p-6 space-y-3">
          <p className="text-2xl">📸</p>
          <div className="space-y-1">
            <p className="text-sm font-black text-[#2D3436]">
              {viewScope === 'mine'
                ? '自分の記録はまだありません'
                : viewScope === 'group'
                  ? 'このグループの思い出はまだありません'
                  : 'まだ投稿がありません'}
            </p>
            <p className="text-xs font-bold text-gray-500">
              {viewScope === 'group' && onNavigateToGroup ? (
                <button
                  type="button"
                  onClick={onNavigateToGroup}
                  className="text-[#0d9488] underline font-bold cursor-pointer"
                >
                  グループ画面から友達と写真をシェアしよう！
                </button>
              ) : (
                'クエストクリアや上の「思い出を投稿」から、ひとり旅の記録を残せます！'
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenPostModal(viewScope === 'mine' ? 'private' : 'public')}
            className="min-h-[42px] px-5 py-2 rounded-full text-white font-black text-xs btn-vibrant-coral shadow-sm cursor-pointer inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>思い出を投稿する</span>
          </button>
        </div>
      )}

      {/* Memory Detail Modal */}
      {activeModalPost && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-[#FFF9F2] rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl relative border-2 border-[#FFE0D1]">
            <button
              type="button"
              onClick={() => setActiveModalPostId(null)}
              className="absolute top-3 right-3 z-10 min-w-[36px] min-h-[36px] rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer"
              aria-label="閉じる"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-4/3 bg-black">
              {!brokenImages[activeModalPost.id] ? (
                <img
                  src={activeModalPost.imageSrc}
                  alt={activeModalPost.questTitle}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBrokenImages((prev) => ({
                      ...prev,
                      [activeModalPost.id]: true,
                    }))
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#FFF5EC] to-[#F0FDFD] flex flex-col items-center justify-center gap-2 p-4">
                  <Camera className="w-10 h-10 text-[#FF6B6B]" />
                  <span className="text-xs font-black text-[#2D3436]">
                    {activeModalPost.questTitle}
                  </span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3 text-white text-xs font-bold">
                {activeModalPost.station} · {activeModalPost.createdAt}
              </div>
            </div>

            <div className="p-5 space-y-3 max-h-[50vh] overflow-y-auto">
              <div>
                <div className="flex items-center justify-between text-xs font-black">
                  <span className="text-[#0d9488]">クリアクエスト</span>
                  <span className="text-[#FF6B6B] tabular-nums">
                    +{activeModalPost.pts} pt 獲得
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-[#2D3436] mt-1">
                  {activeModalPost.questTitle}
                </h3>
              </div>

              {activeModalPost.caption && (
                <div className="bg-white rounded-2xl p-3 text-xs text-gray-700 font-bold leading-relaxed border border-[#FFE0D1]">
                  <p>“{activeModalPost.caption}”</p>
                </div>
              )}

              {activeModalPost.imageCredit && (
                <a
                  href={activeModalPost.imageSourceUrl || 'https://commons.wikimedia.org'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-500 hover:text-[#0d9488]"
                >
                  <span>出典: {activeModalPost.imageCredit}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              )}

              {/* Emoji Reactions */}
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                {REACTION_EMOJIS.map((emoji) => {
                  const count = activeModalPost.reactions?.[emoji] || 0;
                  const hasReacted =
                    activeModalPost.myReactions?.includes(emoji) ||
                    activeModalPost.reactionUsers?.[emoji]?.includes(profile.id);

                  return (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => onToggleReaction(activeModalPost.id, emoji)}
                      className={`min-h-[32px] text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-black transition-all cursor-pointer tabular-nums ${
                        hasReacted
                          ? 'bg-[#FFE0D1] text-[#FF6B6B] border border-[#FF6B6B]'
                          : 'bg-white text-gray-600 border border-[#FFE0D1] hover:bg-gray-100'
                      }`}
                    >
                      <span>{emoji}</span>
                      {count > 0 && <span>{count}</span>}
                    </button>
                  );
                })}
              </div>

              {activeModalPost.comments && activeModalPost.comments.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <p className="text-[11px] font-black text-gray-500">コメント・メモ：</p>
                  <div className="space-y-1.5">
                    {activeModalPost.comments.map((c) => (
                      <div
                        key={c.id}
                        className="bg-white p-2.5 rounded-xl border border-[#FFE0D1] text-xs"
                      >
                        <div className="flex justify-between font-black text-gray-700 text-[11px]">
                          <span>
                            {c.authorAvatar} {c.author}
                          </span>
                          <span className="text-gray-400 font-normal">{c.createdAt}</span>
                        </div>
                        <p className="text-gray-600 font-bold mt-0.5">{c.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Solo / Public Comment Input */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  value={modalComment}
                  onChange={(e) => setModalComment(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && modalComment.trim()) {
                      e.preventDefault();
                      onAddComment(activeModalPost.id, modalComment.trim());
                      setModalComment('');
                    }
                  }}
                  placeholder="ひとことコメント・旅メモを追加..."
                  maxLength={200}
                  className="flex-1 min-h-[38px] text-xs font-bold px-3 py-1.5 rounded-xl border border-[#FFE0D1] bg-white focus:border-[#4ECDC4] focus:outline-none"
                />
                <button
                  type="button"
                  disabled={!modalComment.trim()}
                  onClick={() => {
                    if (!modalComment.trim()) return;
                    onAddComment(activeModalPost.id, modalComment.trim());
                    setModalComment('');
                  }}
                  className={`min-w-[38px] min-h-[38px] rounded-xl flex items-center justify-center cursor-pointer shrink-0 ${
                    modalComment.trim()
                      ? 'bg-[#FF6B6B] text-white'
                      : 'bg-gray-100 text-gray-300'
                  }`}
                  aria-label="コメント送信"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

              {/* Own post delete confirmation */}
              {activeModalPost.authorId === profile.id && (
                <div className="pt-1">
                  {!confirmDelete ? (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(true)}
                      className="text-xs font-bold text-red-600 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>この投稿を削除する</span>
                    </button>
                  ) : (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-2.5 flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-red-700">削除しますか？</span>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(false)}
                          className="px-2.5 py-1 rounded-lg bg-white border border-gray-300 font-bold text-gray-600 cursor-pointer"
                        >
                          やめる
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteMemory(activeModalPost.id);
                            setActiveModalPostId(null);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-red-600 text-white font-black cursor-pointer"
                        >
                          削除
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Report others' posts */}
              {activeModalPost.authorId !== profile.id && (
                <div className="pt-1">
                  <ReportPostButton
                    variant="text"
                    onReport={(reason) => {
                      onReportMemory(activeModalPost.id, reason);
                      setActiveModalPostId(null);
                    }}
                  />
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-[#FFE0D1] text-xs text-gray-600">
                <span className="font-bold">投稿者: {activeModalPost.author}</span>

                {(() => {
                  const isLiked =
                    activeModalPost.isLikedByMe ||
                    (activeModalPost.likedBy?.includes(profile.id) ?? false);
                  return (
                    <button
                      type="button"
                      onClick={() => onToggleLike(activeModalPost.id)}
                      className={`min-h-[36px] flex items-center gap-1.5 px-3 py-1 rounded-full font-black text-xs transition-colors cursor-pointer tabular-nums ${
                        isLiked
                          ? 'bg-[#FFE0D1] text-[#FF6B6B]'
                          : 'bg-white border border-[#FFE0D1] text-gray-700 hover:text-[#FF6B6B]'
                      }`}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${isLiked ? 'fill-[#FF6B6B]' : ''}`}
                      />
                      <span>{activeModalPost.likes} いいね</span>
                    </button>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
