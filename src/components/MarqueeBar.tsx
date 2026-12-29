import { ShieldCheck, Sparkles } from 'lucide-react';
import type { MajorId } from '../types/academic';

export interface MarqueeTarget {
  label: string;
  tag: string;
  isFreeJournal?: boolean;
  competitionId?: string;
  journalMajorId?: MajorId;
}

const MARQUEE_ITEMS: MarqueeTarget[] = [
  { label: '中国国际大学生创新大赛', tag: '白名单 No.1', competitionId: 'gen-cniic' },
  { label: '“纺织之光”创新大赛', tag: '纺织顶赛', competitionId: 'tex-zhiguang' },
  { label: 'JMLR · 机器学习顶刊', tag: '💎 钻石OA免费', isFreeJournal: true, journalMajorId: 'cs' },
  { label: '“挑战杯”全国大学生课外学术科技', tag: '国家A类', competitionId: 'gen-tiaozhanbei-big' },
  { label: '全国大学生化工设计竞赛', tag: '白名单', competitionId: 'cm-chem-design' },
  { label: 'Cellulose · SCI 一区', tag: '✅ 非OA免版面费', isFreeJournal: true, journalMajorId: 'textile' },
  { label: 'ACM-ICPC 国际程序设计', tag: '白名单', competitionId: 'cs-icpc' },
  { label: '中国国际飞行器设计挑战赛 CADC', tag: '世界三大航设赛', competitionId: 'aero-cadc' },
  { label: 'JOSS · 开源软件期刊', tag: '💎 钻石OA免费', isFreeJournal: true, journalMajorId: 'cs' },
  { label: '全国大学生电子设计竞赛', tag: '2027国赛大年', competitionId: 'eeme-nuedc' },
  { label: 'SAMPE 超轻量化复材竞赛', tag: '纺织×材料×航空', competitionId: 'tex-sampe' },
  { label: 'Aerospace Science & Tech', tag: '✅ 一区免版面费', isFreeJournal: true, journalMajorId: 'aero' },
  { label: '全国大学生金相技能大赛', tag: '白名单', competitionId: 'cm-jinxiang' },
  { label: 'RoboMaster 机甲大师赛', tag: '白名单', competitionId: 'eeme-robomaster' },
  { label: 'Beilstein J. Nanotech.', tag: '💎 德国公益免费', isFreeJournal: true, journalMajorId: 'chem_mat' },
];

interface MarqueeBarProps {
  onClickCompetition?: (compId: string) => void;
  onClickFreeJournal?: (majorId: MajorId) => void;
}

/**
 * 借鉴 Magic UI 的双边缘羽化无缝滚动荣誉光带 —— 每一项均可点击直达攻略抽屉或免版面费期刊区！
 */
export function MarqueeBar({
  onClickCompetition,
  onClickFreeJournal,
}: MarqueeBarProps) {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative overflow-hidden bg-white/75 py-3 dark:bg-[#08090D]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24 bg-gradient-to-r from-[#F8F9FB] via-[#F8F9FB]/80 to-transparent dark:from-[#050507] dark:via-[#050507]/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24 bg-gradient-to-l from-[#F8F9FB] via-[#F8F9FB]/80 to-transparent dark:from-[#050507] dark:via-[#050507]/80"
      />

      <div className="animate-marquee items-center gap-3">
        {doubled.map((item, idx) => (
          <button
            key={`${item.label}-${idx}`}
            type="button"
            onClick={() => {
              if (item.competitionId && onClickCompetition) {
                onClickCompetition(item.competitionId);
              } else if (item.journalMajorId && onClickFreeJournal) {
                onClickFreeJournal(item.journalMajorId);
              }
            }}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-zinc-200/85 bg-white px-3.5 py-1.5 text-xs shadow-2xs transition hover:border-indigo-400 hover:shadow-sm dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-white/25 cursor-pointer"
          >
            {item.isFreeJournal ? (
              <Sparkles className="h-3 w-3 text-emerald-500 shrink-0" />
            ) : (
              <ShieldCheck className="h-3 w-3 text-indigo-500 shrink-0" />
            )}
            <span className="font-medium text-zinc-800 dark:text-zinc-200 whitespace-nowrap">
              {item.label}
            </span>
            <span
              className={`rounded-full px-1.5 py-0.2 text-[10px] font-semibold whitespace-nowrap ${
                item.isFreeJournal
                  ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                  : 'bg-zinc-100 text-zinc-500 dark:bg-white/[0.07] dark:text-zinc-400'
              }`}
            >
              {item.tag}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
