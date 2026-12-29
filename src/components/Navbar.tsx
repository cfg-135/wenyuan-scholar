import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  GitPullRequest,
  Home,
  ListChecks,
  Moon,
  Search,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { MAJORS, MAJOR_MAP } from '../data/majors';
import type { MajorId } from '../types/academic';

interface NavbarProps {
  activeMajorId: MajorId | null;
  majorCompCounts: Record<string, number>;
  onGoHome: () => void;
  onSelectMajor: (majorId: MajorId) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  savedCount: number;
  onOpenMyList: () => void;
  onOpenSearch: () => void;
  onOpenContribute: () => void;
  onOpenDirectory: () => void;
  onOpenGuide: () => void;
}

export function Navbar({
  activeMajorId,
  majorCompCounts,
  onGoHome,
  onSelectMajor,
  theme,
  onToggleTheme,
  savedCount,
  onOpenMyList,
  onOpenSearch,
  onOpenContribute,
  onOpenDirectory,
  onOpenGuide,
}: NavbarProps) {
  const activeMajor = activeMajorId ? MAJOR_MAP[activeMajorId] : null;
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!switcherOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setSwitcherOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSwitcherOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [switcherOpen]);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-zinc-200/80 bg-white/85 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#050507]/85">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-2 px-4 sm:px-6 border-x border-transparent sm:border-zinc-200/60 dark:sm:border-white/[0.05]">
        {/* Left: Brand + Vercel Interactive Major Context Switcher */}
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onGoHome}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left group focus:outline-none"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-600 text-white shadow-sm shadow-indigo-500/20 ring-1 ring-inset ring-white/20 transition-transform group-hover:scale-105">
              <span className="text-xs font-black tracking-tight">WY</span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`text-sm font-bold tracking-tight text-zinc-950 dark:text-white ${
                  activeMajor ? 'hidden sm:inline' : ''
                }`}
              >
                WenYuan Scholar
              </span>
              {!activeMajor && (
                <span className="hidden xl:inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[10px] font-medium text-zinc-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400">
                  文源开源
                </span>
              )}
            </div>
          </button>

          {/* Interactive Breadcrumb Major Switcher Popover (Vercel style) */}
          {activeMajor && (
            <div ref={switcherRef} className="relative flex items-center gap-1">
              <ChevronRight className="h-4 w-4 shrink-0 text-zinc-300 dark:text-zinc-700" />
              <button
                type="button"
                aria-expanded={switcherOpen}
                aria-haspopup="menu"
                onClick={() => setSwitcherOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-zinc-200/90 bg-zinc-50/90 px-2.5 py-1.5 text-xs font-semibold text-zinc-800 transition hover:border-zinc-300 hover:bg-white dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-100 dark:hover:border-white/20"
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: activeMajor.accentColor }}
                />
                <span className="max-w-[96px] sm:max-w-[140px] truncate">
                  {activeMajor.shortName}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 ${
                    switcherOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {switcherOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute left-4 top-full mt-2 w-64 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-1.5 shadow-xl dark:border-white/12 dark:bg-[#0D0E14]"
                  >
                    <div className="px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      快速切换专业主页
                    </div>
                    <div className="space-y-0.5">
                      {MAJORS.map((m) => {
                        const isCurrent = m.id === activeMajor.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setSwitcherOpen(false);
                              onSelectMajor(m.id);
                            }}
                            className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition ${
                              isCurrent
                                ? 'bg-indigo-500/10 font-semibold text-indigo-700 dark:bg-white/[0.08] dark:text-white'
                                : 'font-medium text-zinc-700 hover:bg-zinc-100/80 dark:text-zinc-300 dark:hover:bg-white/[0.05]'
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <span
                                className="h-2 w-2 rounded-full shrink-0"
                                style={{ backgroundColor: m.accentColor }}
                              />
                              <span className="truncate">{m.name}</span>
                            </span>
                            <span className="flex items-center gap-1.5 shrink-0 font-mono text-[10px] text-zinc-400">
                              <span>{majorCompCounts[m.id] ?? 0}赛</span>
                              {isCurrent && <Check className="h-3.5 w-3.5 text-indigo-500" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-1 border-t border-zinc-100 pt-1 dark:border-white/[0.07]">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setSwitcherOpen(false);
                          onGoHome();
                        }}
                        className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-medium text-zinc-500 transition hover:bg-zinc-100/80 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-white"
                      >
                        <Home className="h-3.5 w-3.5" />
                        <span>返回专业门户广场</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Right: Clean Single-Line Architectural Utilities */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenDirectory}
            className="hidden lg:inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
            <span>查84目录</span>
          </button>

          <button
            type="button"
            onClick={onOpenGuide}
            className="hidden lg:inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
          >
            <ListChecks className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
            <span>避坑指南</span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            className="hidden md:flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-zinc-200/90 bg-zinc-50/80 px-2.5 py-1.5 text-xs text-zinc-500 transition hover:border-zinc-300 hover:bg-white hover:text-zinc-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-white"
            title="全局极速搜索与指令面板 (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span>搜索</span>
            <kbd className="inline-flex items-center rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 dark:border-white/10 dark:bg-white/[0.05]">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenContribute}
            title="开源共建 · 生成专业数据"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-zinc-200/90 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
          >
            <GitPullRequest className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">开源共建</span>
          </button>

          <button
            type="button"
            onClick={onOpenMyList}
            className="hidden md:inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <Bookmark className="h-3.5 w-3.5 shrink-0" />
            <span>我的清单</span>
            {savedCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-500 px-1 font-mono text-[10px] text-white">
                {savedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="切换浅色/暗黑模式"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
