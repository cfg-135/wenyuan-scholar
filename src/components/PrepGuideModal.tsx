import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  Circle,
  ClipboardCheck,
  HelpCircle,
  ShieldCheck,
  X,
} from 'lucide-react';

interface PrepGuideModalProps {
  open: boolean;
  onClose: () => void;
  checkedIds: string[];
  onToggleCheck: (id: string) => void;
}

const PRE_SUBMIT_CHECKLIST = [
  {
    id: 'chk-1',
    title: '核对本校教务处最新《学科竞赛目录与保研加分细则》',
    desc: '确认目标赛事在本校属于特A / A类还是 B 类，以及排名第几作者（负责人/核心成员）有加分。',
  },
  {
    id: 'chk-2',
    title: '确认参赛资格、年级与组队人数上限（防违规取消资格）',
    desc: '留意是否允许跨校组队、是否允许研究生混编、单人最多可参与几个项目。',
  },
  {
    id: 'chk-3',
    title: '提前联系指导老师并确认实验室/经费报销支持',
    desc: '打样耗材、开发板、差旅费及中文核心版面费通常可通过大创或导师课题经费报销。',
  },
  {
    id: 'chk-4',
    title: '核验官方格式规范、匿名盲审要求与查重率红线',
    desc: '国赛网评常要求“全盲审”（正文及图片不得出现校名、导师名与个人姓名），违者直接零分！',
  },
  {
    id: 'chk-5',
    title: '提前 5 天走完学院/教务处/团委纸质盖章流程',
    desc: '报名表与推荐表盖章最容易卡在周末或老师出差，务必预留至少 1 周缓冲。',
  },
  {
    id: 'chk-6',
    title: '完成核心支撑佐证材料（专利受理号 / 软著 / 第三方检测报告 / 演示视频）',
    desc: '同等创新度下，有实测数据曲线与 2 分钟高清演示视频的作品胜率高出 3 倍。',
  },
  {
    id: 'chk-7',
    title: '核查投稿期刊是否默认勾选了高价 OA（避免天价版面费陷阱）',
    desc: 'Elsevier / Springer / IEEE / ACS 混合刊录用签协议时务必选 Subscription（非 OA）即可 0 元免费发表！',
  },
  {
    id: 'chk-8',
    title: '至少提前 48 小时完成官网最终提交并下载回执截图',
    desc: '避开截止日最后 3 小时全国服务器崩溃拥堵，提交后重新下载 PDF 检查有无乱码。',
  },
];

const GUIDE_FAQS = [
  {
    q: '教育部 84 项白名单、校定 A/B 类和行业顶赛有什么区别？',
    a: '中国高等教育学会发布的《全国普通高校大学生竞赛分析报告》含 84 项权威榜单（俗称“白名单”），官方本身不叫 A/B 类；各高校再结合本校学科优势，把白名单和本学科顶级行业赛（例如纺织强校对“纺织之光/溢达杯”、航校对“CADC/CUADC”）划分为校内 A 类（最高保研加分）与 B 类。',
  },
  {
    q: '国际 SCI 期刊真的有完全不要版面费、一分钱不花的吗？',
    a: '完全有，而且非常多！主要有两类：① 传统订阅/混合期刊（如 IEEE Transactions、Elsevier 的 CEJ/AST/MSSP/Carbohydrate Polymers、Springer 的 Cellulose/Fibers & Polymers、SAGE 的 TRJ），投稿和录用协议选择 Non-OA（Subscription）即 0 元免费发表；② 钻石 OA（如 JMLR、JOSS、Beilstein J. Nanotech.），作者读者双向永久免费！',
  },
  {
    q: '大一大二零基础，应该先打哪些比赛最容易出成果？',
    a: '建议遵循“低门槛白名单 + 基础能力赛”起手：通用方向先冲美赛（MCM/ICM）、三创赛、大物实验、成图大赛；软件方向先打蓝桥杯、天梯赛；纺织方向先打绿棉杯、未来设计师 NCDA；大二上立刻找年轻导师立项大创并进实验室。',
  },
  {
    q: '一个实验室课题/大创项目，可以同时参加多个比赛吗？',
    a: '可以合规“一鱼多吃”！但要针对不同赛事侧重点深度重构：科技实测版打“挑战杯大挑”与“专业顶赛”，商业化落地版打“国创赛（互联网+）”与“小挑”，绿色降碳效益版打“节能减排”，核心实验数据整理后发一篇免版面费 SCI/核心论文。注意严禁把往届已获国奖的完全原样作品重复申报同一赛事。',
  },
  {
    q: '怎么避开“水赛”和“收费野鸡期刊”？',
    a: '三看原则：① 看主办单位（优先教育部/团中央/工信部/国家一级学会/教指委）；② 看是否在本站「84+34 目录」或本校教务处加分目录内；③ 凡是动辄收取高额报名费、承诺交钱就能拿奖或宣称“快速录用包发”的野鸡机构一律直接拉黑！',
  },
  {
    q: '怎么把我的专业或更多好比赛加进 WenYuan Scholar？',
    a: '点击网站右上角「开源共建」，填完表单即可 30 秒生成标准 TypeScript/JSON 代码，提交 GitHub Pull Request 或发给文源科技负责人即可合并上线，一起服务全国学弟学妹！',
  },
];

