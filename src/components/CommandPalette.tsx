import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  Clock,
  GitPullRequest,
  Layers,
  ListChecks,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  Trophy,
  X,
} from 'lucide-react';
import { searchMajorsByQuery } from '../data/majors';
import type {
  Competition,
  Conference,
  Journal,
  MajorId,
  MajorProfile,
} from '../types/academic';
import type { RecentVisit } from '../utils/storage';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  competitions: Competition[];
  journals: Journal[];
  conferences: Conference[];
  recents: RecentVisit[];
  theme: 'light' | 'dark';
  onEnterMajor: (majorId: MajorId) => void;
  onSelectCompetition: (comp: Competition) => void;
  onOpenDirectory: () => void;
  onOpenGuide: () => void;
  onOpenContribute: () => void;
  onToggleTheme: () => void;
}

type QuickActionId = 'directory' | 'guide' | 'theme' | 'contribute';

type SearchResult =
  | { kind: 'recent'; item: RecentVisit }
  | { kind: 'action'; id: QuickActionId; title: string; subtitle: string }
  | { kind: 'major'; item: MajorProfile; matchedAlias?: string }
  | { kind: 'competition'; item: Competition }
  | { kind: 'journal'; item: Journal }
  | { kind: 'conference'; item: Conference };

export function CommandPalette({
  open,
  onClose,
  competitions,
  journals,
  conferences,
  recents,
  theme,
  onEnterMajor,
  onSelectCompetition,
  onOpenDirectory,
  onOpenGuide,
  onOpenContribute,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const quickActions = useMemo<
    { kind: 'action'; id: QuickActionId; title: string; subtitle: string }[]
  >(
    () => [
      {
        kind: 'action',
        id: 'directory',
        title: '速查教育部 84 项白名单 + 34 项观察目录',
        subtitle: '快捷指令 · 权威认定编号核对',
      },
      {
        kind: 'action',
        id: 'guide',
        title: '打开保研认定科普 & 8 项交件核对清单',
        subtitle: '快捷指令 · 新手防踩坑指南',
      },
      {
        kind: 'action',
        id: 'theme',
        title: theme === 'light' ? '切换为 Linear 暗黑微光模式' : '切换为高级清透浅色模式',
        subtitle: '快捷指令 · 外观主题切换',
      },
      {
        kind: 'action',
        id: 'contribute',
        title: '打开开源共建 JSON 数据生成器',
        subtitle: '快捷指令 · 30秒生成 PR 专业数据',
      },
    ],
    [theme]
  );

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const out: SearchResult[] = [];

    // 空输入时优先展示「最近访问」+「快捷动作指令」（Raycast 经典体验）
    if (!q) {
      for (const r of recents.slice(0, 4)) {
        out.push({ kind: 'recent', item: r });
      }
      for (const a of quickActions) {
        out.push(a);
      }
      for (const h of searchMajorsByQuery('').slice(0, 6)) {
        out.push({ kind: 'major', item: h.major });
      }
      return out.slice(0, 14);
    }

    // 输入 `/` 前缀或匹配关键词时纳入快捷动作
    const actionQuery = q.startsWith('/') ? q.slice(1).trim() : q;
    for (const a of quickActions) {
      if (
        q.startsWith('/') ||
        `${a.title} ${a.subtitle}`.toLowerCase().includes(actionQuery)
      ) {
        out.push(a);
      }
    }

    const majorHits = searchMajorsByQuery(q);
    for (const h of majorHits.slice(0, 4)) {
      out.push({ kind: 'major', item: h.major, matchedAlias: h.matchedAlias });
    }

    for (const c of competitions) {
      if (
        `${c.name} ${c.shortName} ${c.organizer} ${c.tags.join(' ')}`
          .toLowerCase()
          .includes(q)
      ) {
        out.push({ kind: 'competition', item: c });
      }
    }

    for (const j of journals) {
      if (
        `${j.name} ${j.abbr} ${j.apcNote} ${j.indexing.join(' ')} ${j.tags.join(' ')}`
          .toLowerCase()
          .includes(q)
      ) {
        out.push({ kind: 'journal', item: j });
      }
    }

    for (const conf of conferences) {
      if (
        `${conf.name} ${conf.abbr} ${conf.rank} ${conf.tags.join(' ')}`
          .toLowerCase()
          .includes(q)
      ) {
        out.push({ kind: 'conference', item: conf });
      }
    }

    return out.slice(0, 18);
  }, [query, recents, quickActions, competitions, journals, conferences]);

  const handleActivate = (res: SearchResult) => {
    onClose();
    if (res.kind === 'recent') {
      if (res.item.kind === 'major') {
        onEnterMajor(res.item.id as MajorId);
      } else {
        const comp = competitions.find((c) => c.id === res.item.id);
        if (comp) onSelectCompetition(comp);
      }
    } else if (res.kind === 'action') {
      if (res.id === 'directory') onOpenDirectory();
      else if (res.id === 'guide') onOpenGuide();
      else if (res.id === 'theme') onToggleTheme();
      else if (res.id === 'contribute') onOpenContribute();
    } else if (res.kind === 'major') {
      onEnterMajor(res.item.id);
    } else if (res.kind === 'competition') {
      onSelectCompetition(res.item);
    } else {
      window.open(res.item.url, '_blank', 'noopener,noreferrer');
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(results.length - 1, i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault();
        handleActivate(results[selectedIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 pt-[11vh] px-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key="cmd-panel"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: 'spring', stiffness: 440, damping: 32 }}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0B0C10]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-zinc-100 px-4 py-3.5 dark:border-white/[0.08]">
              <Search className="h-4 w-4 text-indigo-500 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="搜专业直达、搜竞赛/免版面费期刊/会议，或输入 / 查看快捷指令..."
                className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-white"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[56vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="py-10 text-center text-xs text-zinc-400">
                  未找到匹配结果，试试搜“纺织工程”、“免版面费”、“蓝桥杯”或输入“/”
                </div>
              ) : (
                results.map((res, idx) => {
                  const active = idx === selectedIndex;
                  const itemKey =
                    res.kind === 'action'
                      ? `action-${res.id}`
                      : res.kind === 'recent'
                        ? `recent-${res.item.kind}-${res.item.id}`
                        : `${res.kind}-${res.item.id}`;

                  return (
                    <button
                      key={itemKey}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => handleActivate(res)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        active
                          ? 'bg-indigo-500/12 text-indigo-700 dark:bg-white/[0.08] dark:text-white'
                          : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {res.kind === 'recent' && (
                          <Clock className="h-4 w-4 shrink-0 text-zinc-400" />
                        )}
                        {res.kind === 'action' && res.id === 'directory' && (
                          <ShieldCheck className="h-4 w-4 shrink-0 text-indigo-500" />
                        )}
                        {res.kind === 'action' && res.id === 'guide' && (
                          <ListChecks className="h-4 w-4 shrink-0 text-emerald-500" />
                        )}
                        {res.kind === 'action' && res.id === 'theme' &&
                          (theme === 'light' ? (
                            <Moon className="h-4 w-4 shrink-0 text-violet-500" />
                          ) : (
                            <Sun className="h-4 w-4 shrink-0 text-amber-400" />
                          ))}
                        {res.kind === 'action' && res.id === 'contribute' && (
                          <GitPullRequest className="h-4 w-4 shrink-0 text-sky-500" />
                        )}
                        {res.kind === 'major' && (
                          <Layers
                            className="h-4 w-4 shrink-0"
                            style={{ color: res.item.accentColor }}
                          />
                        )}
                        {res.kind === 'competition' && (
                          <Trophy className="h-4 w-4 shrink-0 text-indigo-500" />
                        )}
                        {res.kind === 'journal' && (
                          <BookOpen className="h-4 w-4 shrink-0 text-emerald-500" />
                        )}
                        {res.kind === 'conference' && (
                          <CalendarClock className="h-4 w-4 shrink-0 text-violet-500" />
                        )}

                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">
                            {res.kind === 'recent'
                              ? res.item.label
                              : res.kind === 'action'
                                ? res.title
                                : res.item.name}
                          </div>
                          <div className="truncate text-[11px] text-zinc-400">
                            {res.kind === 'recent' &&
                              `最近访问 · ${res.item.kind === 'major' ? '专业专属主页' : '学科竞赛攻略'}`}
                            {res.kind === 'action' && res.subtitle}
                            {res.kind === 'major' &&
                              `专业专属主页${res.matchedAlias ? ` · 匹配别名「${res.matchedAlias}」` : ''} · ${res.item.tagline}`}
                            {res.kind === 'competition' &&
                              `竞赛 · ${res.item.level} · 截止 ${res.item.registrationDeadline}`}
                            {res.kind === 'journal' &&
                              `期刊 · ${res.item.isFree ? '✅ 免版面费' : '常规/OA'} · ${res.item.indexing.join(' / ')}`}
                            {res.kind === 'conference' &&
                              `会议 · ${res.item.rank} · 截稿 ${res.item.paperDeadline}`}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 opacity-40" />
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-zinc-100 bg-zinc-50/70 px-4 py-2 text-[11px] text-zinc-400 dark:border-white/[0.06] dark:bg-white/[0.02]">
              <span>↑↓ 选择 · Enter 直达 · / 快捷指令 · Esc 关闭</span>
              <span>WenYuan Raycast Command</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
