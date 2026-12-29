export type DDLStatus = 'urgent' | 'upcoming' | 'open' | 'passed';

export interface DDLInfo {
  targetDate: Date;
  effectiveDateStr: string;
  rolledOver: boolean;
  daysLeft: number;
  hoursLeft: number;
  totalHours: number;
  status: DDLStatus;
  label: string;
  progressPercent: number; // 距离截止越近进度越高（0-100）
}

function parseLocalEndOfDay(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 23, 59, 59, 999);
}

function formatDateYMD(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * 计算实时 DDL 倒计时，支持跨年智能顺延，保证开源静态站在未来年份依然可用
 */
export function computeDDL(
  dateStr: string,
  now: Date = new Date(),
  allowAnnualRollover = true
): DDLInfo {
  let target = parseLocalEndOfDay(dateStr);
  let rolledOver = false;

  if (allowAnnualRollover && target.getTime() < now.getTime()) {
    // 若已过本轮截止日，自动顺延到下一年同月同日并标注“下届预计”
    const nextTarget = new Date(target);
    while (nextTarget.getTime() < now.getTime()) {
      nextTarget.setFullYear(nextTarget.getFullYear() + 1);
    }
    target = nextTarget;
    rolledOver = true;
  }

  const diffMs = target.getTime() - now.getTime();
  if (diffMs <= 0) {
    return {
      targetDate: target,
      effectiveDateStr: formatDateYMD(target),
      rolledOver,
      daysLeft: 0,
      hoursLeft: 0,
      totalHours: 0,
      status: 'passed',
      label: '本轮已截止',
      progressPercent: 100,
    };
  }

  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  const daysLeft = Math.floor(totalHours / 24);
  const hoursLeft = totalHours % 24;

  let status: DDLStatus = 'open';
  if (daysLeft <= 14) {
    status = 'urgent';
  } else if (daysLeft <= 45) {
    status = 'upcoming';
  }

  const label =
    daysLeft === 0
      ? `剩 ${hoursLeft} 小时`
      : daysLeft <= 7
        ? `剩 ${daysLeft} 天 ${hoursLeft} 时`
        : `剩 ${daysLeft} 天`;

  // 以 180 天为可视窗口计算进度条饱满度
  const clampedDays = Math.min(180, Math.max(0, daysLeft));
  const progressPercent = Math.round(((180 - clampedDays) / 180) * 100);

  return {
    targetDate: target,
    effectiveDateStr: formatDateYMD(target),
    rolledOver,
    daysLeft,
    hoursLeft,
    totalHours,
    status,
    label,
    progressPercent,
  };
}

export function getDDLBadgeClasses(status: DDLStatus): string {
  switch (status) {
    case 'urgent':
      return 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30';
    case 'upcoming':
      return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30';
    case 'open':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30';
    case 'passed':
      return 'bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700';
  }
}

export function getDDLBarColor(status: DDLStatus): string {
  switch (status) {
    case 'urgent':
      return 'bg-rose-500';
    case 'upcoming':
      return 'bg-amber-500';
    case 'open':
      return 'bg-blue-500';
    case 'passed':
      return 'bg-slate-400';
  }
}
