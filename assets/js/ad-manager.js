(() => {
  "use strict";

  const config = window.MYTOOLS_AD_CONFIG || {};
  const placements = config.placements || {};

  function runMarkup(target, markup) {
    if (!target || typeof markup !== "string" || !markup.trim()) return false;

    // Parse the provider snippet, then recreate scripts so normal script tags execute.
    const template = document.createElement("template");
    template.innerHTML = markup.trim();
    const scripts = Array.from(template.content.querySelectorAll("script"));

    target.replaceChildren(template.content.cloneNode(true));

    scripts.forEach(original => {
      const script = document.createElement("script");
      Array.from(original.attributes).forEach(attr => script.setAttribute(attr.name, attr.value));
      script.text = original.textContent || "";
      original.replaceWith(script);
    });

    target.hidden = false;
    target.classList.add("ad-loaded");
    return true;
  }

  function init() {
    const toolSlot = document.getElementById("pdf-ad-banner");
    const listSlot = document.getElementById("pdf-list-ad-banner");

    [toolSlot, listSlot].filter(Boolean).forEach(slot => {
      slot.hidden = true;
      slot.replaceChildren();
    });

    if (config.enabled !== true) return;

    if (typeof config.headCode === "string" && config.headCode.trim()) {
      runMarkup(document.head, config.headCode);
    }

    runMarkup(toolSlot, placements.tool || "");
    runMarkup(listSlot, placements.list || "");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
