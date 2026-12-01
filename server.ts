import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { INITIAL_GROUPS } from './src/data/initialGroups.ts';
import { INITIAL_MEMORIES } from './src/data/initialMemories.ts';
import { checkTexts, REPORT_HIDE_THRESHOLD, REPORT_REASONS } from './src/utils/moderation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type GroupMissionType = 'post_count' | 'station_visit' | 'total_points';

interface GroupComment {
  id: string;
  authorId?: string;
  author: string;
  authorAvatar?: string;
  text: string;
  createdAt: string;
}

interface GroupMember {
  id: string;
  name: string;
  avatar: string;
  role: 'leader' | 'member';
  points: number;
}

interface GroupMission {
  id: string;
  title: string;
  type: GroupMissionType;
  targetStations?: string[];
  target: number;
  current: number;
  unit: string;
  rewardPts: number;
  completed: boolean;
}

interface Group {
  id: string;
  name: string;
  code: string;
  emoji: string;
  coverImage?: string;
  coverCredit?: string;
  coverSourceUrl?: string;
  description: string;
  createdAt: string;
  members: GroupMember[];
  totalPoints: number;
  level: number;
  levelTitle: string;
  missions?: GroupMission[];
}

interface MemoryPost {
  id: string;
  questTitle: string;
  imageSrc: string;
  imageCredit?: string;
  imageSourceUrl?: string;
  caption?: string;
  pts: number;
  createdAt: string;
  authorId?: string;
  author: string;
  authorAvatar?: string;
  station: string;
  likes: number;
  likedBy?: string[];
  minutes: number;
  groupId?: string;
  scope?: 'public' | 'group' | 'both' | 'private';
  comments?: GroupComment[];
  reactions?: Record<string, number>;
  reactionUsers?: Record<string, string[]>;
  // モデレーション用（クライアントには送らない）
  reports?: { userId: string; reason: string; at: string }[];
  hidden?: boolean;
  hiddenReason?: 'reports' | 'admin';
}

interface DatabaseState {
  groups: Group[];
  memories: MemoryPost[];
  migratedCommonsV1?: boolean;
}

const DEFAULT_GROUPS: Group[] = INITIAL_GROUPS;
const DEFAULT_MEMORIES: MemoryPost[] = INITIAL_MEMORIES;

const DATA_DIR = path.join(__dirname, '.data');
const DB_FILE = path.join(DATA_DIR, 'nichinan-db.json');

function loadDatabase(): DatabaseState {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as DatabaseState;
      if (Array.isArray(parsed.groups) && Array.isArray(parsed.memories)) {
        let dirty = false;

        // Upgrade existing seeded groups with Wikimedia Commons cover images
        const defaultGroupMap = new Map(DEFAULT_GROUPS.map((g) => [g.id, g]));
        parsed.groups = parsed.groups.map((g) => {
          const def = defaultGroupMap.get(g.id);
          if (def && !g.coverImage) {
            dirty = true;
            return {
              ...g,
              coverImage: def.coverImage,
              coverCredit: def.coverCredit,
              coverSourceUrl: def.coverSourceUrl,
            };
          }
          return g;
        });

        // Upgrade legacy /assets/samples/* memories to Wikimedia Commons photos
        const defaultMemMap = new Map(DEFAULT_MEMORIES.map((m) => [m.id, m]));
        parsed.memories = parsed.memories.map((m) => {
          const def = defaultMemMap.get(m.id);
          if (def && (m.imageSrc.startsWith('/assets/samples/') || !m.imageCredit)) {
            dirty = true;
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

        // Add newly introduced Wikimedia Commons sample memories once
        if (!parsed.migratedCommonsV1) {
          for (const extraId of ['mem-6', 'mem-7']) {
            const def = defaultMemMap.get(extraId);
            if (def && !parsed.memories.some((m) => m.id === extraId)) {
              parsed.memories.push(structuredClone(def));
            }
          }
          parsed.migratedCommonsV1 = true;
          dirty = true;
        }

        if (dirty) {
          saveDatabase(parsed);
        }
        return parsed;
      }
    }
  } catch (err) {
    console.error('Failed to read DB file, falling back to default seed:', err);
  }
  const initial: DatabaseState = {
    groups: structuredClone(DEFAULT_GROUPS),
    memories: structuredClone(DEFAULT_MEMORIES),
    migratedCommonsV1: true,
  };
  saveDatabase(initial);
  return initial;
}

function saveDatabase(state: DatabaseState) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save DB file:', err);
  }
}

