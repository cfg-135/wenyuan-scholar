import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Code2, Copy, GitPullRequest, X } from 'lucide-react';
import { MAJORS } from '../data/majors';
import type { MajorId } from '../types/academic';

interface ContributeModalProps {
  open: boolean;
  initialMajorName?: string;
  onClose: () => void;
}

export function ContributeModal({
  open,
  initialMajorName,
  onClose,
}: ContributeModalProps) {
  const [entryType, setEntryType] = useState<'competition' | 'journal' | 'conference'>('competition');
  const [major, setMajor] = useState<MajorId>('textile');
  const [name, setName] = useState('');
  const [shortName, setShortName] = useState('');
  const [url, setUrl] = useState('https://');
  const [deadline, setDeadline] = useState('2027-06-15');
  const [extra, setExtra] = useState('');
  const [isFree, setIsFree] = useState(true);
  const [copied, setCopied] = useState(false);

  const generatedJSON = useMemo(() => {
    const slug = (shortName || name || 'custom-item')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'new-item';

    if (entryType === 'competition') {
      return JSON.stringify(
        {
          id: `${major}-${slug}`,
          name: name || '示例：全国大学生XX专业创新大赛',
          shortName: shortName || 'XX创新大赛',
          organizer: extra || '教育部相关教指委 / 国家一级学会',
          url,
          level: '行业顶级',
          isWhitelist: false,
          scope: major === 'general' ? 'general' : 'major',
          majors: [major],
          difficulty: '进阶实战',
          teamSize: '2-5人',
          undergradFriendly: true,
          registrationDeadline: deadline,
          competitionTime: '详见官网当年通知',
          typicalMonths: [4, 5, 6, 8],
          cycle: '每年一届',
          summary: '请补充一句话核心赛事亮点与含金量说明。',
          tips: ['请补充 1-2 条真实备赛/拿奖经验。'],
          tags: ['社区共建', '专业推荐'],
        },
        null,
        2
      );
    }

    if (entryType === 'journal') {
      return JSON.stringify(
        {
          id: `j-${slug}`,
          name: name || 'Journal of Example Science',
          abbr: shortName || 'JES',
          publisher: extra || 'Elsevier / Springer',
          url,
          majors: [major],
          indexing: ['SCI 二区', 'EI'],
          impactFactor: '4.5',
          reviewCycle: '1.5 - 3 个月',
          feeType: isFree ? 'hybrid_free' : 'paid_oa',
          isFree,
          apcNote: isFree
            ? '✅ 免版面费！选择传统订阅（非 OA）模式零费用发表。'
            : '⚠️ 收费 OA 期刊，投稿前请确认课题组经费支持。',
          undergradFriendly: true,
          summary: '请补充期刊收稿方向与对本科/研究生的友好度。',
          tags: isFree ? ['免版面费', '社区共建'] : ['OA期刊', '社区共建'],
        },
        null,
        2
      );
    }

    return JSON.stringify(
      {
        id: `conf-${slug}`,
        name: name || 'International Conference on Example Engineering',
        abbr: shortName || 'ICEE 2027',
        rank: extra || '领域顶会 (EI)',
        majors: [major],
        url,
        paperDeadline: deadline,
        conferenceDate: '2027-10-15 ~ 10-18',
        location: '中国 / International',
        studentFriendly: true,
        feeNote: '投稿免费，学生代表享注册费折扣。',
        summary: '请补充会议收录范围与学术影响力简介。',
        tags: ['社区共建', '学生友好'],
      },
      null,
      2
    );
  }, [entryType, major, name, shortName, url, deadline, extra, isFree]);

  const targetFilePath =
    entryType === 'competition'
      ? `src/data/competitions/${major}.ts`
      : entryType === 'journal'
        ? 'src/data/journals.ts'
        : 'src/data/conferences.ts';

  const handleCopy = () => {
    navigator.clipboard?.writeText(generatedJSON).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="contrib-backdrop"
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
            className="relative max-h-[90dvh] sm:max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl sm:rounded-2xl border-t sm:border border-zinc-200 bg-white px-5 pt-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:p-6 shadow-2xl dark:border-white/10 dark:bg-[#0B0C10]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-center pb-2 sm:hidden">
              <span className="h-1.5 w-11 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            </div>
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
          <GitPullRequest className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider">Open Source PR Generator</span>
        </div>
        <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
          {initialMajorName
            ? `认领共建「${initialMajorName}」专业站 · 生成标准数据`
            : '开源共建 · 30 秒生成标准专业数据（无缝集成主站）'}
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          文源科技不同专业/部门的同学只需填写下方表单，即可一键生成规范数据代码，粘贴到{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-blue-600 dark:bg-white/10 dark:text-blue-300">
            {targetFilePath}
          </code>{' '}
          提交 Pull Request 即可秒级上线！
        </p>

        {/* Type Switch */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {(
            [
              { id: 'competition', label: '🏆 新增学科竞赛' },
              { id: 'journal', label: '📖 新增免费/核心期刊' },
              { id: 'conference', label: '📅 新增学术会议' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setEntryType(t.id)}
              className={`rounded-xl border py-2 text-xs font-bold transition ${
                entryType === t.id
                  ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300'
                  : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Form Side */}
          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                所属专业频道
              </label>
              <select
                value={major}
                onChange={(e) => setMajor(e.target.value as MajorId)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 dark:border-white/10 dark:bg-[#0B0E14] dark:text-white"
              >
                {MAJORS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                全称
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="如：全国大学生XX学科创新大赛"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  简称 / 缩写
                </label>
                <input
                  type="text"
                  value={shortName}
                  onChange={(e) => setShortName(e.target.value)}
                  placeholder="如：XX大赛 / TRJ"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {entryType === 'journal' ? '出版社' : entryType === 'conference' ? '会议等级' : '主办单位'}
                </label>
                <input
                  type="text"
                  value={extra}
                  onChange={(e) => setExtra(e.target.value)}
                  placeholder={entryType === 'journal' ? 'Elsevier / IEEE' : '教育部 / 学会'}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                官方网址 URL
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
              />
            </div>

            {entryType !== 'journal' ? (
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  截止日期（YYYY-MM-DD）
                </label>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
                />
              </div>
            ) : (
              <label className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 font-semibold text-emerald-800 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFree}
                  onChange={(e) => setIsFree(e.target.checked)}
                  className="h-4 w-4 accent-emerald-600"
                />
                <span>支持零版面费（传统订阅非 OA / 钻石 OA 免费发表）</span>
              </label>
            )}
          </div>

          {/* Code Output Side */}
          <div className="flex flex-col rounded-xl border border-slate-200 bg-slate-950 text-slate-100 overflow-hidden dark:border-white/10">
            <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2 text-[11px]">
              <span className="inline-flex items-center gap-1.5 font-mono text-slate-400">
                <Code2 className="h-3.5 w-3.5 text-blue-400" />
                {targetFilePath}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 font-semibold text-white hover:bg-white/20"
              >
                {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? '已复制!' : '一键复制'}</span>
              </button>
            </div>
            <pre className="flex-1 overflow-auto p-3.5 font-mono text-[11px] leading-relaxed text-emerald-300">
              {generatedJSON}
            </pre>
          </div>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
