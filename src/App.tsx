import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ALL_COMPETITIONS } from './data/competitions';
import { ALL_JOURNALS } from './data/journals';
import { ALL_CONFERENCES } from './data/conferences';
import { MAJORS, MAJOR_MAP } from './data/majors';
import type {
  Competition,
  Conference,
  Journal,
  MajorId,
  SavedItem,
  SavedStatus,
} from './types/academic';
import { buildRouteHash, parseRouteHash } from './utils/deepLink';
import {
  loadPrepChecklist,
  loadRecentVisits,
  loadRoadmapDone,
  loadSavedItems,
  loadTheme,
  recordRecentVisit,
  savePrepChecklist,
  saveRoadmapDone,
  saveSavedItems,
  saveTheme,
  type RecentVisit,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { HomePortal } from './components/HomePortal';
import { MajorSpacePage } from './components/MajorSpacePage';
import { DetailSlideOver } from './components/DetailSlideOver';
import { CommandPalette } from './components/CommandPalette';
import { MyListDrawer } from './components/MyListDrawer';
import { ContributeModal } from './components/ContributeModal';
import { DirectoryModal } from './components/DirectoryModal';
import { PrepGuideModal } from './components/PrepGuideModal';
import { ScrollToTop } from './components/ScrollToTop';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Toast } from './components/Toast';
import { Footer } from './components/Footer';

