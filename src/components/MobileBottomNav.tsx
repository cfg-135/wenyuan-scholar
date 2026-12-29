import {
  Bookmark,
  Home,
  ListChecks,
  Search,
  ShieldCheck,
} from 'lucide-react';

interface MobileBottomNavProps {
  isHome: boolean;
  savedCount: number;
  directoryOpen: boolean;
  guideOpen: boolean;
  searchOpen: boolean;
  myListOpen: boolean;
  onGoHome: () => void;
  onOpenDirectory: () => void;
  onOpenSearch: () => void;
  onOpenGuide: () => void;
  onOpenMyList: () => void;
}

/**
 * 仅在手机端（< 768px）显示的底部原生 App 级毛玻璃导航栏（含安全区适配与 44px+ 拇指热区）
 */
export function MobileBottomNav({
  isHome,
  savedCount,
  directoryOpen,
  guideOpen,
  searchOpen,
  myListOpen,
  onGoHome,
  onOpenDirectory,
  onOpenSearch,
  onOpenGuide,
  onOpenMyList,
}: MobileBottomNavProps) {
  const items = [
    {
      id: 'home',
      label: '专业广场',
      icon: Home,
      active: isHome && !directoryOpen && !guideOpen && !searchOpen && !myListOpen,
      onClick: onGoHome,
    },
    {
      id: 'directory',
      label: '84目录',
      icon: ShieldCheck,
      active: directoryOpen,
      onClick: onOpenDirectory,
    },
    {
      id: 'search',
      label: '全局搜索',
      icon: Search,
      active: searchOpen,
      onClick: onOpenSearch,
    },
    {
      id: 'guide',
      label: '避坑指南',
      icon: ListChecks,
      active: guideOpen,
      onClick: onOpenGuide,
    },
    {
      id: 'mylist',
      label: '我的清单',
      icon: Bookmark,
      active: myListOpen,
      badge: savedCount,
      onClick: onOpenMyList,
    },
  ];

  return (
    <nav
      aria-label="手机端底部导航"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200/85 bg-white/92 backdrop-blur-xl pb-[env(safe-area-inset-bottom)] dark:border-white/[0.08] dark:bg-[#08090E]/92 md:hidden"
    >
      <div className="grid grid-cols-5 px-1.5 py-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className={`relative flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-medium transition active:scale-95 ${
                item.active
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              <span className="relative flex items-center justify-center">
                <Icon className="h-[19px] w-[19px]" />
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-600 px-1 font-mono text-[9px] font-bold text-white shadow-xs">
                    {item.badge}
                  </span>
                )}
              </span>
              <span className="leading-none">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
