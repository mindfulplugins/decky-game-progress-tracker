import { ServerAPI } from "decky-frontend-lib";
import {
  GameProgress,
  ProgressStore,
  MainStoryStatus,
  ExtraContentStatus,
} from "./types";

let _api: ServerAPI;
let _store: ProgressStore = {};
let _listeners: Array<() => void> = [];

export async function initStore(api: ServerAPI): Promise<void> {
  _api = api;
  const res = await api.callPluginMethod<Record<string, never>, { store: ProgressStore }>(
    "get_all_statuses",
    {}
  );
  if (res.success) {
    _store = res.result.store ?? {};
    _notify();
  }
}

function _notify() {
  _listeners.forEach((fn) => fn());
}

export function subscribeStore(listener: () => void): () => void {
  _listeners.push(listener);
  return () => {
    _listeners = _listeners.filter((fn) => fn !== listener);
  };
}

export function getGameProgress(appId: number): GameProgress | undefined {
  return _store[String(appId)];
}

export function getAllProgress(): ProgressStore {
  return _store;
}

export async function setGameProgress(progress: GameProgress): Promise<void> {
  const entry: GameProgress = { ...progress, updatedAt: Date.now() };
  _store[String(progress.appId)] = entry;
  _notify();
  await _api.callPluginMethod("set_game_status", {
    app_id: progress.appId,
    status: entry,
  });
}

export async function deleteGameProgress(appId: number): Promise<void> {
  delete _store[String(appId)];
  _notify();
  await _api.callPluginMethod("delete_game_status", { app_id: appId });
}

export function createDefaultProgress(appId: number): GameProgress {
  return {
    appId,
    mainStory: MainStoryStatus.NotStarted,
    extraContent: ExtraContentStatus.NotApplicable,
    tags: { grindy: false, timeKiller: false },
    updatedAt: Date.now(),
  };
}
