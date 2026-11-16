import { getDateRange, filterSkipDays, buildThemeResult } from './slotUtils'

const BASE_URL   = 'https://clevertown.co.kr/layout/res/home.php'
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36'
const RANGE_DAYS = 14 // 오늘 날짜 기준 14일치(오늘 포함) 예약 오픈

export const CLEVERTOWN_BRANCHES = [
  { id: 'clevertown', name: '클레버타운', brand: '클레버타운', location: '신촌' },
]

export const CLEVERTOWN_THEMES = [
  {
    id: 'clevertown-gaam', name: '가암성당', emoji: '⛪',
    branchId: 'clevertown', branch: '클레버타운',
    themeApiId: 8,
    openDaysAhead: null, openHour: null, openMinute: null,
    reserveUrl: `${BASE_URL}?go=rev.make&s_theme_num=8`,
  },
]

function isFutureSlot(dateStr, timeStr) {
  return new Date() < new Date(`${dateStr}T${timeStr}:00+09:00`)
}

// 예약 가능한 슬롯만 href 링크와 class="possible" 표시를 가진다 (마감 슬롯은 class="end")
function parseAvailableTimes(html) {
  return [...html.matchAll(/<a href="[^"]*rev\.make\.input[^"]*">\s*<span class="time">(\d{2}:\d{2})\s*<\/span>\s*<span class="possible">/g)]
    .map(m => m[1])
}

async function fetchAvailableTimesForDate(theme, dateStr) {
  try {
    const params = new URLSearchParams({ go: 'rev.make', rev_days: dateStr, s_theme_num: String(theme.themeApiId) })
    const res = await fetch(`${BASE_URL}?${params}`, { headers: { 'User-Agent': UA } })
    if (!res.ok) return []

    return parseAvailableTimes(await res.text())
      .filter(time => isFutureSlot(dateStr, time))
      .sort()
  } catch {
    return []
  }
}

export async function fetchClevertownThemeSlots(themeId, skipDows = new Set()) {
  const theme = CLEVERTOWN_THEMES.find(t => t.id === themeId)
  if (!theme) throw new Error(`Unknown clevertown theme: ${themeId}`)

  const dates = filterSkipDays(getDateRange(RANGE_DAYS), skipDows)
  const results = await Promise.all(
    dates.map(async (dateStr) => [dateStr, await fetchAvailableTimesForDate(theme, dateStr)])
  )
  return Object.fromEntries(results.filter(([, times]) => times.length > 0))
}

export async function fetchAllClevertownSlots() {
  const results = await Promise.all(
    CLEVERTOWN_THEMES.map(async (theme) => {
      const slots = await fetchClevertownThemeSlots(theme.id)
      return [theme.id, buildThemeResult(theme, slots)]
    })
  )
  return Object.fromEntries(results)
}
