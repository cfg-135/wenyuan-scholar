import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bookmark,
  CalendarDays,
  CalendarPlus,
  Cpu,
  FlaskConical,
  LayoutGrid,
  List,
  Plane,
  Search,
  ShieldCheck,
  Shirt,
  Trophy,
  Wrench,
} from 'lucide-react';
import type { Competition, MajorId, SavedItem } from '../types/academic';
import { MAJOR_MAP } from '../data/majors';
import { computeDDL } from '../utils/ddlEngine';
import { downloadICSFile } from '../utils/icsExporter';
import { SpotlightCard } from './SpotlightCard';
import { TimelineView } from './TimelineView';

interface CompetitionHubProps {
  competitions: Competition[];
  majorGlowRgb?: string;
  showScopeToggle?: boolean;
  savedMap: Record<string, SavedItem>;
  onToggleSave: (comp: Competition) => void;
  onSelectDetail: (comp: Competition) => void;
  onNotify?: (msg: string) => void;
}

const DOMAIN_ICONS: Record<MajorId, typeof Trophy> = {
  general: Trophy,
  textile: Shirt,
  cs: Cpu,
  chem_mat: FlaskConical,
  aero: Plane,
  ee_me: Wrench,
};

const VIEW_TABS: { id: 'grid' | 'list' | 'timeline'; label: string; icon: typeof LayoutGrid }[] = [
  { id: 'grid', label: '精简大卡', icon: LayoutGrid },
  { id: 'list', label: '极客列表', icon: List },
  { id: 'timeline', label: '12月时间轴', icon: CalendarDays },
];

