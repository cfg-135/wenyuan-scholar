import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Gem,
  Sparkles,
} from 'lucide-react';
import type { FeeType, Journal, SavedItem } from '../types/academic';
import { SpotlightCard } from './SpotlightCard';

interface JournalHubProps {
  journals: Journal[];
  savedMap: Record<string, SavedItem>;
  onToggleSave: (journal: Journal) => void;
  freeOnlyPreset?: boolean;
}

const FEE_META: Record<FeeType, { label: string; badge: string; glow: string }> = {
  diamond_oa: {
    label: '💎 钻石 OA · 双向全免费',
    badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    glow: '16, 185, 129',
  },
  free_subscription: {
    label: '传统订阅 · 免版面费',
    badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    glow: '16, 185, 129',
  },
  hybrid_free: {
    label: '混合刊 · 选非OA免费',
    badge: 'bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/25',
    glow: '20, 184, 166',
  },
  low_fee: {
    label: '国内核心 · 低费/可报销',
    badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
    glow: '245, 158, 11',
  },
  paid_oa: {
    label: '收费 OA · 高APC避坑',
    badge: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25',
    glow: '244, 63, 94',
  },
};

export function JournalHub({
  journals,
  savedMap,
  onToggleSave,
  freeOnlyPreset = false,
}: JournalHubProps) {
  const [freeOnly, setFreeOnly] = useState(freeOnlyPreset);
  const [undergradOnly, setUndergradOnly] = useState(false);

  const filtered = useMemo(() => {
    return journals.filter((j) => {
      if (freeOnly && !j.isFree) return false;
      if (undergradOnly && !j.undergradFriendly) return false;
      return true;
    });
  }, [journals, freeOnly, undergradOnly]);

  const freeCount = useMemo(() => journals.filter((j) => j.isFree).length, [journals]);

  return (
    <div className="space-y-5">
      {/* Sleek Minimal Free-APC Control Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.05] px-5 py-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <Gem className="h-3.5 w-3.5" />
            <span>免版面费透明指引 · 本专业含 {freeCount} 本 0 元发表期刊</span>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            传统订阅（Subscription）与钻石 OA 均无需支付版面费；已标红高价纯 OA 期刊帮你避坑。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setUndergradOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
              undergradOnly
                ? 'border-indigo-500/40 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                : 'border-zinc-200/80 bg-white text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>本科生友好</span>
          </button>

          <button
            type="button"
            onClick={() => setFreeOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              freeOnly
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                : 'border border-emerald-500/40 bg-white text-emerald-700 hover:bg-emerald-50 dark:bg-[#0B0C10] dark:text-emerald-300 dark:hover:bg-emerald-500/10'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>{freeOnly ? '已开启：仅看免版面费' : '一键仅看免版面费期刊'}</span>
          </button>
        </div>
      </div>

      {/* Minimalist 2-Column Journal Spotlight Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 py-12 text-center text-xs text-zinc-400 dark:border-white/15">
          当前筛选下暂无期刊，可取消“本科生友好”或关闭免版面费限制查看全部
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((journal) => {
            const meta = FEE_META[journal.feeType];
            const isSaved = Boolean(savedMap[`journal:${journal.id}`]);

            return (
              <SpotlightCard
                key={journal.id}
                glowRgb={meta.glow}
                className="p-5 flex flex-col justify-between"
              >
                <div>
                  {/* Top Meta Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 text-[11px] font-semibold ${meta.badge}`}
                    >
                      {meta.label}
                    </span>

                    <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      <span>{journal.indexing[0]}</span>
                      {journal.impactFactor && (
                        <>
                          <span className="text-zinc-300 dark:text-zinc-700">·</span>
                          <span className="font-semibold text-zinc-900 dark:text-white">
                            IF {journal.impactFactor}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="mt-3 text-base font-semibold text-zinc-900 dark:text-white leading-snug">
                    {journal.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {journal.abbr} · {journal.publisher}
                  </p>

                  {/* Transparent APC Note */}
                  <div
                    className={`mt-3.5 flex items-start gap-2 rounded-xl border px-3 py-2.5 text-xs leading-relaxed ${
                      journal.feeType === 'paid_oa'
                        ? 'border-rose-500/20 bg-rose-500/[0.06] text-rose-700 dark:text-rose-300'
                        : 'border-zinc-200/70 bg-zinc-50/70 text-zinc-600 dark:border-white/[0.06] dark:bg-white/[0.025] dark:text-zinc-300'
                    }`}
                  >
                    {journal.feeType === 'paid_oa' ? (
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    )}
                    <span>{journal.apcNote}</span>
                  </div>
                </div>

                {/* Clean Footer */}
                <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs dark:border-white/[0.06]">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-400">
                    <Clock className="h-3.5 w-3.5" />
                    审稿 {journal.reviewCycle}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleSave(journal)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                        isSaved
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-white/[0.06]'
                      }`}
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      <span>{isSaved ? '已收藏' : '收藏'}</span>
                    </button>

                    <a
                      href={journal.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold text-zinc-900 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/[0.08]"
                    >
                      <span>投稿官网</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
