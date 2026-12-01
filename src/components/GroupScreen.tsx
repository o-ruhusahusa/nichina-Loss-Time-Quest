import React, { useState } from 'react';
import {
  Users,
  Plus,
  KeyRound,
  Share2,
  Copy,
  Check,
  Send,
  Trophy,
  MapPin,
  ChevronDown,
  CheckCircle2,
  Camera,
  Trash2,
  Pencil,
  LogOut,
  X,
  Lock,
  ExternalLink,
  User,
  Sparkles,
} from 'lucide-react';
import { Group, MemoryPost, SoloMission, UserProfile } from '../types';
import { COMMONS_IMAGE_CATALOG } from '../data/commonsAssets';
import { ReportPostButton } from './ReportPostButton';
import { SOLO_MISSIONS, computeSoloLevel } from '../data/soloMissions';

interface GroupScreenProps {
  groups: Group[];
  activeGroup: Group | null;
  profile: UserProfile;
  points: number;
  stationCounts: Record<string, number>;
  claimedSoloMissions: string[];
  onClaimSoloMission: (mission: SoloMission) => void;
  onOpenProfile: () => void;
  playMode: 'solo' | 'group';
  onChangePlayMode: (mode: 'solo' | 'group') => void;
  isLiveConnected: boolean;
  onSelectGroup: (groupId: string) => void;
  onOpenCreateModal: () => void;
  onOpenJoinModal: () => void;
  onOpenPostModal: (defaultScope?: 'public' | 'private' | 'both' | 'group') => void;
  onUpdateGroup: (
    groupId: string,
    data: {
      name: string;
      description: string;
      emoji: string;
      coverImage?: string;
      coverCredit?: string;
      coverSourceUrl?: string;
    }
  ) => void;
  onLeaveGroup: (groupId: string) => void;
  onDeleteMemory: (memoryId: string) => void;
  onReportMemory: (memoryId: string, reason: string) => void;
  memories: MemoryPost[];
  onToggleReaction: (memoryId: string, emoji: string) => void;
  onAddComment: (memoryId: string, commentText: string) => void;
  showToast: (msg: string) => void;
}

const REACTION_EMOJIS = ['❤️', '👏', '🍦', '🚃', '🏃'];
const EMOJI_OPTIONS = ['🎒', '🚃', '🍧', '📸', '🍰', '🌸', '☕️', '🌊', '🎨', '🐾', '⚽️', '🚲'];