function computeGroupLevel(totalPoints: number): { level: number; levelTitle: string } {
  if (totalPoints >= 1500) return { level: 4, levelTitle: '日南線マスターズ' };
  if (totalPoints >= 1000) return { level: 3, levelTitle: '日南レジェンド同盟' };
  if (totalPoints >= 500) return { level: 2, levelTitle: '油津マスター探検隊' };
  return { level: 1, levelTitle: '放課後ビギナー' };
}

let db: DatabaseState = loadDatabase();
const sseClients = new Set<express.Response>();

// 非表示になった投稿を除き、通報者などの内部情報を取り除いた「公開用」の投稿一覧
function publicMemories(): MemoryPost[] {
  return db.memories
    .filter((m) => !m.hidden)
    .map(({ reports: _reports, hidden: _hidden, hiddenReason: _hiddenReason, ...rest }) => rest);
}

function publicPost(post: MemoryPost): MemoryPost {
  const { reports: _reports, hidden: _hidden, hiddenReason: _hiddenReason, ...rest } = post;
  return rest;
}

// 写真として受け付けるのは、端末で撮った画像（data:image/...）か、アプリ内の画像、
// Wikimedia Commonsの画像だけにする（javascript: などの危険なURLを防ぐ）
function isAllowedImageSrc(src: string): boolean {
  if (/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(src)) return true;
  if (/^\/(assets|src\/assets)\/[\w\-./]+$/.test(src) && !src.includes('..')) return true;
  if (/^https:\/\/upload\.wikimedia\.org\/[^\s"'<>]+$/.test(src)) return true;
  return false;
}

// 同じ端末（IPアドレス）からの連続投稿を制限する簡易レート制限
function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const key = req.ip || 'unknown';
    const now = Date.now();
    const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) {
      res.status(429).json({ error: '短時間に送信しすぎです。少し時間をおいてからもう一度お試しください。' });
      return;
    }
    recent.push(now);
    hits.set(key, recent);
    next();
  };
}

