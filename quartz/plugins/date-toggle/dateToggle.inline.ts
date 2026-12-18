type DateMode = "gregorian" | "custom"

const ERA_START_YEAR = 1246
const GLYPHS = ["♑", "♒", "♓", "♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐"] as const

const WINTER_SOLSTICE_GLYPH = "▼"
const VERNAL_EQUINOX_GLYPH = "▶"
const SUMMER_SOLSTICE_GLYPH = "▲"
const AUTUMNAL_EQUINOX_GLYPH = "◀"
const NEW_YEAR_GLYPH = "○"
const LEAP_GLYPH = "↺"

function getWinterSolsticeUTC(year: number): Date {
  const y = (year - 2000) / 1000
  const jde =
    2451900.05952 +
    365242.74049 * y -
    0.06223 * y * y -
    0.00823 * y * y * y +
    0.00032 * y * y * y * y
  return new Date((jde - 2440587.5) * 86400000)
}

function toNYCMidnightUTC(date: Date): Date {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date)
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value)
  return new Date(Date.UTC(get("year"), get("month") - 1, get("day")))
}

function formatCustomDate(iso: string): string {
  const targetDay = toNYCMidnightUTC(new Date(iso))
  const nycYear = targetDay.getUTCFullYear()

  const thisSolstice = toNYCMidnightUTC(getWinterSolsticeUTC(nycYear))
  const startSolsticeYear = targetDay >= thisSolstice ? nycYear : nycYear - 1

  const startSolstice = toNYCMidnightUTC(getWinterSolsticeUTC(startSolsticeYear))
  const nextSolstice = toNYCMidnightUTC(getWinterSolsticeUTC(startSolsticeYear + 1))

  const dayOfYear = Math.floor((targetDay.getTime() - startSolstice.getTime()) / 86400000)
  const yearLength = Math.floor((nextSolstice.getTime() - startSolstice.getTime()) / 86400000)
  const yyy = String(startSolsticeYear - ERA_START_YEAR).padStart(3, "0")

  // Cardinal & intercalary days outside the 12×30 = 360 Tide days
  if (dayOfYear === 0) return `${WINTER_SOLSTICE_GLYPH} ${yyy}`
  if (dayOfYear === 91) return `${VERNAL_EQUINOX_GLYPH} ${yyy}`
  if (dayOfYear === 182) return `${SUMMER_SOLSTICE_GLYPH} ${yyy}`
  if (dayOfYear === 273) return `${AUTUMNAL_EQUINOX_GLYPH} ${yyy}`
  if (dayOfYear === 364) return `${NEW_YEAR_GLYPH} ${yyy}`
  if (dayOfYear === 365 && yearLength === 366) return `${LEAP_GLYPH} ${yyy}`

  const arrowsPassed =
    dayOfYear < 91 ? 1 : dayOfYear < 182 ? 2 : dayOfYear < 273 ? 3 : 4
  const tideDayIndex = dayOfYear - arrowsPassed
  const tideIndex = Math.floor(tideDayIndex / 30)
  const dayInTide = (tideDayIndex % 30) + 1

  return `${dayInTide} ${GLYPHS[tideIndex]} ${yyy}`
}

function applyDateMode(mode: DateMode) {
  document.documentElement.setAttribute("data-date-mode", mode)
  localStorage.setItem("date-mode", mode)

  document.querySelectorAll("time[datetime]").forEach((el) => {
    const timeEl = el as HTMLTimeElement
    if (!timeEl.dataset.gregorian) {
      timeEl.dataset.gregorian = timeEl.textContent?.trim() ?? ""
    }
    timeEl.textContent =
      mode === "custom"
        ? formatCustomDate(timeEl.dateTime)
        : timeEl.dataset.gregorian
  })
}

function setupDateToggle() {
  const saved = (localStorage.getItem("date-mode") as DateMode) || "gregorian"
  applyDateMode(saved)

  const btn = document.getElementById("date-mode-toggle")
  if (!btn) return

  const onClick = () => {
    const current = document.documentElement.getAttribute("data-date-mode")
    applyDateMode(current === "custom" ? "gregorian" : "custom")
  }

  btn.addEventListener("click", onClick)
  window.addCleanup(() => btn.removeEventListener("click", onClick))
}

document.addEventListener("nav", setupDateToggle)
document.addEventListener("render", setupDateToggle)