export function CompetitionHub({
  competitions,
  majorGlowRgb = '79, 70, 229',
  showScopeToggle = true,
  savedMap,
  onToggleSave,
  onSelectDetail,
  onNotify,
}: CompetitionHubProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'timeline'>('grid');
  const [query, setQuery] = useState('');
  const [scopeFilter, setScopeFilter] = useState<'all' | 'major_only' | 'whitelist'>('all');

  const enriched = useMemo(() => {
    const q = query.trim().toLowerCase();
    return competitions
      .filter((comp) => {
        if (scopeFilter === 'major_only' && comp.scope !== 'major') return false;
        if (scopeFilter === 'whitelist' && !comp.isWhitelist) return false;
        if (q) {
          const hay = `${comp.name} ${comp.shortName} ${comp.organizer} ${comp.summary} ${comp.tags.join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .map((comp) => ({
        comp,
        ddl: computeDDL(comp.registrationDeadline),
      }))
      .sort((a, b) => a.ddl.totalHours - b.ddl.totalHours);
  }, [competitions, scopeFilter, query]);

  const handleExportSingleICS = (comp: Competition, effectiveDateStr: string) => {
    downloadICSFile(
      [
        {
          uid: comp.id,
          title: `[竞赛DDL] ${comp.name} 报名截止`,
          dateStr: effectiveDateStr,
          description: `${comp.summary}\n主办方：${comp.organizer}\n官网：${comp.url}`,
          url: comp.url,
        },
      ],
      `${comp.shortName}-DDL.ics`
    );
    onNotify?.(`已导出「${comp.shortName}」日历提醒 (.ics)`);
  };

  return (
    <div className="space-y-5">
      {/* Minimal Single-Row Toolbar + Framer Motion Three-View Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="在本专业竞赛中筛选..."
              className="w-full rounded-xl border border-zinc-200/90 bg-white py-1.5 pl-8 pr-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-[#0B0C10] dark:text-white"
            />
          </div>

          <div className="inline-flex items-center rounded-xl border border-zinc-200/80 bg-zinc-100/70 p-0.5 text-xs dark:border-white/[0.08] dark:bg-white/[0.03]">
            <button
              type="button"
              onClick={() => setScopeFilter('all')}
              className={`rounded-lg px-2.5 py-1 font-medium transition ${
                scopeFilter === 'all'
                  ? 'bg-white text-zinc-900 shadow-2xs dark:bg-white/12 dark:text-white'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              全部 ({competitions.length})
            </button>
            {showScopeToggle && (
              <button
                type="button"
                onClick={() => setScopeFilter('major_only')}
                className={`rounded-lg px-2.5 py-1 font-medium transition ${
                  scopeFilter === 'major_only'
                    ? 'bg-white text-zinc-900 shadow-2xs dark:bg-white/12 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                仅本专业专项
              </button>
            )}
            <button
              type="button"
              onClick={() => setScopeFilter('whitelist')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-medium transition ${
                scopeFilter === 'whitelist'
                  ? 'bg-white text-zinc-900 shadow-2xs dark:bg-white/12 dark:text-white'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              <ShieldCheck className="h-3 w-3" />
              仅白名单
            </button>
          </div>
        </div>

        {/* Framer Motion Sliding Three-View Switcher */}
        <div className="relative inline-flex self-start lg:self-auto rounded-xl border border-zinc-200/80 bg-zinc-100/70 p-0.5 text-xs dark:border-white/[0.08] dark:bg-white/[0.03]">
          {VIEW_TABS.map((vt) => {
            const TabIcon = vt.icon;
            const active = viewMode === vt.id;
            return (
              <button
                key={vt.id}
                type="button"
                onClick={() => setViewMode(vt.id)}
                className={`relative z-10 inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-medium transition-colors ${
                  active
                    ? 'text-zinc-950 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="comp-view-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-white shadow-2xs dark:bg-white/12"
                  />
                )}
                <TabIcon className="h-3.5 w-3.5" />
                <span>{vt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Area */}
      {enriched.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 py-14 text-center text-xs text-zinc-400 dark:border-white/15">
          暂无匹配竞赛，试试清空搜索词或切换为“全部”
        </div>
      ) : viewMode === 'timeline' ? (
        <TimelineView
          competitions={enriched.map((e) => e.comp)}
          onSelectDetail={onSelectDetail}
        />
      ) : viewMode === 'list' ? (
        /* High-Density Linear Geek List View */
        <div className="overflow-hidden rounded-2xl border border-zinc-200/85 bg-white shadow-editorial divide-y divide-zinc-100 dark:border-white/[0.08] dark:bg-[#0B0C10] dark:divide-white/[0.06]">
          {enriched.map(({ comp, ddl }) => {
            const isSaved = Boolean(savedMap[`competition:${comp.id}`]);
            const primaryMajor = MAJOR_MAP[comp.majors[0]];
            const DomainIcon = DOMAIN_ICONS[comp.majors[0]] ?? Trophy;
            const ddlColor =
              ddl.status === 'urgent'
                ? 'text-rose-600 dark:text-rose-400'
                : ddl.status === 'upcoming'
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-emerald-600 dark:text-emerald-400';

            return (
              <div
                key={comp.id}
                onClick={() => onSelectDetail(comp)}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 transition cursor-pointer hover:bg-zinc-50/90 dark:hover:bg-white/[0.025]"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-black/[0.05] dark:border-white/[0.08]"
                    style={{
                      backgroundColor: `rgba(${primaryMajor?.glowRgb ?? majorGlowRgb}, 0.1)`,
                      color: primaryMajor?.accentColor ?? '#4f46e5',
                    }}
                  >
                    <DomainIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="truncate text-sm font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-white">
                        {comp.name}
                      </span>
                      {comp.isWhitelist && (
                        <span className="inline-flex items-center gap-0.5 rounded bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-600 dark:text-indigo-300">
                          <ShieldCheck className="h-3 w-3" />
                          白名单
                        </span>
                      )}
                      <span className="text-[11px] text-zinc-400">{comp.level}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                      {comp.summary}
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-center justify-between sm:justify-end gap-4 shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="text-left sm:text-right font-mono">
                    <div className={`text-xs font-bold ${ddlColor}`}>{ddl.label}</div>
                    <div className="text-[10px] text-zinc-400">{ddl.effectiveDateStr}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onToggleSave(comp)}
                      title={isSaved ? '移出清单' : '加入清单'}
                      className={`rounded-lg p-1.5 transition ${
                        isSaved
                          ? 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                          : 'text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/[0.08]'
                      }`}
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleExportSingleICS(comp, ddl.effectiveDateStr)}
                      title="导出 .ics"
                      className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/[0.08]"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={comp.url}
                      target="_blank"
                      rel="noreferrer"
                      title="官网"
                      className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/[0.08]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* V3 Architectural Minimalist Cards with 40px Domain Icon Anchor */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {enriched.map(({ comp, ddl }) => {
            const isSaved = Boolean(savedMap[`competition:${comp.id}`]);
            const primaryMajor = MAJOR_MAP[comp.majors[0]];
            const DomainIcon = DOMAIN_ICONS[comp.majors[0]] ?? Trophy;
            const ddlColor =
              ddl.status === 'urgent'
                ? 'text-rose-600 dark:text-rose-400'
                : ddl.status === 'upcoming'
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-emerald-600 dark:text-emerald-400';
            const dotColor =
              ddl.status === 'urgent'
                ? 'bg-rose-500'
                : ddl.status === 'upcoming'
                  ? 'bg-amber-500'
                  : 'bg-emerald-500';

            return (
              <SpotlightCard
                key={comp.id}
                glowRgb={primaryMajor?.glowRgb ?? majorGlowRgb}
                onClick={() => onSelectDetail(comp)}
                className="p-5 flex flex-col justify-between"
              >
                <div>
                  {/* Layer 1: 40px Icon Anchor + Quiet Meta & Live Countdown */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/[0.05] dark:border-white/[0.08]"
                        style={{
                          backgroundColor: `rgba(${primaryMajor?.glowRgb ?? majorGlowRgb}, 0.1)`,
                          color: primaryMajor?.accentColor ?? '#4f46e5',
                        }}
                      >
                        <DomainIcon className="h-[18px] w-[18px]" />
                      </div>
                      <div className="text-[11px] leading-tight">
                        {comp.isWhitelist ? (
                          <div className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400">
                            <ShieldCheck className="h-3 w-3" />
                            教育部白名单
                          </div>
                        ) : (
                          <div className="font-semibold text-zinc-600 dark:text-zinc-300">
                            行业权威顶赛
                          </div>
                        )}
                        <div className="mt-0.5 text-zinc-400">
                          {comp.level} · {comp.difficulty}
                        </div>
                      </div>
                    </div>

                    <span className={`shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-bold ${ddlColor}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
                      {ddl.label}
                    </span>
                  </div>

                  {/* Layer 2: Crisp Title & 2-Line Summary */}
                  <h3 className="mt-3.5 text-[15px] font-bold leading-snug text-zinc-950 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-white transition-colors">
                    {comp.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 line-clamp-2">
                    {comp.summary}
                  </p>
                </div>

                {/* Layer 3: Equal-Height Aligned Footer */}
                <div
                  className="mt-5 flex items-center justify-between gap-2 border-t border-zinc-100 pt-3.5 text-[11px] dark:border-white/[0.06]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="truncate font-mono text-zinc-400 dark:text-zinc-500">
                    DDL {ddl.effectiveDateStr}
                  </span>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onToggleSave(comp)}
                      title={isSaved ? '移出我的清单' : '加入我的清单'}
                      className={`rounded-lg p-1.5 transition ${
                        isSaved
                          ? 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                          : 'text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/[0.08] dark:hover:text-white'
                      }`}
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleExportSingleICS(comp, ddl.effectiveDateStr)}
                      title="导出 .ics 日历提醒"
                      className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/[0.08] dark:hover:text-white"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" />
                    </button>

                    <a
                      href={comp.url}
                      target="_blank"
                      rel="noreferrer"
                      title="访问官网"
                      className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/[0.08] dark:hover:text-white"
                    >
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