export const GroupScreen: React.FC<GroupScreenProps> = ({
  groups,
  activeGroup,
  profile,
  points,
  stationCounts,
  claimedSoloMissions,
  onClaimSoloMission,
  onOpenProfile,
  playMode,
  onChangePlayMode,
  isLiveConnected,
  onSelectGroup,
  onOpenCreateModal,
  onOpenJoinModal,
  onOpenPostModal,
  onUpdateGroup,
  onLeaveGroup,
  onDeleteMemory,
  onReportMemory,
  memories,
  onToggleReaction,
  onAddComment,
  showToast,
}) => {
  const [activeTab, setActiveTab] = useState<'feed' | 'members' | 'missions'>('feed');
  const [soloTab, setSoloTab] = useState<'feed' | 'missions'>('feed');
  const [copiedCode, setCopiedCode] = useState(false);
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({});
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmLeaveOpen, setConfirmLeaveOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editEmoji, setEditEmoji] = useState('🎒');
  const [editCoverIdx, setEditCoverIdx] = useState<number>(0);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  // User's groups (where user is a member)
  const myGroups = groups.filter((g) =>
    g.members.some((m) => m.id === profile.id || m.isMe)
  );

  // User's personal memories (all posts authored by profile.id)
  const myMemories = memories.filter((m) => m.authorId === profile.id);
  const visitedStationCount = Object.keys(stationCounts).filter(
    (st) => (stationCounts[st] || 0) > 0
  ).length;
  const soloLevel = computeSoloLevel(points);
  const soloProgressPct = Math.min(
    100,
    Math.round((points / soloLevel.nextTarget) * 100)
  );

  const getSoloMissionProgress = (mission: SoloMission): number => {
    if (mission.type === 'post_count') {
      return Math.min(mission.target, myMemories.length);
    }
    if (mission.type === 'station_count') {
      return Math.min(mission.target, visitedStationCount);
    }
    if (mission.type === 'specific_station') {
      const hitCount = myMemories.filter(
        (m) => !mission.targetStations || mission.targetStations.includes(m.station)
      ).length;
      return Math.min(mission.target, hitCount);
    }
    return Math.min(mission.target, points);
  };

  const handleSoloCommentSubmit = (memoryId: string) => {
    const text = commentInputs[memoryId]?.trim();
    if (!text) return;
    onAddComment(memoryId, text);
    setCommentInputs((prev) => ({ ...prev, [memoryId]: '' }));
    setExpandedComments((prev) => ({ ...prev, [memoryId]: true }));
    showToast('メモ・コメントを追加しました！');
  };

  const modeSwitcher = (
    <div className="grid grid-cols-2 gap-1.5 bg-white p-1.5 rounded-2xl border-2 border-[#FFE0D1] shadow-2xs">
      <button
        type="button"
        onClick={() => onChangePlayMode('solo')}
        className={`min-h-[42px] py-2 px-3 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
          playMode === 'solo'
            ? 'btn-vibrant-coral text-white shadow-xs'
            : 'text-gray-600 hover:text-[#2D3436]'
        }`}
      >
        <User className="w-4 h-4 shrink-0" />
        <span>個人プレイ（ソロ）</span>
      </button>
      <button
        type="button"
        onClick={() => onChangePlayMode('group')}
        className={`min-h-[42px] py-2 px-3 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
          playMode === 'group'
            ? 'btn-vibrant-mint text-white shadow-xs'
            : 'text-gray-600 hover:text-[#2D3436]'
        }`}
      >
        <Users className="w-4 h-4 shrink-0" />
        <span>グループ ({myGroups.length})</span>
      </button>
    </div>
  );

  // SOLO MODE VIEW
  if (playMode === 'solo') {
    const completedSoloCount = SOLO_MISSIONS.filter(
      (m) => getSoloMissionProgress(m) >= m.target
    ).length;

    return (
      <div className="space-y-4 animate-in fade-in duration-150">
        {modeSwitcher}

        {/* Solo Adventure Hero Card */}
        <div className="bg-gradient-to-br from-[#FFF5EC] to-[#F0FDFD] border-2 border-[#FFE0D1] rounded-3xl p-4.5 shadow-xs space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-13 h-13 rounded-2xl bg-[#FFE0D1] border-2 border-white shadow-xs flex items-center justify-center text-2xl shrink-0">
                {profile.avatar}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-black text-[#0d9488]">
                  <span>Lv.{soloLevel.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>{soloLevel.title}</span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <h2 className="text-base sm:text-lg font-black text-[#2D3436] truncate">
                    {profile.name}
                  </h2>
                  <button
                    type="button"
                    onClick={onOpenProfile}
                    className="min-w-[28px] min-h-[28px] rounded-full bg-white hover:bg-[#FFF9F2] text-gray-500 hover:text-[#FF6B6B] flex items-center justify-center cursor-pointer border border-[#FFE0D1] shrink-0"
                    title="プロフィール編集"
                    aria-label="プロフィール編集"
                  >
                    <Pencil className="w-3 h-3" />
                  </button>
                </div>
                <p className="text-[11px] font-bold text-gray-500 tabular-nums">
                  記録 {myMemories.length}件 · 訪問駅 {visitedStationCount}/6駅
                </p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <span className="text-[11px] font-bold text-gray-500 block">個人ポイント</span>
              <span className="text-xl font-black text-[#FF6B6B] tabular-nums">
                {points} <span className="text-xs">pt</span>
              </span>
            </div>
          </div>

          <div className="space-y-1 bg-white/90 p-3 rounded-2xl border border-[#FFE0D1]">
            <div className="flex justify-between text-[11px] font-black text-gray-600 tabular-nums">
              <span>次のランク（Lv.{soloLevel.level + 1}）まで</span>
              <span>あと {Math.max(0, soloLevel.nextTarget - points)} pt</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#4ECDC4] to-[#FF6B6B] rounded-full transition-all duration-300"
                style={{ width: `${soloProgressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Solo Sub-tabs */}
        <div className="grid grid-cols-2 gap-1 bg-[#F0EAE1] p-1 rounded-2xl text-xs font-black">
          <button
            type="button"
            onClick={() => setSoloTab('feed')}
            className={`min-h-[40px] py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              soloTab === 'feed'
                ? 'bg-white text-[#FF6B6B] shadow-xs'
                : 'text-gray-600 hover:text-[#2D3436]'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span className="tabular-nums">マイ記録 ({myMemories.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSoloTab('missions')}
            className={`min-h-[40px] py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              soloTab === 'missions'
                ? 'bg-white text-[#FF6B6B] shadow-xs'
                : 'text-gray-600 hover:text-[#2D3436]'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span className="tabular-nums">
              個人ミッション ({completedSoloCount}/{SOLO_MISSIONS.length})
            </span>
          </button>
        </div>

        {soloTab === 'feed' && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onOpenPostModal('public')}
              className="w-full min-h-[48px] py-3 px-4 rounded-2xl bg-white border-2 border-dashed border-[#FF6B6B] text-[#FF6B6B] font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all hover:bg-[#FFF5EC] cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>個人で新しい思い出・写真を投稿する</span>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myMemories.map((item) => {
                const comments = item.comments || [];
                const isExpanded = expandedComments[item.id] || false;
                const displayComments = isExpanded ? comments : comments.slice(-2);

                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-3xl border-2 border-[#FFE0D1] overflow-hidden shadow-xs flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="p-3.5 pb-0 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-8 h-8 rounded-full bg-[#FFE0D1] flex items-center justify-center text-base shrink-0">
                            {item.authorAvatar || profile.avatar}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 text-xs">
                              <span className="font-black text-[#2D3436] truncate">
                                {item.author}
                              </span>
                              {item.scope === 'private' && (
                                <span className="inline-flex items-center gap-0.5 text-[10px] font-black text-[#0d9488] shrink-0">
                                  <Lock className="w-3 h-3" />
                                  自分だけ
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1 text-[11px] font-bold text-gray-500">
                              {item.station && (
                                <>
                                  <MapPin className="w-3 h-3 text-[#4ECDC4]" />
                                  <span>{item.station}</span>
                                  <span aria-hidden="true">·</span>
                                </>
                              )}
                              <span>{item.createdAt}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-xs font-black text-[#FF6B6B] tabular-nums">
                            +{item.pts}pt
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDeleteId(confirmDeleteId === item.id ? null : item.id)
                            }
                            className="min-w-[32px] min-h-[32px] rounded-full text-gray-400 hover:text-red-600 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                            title="投稿を削除"
                            aria-label="投稿を削除"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {confirmDeleteId === item.id && (
                        <div className="mx-3.5 p-2.5 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-red-700">この記録を削除しますか？</span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2.5 py-1 rounded-lg bg-white border border-gray-200 font-bold text-gray-600 cursor-pointer"
                            >
                              やめる
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteMemory(item.id);
                                setConfirmDeleteId(null);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-red-600 text-white font-black cursor-pointer"
                            >
                              削除する
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="relative aspect-4/3 bg-gray-100 overflow-hidden">
                        {!brokenImages[item.id] ? (
                          <img
                            src={item.imageSrc}
                            alt={item.questTitle}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                            }
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-[#FFF5EC] to-[#F0FDFD] flex flex-col items-center justify-center gap-1.5 p-4 text-center">
                            <Camera className="w-8 h-8 text-[#FF6B6B]" />
                            <span className="text-xs font-black text-[#2D3436]">
                              {item.questTitle}
                            </span>
                          </div>
                        )}
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 pt-6">
                          <p className="text-white text-xs font-black">{item.questTitle}</p>
                        </div>
                      </div>

                      {(item.caption || item.imageCredit) && (
                        <div className="px-4 space-y-1">
                          {item.caption && (
                            <p className="text-xs font-bold text-gray-700 leading-relaxed">
                              {item.caption}
                            </p>
                          )}
                          {item.imageCredit && (
                            <a
                              href={item.imageSourceUrl || 'https://commons.wikimedia.org'}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[10px] font-bold text-gray-400 hover:text-[#0d9488]"
                            >
                              <span>{item.imageCredit}</span>
                              <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                            </a>
                          )}
                        </div>
                      )}

                      <div className="px-4 flex items-center gap-1.5 flex-wrap pb-1">
                        {REACTION_EMOJIS.map((emoji) => {
                          const count = item.reactions?.[emoji] || 0;
                          const hasReacted =
                            item.myReactions?.includes(emoji) ||
                            item.reactionUsers?.[emoji]?.includes(profile.id);

                          return (
                            <button
                              key={emoji}
                              type="button"
                              onClick={() => onToggleReaction(item.id, emoji)}
                              className={`min-h-[34px] text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-black transition-all cursor-pointer tabular-nums ${
                                hasReacted
                                  ? 'bg-[#FFE0D1] text-[#FF6B6B] border border-[#FF6B6B]'
                                  : 'bg-[#FFF9F2] text-gray-600 border border-[#FFE0D1] hover:bg-gray-100'
                              }`}
                            >
                              <span>{emoji}</span>
                              {count > 0 && <span>{count}</span>}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="bg-[#FFFDF9] border-t border-[#FFE0D1] p-3.5 space-y-2.5 mt-2">
                      {comments.length > 0 && (
                        <div className="space-y-2">
                          {displayComments.map((c) => (
                            <div
                              key={c.id}
                              className="bg-white p-2.5 rounded-2xl border border-[#FFE0D1] text-xs space-y-1"
                            >
                              <div className="flex items-center justify-between text-[11px] text-gray-500 font-bold">
                                <span className="font-black text-[#2D3436] flex items-center gap-1">
                                  <span>{c.authorAvatar || '👤'}</span>
                                  <span>{c.author}</span>
                                </span>
                                <span>{c.createdAt}</span>
                              </div>
                              <p className="text-gray-700 font-medium leading-snug">{c.text}</p>
                            </div>
                          ))}

                          {comments.length > 2 && (
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedComments((prev) => ({
                                  ...prev,
                                  [item.id]: !isExpanded,
                                }))
                              }
                              className="text-xs font-black text-[#0d9488] hover:underline block cursor-pointer"
                            >
                              {isExpanded
                                ? 'メモを折りたたむ'
                                : `他のメモ (${comments.length - 2}件) をすべて見る`}
                            </button>
                          )}
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={commentInputs[item.id] || ''}
                          onChange={(e) =>
                            setCommentInputs((prev) => ({
                              ...prev,
                              [item.id]: e.target.value,
                            }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleSoloCommentSubmit(item.id);
                            }
                          }}
                          placeholder="旅の振り返りメモを書く..."
                          maxLength={200}
                          className="flex-1 min-h-[40px] text-xs font-bold px-3 py-2 rounded-xl border border-[#FFE0D1] bg-white focus:border-[#4ECDC4] focus:outline-none transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => handleSoloCommentSubmit(item.id)}
                          disabled={!commentInputs[item.id]?.trim()}
                          className={`min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                            commentInputs[item.id]?.trim()
                              ? 'bg-[#FF6B6B] text-white shadow-xs'
                              : 'bg-gray-100 text-gray-300'
                          }`}
                          title="送信"
                          aria-label="メモを送信"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {myMemories.length === 0 && (
              <div className="text-center py-10 bg-white rounded-3xl border-2 border-[#FFE0D1] p-6 space-y-3">
                <p className="text-2xl">🚃</p>
                <div className="space-y-1">
                  <p className="text-sm font-black text-[#2D3436]">
                    まだ個人の記録がありません
                  </p>
                  <p className="text-xs font-bold text-gray-500">
                    ホーム画面からクエストに挑戦するか、上のボタンから写真・メモを1人で記録できます！
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPostModal('public')}
                  className="min-h-[44px] px-5 py-2.5 rounded-full text-white font-black text-xs btn-vibrant-coral shadow-sm cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>最初の思い出を記録する</span>
                </button>
              </div>
            )}
          </div>
        )}

        {soloTab === 'missions' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black text-[#2D3436]">
                個人チャレンジミッション
              </h3>
              <span className="text-xs font-bold text-[#0d9488]">
                ひとりでも報酬ポイント獲得！
              </span>
            </div>

            <div className="space-y-2.5">
              {SOLO_MISSIONS.map((m) => {
                const current = getSoloMissionProgress(m);
                const isReached = current >= m.target;
                const isClaimed = claimedSoloMissions.includes(m.id);
                const progress = Math.min(100, Math.round((current / m.target) * 100));

                return (
                  <div
                    key={m.id}
                    className={`p-4 rounded-3xl border-2 transition-all shadow-xs space-y-2.5 ${
                      isClaimed
                        ? 'bg-[#F0FDFD] border-[#4ECDC4]'
                        : isReached
                          ? 'bg-[#FFF5EC] border-[#FF6B6B]'
                          : 'bg-white border-[#FFE0D1]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-0.5">
                        <div className="text-[11px] font-black flex items-center gap-1.5">
                          {isClaimed ? (
                            <span className="text-[#0d9488] flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              受取済み
                            </span>
                          ) : isReached ? (
                            <span className="text-[#FF6B6B] flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5" />
                              達成！報酬を受け取れます
                            </span>
                          ) : (
                            <span className="text-gray-500">挑戦中</span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm font-black text-[#2D3436]">
                          {m.title}
                        </p>
                        <p className="text-[11px] font-bold text-gray-500">{m.desc}</p>
                      </div>

                      <span className="text-xs font-black text-[#FF6B6B] shrink-0 tabular-nums">
                        +{m.rewardPts}pt
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] font-black text-gray-500 tabular-nums">
                        <span>達成状況</span>
                        <span>
                          {current} / {m.target} {m.unit}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            isClaimed || isReached ? 'bg-[#4ECDC4]' : 'bg-[#FF6B6B]'
                          }`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    {isReached && !isClaimed && (
                      <button
                        type="button"
                        onClick={() => onClaimSoloMission(m)}
                        className="w-full min-h-[40px] py-2 rounded-xl text-white font-black text-xs btn-vibrant-coral shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>+{m.rewardPts}pt 報酬を受け取る</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Optional Group CTA (never forced) */}
        <div className="bg-white rounded-2xl p-4 border border-[#FFE0D1] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-center sm:text-left">
            <p className="text-xs font-black text-[#2D3436]">
              友達とグループで遊ぶこともできます
            </p>
            <p className="text-[11px] font-bold text-gray-500">
              {myGroups.length > 0
                ? `現在 ${myGroups.length} 件のグループに参加中`
                : '招待コードや新規作成でいつでも仲間と合流できます'}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {myGroups.length > 0 ? (
              <button
                type="button"
                onClick={() => onChangePlayMode('group')}
                className="min-h-[38px] px-4 py-1.5 rounded-full btn-vibrant-mint text-white font-black text-xs cursor-pointer"
              >
                グループを見る
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onOpenCreateModal}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#FFF9F2] border border-[#FFE0D1] hover:border-[#FF6B6B] text-[#FF6B6B] font-black text-xs cursor-pointer"
                >
                  ＋ 作成
                </button>
                <button
                  type="button"
                  onClick={onOpenJoinModal}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#F0FDFD] border border-[#4ECDC4]/40 text-[#0d9488] font-black text-xs cursor-pointer"
                >
                  コード参加
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // GROUP MODE VIEW: If user has no active group or isn't in any group
  if (!activeGroup || myGroups.length === 0) {
    return (
      <div className="space-y-4 animate-in fade-in duration-150">
        {modeSwitcher}
        <div className="space-y-6 py-8 text-center">
          <div className="w-16 h-16 rounded-full bg-[#FFE0D1] text-[#FF6B6B] mx-auto flex items-center justify-center text-3xl shadow-sm">
            👥
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl font-black text-[#2D3436]">
              友達とグループを作ろう！
            </h2>
            <p className="text-xs font-bold text-gray-500 max-w-xs mx-auto leading-relaxed">
              グループに入らなくても個人プレイで楽しめますが、友達とグループを作ると協力ミッションやタイムライン共有ができます。
            </p>
          </div>

          <div className="flex flex-col gap-3 max-w-xs mx-auto pt-2">
            <button
              type="button"
              onClick={onOpenCreateModal}
              className="w-full min-h-[44px] py-3.5 px-4 rounded-full text-white font-black text-sm btn-vibrant-coral shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>新しいグループを作成</span>
            </button>
            <button
              type="button"
              onClick={onOpenJoinModal}
              className="w-full min-h-[44px] py-3.5 px-4 rounded-full text-[#2D3436] font-black text-sm bg-white border-2 border-[#FFE0D1] hover:border-[#4ECDC4] shadow-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <KeyRound className="w-4 h-4 text-[#4ECDC4]" />
              <span>招待コードで参加</span>
            </button>
            <button
              type="button"
              onClick={() => onChangePlayMode('solo')}
              className="w-full min-h-[40px] py-2.5 px-4 rounded-full text-[#0d9488] font-black text-xs bg-[#F0FDFD] border border-[#4ECDC4]/40 cursor-pointer"
            >
              ひとりで遊ぶ（個人プレイ）へ戻る
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Strictly filter memories belonging to THIS activeGroup only (prevents cross-group leakage!)
  const groupMemories = memories.filter((m) => m.groupId === activeGroup.id);

  const myMemberRecord = activeGroup.members.find(
    (m) => m.id === profile.id || m.isMe
  );
  const isLeader = myMemberRecord?.role === 'leader';

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(activeGroup.code);
    setCopiedCode(true);
    showToast(`招待コード「${activeGroup.code}」をコピーしました！友達に送ってね`);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleShareGroup = () => {
    const text = `日南ロスタイム・クエストで友達グループ「${activeGroup.name}」に参加しよう！招待コード: ${activeGroup.code}`;
    if (navigator.share) {
      navigator
        .share({
          title: activeGroup.name,
          text,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      handleCopyCode();
    }
  };

  const handleCommentSubmit = (memoryId: string) => {
    const text = commentInputs[memoryId]?.trim();
    if (!text) return;

    onAddComment(memoryId, text);
    setCommentInputs((prev) => ({ ...prev, [memoryId]: '' }));
    setExpandedComments((prev) => ({ ...prev, [memoryId]: true }));
    showToast('コメントを投稿しました！');
  };

  const openEditModal = () => {
    setEditName(activeGroup.name);
    setEditDesc(activeGroup.description);
    setEditEmoji(activeGroup.emoji);
    const matchedIdx = COMMONS_IMAGE_CATALOG.findIndex(
      (c) => c.imageSrc === activeGroup.coverImage
    );
    setEditCoverIdx(matchedIdx >= 0 ? matchedIdx : 0);
    setIsEditOpen(true);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;
    const selectedCover = COMMONS_IMAGE_CATALOG[editCoverIdx];
    onUpdateGroup(activeGroup.id, {
      name: editName.trim(),
      description: editDesc.trim(),
      emoji: editEmoji,
      coverImage: selectedCover?.imageSrc,
      coverCredit: selectedCover?.credit,
      coverSourceUrl: selectedCover?.sourceUrl,
    });
    setIsEditOpen(false);
  };

  const targetPoints = activeGroup.level * 500;
  const currentProgress = Math.min(
    100,
    Math.round((activeGroup.totalPoints / targetPoints) * 100)
  );

  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      {modeSwitcher}
      {/* Top Group Switcher & Actions */}
      <div className="flex items-center justify-between gap-2 bg-white p-3 rounded-2xl border-2 border-[#FFE0D1] shadow-xs">
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <span className="text-2xl shrink-0">{activeGroup.emoji}</span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-gray-500">
              <span className="text-[#0d9488] font-black">参加中</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{activeGroup.members.length}人の仲間</span>
              {isLiveConnected && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0d9488]">リアルタイム同期</span>
                </>
              )}
            </div>
            {myGroups.length > 1 ? (
              <div className="relative">
                <select
                  value={activeGroup.id}
                  onChange={(e) => onSelectGroup(e.target.value)}
                  className="text-sm font-black text-[#2D3436] bg-transparent cursor-pointer pr-6 py-0.5 truncate w-full focus:outline-none"
                  aria-label="グループを切り替え"
                >
                  {myGroups.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.emoji} {g.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-1 top-1.5 pointer-events-none" />
              </div>
            ) : (
              <p className="text-sm font-black text-[#2D3436] truncate">
                {activeGroup.name}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCreateModal}
            className="min-w-[40px] min-h-[40px] rounded-full bg-[#FFE0D1] hover:bg-[#FF6B6B] hover:text-white text-[#FF6B6B] flex items-center justify-center transition-colors cursor-pointer"
            title="新しいグループを作成"
            aria-label="新しいグループを作成"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenJoinModal}
            className="min-w-[40px] min-h-[40px] rounded-full bg-[#F0FDFD] hover:bg-[#4ECDC4] hover:text-white text-[#0d9488] border border-[#4ECDC4]/40 flex items-center justify-center transition-colors cursor-pointer"
            title="招待コードで参加"
            aria-label="招待コードで参加"
          >
            <KeyRound className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Group Hero Banner Card */}
      <div className="bg-gradient-to-br from-[#FFF5EC] to-[#FFF0F0] border-2 border-[#FFE0D1] rounded-3xl shadow-xs overflow-hidden">
        {activeGroup.coverImage && (
          <div className="relative h-36 sm:h-44 w-full bg-gray-200 overflow-hidden">
            <img
              src={activeGroup.coverImage}
              alt={`${activeGroup.name}のカバー写真`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute top-2.5 left-3 flex items-center gap-1.5 bg-black/55 backdrop-blur-xs text-white text-[11px] font-black px-2.5 py-1 rounded-full">
              <span>Lv.{activeGroup.level}</span>
              <span aria-hidden="true">·</span>
              <span>{activeGroup.levelTitle}</span>
            </div>
            {activeGroup.coverCredit && (
              <a
                href={activeGroup.coverSourceUrl || 'https://commons.wikimedia.org'}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-2 right-2.5 text-[10px] font-bold text-white/90 hover:text-white bg-black/50 px-2 py-0.5 rounded-full flex items-center gap-1 backdrop-blur-xs"
              >
                <span className="truncate max-w-[200px]">{activeGroup.coverCredit}</span>
                <ExternalLink className="w-2.5 h-2.5 shrink-0" />
              </a>
            )}
          </div>
        )}

        <div className="p-4.5 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 min-w-0">
              {!activeGroup.coverImage && (
                <div className="flex items-center gap-2 text-xs font-black text-[#6B4E16]">
                  <span>Lv.{activeGroup.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeGroup.levelTitle}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-[#2D3436] leading-tight truncate">
                  {activeGroup.name}
                </h2>
                {isLeader && (
                  <button
                    type="button"
                    onClick={openEditModal}
                    className="min-w-[32px] min-h-[32px] rounded-full bg-white/80 hover:bg-white text-gray-500 hover:text-[#FF6B6B] flex items-center justify-center cursor-pointer border border-[#FFE0D1] shrink-0"
                    title="グループを編集"
                    aria-label="グループを編集"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <p className="text-xs font-bold text-gray-600 leading-snug line-clamp-2">
                {activeGroup.description}
              </p>
            </div>

            <div className="text-right shrink-0">
              <span className="text-[11px] font-bold text-gray-500 block">グループ合計</span>
              <span className="text-xl font-black text-[#FF6B6B] tabular-nums">
                {activeGroup.totalPoints} <span className="text-xs">pt</span>
              </span>
            </div>
          </div>

        {/* Progress to next level */}
        <div className="space-y-1 bg-white/85 p-3 rounded-2xl border border-[#FFE0D1]">
          <div className="flex justify-between text-[11px] font-black text-gray-600 tabular-nums">
            <span>次のランクまで</span>
            <span>あと {Math.max(0, targetPoints - activeGroup.totalPoints)} pt</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#FFE066] to-[#FF6B6B] rounded-full transition-all duration-300"
              style={{ width: `${currentProgress}%` }}
            />
          </div>
        </div>

        {/* Invite Code & Share bar */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <button
            type="button"
            onClick={handleCopyCode}
            className="flex-1 min-h-[44px] bg-white hover:bg-[#FFF9F2] border-2 border-[#FFE0D1] py-2 px-3 rounded-xl flex items-center justify-between text-xs font-black text-[#2D3436] transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-gray-500 font-bold">招待コード:</span>
              <span className="text-[#FF6B6B] tracking-wider font-mono">{activeGroup.code}</span>
            </div>
            {copiedCode ? (
              <Check className="w-4 h-4 text-green-600" />
            ) : (
              <Copy className="w-4 h-4 text-gray-400 group-hover:text-[#FF6B6B]" />
            )}
          </button>

          <button
            type="button"
            onClick={handleShareGroup}
            className="min-h-[44px] bg-[#4ECDC4] hover:bg-[#3CBFB6] text-white py-2 px-4 rounded-xl text-xs font-black flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer shrink-0"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>友達を招待</span>
          </button>
        </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1 bg-[#F0EAE1] p-1 rounded-2xl text-xs font-black">
        <button
          type="button"
          onClick={() => setActiveTab('feed')}
          className={`min-h-[40px] py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap ${
            activeTab === 'feed'
              ? 'bg-white text-[#FF6B6B] shadow-xs'
              : 'text-gray-600 hover:text-[#2D3436]'
          }`}
        >
          <Camera className="w-3.5 h-3.5" />
          <span className="tabular-nums">思い出 ({groupMemories.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('members')}
          className={`min-h-[40px] py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap ${
            activeTab === 'members'
              ? 'bg-white text-[#FF6B6B] shadow-xs'
              : 'text-gray-600 hover:text-[#2D3436]'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span className="tabular-nums">メンバー ({activeGroup.members.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('missions')}
          className={`min-h-[40px] py-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap ${
            activeTab === 'missions'
              ? 'bg-white text-[#FF6B6B] shadow-xs'
              : 'text-gray-600 hover:text-[#2D3436]'
          }`}
        >
          <Trophy className="w-3.5 h-3.5" />
          <span>ミッション</span>
        </button>
      </div>

      {/* TAB 1: FEED */}
      {activeTab === 'feed' && (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => onOpenPostModal('both')}
            className="w-full min-h-[48px] py-3 px-4 rounded-2xl bg-white border-2 border-dashed border-[#FF6B6B] text-[#FF6B6B] font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all hover:bg-[#FFF5EC] cursor-pointer"
          >
            <Camera className="w-4 h-4" />
            <span>グループに新しい思い出・写真を投稿する</span>
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {groupMemories.map((item) => {
              const comments = item.comments || [];
              const isExpanded = expandedComments[item.id] || false;
              const displayComments = isExpanded ? comments : comments.slice(-2);
              const isMine = item.authorId === profile.id;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl border-2 border-[#FFE0D1] overflow-hidden shadow-xs flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    {/* Card Header */}
                    <div className="p-3.5 pb-0 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-[#FFE0D1] flex items-center justify-center text-lg shrink-0">
                          {item.authorAvatar || '👤'}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-xs">
                            <span className="font-black text-[#2D3436] truncate">
                              {item.author}
                            </span>
                            {item.scope === 'group' && (
                              <span
                                className="inline-flex items-center gap-0.5 text-[10px] font-black text-[#0d9488] shrink-0"
                                title="グループ限定公開"
                              >
                                <Lock className="w-3 h-3" />
                                限定
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1 text-[11px] font-bold text-gray-500">
                            {item.station && (
                              <>
                                <MapPin className="w-3 h-3 text-[#4ECDC4]" />
                                <span>{item.station}</span>
                                <span aria-hidden="true">·</span>
                              </>
                            )}
                            <span>{item.createdAt}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-xs font-black text-[#FF6B6B] tabular-nums">
                          +{item.pts}pt
                        </span>
                        {isMine && (
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDeleteId(confirmDeleteId === item.id ? null : item.id)
                            }
                            className="min-w-[32px] min-h-[32px] rounded-full text-gray-400 hover:text-red-600 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                            title="投稿を削除"
                            aria-label="投稿を削除"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {!isMine && (
                          <ReportPostButton
                            onReport={(reason) => onReportMemory(item.id, reason)}
                          />
                        )}
                      </div>
                    </div>

                    {/* Inline Delete Confirmation */}
                    {confirmDeleteId === item.id && (
                      <div className="mx-3.5 p-2.5 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-red-700">この投稿を削除しますか？</span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2.5 py-1 rounded-lg bg-white border border-gray-200 font-bold text-gray-600 cursor-pointer"
                          >
                            やめる
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteMemory(item.id);
                              setConfirmDeleteId(null);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-red-600 text-white font-black cursor-pointer"
                          >
                            削除する
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Image with Zero-Broken-Image fallback */}
                    <div className="relative aspect-4/3 bg-gray-100 overflow-hidden">
                      {!brokenImages[item.id] ? (
                        <img
                          src={item.imageSrc}
                          alt={item.questTitle}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#FFF5EC] to-[#F0FDFD] flex flex-col items-center justify-center gap-1.5 p-4 text-center">
                          <Camera className="w-8 h-8 text-[#FF6B6B]" />
                          <span className="text-xs font-black text-[#2D3436]">
                            {item.questTitle}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 pt-6">
                        <p className="text-white text-xs font-black">{item.questTitle}</p>
                      </div>
                    </div>

                    {/* Attribution & Caption */}
                    {(item.caption || item.imageCredit) && (
                      <div className="px-4 space-y-1">
                        {item.caption && (
                          <p className="text-xs font-bold text-gray-700 leading-relaxed">
                            {item.caption}
                          </p>
                        )}
                        {item.imageCredit && (
                          <a
                            href={item.imageSourceUrl || 'https://commons.wikimedia.org'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] font-bold text-gray-400 hover:text-[#0d9488]"
                          >
                            <span>{item.imageCredit}</span>
                            <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                          </a>
                        )}
                      </div>
                    )}

                    {/* Reactions Bar */}
                    <div className="px-4 flex items-center gap-1.5 flex-wrap pb-1">
                      {REACTION_EMOJIS.map((emoji) => {
                        const count = item.reactions?.[emoji] || 0;
                        const hasReacted =
                          item.myReactions?.includes(emoji) ||
                          item.reactionUsers?.[emoji]?.includes(profile.id);

                        return (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => onToggleReaction(item.id, emoji)}
                            className={`min-h-[34px] text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-black transition-all cursor-pointer tabular-nums ${
                              hasReacted
                                ? 'bg-[#FFE0D1] text-[#FF6B6B] border border-[#FF6B6B]'
                                : 'bg-[#FFF9F2] text-gray-600 border border-[#FFE0D1] hover:bg-gray-100'
                            }`}
                          >
                            <span>{emoji}</span>
                            {count > 0 && <span>{count}</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Comments Section */}
                  <div className="bg-[#FFFDF9] border-t border-[#FFE0D1] p-3.5 space-y-2.5 mt-2">
                    {comments.length > 0 && (
                      <div className="space-y-2">
                        {displayComments.map((c) => (
                          <div
                            key={c.id}
                            className="bg-white p-2.5 rounded-2xl border border-[#FFE0D1] text-xs space-y-1"
                          >
                            <div className="flex items-center justify-between text-[11px] text-gray-500 font-bold">
                              <span className="font-black text-[#2D3436] flex items-center gap-1">
                                <span>{c.authorAvatar || '👤'}</span>
                                <span>{c.author}</span>
                              </span>
                              <span>{c.createdAt}</span>
                            </div>
                            <p className="text-gray-700 font-medium leading-snug">{c.text}</p>
                          </div>
                        ))}

                        {comments.length > 2 && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedComments((prev) => ({
                                ...prev,
                                [item.id]: !isExpanded,
                              }))
                            }
                            className="text-xs font-black text-[#0d9488] hover:underline block cursor-pointer"
                          >
                            {isExpanded
                              ? 'コメントを折りたたむ'
                              : `他のコメント (${comments.length - 2}件) をすべて見る`}
                          </button>
                        )}
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={commentInputs[item.id] || ''}
                        onChange={(e) =>
                          setCommentInputs((prev) => ({
                            ...prev,
                            [item.id]: e.target.value,
                          }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleCommentSubmit(item.id);
                          }
                        }}
                        placeholder="友達の写真にコメントする..."
                        maxLength={200}
                        className="flex-1 min-h-[40px] text-xs font-bold px-3 py-2 rounded-xl border border-[#FFE0D1] bg-white focus:border-[#4ECDC4] focus:outline-none transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => handleCommentSubmit(item.id)}
                        disabled={!commentInputs[item.id]?.trim()}
                        className={`min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                          commentInputs[item.id]?.trim()
                            ? 'bg-[#FF6B6B] text-white shadow-xs'
                            : 'bg-gray-100 text-gray-300'
                        }`}
                        title="送信"
                        aria-label="コメントを送信"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {groupMemories.length === 0 && (
            <div className="text-center py-10 bg-white rounded-3xl border-2 border-[#FFE0D1] p-6 space-y-3">
              <p className="text-2xl">📸</p>
              <div className="space-y-1">
                <p className="text-sm font-black text-[#2D3436]">
                  このグループの投稿はまだありません
                </p>
                <p className="text-xs font-bold text-gray-500">
                  電車の待ち時間に見つけた美味しいものや風景を一番にシェアしよう！
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenPostModal('both')}
                className="min-h-[44px] px-5 py-2.5 rounded-full text-white font-black text-xs btn-vibrant-coral shadow-sm cursor-pointer inline-flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>最初の思い出を投稿する</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: MEMBERS */}
      {activeTab === 'members' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-[#2D3436]">
              グループ貢献ポイントランキング
            </h3>
            <span className="text-xs font-bold text-gray-500 tabular-nums">
              {activeGroup.members.length} 名参加中
            </span>
          </div>

          <div className="bg-white rounded-3xl border-2 border-[#FFE0D1] divide-y divide-[#FFE0D1] overflow-hidden shadow-xs">
            {activeGroup.members
              .slice()
              .sort((a, b) => b.points - a.points)
              .map((member, index) => {
                const isSelf = member.id === profile.id || member.isMe;
                return (
                  <div
                    key={member.id}
                    className={`p-3.5 flex items-center justify-between ${
                      isSelf ? 'bg-[#FFF9F2]' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-6 text-center text-xs font-black tabular-nums shrink-0 text-gray-500">
                        {index === 0 ? '👑' : `${index + 1}`}
                      </span>

                      <div className="w-9 h-9 rounded-full bg-[#FFE0D1] flex items-center justify-center text-lg shrink-0">
                        {member.avatar}
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-black text-[#2D3436] truncate">
                            {member.name}
                          </span>
                          {isSelf && (
                            <span className="text-[10px] font-black text-[#FF6B6B] shrink-0">
                              (あなた)
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] font-bold text-gray-500">
                          {member.role === 'leader' ? 'グループリーダー' : 'メンバー'}
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0 tabular-nums">
                      <span className="text-sm font-black text-[#FF6B6B]">
                        {member.points}
                      </span>
                      <span className="text-[11px] font-bold text-gray-500 ml-0.5">pt</span>
                    </div>
                  </div>
                );
              })}
          </div>

          <div className="bg-white rounded-2xl p-4 border-2 border-[#FFE0D1] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-center sm:text-left">
              <p className="text-xs font-black text-[#2D3436]">友達を招待してポイントを集めよう</p>
              <p className="text-[11px] font-bold text-gray-500">
                招待コード「{activeGroup.code}」を教えるだけで合流できます
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleShareGroup}
                className="min-h-[40px] px-4 py-2 rounded-full text-white font-black text-xs btn-vibrant-mint cursor-pointer inline-flex items-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>招待する</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmLeaveOpen(true)}
                className="min-h-[40px] px-3.5 py-2 rounded-full bg-white border border-red-200 hover:bg-red-50 text-red-600 font-black text-xs cursor-pointer inline-flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>抜ける</span>
              </button>
            </div>
          </div>

          {confirmLeaveOpen && (
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 space-y-2.5">
              <p className="text-xs font-black text-red-800">
                グループ「{activeGroup.name}」から抜けますか？
              </p>
              <p className="text-[11px] font-bold text-red-700">
                招待コードがあれば後からまた参加し直すこともできます。
              </p>
              <div className="flex items-center gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setConfirmLeaveOpen(false)}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white border border-gray-300 text-xs font-bold text-gray-700 cursor-pointer"
                >
                  キャンセル
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onLeaveGroup(activeGroup.id);
                    setConfirmLeaveOpen(false);
                  }}
                  className="min-h-[38px] px-4 py-1.5 rounded-xl bg-red-600 text-white text-xs font-black cursor-pointer"
                >
                  グループを抜ける
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: MISSIONS */}
      {activeTab === 'missions' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-[#2D3436]">
              グループ協力ミッション
            </h3>
            <span className="text-xs font-bold text-[#FF6B6B]">
              達成時にボーナス自動加算
            </span>
          </div>

          <div className="space-y-2.5">
            {activeGroup.missions?.map((m) => {
              const progress = Math.min(100, Math.round((m.current / m.target) * 100));

              return (
                <div
                  key={m.id}
                  className={`p-4 rounded-3xl border-2 transition-all shadow-xs space-y-2.5 ${
                    m.completed
                      ? 'bg-[#F0FDFD] border-[#4ECDC4]'
                      : 'bg-white border-[#FFE0D1]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="text-[11px] font-black flex items-center gap-1.5">
                        {m.completed ? (
                          <span className="text-[#0d9488] flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            達成済み（ボーナス獲得）
                          </span>
                        ) : (
                          <span className="text-[#FF6B6B]">進行中</span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm font-black text-[#2D3436]">
                        {m.title}
                      </p>
                    </div>

                    <span className="text-xs font-black text-[#FF6B6B] shrink-0 tabular-nums">
                      +{m.rewardPts}pt
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-black text-gray-500 tabular-nums">
                      <span>進捗状況</span>
                      <span>
                        {m.current} / {m.target} {m.unit}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          m.completed ? 'bg-[#4ECDC4]' : 'bg-[#FF6B6B]'
                        }`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Edit Group Modal (for Leader) */}
      {isEditOpen && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-[#FFF9F2] rounded-3xl max-w-sm w-full max-h-[90vh] overflow-y-auto shadow-2xl border-2 border-[#FFE0D1]">
            <div className="bg-[#FF6B6B] text-white p-4 flex items-center justify-between sticky top-0 z-10">
              <h3 className="text-base font-black">グループ情報を編集</h3>
              <button
                type="button"
                onClick={() => setIsEditOpen(false)}
                className="min-w-[36px] min-h-[36px] rounded-full bg-black/20 hover:bg-black/35 flex items-center justify-center text-white cursor-pointer"
                aria-label="閉じる"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-black text-[#2D3436] mb-1.5">
                  グループのカバー写真（Wikimedia Commons）
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {COMMONS_IMAGE_CATALOG.slice(0, 9).map((asset, idx) => (
                    <button
                      key={asset.id}
                      type="button"
                      onClick={() => setEditCoverIdx(idx)}
                      className={`relative aspect-4/3 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                        editCoverIdx === idx
                          ? 'border-[#FF6B6B] ring-2 ring-[#FF6B6B]/40'
                          : 'border-[#FFE0D1] opacity-85 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={asset.imageSrc}
                        alt={asset.label}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-black/65 text-white text-[9px] font-black px-1 py-0.5 truncate">
                        {asset.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-[#2D3436] mb-1.5">
                  アイコン
                </label>
                <div className="grid grid-cols-6 gap-2 bg-white p-3 rounded-2xl border border-[#FFE0D1]">
                  {EMOJI_OPTIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setEditEmoji(item)}
                      className={`min-h-[40px] rounded-xl flex items-center justify-center text-xl cursor-pointer ${
                        editEmoji === item
                          ? 'bg-[#FFE0D1] border-2 border-[#FF6B6B]'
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
                  グループ名
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  maxLength={24}
                  required
                  className="w-full text-xs font-bold px-3.5 py-2.5 rounded-2xl border-2 border-[#FFE0D1] bg-white focus:border-[#4ECDC4] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-[#2D3436] mb-1">
                  紹介文
                </label>
                <textarea
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                  rows={2}
                  maxLength={80}
                  className="w-full text-xs font-bold px-3.5 py-2 rounded-2xl border-2 border-[#FFE0D1] bg-white focus:border-[#4ECDC4] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[44px] py-3 rounded-full text-white font-black text-sm btn-vibrant-coral cursor-pointer"
              >
                変更を保存する
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
