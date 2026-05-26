export enum MainStoryStatus {
  NotStarted = "not_started",
  InProgress = "in_progress",
  Completed = "completed",
}

export enum ExtraContentStatus {
  NotApplicable = "not_applicable",
  NotStarted = "not_started",
  InProgress = "in_progress",
  Completed = "completed",
}

export interface GameplayTags {
  grindy: boolean;
  timeKiller: boolean;
}

export interface GameProgress {
  appId: number;
  mainStory: MainStoryStatus;
  extraContent: ExtraContentStatus;
  tags: GameplayTags;
  updatedAt: number;
}

export type ProgressStore = Record<string, GameProgress>;

export type OverallStatus =
  | "not_started"
  | "in_progress"
  | "main_completed"
  | "extra_in_progress"
  | "fully_completed";

export function getOverallStatus(p: GameProgress): OverallStatus {
  if (p.mainStory === MainStoryStatus.NotStarted) return "not_started";
  if (p.mainStory === MainStoryStatus.InProgress) return "in_progress";
  if (p.mainStory === MainStoryStatus.Completed) {
    if (
      p.extraContent === ExtraContentStatus.NotApplicable ||
      p.extraContent === ExtraContentStatus.NotStarted
    )
      return "main_completed";
    if (p.extraContent === ExtraContentStatus.InProgress)
      return "extra_in_progress";
    if (p.extraContent === ExtraContentStatus.Completed) return "fully_completed";
  }
  return "not_started";
}
