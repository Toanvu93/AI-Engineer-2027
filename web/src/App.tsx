import { useCallback, useEffect, useState } from "react";
import { AccountMenu } from "./components/AccountMenu";
import { Header } from "./components/Header";
import { LoginDialog } from "./components/LoginDialog";
import { PlayerDialog } from "./components/PlayerDialog";
import { Sidebar } from "./components/Sidebar";
import { ROADMAP } from "./data/roadmap";
import { useCollapsed } from "./hooks/useCollapsed";
import { useHashTab } from "./hooks/useHashTab";
import { useProgress } from "./hooks/useProgress";
import { useSupabaseSync } from "./hooks/useSupabaseSync";
import { nextWeek } from "./lib/progress";
import type { PhaseId } from "./types";
import { KnowledgeView } from "./views/KnowledgeView";
import { ResourcesView } from "./views/ResourcesView";
import { RoadmapView } from "./views/RoadmapView";
import { TodayView } from "./views/TodayView";

const TOTAL = ROADMAP.weeks.length;

function phaseOfWeek(w: number): PhaseId {
  return ROADMAP.phases.find((p) => w >= p.weeks[0] && w <= p.weeks[1])?.id ?? 1;
}

function App() {
  const [tab, setTab] = useHashTab();
  const [collapsed, toggleSide] = useCollapsed();
  const { progress, setDone, setStart, setVideo, reset, replace } = useProgress(ROADMAP.start);
  const sync = useSupabaseSync(progress, replace);

  // Mở sẵn tuần tiếp theo và đúng giai đoạn của nó khi vào app.
  const [initialWeek] = useState(() => nextWeek(progress, TOTAL));
  const [roadmapPhase, setRoadmapPhase] = useState<PhaseId>(phaseOfWeek(initialWeek || TOTAL));
  const [knowGroup, setKnowGroup] = useState<PhaseId | "x">(phaseOfWeek(initialWeek || TOTAL));
  const [openWeeks, setOpenWeeks] = useState<ReadonlySet<number>>(
    () => new Set(initialWeek ? [initialWeek] : []),
  );
  const [flashWeek, setFlashWeek] = useState<number | null>(null);
  const [player, setPlayer] = useState<{ spec: string; title: string } | null>(null);
  // Hộp thoại đăng nhập: ghi lại id người dùng lúc mở, đổi người dùng (đăng nhập xong) thì tự đóng.
  const [loginFor, setLoginFor] = useState<string | null>(null);
  const userId = sync.user?.id ?? "";
  const loginOpen = loginFor !== null && loginFor === userId;

  const goToWeek = useCallback(
    (week: number) => {
      setRoadmapPhase(phaseOfWeek(week));
      setOpenWeeks((prev) => new Set(prev).add(week));
      setFlashWeek(week);
      setTab("roadmap");
    },
    [setTab],
  );

  useEffect(() => {
    if (flashWeek === null) return;
    document.getElementById(`w${String(flashWeek)}`)?.scrollIntoView({ block: "center" });
    const timer = setTimeout(() => {
      setFlashWeek(null);
    }, 1600);
    return () => {
      clearTimeout(timer);
    };
  }, [flashWeek]);

  const openLogin = (): void => {
    setLoginFor(userId);
  };
  const signOut = (): void => {
    void sync.signOut();
  };

  return (
    <>
      <div className="app">
        <Header
          status={sync.status}
          account={
            <AccountMenu
              variant="top"
              user={sync.user}
              onOpenLogin={openLogin}
              onSignOut={signOut}
            />
          }
        />
        <main id="view" className={`v-${tab}`} tabIndex={-1}>
          {tab === "today" ? (
            <TodayView
              progress={progress}
              setDone={setDone}
              setStart={setStart}
              reset={reset}
              onOpenWeek={goToWeek}
            />
          ) : null}
          {tab === "roadmap" ? (
            <RoadmapView
              progress={progress}
              phase={roadmapPhase}
              onPhase={setRoadmapPhase}
              openWeeks={openWeeks}
              setOpenWeeks={setOpenWeeks}
              flashWeek={flashWeek}
              setDone={setDone}
              setVideo={setVideo}
              onGoto={goToWeek}
            />
          ) : null}
          {tab === "knowledge" ? (
            <KnowledgeView
              progress={progress}
              setDone={setDone}
              group={knowGroup}
              onGroup={setKnowGroup}
            />
          ) : null}
          {tab === "resources" ? (
            <ResourcesView
              onWatch={(spec, title) => {
                setPlayer({ spec, title });
              }}
            />
          ) : null}
        </main>
      </div>
      <Sidebar
        tab={tab}
        onTab={setTab}
        collapsed={collapsed}
        onToggle={toggleSide}
        account={
          <AccountMenu
            variant="side"
            user={sync.user}
            onOpenLogin={openLogin}
            onSignOut={signOut}
          />
        }
      />
      <LoginDialog
        open={loginOpen}
        onClose={() => {
          setLoginFor(null);
        }}
        user={sync.user}
        onEmail={sync.signInEmail}
        onGithub={() => {
          void sync.signInGithub();
        }}
        onSignOut={signOut}
      />
      <PlayerDialog
        video={player}
        onClose={() => {
          setPlayer(null);
        }}
      />
    </>
  );
}

export default App;
