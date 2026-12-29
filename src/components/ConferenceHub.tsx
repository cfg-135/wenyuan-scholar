import { useMemo } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  CalendarPlus,
  MapPin,
} from 'lucide-react';
import type { Conference, SavedItem } from '../types/academic';
import { computeDDL } from '../utils/ddlEngine';
import { downloadICSFile } from '../utils/icsExporter';

interface ConferenceHubProps {
  conferences: Conference[];
  savedMap: Record<string, SavedItem>;
  onToggleSave: (conf: Conference) => void;
}

/**
 * 仿 Linear Issues × CCFDDL 极客水平流列表，高信息密度且零视觉杂乱
 */
export function ConferenceHub({
  conferences,
  savedMap,
  onToggleSave,
}: ConferenceHubProps) {
  const enriched = useMemo(() => {
    return conferences
      .map((conf) => ({
        conf,
        paperDDL: computeDDL(conf.paperDeadline),
        abstractDDL: conf.abstractDeadline ? computeDDL(conf.abstractDeadline) : null,
      }))
      .sort((a, b) => a.paperDDL.totalHours - b.paperDDL.totalHours);
  }, [conferences]);

  if (enriched.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-300 py-12 text-center text-xs text-zinc-400 dark:border-white/15">
        该专业暂无单独收录的学术会议，欢迎通过“开源共建”补充
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200/85 bg-white divide-y divide-zinc-100 dark:border-white/[0.08] dark:bg-[#0B0C10] dark:divide-white/[0.06]">
      {enriched.map(({ conf, paperDDL, abstractDDL }) => {
        const isSaved = Boolean(savedMap[`conference:${conf.id}`]);
        const ddlColor =
          paperDDL.status === 'urgent'
            ? 'text-rose-600 dark:text-rose-400'
            : paperDDL.status === 'upcoming'
              ? 'text-amber-600 dark:text-amber-400'
              : 'text-emerald-600 dark:text-emerald-400';

        return (
          <div
            key={conf.id}
            className="group flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-5 py-4 transition hover:bg-zinc-50/80 dark:hover:bg-white/[0.025]"
          >
            {/* Left Identity */}
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-violet-500/15 px-2 py-0.5 font-mono text-xs font-bold text-violet-700 dark:text-violet-300">
                  {conf.abbr}
                </span>
                <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {conf.rank}
                </span>
                <span className="text-zinc-300 dark:text-zinc-700">·</span>
                <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
                  <MapPin className="h-3 w-3" />
                  {conf.location} · {conf.conferenceDate}
                </span>
              </div>

              <h3 className="text-[15px] font-semibold text-zinc-900 dark:text-zinc-100">
                {conf.name}
              </h3>

              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {conf.feeNote}
              </p>
            </div>

            {/* Right Monospace Countdown & Quiet Actions */}
            <div className="flex items-center justify-between lg:justify-end gap-5 shrink-0">
              <div className="text-left lg:text-right font-mono">
                <div className={`text-sm font-bold ${ddlColor}`}>
                  {paperDDL.label}
                </div>
                <div className="text-[11px] text-zinc-400">
                  截稿 {paperDDL.effectiveDateStr}
                  {abstractDDL && ` · 摘要 ${abstractDDL.effectiveDateStr}`}
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onToggleSave(conf)}
                  title={isSaved ? '取消关注' : '加入清单'}
                  className={`rounded-lg p-1.5 transition ${
                    isSaved
                      ? 'bg-violet-500/15 text-violet-600 dark:text-violet-300'
                      : 'text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/[0.08] dark:hover:text-white'
                  }`}
                >
                  <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    downloadICSFile(
                      [
                        {
                          uid: conf.id,
                          title: `[会议截稿] ${conf.abbr} (${conf.rank})`,
                          dateStr: paperDDL.effectiveDateStr,
                          description: `${conf.name}\n地点：${conf.location}\n官网：${conf.url}`,
                          url: conf.url,
                          location: conf.location,
                        },
                      ],
                      `${conf.abbr}-DDL.ics`
                    )
                  }
                  title="导出 .ics 日历提醒"
                  className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/[0.08] dark:hover:text-white"
                >
                  <CalendarPlus className="h-4 w-4" />
                </button>

                <a
                  href={conf.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/[0.08] dark:hover:text-white"
                >
                  <span>CFP</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