export default function App() {
  const competitionsMap = useMemo(
    () => Object.fromEntries(ALL_COMPETITIONS.map((c) => [c.id, c])),
    []
  );
  const journalsMap = useMemo(
    () => Object.fromEntries(ALL_JOURNALS.map((j) => [j.id, j])),
    []
  );
  const conferencesMap = useMemo(
    () => Object.fromEntries(ALL_CONFERENCES.map((c) => [c.id, c])),
    []
  );

  // 启动时一次性解析深度链接（支持 #/major/textile?comp=tex-zhiguang 与 #/major/cs?section=journals）
  const initialRoute = useMemo(() => parseRouteHash(window.location.hash), []);

  const [activeMajorId, setActiveMajorId] = useState<MajorId | null>(
    initialRoute.majorId
  );
  const [initialFreeJournals, setInitialFreeJournals] = useState(
    initialRoute.section === 'journals'
  );
  const [detailComp, setDetailComp] = useState<Competition | null>(() =>
    initialRoute.compId ? competitionsMap[initialRoute.compId] ?? null : null
  );

  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [savedItems, setSavedItems] = useState<SavedItem[]>(() => loadSavedItems());
  const [roadmapDone, setRoadmapDone] = useState<string[]>(() => loadRoadmapDone());
  const [prepChecklist, setPrepChecklist] = useState<string[]>(() =>
    loadPrepChecklist()
  );
  const [recents, setRecents] = useState<RecentVisit[]>(() => loadRecentVisits());

  const [searchOpen, setSearchOpen] = useState(false);
  const [myListOpen, setMyListOpen] = useState(false);
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [contributeState, setContributeState] = useState<{
    open: boolean;
    prefillMajor?: string;
  }>({ open: false });

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const notify = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  // 启动时如果深度链接携带 ?section=journals，平滑定位
  useEffect(() => {
    if (initialRoute.majorId && initialRoute.section) {
      const targetId = `section-${initialRoute.section}`;
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 128;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 240);
    }
  }, [initialRoute.majorId, initialRoute.section]);

  // 监听浏览器前进 / 后退 & 外部 Hash 变化
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseRouteHash(window.location.hash);
      setActiveMajorId(parsed.majorId);
      setInitialFreeJournals(parsed.section === 'journals');
      setDetailComp(parsed.compId ? competitionsMap[parsed.compId] ?? null : null);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [competitionsMap]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveSavedItems(savedItems);
  }, [savedItems]);

  useEffect(() => {
    saveRoadmapDone(roadmapDone);
  }, [roadmapDone]);

  useEffect(() => {
    savePrepChecklist(prepChecklist);
  }, [prepChecklist]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const syncHashQuietly = (hash: string) => {
    if (window.location.hash !== hash) {
      window.history.replaceState(null, '', hash);
    }
  };

  const navigateHome = () => {
    setInitialFreeJournals(false);
    setActiveMajorId(null);
    setDetailComp(null);
    const nextHash = buildRouteHash({ majorId: null });
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToMajor = (majorId: MajorId, section?: string) => {
    const majorObj = MAJOR_MAP[majorId];
    if (majorObj) {
      setRecents((prev) =>
        recordRecentVisit(prev, {
          kind: 'major',
          id: majorId,
          label: majorObj.name,
        })
      );
    }

    setInitialFreeJournals(section === 'journals');
    setActiveMajorId(majorId);
    setDetailComp(null);

    const nextHash = buildRouteHash({ majorId, section });
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }

    if (section) {
      setTimeout(() => {
        const el = document.getElementById(`section-${section}`);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 128;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 240);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openCompetitionDetail = (comp: Competition) => {
    setDetailComp(comp);
    setRecents((prev) =>
      recordRecentVisit(prev, {
        kind: 'competition',
        id: comp.id,
        label: comp.name,
      })
    );
    syncHashQuietly(
      buildRouteHash({ majorId: activeMajorId, compId: comp.id })
    );
  };

  const closeCompetitionDetail = () => {
    setDetailComp(null);
    syncHashQuietly(buildRouteHash({ majorId: activeMajorId }));
  };

  const majorCompCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const m of MAJORS) {
      counts[m.id] = ALL_COMPETITIONS.filter((c) => c.majors.includes(m.id)).length;
    }
    return counts;
  }, []);

  const savedMap = useMemo(
    () =>
      Object.fromEntries(
        savedItems.map((item) => [`${item.itemType}:${item.itemId}`, item])
      ),
    [savedItems]
  );

  const toggleSaveItem = (
    itemType: SavedItem['itemType'],
    itemId: string,
    title?: string
  ) => {
    const key = `${itemType}:${itemId}`;
    setSavedItems((prev) => {
      const exists = prev.some((s) => `${s.itemType}:${s.itemId}` === key);
      if (exists) {
        notify(title ? `已移出清单：${title}` : '已移出我的清单');
        return prev.filter((s) => `${s.itemType}:${s.itemId}` !== key);
      }
      notify(title ? `已加入清单：${title}` : '已加入我的清单');
      return [
        {
          itemType,
          itemId,
          status: 'interested',
          note: '',
          savedAt: new Date().toISOString(),
        },
        ...prev,
      ];
    });
  };

  const handleUpdateSavedStatus = (key: string, status: SavedStatus) => {
    setSavedItems((prev) =>
      prev.map((s) => (`${s.itemType}:${s.itemId}` === key ? { ...s, status } : s))
    );
  };

  const handleUpdateSavedNote = (key: string, note: string) => {
    setSavedItems((prev) =>
      prev.map((s) => (`${s.itemType}:${s.itemId}` === key ? { ...s, note } : s))
    );
  };

  const handleRemoveSaved = (key: string) => {
    setSavedItems((prev) => prev.filter((s) => `${s.itemType}:${s.itemId}` !== key));
  };

  const handleToggleRoadmapStep = (stepId: string) => {
    setRoadmapDone((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
    );
  };

  const handleTogglePrepCheck = (id: string) => {
    setPrepChecklist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-dvh pb-20 md:pb-0 flex flex-col bg-[#F8F9FB] text-zinc-900 dark:bg-[#050507] dark:text-zinc-100">
      <Navbar
        activeMajorId={activeMajorId}
        majorCompCounts={majorCompCounts}
        onGoHome={navigateHome}
        onSelectMajor={(id) => navigateToMajor(id)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        savedCount={savedItems.length}
        onOpenMyList={() => setMyListOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenContribute={() => setContributeState({ open: true })}
        onOpenDirectory={() => setDirectoryOpen(true)}
        onOpenGuide={() => setGuideOpen(true)}
      />

      <main className="relative z-0 isolate flex-1">
        <AnimatePresence mode="wait">
          {activeMajorId === null ? (
            <motion.div
              key="home-portal"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <HomePortal
                competitions={ALL_COMPETITIONS}
                journals={ALL_JOURNALS}
                conferences={ALL_CONFERENCES}
                onEnterMajor={navigateToMajor}
                onSelectCompetition={openCompetitionDetail}
                onOpenContribute={(prefillMajor) =>
                  setContributeState({ open: true, prefillMajor })
                }
                onOpenDirectory={() => setDirectoryOpen(true)}
                onOpenGuide={() => setGuideOpen(true)}
                onNotify={notify}
              />
            </motion.div>
          ) : (
            <motion.div
              key={`major-${activeMajorId}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <MajorSpacePage
                majorId={activeMajorId}
                competitions={ALL_COMPETITIONS}
                journals={ALL_JOURNALS}
                conferences={ALL_CONFERENCES}
                savedMap={savedMap}
                roadmapDone={roadmapDone}
                onBackHome={navigateHome}
                onToggleSaveCompetition={(c: Competition) =>
                  toggleSaveItem('competition', c.id, c.shortName)
                }
                onToggleSaveJournal={(j: Journal) =>
                  toggleSaveItem('journal', j.id, j.abbr)
                }
                onToggleSaveConference={(conf: Conference) =>
                  toggleSaveItem('conference', conf.id, conf.abbr)
                }
                onSelectCompetition={openCompetitionDetail}
                onToggleRoadmapStep={handleToggleRoadmapStep}
                onNotify={notify}
                initialFreeJournalsOnly={initialFreeJournals}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onOpenContribute={() => setContributeState({ open: true })} />

      <DetailSlideOver
        competition={detailComp}
        activeMajorId={activeMajorId}
        isSaved={Boolean(detailComp && savedMap[`competition:${detailComp.id}`])}
        onToggleSave={(c) => toggleSaveItem('competition', c.id, c.shortName)}
        onSelectMajor={(id) => navigateToMajor(id)}
        onClose={closeCompetitionDetail}
        onNotify={notify}
      />

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        competitions={ALL_COMPETITIONS}
        journals={ALL_JOURNALS}
        conferences={ALL_CONFERENCES}
        recents={recents}
        theme={theme}
        onEnterMajor={(id) => navigateToMajor(id)}
        onSelectCompetition={openCompetitionDetail}
        onOpenDirectory={() => setDirectoryOpen(true)}
        onOpenGuide={() => setGuideOpen(true)}
        onOpenContribute={() => setContributeState({ open: true })}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
      />

      <DirectoryModal
        open={directoryOpen}
        onClose={() => setDirectoryOpen(false)}
        onJumpToCompetition={(compId) => {
          const found = competitionsMap[compId];
          if (found) openCompetitionDetail(found);
        }}
      />

      <PrepGuideModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        checkedIds={prepChecklist}
        onToggleCheck={handleTogglePrepCheck}
      />

      <MyListDrawer
        open={myListOpen}
        onClose={() => setMyListOpen(false)}
        savedItems={savedItems}
        competitionsMap={competitionsMap}
        journalsMap={journalsMap}
        conferencesMap={conferencesMap}
        onUpdateStatus={handleUpdateSavedStatus}
        onUpdateNote={handleUpdateSavedNote}
        onRemove={handleRemoveSaved}
        onOpenCompetitionDetail={openCompetitionDetail}
      />

      <ContributeModal
        open={contributeState.open}
        initialMajorName={contributeState.prefillMajor}
        onClose={() => setContributeState({ open: false })}
      />

      <MobileBottomNav
        isHome={activeMajorId === null}
        savedCount={savedItems.length}
        directoryOpen={directoryOpen}
        guideOpen={guideOpen}
        searchOpen={searchOpen}
        myListOpen={myListOpen}
        onGoHome={navigateHome}
        onOpenDirectory={() => setDirectoryOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenGuide={() => setGuideOpen(true)}
        onOpenMyList={() => setMyListOpen(true)}
      />

      <ScrollToTop />
      <Toast message={toastMsg} />
    </div>
  );
}
