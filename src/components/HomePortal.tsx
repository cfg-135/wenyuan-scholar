import { useMemo, useState, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Clock,
  Copy,
  Cpu,
  Flame,
  FlaskConical,
  GitPullRequest,
  Globe,
  ListChecks,
  Plane,
  Search,
  ShieldCheck,
  Shirt,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { MAJORS, searchMajorsByQuery } from '../data/majors';
import { SITE_BRAND_CONFIG } from '../data/brandConfig';
import type { Competition, Conference, Journal, MajorId } from '../types/academic';
import { computeDDL } from '../utils/ddlEngine';
import { ArchSection } from './ArchSection';
import { MarqueeBar } from './MarqueeBar';
import { SpotlightCard } from './SpotlightCard';
import { useMediaQuery } from '../hooks/useMediaQuery';

interface HomePortalProps {
  competitions: Competition[];
  journals: Journal[];
  conferences: Conference[];
  onEnterMajor: (majorId: MajorId, section?: string) => void;
  onSelectCompetition: (comp: Competition) => void;
  onOpenContribute: (prefillMajorName?: string) => void;
  onOpenDirectory: () => void;
  onOpenGuide: () => void;
  onNotify: (msg: string) => void;
}

const MAJOR_ICONS: Record<MajorId, typeof Globe> = {
  textile: Shirt,
  cs: Cpu,
  chem_mat: FlaskConical,
  aero: Plane,
  ee_me: Wrench,
  general: Globe,
};

const QUICK_SEARCH_EXAMPLES = [
  '纺织工程',
  '轻化/染整',
  '软件工程',
  '材料化工',
  '无人机/飞行器',
  '电子/机器人',
];

export function HomePortal({
  competitions,
  journals,
  conferences,
  onEnterMajor,
  onSelectCompetition,
  onOpenContribute,
  onOpenDirectory,
  onOpenGuide,
  onNotify,
}: HomePortalProps) {
  const [query, setQuery] = useState('');
  const isSmUp = useMediaQuery('(min-width: 640px)');

  const hits = useMemo(() => searchMajorsByQuery(query), [query]);

  // 每个专业的动态统计与微型可视化数据（12个月热度柱状图）
  const majorMetrics = useMemo(() => {
    const map: Record<
      string,
      {
        compCount: number;
        whitelistCount: number;
        freeJournalCount: number;
        totalJournalCount: number;
        confCount: number;
        topComps: string[];
        monthlyHeat: number[]; // 12个月赛事密度
      }
    > = {};

    for (const m of MAJORS) {
      const mComps = competitions.filter((c) => c.majors.includes(m.id));
      const mJournals = journals.filter((j) => j.majors.includes(m.id));
      const mFreeJournals = mJournals.filter((j) => j.isFree);
      const mConfs = conferences.filter((c) => c.majors.includes(m.id));
      const sortedTop = [...mComps]
        .sort((a, b) => Number(b.scope === 'major') - Number(a.scope === 'major'))
        .slice(0, m.id === 'general' ? 8 : 3)
        .map((c) => c.shortName);

      const monthlyHeat = Array.from({ length: 12 }, (_, idx) => {
        const month = idx + 1;
        return mComps.filter((c) => c.typicalMonths.includes(month)).length;
      });

      map[m.id] = {
        compCount: mComps.length,
        whitelistCount: mComps.filter((c) => c.isWhitelist).length,
        freeJournalCount: mFreeJournals.length,
        totalJournalCount: mJournals.length,
        confCount: mConfs.length,
        topComps: sortedTop,
        monthlyHeat,
      };
    }
    return map;
  }, [competitions, journals, conferences]);

  const urgentComps = useMemo(() => {
    return competitions
      .map((comp) => ({ comp, ddl: computeDDL(comp.registrationDeadline) }))
      .sort((a, b) => a.ddl.totalHours - b.ddl.totalHours)
      .slice(0, 4);
  }, [competitions]);

  const generalComps = useMemo(
    () => competitions.filter((c) => c.scope === 'general'),
    [competitions]
  );

  const freeJournalTotal = useMemo(
    () => journals.filter((j) => j.isFree).length,
    [journals]
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && hits.length > 0) {
      onEnterMajor(hits[0].major.id);
    }
  };

  const handleCopyChannel = (label: string, value: string) => {
    navigator.clipboard?.writeText(value).then(() => {
      onNotify(`已复制「${label}」：${value}`);
    });
  };

  const isSearching = query.trim().length > 0;
  const isUnmappedSearch = isSearching && hits.length === 0;

  // 非对称 12 列 Bento 跨度映射（未搜索时呈现精致的 7:5 / 4:4:4 / 12 杂志比例）
  const getBentoSpanClass = (majorId: MajorId): string => {
    if (isSearching) return 'lg:col-span-4';
    switch (majorId) {
      case 'textile':
        return 'lg:col-span-7';
      case 'cs':
        return 'lg:col-span-5';
      case 'general':
        return 'lg:col-span-12';
      default:
        return 'lg:col-span-4';
    }
  };

  return (
    <div className="relative overflow-x-clip">
      {/* 00 // Hero Section inside 1200px Architectural Frame */}
      <ArchSection
        showTopCrosshairs={false}
        className="bg-hero-grid bg-white/60 dark:bg-[#050507]"
        innerClassName="px-4 pt-8 pb-9 sm:px-10 sm:pt-20 sm:pb-16 text-center"
      >
        {/* Soft Ambient Aurora Wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[280px] w-[680px] rounded-full bg-gradient-to-r from-indigo-500/12 via-violet-500/10 to-sky-500/12 blur-[100px] dark:from-indigo-600/22 dark:via-violet-600/18 dark:to-sky-500/18"
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="relative mx-auto max-w-3xl"
        >
          {/* Quiet Live Stats Pill */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-zinc-200/90 bg-white px-3.5 py-1 text-xs font-medium text-zinc-600 shadow-2xs dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.75)]" />
            <span>
              文源开源底座 · <strong className="font-mono text-zinc-900 dark:text-white">{competitions.length}</strong> 竞赛 ·{' '}
              <strong className="font-mono text-emerald-600 dark:text-emerald-400">{freeJournalTotal}</strong> 本免版面费期刊 ·{' '}
              <strong className="font-mono text-zinc-900 dark:text-white">{conferences.length}</strong> 场学术会议
            </span>
          </div>

          {/* Crisp Editorial Display Title */}
          <h1 className="mt-6 text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] text-zinc-950 dark:text-white leading-[1.12]">
            搜你的专业，一站直达
            <br />
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-sky-400">
              本专业竞赛、免费期刊与顶会
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
            每个专业独立成站，支持 50+ 细分专业别名直达。内置教育部 84+34 官方白名单目录核对、免版面费 SCI/钻石 OA 筛选、5 阶段倒推备赛计算器与一键导出 .ics 手机日历。
          </p>

          {/* Flowing-Glow Major Search Bar */}
          <div className="mx-auto mt-8 max-w-2xl">
            <div className="relative rounded-2xl p-[1.5px] bg-gradient-to-r from-indigo-500/55 via-violet-500/45 to-sky-500/55 animate-glow-border shadow-editorial">
              <div className="relative flex items-center rounded-[15px] bg-white px-4 py-3.5 dark:bg-[#0A0B0F]">
                <Search className="h-5 w-5 shrink-0 text-zinc-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    isSmUp
                      ? '输入你的专业（如：纺织工程、轻化、软件、材料、无人机、自动化...）'
                      : '搜专业（如：纺织、软件、材料、无人机）'
                  }
                  className="ml-3 mr-2 w-full bg-transparent text-sm sm:text-[15px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-white dark:placeholder:text-zinc-500"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="清空搜索"
                    className="ml-1 rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-white/10 dark:hover:text-zinc-200"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : (
                  <span className="hidden sm:inline-flex shrink-0 items-center rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 font-mono text-[11px] text-zinc-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400">
                    Enter 直达
                  </span>
                )}
              </div>
            </div>

            {/* Quick Example Chips + Direct Utility Links */}
            <div className="mt-3.5 flex flex-nowrap items-center justify-start gap-2 overflow-x-auto no-scrollbar pb-0.5 text-xs sm:mt-4 sm:flex-wrap sm:justify-center sm:overflow-visible">
              <span className="shrink-0 text-zinc-400">快速体验：</span>
              {QUICK_SEARCH_EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => setQuery(ex.split('/')[0])}
                  className="shrink-0 whitespace-nowrap rounded-full border border-zinc-200/90 bg-white px-3 py-1 font-medium text-zinc-600 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:border-white/25 dark:hover:text-white"
                >
                  {ex}
                </button>
              ))}
            </div>

            {/* Quick Tool Action Row */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs">
              <button
                type="button"
                onClick={onOpenDirectory}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 font-semibold text-zinc-700 shadow-2xs transition hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-indigo-500/40"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-indigo-500" />
                <span>速查教育部 84 项白名单 + 34 观察目录</span>
              </button>
              <button
                type="button"
                onClick={onOpenGuide}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 font-semibold text-zinc-700 shadow-2xs transition hover:border-emerald-300 hover:text-emerald-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-emerald-500/40"
              >
                <ListChecks className="h-3.5 w-3.5 text-emerald-500" />
                <span>保研认定科普 & 8 项交件核对清单</span>
              </button>
            </div>
          </div>
        </motion.div>
      </ArchSection>

      {/* Magic UI Seamless Honor Marquee (点击直达对应赛事攻略或免版面费期刊区) */}
      <ArchSection innerClassName="p-0" showTopCrosshairs={true}>
        <MarqueeBar
          onClickCompetition={(compId) => {
            const found = competitions.find((c) => c.id === compId);
            if (found) onSelectCompetition(found);
          }}
          onClickFreeJournal={(mId) => onEnterMajor(mId, 'journals')}
        />
      </ArchSection>

      {/* 01 // Asymmetrical 12-Column Editorial Bento Major Portals */}
      <ArchSection innerClassName="px-5 py-12 sm:px-8 sm:py-14">
        {isUnmappedSearch ? (
          <div className="space-y-8">
            <SpotlightCard glowRgb="79, 70, 229" className="p-7 sm:p-9">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-2xl space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>开源社区招募专业主理人</span>
                  </div>
                  <h2 className="text-2xl font-bold text-zinc-950 dark:text-white">
                    「{query.trim()}」专属专业站暂未收录，欢迎你成为首位共建者！
                  </h2>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    文源科技采用插件化开源架构，任何专业只需新增 1 份数据文件即可秒级上线独立主页。下方先为你筛选出「{query.trim()}」同学现在就能打的{' '}
                    <strong className="text-zinc-900 dark:text-white">{generalComps.length} 项全专业通用必打顶赛</strong>。
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenContribute(query.trim())}
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                  >
                    <GitPullRequest className="h-4 w-4" />
                    <span>认领共建「{query.trim()}」</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onEnterMajor('general')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                  >
                    <span>进入全专业通用主页</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </SpotlightCard>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                  「{query.trim()}」同学现在就能打的全专业通用顶赛（{generalComps.length} 项）
                </h3>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  查看全部已收录专业 →
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {generalComps.map((comp) => {
                  const ddl = computeDDL(comp.registrationDeadline);
                  return (
                    <SpotlightCard
                      key={comp.id}
                      glowRgb="79, 70, 229"
                      onClick={() => onSelectCompetition(comp)}
                      className="p-5"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-zinc-500 dark:text-zinc-400">
                          {comp.isWhitelist ? '● 教育部白名单 · ' : ''}
                          {comp.level}
                        </span>
                        <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                          {ddl.label}
                        </span>
                      </div>
                      <h4 className="mt-2.5 text-[15px] font-semibold text-zinc-900 dark:text-white leading-snug">
                        {comp.name}
                      </h4>
                      <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                        {comp.summary}
                      </p>
                    </SpotlightCard>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                  01 // Major Portals
                </p>
                <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {isSearching
                    ? `智能匹配到 ${hits.length} 个相关专业主页`
                    : '选择你的专业，进入独立学术与竞赛工作台'}
                </h2>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                每个专业独立 URL · 一镜到底纵览竞赛、免版面费期刊、顶会与成长路线
              </p>
            </div>

            {/* Asymmetrical 12-Col Bento Matrix */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {hits.map(({ major, matchedAlias }, idx) => {
                const Icon = MAJOR_ICONS[major.id];
                const metrics = majorMetrics[major.id];
                const spanClass = getBentoSpanClass(major.id);
                const isTextileHeroCard = !isSearching && major.id === 'textile';
                const isGeneralFullCard = !isSearching && major.id === 'general';
                const maxHeat = Math.max(...metrics.monthlyHeat, 1);
                const freeRatio =
                  metrics.totalJournalCount > 0
                    ? Math.round((metrics.freeJournalCount / metrics.totalJournalCount) * 100)
                    : 0;

                return (
                  <motion.div
                    key={major.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, delay: Math.min(idx * 0.025, 0.12) }}
                    className={spanClass}
                  >
                    <SpotlightCard
                      glowRgb={major.glowRgb}
                      onClick={() => onEnterMajor(major.id)}
                      className="h-full p-6 flex flex-col justify-between"
                    >
                      {isGeneralFullCard ? (
                        /* Row 3: Full-Width Horizontal Universal Bento Card */
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                          <div className="max-w-xl">
                            <div className="flex items-center gap-3">
                              <div
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/[0.06] dark:border-white/10"
                                style={{
                                  backgroundColor: `rgba(${major.glowRgb}, 0.12)`,
                                  color: major.accentColor,
                                }}
                              >
                                <Icon className="h-5 w-5" />
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                                    {major.name}
                                  </h3>
                                  <span className="rounded-full bg-indigo-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-indigo-600 dark:text-indigo-300">
                                    ALL MAJORS
                                  </span>
                                </div>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                  {major.tagline}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 lg:max-w-lg lg:justify-end">
                            {metrics.topComps.map((name) => (
                              <span
                                key={name}
                                className="rounded-lg border border-zinc-200/80 bg-zinc-50/80 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:border-white/[0.07] dark:bg-white/[0.04] dark:text-zinc-300"
                              >
                                {name}
                              </span>
                            ))}
                            <span
                              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold"
                              style={{ color: major.accentColor }}
                            >
                              进入通用主页
                              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </div>
                      ) : (
                        /* Standard & Flagship Bento Cards */
                        <div className="flex h-full flex-col justify-between gap-5">
                          <div
                            className={
                              isTextileHeroCard
                                ? 'grid grid-cols-1 md:grid-cols-12 gap-5 items-start'
                                : 'space-y-4'
                            }
                          >
                            <div className={isTextileHeroCard ? 'md:col-span-7 space-y-3' : 'space-y-3'}>
                              {/* Header Icon & Badge */}
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2.5">
                                  <div
                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/[0.06] dark:border-white/10"
                                    style={{
                                      backgroundColor: `rgba(${major.glowRgb}, 0.12)`,
                                      color: major.accentColor,
                                    }}
                                  >
                                    <Icon className="h-5 w-5" />
                                  </div>
                                  {matchedAlias && (
                                    <span className="rounded-full bg-indigo-500/12 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
                                      匹配：{matchedAlias}
                                    </span>
                                  )}
                                  {major.featured && !matchedAlias && (
                                    <span className="rounded-full border border-violet-500/25 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                                      深度标杆站
                                    </span>
                                  )}
                                </div>

                                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-900 dark:group-hover:text-white" />
                              </div>

                              <div>
                                <h3 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                                  {major.name}
                                </h3>
                                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                  {major.tagline}
                                </p>
                              </div>

                              <div className="flex flex-wrap gap-1.5">
                                {metrics.topComps.map((name) => (
                                  <span
                                    key={name}
                                    className="rounded-md border border-zinc-200/75 bg-zinc-50/90 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-white/[0.07] dark:bg-white/[0.04] dark:text-zinc-400"
                                  >
                                    {name}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Embedded Micro-Visualization for Flagship Textile Card (12-Month Heat Sparkline) */}
                            {isTextileHeroCard && (
                              <div className="md:col-span-5 rounded-xl border border-zinc-200/75 bg-zinc-50/70 p-3.5 dark:border-white/[0.07] dark:bg-white/[0.025]">
                                <div className="flex items-center justify-between text-[11px]">
                                  <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                                    12 个月赛事活跃热度
                                  </span>
                                  <span className="font-mono text-violet-600 dark:text-violet-400">
                                    Peak 5-9月
                                  </span>
                                </div>
                                <div className="mt-3 flex h-[66px] items-end gap-1.5">
                                  {metrics.monthlyHeat.map((val, mIdx) => {
                                    const barPx = Math.max(8, Math.round((val / maxHeat) * 46));
                                    return (
                                      <div
                                        key={mIdx}
                                        className="flex-1 flex flex-col items-center justify-end gap-1"
                                        title={`${mIdx + 1}月：${val} 项活跃赛事`}
                                      >
                                        <div
                                          className="w-full rounded-t-[3px] transition-all"
                                          style={{
                                            height: `${barPx}px`,
                                            backgroundColor:
                                              val >= maxHeat * 0.7
                                                ? major.accentColor
                                                : `rgba(${major.glowRgb}, 0.38)`,
                                          }}
                                        />
                                        <span className="font-mono text-[9px] leading-none text-zinc-400">
                                          {mIdx + 1}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                                <div className="mt-2.5 flex items-center justify-between border-t border-zinc-200/70 pt-2 text-[10px] text-zinc-500 dark:border-white/[0.06] dark:text-zinc-400">
                                  <span>免版面费 SCI 占比</span>
                                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                                    {metrics.freeJournalCount}/{metrics.totalJournalCount} ({freeRatio}%)
                                  </span>
                                </div>
                              </div>
                            )}

                            {/* Embedded Mini Ratio Strip for Non-Textile Cards */}
                            {!isTextileHeroCard && (
                              <div className="rounded-xl border border-zinc-200/70 bg-zinc-50/70 px-3 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]">
                                <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                                  <span>免版面费期刊覆盖</span>
                                  <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                                    {metrics.freeJournalCount} / {metrics.totalJournalCount} 本
                                  </span>
                                </div>
                                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200/80 dark:bg-white/10">
                                  <div
                                    className="h-full rounded-full bg-emerald-500"
                                    style={{ width: `${Math.max(15, freeRatio)}%` }}
                                  />
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Clean Monospace Footer */}
                          <div className="flex items-center justify-between border-t border-zinc-100 pt-3.5 text-xs dark:border-white/[0.06]">
                            <div className="flex items-center gap-2.5 font-mono text-zinc-500 dark:text-zinc-400">
                              <span>
                                <strong className="text-zinc-900 dark:text-zinc-100">
                                  {metrics.compCount}
                                </strong>{' '}
                                竞赛
                              </span>
                              <span className="text-zinc-300 dark:text-zinc-700">·</span>
                              <span>
                                <strong className="text-emerald-600 dark:text-emerald-400">
                                  {metrics.freeJournalCount}
                                </strong>{' '}
                                免费刊
                              </span>
                              <span className="text-zinc-300 dark:text-zinc-700">·</span>
                              <span>
                                <strong className="text-zinc-900 dark:text-zinc-100">
                                  {metrics.confCount}
                                </strong>{' '}
                                会议
                              </span>
                            </div>

                            <span
                              className="inline-flex items-center gap-1 font-semibold"
                              style={{ color: major.accentColor }}
                            >
                              进入主页
                              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </div>
                      )}
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </ArchSection>

      {/* 02 // Upcoming Urgent DDL Radar */}
      <ArchSection innerClassName="px-5 py-12 sm:px-8">
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-rose-600 dark:text-rose-400">
                <Flame className="h-3.5 w-3.5" />
                02 // Upcoming Radar
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                全站近期最紧迫截稿 DDL
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onEnterMajor('textile', 'journals')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-500 dark:text-emerald-400"
            >
              <BookOpenCheck className="h-4 w-4" />
              <span>直达免版面费期刊指南 →</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {urgentComps.map(({ comp, ddl }) => (
              <SpotlightCard
                key={comp.id}
                glowRgb="244, 63, 94"
                onClick={() => onSelectCompetition(comp)}
                className="p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      {comp.level}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 px-2 py-0.5 font-mono text-[11px] font-bold text-rose-600 dark:text-rose-400">
                      <Clock className="h-3 w-3" />
                      {ddl.label}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-semibold text-zinc-900 dark:text-white leading-snug line-clamp-2">
                    {comp.name}
                  </h3>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-2.5 text-[11px] text-zinc-400 font-mono dark:border-white/[0.06]">
                  <span>{ddl.effectiveDateStr}</span>
                  <span className="text-zinc-600 dark:text-zinc-300 group-hover:translate-x-0.5 transition-transform">
                    倒推备赛 →
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </ArchSection>

      {/* 03 // 文源科技开源 & 社媒/招新引流条（集中配置在 brandConfig.ts） */}
      <ArchSection innerClassName="px-5 py-12 sm:px-8" showBottomBorder={false}>
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                03 // Open Source & Community
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {SITE_BRAND_CONFIG.orgName} · 开源共创与招新交流
              </h2>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {SITE_BRAND_CONFIG.slogan}（点击卡片一键复制）
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {SITE_BRAND_CONFIG.channels.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleCopyChannel(ch.platform, ch.value)}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200/85 bg-white p-4 text-left shadow-editorial transition hover:-translate-y-0.5 hover:border-zinc-300 dark:border-white/[0.08] dark:bg-[#0B0C10] dark:hover:border-white/20"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                      style={{ backgroundColor: ch.accentHex }}
                    >
                      {ch.platform}
                    </span>
                    <Copy className="h-3.5 w-3.5 text-zinc-400 transition group-hover:text-zinc-900 dark:group-hover:text-white" />
                  </div>
                  <div className="mt-3 text-sm font-bold text-zinc-900 dark:text-white">
                    {ch.label}
                  </div>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {ch.description}
                  </p>
                </div>

                <div className="mt-3.5 border-t border-zinc-100 pt-2.5 font-mono text-[11px] font-medium text-indigo-600 dark:border-white/[0.06] dark:text-indigo-400 truncate">
                  {ch.handle}
                </div>
              </button>
            ))}
          </div>
        </div>
      </ArchSection>
    </div>
  );
}