// 管理者用APIのトークン確認（環境変数 ADMIN_TOKEN が未設定なら管理APIは無効）
function isAdmin(req: express.Request): boolean {
  const expected = process.env.ADMIN_TOKEN;
  const given = req.get('x-admin-token');
  if (!expected || expected.length < 12 || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function broadcastSync() {
  const payload = `data: ${JSON.stringify({ type: 'sync', groups: db.groups, memories: publicMemories() })}\n\n`;
  for (const client of sseClients) {
    try {
      client.write(payload);
    } catch {
      sseClients.delete(client);
    }
  }
}

async function startServer() {
  const app = express();
  // Nginx（同じサーバー内）経由のアクセスでも、利用者の本当のIPでレート制限する
  app.set('trust proxy', 'loopback');
  app.use(express.json({ limit: '5mb' }));

  const postLimiter = createRateLimiter(6, 60_000); // 投稿: 1分に6件まで
  const commentLimiter = createRateLimiter(15, 60_000); // コメント: 1分に15件まで
  const reportLimiter = createRateLimiter(10, 60_000); // 通報: 1分に10件まで

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/state', (_req, res) => {
    res.json({ groups: db.groups, memories: publicMemories() });
  });

  app.get('/api/events', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();
    res.write(`data: ${JSON.stringify({ type: 'sync', groups: db.groups, memories: publicMemories() })}\n\n`);
    sseClients.add(res);

    const keepAlive = setInterval(() => {
      try {
        res.write(': keepalive\n\n');
      } catch {
        clearInterval(keepAlive);
      }
    }, 25000);

    req.on('close', () => {
      clearInterval(keepAlive);
      sseClients.delete(res);
    });
  });

  // Create Group
  app.post('/api/groups', (req, res) => {
    const { name, emoji, description, code, coverImage, coverCredit, coverSourceUrl, user } = req.body as {
      name: string;
      emoji: string;
      description: string;
      code: string;
      coverImage?: string;
      coverCredit?: string;
      coverSourceUrl?: string;
      user: { id: string; name: string; avatar: string };
    };

    if (!name || !user?.id) {
      res.status(400).json({ error: 'グループ名とユーザー情報が必要です' });
      return;
    }
    const groupCheck = checkTexts(name, description, user.name);
    if (!groupCheck.ok) {
      res.status(400).json({ error: groupCheck.reason });
      return;
    }

    let finalCode = (code || `NICHI-${Math.floor(100 + Math.random() * 900)}`).toUpperCase();
    while (db.groups.some((g) => g.code.toUpperCase() === finalCode)) {
      finalCode = `NICHI-${Math.floor(100 + Math.random() * 900)}`;
    }

    const now = Date.now();
    const newGroup: Group = {
      id: `group-${now}`,
      name: name.trim().slice(0, 24),
      code: finalCode,
      emoji: emoji || '🎒',
      coverImage: coverImage || DEFAULT_GROUPS[0].coverImage,
      coverCredit: coverCredit || DEFAULT_GROUPS[0].coverCredit,
      coverSourceUrl: coverSourceUrl || DEFAULT_GROUPS[0].coverSourceUrl,
      description: (description || '日南線の待ち時間を一緒に冒険する仲間たち！').trim().slice(0, 80),
      createdAt: new Date().toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' }),
      totalPoints: 0,
      level: 1,
      levelTitle: '放課後ビギナー',
      members: [
        {
          id: user.id,
          name: user.name || 'あなた',
          avatar: user.avatar || '🐱',
          role: 'leader',
          points: 0,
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

    db.groups = [newGroup, ...db.groups];
    saveDatabase(db);
    broadcastSync();
    res.json({ group: newGroup, groups: db.groups });
  });

  // Join Group by code
  app.post('/api/groups/join', (req, res) => {
    const { code, user } = req.body as {
      code: string;
      user: { id: string; name: string; avatar: string };
    };
    const formattedCode = (code || '').trim().toUpperCase();
    const target = db.groups.find((g) => g.code.toUpperCase() === formattedCode);

    if (!target) {
      res.status(404).json({ error: '該当するグループが見つかりませんでした' });
      return;
    }
    const joinCheck = checkTexts(user?.name);
    if (!joinCheck.ok) {
      res.status(400).json({ error: joinCheck.reason });
      return;
    }

    if (user?.id) {
      const existingMember = target.members.find((m) => m.id === user.id);
      if (!existingMember) {
        target.members.push({
          id: user.id,
          name: user.name || 'あなた',
          avatar: user.avatar || '🐱',
          role: 'member',
          points: 0,
        });
        saveDatabase(db);
        broadcastSync();
      }
    }

    res.json({ group: target, groups: db.groups });
  });

  // Update Group (leader edits name/description/emoji/coverImage)
  app.patch('/api/groups/:id', (req, res) => {
    const { id } = req.params;
    const { name, description, emoji, coverImage, coverCredit, coverSourceUrl, userId } = req.body as {
      name?: string;
      description?: string;
      emoji?: string;
      coverImage?: string;
      coverCredit?: string;
      coverSourceUrl?: string;
      userId?: string;
    };

    const target = db.groups.find((g) => g.id === id);
    if (!target) {
      res.status(404).json({ error: 'グループが見つかりません' });
      return;
    }

    const member = target.members.find((m) => m.id === userId);
    if (!member || member.role !== 'leader') {
      res.status(403).json({ error: 'リーダーのみグループを編集できます' });
      return;
    }
    const editCheck = checkTexts(name, description);
    if (!editCheck.ok) {
      res.status(400).json({ error: editCheck.reason });
      return;
    }

    if (name && name.trim()) target.name = name.trim().slice(0, 24);
    if (description !== undefined) target.description = description.trim().slice(0, 80);
    if (emoji) target.emoji = emoji;
    if (coverImage !== undefined) target.coverImage = coverImage;
    if (coverCredit !== undefined) target.coverCredit = coverCredit;
    if (coverSourceUrl !== undefined) target.coverSourceUrl = coverSourceUrl;

    saveDatabase(db);
    broadcastSync();
    res.json({ group: target, groups: db.groups });
  });

  // Leave Group
  app.post('/api/groups/:id/leave', (req, res) => {
    const { id } = req.params;
    const { userId } = req.body as { userId: string };
    const target = db.groups.find((g) => g.id === id);
    if (!target) {
      res.status(404).json({ error: 'グループが見つかりません' });
      return;
    }

    target.members = target.members.filter((m) => m.id !== userId);
    if (target.members.length > 0 && !target.members.some((m) => m.role === 'leader')) {
      target.members[0].role = 'leader';
    }

    saveDatabase(db);
    broadcastSync();
    res.json({ groups: db.groups });
  });

  // Sync User Profile across group memberships
  app.patch('/api/profile', (req, res) => {
    const { id, name, avatar } = req.body as { id: string; name: string; avatar: string };
    if (!id) {
      res.status(400).json({ error: 'user id required' });
      return;
    }
    const profileCheck = checkTexts(name);
    if (!profileCheck.ok) {
      res.status(400).json({ error: profileCheck.reason });
      return;
    }

    let changed = false;
    for (const g of db.groups) {
      for (const m of g.members) {
        if (m.id === id) {
          m.name = name || m.name;
          m.avatar = avatar || m.avatar;
          changed = true;
        }
      }
    }
    if (changed) {
      saveDatabase(db);
      broadcastSync();
    }
    res.json({ groups: db.groups });
  });

  // Create Memory Post (with accurate mission evaluation & bonus points)
  app.post('/api/memories', postLimiter, (req, res) => {
    // 通報・非表示の状態はクライアントから書き換えられないように取り除く
    const {
      reports: _reports,
      hidden: _hidden,
      hiddenReason: _hiddenReason,
      ...payload
    } = req.body as Omit<MemoryPost, 'id' | 'createdAt' | 'likes'>;
    if (!payload?.questTitle || !payload?.imageSrc) {
      res.status(400).json({ error: 'タイトルと写真が必要です' });
      return;
    }
    if (!payload.authorId) {
      res.status(400).json({ error: 'ユーザー情報が必要です' });
      return;
    }
    if (typeof payload.imageSrc !== 'string' || !isAllowedImageSrc(payload.imageSrc)) {
      res.status(400).json({ error: '対応していない画像形式です' });
      return;
    }
    const textCheck = checkTexts(payload.questTitle, payload.caption, payload.author);
    if (!textCheck.ok) {
      res.status(400).json({ error: textCheck.reason });
      return;
    }

    const post: MemoryPost = {
      ...payload,
      questTitle: String(payload.questTitle).slice(0, 40),
      caption: payload.caption ? String(payload.caption).slice(0, 120) : undefined,
      id: `post-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: 'たった今',
      likes: 1,
      likedBy: payload.authorId ? [payload.authorId] : [],
      reactions: payload.reactions || { '❤️': 1 },
      reactionUsers: payload.authorId ? { '❤️': [payload.authorId] } : {},
      comments: payload.comments || [],
    };

    db.memories = [post, ...db.memories];

    let bonusPts = 0;
    const newlyCompletedMissions: string[] = [];

    if (post.groupId) {
      const targetGroup = db.groups.find((g) => g.id === post.groupId);
      if (targetGroup) {
        targetGroup.totalPoints += post.pts;

        if (post.authorId) {
          const member = targetGroup.members.find((m) => m.id === post.authorId);
          if (member) {
            member.points += post.pts;
          }
        }

        if (targetGroup.missions) {
          // Pass 1: count-based missions
          for (const mission of targetGroup.missions) {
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
              bonusPts += mission.rewardPts;
              newlyCompletedMissions.push(mission.title);
            }
          }

          if (bonusPts > 0) {
            targetGroup.totalPoints += bonusPts;
            if (post.authorId) {
              const member = targetGroup.members.find((m) => m.id === post.authorId);
              if (member) member.points += bonusPts;
            }
          }

          // Pass 2: total_points missions evaluated against updated totalPoints
          for (const mission of targetGroup.missions) {
            if (mission.type === 'total_points') {
              mission.current = Math.min(mission.target, targetGroup.totalPoints);
              if (!mission.completed && targetGroup.totalPoints >= mission.target) {
                mission.completed = true;
                bonusPts += mission.rewardPts;
                targetGroup.totalPoints += mission.rewardPts;
                if (post.authorId) {
                  const member = targetGroup.members.find((m) => m.id === post.authorId);
                  if (member) member.points += mission.rewardPts;
                }
                newlyCompletedMissions.push(mission.title);
              }
            }
          }
        }

        const levelInfo = computeGroupLevel(targetGroup.totalPoints);
        targetGroup.level = levelInfo.level;
        targetGroup.levelTitle = levelInfo.levelTitle;
      }
    }

    saveDatabase(db);
    broadcastSync();
    res.json({
      post: publicPost(post),
      groups: db.groups,
      memories: publicMemories(),
      bonusPts,
      newlyCompletedMissions,
    });
  });

  // Delete Memory Post (owner only)
  app.delete('/api/memories/:id', (req, res) => {
    const { id } = req.params;
    const { userId } = (req.body || {}) as { userId?: string };
    const idx = db.memories.findIndex((m) => m.id === id);
    if (idx === -1) {
      res.status(404).json({ error: '投稿が見つかりません' });
      return;
    }

    // 投稿者本人であることが確認できた場合だけ削除できる
    // （以前は userId を送らないと誰でも削除できてしまっていた）
    const post = db.memories[idx];
    if (!userId || !post.authorId || post.authorId !== userId) {
      res.status(403).json({ error: '自分の投稿のみ削除できます' });
      return;
    }

    db.memories.splice(idx, 1);
    saveDatabase(db);
    broadcastSync();
    res.json({ memories: publicMemories() });
  });

  // Toggle Like
  app.post('/api/memories/:id/like', (req, res) => {
    const { id } = req.params;
    const { userId } = req.body as { userId: string };
    const post = db.memories.find((m) => m.id === id && !m.hidden);
    if (!post) {
      res.status(404).json({ error: '投稿が見つかりません' });
      return;
    }

    post.likedBy = post.likedBy || [];
    if (post.likedBy.includes(userId)) {
      post.likedBy = post.likedBy.filter((u) => u !== userId);
      post.likes = Math.max(0, post.likes - 1);
    } else {
      post.likedBy.push(userId);
      post.likes += 1;
    }

    saveDatabase(db);
    broadcastSync();
    res.json({ post: publicPost(post), memories: publicMemories() });
  });

  // Toggle Emoji Reaction
  app.post('/api/memories/:id/react', (req, res) => {
    const { id } = req.params;
    const { emoji, userId } = req.body as { emoji: string; userId: string };
    const post = db.memories.find((m) => m.id === id && !m.hidden);
    if (!post) {
      res.status(404).json({ error: '投稿が見つかりません' });
      return;
    }

    post.reactions = post.reactions || {};
    post.reactionUsers = post.reactionUsers || {};
    const users = post.reactionUsers[emoji] || [];

    if (users.includes(userId)) {
      post.reactionUsers[emoji] = users.filter((u) => u !== userId);
      post.reactions[emoji] = Math.max(0, (post.reactions[emoji] || 1) - 1);
    } else {
      post.reactionUsers[emoji] = [...users, userId];
      post.reactions[emoji] = (post.reactions[emoji] || 0) + 1;
    }

    saveDatabase(db);
    broadcastSync();
    res.json({ post: publicPost(post), memories: publicMemories() });
  });

  // Add Comment
  app.post('/api/memories/:id/comments', commentLimiter, (req, res) => {
    const { id } = req.params;
    const { text, user } = req.body as {
      text: string;
      user: { id: string; name: string; avatar: string };
    };
    const post = db.memories.find((m) => m.id === id && !m.hidden);
    if (!post) {
      res.status(404).json({ error: '投稿が見つかりません' });
      return;
    }
    if (!text?.trim()) {
      res.status(400).json({ error: 'コメントを入力してください' });
      return;
    }
    const commentCheck = checkTexts(text, user?.name);
    if (!commentCheck.ok) {
      res.status(400).json({ error: commentCheck.reason });
      return;
    }

    post.comments = post.comments || [];
    post.comments.push({
      id: `c-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      authorId: user?.id,
      author: user?.name || 'あなた',
      authorAvatar: user?.avatar || '🐱',
      text: text.trim().slice(0, 200),
      createdAt: 'たった今',
    });

    saveDatabase(db);
    broadcastSync();
    res.json({ post: publicPost(post), memories: publicMemories() });
  });

  // Report Memory Post（通報）
  // 1人1回まで。REPORT_HIDE_THRESHOLD 人から通報されたら自動で非表示にし、管理者の確認を待つ。
  app.post('/api/memories/:id/report', reportLimiter, (req, res) => {
    const { id } = req.params;
    const { userId, reason } = (req.body || {}) as { userId?: string; reason?: string };
    const post = db.memories.find((m) => m.id === id && !m.hidden);
    if (!post) {
      res.status(404).json({ error: '投稿が見つかりません' });
      return;
    }
    if (!userId) {
      res.status(400).json({ error: 'ユーザー情報が必要です' });
      return;
    }
    if (post.authorId === userId) {
      res.status(400).json({ error: '自分の投稿は通報できません（削除してください）' });
      return;
    }

    const safeReason = (REPORT_REASONS as readonly string[]).includes(reason || '')
      ? (reason as string)
      : 'その他';
    post.reports = post.reports || [];
    if (!post.reports.some((r) => r.userId === userId)) {
      post.reports.push({ userId, reason: safeReason, at: new Date().toISOString() });
    }

    if (post.reports.length >= REPORT_HIDE_THRESHOLD) {
      post.hidden = true;
      post.hiddenReason = 'reports';
    }

    saveDatabase(db);
    broadcastSync();
    res.json({ hidden: Boolean(post.hidden), memories: publicMemories() });
  });

  // ===== 管理者用API（ヘッダー x-admin-token に ADMIN_TOKEN を付けて呼び出す） =====

  // 通報された投稿・非表示中の投稿の一覧
  app.get('/api/admin/reports', (req, res) => {
    if (!isAdmin(req)) {
      res.status(403).json({ error: 'forbidden' });
      return;
    }
    const items = db.memories
      .filter((m) => m.hidden || (m.reports && m.reports.length > 0))
      .map((m) => ({
        id: m.id,
        questTitle: m.questTitle,
        caption: m.caption,
        author: m.author,
        station: m.station,
        hidden: Boolean(m.hidden),
        hiddenReason: m.hiddenReason,
        reports: (m.reports || []).map((r) => ({ reason: r.reason, at: r.at })),
      }));
    res.json({ items });
  });

  // 問題なしと判断した投稿を再表示する（通報もリセット）
  app.post('/api/admin/memories/:id/restore', (req, res) => {
    if (!isAdmin(req)) {
      res.status(403).json({ error: 'forbidden' });
      return;
    }
    const post = db.memories.find((m) => m.id === req.params.id);
    if (!post) {
      res.status(404).json({ error: '投稿が見つかりません' });
      return;
    }
    post.hidden = false;
    post.hiddenReason = undefined;
    post.reports = [];
    saveDatabase(db);
    broadcastSync();
    res.json({ ok: true });
  });

  // 管理者が投稿を非表示にする
  app.post('/api/admin/memories/:id/hide', (req, res) => {
    if (!isAdmin(req)) {
      res.status(403).json({ error: 'forbidden' });
      return;
    }
    const post = db.memories.find((m) => m.id === req.params.id);
    if (!post) {
      res.status(404).json({ error: '投稿が見つかりません' });
      return;
    }
    post.hidden = true;
    post.hiddenReason = 'admin';
    saveDatabase(db);
    broadcastSync();
    res.json({ ok: true });
  });

  // 管理者が投稿を完全に削除する
  app.delete('/api/admin/memories/:id', (req, res) => {
    if (!isAdmin(req)) {
      res.status(403).json({ error: 'forbidden' });
      return;
    }
    const idx = db.memories.findIndex((m) => m.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: '投稿が見つかりません' });
      return;
    }
    db.memories.splice(idx, 1);
    saveDatabase(db);
    broadcastSync();
    res.json({ ok: true });
  });

  // Vite dev middleware or static production build
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const PORT =
    process.env.NODE_ENV === 'production' && process.env.PORT
      ? Number(process.env.PORT)
      : 3000;

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nichinan Lost-Time Quest server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
