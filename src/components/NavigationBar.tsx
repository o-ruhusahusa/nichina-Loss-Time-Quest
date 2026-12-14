import React from 'react';
import { Home, Users, Image as GalleryIcon, Ticket, Compass } from 'lucide-react';
import { ScreenType } from '../types';
import { useI18n } from '../i18n/LanguageContext';

interface NavigationBarProps {
  currentScreen: ScreenType;
  onSwitchScreen: (screen: ScreenType) => void;
  hasActiveQuest: boolean;
}

export const NavigationBar: React.FC<NavigationBarProps> = ({
  currentScreen,
  onSwitchScreen,
  hasActiveQuest,
}) => {
  const { t } = useI18n();

  return (
    <nav className="sticky bottom-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#FFE0D1] flex items-center justify-around h-16 px-2 shadow-sm w-full">
      <button
        id="nav-home"
        type="button"
        onClick={() => onSwitchScreen('home')}
        className={`flex-1 min-h-[44px] flex flex-col items-center justify-center py-1 px-1 text-center transition-colors cursor-pointer ${
          currentScreen === 'home'
            ? 'text-[#FF6B6B] font-black'
            : 'text-gray-500 hover:text-[#2D3436] font-bold'
        }`}
      >
        <Home className="w-5 h-5 mb-0.5 stroke-[2.25]" />
        <span className="text-[11px] leading-tight whitespace-nowrap">{t('nav.home')}</span>
      </button>

      <button
        id="nav-group"
        type="button"
        onClick={() => onSwitchScreen('group')}
        className={`flex-1 min-h-[44px] flex flex-col items-center justify-center py-1 px-1 text-center transition-colors cursor-pointer ${
          currentScreen === 'group'
            ? 'text-[#FF6B6B] font-black'
            : 'text-gray-500 hover:text-[#2D3436] font-bold'
        }`}
      >
        <Users className="w-5 h-5 mb-0.5 stroke-[2.25]" />
        <span className="text-[11px] leading-tight whitespace-nowrap">{t('nav.group')}</span>
      </button>

      {hasActiveQuest && (
        <button
          id="nav-quest"
          type="button"
          onClick={() => onSwitchScreen('quest-detail')}
          className={`flex-1 min-h-[44px] flex flex-col items-center justify-center py-1 px-1 text-center transition-colors cursor-pointer ${
            currentScreen === 'quest-detail'
              ? 'text-[#FF6B6B] font-black'
              : 'text-[#0d9488] hover:text-[#0f766e] font-bold'
          }`}
        >
          <Compass className="w-5 h-5 mb-0.5 stroke-[2.25]" />
          <span className="text-[11px] leading-tight whitespace-nowrap">{t('nav.quest')}</span>
        </button>
      )}

      <button
        id="nav-gallery"
        type="button"
        onClick={() => onSwitchScreen('gallery')}
        className={`flex-1 min-h-[44px] flex flex-col items-center justify-center py-1 px-1 text-center transition-colors cursor-pointer ${
          currentScreen === 'gallery'
            ? 'text-[#FF6B6B] font-black'
            : 'text-gray-500 hover:text-[#2D3436] font-bold'
        }`}
      >
        <GalleryIcon className="w-5 h-5 mb-0.5 stroke-[2.25]" />
        <span className="text-[11px] leading-tight whitespace-nowrap">{t('nav.gallery')}</span>
      </button>

      <button
        id="nav-coupon"
        type="button"
        onClick={() => onSwitchScreen('coupon')}
        className={`flex-1 min-h-[44px] flex flex-col items-center justify-center py-1 px-1 text-center transition-colors cursor-pointer ${
          currentScreen === 'coupon'
            ? 'text-[#FF6B6B] font-black'
            : 'text-gray-500 hover:text-[#2D3436] font-bold'
        }`}
      >
        <Ticket className="w-5 h-5 mb-0.5 stroke-[2.25]" />
        <span className="text-[11px] leading-tight whitespace-nowrap">{t('nav.coupon')}</span>
      </button>
    </nav>
  );
};
