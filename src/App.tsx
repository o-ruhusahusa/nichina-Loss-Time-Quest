/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Header, GeoStatus } from './components/Header';
import { HomeScreen } from './components/HomeScreen';
import { QuestDetailScreen } from './components/QuestDetailScreen';
import { GalleryScreen } from './components/GalleryScreen';
import { CouponScreen } from './components/CouponScreen';
import { GroupScreen } from './components/GroupScreen';
import { CreateGroupModal } from './components/CreateGroupModal';
import { JoinGroupModal } from './components/JoinGroupModal';
import { GroupPostModal } from './components/GroupPostModal';
import { ProfileModal } from './components/ProfileModal';
import { StampBookModal } from './components/StampBookModal';
import { NavigationBar } from './components/NavigationBar';
import {
  Quest,
  MemoryPost,
  Coupon,
  RedeemedCoupon,
  ScreenType,
  Group,
  UserProfile,
  StampMilestone,
  SoloMission,
} from './types';
import { INITIAL_COUPONS } from './data/coupons';
import { INITIAL_MEMORIES } from './data/initialMemories';
import { INITIAL_GROUPS } from './data/initialGroups';
import { findNearestStation, formatDistanceKm } from './utils/stationGeo';
import { checkTexts } from './utils/moderation';
import { CheckCircle2, BellRing, X } from 'lucide-react';

