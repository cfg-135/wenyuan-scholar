export type MajorId = 'general' | 'textile' | 'cs' | 'chem_mat' | 'aero' | 'ee_me';

export type MainTab = 'competitions' | 'journals' | 'conferences' | 'roadmaps';

export interface MajorProfile {
  id: MajorId;
  name: string;
  shortName: string;
  enName: string;
  tagline: string;
  description: string;
  careerPaths: string[];
  aliases: string[]; // 细分专业别名，用于首页大搜索框智能直达
  accentColor: string;
  glowRgb: string;   // 如 '139, 92, 246' 用于 Spotlight 光标聚光灯与极光氛围
  badgeBg: string;
  badgeText: string;
  featured?: boolean;
}

export type CompetitionLevel = '国家A类' | '国家B类' | '国际级' | '行业顶级';

export type CompetitionDifficulty = '入门友好' | '进阶实战' | '硬核冲奖';

export interface Competition {
  id: string;
  name: string;
  shortName: string;
  organizer: string;
  url: string;
  level: CompetitionLevel;
  isWhitelist: boolean; // 是否入选教育部高教学会84项竞赛榜单
  scope: 'general' | 'major';
  majors: MajorId[];
  difficulty: CompetitionDifficulty;
  teamSize: string;
  undergradFriendly: boolean;
  /** 报名截止日期 YYYY-MM-DD（或本年度最新周期参考日期） */
  registrationDeadline: string;
  /** 作品提交 / 决赛时间描述 */
  competitionTime: string;
  /** 常年活跃月份 1-12，用于全年12个月竞赛时间轴 */
  typicalMonths: number[];
  /** 举办周期说明 */
  cycle: string;
  /** 简明介绍 */
  summary: string;
  /** 备赛与保研/拿奖实用攻略 */
  tips: string[];
  tags: string[];
}

export type FeeType =
  | 'free_subscription' // 传统订阅模式：选非OA作者免版面费
  | 'diamond_oa'        // 钻石OA：读者作者双向完全免费
  | 'hybrid_free'       // 混合期刊：可选非OA免版面费，OA需付费
  | 'low_fee'           // 国内核心/高校学报：低版面费或基金/本校减免
  | 'paid_oa';          // 纯OA收费期刊：需支付高额APC（避坑标注）

export interface Journal {
  id: string;
  name: string;
  abbr: string;
  publisher: string;
  url: string;
  majors: MajorId[];
  indexing: string[]; // 如 ['SCI 一区', 'Top', 'EI', '中文核心']
  impactFactor?: string;
  reviewCycle: string;
  feeType: FeeType;
  /** 是否支持零版面费（免费）发表 */
  isFree: boolean;
  /** 透明费用与避坑说明 */
  apcNote: string;
  undergradFriendly: boolean;
  summary: string;
  tags: string[];
}

export interface Conference {
  id: string;
  name: string;
  abbr: string;
  rank: string; // 如 'CCF-A', '行业顶会', 'EI核心', '国内顶会'
  majors: MajorId[];
  url: string;
  abstractDeadline?: string; // YYYY-MM-DD
  paperDeadline: string;     // YYYY-MM-DD
  conferenceDate: string;    // 如 '2027-06-14 ~ 06-19'
  location: string;
  studentFriendly: boolean;
  feeNote: string;
  summary: string;
  tags: string[];
}

export interface RoadmapStepItem {
  id: string;
  title: string;
  type: 'competition' | 'skill' | 'research' | 'career';
  description: string;
  recommendedTargets?: string[];
}

export interface RoadmapStage {
  grade: string;      // 如 '大一 · 筑基启蒙期'
  subtitle: string;
  goal: string;
  items: RoadmapStepItem[];
}

export interface MajorRoadmap {
  majorId: MajorId;
  headline: string;
  overview: string;
  careerTracks: {
    name: string;
    focus: string;
    keyCompetitions: string[];
  }[];
  stages: RoadmapStage[];
}

export type SavedStatus = 'interested' | 'preparing' | 'submitted' | 'awarded';

export interface SavedItem {
  itemType: 'competition' | 'journal' | 'conference';
  itemId: string;
  status: SavedStatus;
  note: string;
  savedAt: string;
}
