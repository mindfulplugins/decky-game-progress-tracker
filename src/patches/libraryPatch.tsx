/**
 * Attempts to patch Steam's library grid/list view to show progress badge overlays
 * on game capsule art. Uses afterPatch from decky-frontend-lib to wrap the component
 * that renders each game tile. Falls back silently if the target component changes
 * between Steam client updates.
 */

import { afterPatch, findModuleChild } from "decky-frontend-lib";
import { createElement, Fragment } from "react";
import { getGameProgress } from "../store";
import { StatusBadge } from "../components/StatusBadge";

type UnpatchFn = () => void;

const OVERLAY_STYLE: React.CSSProperties = {
  position: "absolute",
  bottom: "5px",
  left: "5px",
  zIndex: 10,
  pointerEvents: "none",
};

function wrapWithBadge(ret: any, appId: number): any {
  const progress = getGameProgress(appId);
  if (!progress) return ret;

  return createElement(
    "div",
    { style: { position: "relative", display: "contents" } },
    ret,
    createElement(
      "div",
      { style: OVERLAY_STYLE },
      createElement(StatusBadge, { progress, size: 20 })
    )
  );
}

/**
 * Tries to locate the GameCapsule component used in the library grid and patch it.
 * Returns a cleanup function (no-op if the patch was not applied).
 */
export function patchLibrary(): UnpatchFn {
  const cleanups: UnpatchFn[] = [];

  try {
    // Find the module that renders individual game capsule tiles.
    // Steam uses "GameCapsule" as a display name in some builds.
    const capsuleModule = findModuleChild((m: any) => {
      if (typeof m !== "object" || m == null) return undefined;
      for (const key of Object.keys(m)) {
        const v = m[key];
        if (
          typeof v === "function" &&
          (v.displayName === "GameCapsule" ||
            v.displayName === "LibraryGameCapsule" ||
            v.render?.toString?.().includes("GameCapsule"))
        ) {
          return m[key];
        }
      }
      return undefined;
    });

    if (capsuleModule) {
      // afterPatch injects into the render output; we read appid from component props
      const unpatch = afterPatch(
        capsuleModule.prototype ?? capsuleModule,
        "render",
        function (this: any, _args: unknown[], ret: any) {
          const appId =
            this?.props?.appid ??
            this?.props?.appId ??
            this?.props?.overview?.appid;
          if (appId == null) return ret;
          return wrapWithBadge(ret, Number(appId));
        }
      );
      cleanups.push(unpatch);
    }
  } catch (e) {
    console.warn("[GameProgressTracker] Library patch could not be applied:", e);
  }

  return () => cleanups.forEach((fn) => fn());
}
