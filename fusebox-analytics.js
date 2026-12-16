(() => {
  const script = document.currentScript;
  const SITE_SLUG = script?.dataset.site || "name-tec";
  const API_URL = "https://name-tec-server.onrender.com/api/analytics/track";

  function getId(storage, key) {
    try {
      let id = storage.getItem(key);
      if (!id) {
        id = crypto.randomUUID();
        storage.setItem(key, id);
      }
      return id;
    } catch {
      return crypto.randomUUID();
    }
  }

  const visitorId = getId(localStorage, `pinout_visitor_${SITE_SLUG}`);
  const sessionId = getId(sessionStorage, `pinout_session_${SITE_SLUG}`);

  function track(eventType) {
    if (document.visibilityState === "hidden") return;

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        siteSlug: SITE_SLUG,
        visitorId,
        sessionId,
        path: location.pathname,
        eventType
      }),
      keepalive: true
    }).catch(() => {});
  }

  track("pageview");
  setInterval(() => track("heartbeat"), 60000);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      track("heartbeat");
    }
  });
})();
