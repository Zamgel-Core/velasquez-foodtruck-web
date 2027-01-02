import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import App from "./App.tsx";
import "./index.css";
import { registerPwa } from "./pwa/registerPwa";

registerPwa();

// Only the public homepage is eligible. Staff, loyalty, order status and TV
// screens never load the analytics script. Exclude previews and local builds.
const publicHosts = new Set([
  "www.velasquezfoodtruck.com",
  "velasquezfoodtruck.com",
  "velasquez-foodtruck-web.vercel.app",
]);
function eligiblePublicView(): boolean {
  if (!publicHosts.has(window.location.hostname) || window.location.pathname !== "/") return false;
  if (document.referrer) {
    try {
      const referrer = new URL(document.referrer);
      if (referrer.search || referrer.hash) return false;
      if (publicHosts.has(referrer.hostname) && referrer.pathname !== "/") return false;
    } catch {
      return false;
    }
  }
  return true;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    {eligiblePublicView() && (
      <Analytics beforeSend={(event) => {
        if (!eligiblePublicView() || event.type !== "pageview") return null;
        const url = new URL(event.url, window.location.origin);
        if (!publicHosts.has(url.hostname) || url.pathname !== "/") return null;
        url.search = "";
        url.hash = "";
        return { ...event, url: url.toString() };
      }} />
    )}
  </StrictMode>,
);
