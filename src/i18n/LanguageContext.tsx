import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  Coupon,
  GroupMission,
  LanguageCode,
  Quest,
  QuestClearCondition,
  SoloMission,
  StampMilestone,
  StationStampInfo,
} from '../types';
import { LANGUAGE_OPTIONS, LanguageOption, T_DICT, formatTemplate } from './translations';
import { translateQuestItem } from './questTranslations';
import { getQuestClearCondition } from '../data/questConditions';
import {
  translateStationName,
  translateStationShort,
  translateStationNote,
  translateTrainDest,
  translateTrainType,
  translateTrainName,
  translateTrainNote,
  translateRankTitle,
  translateSoloLevelTitle,
  translateGroupLevelTitle,
  translateCompassLabel,
  translateSampleLabel,
  translateCoupon,
  translateSoloMission,
  translateGroupMission,
  translateStamp,
  translateStampMilestone,
  formatDurationLocalized,
  formatMinutesUntilLocalized,
  formatDistanceKmLocalized,
  formatDistanceMetersLocalized,
  formatCountdownLocalized,
} from './dataTranslations';

const STORAGE_KEY = 'nichinan_language';

function detectInitialLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (
      saved === 'ja' ||
      saved === 'en' ||
      saved === 'zh-CN' ||
      saved === 'zh-TW' ||
      saved === 'ko'
    ) {
      return saved;
    }
  } catch {
    // ignore
  }
  return 'ja';
}

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (next: LanguageCode) => void;
  languageOptions: LanguageOption[];
  currentLanguageOption: LanguageOption;
  t: (key: string, vars?: Record<string, string | number>) => string;
  translateStation: (name: string) => string;
  translateStationShort: (name: string) => string;
  translateStationNote: (note: string) => string;
  translateTrainDest: (dest: string) => string;
  translateTrainType: (trainType: string) => string;
  translateTrainName: (name?: string) => string;
  translateTrainNote: (note?: string) => string;
  translateRankTitle: (title: string) => string;
  translateSoloLevelTitle: (title: string) => string;
  translateGroupLevelTitle: (title: string) => string;
  translateCompassLabel: (jaLabel: string) => string;
  translateSampleLabel: (id: string, fallback: string) => string;
  translateQuest: (quest: Quest) => Quest;
  getQuestClearCondition: (quest: Quest) => QuestClearCondition;
  translateCoupon: (coupon: Coupon) => Coupon;
  translateSoloMission: (mission: SoloMission) => SoloMission;
  translateGroupMission: (mission: GroupMission) => GroupMission;
  translateStamp: (stamp: StationStampInfo) => StationStampInfo;
  translateStampMilestone: (milestone: StampMilestone) => StampMilestone;
  formatDuration: (minutes: number) => string;
  formatMinutesUntil: (minutes: number) => string;
  formatDistanceKm: (distanceKm: number) => string;
  formatDistanceMeters: (meters: number) => string;
  formatCountdown: (sec: number) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LanguageCode>(detectInitialLanguage);

  const setLang = useCallback((next: LanguageCode) => {
    setLangState(next);
  }, []);

  const currentLanguageOption = useMemo(
    () => LANGUAGE_OPTIONS.find((o) => o.code === lang) || LANGUAGE_OPTIONS[0],
    [lang]
  );

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>): string => {
      const template = T_DICT[lang]?.[key] ?? T_DICT.ja[key] ?? key;
      return formatTemplate(template, vars);
    },
    [lang]
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
    document.documentElement.lang = currentLanguageOption.htmlLang;
    document.title = T_DICT[lang]?.['app.title'] ?? T_DICT.ja['app.title'];
  }, [lang, currentLanguageOption]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      languageOptions: LANGUAGE_OPTIONS,
      currentLanguageOption,
      t,
      translateStation: (name) => translateStationName(name, lang),
      translateStationShort: (name) => translateStationShort(name, lang),
      translateStationNote: (note) => translateStationNote(note, lang),
      translateTrainDest: (dest) => translateTrainDest(dest, lang),
      translateTrainType: (trainType) => translateTrainType(trainType, lang),
      translateTrainName: (name) => translateTrainName(name, lang),
      translateTrainNote: (note) => translateTrainNote(note, lang),
      translateRankTitle: (title) => translateRankTitle(title, lang),
      translateSoloLevelTitle: (title) => translateSoloLevelTitle(title, lang),
      translateGroupLevelTitle: (title) => translateGroupLevelTitle(title, lang),
      translateCompassLabel: (jaLabel) => translateCompassLabel(jaLabel, lang),
      translateSampleLabel: (id, fallback) => translateSampleLabel(id, fallback, lang),
      translateQuest: (quest) => translateQuestItem(quest, lang),
      getQuestClearCondition: (quest) => getQuestClearCondition(quest, lang),
      translateCoupon: (coupon) => translateCoupon(coupon, lang),
      translateSoloMission: (mission) => translateSoloMission(mission, lang),
      translateGroupMission: (mission) => translateGroupMission(mission, lang),
      translateStamp: (stamp) => translateStamp(stamp, lang),
      translateStampMilestone: (milestone) => translateStampMilestone(milestone, lang),
      formatDuration: (minutes) => formatDurationLocalized(minutes, lang),
      formatMinutesUntil: (minutes) => formatMinutesUntilLocalized(minutes, lang),
      formatDistanceKm: (distanceKm) => formatDistanceKmLocalized(distanceKm, lang),
      formatDistanceMeters: (meters) => formatDistanceMetersLocalized(meters, lang),
      formatCountdown: (sec) => formatCountdownLocalized(sec, lang),
    }),
    [lang, setLang, currentLanguageOption, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useI18n(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useI18n must be used within LanguageProvider');
  }
  return ctx;
}
