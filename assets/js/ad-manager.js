(() => {
  "use strict";

  const config = window.MYTOOLS_AD_CONFIG || {};
  const placements = config.placements || {};

  function runMarkup(target, markup) {
    if (!target || typeof markup !== "string" || !markup.trim()) return false;

    const template = document.createElement("template");
    template.innerHTML = markup.trim();
    const fragment = template.content;
    const scripts = Array.from(fragment.querySelectorAll("script"));

    // Recreate scripts while they are still in the fragment; they execute when appended.
    scripts.forEach(original => {
      const script = document.createElement("script");
      Array.from(original.attributes).forEach(attr => script.setAttribute(attr.name, attr.value));
      script.text = original.textContent || "";
      original.replaceWith(script);
    });

    if (target !== document.head) target.replaceChildren();
    target.append(fragment);
    if (target !== document.head) {
      target.hidden = false;
      target.classList.add("ad-loaded");
    }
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
