import { VFC } from "react";
import { GameProgress, getOverallStatus } from "../types";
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
  progress: GameProgress;
  size?: number;
}

const BADGE_STYLE: React.CSSProperties = {
  display: "flex",
  flexDirection: "row",
  gap: "3px",
  alignItems: "center",
};

const SHADOW: React.CSSProperties = {
  filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.8))",
};

export const StatusBadge: VFC<Props> = ({ progress, size = 22 }) => {
  const overall = getOverallStatus(progress);

  const statusIcon = (() => {
    switch (overall) {
      case "in_progress":
        return <InProgressIcon size={size} style={SHADOW} />;
      case "main_completed":
        return <MainCompletedIcon size={size} style={SHADOW} />;
      case "extra_in_progress":
        return (
          <>
            <MainCompletedIcon size={size} style={SHADOW} />
            <ExtraInProgressIcon size={size} style={SHADOW} />
          </>
        );
      case "fully_completed":
        return <FullyCompletedIcon size={size} style={SHADOW} />;
      case "not_started":
      default:
        return null;
    }
  })();

  // extra-not-started badge shown separately alongside main completed
  const extraNotStartedBadge =
    overall === "main_completed" ? (
      <ExtraNotStartedIcon size={size} style={SHADOW} />
    ) : null;

  return (
    <div style={BADGE_STYLE}>
      {statusIcon}
      {extraNotStartedBadge}
      {progress.tags.grindy && <GrindyIcon size={size} style={SHADOW} />}
      {progress.tags.timeKiller && <TimeKillerIcon size={size} style={SHADOW} />}
    </div>
  );
};
