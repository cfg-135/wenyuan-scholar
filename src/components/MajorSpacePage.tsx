import { useEffect, useMemo, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  CalendarClock,
  Check,
  Compass,
  Cpu,
  FlaskConical,
  Globe,
  Link2,
  Plane,
  Shirt,
  Trophy,
  Wrench,
} from 'lucide-react';
import { MAJORS, MAJOR_MAP } from '../data/majors';
import type {
  Competition,
  Conference,
  Journal,
  MajorId,
  SavedItem,
} from '../types/academic';
import { ArchSection } from './ArchSection';
import { CompetitionHub } from './CompetitionHub';
import { JournalHub } from './JournalHub';
import { ConferenceHub } from './ConferenceHub';
import { RoadmapView } from './RoadmapView';

interface MajorSpacePageProps {
  majorId: MajorId;
  competitions: Competition[];
  journals: Journal[];
  conferences: Conference[];
  savedMap: Record<string, SavedItem>;
  roadmapDone: string[];
  onBackHome: () => void;
  onToggleSaveCompetition: (comp: Competition) => void;
  onToggleSaveJournal: (journal: Journal) => void;
  onToggleSaveConference: (conf: Conference) => void;
  onSelectCompetition: (comp: Competition) => void;
  onToggleRoadmapStep: (stepId: string) => void;
  onNotify: (msg: string) => void;
  initialFreeJournalsOnly?: boolean;
}

const MAJOR_ICONS: Record<MajorId, typeof Globe> = {
  textile: Shirt,
  cs: Cpu,
  chem_mat: FlaskConical,
  aero: Plane,
  ee_me: Wrench,
  general: Globe,
};

const SECTION_IDS = [
  'section-competitions',
  'section-journals',
  'section-conferences',
  'section-roadmap',
] as const;

