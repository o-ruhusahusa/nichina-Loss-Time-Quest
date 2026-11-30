export type QuestMinutes = number;

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
}

export interface Quest {
  id: string;
  title: string;
  desc: string;
  minutes: QuestMinutes;
  pts: number;
  category: 'food' | 'scenery' | 'chat' | 'exploration' | 'study';
  categoryLabel: string;
  locationHint: string;
  stationHint: string;
  stations: string[]; // Matching JR Nichinan Line stations or '全駅'
  tips: string;
}

export interface GroupComment {
  id: string;
  authorId?: string;
  author: string;
  authorAvatar?: string;
  text: string;
  createdAt: string;
}

export interface GroupMember {
  id: string;
  name: string;
  avatar: string;
  role: 'leader' | 'member';
  points: number;
  isMe?: boolean;
}

export type GroupMissionType = 'post_count' | 'station_visit' | 'total_points';

export interface GroupMission {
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

export interface Group {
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

export interface MemoryPost {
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
  isLikedByMe?: boolean;
  minutes: QuestMinutes;
  groupId?: string;
  scope?: 'public' | 'group' | 'both' | 'private';
  comments?: GroupComment[];
  reactions?: Record<string, number>;
  reactionUsers?: Record<string, string[]>;
  myReactions?: string[];
}

export interface SoloMission {
  id: string;
  title: string;
  desc: string;
  type: 'post_count' | 'station_count' | 'specific_station' | 'total_points';
  targetStations?: string[];
  target: number;
  unit: string;
  rewardPts: number;
}

export interface Coupon {
  id: string;
  title: string;
  shop: string;
  cost: number;
  desc: string;
  category: string;
  validUntil: string;
  barcode: string;
  stations: string[];
  distanceHint: string;
}

export interface StationStampInfo {
  stationId: string;
  stationName: string;
  stampTitle: string;
  emoji: string;
  highlight: string;
  colorClass: string;
}

export interface StampMilestone {
  id: string;
  requiredStations: number;
  badgeTitle: string;
  badgeEmoji: string;
  rewardPts: number;
  desc: string;
}

export interface RedeemedCoupon {
  id: string;
  couponId: string;
  couponTitle: string;
  shop: string;
  cost: number;
  redeemedAt: string;
  barcode: string;
}

export type ScreenType = 'home' | 'group' | 'quest-detail' | 'gallery' | 'coupon';
