import type { MajorProfile } from '../types/academic';

export const MAJORS: MajorProfile[] = [
  {
    id: 'textile',
    name: '纺织工程 · 轻化与服装',
    shortName: '纺织工程',
    enName: 'Textile, Dyeing & Smart Fabrics',
    tagline: '高性能纤维 · 生态染整 · 非织造 · 智能可穿戴',
    description:
      '覆盖现代纺织工程、纱线面料、非织造材料、绿色染整、智能可穿戴织物及高性能纤维编织复合材料。',
    careerPaths: ['高性能纤维与复材研发', '功能性/智能面料工程', '绿色生态染整工程师', '服装数字化与供应链'],
    aliases: [
      '纺织',
      '纺织工程',
      '轻化',
      '轻化工程',
      '染整',
      '印染',
      '非织造',
      '非织造材料与工程',
      '无纺布',
      '服装',
      '服装设计与工程',
      '服装设计',
      '针织',
      '纱线',
      '面料',
      '纤维',
      '智能织物',
      '丝绸',
      '复合材料',
      'textile',
    ],
    accentColor: '#8b5cf6',
    glowRgb: '139, 92, 246',
    badgeBg: 'bg-violet-500/10',
    badgeText: 'text-violet-600 dark:text-violet-300',
    featured: true,
  },
  {
    id: 'cs',
    name: '软件工程 · 计算机与 AI',
    shortName: '软件 / 计算机',
    enName: 'Software Engineering, CS & AI',
    tagline: '算法竞赛 · 全栈开发 · 大模型 AI · 开源社区',
    description:
      '聚焦算法程序设计、全栈软件工程、人工智能大模型、网络空间安全与开源社区实战赛道。',
    careerPaths: ['后端/全栈软件开发', 'AI算法与大模型研发', '网络安全与系统架构', '开源生态与科研深造'],
    aliases: [
      '软件',
      '软件工程',
      '计算机',
      '计算机科学与技术',
      '计科',
      '人工智能',
      'ai',
      '大模型',
      '数据科学',
      '大数据',
      '数据科学与大数据技术',
      '网络安全',
      '信息安全',
      '网络空间安全',
      '网安',
      '物联网',
      '物联网工程',
      '数字媒体技术',
      '数媒',
      '智能科学与技术',
      'cs',
      'se',
    ],
    accentColor: '#38bdf8',
    glowRgb: '56, 189, 248',
    badgeBg: 'bg-sky-500/10',
    badgeText: 'text-sky-600 dark:text-sky-300',
  },
  {
    id: 'chem_mat',
    name: '材料科学与化学工程',
    shortName: '材料与化工',
    enName: 'Materials Science & Chemical Eng.',
    tagline: '化工流程仿真 · 金相实验 · 高分子 · 新能源催化',
    description:
      '覆盖化工流程设计、金相显微分析、高分子与先进复合材料、新能源催化及热处理工艺竞赛与科研。',
    careerPaths: ['新能源电池/半导体材料', '化工工艺与流程仿真', '高分子与复合材料研发', '检测分析与高校科研'],
    aliases: [
      '材料',
      '材料科学与工程',
      '材料工程',
      '化工',
      '化学工程',
      '化学工程与工艺',
      '应用化学',
      '应化',
      '化学',
      '高分子',
      '高分子材料与工程',
      '无机非金属',
      '金属材料',
      '材料成型',
      '材控',
      '过程装备',
      '过控',
      '冶金',
      '冶金工程',
      '新能源材料',
      '生物工程',
      '制药工程',
      '环境工程',
    ],
    accentColor: '#10b981',
    glowRgb: '16, 185, 129',
    badgeBg: 'bg-emerald-500/10',
    badgeText: 'text-emerald-600 dark:text-emerald-300',
  },
  {
    id: 'aero',
    name: '飞行器设计与航空航天',
    shortName: '飞行器设计',
    enName: 'Aerospace & Aircraft Design',
    tagline: '总体气动 · 真机试飞 · 低空无人机 · 力学基石',
    description:
      '聚焦固定翼/旋翼/微型飞行器总体设计、空气动力学与力学分析、无人机自主控制及航空复材轻量化结构。',
    careerPaths: ['航空航天院所总体设计', '低空经济与无人机研发', '飞控算法与气动仿真', '航空复合材料结构工程'],
    aliases: [
      '飞行器',
      '飞行器设计',
      '飞行器设计与工程',
      '飞行器制造',
      '飞行器动力',
      '航空',
      '航天',
      '航空航天',
      '航空航天工程',
      '无人机',
      '无人驾驶航空器',
      '低空经济',
      '力学',
      '工程力学',
      '理论与应用力学',
      '空气动力学',
      '探测制导',
      '航模',
      'aerospace',
    ],
    accentColor: '#f59e0b',
    glowRgb: '245, 158, 11',
    badgeBg: 'bg-amber-500/10',
    badgeText: 'text-amber-600 dark:text-amber-300',
  },
  {
    id: 'ee_me',
    name: '电子信息与机械自动化',
    shortName: '电子 / 机械',
    enName: 'Electronics, Robotics & Mech.',
    tagline: '硬核电赛 · 芯片嵌入式 · 机器人机甲 · 智能制造',
    description:
      '覆盖硬件电路、嵌入式与集成电路、机器人机甲与智能车控制、机械创新设计与智能制造核心赛道。',
    careerPaths: ['嵌入式与IC芯片设计', '机器人与具身智能研发', '工业自动化与PLC控制', '精密机械与结构设计'],
    aliases: [
      '电子',
      '电子信息',
      '电子信息工程',
      '电子科学与技术',
      '通信',
      '通信工程',
      '微电子',
      '集成电路',
      '芯片',
      '嵌入式',
      '自动化',
      '电气',
      '电气工程及其自动化',
      '机器人',
      '机器人工程',
      '机械',
      '机械工程',
      '机械设计制造及其自动化',
      '机电',
      '机械电子工程',
      '智能制造',
      '光电',
      '光电信息科学与工程',
      '测控',
      '测控技术与仪器',
      '车辆工程',
      '工业设计',
    ],
    accentColor: '#f43f5e',
    glowRgb: '244, 63, 94',
    badgeBg: 'bg-rose-500/10',
    badgeText: 'text-rose-600 dark:text-rose-300',
  },
  {
    id: 'general',
    name: '全专业通用必打赛道',
    shortName: '通用通识',
    enName: 'All Majors & Interdisciplinary',
    tagline: '国创赛/互联网+ · 挑战杯 · 数模国赛/美赛 · 大创',
    description:
      '不限专业背景的高含金量国家级综合竞赛、数理建模与创新创业项目，全学科保研与综测通用硬通货。',
    careerPaths: ['跨学科创新创业', '科研保研加分', '数据分析与咨询', '产品与项目管理'],
    aliases: [
      '通用',
      '全专业',
      '通识',
      '数模',
      '数学建模',
      '数学',
      '物理',
      '双创',
      '互联网+',
      '挑战杯',
      '大创',
      '外语',
      '电商',
      '跨专业',
    ],
    accentColor: '#6366f1',
    glowRgb: '99, 102, 241',
    badgeBg: 'bg-indigo-500/10',
    badgeText: 'text-indigo-600 dark:text-indigo-300',
  },
];