export function PrepGuideModal({
  open,
  onClose,
  checkedIds,
  onToggleCheck,
}: PrepGuideModalProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const doneCount = PRE_SUBMIT_CHECKLIST.filter((c) => checkedIds.includes(c.id)).length;
  const pct = Math.round((doneCount / PRE_SUBMIT_CHECKLIST.length) * 100);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="guide-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/55 p-0 sm:p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="flex max-h-[90dvh] sm:max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl sm:rounded-2xl border-t sm:border border-zinc-200 bg-white pb-[env(safe-area-inset-bottom)] sm:pb-0 shadow-2xl dark:border-white/10 dark:bg-[#0B0C10]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-center pt-2.5 pb-0.5 sm:hidden">
              <span className="h-1.5 w-11 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            </div>
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-100 px-6 py-4 dark:border-white/[0.06]">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <BookOpenCheck className="h-3.5 w-3.5" />
              Competition & Publishing Field Guide
            </div>
            <h2 className="mt-1 text-lg font-bold text-zinc-900 dark:text-white">
              大学生竞赛避坑、保研认定指南 & 8 项交件前核对清单
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭指南"
            className="rounded-xl p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* 1. 赛事级别速览 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/50 p-4 dark:border-indigo-500/25 dark:bg-indigo-500/[0.07]">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                <ShieldCheck className="h-4 w-4" />
                教育部 84 项白名单（核心 A/B 类）
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                全国高校保研综测最通用硬通货，如国创赛、挑战杯、数模、电赛、化工设计、金相、ICPC、蓝桥杯。
              </p>
            </div>
            <div className="rounded-xl border border-violet-200/80 bg-violet-50/50 p-4 dark:border-violet-500/25 dark:bg-violet-500/[0.07]">
              <div className="text-xs font-bold text-violet-700 dark:text-violet-300">
                细分行业教指委/学会顶赛
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                特色学科强校高度认可的垂直王牌，如纺织之光、溢达杯、CADC 飞行器、SAMPE 复材、高分子实验。
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-4 dark:border-emerald-500/25 dark:bg-emerald-500/[0.07]">
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                免版面费 SCI / 钻石 OA 论文
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                竞赛实验数据沉淀发论文，选传统订阅非 OA 或钻石 OA 即可零成本见刊，避开 2 万元高价纯 OA 坑！
              </p>
            </div>
          </div>

          {/* 2. 8 项交件前核对清单（带进度条） */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                  参赛 / 投稿前 8 项防踩坑核对清单（自动本地保存）
                </h3>
              </div>
              <div className="flex items-center gap-2.5 text-xs">
                <div className="h-1.5 w-28 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  {doneCount}/8 ({pct}%)
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {PRE_SUBMIT_CHECKLIST.map((item) => {
                const done = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleCheck(item.id)}
                    className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                      done
                        ? 'border-emerald-500/30 bg-emerald-500/[0.06]'
                        : 'border-zinc-200/80 bg-zinc-50/40 hover:border-zinc-300 dark:border-white/[0.07] dark:bg-white/[0.02]'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    ) : (
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                    )}
                    <div className="min-w-0">
                      <div
                        className={`text-xs font-semibold leading-snug ${
                          done ? 'line-through text-zinc-400' : 'text-zinc-900 dark:text-zinc-100'
                        }`}
                      >
                        {item.title}
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {item.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. 高频 FAQ 折叠手风琴 */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                选赛、保研与免版面费投稿 6 大高频问题
              </h3>
            </div>
            <div className="divide-y divide-zinc-200/70 rounded-xl border border-zinc-200/80 dark:divide-white/[0.06] dark:border-white/[0.08]">
              {GUIDE_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="bg-white dark:bg-[#0B0C10]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-semibold text-zinc-900 hover:bg-zinc-50 dark:text-zinc-100 dark:hover:bg-white/[0.03]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
