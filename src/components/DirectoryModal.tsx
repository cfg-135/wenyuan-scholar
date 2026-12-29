import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, ShieldCheck, Sparkles, X } from 'lucide-react';
import {
  OFFICIAL_OBSERVATION_34,
  OFFICIAL_WHITELIST_84,
} from '../data/officialDirectory';

interface DirectoryModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToCompetition: (compId: string) => void;
}

export function DirectoryModal({
  open,
  onClose,
  onJumpToCompetition,
}: DirectoryModalProps) {
  const [tab, setTab] = useState<'whitelist_84' | 'observation_34'>('whitelist_84');
  const [query, setQuery] = useState('');

  const list = tab === 'whitelist_84' ? OFFICIAL_WHITELIST_84 : OFFICIAL_OBSERVATION_34;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        String(item.index) === q
    );
  }, [list, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="dir-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/55 p-0 sm:p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="flex max-h-[90dvh] sm:max-h-[86vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl sm:rounded-2xl border-t sm:border border-zinc-200 bg-white pb-[env(safe-area-inset-bottom)] sm:pb-0 shadow-2xl dark:border-white/10 dark:bg-[#0B0C10]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-center pt-2.5 pb-0.5 sm:hidden">
              <span className="h-1.5 w-11 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            </div>
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-100 px-6 py-4 dark:border-white/[0.06]">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              Official CAHE Directory Reference
            </div>
            <h2 className="mt-1 text-lg font-bold text-zinc-900 dark:text-white">
              教育部高教学会《84 项竞赛目录 + 34 项观察与行业目录》速查
            </h2>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              快速核对赛事是否在国家级权威目录内；带「查看攻略」的条目可直接点开本站深度详情抽屉
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭目录弹窗"
            className="rounded-xl p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 bg-zinc-50/70 px-6 py-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
          <div className="inline-flex rounded-xl border border-zinc-200 bg-white p-0.5 text-xs dark:border-white/10 dark:bg-[#050507]">
            <button
              type="button"
              onClick={() => setTab('whitelist_84')}
              className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                tab === 'whitelist_84'
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              竞赛白名单目录 ({OFFICIAL_WHITELIST_84.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('observation_34')}
              className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                tab === 'observation_34'
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              观察与行业权威目录 ({OFFICIAL_OBSERVATION_34.length})
            </button>
          </div>

          <div className="relative flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜赛事名、编号或学科类别..."
              className="w-full rounded-xl border border-zinc-200 bg-white py-1.5 pl-8 pr-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#050507] dark:text-white"
            />
          </div>
        </div>

        {/* Scrollable Numbered List */}
        <div className="flex-1 overflow-y-auto divide-y divide-zinc-100 dark:divide-white/[0.05]">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-xs text-zinc-400">
              未在该目录中检索到「{query}」，可切换另一目录或以本校教务处最新认定表为准
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={`${item.catalog}-${item.index}`}
                className="flex items-center justify-between gap-3 px-6 py-3 text-xs hover:bg-zinc-50/80 dark:hover:bg-white/[0.025]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-6 w-8 shrink-0 items-center justify-center rounded-md bg-zinc-100 font-mono text-[11px] font-bold text-zinc-600 dark:bg-white/[0.06] dark:text-zinc-400">
                    {String(item.index).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-medium text-zinc-900 dark:text-zinc-100">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-zinc-400">{item.category}</div>
                  </div>
                </div>

                {item.matchedCompetitionId ? (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToCompetition(item.matchedCompetitionId!);
                    }}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-indigo-500/10 px-2.5 py-1 text-[11px] font-semibold text-indigo-600 transition hover:bg-indigo-500/20 dark:text-indigo-300"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>查看攻略</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                ) : (
                  <span className="shrink-0 font-mono text-[10px] text-zinc-400">
                    官方收录
                  </span>
                )}
              </div>
            ))
          )}
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
