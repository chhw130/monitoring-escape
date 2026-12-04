import https from 'node:https'
import tls from 'node:tls'
import { getDateRange, filterSkipDays, buildThemeResult } from './slotUtils'
import { SECTIGO_RSA_DV_CA_PEM } from './sectigoRsaDvCa'

// 나의신방.com 서버가 리프 인증서의 발급자 대신 엉뚱한 중간 인증서를 전송해 Node.js fetch가 실패함.
// 누락된 중간 인증서를 신뢰 목록에 추가해 인증서 검증은 유지한 채 요청한다.
const HOSTNAME   = 'xn--910bj3tlmfz4e.com' // 나의신방.com (punycode)
const RES_PATH   = '/layout/res/home.php'
const BASE_URL   = `https://${HOSTNAME}${RES_PATH}`
const TRUSTED_CA = [...tls.rootCertificates, SECTIGO_RSA_DV_CA_PEM]
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36'
const RANGE_DAYS = 14 // 오늘 날짜 기준 14일치(오늘 포함) 예약 오픈

export const NAUISINBANG_BRANCHES = [
  { id: 'nauisinbang', name: '나의신방', brand: '나의신방', location: '신촌' },
]

export const NAUISINBANG_THEMES = [
  {
    id: 'nauisinbang-sinchon-hospital', name: '신촌성심병원', emoji: '🏥',
    branchId: 'nauisinbang', branch: '나의신방',
    themeApiId: 7,
    openDaysAhead: null, openHour: null, openMinute: null,
    reserveUrl: `${BASE_URL}?go=rev.make&s_theme_num=7`,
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

function httpsGet(path) {
  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: HOSTNAME,
      path,
      method: 'GET',
      ca: TRUSTED_CA,
      headers: { 'User-Agent': UA },
    }, (res) => {
      if (res.statusCode !== 200) {
        res.resume()
        reject(new Error(`nauisinbang HTTP ${res.statusCode}`))
        return
      }
      const chunks = []
      res.on('data', c => chunks.push(c))
      res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    })
    req.on('error', reject)
    req.end()
  })
}

async function fetchAvailableTimesForDate(theme, dateStr) {
  try {
    const params = new URLSearchParams({ go: 'rev.make', rev_days: dateStr, s_theme_num: String(theme.themeApiId) })
    const html = await httpsGet(`${RES_PATH}?${params}`)

    return parseAvailableTimes(html)
      .filter(time => isFutureSlot(dateStr, time))
      .sort()
  } catch {
    return []
  }
}

export async function fetchNauisinbangThemeSlots(themeId, skipDows = new Set()) {
  const theme = NAUISINBANG_THEMES.find(t => t.id === themeId)
  if (!theme) throw new Error(`Unknown nauisinbang theme: ${themeId}`)

  const dates = filterSkipDays(getDateRange(RANGE_DAYS), skipDows)
  const results = await Promise.all(
    dates.map(async (dateStr) => [dateStr, await fetchAvailableTimesForDate(theme, dateStr)])
  )
  return Object.fromEntries(results.filter(([, times]) => times.length > 0))
}

export async function fetchAllNauisinbangSlots() {
  const results = await Promise.all(
    NAUISINBANG_THEMES.map(async (theme) => {
      const slots = await fetchNauisinbangThemeSlots(theme.id)
      return [theme.id, buildThemeResult(theme, slots)]
    })
  )
  return Object.fromEntries(results)
}
