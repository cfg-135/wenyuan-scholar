import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Circle,
  FlaskConical,
  Sparkles,
  Trophy,
  Wrench,
} from 'lucide-react';
import { MAJOR_ROADMAPS } from '../data/roadmaps';
import type { MajorId, RoadmapStepItem } from '../types/academic';

interface RoadmapViewProps {
  selectedMajor: MajorId;
  completedStepIds: string[];
  onToggleStep: (stepId: string) => void;
  onSelectTarget?: (targetName: string) => void;
}

const STEP_TYPE_META: Record<
  RoadmapStepItem['type'],
  { label: string; icon: typeof Trophy; color: string }
> = {
  competition: {
    label: '核心竞赛',
    icon: Trophy,
    color: 'text-indigo-600 dark:text-indigo-400',
  },
  skill: {
    label: '核心技能',
    icon: Wrench,
    color: 'text-zinc-500 dark:text-zinc-400',
  },
  research: {
    label: '科研论文',
    icon: FlaskConical,
    color: 'text-emerald-600 dark:text-emerald-400',
  },
  career: {
    label: '升学求职',
    icon: Briefcase,
    color: 'text-violet-600 dark:text-violet-400',
  },
};

export function RoadmapView({
  selectedMajor,
  completedStepIds,
  onToggleStep,
  onSelectTarget,
}: RoadmapViewProps) {
  const roadmap = MAJOR_ROADMAPS[selectedMajor] ?? MAJOR_ROADMAPS.general;

  const allStepIds = roadmap.stages.flatMap((s) => s.items.map((i) => i.id));
  const doneCount = allStepIds.filter((id) => completedStepIds.includes(id)).length;
  const percent =
    allStepIds.length > 0 ? Math.round((doneCount / allStepIds.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Progress & Career Tracks Overview */}
      <div className="rounded-2xl border border-zinc-200/85 bg-white p-6 dark:border-white/[0.08] dark:bg-[#0B0C10]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="max-w-3xl">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
              {roadmap.headline}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              {roadmap.overview}
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-4 py-3 min-w-[200px] dark:border-white/[0.08] dark:bg-white/[0.03]">
            <div className="flex items-center justify-between text-xs font-medium text-zinc-600 dark:text-zinc-300">
              <span>路线打卡进度</span>
              <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                {percent}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-sky-500 transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
            <div className="mt-1.5 font-mono text-[11px] text-zinc-400">
              {doneCount} / {allStepIds.length} 里程碑已完成
            </div>
          </div>
        </div>

        {/* Career Tracks */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          {roadmap.careerTracks.map((track) => (
            <div
              key={track.name}
              className="rounded-xl border border-zinc-200/75 bg-zinc-50/50 p-4 dark:border-white/[0.06] dark:bg-white/[0.02]"
            >
              <div className="flex items-center gap-1.5 text-sm font-semibold text-zinc-900 dark:text-white">
                <Sparkles className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                <span>{track.name}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                {track.focus}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {track.keyCompetitions.map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => onSelectTarget?.(k)}
                    className="inline-flex items-center gap-0.5 rounded-md border border-zinc-200/80 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300 dark:hover:border-indigo-400/50 dark:hover:text-white"
                  >
                    <span>{k}</span>
                    <ArrowUpRight className="h-2.5 w-2.5 opacity-60" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4-Stage Interactive Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {roadmap.stages.map((stage, stageIdx) => (
          <div
            key={stage.grade}
            className="rounded-2xl border border-zinc-200/85 bg-white p-5 dark:border-white/[0.08] dark:bg-[#0B0C10]"
          >
            <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-3.5 dark:border-white/[0.06]">
              <div>
                <div className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400">
                  STAGE 0{stageIdx + 1}
                </div>
                <h4 className="mt-0.5 text-base font-bold text-zinc-900 dark:text-white">
                  {stage.grade}
                </h4>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {stage.subtitle}
                </p>
              </div>
            </div>

            <div className="mt-3.5 space-y-2.5">
              {stage.items.map((item) => {
                const isDone = completedStepIds.includes(item.id);
                const meta = STEP_TYPE_META[item.type];
                const Icon = meta.icon;

                return (
                  <div
                    key={item.id}
                    onClick={() => onToggleStep(item.id)}
                    className={`group flex items-start gap-3 rounded-xl border p-3 transition cursor-pointer ${
                      isDone
                        ? 'border-emerald-500/30 bg-emerald-500/[0.06]'
                        : 'border-zinc-200/70 bg-zinc-50/40 hover:border-zinc-300 dark:border-white/[0.06] dark:bg-white/[0.02] dark:hover:border-white/15'
                    }`}
                  >
                    <button
                      type="button"
                      aria-label="切换打卡状态"
                      className="mt-0.5 shrink-0 text-zinc-400 group-hover:text-indigo-500"
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Circle className="h-4 w-4" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className={`inline-flex items-center gap-1 font-medium ${meta.color}`}>
                          <Icon className="h-3 w-3" />
                          {meta.label}
                        </span>
                      </div>
                      <h5
                        className={`mt-0.5 text-xs sm:text-[13px] font-semibold leading-snug ${
                          isDone
                            ? 'line-through text-zinc-400'
                            : 'text-zinc-900 dark:text-zinc-100'
                        }`}
                      >
                        {item.title}
                      </h5>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {item.description}
                      </p>
                      {item.recommendedTargets && item.recommendedTargets.length > 0 && (
                        <div
                          className="mt-2 flex flex-wrap gap-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {item.recommendedTargets.map((target) => (
                            <button
                              key={target}
                              type="button"
                              onClick={() => onSelectTarget?.(target)}
                              className="inline-flex items-center gap-0.5 rounded-md border border-indigo-200/80 bg-indigo-50/70 px-2 py-0.5 text-[11px] font-medium text-indigo-700 transition hover:border-indigo-400 hover:bg-indigo-100/80 dark:border-indigo-500/30 dark:bg-indigo-500/12 dark:text-indigo-300 dark:hover:bg-indigo-500/20"
                            >
                              <span>直达：{target}</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