export function MajorSpacePage({
  majorId,
  competitions,
  journals,
  conferences,
  savedMap,
  roadmapDone,
  onBackHome,
  onToggleSaveCompetition,
  onToggleSaveJournal,
  onToggleSaveConference,
  onSelectCompetition,
  onToggleRoadmapStep,
  onNotify,
  initialFreeJournalsOnly = false,
}: MajorSpacePageProps) {
  const major = MAJOR_MAP[majorId] ?? MAJORS[0];
  const Icon = MAJOR_ICONS[major.id];

  const [copiedLink, setCopiedLink] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState<string>('section-competitions');

  // 2px 顶部阅读进度条（Framer Motion 弹簧平滑）
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  // IntersectionObserver 实时 ScrollSpy：滚动到哪个分区，吸顶滑块自动丝滑跟随！
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveAnchor(visible[0].target.id);
        }
      },
      {
        rootMargin: '-140px 0px -55% 0px',
        threshold: 0.01,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [major.id]);

  const majorCompetitions = useMemo(
    () => competitions.filter((c) => c.majors.includes(major.id)),
    [competitions, major.id]
  );

  const majorJournals = useMemo(
    () => journals.filter((j) => j.majors.includes(major.id)),
    [journals, major.id]
  );

  const majorFreeJournalsCount = useMemo(
    () => majorJournals.filter((j) => j.isFree).length,
    [majorJournals]
  );

  const majorConferences = useMemo(
    () => conferences.filter((c) => c.majors.includes(major.id)),
    [conferences, major.id]
  );

  const whitelistCount = useMemo(
    () => majorCompetitions.filter((c) => c.isWhitelist).length,
    [majorCompetitions]
  );

  const handleCopyShareLink = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#/major/${major.id}`;
    navigator.clipboard?.writeText(shareUrl).then(() => {
      setCopiedLink(true);
      onNotify(`已复制「${major.shortName}」专属主页链接`);
      setTimeout(() => setCopiedLink(false), 2000);
    });
  };

  const scrollToSection = (sectionId: string) => {
    setActiveAnchor(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 128;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // 路线图推荐标签一键跳转闭环（匹配竞赛直弹攻略抽屉，否则跳转至期刊/会议区）
  const handleRoadmapTargetClick = (targetName: string) => {
    const lower = targetName.toLowerCase();
    const matchedComp = competitions.find(
      (c) =>
        c.shortName.toLowerCase().includes(lower) ||
        lower.includes(c.shortName.toLowerCase()) ||
        c.name.toLowerCase().includes(lower)
    );
    if (matchedComp) {
      onSelectCompetition(matchedComp);
      return;
    }

    const matchedJournal = journals.find(
      (j) =>
        j.name.toLowerCase().includes(lower) ||
        j.abbr.toLowerCase().includes(lower) ||
        lower.includes(j.abbr.toLowerCase())
    );
    if (matchedJournal) {
      scrollToSection('section-journals');
      onNotify(`已定位至期刊区：${matchedJournal.name}`);
      return;
    }

    const matchedConf = conferences.find(
      (c) =>
        c.abbr.toLowerCase().includes(lower) ||
        c.name.toLowerCase().includes(lower)
    );
    if (matchedConf) {
      scrollToSection('section-conferences');
      onNotify(`已定位至会议区：${matchedConf.abbr}`);
      return;
    }

    scrollToSection('section-competitions');
  };

  const ANCHORS = [
    {
      id: 'section-competitions',
      label: '学科竞赛',
      count: majorCompetitions.length,
      icon: Trophy,
    },
    {
      id: 'section-journals',
      label: '免版面费期刊',
      count: majorJournals.length,
      accent: `${majorFreeJournalsCount} 免费`,
      icon: BookOpen,
    },
    {
      id: 'section-conferences',
      label: '学术会议',
      count: majorConferences.length,
      icon: CalendarClock,
    },
    {
      id: 'section-roadmap',
      label: '成长路线图',
      count: 4,
      icon: Compass,
    },
  ];

  return (
    <div className="relative overflow-x-clip">
      {/* Dedicated Major Signature Architectural Hero */}
      <ArchSection
        showTopCrosshairs={false}
        className="bg-hero-grid bg-white/70 dark:bg-[#050507]"
        innerClassName="px-4 py-5 sm:px-8 sm:py-11"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[260px] w-[660px] rounded-full blur-[110px] opacity-15 dark:opacity-28"
          style={{ backgroundColor: major.accentColor }}
        />

        <div className="relative">
          {/* Clean Breadcrumb Bar (原生 select 已由顶栏 Vercel 悬浮菜单取代) */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 shadow-2xs transition hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>返回专业门户广场</span>
            </button>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 shadow-2xs transition hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:text-white"
            >
              {copiedLink ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Link2 className="h-3.5 w-3.5" />
              )}
              <span>{copiedLink ? '已复制专属链接' : '分享本专业主页'}</span>
            </button>
          </div>

          {/* Major Identity & Quiet Metrics */}
          <div className="mt-7 flex flex-col lg:flex-row lg:items-end justify-between gap-7">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3.5">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-black/[0.06] dark:border-white/10"
                  style={{
                    backgroundColor: `rgba(${major.glowRgb}, 0.12)`,
                    color: major.accentColor,
                  }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {major.enName}
                  </p>
                  <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    {major.name}
                  </h1>
                </div>
              </div>

              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                {major.description}
              </p>

              <div className="mt-3.5 sm:mt-4 flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar sm:flex-wrap sm:overflow-visible">
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs text-zinc-400">
                  <Briefcase className="h-3.5 w-3.5" />
                  职业方向：
                </span>
                {major.careerPaths.map((path) => (
                  <span
                    key={path}
                    className="shrink-0 whitespace-nowrap rounded-lg border border-zinc-200/80 bg-white px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-300"
                  >
                    {path}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 shrink-0 lg:min-w-[330px]">
              <div className="rounded-2xl border border-zinc-200/85 bg-white p-3.5 shadow-editorial dark:border-white/[0.08] dark:bg-[#0B0C10]">
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">本专业+通用</div>
                <div className="mt-1 font-mono text-2xl font-bold text-zinc-950 dark:text-white">
                  {majorCompetitions.length}
                </div>
                <div className="text-[10px] text-zinc-400">{whitelistCount} 项白名单</div>
              </div>

              <div className="rounded-2xl border border-emerald-500/25 bg-emerald-50/70 p-3.5 shadow-editorial dark:bg-emerald-500/[0.07]">
                <div className="text-[11px] text-emerald-700 dark:text-emerald-300">免版面费期刊</div>
                <div className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {majorFreeJournalsCount}
                </div>
                <div className="text-[10px] text-emerald-700/75 dark:text-emerald-400/75">
                  共收录 {majorJournals.length} 本
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200/85 bg-white p-3.5 shadow-editorial dark:border-white/[0.08] dark:bg-[#0B0C10]">
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">国内外会议</div>
                <div className="mt-1 font-mono text-2xl font-bold text-zinc-950 dark:text-white">
                  {majorConferences.length}
                </div>
                <div className="text-[10px] text-zinc-400">实时 DDL</div>
              </div>
            </div>
          </div>
        </div>
      </ArchSection>

      {/* Sticky 1200px ScrollSpy Anchor Bar + 2px Reading Progress Line */}
      <div className="sticky top-16 z-30 border-b border-zinc-200/80 bg-white/88 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#050507]/88">
        <div className="relative mx-auto max-w-[1200px] border-x border-transparent sm:border-zinc-200/70 px-4 sm:px-6 dark:sm:border-white/[0.06]">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-2.5">
            {ANCHORS.map((item, idx) => {
              const AnchorIcon = item.icon;
              const isActive = activeAnchor === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative z-10 flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs sm:text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'text-white dark:text-white'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="major-anchor-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-zinc-900 dark:bg-white/14"
                    />
                  )}
                  <span className="font-mono text-[10px] opacity-55">0{idx + 1}</span>
                  <AnchorIcon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] opacity-65">{item.count}</span>
                  {item.accent && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                        isActive
                          ? 'bg-emerald-400/20 text-emerald-300'
                          : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {item.accent}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2px Major-Accent Scroll Reading Progress Line */}
        <motion.div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left"
          style={{ scaleX, backgroundColor: major.accentColor }}
        />
      </div>

      {/* 01 // Competitions */}
      <ArchSection id="section-competitions" innerClassName="px-5 py-12 sm:px-8 scroll-mt-32">
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p
                className="font-mono text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: major.accentColor }}
              >
                01 // Competitions Radar
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {major.shortName} · 全部推荐学科竞赛
              </h2>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              点击任意竞赛滑出右侧详情抽屉，内置「按交件日倒推 5 阶段备赛计算器」与一键分享
            </p>
          </div>

          <CompetitionHub
            competitions={majorCompetitions}
            majorGlowRgb={major.glowRgb}
            showScopeToggle={major.id !== 'general'}
            savedMap={savedMap}
            onToggleSave={onToggleSaveCompetition}
            onSelectDetail={onSelectCompetition}
            onNotify={onNotify}
          />
        </div>
      </ArchSection>

      {/* 02 // Free & Core Journals */}
      <ArchSection id="section-journals" innerClassName="px-5 py-12 sm:px-8 scroll-mt-32">
        <div className="space-y-5">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              02 // Free & Core Journals
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {major.shortName} · 免版面费与核心期刊库
            </h2>
          </div>

          <JournalHub
            journals={majorJournals}
            savedMap={savedMap}
            onToggleSave={onToggleSaveJournal}
            freeOnlyPreset={initialFreeJournalsOnly}
          />
        </div>
      </ArchSection>

      {/* 03 // Academic Conferences */}
      <ArchSection id="section-conferences" innerClassName="px-5 py-12 sm:px-8 scroll-mt-32">
        <div className="space-y-5">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              03 // Academic Conferences
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {major.shortName} · 国内外学术会议截稿 DDL
            </h2>
          </div>

          <ConferenceHub
            conferences={majorConferences}
            savedMap={savedMap}
            onToggleSave={onToggleSaveConference}
          />
        </div>
      </ArchSection>

      {/* 04 // Interactive Roadmap */}
      <ArchSection
        id="section-roadmap"
        innerClassName="px-5 py-12 sm:px-8 scroll-mt-32"
        showBottomBorder={false}
      >
        <div className="space-y-5">
          <div>
            <p
              className="font-mono text-[11px] font-semibold uppercase tracking-widest"
              style={{ color: major.accentColor }}
            >
              04 // Career & Growth Roadmap
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {major.shortName} · 大一至大四竞赛与科研路线图
            </h2>
          </div>

          <RoadmapView
            selectedMajor={major.id}
            completedStepIds={roadmapDone}
            onToggleStep={onToggleRoadmapStep}
            onSelectTarget={handleRoadmapTargetClick}
          />
        </div>
      </ArchSection>
    </div>
  );
}
