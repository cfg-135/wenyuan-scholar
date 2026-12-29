import { useMemo, useState } from 'react';
import { ArrowUpRight, Clock, ShieldCheck } from 'lucide-react';
import type { Competition } from '../types/academic';
import { computeDDL } from '../utils/ddlEngine';

interface TimelineViewProps {
  competitions: Competition[];
  onSelectDetail: (comp: Competition) => void;
}

const MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export function TimelineView({ competitions, onSelectDetail }: TimelineViewProps) {
  const currentMonth = new Date().getMonth() + 1;
  const [selectedMonth, setSelectedMonth] = useState<number>(currentMonth);

  const monthCounts = useMemo(() => {
    const map: Record<number, number> = {};
    for (const m of MONTHS) {
      map[m] = competitions.filter((c) => c.typicalMonths.includes(m)).length;
    }
    return map;
  }, [competitions]);

  const activeMonthComps = useMemo(() => {
    return competitions
      .filter((c) => c.typicalMonths.includes(selectedMonth))
      .map((comp) => ({ comp, ddl: computeDDL(comp.registrationDeadline) }))
      .sort((a, b) => a.ddl.totalHours - b.ddl.totalHours);
  }, [competitions, selectedMonth]);

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-editorial dark:border-white/[0.08] dark:bg-[#0B0C10]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 px-4 sm:px-5 py-3.5 dark:border-white/[0.06]">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
            全年 12 个月竞赛备赛时间轴
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            <span className="md:hidden">点击月份胶囊查看当月活跃竞赛，点击卡片直达备赛攻略</span>
            <span className="hidden md:inline">色块代表常年报名、校省赛与总决赛核心月份，点击任意行滑出完整攻略</span>
          </p>
        </div>
        <div className="hidden md:flex items-center gap-3 text-[11px] text-zinc-500 dark:text-zinc-400 shrink-0">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-indigo-500" />
            教育部白名单
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-violet-500/80" />
            行业/国际顶赛
          </span>
        </div>
      </div>

      {/* Mobile Exclusive: 1–12 Month Pill Picker + Single-Column Active Cards */}
      <div className="md:hidden">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-zinc-100 bg-zinc-50/70 px-3.5 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
          {MONTHS.map((m) => {
            const isSelected = m === selectedMonth;
            const count = monthCounts[m] ?? 0;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setSelectedMonth(m)}
                className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-xs font-semibold transition ${
                  isSelected
                    ? 'bg-zinc-900 text-white shadow-xs dark:bg-indigo-600'
                    : 'border border-zinc-200/80 bg-white text-zinc-600 dark:border-white/10 dark:bg-[#0F1118] dark:text-zinc-300'
                }`}
              >
                <span>{m}月</span>
                <span
                  className={`rounded-md px-1 text-[10px] ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-zinc-100 text-zinc-400 dark:bg-white/10'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="divide-y divide-zinc-100 dark:divide-white/[0.06]">
          {activeMonthComps.length === 0 ? (
            <div className="px-4 py-10 text-center text-xs text-zinc-400">
              {selectedMonth} 月暂无常规活跃赛事，可切换其他月份查看
            </div>
          ) : (
            activeMonthComps.map(({ comp, ddl }) => (
              <button
                key={comp.id}
                type="button"
                onClick={() => onSelectDetail(comp)}
                className="flex w-full items-start justify-between gap-3 px-4 py-3.5 text-left transition active:bg-zinc-50 dark:active:bg-white/[0.03]"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-[11px]">
                    {comp.isWhitelist && (
                      <span className="inline-flex items-center gap-0.5 rounded bg-indigo-500/10 px-1.5 py-0.5 font-semibold text-indigo-600 dark:text-indigo-300">
                        <ShieldCheck className="h-3 w-3" />
                        白名单
                      </span>
                    )}
                    <span className="text-zinc-400">{comp.level}</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-snug">
                    {comp.name}
                  </div>
                  <div className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-1">
                    {comp.competitionTime}
                  </div>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1 font-mono">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                    <Clock className="h-3 w-3" />
                    {ddl.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Desktop (>= 768px): 100% Preserved 12-Column Gantt Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr className="border-b border-zinc-100 bg-zinc-50/70 text-[11px] font-medium text-zinc-500 dark:border-white/[0.06] dark:bg-white/[0.02] dark:text-zinc-400">
              <th className="sticky left-0 z-10 w-60 bg-zinc-50 px-4 py-2.5 dark:bg-[#0E1016]">
                竞赛简称
              </th>
              {MONTHS.map((m) => (
                <th
                  key={m}
                  className={`px-2 py-2.5 text-center font-mono ${
                    m === currentMonth
                      ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300'
                      : ''
                  }`}
                >
                  {m}月
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 text-xs dark:divide-white/[0.05]">
            {competitions.map((comp) => (
              <tr
                key={comp.id}
                onClick={() => onSelectDetail(comp)}
                className="group cursor-pointer hover:bg-zinc-50/80 dark:hover:bg-white/[0.03]"
              >
                <td className="sticky left-0 z-10 bg-white px-4 py-2.5 group-hover:bg-zinc-50 dark:bg-[#0B0C10] dark:group-hover:bg-[#11131A]">
                  <div className="flex items-center gap-1.5">
                    {comp.isWhitelist && (
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
                    )}
                    <span className="font-medium text-zinc-800 group-hover:text-indigo-600 dark:text-zinc-200 dark:group-hover:text-white truncate max-w-[200px]">
                      {comp.shortName}
                    </span>
                  </div>
                </td>
                {MONTHS.map((m) => {
                  const active = comp.typicalMonths.includes(m);
                  return (
                    <td
                      key={m}
                      className={`px-1.5 py-2.5 text-center ${
                        m === currentMonth ? 'bg-indigo-500/[0.05]' : ''
                      }`}
                    >
                      {active ? (
                        <div
                          className={`mx-auto h-4 w-full rounded-sm ${
                            comp.isWhitelist ? 'bg-indigo-500/85' : 'bg-violet-500/75'
                          }`}
                          title={`${comp.shortName} · ${m}月活跃`}
                        />
                      ) : (
                        <div className="mx-auto h-1 w-1 rounded-full bg-zinc-200 dark:bg-white/10" />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