export const MAJOR_MAP: Record<string, MajorProfile> = Object.fromEntries(
  MAJORS.map((m) => [m.id, m])
);

export interface MajorSearchHit {
  major: MajorProfile;
  matchedAlias?: string;
  score: number;
}

/**
 * 智能专业别名搜索引擎：支持用户输入任意细分本科专业名秒级匹配对应专属主页
 */
export function searchMajorsByQuery(rawQuery: string): MajorSearchHit[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return MAJORS.map((major) => ({ major, score: 1 }));
  }

  const hits: MajorSearchHit[] = [];

  for (const major of MAJORS) {
    let bestScore = 0;
    let matchedAlias: string | undefined;

    const nameLower = major.name.toLowerCase();
    const shortLower = major.shortName.toLowerCase();

    if (nameLower === q || shortLower === q) {
      bestScore = 100;
    } else if (nameLower.includes(q) || shortLower.includes(q)) {
      bestScore = 85;
    }

    for (const alias of major.aliases) {
      const a = alias.toLowerCase();
      if (a === q) {
        bestScore = Math.max(bestScore, 98);
        matchedAlias = alias;
      } else if (a.includes(q) || q.includes(a)) {
        const s = a.startsWith(q) ? 90 : 75;
        if (s > bestScore) {
          bestScore = s;
          matchedAlias = alias;
        }
      }
    }

    if (bestScore === 0) {
      const fallbackHay = `${major.enName} ${major.tagline} ${major.description} ${major.careerPaths.join(' ')}`.toLowerCase();
      if (fallbackHay.includes(q)) {
        bestScore = 50;
      }
    }

    if (bestScore > 0) {
      hits.push({ major, matchedAlias, score: bestScore });
    }
  }

  hits.sort((a, b) => b.score - a.score);
  return hits;
}
