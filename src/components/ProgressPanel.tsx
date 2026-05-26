import { VFC, useState, useEffect, useCallback } from "react";
import {
  PanelSection,
  PanelSectionRow,
  ButtonItem,
  ToggleField,
  Focusable,
  ServerAPI,
  Router,
} from "decky-frontend-lib";
import {
  GameProgress,
  MainStoryStatus,
  ExtraContentStatus,
} from "../types";
import {
  getGameProgress,
  setGameProgress,
  deleteGameProgress,
  createDefaultProgress,
  subscribeStore,
} from "../store";
import { StatusBadge } from "./StatusBadge";
import {
  InProgressIcon,
  MainCompletedIcon,
  ExtraNotStartedIcon,
  ExtraInProgressIcon,
  FullyCompletedIcon,
  GrindyIcon,
  TimeKillerIcon,
} from "../icons";

interface Props {
  serverAPI: ServerAPI;
}

function getCurrentAppId(): number | null {
  // Running game takes priority
  const running = Router.MainRunningApp;
  if (running?.appid) return Number(running.appid);

  // Try to pull appid from the current library route
  const path = window.location.pathname;
  const match = path.match(/\/library\/app\/(\d+)/);
  if (match) return Number(match[1]);

  return null;
}

function useCurrentAppId(): number | null {
  const [appId, setAppId] = useState<number | null>(getCurrentAppId);

  useEffect(() => {
    const interval = setInterval(() => {
      const id = getCurrentAppId();
      setAppId((prev) => (prev !== id ? id : prev));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return appId;
}

function useProgress(appId: number | null): [GameProgress | null, () => void] {
  const [progress, setProgress] = useState<GameProgress | null>(
    appId != null ? (getGameProgress(appId) ?? null) : null
  );

  const refresh = useCallback(() => {
    setProgress(appId != null ? (getGameProgress(appId) ?? null) : null);
  }, [appId]);

  useEffect(() => {
    refresh();
    const unsub = subscribeStore(refresh);
    return unsub;
  }, [refresh]);

  return [progress, refresh];
}

const BTN: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
};

const ACTIVE_BORDER = "2px solid rgba(255,255,255,0.9)";
const INACTIVE_BORDER = "2px solid transparent";

export const ProgressPanel: VFC<Props> = () => {
  const appId = useCurrentAppId();
  const [progress, refresh] = useProgress(appId);

  const ensureProgress = useCallback((): GameProgress => {
    if (progress) return progress;
    return createDefaultProgress(appId!);
  }, [progress, appId]);

  const setMain = useCallback(
    async (status: MainStoryStatus) => {
      if (appId == null) return;
      const p = ensureProgress();
      await setGameProgress({ ...p, mainStory: status });
      refresh();
    },
    [appId, ensureProgress, refresh]
  );

  const setExtra = useCallback(
    async (status: ExtraContentStatus) => {
      if (appId == null) return;
      const p = ensureProgress();
      await setGameProgress({ ...p, extraContent: status });
      refresh();
    },
    [appId, ensureProgress, refresh]
  );

  const toggleTag = useCallback(
    async (tag: "grindy" | "timeKiller") => {
      if (appId == null) return;
      const p = ensureProgress();
      await setGameProgress({
        ...p,
        tags: { ...p.tags, [tag]: !p.tags[tag] },
      });
      refresh();
    },
    [appId, ensureProgress, refresh]
  );

  const clearProgress = useCallback(async () => {
    if (appId == null) return;
    await deleteGameProgress(appId);
    refresh();
  }, [appId, refresh]);

  if (appId == null) {
    return (
      <PanelSection>
        <PanelSectionRow>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", textAlign: "center", padding: "8px 0" }}>
            Open or focus a game to track its progress.
          </div>
        </PanelSectionRow>
      </PanelSection>
    );
  }

  const main = progress?.mainStory ?? MainStoryStatus.NotStarted;
  const extra = progress?.extraContent ?? ExtraContentStatus.NotApplicable;
  const tags = progress?.tags ?? { grindy: false, timeKiller: false };

  return (
    <Focusable>
      {/* Live badge preview */}
      {progress && (
        <PanelSection>
          <PanelSectionRow>
            <div style={{ display: "flex", justifyContent: "center", padding: "4px 0 2px" }}>
              <StatusBadge progress={progress} size={28} />
            </div>
          </PanelSectionRow>
        </PanelSection>
      )}

      {/* Main Story */}
      <PanelSection title="Main Story">
        <PanelSectionRow>
          <ButtonItem
            layout="below"
            style={{ border: main === MainStoryStatus.NotStarted ? ACTIVE_BORDER : INACTIVE_BORDER }}
            onClick={() => setMain(MainStoryStatus.NotStarted)}
          >
            <div style={BTN}>Not Started</div>
          </ButtonItem>
        </PanelSectionRow>
        <PanelSectionRow>
          <ButtonItem
            layout="below"
            style={{ border: main === MainStoryStatus.InProgress ? ACTIVE_BORDER : INACTIVE_BORDER }}
            onClick={() => setMain(MainStoryStatus.InProgress)}
          >
            <div style={BTN}>
              <InProgressIcon size={18} />
              In Progress
            </div>
          </ButtonItem>
        </PanelSectionRow>
        <PanelSectionRow>
          <ButtonItem
            layout="below"
            style={{ border: main === MainStoryStatus.Completed ? ACTIVE_BORDER : INACTIVE_BORDER }}
            onClick={() => setMain(MainStoryStatus.Completed)}
          >
            <div style={BTN}>
              <MainCompletedIcon size={18} />
              Completed
            </div>
          </ButtonItem>
        </PanelSectionRow>
      </PanelSection>

      {/* Extra Content — only show when main story is at least started */}
      {main !== MainStoryStatus.NotStarted && (
        <PanelSection title="Extra Content / DLC">
          <PanelSectionRow>
            <ButtonItem
              layout="below"
              style={{ border: extra === ExtraContentStatus.NotApplicable ? ACTIVE_BORDER : INACTIVE_BORDER }}
              onClick={() => setExtra(ExtraContentStatus.NotApplicable)}
            >
              <div style={BTN}>None / N/A</div>
            </ButtonItem>
          </PanelSectionRow>
          <PanelSectionRow>
            <ButtonItem
              layout="below"
              style={{ border: extra === ExtraContentStatus.NotStarted ? ACTIVE_BORDER : INACTIVE_BORDER }}
              onClick={() => setExtra(ExtraContentStatus.NotStarted)}
            >
              <div style={BTN}>
                <ExtraNotStartedIcon size={18} />
                Not Started
              </div>
            </ButtonItem>
          </PanelSectionRow>
          <PanelSectionRow>
            <ButtonItem
              layout="below"
              style={{ border: extra === ExtraContentStatus.InProgress ? ACTIVE_BORDER : INACTIVE_BORDER }}
              onClick={() => setExtra(ExtraContentStatus.InProgress)}
            >
              <div style={BTN}>
                <ExtraInProgressIcon size={18} />
                In Progress
              </div>
            </ButtonItem>
          </PanelSectionRow>
          <PanelSectionRow>
            <ButtonItem
              layout="below"
              style={{ border: extra === ExtraContentStatus.Completed ? ACTIVE_BORDER : INACTIVE_BORDER }}
              onClick={() => setExtra(ExtraContentStatus.Completed)}
            >
              <div style={BTN}>
                <FullyCompletedIcon size={18} />
                Completed
              </div>
            </ButtonItem>
          </PanelSectionRow>
        </PanelSection>
      )}

      {/* Gameplay Tags */}
      <PanelSection title="Gameplay Tags">
        <PanelSectionRow>
          <ToggleField
            label={
              <div style={BTN}>
                <GrindyIcon size={18} />
                Grindy
              </div>
            }
            description="Game has heavy grinding sections"
            checked={tags.grindy}
            onChange={() => toggleTag("grindy")}
          />
        </PanelSectionRow>
        <PanelSectionRow>
          <ToggleField
            label={
              <div style={BTN}>
                <TimeKillerIcon size={18} />
                Time Killer
              </div>
            }
            description="Time flies — great for long sessions"
            checked={tags.timeKiller}
            onChange={() => toggleTag("timeKiller")}
          />
        </PanelSectionRow>
      </PanelSection>

      {/* Clear */}
      {progress && (
        <PanelSection>
          <PanelSectionRow>
            <ButtonItem layout="below" onClick={clearProgress}>
              Clear Progress Data
            </ButtonItem>
          </PanelSectionRow>
        </PanelSection>
      )}
    </Focusable>
  );
};
