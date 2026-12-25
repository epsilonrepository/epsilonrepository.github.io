import { h } from "preact"

const script = `
(function () {
  const ERA_START_YEAR = 1246;
  const GLYPHS = [
    "♑\uFE0E", "♒\uFE0E", "♓\uFE0E", "♈\uFE0E", "♉\uFE0E", "♊\uFE0E",
    "♋\uFE0E", "♌\uFE0E", "♍\uFE0E", "♎\uFE0E", "♏\uFE0E", "♐\uFE0E",
  ];

  const WINTER_SOLSTICE_GLYPH = "▼";
  const VERNAL_EQUINOX_GLYPH = "▶";
  const SUMMER_SOLSTICE_GLYPH = "▲";
  const AUTUMNAL_EQUINOX_GLYPH = "◀";
  const NEW_YEAR_GLYPH = "○";
  const LEAP_GLYPH = "↺";

  function getWinterSolsticeUTC(year) {
    const y = (year - 2000) / 1000;
    const jde =
      2451900.05952 +
      365242.74049 * y -
      0.06223 * y * y -
      0.00823 * y * y * y +
      0.00032 * y * y * y * y;
    return new Date((jde - 2440587.5) * 86400000);
  }

  function toNYCMidnightUTC(date) {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(date);
    const get = (type) => Number(parts.find((p) => p.type === type)?.value);
    return new Date(Date.UTC(get("year"), get("month") - 1, get("day")));
  }

  function formatCustomDate(iso) {
    const targetDay = toNYCMidnightUTC(new Date(iso));
    const nycYear = targetDay.getUTCFullYear();

    const thisSolstice = toNYCMidnightUTC(getWinterSolsticeUTC(nycYear));
    const startSolsticeYear = targetDay >= thisSolstice ? nycYear : nycYear - 1;

    const startSolstice = toNYCMidnightUTC(getWinterSolsticeUTC(startSolsticeYear));
    const nextSolstice = toNYCMidnightUTC(getWinterSolsticeUTC(startSolsticeYear + 1));

    const dayOfYear = Math.floor((targetDay.getTime() - startSolstice.getTime()) / 86400000);
    const yearLength = Math.floor((nextSolstice.getTime() - startSolstice.getTime()) / 86400000);
    const yyy = String(startSolsticeYear - ERA_START_YEAR).padStart(3, "0");

    if (dayOfYear === 0) return WINTER_SOLSTICE_GLYPH + " " + yyy;
    if (dayOfYear === 91) return VERNAL_EQUINOX_GLYPH + " " + yyy;
    if (dayOfYear === 182) return SUMMER_SOLSTICE_GLYPH + " " + yyy;
    if (dayOfYear === 273) return AUTUMNAL_EQUINOX_GLYPH + " " + yyy;
    if (dayOfYear === 364) return NEW_YEAR_GLYPH + " " + yyy;
    if (dayOfYear === 365 && yearLength === 366) return LEAP_GLYPH + " " + yyy;

    const arrowsPassed =
      dayOfYear < 91 ? 1 : dayOfYear < 182 ? 2 : dayOfYear < 273 ? 3 : 4;
    const tideDayIndex = dayOfYear - arrowsPassed;
    const tideIndex = Math.floor(tideDayIndex / 30);
    const dayInTide = (tideDayIndex % 30) + 1;

    return dayInTide + " " + GLYPHS[tideIndex] + " " + yyy;
  }

  function applyDateMode(mode) {
    document.documentElement.setAttribute("data-date-mode", mode);
    localStorage.setItem("date-mode", mode);

    document.querySelectorAll("time[datetime]").forEach((timeEl) => {
      if (!timeEl.dataset.gregorian) {
        timeEl.dataset.gregorian = (timeEl.textContent || "").trim();
      }
      timeEl.textContent =
        mode === "custom"
          ? formatCustomDate(timeEl.dateTime)
          : timeEl.dataset.gregorian;
    });

    const dateBtn = document.getElementById("date-mode-toggle");
    if (dateBtn) {
      dateBtn.textContent = mode === "custom" ? "Edwardian" : "Gregorian";
      dateBtn.setAttribute("aria-pressed", mode === "custom" ? "true" : "false");
    }
      
    document.documentElement.setAttribute("data-date-ready", "");
  }

  function setupSettingsPanel() {
    const saved = localStorage.getItem("date-mode") || "gregorian";
    applyDateMode(saved);

    const panel = document.getElementById("settings-panel");
    const trigger = document.getElementById("settings-panel-trigger");
    const popover = document.getElementById("settings-panel-popover");
    const themeSlot = document.getElementById("settings-theme-slot");
    const readerSlot = document.getElementById("settings-reader-slot");
    const dateBtn = document.getElementById("date-mode-toggle");

    if (!panel || !trigger || !popover || !dateBtn) return;

    if (trigger.dataset.bound === "true") return;
    trigger.dataset.bound = "true";

    // Place the settings panel where .darkmode was, then move .darkmode inside
    if (themeSlot && !themeSlot.querySelector(".darkmode")) {
      const darkmodeBtn = document.querySelector(".darkmode");
      if (darkmodeBtn && darkmodeBtn.parentNode) {
        darkmodeBtn.parentNode.insertBefore(panel, darkmodeBtn);
        themeSlot.appendChild(darkmodeBtn);
      }
    }

    // Move Quartz's existing ReaderMode button into the settings panel slot
    if (readerSlot && !readerSlot.querySelector(".readermode")) {
      const readerBtn = document.querySelector(".readermode");
      if (readerBtn) {
        readerSlot.appendChild(readerBtn);
      }
    }

    const onTriggerClick = (e) => {
      e.stopPropagation();
      const isOpen = popover.hasAttribute("data-open");
      if (isOpen) {
        popover.removeAttribute("data-open");
        trigger.setAttribute("aria-expanded", "false");
      } else {
        popover.setAttribute("data-open", "");
        trigger.setAttribute("aria-expanded", "true");
      }
    };

    const onOutsideClick = (e) => {
      if (!panel.contains(e.target)) {
        popover.removeAttribute("data-open");
        trigger.setAttribute("aria-expanded", "false");
      }
    };

    const onDateClick = () => {
      const current = document.documentElement.getAttribute("data-date-mode");
      applyDateMode(current === "custom" ? "gregorian" : "custom");
    };

    trigger.addEventListener("click", onTriggerClick);
    document.addEventListener("click", onOutsideClick);
    dateBtn.addEventListener("click", onDateClick);

    if (window.addCleanup) {
      window.addCleanup(() => {
        trigger.removeEventListener("click", onTriggerClick);
        document.removeEventListener("click", onOutsideClick);
        dateBtn.removeEventListener("click", onDateClick);
      });
    }
  }

  document.addEventListener("nav", setupSettingsPanel);
  document.addEventListener("render", setupSettingsPanel);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupSettingsPanel);
  } else {
    setupSettingsPanel();
  }
})();
`

