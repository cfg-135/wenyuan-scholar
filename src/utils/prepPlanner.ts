export interface ReversePrepStage {
  step: number;
  title: string;
  weeksBefore: number;
  targetDateStr: string;
  deliverable: string;
  isPast: boolean;
}

function formatYMD(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseYMD(dateStr: string): Date | null {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null;
  const dt = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
  if (Number.isNaN(dt.getTime())) return null;
  return dt;
}

const STAGE_BLUEPRINT: {
  title: string;
  weeksBefore: number;
  deliverable: string;
}[] = [
  {
    title: '01 · 选题立项与找指导老师',
    weeksBefore: 12,
    deliverable: '明确赛道命题，联系本专业青年教授确认实验室资源与指导挂名',
  },
  {
    title: '02 · 跨学科组队与文献/真题调研',
    weeksBefore: 9,
    deliverable: '补齐技术/建模/写作/美工核心队友，拆解近 3 届国一获奖作品亮点',
  },
  {
    title: '03 · 核心实验 / 样机原型 / 代码实现',
    weeksBefore: 5,
    deliverable: '跑通核心实验表征数据、实物原型或系统 Demo，沉淀可验证量化指标',
  },
  {
    title: '04 · 申报书 / 论文撰写与图表精修',
    weeksBefore: 2,
    deliverable: '完成技术报告、Origin/LaTeX 科研配图、演示视频与查重格式初检',
  },
  {
    title: '05 · 盖章核验、答辩演练与提前提交',
    weeksBefore: 0,
    deliverable: '至少提前 48 小时完成官网上传（避开截止日服务器拥堵）与模拟答辩',
  },
];

/**
 * 按用户自定义的交件/截稿日期，自动倒推 5 阶段科学备赛时间表
 */
export function buildReversePrepPlan(
  deadlineStr: string,
  now: Date = new Date()
): ReversePrepStage[] {
  const target = parseYMD(deadlineStr);
  if (!target) return [];

  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

  return STAGE_BLUEPRINT.map((stage, idx) => {
    const dt = new Date(target);
    dt.setDate(dt.getDate() - stage.weeksBefore * 7);
    const isPast = dt.getTime() < todayMidnight;
    return {
      step: idx + 1,
      title: stage.title,
      weeksBefore: stage.weeksBefore,
      targetDateStr: formatYMD(dt),
      deliverable: stage.deliverable,
      isPast,
    };
  });
}
