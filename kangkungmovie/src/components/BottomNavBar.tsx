import { motion } from 'motion/react';
import { Bookmark, Home, LayoutGrid, Search, Settings } from 'lucide-react';
import { NavTab } from '../types/navigation';

interface BottomNavBarProps {
  activeTab: NavTab | null;
  watchlistCount: number;
  onSelectTab: (tab: NavTab) => void;
}

const NAV_ITEMS: {
  id: NavTab;
  label: string;
  icon: typeof Home;
}[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'genres', label: 'Genres', icon: LayoutGrid },
  { id: 'watchlist', label: 'Watchlist', icon: Bookmark },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function BottomNavBar({
  activeTab,
  watchlistCount,
  onSelectTab,
}: BottomNavBarProps) {
  return (
    <nav
      aria-label="Navigasi Utama"
      className="pointer-events-none fixed inset-x-0 bottom-3.5 z-40 flex justify-center px-3 sm:bottom-5"
    >
      <div className="liquid-glass-pill pointer-events-auto relative flex w-full max-w-[444px] items-center justify-between gap-1 rounded-full p-1.5">
        {/* Top optical specular arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent"
        />

        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[52px] flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-2 py-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                isActive ? 'text-white' : 'text-white/70 hover:text-white'
              }`}
            >
              {/* Blown-crystal Liquid Glass Capsule Active Indicator */}
              {isActive && (
                <motion.span
                  layoutId="floating-nav-active-capsule"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  aria-hidden="true"
                  className="liquid-glass-active-pill absolute inset-0 rounded-full"
                />
              )}

              <span className="relative z-10 flex items-center justify-center">
                <Icon
                  className={`h-[19px] w-[19px] transition-transform duration-150 ${
                    isActive ? 'scale-[1.06] stroke-[2.2]' : 'stroke-[1.8]'
                  }`}
                  aria-hidden="true"
                />
                {item.id === 'watchlist' && watchlistCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-400 px-1 text-[9px] font-bold tabular-nums text-[#08121A] shadow-sm">
                    {watchlistCount > 99 ? '99+' : watchlistCount}
                  </span>
                )}
              </span>

              <span className="relative z-10 text-[10.5px] font-medium leading-tight tracking-[0.01em] whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
