import {
  definePlugin,
  ServerAPI,
  staticClasses,
} from "decky-frontend-lib";
import { VFC } from "react";
import { ProgressPanel } from "./components/ProgressPanel";
import { initStore } from "./store";
import { patchLibrary } from "./patches/libraryPatch";

// Plugin icon — simple layered-circles SVG
const PluginIcon: VFC = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "1em", height: "1em" }}>
    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
    <polygon points="9,7 19,12 9,17" fill="currentColor" />
  </svg>
);

export default definePlugin((serverAPI: ServerAPI) => {
  // Boot persistence layer
  initStore(serverAPI);

  // Best-effort library overlay patches (degrades gracefully on Steam updates)
  const unpatchLibrary = patchLibrary();

  return {
    title: <div className={staticClasses.Title}>Game Progress</div>,
    content: <ProgressPanel serverAPI={serverAPI} />,
    icon: <PluginIcon />,
    onDismount() {
      unpatchLibrary();
    },
  };
});
