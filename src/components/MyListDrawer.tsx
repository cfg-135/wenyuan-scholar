import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bookmark,
  CalendarPlus,
  Check,
  Copy,
  ExternalLink,
  Trash2,
  X,
} from 'lucide-react';
import type {
  Competition,
  Conference,
  Journal,
  SavedItem,
  SavedStatus,
} from '../types/academic';
import { STATUS_LABELS } from '../utils/storage';
import { computeDDL } from '../utils/ddlEngine';
import { downloadICSFile, type CalendarEventInput } from '../utils/icsExporter';
import { useMediaQuery } from '../hooks/useMediaQuery';

interface MyListDrawerProps {
  open: boolean;
  onClose: () => void;
  savedItems: SavedItem[];
  competitionsMap: Record<string, Competition>;
  journalsMap: Record<string, Journal>;
  conferencesMap: Record<string, Conference>;
  onUpdateStatus: (key: string, status: SavedStatus) => void;
  onUpdateNote: (key: string, note: string) => void;
  onRemove: (key: string) => void;
  onOpenCompetitionDetail: (comp: Competition) => void;
}

export function MyListDrawer({
  open,
  onClose,
  savedItems,
  competitionsMap,
  journalsMap,
  conferencesMap,
  onUpdateStatus,
  onUpdateNote,
  onRemove,
  onOpenCompetitionDetail,
}: MyListDrawerProps) {
  const [copied, setCopied] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 768px)');

  const handleBatchExportICS = () => {
    const events: CalendarEventInput[] = [];
    for (const s of savedItems) {
      if (s.itemType === 'competition') {
        const c = competitionsMap[s.itemId];
        if (!c) continue;
        const ddl = computeDDL(c.registrationDeadline);
        events.push({
          uid: c.id,
          title: `[竞赛DDL] ${c.name}`,
          dateStr: ddl.effectiveDateStr,
          description: `状态：${STATUS_LABELS[s.status].label}\n备注：${s.note || '无'}\n官网：${c.url}`,
          url: c.url,
        });
      } else if (s.itemType === 'conference') {
        const conf = conferencesMap[s.itemId];
        if (!conf) continue;
        const ddl = computeDDL(conf.paperDeadline);
        events.push({
          uid: conf.id,
          title: `[会议截稿] ${conf.abbr} (${conf.rank})`,
          dateStr: ddl.effectiveDateStr,
          description: `${conf.name}\n状态：${STATUS_LABELS[s.status].label}\n备注：${s.note || '无'}\n官网：${conf.url}`,
          url: conf.url,
          location: conf.location,
        });
      }
    }

    if (events.length === 0) return;
    downloadICSFile(events, '我的文源学术与竞赛DDL清单.ics', '我的文源学术与竞赛清单');
  };

  const handleCopyMarkdown = () => {
    const lines = ['# 我的竞赛与学术投稿计划（导出自 WenYuan Scholar）', ''];
    for (const s of savedItems) {
      if (s.itemType === 'competition' && competitionsMap[s.itemId]) {
        const c = competitionsMap[s.itemId];
        lines.push(
          `- [ ] **[竞赛] ${c.name}** (${c.level}) | 截止: \`${c.registrationDeadline}\` | 状态: ${STATUS_LABELS[s.status].label} | [官网](${c.url})${s.note ? ` — 备注: ${s.note}` : ''}`
        );
      } else if (s.itemType === 'journal' && journalsMap[s.itemId]) {
        const j = journalsMap[s.itemId];
        lines.push(
          `- [ ] **[期刊] ${j.name}** (${j.isFree ? '免版面费' : '常规/OA'}) | 状态: ${STATUS_LABELS[s.status].label} | [官网](${j.url})${s.note ? ` — 备注: ${s.note}` : ''}`
        );
      } else if (s.itemType === 'conference' && conferencesMap[s.itemId]) {
        const conf = conferencesMap[s.itemId];
        lines.push(
          `- [ ] **[会议] ${conf.abbr} (${conf.rank})** | 截稿: \`${conf.paperDeadline}\` | 状态: ${STATUS_LABELS[s.status].label} | [CFP](${conf.url})${s.note ? ` — 备注: ${s.note}` : ''}`
        );
      }
    }
    navigator.clipboard?.writeText(lines.join('\n')).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const calendarEligibleCount = savedItems.filter(
    (s) => s.itemType === 'competition' || s.itemType === 'conference'
  ).length;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mylist-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] flex items-end md:items-stretch md:justify-end bg-black/50 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.aside
            key={`mylist-${isDesktop ? 'd' : 'm'}`}
            initial={isDesktop ? { x: '100%' } : { y: '100%' }}
            animate={isDesktop ? { x: 0 } : { y: 0 }}
            exit={isDesktop ? { x: '100%' } : { y: '100%' }}
            drag={isDesktop ? false : 'y'}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.35 }}
            onDragEnd={(_, info) => {
              if (!isDesktop && (info.offset.y > 100 || info.velocity.y > 500)) {
                onClose();
              }
            }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            className="flex w-full flex-col bg-white shadow-2xl dark:bg-[#0B0C10] max-h-[88dvh] rounded-t-3xl border-t border-zinc-200 pb-[env(safe-area-inset-bottom)] dark:border-white/10 md:h-full md:max-h-none md:max-w-md md:rounded-none md:border-t-0 md:border-l md:pb-0"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Bottom Sheet Grabber */}
            <div className="flex justify-center pt-2.5 pb-1 md:hidden cursor-grab active:cursor-grabbing">
              <span className="h-1.5 w-11 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            </div>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4 dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                <Bookmark className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                <div>
                  <h2 className="text-base font-bold text-zinc-950 dark:text-white">
                    我的备赛与投稿清单
                  </h2>
                  <p className="text-[11px] text-zinc-400">
                    点击收藏竞赛可直接打开攻略与倒推计算器
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Batch Export Toolbar */}
            {savedItems.length > 0 && (
              <div className="flex items-center gap-2 border-b border-zinc-100 bg-zinc-50/70 px-5 py-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
                <button
                  type="button"
                  disabled={calendarEligibleCount === 0}
                  onClick={handleBatchExportICS}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 disabled:opacity-40 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  <span>批量导出日历 ({calendarEligibleCount})</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copied ? '已复制 MD' : '复制 Markdown'}</span>
                </button>
              </div>
            )}

            {/* Saved List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {savedItems.length === 0 ? (
                <div className="py-20 text-center">
                  <Bookmark className="mx-auto h-10 w-10 text-zinc-300 dark:text-zinc-700" />
                  <p className="mt-3 text-sm font-semibold text-zinc-600 dark:text-zinc-300">
                    清单还是空的
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    点击任意竞赛、免费期刊或会议的收藏图标，即可在此统一追踪状态并批量导出全年日历！
                  </p>
                </div>
              ) : (
                savedItems.map((saved) => {
                  const key = `${saved.itemType}:${saved.itemId}`;
                  const compObj =
                    saved.itemType === 'competition'
                      ? competitionsMap[saved.itemId]
                      : undefined;
                  const title =
                    saved.itemType === 'competition'
                      ? compObj?.name
                      : saved.itemType === 'journal'
                        ? journalsMap[saved.itemId]?.name
                        : conferencesMap[saved.itemId]?.name;
                  const url =
                    saved.itemType === 'competition'
                      ? compObj?.url
                      : saved.itemType === 'journal'
                        ? journalsMap[saved.itemId]?.url
                        : conferencesMap[saved.itemId]?.url;
                  const typeBadge =
                    saved.itemType === 'competition'
                      ? '竞赛'
                      : saved.itemType === 'journal'
                        ? '期刊'
                        : '会议';

                  if (!title) return null;

                  return (
                    <div
                      key={key}
                      className="rounded-xl border border-zinc-200/80 bg-white p-3.5 shadow-2xs dark:border-white/[0.08] dark:bg-[#12141B]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="inline-block rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-bold text-zinc-600 dark:bg-white/10 dark:text-zinc-300">
                            {typeBadge}
                          </span>
                          {compObj ? (
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onOpenCompetitionDetail(compObj);
                              }}
                              className="mt-1 block text-left text-sm font-bold text-zinc-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400 leading-snug"
                            >
                              {title}
                            </button>
                          ) : (
                            <h4 className="mt-1 text-sm font-bold text-zinc-900 dark:text-white leading-snug">
                              {title}
                            </h4>
                          )}
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {url && (
                            <a
                              href={url}
                              target="_blank"
                              rel="noreferrer"
                              className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-indigo-600 dark:hover:bg-white/10"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => onRemove(key)}
                            className="rounded-lg p-1 text-zinc-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-2.5 flex items-center gap-2">
                        <select
                          value={saved.status}
                          onChange={(e) => onUpdateStatus(key, e.target.value as SavedStatus)}
                          className={`rounded-lg px-2 py-1 text-[11px] font-semibold focus:outline-none ${STATUS_LABELS[saved.status].color}`}
                        >
                          {(Object.keys(STATUS_LABELS) as SavedStatus[]).map((st) => (
                            <option key={st} value={st} className="bg-white text-zinc-900">
                              {STATUS_LABELS[st].label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <input
                        type="text"
                        value={saved.note}
                        onChange={(e) => onUpdateNote(key, e.target.value)}
                        placeholder="添加个人备注（如：队友联系方式 / 指导老师 / 论文进度）..."
                        className="mt-2 w-full rounded-lg border border-zinc-200/80 bg-zinc-50/70 px-2.5 py-1.5 text-xs text-zinc-700 placeholder:text-zinc-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200"
                      />
                    </div>
                  );
                })
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
