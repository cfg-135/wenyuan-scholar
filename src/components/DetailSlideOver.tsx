import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bookmark,
  CalendarClock,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  Lightbulb,
  Link2,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import type { Competition, MajorId } from '../types/academic';
import { MAJOR_MAP } from '../data/majors';
import { computeDDL } from '../utils/ddlEngine';
import { downloadICSFile } from '../utils/icsExporter';
import { buildReversePrepPlan } from '../utils/prepPlanner';
import { buildRouteHash } from '../utils/deepLink';
import { useMediaQuery } from '../hooks/useMediaQuery';

interface DetailSlideOverProps {
  competition: Competition | null;
  activeMajorId: MajorId | null;
  isSaved: boolean;
  onToggleSave: (comp: Competition) => void;
  onSelectMajor: (majorId: MajorId) => void;
  onClose: () => void;
  onNotify?: (msg: string) => void;
}

/**
 * Linear 风格右侧物理弹簧滑出详情抽屉：
 * 内嵌 5 阶段倒推备赛计算器 + 一键复制本赛事深度直达链接 + 适配专业一键跳转
 */
export function DetailSlideOver({
  competition,
  activeMajorId,
  isSaved,
  onToggleSave,
  onSelectMajor,
  onClose,
  onNotify,
}: DetailSlideOverProps) {
  const [customDeadline, setCustomDeadline] = useState('');
  const [copiedDeepLink, setCopiedDeepLink] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 768px)');

  useEffect(() => {
    if (competition) {
      setCustomDeadline(computeDDL(competition.registrationDeadline).effectiveDateStr);
      setCopiedDeepLink(false);
    }
  }, [competition]);

  useEffect(() => {
    if (!competition) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [competition, onClose]);

  const prepStages = useMemo(
    () => (customDeadline ? buildReversePrepPlan(customDeadline) : []),
    [customDeadline]
  );

  const ddl = competition ? computeDDL(competition.registrationDeadline) : null;

  const ddlTone =
    ddl?.status === 'urgent'
      ? 'text-rose-700 dark:text-rose-300 bg-rose-500/[0.08] border-rose-500/25'
      : ddl?.status === 'upcoming'
        ? 'text-amber-700 dark:text-amber-300 bg-amber-500/[0.08] border-amber-500/25'
        : 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/[0.08] border-emerald-500/25';

  const handleCopyDeepLink = () => {
    if (!competition) return;
    const targetMajor = activeMajorId ?? competition.majors[0] ?? null;
    const hash = buildRouteHash({ majorId: targetMajor, compId: competition.id });
    const fullUrl = `${window.location.origin}${window.location.pathname}${hash}`;
    navigator.clipboard?.writeText(fullUrl).then(() => {
      setCopiedDeepLink(true);
      onNotify?.(`已复制「${competition.shortName}」直达分享链接`);
      setTimeout(() => setCopiedDeepLink(false), 2000);
    });
  };

  return (
    <AnimatePresence>
      {competition && ddl && (
        <motion.div
          key="detail-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] flex items-end md:items-stretch md:justify-end bg-black/55 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.aside
            key={`${competition.id}-${isDesktop ? 'd' : 'm'}`}
            initial={isDesktop ? { x: '100%' } : { y: '100%' }}
            animate={isDesktop ? { x: 0 } : { y: 0 }}
            exit={isDesktop ? { x: '100%' } : { y: '100%' }}
            drag={isDesktop ? false : 'y'}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.35 }}
            onDragEnd={(_, info) => {
              if (!isDesktop && (info.offset.y > 100 || info.velocity.y > 500)) {
                onClose();
              }
            }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            className="relative flex w-full flex-col bg-white shadow-2xl dark:bg-[#0A0B0F] max-h-[88dvh] rounded-t-3xl border-t border-zinc-200 pb-[env(safe-area-inset-bottom)] dark:border-white/[0.09] md:h-full md:max-h-none md:max-w-xl md:rounded-none md:border-t-0 md:border-l md:pb-0"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Bottom Sheet Grabber */}
            <div className="flex justify-center pt-2.5 pb-1 md:hidden cursor-grab active:cursor-grabbing">
              <span className="h-1.5 w-11 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            </div>
            {/* Top Action Bar */}
            <div className="flex items-center justify-between gap-2 border-b border-zinc-100 px-6 py-4 dark:border-white/[0.06]">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {competition.isWhitelist && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-indigo-500/12 px-2 py-0.5 font-semibold text-indigo-600 dark:text-indigo-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    教育部84项白名单
                  </span>
                )}
                <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-medium text-zinc-600 dark:bg-white/[0.06] dark:text-zinc-300">
                  {competition.level}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyDeepLink}
                  className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-[11px] font-medium text-zinc-600 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:text-white"
                >
                  {copiedDeepLink ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Link2 className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedDeepLink ? '已复制链接' : '复制直达链接'}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="关闭详情抽屉"
                  className="rounded-xl p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Inspector Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white leading-snug">
                  {competition.name}
                </h2>
                <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                  主办单位：{competition.organizer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {competition.summary}
                </p>
              </div>

              {/* Live Countdown Strip */}
              <div className={`flex items-center justify-between rounded-2xl border p-4 ${ddlTone}`}>
                <div>
                  <div className="text-[11px] font-medium opacity-80">
                    报名截止倒计时 {ddl.rolledOver && '（下届预计周期）'}
                  </div>
                  <div className="mt-0.5 font-mono text-lg font-bold">{ddl.label}</div>
                </div>
                <div className="text-right font-mono">
                  <div className="text-[11px] opacity-75">参考日期</div>
                  <div className="inline-flex items-center gap-1 text-sm font-semibold">
                    <Clock className="h-3.5 w-3.5" />
                    {ddl.effectiveDateStr}
                  </div>
                </div>
              </div>

              {/* Interactive 5-Stage Reverse Prep Calculator */}
              <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-4 dark:border-indigo-500/25 dark:bg-indigo-500/[0.06]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                    <CalendarClock className="h-4 w-4" />
                    <span>按自己的交件日倒推 · 5 阶段备赛计算器</span>
                  </div>
                  <label className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                    <span>目标交件日:</span>
                    <input
                      type="date"
                      aria-label="自定义目标交件日期"
                      value={customDeadline}
                      onChange={(e) => setCustomDeadline(e.target.value)}
                      className="rounded-lg border border-indigo-200 bg-white px-2 py-1 font-mono text-[11px] font-semibold text-zinc-900 focus:border-indigo-500 focus:outline-none dark:border-white/15 dark:bg-[#0B0C10] dark:text-white"
                    />
                  </label>
                </div>

                <div className="mt-3.5 space-y-2.5 border-l-2 border-indigo-200 pl-3.5 dark:border-indigo-500/30">
                  {prepStages.map((st) => (
                    <div key={st.step} className="relative text-xs">
                      <span
                        className={`absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-[#0A0B0F] ${
                          st.isPast ? 'bg-zinc-400' : 'bg-indigo-600 dark:bg-indigo-400'
                        }`}
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`font-semibold ${
                            st.isPast
                              ? 'text-zinc-400 line-through'
                              : 'text-zinc-900 dark:text-zinc-100'
                          }`}
                        >
                          {st.title}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
                          {st.targetDateStr}
                          {st.weeksBefore > 0 ? ` (提前${st.weeksBefore}周)` : ' (截止日)'}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {st.deliverable}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clean Metadata List (Clickable Major Chips!) */}
              <div className="divide-y divide-zinc-100 rounded-2xl border border-zinc-200/80 bg-zinc-50/50 text-xs dark:divide-white/[0.06] dark:border-white/[0.08] dark:bg-white/[0.02]">
                <div className="flex items-start justify-between gap-4 px-4 py-3">
                  <span className="shrink-0 text-zinc-400">赛程规律</span>
                  <span className="text-right font-medium text-zinc-800 dark:text-zinc-200">
                    {competition.competitionTime}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 px-4 py-3">
                  <span className="shrink-0 text-zinc-400">组队形式</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200">
                    <Users className="h-3.5 w-3.5 text-indigo-500" />
                    {competition.teamSize}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 px-4 py-3">
                  <span className="shrink-0 text-zinc-400">举办周期</span>
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">
                    {competition.cycle}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 px-4 py-3">
                  <span className="shrink-0 text-zinc-400">适配专业（点进主页）</span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {competition.majors.map((mId) => {
                      const m = MAJOR_MAP[mId];
                      if (!m) return null;
                      return (
                        <button
                          key={mId}
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectMajor(m.id);
                          }}
                          className={`inline-flex items-center gap-0.5 rounded-md px-2 py-0.5 text-[11px] font-medium transition hover:opacity-80 ${m.badgeBg} ${m.badgeText}`}
                        >
                          <span>{m.shortName}</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 12-Month Active Strip */}
              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                  全年活跃月份分布
                </div>
                <div className="grid grid-cols-12 gap-1">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => {
                    const active = competition.typicalMonths.includes(m);
                    return (
                      <div
                        key={m}
                        className={`rounded-lg py-1.5 text-center font-mono text-[11px] font-semibold ${
                          active
                            ? 'bg-indigo-600 text-white'
                            : 'bg-zinc-100 text-zinc-400 dark:bg-white/[0.04] dark:text-zinc-600'
                        }`}
                      >
                        {m}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Senior Insider Strategy Tips */}
              <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-4">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-amber-800 dark:text-amber-300">
                  <Lightbulb className="h-4 w-4" />
                  <span>学长备赛与冲奖实战攻略</span>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {competition.tips.map((tip, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-zinc-100 bg-zinc-50/70 px-6 py-4 dark:border-white/[0.06] dark:bg-white/[0.02]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleSave(competition)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    isSaved
                      ? 'bg-indigo-600 text-white'
                      : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-200'
                  }`}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                  <span>{isSaved ? '已在我的清单' : '加入清单'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    downloadICSFile(
                      [
                        {
                          uid: competition.id,
                          title: `[竞赛DDL] ${competition.name} 报名截止`,
                          dateStr: customDeadline || ddl.effectiveDateStr,
                          description: `${competition.summary}\n官网：${competition.url}`,
                          url: competition.url,
                        },
                      ],
                      `${competition.shortName}-DDL.ics`
                    );
                    onNotify?.(`已导出「${competition.shortName}」日历提醒 (.ics)`);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300"
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  <span>导出 .ics</span>
                </button>
              </div>

              <a
                href={competition.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                <span>访问赛事官网</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
