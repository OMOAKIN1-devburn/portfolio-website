import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Fonts, installed through npm (self-hosted, no Google request)
import "@fontsource-variable/fraunces/index.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";

// ===== FONT AWESOME: OFFLINE VERSION (active) =====
// Installed with: npm i @fortawesome/fontawesome-free@6.5.2
import "@fortawesome/fontawesome-free/css/all.min.css";
// ===== FONT AWESOME: ONLINE VERSION =====
// To use the CDN instead: comment out the line above, uncomment the <link> in index.html.

import "./index.css";
import App from "./App";
import { missingContent } from "./content";

// While you develop, the browser console lists what you still need to fill in.
if (import.meta.env.DEV) {
  const missing = missingContent();
  if (missing.length) console.warn("Still to fill in (src/content.ts):\n- " + missing.join("\n- "));
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);