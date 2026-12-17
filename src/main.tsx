import "@earthal-labs/regolith-ui/style.css";
import { setWorkerUrl } from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

// Ein Bundler verschiebt den MapLibre-Worker, deshalb muss seine URL gesetzt werden.
setWorkerUrl(workerUrl);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
