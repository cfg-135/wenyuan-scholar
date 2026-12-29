import { GitPullRequest, Heart } from 'lucide-react';

interface FooterProps {
  onOpenContribute: () => void;
}

export function Footer({ onOpenContribute }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200/80 bg-white dark:border-white/[0.07] dark:bg-[#050507]">
      <div className="mx-auto max-w-[1200px] border-x border-transparent sm:border-zinc-200/80 px-5 py-9 sm:px-8 dark:sm:border-white/[0.07]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-bold text-zinc-950 dark:text-white">
              <span>文源科技 · 学术与竞赛开源导航（WenYuan Scholar）</span>
              <span className="rounded-md border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                MIT
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              每个专业独立成页 · 数据与视图 100% 解耦，欢迎各高校、各专业同学提 PR 共建全国大学生开源学术底座。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <button
              type="button"
              onClick={onOpenContribute}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 font-medium text-zinc-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:text-white"
            >
              <GitPullRequest className="h-3.5 w-3.5" />
              <span>提交新专业/新赛事数据</span>
            </button>
            <span className="inline-flex items-center gap-1 text-zinc-400">
              Built with <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" /> by WenYuan Tech
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
