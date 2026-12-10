const root = document.documentElement;
const DEFAULTS = { enabled: true, brightness: 1, contrast: 0.95 };

// Set synchronously (default on) to avoid a white flash; storage may turn it off.
root.setAttribute("data-cdark", "");

function apply(s) {
  if (s.enabled) root.setAttribute("data-cdark", "");
  else root.removeAttribute("data-cdark");
  root.style.setProperty("--cd-bright", s.brightness);
  root.style.setProperty("--cd-contrast", s.contrast);
}

const load = () => chrome.storage.local.get(DEFAULTS, apply);
load();
chrome.storage.onChanged.addListener(load);

// Re-assert if the page strips our attribute (SPA re-renders).
new MutationObserver(() => {
  chrome.storage.local.get(DEFAULTS, (s) => {
    if (s.enabled && !root.hasAttribute("data-cdark")) apply(s);
  });
}).observe(root, { attributes: true, attributeFilter: ["data-cdark"] });

// Tag banner boxes: a box that wraps an inline background image and has
// (nearly) the same size as it. Text on such banners must keep its original
// (usually white) color, so dark.css undoes the inversion on the whole box.
function tagBanners() {
  for (const el of document.querySelectorAll('[style*="url("]')) {
    const p = el.parentElement;
    if (!p || p.hasAttribute("data-cd-banner")) continue;
    const a = el.getBoundingClientRect();
    if (a.width < 150 || a.height < 50) continue;
    const b = p.getBoundingClientRect();
    if (Math.abs(a.width - b.width) < 6 && Math.abs(a.height - b.height) < 6) {
      p.setAttribute("data-cd-banner", "");
    }
  }
}

let pending = false;
function schedule() {
  if (pending) return;
  pending = true;
  setTimeout(() => { pending = false; tagBanners(); }, 250);
}
new MutationObserver(schedule).observe(root, { childList: true, subtree: true });
document.addEventListener("DOMContentLoaded", schedule);
window.addEventListener("load", schedule);
window.addEventListener("resize", schedule);