const style = `
html[data-date-mode="custom"]:not([data-date-ready]) time[datetime] {
  visibility: hidden;
}

time[datetime] {
  font-variant-emoji: text;
}

#settings-panel {
  position: relative;
  display: inline-flex;
  align-items: center;
}

#settings-panel-trigger {
  background: transparent;
  border: 1px solid var(--lightgray);
  border-radius: 4px;
  color: var(--darkgray);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  line-height: 1;
  width: 32px;
  height: 32px;
  transition: color 0.15s ease, border-color 0.15s ease;
}

#settings-panel-trigger:hover,
#settings-panel-trigger[aria-expanded="true"] {
  color: var(--dark);
  border-color: var(--gray);
}

#settings-panel-popover {
  display: none;
  position: absolute;
  top: calc(100% + 0.45rem);
  right: 0;
  min-width: 11.5rem;
  background: var(--light);
  border: 1px solid var(--lightgray);
  border-radius: 6px;
  padding: 0.6rem;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);
  z-index: 999;
  flex-direction: column;
  gap: 0.5rem;
}

#settings-panel-popover[data-open] {
  display: flex;
}

.settings-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.78rem;
  color: var(--darkgray);
}

.settings-row .darkmode,
.settings-row .readermode {
  cursor: pointer;
  position: relative;
  width: 20px;
  height: 20px;
  margin: 0;
}

#date-mode-toggle {
  background: transparent;
  border: 1px solid var(--lightgray);
  border-radius: 4px;
  color: var(--darkgray);
  cursor: pointer;
  font-family: var(--codeFont);
  font-size: 0.72rem;
  line-height: 1;
  padding: 0.25rem 0.45rem;
  transition: color 0.15s ease, border-color 0.15s ease;
}

#date-mode-toggle:hover {
  color: var(--dark);
  border-color: var(--gray);
}

html[data-date-mode="custom"] #date-mode-toggle {
  color: var(--secondary);
  border-color: var(--secondary);
}
`

const beforeScript = `
(function () {
  var saved = localStorage.getItem("date-mode");
  if (saved === "custom") {
    document.documentElement.setAttribute("data-date-mode", "custom");
  }
})();
`

const DateToggleComponent = () =>
  h(
    "div",
    { id: "settings-panel" },
    h(
      "button",
      {
        id: "settings-panel-trigger",
        type: "button",
        "aria-label": "Site settings",
        "aria-expanded": "false",
        "aria-controls": "settings-panel-popover",
        title: "Settings",
      },
      "⚙",
    ),
    h(
      "div",
      { id: "settings-panel-popover", role: "dialog", "aria-label": "Display settings" },
      h(
        "div",
        { class: "settings-row" },
        h("span", null, "Theme"),
        h("span", { id: "settings-theme-slot" }),
      ),
      h(
        "div",
        { class: "settings-row" },
        h("span", null, "Reader"),
        h("span", { id: "settings-reader-slot" }),
      ),
      h(
        "div",
        { class: "settings-row" },
        h("span", null, "Dates"),
        h(
          "button",
          {
            id: "date-mode-toggle",
            type: "button",
            "aria-pressed": "false",
            title: "Switch between Gregorian and Tide calendar dates",
          },
          "Gregorian",
        ),
      ),
    ),
  )

DateToggleComponent.beforeDOMLoaded = beforeScript
DateToggleComponent.afterDOMLoaded = script
DateToggleComponent.css = style

export const DateToggle = () => DateToggleComponent
export default DateToggle