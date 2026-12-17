(() => {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navigation");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "关闭导航" : "打开导航");
  }
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("click", event => {
    if (!toggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener("focusin", event => {
    if (!nav.contains(event.target) && event.target !== toggle) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });

  for (const modal of document.querySelectorAll("dialog")) {
    modal.querySelector("[data-close]").addEventListener("click", () => modal.close());
    modal.addEventListener("click", event => {
      if (event.target === modal) modal.close();
    });
    modal.addEventListener("close", () => {
      if (nav.contains(document.activeElement) && !nav.offsetWidth) toggle.focus();
    });
  }

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      // An active root worker already caches and serves the entire static site.
      // The first visit installs the local worker and its parent so a fresh
      // offline visit to either entry point can open the rest of the site.
      if (navigator.serviceWorker.controller || !navigator.onLine) return;
      const script = document.currentScript;
      const rootWorker = new URL("../sw.js", script?.src || location.href);
      const pageWorker = new URL("./sw.js", location.href);
      const workers = new Set([rootWorker.href, pageWorker.href]);
      Promise.all([...workers].map(url => navigator.serviceWorker.register(url))).catch(() => {
        // A restricted browser can still use the online site.
        document.documentElement.dataset.offline = "unavailable";
      });
    });
  }
})();
