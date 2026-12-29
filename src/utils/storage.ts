import type { SavedItem, SavedStatus } from '../types/academic';

const STORAGE_KEYS = {
  SAVED_ITEMS: 'wenyuan_scholar_saved_v1',
  ROADMAP_DONE: 'wenyuan_scholar_roadmap_done_v1',
  PREP_CHECKLIST: 'wenyuan_scholar_prep_checklist_v1',
  RECENT_VISITS: 'wenyuan_scholar_recents_v1',
  THEME: 'wenyuan_scholar_theme_v3',
} as const;

export interface RecentVisit {
  kind: 'major' | 'competition';
  id: string;
  label: string;
  visitedAt: number;
}

export function loadSavedItems(): SavedItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SAVED_ITEMS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSavedItems(items: SavedItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SAVED_ITEMS, JSON.stringify(items));
  } catch {
    // ignore
  }
}

export function loadRoadmapDone(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ROADMAP_DONE);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRoadmapDone(ids: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ROADMAP_DONE, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

export function loadPrepChecklist(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PREP_CHECKLIST);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePrepChecklist(ids: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PREP_CHECKLIST, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

export function loadRecentVisits(): RecentVisit[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RECENT_VISITS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function recordRecentVisit(
  prev: RecentVisit[],
  entry: Omit<RecentVisit, 'visitedAt'>
): RecentVisit[] {
  const next: RecentVisit[] = [
    { ...entry, visitedAt: Date.now() },
    ...prev.filter((r) => !(r.kind === entry.kind && r.id === entry.id)),
  ].slice(0, 6);
  try {
    localStorage.setItem(STORAGE_KEYS.RECENT_VISITS, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.THEME);
    if (raw === 'dark' || raw === 'light') return raw;
  } catch {
    // ignore
  }
  return 'light'; // V3 默认 Dub.co / Fumadocs 高级清透浅灰白纸感
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch {
    // ignore
  }
}

export const STATUS_LABELS: Record<SavedStatus, { label: string; color: string }> = {
  interested: {
    label: '已收藏 / 观望',
    color: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
  },
  preparing: {
    label: '组队 / 备赛投稿中',
    color: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
  },
  submitted: {
    label: '已报名 / 已投稿',
    color: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  },
  awarded: {
    label: '已获奖 / 已录用 🎉',
    color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  },
};