function loadOrCreateProfile(): UserProfile {
  try {
    const saved = localStorage.getItem('nichinan_user_profile');
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<UserProfile>;
      if (parsed.id && parsed.name && parsed.avatar) {
        return { id: parsed.id, name: parsed.name, avatar: parsed.avatar };
      }
    }
  } catch {
    // ignore
  }
  const newProfile: UserProfile = {
    id: `user-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    name: '日南振徳探検隊',
    avatar: '🐱',
  };
  try {
    localStorage.setItem('nichinan_user_profile', JSON.stringify(newProfile));
  } catch {
    // ignore
  }
  return newProfile;
}

function getSecondsUntilTime(timeStr: string): number | null {
  if (!timeStr || !/^\d{2}:\d{2}$/.test(timeStr)) return null;
  const [h, m] = timeStr.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  const now = new Date();
  const target = new Date(now);
  target.setHours(h, m, 0, 0);
  const diffSec = Math.floor((target.getTime() - now.getTime()) / 1000);
  if (diffSec < -600) {
    target.setDate(target.getDate() + 1);
    return Math.floor((target.getTime() - now.getTime()) / 1000);
  }
  return Math.max(0, diffSec);
}

function computeGroupLevel(totalPoints: number): { level: number; levelTitle: string } {
  if (totalPoints >= 1500) return { level: 4, levelTitle: '日南線マスターズ' };
  if (totalPoints >= 1000) return { level: 3, levelTitle: '日南レジェンド同盟' };
  if (totalPoints >= 500) return { level: 2, levelTitle: '油津マスター探検隊' };
  return { level: 1, levelTitle: '放課後ビギナー' };
}

export default function App() {
  const [profile, setProfile] = useState<UserProfile>(loadOrCreateProfile);

  // Points state with localStorage persistence
  const [points, setPoints] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('nichinan_quest_points');
      return saved !== null ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });

  // Selected Station & Geolocation Auto-Switch
  const [selectedStation, setSelectedStation] = useState<string>(() => {
    try {
      return localStorage.getItem('nichinan_selected_station') || '油津駅';
    } catch {
      return '油津駅';
    }
  });
  const [autoLocateEnabled, setAutoLocateEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('nichinan_auto_locate');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [geoStatus, setGeoStatus] = useState<GeoStatus>('idle');
  const [nearestDistanceKm, setNearestDistanceKm] = useState<number | null>(null);
  const selectedStationRef = useRef<string>(selectedStation);
  useEffect(() => {
    selectedStationRef.current = selectedStation;
  }, [selectedStation]);

  // Train Departure Time ("HH:MM")
  const [departureTime, setDepartureTime] = useState<string>(() => {
    try {
      return localStorage.getItem('nichinan_departure_time') || '';
    } catch {
      return '';
    }
  });

  // Active Quest
  const [activeQuest, setActiveQuest] = useState<Quest | null>(() => {
    try {
      const saved = localStorage.getItem('nichinan_active_quest');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Current Screen
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');

  // Groups state
  const [groups, setGroups] = useState<Group[]>(() => {
    try {
      const saved = localStorage.getItem('nichinan_groups');
      if (!saved) return INITIAL_GROUPS;
      const parsed: Group[] = JSON.parse(saved);
      const defaultGroupMap = new Map(INITIAL_GROUPS.map((g) => [g.id, g]));
      return parsed.map((g) => {
        const def = defaultGroupMap.get(g.id);
        const renamed =
          g.id === 'group-nichi-01' && g.name === '日南高校 放課後探検隊'
            ? '日南振徳高校 放課後探検隊'
            : g.name;
        return {
          ...g,
          name: renamed,
          coverImage: g.coverImage || def?.coverImage,
          coverCredit: g.coverCredit || def?.coverCredit,
          coverSourceUrl: g.coverSourceUrl || def?.coverSourceUrl,
        };
      });
    } catch {
      return INITIAL_GROUPS;
    }
  });

  // Active Group ID
  const [activeGroupId, setActiveGroupId] = useState<string>(() => {
    try {
      return localStorage.getItem('nichinan_active_group_id') || INITIAL_GROUPS[0].id;
    } catch {
      return INITIAL_GROUPS[0].id;
    }
  });

  // Memories list
  const [memories, setMemories] = useState<MemoryPost[]>(() => {
    try {
      const saved = localStorage.getItem('nichinan_memories');
      if (saved) {
        const parsed = JSON.parse(saved) as MemoryPost[];
        const defaultMap = new Map(INITIAL_MEMORIES.map((m) => [m.id, m]));
        return parsed.map((m) => {
          const def = defaultMap.get(m.id);
          if (def && (m.imageSrc.startsWith('/assets/samples/') || !m.imageCredit)) {
            return {
              ...m,
              imageSrc: def.imageSrc,
              imageCredit: def.imageCredit,
              imageSourceUrl: def.imageSourceUrl,
              caption: def.caption,
            };
          }
          return m;
        });
      }
      return INITIAL_MEMORIES;
    } catch {
      return INITIAL_MEMORIES;
    }
  });

  // Coupons & Redeemed history
  const [coupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [redeemedHistory, setRedeemedHistory] = useState<RedeemedCoupon[]>(() => {
    try {
      const saved = localStorage.getItem('nichinan_redeemed_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Claimed station stamp milestones
  const [claimedMilestones, setClaimedMilestones] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nichinan_claimed_stamp_milestones');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Claimed solo missions
  const [claimedSoloMissions, setClaimedSoloMissions] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nichinan_claimed_solo_missions');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // 自分が通報した投稿（この端末では表示しない）
  const [reportedPostIds, setReportedPostIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nichinan_reported_posts');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('nichinan_reported_posts', JSON.stringify(reportedPostIds));
    } catch {
      // ignore
    }
  }, [reportedPostIds]);

  // Play Mode ('solo' vs 'group')
  const [playMode, setPlayMode] = useState<'solo' | 'group'>(() => {
    try {
      const saved = localStorage.getItem('nichinan_play_mode');
      if (saved === 'solo' || saved === 'group') return saved;
    } catch {
      // ignore
    }
    return 'solo';
  });

  // Real-time SSE connection status
  const [isLiveConnected, setIsLiveConnected] = useState(false);

  // Modals
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);
  const [isJoinGroupOpen, setIsJoinGroupOpen] = useState(false);
  const [isGroupPostOpen, setIsGroupPostOpen] = useState(false);
  const [postModalDefaultScope, setPostModalDefaultScope] = useState<
    'public' | 'private' | 'both' | 'group'
  >('public');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isStampBookOpen, setIsStampBookOpen] = useState(false);

  // Notification Toast
  const [notification, setNotification] = useState<{
    message: string;
    type: 'success' | 'info' | 'alert';
  } | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const alertedDepartureRef = useRef<string>('');

  const showToast = useCallback(
    (message: string, type: 'success' | 'info' | 'alert' = 'success') => {
      setNotification({ message, type });
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setNotification(null);
      }, 5000);
    },
    []
  );

  // Derived: groups user belongs to & activeGroup
  const myGroups = useMemo(
    () =>
      groups.filter((g) =>
        g.members.some((m) => m.id === profile.id || m.isMe)
      ),
    [groups, profile.id]
  );

  const activeGroup = useMemo(() => {
    if (myGroups.length === 0) return null;
    return myGroups.find((g) => g.id === activeGroupId) || myGroups[0];
  }, [myGroups, activeGroupId]);

  // Derived: enrich memories with user-specific like & reaction flags, filtering out other users' private posts
  const hydratedMemories = useMemo(
    () =>
      memories
        .filter((m) => !(m.scope === 'private' && m.authorId !== profile.id))
        .filter((m) => !reportedPostIds.includes(m.id))
        .map((m) => {
          const myReactions = Object.entries(m.reactionUsers || {})
            .filter(([, userIds]) => Array.isArray(userIds) && userIds.includes(profile.id))
            .map(([emoji]) => emoji);

          return {
            ...m,
            isLikedByMe: m.likedBy ? m.likedBy.includes(profile.id) : m.isLikedByMe,
            myReactions:
              m.reactionUsers !== undefined ? myReactions : m.myReactions,
          };
        }),
    [memories, profile.id, reportedPostIds]
  );

  // Derived: count of user's own memories
  const soloPostCount = useMemo(
    () => hydratedMemories.filter((m) => m.authorId === profile.id).length,
    [hydratedMemories, profile.id]
  );

  // Derived: Station stamp counts from user's completed quests & memories
  const stationCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const m of memories) {
      if (m.authorId === profile.id && m.station) {
        counts[m.station] = (counts[m.station] || 0) + 1;
      }
    }
    return counts;
  }, [memories, profile.id]);

  // Persist claimed solo missions & play mode
  useEffect(() => {
    try {
      localStorage.setItem(
        'nichinan_claimed_solo_missions',
        JSON.stringify(claimedSoloMissions)
      );
    } catch {
      // ignore
    }
  }, [claimedSoloMissions]);

  useEffect(() => {
    try {
      localStorage.setItem('nichinan_play_mode', playMode);
    } catch {
      // ignore
    }
  }, [playMode]);

  // Persist claimed stamp milestones
  useEffect(() => {
    try {
      localStorage.setItem(
        'nichinan_claimed_stamp_milestones',
        JSON.stringify(claimedMilestones)
      );
    } catch {
      // ignore
    }
  }, [claimedMilestones]);

  // Persist user preferences & cache to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('nichinan_user_profile', JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem('nichinan_quest_points', points.toString());
    } catch {
      // ignore
    }
  }, [points]);

  useEffect(() => {
    try {
      localStorage.setItem('nichinan_groups', JSON.stringify(groups));
    } catch {
      // ignore
    }
  }, [groups]);

  useEffect(() => {
    try {
      localStorage.setItem('nichinan_active_group_id', activeGroupId);
    } catch {
      // ignore
    }
  }, [activeGroupId]);

  useEffect(() => {
    try {
      if (activeQuest) {
        localStorage.setItem('nichinan_active_quest', JSON.stringify(activeQuest));
      } else {
        localStorage.removeItem('nichinan_active_quest');
      }
    } catch {
      // ignore
    }
  }, [activeQuest]);

  useEffect(() => {
    try {
      localStorage.setItem('nichinan_memories', JSON.stringify(memories));
    } catch {
      // ignore
    }
  }, [memories]);

  useEffect(() => {
    try {
      localStorage.setItem('nichinan_selected_station', selectedStation);
    } catch {
      // ignore
    }
  }, [selectedStation]);

  useEffect(() => {
    try {
      if (departureTime) {
        localStorage.setItem('nichinan_departure_time', departureTime);
      } else {
        localStorage.removeItem('nichinan_departure_time');
      }
    } catch {
      // ignore
    }
  }, [departureTime]);

  useEffect(() => {
    try {
      localStorage.setItem('nichinan_redeemed_history', JSON.stringify(redeemedHistory));
    } catch {
      // ignore
    }
  }, [redeemedHistory]);

  // Initial server state fetch + SSE subscription (users start freely in solo mode without forced group auto-join)
  useEffect(() => {
    let cancelled = false;

    const initServerSync = async () => {
      try {
        const res = await fetch('/api/state');
        if (res.ok) {
          const data = (await res.json()) as { groups: Group[]; memories: MemoryPost[] };
          if (!cancelled && Array.isArray(data.groups) && Array.isArray(data.memories)) {
            setGroups(data.groups);
            setMemories(data.memories);
          }
        }
      } catch {
        // Offline / fallback to local state
      }
    };

    initServerSync();

    let eventSource: EventSource | null = null;
    try {
      eventSource = new EventSource('/api/events');
      eventSource.onopen = () => {
        if (!cancelled) setIsLiveConnected(true);
      };
      eventSource.onmessage = (event) => {
        if (cancelled) return;
        try {
          const payload = JSON.parse(event.data) as {
            type?: string;
            groups?: Group[];
            memories?: MemoryPost[];
          };
          if (payload.type === 'sync') {
            if (Array.isArray(payload.groups)) setGroups(payload.groups);
            if (Array.isArray(payload.memories)) setMemories(payload.memories);
          }
        } catch {
          // ignore malformed SSE chunk
        }
      };
      eventSource.onerror = () => {
        if (!cancelled) setIsLiveConnected(false);
      };
    } catch {
      setIsLiveConnected(false);
    }

    return () => {
      cancelled = true;
      eventSource?.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist autoLocateEnabled preference
  useEffect(() => {
    try {
      localStorage.setItem('nichinan_auto_locate', String(autoLocateEnabled));
    } catch {
      // ignore
    }
  }, [autoLocateEnabled]);

  // Automatically watch geolocation and switch to nearest JR Nichinan Line station
  useEffect(() => {
    if (!autoLocateEnabled) return;
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setGeoStatus('unavailable');
      return;
    }

    setGeoStatus('locating');
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { station, distanceKm } = findNearestStation(
          pos.coords.latitude,
          pos.coords.longitude
        );
        setGeoStatus('active');
        setNearestDistanceKm(distanceKm);

        if (station.name !== selectedStationRef.current) {
          selectedStationRef.current = station.name;
          setSelectedStation(station.name);
          showToast(
            `現在地から最寄りの「${station.name}（${formatDistanceKm(distanceKm)}）」に自動切替しました`
          );
        }
      },
      (err) => {
        if (err.code === 1) {
          setGeoStatus('denied');
        } else {
          setGeoStatus('error');
        }
      },
      {
        enableHighAccuracy: false,
        maximumAge: 30000,
        timeout: 15000,
      }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, [autoLocateEnabled, showToast]);

  const handleManualSelectStation = useCallback(
    (stationName: string) => {
      setSelectedStation(stationName);
      if (autoLocateEnabled) {
        setAutoLocateEnabled(false);
        showToast(
          `「${stationName}」に手動切替しました（GPSボタンで自動に戻せます）`,
          'info'
        );
      }
    },
    [autoLocateEnabled, showToast]
  );

  const handleToggleOrRefreshGeo = useCallback(() => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setGeoStatus('unavailable');
      showToast('このブラウザは位置情報に対応していません', 'alert');
      return;
    }

    setAutoLocateEnabled(true);
    setGeoStatus('locating');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { station, distanceKm } = findNearestStation(
          pos.coords.latitude,
          pos.coords.longitude
        );
        setGeoStatus('active');
        setNearestDistanceKm(distanceKm);
        selectedStationRef.current = station.name;
        setSelectedStation(station.name);
        showToast(
          `現在地から最寄りの「${station.name}（${formatDistanceKm(distanceKm)}）」に合わせました`
        );
      },
      (err) => {
        if (err.code === 1) {
          setGeoStatus('denied');
          showToast(
            '位置情報の許可がオフです。ブラウザ設定で許可すると最寄り駅へ自動切替できます',
            'alert'
          );
        } else {
          setGeoStatus('error');
          showToast('現在地を取得できませんでした。もう一度お試しください', 'info');
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 10000,
        timeout: 12000,
      }
    );
  }, [showToast]);

  // Global 5-minute departure alert watcher across all screens
  useEffect(() => {
    if (!departureTime) return;

    const checkAlert = () => {
      const sec = getSecondsUntilTime(departureTime);
      if (sec !== null && sec > 0 && sec <= 300) {
        if (alertedDepartureRef.current !== departureTime) {
          alertedDepartureRef.current = departureTime;
          showToast(
            `${departureTime}発の電車まであと5分以内です！ホームへ戻りましょう 🚃`,
            'alert'
          );
        }
      }
    };

    checkAlert();
    const interval = window.setInterval(checkAlert, 15000);
    return () => window.clearInterval(interval);
  }, [departureTime, showToast]);

  // Profile Update Handler
  // 不適切な言葉や個人情報が入っていたら、送信する前に止めて理由を表示する
  const rejectIfUnsafe = (...texts: (string | undefined)[]): boolean => {
    const result = checkTexts(...texts);
    if (!result.ok) {
      showToast(result.reason || '入力内容を見直してください', 'alert');
      return true;
    }
    return false;
  };

  // サーバーが送信を断った（4xx）ときのエラーメッセージを取り出す
  const readServerError = async (res: Response): Promise<string> => {
    try {
      const data = (await res.json()) as { error?: string };
      return data.error || '送信できませんでした';
    } catch {
      return '送信できませんでした';
    }
  };

  const handleSaveProfile = async (updated: UserProfile) => {
    if (rejectIfUnsafe(updated.name)) return;
    setProfile(updated);
    setGroups((prev) =>
      prev.map((g) => ({
        ...g,
        members: g.members.map((m) =>
          m.id === updated.id || m.isMe
            ? { ...m, name: updated.name, avatar: updated.avatar }
            : m
        ),
      }))
    );

    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (res.ok) {
        const data = (await res.json()) as { groups: Group[] };
        if (Array.isArray(data.groups)) setGroups(data.groups);
      }
    } catch {
      // ignore offline
    }
    showToast(`プロフィールを「${updated.avatar} ${updated.name}」に更新しました`);
  };

  // Group Handlers
  const handleCreateGroup = async (
    data: Omit<Group, 'id' | 'createdAt' | 'members' | 'totalPoints' | 'level' | 'levelTitle'>
  ) => {
    if (rejectIfUnsafe(data.name, data.description)) return;
    try {
      const res = await fetch('/api/groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, user: profile }),
      });
      if (res.ok) {
        const result = (await res.json()) as { group: Group; groups: Group[] };
        setGroups(result.groups);
        setActiveGroupId(result.group.id);
        setPlayMode('group');
        setCurrentScreen('group');
        showToast(
          `グループ「${result.group.name}」を作成しました！コード ${result.group.code} を友達に送ろう✨`
        );
        return;
      }
    } catch {
      // Fallback below
    }

    const now = Date.now();
    const newGroup: Group = {
      ...data,
      id: `group-${now}`,
      createdAt: '今日',
      totalPoints: 0,
      level: 1,
      levelTitle: '放課後ビギナー',
      members: [
        {
          id: profile.id,
          name: profile.name,
          avatar: profile.avatar,
          role: 'leader',
          points: 0,
          isMe: true,
        },
      ],
      missions: [
        {
          id: `gm-1-${now}`,
          title: '最初の放課後思い出写真を投稿しよう',
          type: 'post_count',
          current: 0,
          target: 1,
          unit: '枚',
          rewardPts: 50,
          completed: false,
        },
        {
          id: `gm-2-${now}`,
          title: '油津・飫肥駅のクエストをグループ合計3回クリア',
          type: 'station_visit',
          targetStations: ['油津駅', '飫肥駅'],
          current: 0,
          target: 3,
          unit: '回',
          rewardPts: 150,
          completed: false,
        },
        {
          id: `gm-3-${now}`,
          title: 'グループ累計500pt達成でランクアップ！',
          type: 'total_points',
          current: 0,
          target: 500,
          unit: 'pt',
          rewardPts: 100,
          completed: false,
        },
      ],
    };

    setGroups((prev) => [newGroup, ...prev]);
    setActiveGroupId(newGroup.id);
    setPlayMode('group');
    setCurrentScreen('group');
    showToast(`グループ「${newGroup.name}」を作成しました！`);
  };

  const handleJoinGroup = async (code: string): Promise<boolean> => {
    const formattedCode = code.trim().toUpperCase();
    try {
      const res = await fetch('/api/groups/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: formattedCode, user: profile }),
      });
      if (res.ok) {
        const result = (await res.json()) as { group: Group; groups: Group[] };
        setGroups(result.groups);
        setActiveGroupId(result.group.id);
        setPlayMode('group');
        setCurrentScreen('group');
        showToast(`グループ「${result.group.name}」に参加しました！`);
        return true;
      }
      if (res.status === 404) {
        return false;
      }
    } catch {
      // Fallback to local search
    }

    let targetGroup = groups.find((g) => g.code.toUpperCase() === formattedCode);
    if (!targetGroup) {
      const fromInitial = INITIAL_GROUPS.find((g) => g.code.toUpperCase() === formattedCode);
      if (fromInitial) {
        targetGroup = { ...fromInitial };
        setGroups((prev) => [...prev, targetGroup!]);
      }
    }

    if (targetGroup) {
      setGroups((prev) =>
        prev.map((g) => {
          if (g.id !== targetGroup!.id) return g;
          if (g.members.some((m) => m.id === profile.id || m.isMe)) return g;
          return {
            ...g,
            members: [
              ...g.members,
              {
                id: profile.id,
                name: profile.name,
                avatar: profile.avatar,
                role: 'member',
                points: 0,
                isMe: true,
              },
            ],
          };
        })
      );
      setActiveGroupId(targetGroup.id);
      setPlayMode('group');
      setCurrentScreen('group');
      showToast(`グループ「${targetGroup.name}」に参加しました！`);
      return true;
    }

    return false;
  };

  const handleUpdateGroup = async (
    groupId: string,
    data: {
      name: string;
      description: string;
      emoji: string;
      coverImage?: string;
      coverCredit?: string;
      coverSourceUrl?: string;
    }
  ) => {
    if (rejectIfUnsafe(data.name, data.description)) return;
    try {
      const res = await fetch(`/api/groups/${encodeURIComponent(groupId)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, userId: profile.id }),
      });
      if (res.ok) {
        const result = (await res.json()) as { groups: Group[] };
        setGroups(result.groups);
        showToast('グループ情報を更新しました');
        return;
      }
    } catch {
      // fallback
    }

    setGroups((prev) =>
      prev.map((g) => (g.id === groupId ? { ...g, ...data } : g))
    );
    showToast('グループ情報を更新しました');
  };

  const handleLeaveGroup = async (groupId: string) => {
    try {
      const res = await fetch(`/api/groups/${encodeURIComponent(groupId)}/leave`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: profile.id }),
      });
      if (res.ok) {
        const result = (await res.json()) as { groups: Group[] };
        setGroups(result.groups);
        showToast('グループから退出しました', 'info');
        return;
      }
    } catch {
      // fallback
    }

    setGroups((prev) =>
      prev.map((g) =>
        g.id === groupId
          ? {
              ...g,
              members: g.members.filter((m) => m.id !== profile.id && !m.isMe),
            }
          : g
      )
    );
    showToast('グループから退出しました', 'info');
  };

  // Shared local fallback helper for updating group missions accurately
  const applyLocalMemoryAndMissions = (
    post: MemoryPost
  ): { bonusPts: number; newlyCompletedMissions: string[] } => {
    let bonusPts = 0;
    const newlyCompletedMissions: string[] = [];

    if (post.groupId) {
      setGroups((prev) =>
        prev.map((g) => {
          if (g.id !== post.groupId) return g;

          let totalPoints = g.totalPoints + post.pts;
          let addedBonus = 0;
          const completedTitles: string[] = [];

          const updatedMissions = (g.missions || []).map((m) => ({ ...m }));

          // Pass 1: count & station missions
          for (const mission of updatedMissions) {
            if (mission.completed) continue;
            if (mission.type === 'post_count') {
              mission.current = Math.min(mission.target, mission.current + 1);
            } else if (mission.type === 'station_visit') {
              if (!mission.targetStations || mission.targetStations.includes(post.station)) {
                mission.current = Math.min(mission.target, mission.current + 1);
              }
            }
            if (mission.type !== 'total_points' && mission.current >= mission.target) {
              mission.completed = true;
              addedBonus += mission.rewardPts;
              completedTitles.push(mission.title);
            }
          }

          totalPoints += addedBonus;

          // Pass 2: total_points missions
          for (const mission of updatedMissions) {
            if (mission.type === 'total_points') {
              mission.current = Math.min(mission.target, totalPoints);
              if (!mission.completed && totalPoints >= mission.target) {
                mission.completed = true;
                addedBonus += mission.rewardPts;
                totalPoints += mission.rewardPts;
                completedTitles.push(mission.title);
              }
            }
          }

          bonusPts = addedBonus;
          newlyCompletedMissions.push(...completedTitles);

          const updatedMembers = g.members.map((m) =>
            m.id === profile.id || m.isMe
              ? { ...m, points: m.points + post.pts + addedBonus }
              : m
          );
          const levelInfo = computeGroupLevel(totalPoints);

          return {
            ...g,
            totalPoints,
            level: levelInfo.level,
            levelTitle: levelInfo.levelTitle,
            members: updatedMembers,
            missions: updatedMissions,
          };
        })
      );
    }

    return { bonusPts, newlyCompletedMissions };
  };

  const handleClaimStampMilestone = (milestone: StampMilestone) => {
    if (claimedMilestones.includes(milestone.id)) return;
    setClaimedMilestones((prev) => [...prev, milestone.id]);
    setPoints((prev) => prev + milestone.rewardPts);
    showToast(
      `バッジ「${milestone.badgeTitle}」獲得！ +${milestone.rewardPts}pt ゲットしました！`
    );
  };

  const handleClaimSoloMission = (mission: SoloMission) => {
    if (claimedSoloMissions.includes(mission.id)) return;
    setClaimedSoloMissions((prev) => [...prev, mission.id]);
    setPoints((prev) => prev + mission.rewardPts);
    showToast(
      `個人ミッション「${mission.title}」達成！ +${mission.rewardPts}pt ゲットしました！`
    );
  };

  // Quest Actions
  const handleStartQuest = (quest: Quest) => {
    setActiveQuest(quest);
    setCurrentScreen('quest-detail');
  };

  const handleCompleteQuest = async (
    newPost: Omit<MemoryPost, 'id' | 'createdAt' | 'likes' | 'isLikedByMe'>
  ) => {
    const isNewStationStamp = !stationCounts[newPost.station];
    const preCheck = checkTexts(newPost.questTitle, newPost.caption, newPost.author);
    if (!preCheck.ok) {
      showToast(preCheck.reason || '入力内容を見直してください', 'alert');
      throw new Error(preCheck.reason);
    }
    let rejected: string | null = null;
    try {
      const res = await fetch('/api/memories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPost),
      });
      if (!res.ok && res.status >= 400 && res.status < 500) {
        rejected = await readServerError(res);
      }
      if (res.ok) {
        const result = (await res.json()) as {
          post: MemoryPost;
          groups: Group[];
          memories: MemoryPost[];
          bonusPts: number;
          newlyCompletedMissions: string[];
        };
        setGroups(result.groups);
        setMemories(result.memories);
        const totalEarned = result.post.pts + (result.bonusPts || 0);
        setPoints((prev) => prev + totalEarned);
        setActiveQuest(null);

        if (result.newlyCompletedMissions?.length > 0) {
          showToast(
            `クエストクリア(+${result.post.pts}pt)＆ミッション達成ボーナス(+${result.bonusPts}pt)！`
          );
        } else if (isNewStationStamp) {
          showToast(
            `クリア(+${result.post.pts}pt)＆「${newPost.station}」スタンプを獲得しました！`
          );
        } else {
          showToast(`クエストクリア！ ${result.post.pts}pt 獲得しました！`);
        }
        setCurrentScreen(result.post.groupId ? 'group' : 'gallery');
        return;
      }
    } catch {
      // fallback
    }
    // サーバーが内容を理由に断った投稿は、端末内にも保存しない
    if (rejected) {
      showToast(rejected, 'alert');
      throw new Error(rejected);
    }

    const post: MemoryPost = {
      ...newPost,
      id: `post-${Date.now()}`,
      createdAt: 'たった今',
      likes: 1,
      likedBy: [profile.id],
      reactions: { '❤️': 1 },
      reactionUsers: { '❤️': [profile.id] },
      comments: [],
    };
    const { bonusPts } = applyLocalMemoryAndMissions(post);
    setPoints((prev) => prev + post.pts + bonusPts);
    setMemories((prev) => [post, ...prev]);
    setActiveQuest(null);
    showToast(
      bonusPts > 0
        ? `クエストクリア(+${post.pts}pt)＆ミッション達成(+${bonusPts}pt)！`
        : `クエストクリア！ ${post.pts}pt 獲得しました！`
    );
    setCurrentScreen(post.groupId ? 'group' : 'gallery');
  };

  const handleCancelQuest = () => {
    setCurrentScreen('home');
  };

  // Group Direct Post Action
  const handleAddGroupPost = async (
    newPost: Omit<MemoryPost, 'id' | 'createdAt' | 'likes' | 'isLikedByMe'>
  ) => {
    const isNewStationStamp = Boolean(newPost.station && !stationCounts[newPost.station]);
    const preCheck = checkTexts(newPost.questTitle, newPost.caption, newPost.author);
    if (!preCheck.ok) {
      showToast(preCheck.reason || '入力内容を見直してください', 'alert');
      throw new Error(preCheck.reason);
    }
    let rejected: string | null = null;
    try {
      const res = await fetch('/api/memories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPost),
      });
      if (!res.ok && res.status >= 400 && res.status < 500) {
        rejected = await readServerError(res);
      }
      if (res.ok) {
        const result = (await res.json()) as {
          post: MemoryPost;
          groups: Group[];
          memories: MemoryPost[];
          bonusPts: number;
          newlyCompletedMissions: string[];
        };
        setGroups(result.groups);
        setMemories(result.memories);
        const totalEarned = result.post.pts + (result.bonusPts || 0);
        setPoints((prev) => prev + totalEarned);

        if (result.newlyCompletedMissions?.length > 0) {
          showToast(
            `思い出投稿(+${result.post.pts}pt)＆ミッション達成ボーナス(+${result.bonusPts}pt)！`
          );
        } else if (isNewStationStamp) {
          showToast(
            `思い出投稿(+${result.post.pts}pt)＆「${newPost.station}」スタンプを獲得しました！`
          );
        } else {
          showToast(
            result.post.groupId
              ? `グループに思い出を投稿しました！ (+${result.post.pts}pt)`
              : `思い出を記録しました！ (+${result.post.pts}pt)`
          );
        }
        return;
      }
    } catch {
      // fallback
    }
    if (rejected) {
      showToast(rejected, 'alert');
      throw new Error(rejected);
    }

    const post: MemoryPost = {
      ...newPost,
      id: `post-${Date.now()}`,
      createdAt: 'たった今',
      likes: 1,
      likedBy: [profile.id],
      reactions: { '❤️': 1 },
      reactionUsers: { '❤️': [profile.id] },
      comments: [],
    };
    const { bonusPts } = applyLocalMemoryAndMissions(post);
    setPoints((prev) => prev + post.pts + bonusPts);
    setMemories((prev) => [post, ...prev]);
    showToast(
      bonusPts > 0
        ? `投稿(+${post.pts}pt)＆ミッション達成ボーナス(+${bonusPts}pt)！`
        : post.groupId
        ? `グループに思い出を投稿しました！ (+${post.pts}pt)`
        : `思い出を記録しました！ (+${post.pts}pt)`
    );
  };

  // Delete Own Memory Post
  const handleDeleteMemory = async (memoryId: string) => {
    try {
      const res = await fetch(`/api/memories/${encodeURIComponent(memoryId)}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: profile.id }),
      });
      if (res.ok) {
        const result = (await res.json()) as { memories: MemoryPost[] };
        setMemories(result.memories);
        showToast('投稿を削除しました', 'info');
        return;
      }
      if (res.status >= 400 && res.status < 500) {
        showToast(await readServerError(res), 'alert');
        return;
      }
    } catch {
      // fallback
    }

    setMemories((prev) => prev.filter((m) => m.id !== memoryId));
    showToast('投稿を削除しました', 'info');
  };

  // Report Memory Post（通報）: 通報した本人の画面からはすぐに見えなくし、
  // 一定数の通報が集まるとサーバー側で全員から非表示になる
  const handleReportMemory = async (memoryId: string, reason: string) => {
    try {
      const res = await fetch(`/api/memories/${encodeURIComponent(memoryId)}/report`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: profile.id, reason }),
      });
      if (res.ok) {
        const result = (await res.json()) as { memories: MemoryPost[] };
        setMemories(result.memories);
      } else if (res.status >= 400 && res.status < 500 && res.status !== 404) {
        showToast(await readServerError(res), 'alert');
        return;
      }
    } catch {
      // オフラインでも自分の画面からは隠す
    }
    setReportedPostIds((prev) => (prev.includes(memoryId) ? prev : [...prev, memoryId]));
    showToast('通報を受け付けました。この投稿は表示されなくなります', 'info');
  };

  // Coupon Actions
  const handleUseCoupon = (coupon: Coupon) => {
    setPoints((prev) => Math.max(0, prev - coupon.cost));
    const redeemedItem: RedeemedCoupon = {
      id: `redeem-${Date.now()}`,
      couponId: coupon.id,
      couponTitle: coupon.title,
      shop: coupon.shop,
      cost: coupon.cost,
      redeemedAt: new Date().toLocaleTimeString('ja-JP', {
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      barcode: coupon.barcode,
    };
    setRedeemedHistory((prev) => [redeemedItem, ...prev]);
    showToast(`「${coupon.title}」を使いました！店員さんに見せてね。`);
  };

  // Like Action
  const handleToggleLike = async (postId: string) => {
    setMemories((prev) =>
      prev.map((item) => {
        if (item.id !== postId) return item;
        const likedBy = item.likedBy || [];
        const hasLiked = likedBy.includes(profile.id);
        return {
          ...item,
          likedBy: hasLiked
            ? likedBy.filter((u) => u !== profile.id)
            : [...likedBy, profile.id],
          likes: hasLiked ? Math.max(0, item.likes - 1) : item.likes + 1,
        };
      })
    );

    try {
      const res = await fetch(`/api/memories/${encodeURIComponent(postId)}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: profile.id }),
      });
      if (res.ok) {
        const result = (await res.json()) as { memories: MemoryPost[] };
        setMemories(result.memories);
      }
    } catch {
      // optimistic state retained
    }
  };

  // Reaction Action
  const handleToggleReaction = async (memoryId: string, emoji: string) => {
    setMemories((prev) =>
      prev.map((item) => {
        if (item.id !== memoryId) return item;
        const reactions = { ...(item.reactions || {}) };
        const reactionUsers = { ...(item.reactionUsers || {}) };
        const users = reactionUsers[emoji] || [];
        const hasReacted = users.includes(profile.id);

        if (hasReacted) {
          reactionUsers[emoji] = users.filter((u) => u !== profile.id);
          reactions[emoji] = Math.max(0, (reactions[emoji] || 1) - 1);
        } else {
          reactionUsers[emoji] = [...users, profile.id];
          reactions[emoji] = (reactions[emoji] || 0) + 1;
        }
        return { ...item, reactions, reactionUsers };
      })
    );

    try {
      const res = await fetch(`/api/memories/${encodeURIComponent(memoryId)}/react`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emoji, userId: profile.id }),
      });
      if (res.ok) {
        const result = (await res.json()) as { memories: MemoryPost[] };
        setMemories(result.memories);
      }
    } catch {
      // optimistic state retained
    }
  };

  // Comment Action
  const handleAddComment = async (memoryId: string, text: string) => {
    if (rejectIfUnsafe(text)) return;
    try {
      const res = await fetch(`/api/memories/${encodeURIComponent(memoryId)}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, user: profile }),
      });
      if (res.ok) {
        const result = (await res.json()) as { memories: MemoryPost[] };
        setMemories(result.memories);
        return;
      }
      if (res.status >= 400 && res.status < 500) {
        showToast(await readServerError(res), 'alert');
        return;
      }
    } catch {
      // fallback
    }

    const newComment = {
      id: `c-${Date.now()}`,
      authorId: profile.id,
      author: profile.name,
      authorAvatar: profile.avatar,
      text,
      createdAt: 'たった今',
    };
    setMemories((prev) =>
      prev.map((item) =>
        item.id === memoryId
          ? { ...item, comments: [...(item.comments || []), newComment] }
          : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#F0EAE1] flex justify-center text-[#2D3436]">
      <div className="app-container w-full max-w-[480px] md:max-w-3xl lg:max-w-5xl min-h-screen bg-[#FFF9F2] flex flex-col shadow-2xl relative md:border-x-2 border-[#FFE0D1]">
        {/* Header */}
        <Header
          points={points}
          selectedStation={selectedStation}
          onSelectStation={handleManualSelectStation}
          profile={profile}
          onOpenProfile={() => setIsProfileOpen(true)}
          autoLocateEnabled={autoLocateEnabled}
          geoStatus={geoStatus}
          nearestDistanceKm={nearestDistanceKm}
          onToggleOrRefreshGeo={handleToggleOrRefreshGeo}
        />

        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-6 pb-8 overflow-y-auto">
          {currentScreen === 'home' && (
            <HomeScreen
              onStartQuest={handleStartQuest}
              activeQuest={activeQuest}
              onResumeActiveQuest={() => setCurrentScreen('quest-detail')}
              selectedStation={selectedStation}
              activeGroup={activeGroup}
              profile={profile}
              points={points}
              soloPostCount={soloPostCount}
              onNavigateToGroup={() => setCurrentScreen('group')}
              departureTime={departureTime}
              onSetDepartureTime={setDepartureTime}
              stationCounts={stationCounts}
              claimedMilestones={claimedMilestones}
              onOpenStampBook={() => setIsStampBookOpen(true)}
            />
          )}

          {currentScreen === 'group' && (
            <GroupScreen
              groups={groups}
              activeGroup={activeGroup}
              profile={profile}
              points={points}
              stationCounts={stationCounts}
              claimedSoloMissions={claimedSoloMissions}
              onClaimSoloMission={handleClaimSoloMission}
              onOpenProfile={() => setIsProfileOpen(true)}
              playMode={playMode}
              onChangePlayMode={setPlayMode}
              isLiveConnected={isLiveConnected}
              onSelectGroup={setActiveGroupId}
              onOpenCreateModal={() => setIsCreateGroupOpen(true)}
              onOpenJoinModal={() => setIsJoinGroupOpen(true)}
              onOpenPostModal={(defaultScope) => {
                setPostModalDefaultScope(
                  defaultScope || (playMode === 'group' && activeGroup ? 'both' : 'public')
                );
                setIsGroupPostOpen(true);
              }}
              onUpdateGroup={handleUpdateGroup}
              onLeaveGroup={handleLeaveGroup}
              onDeleteMemory={handleDeleteMemory}
              onReportMemory={handleReportMemory}
              memories={hydratedMemories}
              onToggleReaction={handleToggleReaction}
              onAddComment={handleAddComment}
              showToast={showToast}
            />
          )}

          {currentScreen === 'quest-detail' && (
            <QuestDetailScreen
              quest={activeQuest}
              selectedStation={selectedStation}
              onCompleteQuest={handleCompleteQuest}
              onCancelQuest={handleCancelQuest}
              activeGroup={activeGroup}
              profile={profile}
              onOpenProfile={() => setIsProfileOpen(true)}
            />
          )}

          {currentScreen === 'gallery' && (
            <GalleryScreen
              memories={hydratedMemories}
              onToggleLike={handleToggleLike}
              onToggleReaction={handleToggleReaction}
              onAddComment={handleAddComment}
              onDeleteMemory={handleDeleteMemory}
              onReportMemory={handleReportMemory}
              onOpenPostModal={(defaultScope) => {
                setPostModalDefaultScope(defaultScope || 'public');
                setIsGroupPostOpen(true);
              }}
              activeGroup={activeGroup}
              profile={profile}
              onNavigateToGroup={() => setCurrentScreen('group')}
            />
          )}

          {currentScreen === 'coupon' && (
            <CouponScreen
              points={points}
              coupons={coupons}
              redeemedHistory={redeemedHistory}
              onUseCoupon={handleUseCoupon}
              selectedStation={selectedStation}
            />
          )}
        </main>

        {/* Floating Notification Toast */}
        {notification && (
          <div className="fixed top-16 z-50 left-1/2 -translate-x-1/2 max-w-[92%] w-full sm:max-w-md px-4 pointer-events-none animate-in fade-in slide-in-from-top-3 duration-200">
            <div
              className={`backdrop-blur-xs px-4 py-3 rounded-2xl shadow-xl flex items-center justify-between gap-3 border-2 pointer-events-auto ${
                notification.type === 'alert'
                  ? 'bg-[#D93838] text-white border-[#FFE066]'
                  : 'bg-[#2D3436] text-white border-[#FFE0D1]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {notification.type === 'alert' ? (
                  <BellRing className="w-5 h-5 text-[#FFE066] shrink-0" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-[#4ECDC4] shrink-0" />
                )}
                <span className="text-xs font-black leading-snug">
                  {notification.message}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setNotification(null)}
                className="text-white/75 hover:text-white min-w-[32px] min-h-[32px] flex items-center justify-center cursor-pointer"
                aria-label="通知を閉じる"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Bottom Navigation */}
        <NavigationBar
          currentScreen={currentScreen}
          onSwitchScreen={setCurrentScreen}
          hasActiveQuest={activeQuest !== null}
        />

        {/* Modals */}
        <ProfileModal
          isOpen={isProfileOpen}
          onClose={() => setIsProfileOpen(false)}
          profile={profile}
          onSaveProfile={handleSaveProfile}
          points={points}
        />

        <CreateGroupModal
          isOpen={isCreateGroupOpen}
          onClose={() => setIsCreateGroupOpen(false)}
          onCreateGroup={handleCreateGroup}
        />

        <JoinGroupModal
          isOpen={isJoinGroupOpen}
          onClose={() => setIsJoinGroupOpen(false)}
          onJoinGroup={handleJoinGroup}
          availableGroups={groups.length > 0 ? groups : INITIAL_GROUPS}
        />

        <GroupPostModal
          isOpen={isGroupPostOpen}
          onClose={() => setIsGroupPostOpen(false)}
          activeGroup={activeGroup}
          defaultScope={postModalDefaultScope}
          profile={profile}
          defaultStation={selectedStation}
          onAddPost={handleAddGroupPost}
        />

        <StampBookModal
          isOpen={isStampBookOpen}
          onClose={() => setIsStampBookOpen(false)}
          stationCounts={stationCounts}
          claimedMilestones={claimedMilestones}
          onClaimMilestone={handleClaimStampMilestone}
          selectedStation={selectedStation}
          onSelectStation={handleManualSelectStation}
        />
      </div>
    </div>
  );
}
