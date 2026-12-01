(() => {
  "use strict";

  const word = document.getElementById("word");
  const stage = document.querySelector(".stage");
  if (!word || !stage) return;

  // The homepage has its own tiny language switch. It deliberately does not
  // load the shared site.js MutationObserver used by the interactive patch pages.
  const languageButton = document.querySelector("[data-language-toggle]");
  const homeLinks = Array.from(document.querySelectorAll(".home-nav a"));
  let language = "en";
  try {
    language = localStorage.getItem("antiphonon-language") === "zh" ? "zh" : "en";
  } catch (_) {}
  const homeLabels = { Works: "作品", Info: "介绍" };
  function applyHomeLanguage() {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    homeLinks.forEach(link => {
      const english = link.dataset.englishLabel || link.textContent.trim();
      link.dataset.englishLabel = english;
      link.textContent = language === "zh" ? (homeLabels[english] || english) : english;
    });
    if (languageButton) {
      languageButton.textContent = language === "zh" ? "EN" : "中文";
      languageButton.setAttribute("aria-label", language === "zh" ? "Switch to English" : "切换到中文");
    }
    document.title = language === "zh" ? "首页 — Antiphōnon" : "Antiphōnon";
  }
  if (languageButton) {
    languageButton.addEventListener("click", () => {
      language = language === "en" ? "zh" : "en";
      try { localStorage.setItem("antiphonon-language", language); } catch (_) {}
      applyHomeLanguage();
    });
  }
  applyHomeLanguage();

  const variants = [
    ["A", "Λ", "∆", "Ⱥ", "Ä"],
    ["n", "N", "η", "ɴ", "ñ"],
    ["t", "T", "ŧ", "†", "τ"],
    ["i", "ı", "I", "ï", "!"],
    ["p", "P", "ρ", "þ"],
    ["h", "H", "ħ", "н"],
    ["ō", "ō", "ø", "ô", "õ", "ö"],
    ["n", "N", "η", "ɴ", "ñ"],
    ["o", "O", "ø", "0", "ɔ", "ö"],
    ["n", "N", "η", "ɴ", "ñ"]
  ];

  const fonts = [
    'Arial, Helvetica, sans-serif',
    '"Helvetica Neue", Helvetica, sans-serif',
    'Georgia, "Times New Roman", serif',
    '"Times New Roman", Times, serif',
    '"Courier New", Courier, monospace',
    'Impact, Haettenschweiler, sans-serif',
    '"Palatino Linotype", Palatino, serif',
    '"Trebuchet MS", sans-serif',
    'Verdana, Geneva, sans-serif',
    'Didot, "Bodoni MT", serif',
    'Baskerville, "Times New Roman", serif',
    '"Avenir Next", Avenir, sans-serif',
    'Futura, "Century Gothic", sans-serif',
    '"Gill Sans", "Trebuchet MS", sans-serif',
    'Optima, "Segoe UI", sans-serif'
  ];

  const pick = list => list[Math.floor(Math.random() * list.length)];
  const between = (min, max) => min + Math.random() * (max - min);
  const states = [];

  function nextDifferent(list, current) {
    const options = list.filter(value => value !== current);
    return pick(options.length ? options : list);
  }

  function baseSize() {
    return Math.min(
      window.innerHeight * (window.innerWidth < 700 ? 0.50 : 0.84),
      window.innerWidth * 0.245
    );
  }

  function fitAndPlace(state, dx = 0, dy = 0, force = 0) {
    const naturalWidth = Math.max(1, state.glyph.offsetWidth);
    const availableWidth = Math.max(1, state.slot.clientWidth * 0.88);
    const fitX = Math.min(1.12, availableWidth / naturalWidth);
    const proximity = 1 + force * 0.22;
    const hover = state.hovered ? 1.12 : 1;
    const scaleX = fitX * proximity * hover;
    const scaleY = state.scaleY * proximity * hover;
    state.glyph.style.transform =
      "translate3d(" + dx.toFixed(1) + "px," + (state.y + dy).toFixed(1) + "px,0) " +
      "rotate(" + (state.rotation + force * 2.5).toFixed(2) + "deg) " +
      "scale(" + scaleX.toFixed(3) + "," + scaleY.toFixed(3) + ")";
  }

  function paint(state, character, isHover = false) {
    window.clearTimeout(state.paintTimer);
    state.glyph.style.opacity = "0.12";
    state.paintTimer = window.setTimeout(() => {
      state.glyph.textContent = character;
      state.glyph.style.fontFamily = isHover ? pick(fonts) : state.font;
      state.glyph.style.fontSize = (state.size * (isHover ? 1.08 : 1)).toFixed(1) + "px";
      state.glyph.style.fontWeight = state.weight;
      state.glyph.style.fontStyle = isHover ? "italic" : state.fontStyle;
      state.glyph.style.letterSpacing = state.spacing + "em";
      requestAnimationFrame(() => {
        fitAndPlace(state);
        state.glyph.style.opacity = "1";
      });
    }, 90);
  }

  function change(state) {
    state.current = nextDifferent(state.variants, state.current);
    state.font = pick(fonts);
    state.size = baseSize() * between(0.82, 1.18);
    state.weight = pick([300, 400, 500, 600, 700, 800, 900]);
    state.fontStyle = pick(["normal", "normal", "italic", "oblique"]);
    state.spacing = between(-0.07, 0.025);
    state.rotation = between(-4.5, 4.5);
    state.y = between(-0.018, 0.018) * window.innerHeight;
    state.scaleY = between(0.92, 1.12);
    const shownCharacter = state.hovered
      ? nextDifferent(state.variants, state.current)
      : state.current;
    paint(state, shownCharacter, state.hovered);
  }

  function schedule(state) {
    window.clearTimeout(state.timer);
    state.timer = window.setTimeout(() => {
      change(state);
      schedule(state);
    }, between(1400, 3600));
  }

  function resetHover(state) {
    state.hovered = false;
    state.glyph.classList.remove("is-hovered");
    window.clearTimeout(state.paintTimer);
    state.glyph.textContent = state.current;
    state.glyph.style.fontFamily = state.font;
    state.glyph.style.fontSize = state.size.toFixed(1) + "px";
    state.glyph.style.fontStyle = state.fontStyle;
    state.glyph.style.opacity = "1";
    requestAnimationFrame(() => fitAndPlace(state));
  }

  try {
    word.querySelectorAll(".letter-slot").forEach(node => node.remove());

    variants.forEach((choices, index) => {
      const slot = document.createElement("span");
      slot.className = "letter-slot";
      const glyph = document.createElement("span");
      glyph.className = "glyph";
      glyph.setAttribute("aria-hidden", "true");
      slot.appendChild(glyph);
      word.appendChild(slot);

      const state = {
        slot, glyph, variants: choices, index, current: choices[0],
        font: pick(fonts), size: baseSize() * between(0.82, 1.18),
        weight: pick([300, 400, 500, 600, 700, 800, 900]),
        fontStyle: pick(["normal", "normal", "italic", "oblique"]),
        spacing: between(-0.07, 0.025), rotation: between(-4.5, 4.5),
        y: between(-0.018, 0.018) * window.innerHeight,
        scaleY: between(0.92, 1.12), hovered: false,
        timer: null, paintTimer: null
      };

      states.push(state);
      glyph.textContent = state.current;
      glyph.style.fontFamily = state.font;
      glyph.style.fontSize = state.size.toFixed(1) + "px";
      glyph.style.fontWeight = state.weight;
      glyph.style.fontStyle = state.fontStyle;
      glyph.style.letterSpacing = state.spacing + "em";
      fitAndPlace(state);

      glyph.addEventListener("pointerenter", event => {
        if (event.pointerType === "touch") return;
        state.hovered = true;
        glyph.classList.add("is-hovered");
        paint(state, nextDifferent(state.variants, state.current), true);
      });

      glyph.addEventListener("pointerleave", () => resetHover(state));
    });

    document.documentElement.classList.add("js-ready");
    states.forEach(schedule);

    word.addEventListener("click", () => {
      states.forEach((state, index) => {
        window.setTimeout(() => {
          change(state);
          schedule(state);
        }, index * 45);
      });
    });

    stage.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse") return;
      const radius = 210;
      states.forEach(state => {
        const rect = state.slot.getBoundingClientRect();
        const dx = rect.left + rect.width / 2 - event.clientX;
        const dy = rect.top + rect.height / 2 - event.clientY;
        const distance = Math.hypot(dx, dy);
        const strength = Math.max(0, 1 - distance / radius);
        const direction = distance > 0 ? 1 / distance : 0;
        fitAndPlace(
          state,
          dx * direction * strength * 28,
          dy * direction * strength * 22,
          strength
        );
      });
    });

    stage.addEventListener("pointerleave", () => {
      states.forEach(state => fitAndPlace(state));
    });

    window.addEventListener("resize", () => {
      states.forEach(state => {
        state.size = baseSize() * 0.94;
        state.glyph.style.fontSize = state.size.toFixed(1) + "px";
        requestAnimationFrame(() => fitAndPlace(state));
      });
    });

    window.__ANTIPHONON_HOME__ = {
      status: "ready",
      glyphCount: states.length,
      version: "2026-12-01-debug-2"
    };
    window.dispatchEvent(new CustomEvent("antiphonon-home-ready"));
  } catch (error) {
    document.documentElement.classList.remove("js-ready");
    states.forEach(state => state.slot.remove());
    window.__ANTIPHONON_HOME__ = { status: "error", message: String(error) };
    console.error("[Antiphōnon homepage]", error);
  }
})();
