import { BRANCHES, THEMES, fetchThemeSlots, fetchAllSlots } from './keyescape'
import { OASIS_BRANCHES, OASIS_THEMES, fetchOasisThemeSlots, fetchAllOasisSlots } from './oasismuseum'
import { FRANK_BRANCHES, FRANK_THEMES, fetchFrankThemeSlots, fetchAllFrankSlots } from './frank'
import { PLAY33_BRANCHES, PLAY33_THEMES, fetchPlay33ThemeSlots, fetchAllPlay33Slots } from './play33'
import { SEOULSCAPE_BRANCHES, SEOULSCAPE_THEMES, fetchSeoulscapeThemeSlots, fetchAllSeoulscapeSlots } from './seoulscape'
import { JIGU_BRANCHES, JIGU_THEMES, fetchJiguThemeSlots, fetchAllJiguSlots } from './jigu'
import { THECHAPTER_BRANCHES, THECHAPTER_THEMES, fetchTheChapterThemeSlots, fetchAllTheChapterSlots } from './thechapter'
import { DOOMESCAPE_BRANCHES, DOOMESCAPE_THEMES, fetchDoomescapeThemeSlots, fetchAllDoomescapeSlots } from './doomescape'
import { PANORAMA_BRANCHES, PANORAMA_THEMES, fetchPanoramaThemeSlots, fetchAllPanoramaSlots } from './panorama'
import { CHANNEL27_BRANCHES, CHANNEL27_THEMES, fetchChannel27ThemeSlots, fetchAllChannel27Slots } from './channel27'
import { NEXTEDITION_BRANCHES, NEXTEDITION_THEMES, fetchNexteditionThemeSlots, fetchAllNexteditionSlots } from './nextedition'
import { ZEROHONGDAE_BRANCHES, ZEROHONGDAE_THEMES, fetchZerohongdaeThemeSlots, fetchAllZerohongdaeSlots } from './zerohongdae'
import { DREAMESCAPE_BRANCHES, DREAMESCAPE_THEMES, fetchDreamescapeThemeSlots, fetchAllDreamescapeSlots } from './dreamescape'
import { YUMIPLAY_BRANCHES, YUMIPLAY_THEMES, fetchYumiplayThemeSlots, fetchAllYumiplaySlots } from './yumiplay'
import { TODAYPAGE_BRANCHES, TODAYPAGE_THEMES, fetchTodaypageThemeSlots, fetchAllTodaypageSlots } from './todaypage'
import { XDUNGEON_BRANCHES, XDUNGEON_THEMES, fetchXdungeonThemeSlots, fetchAllXdungeonSlots } from './xdungeon'
import { DANPYUNSUN_BRANCHES, DANPYUNSUN_THEMES, fetchDanpyunsunThemeSlots, fetchAllDanpyunsunSlots } from './danpyunsun'
import { ZEROGANGNAM_BRANCHES, ZEROGANGNAM_THEMES, fetchZerogangnamThemeSlots, fetchAllZerogangnamSlots } from './zerogangnam'
import { ZERODIVE_BRANCHES, ZERODIVE_THEMES, fetchZerodiveThemeSlots, fetchAllZerodiveSlots } from './zerodive'
import { POINTNINE_BRANCHES, POINTNINE_THEMES, fetchPointnineThemeSlots, fetchAllPointnineSlots } from './pointnine'
import { ROOMSA_BRANCHES, ROOMSA_THEMES, fetchRoomsaThemeSlots, fetchAllRoomsaSlots } from './roomsa'
import { SHOWROOM404_BRANCHES, SHOWROOM404_THEMES, fetchShowroom404ThemeSlots, fetchAllShowroom404Slots } from './showroom404'
import { CLEVERTOWN_BRANCHES, CLEVERTOWN_THEMES, fetchClevertownThemeSlots, fetchAllClevertownSlots } from './clevertown'
import { NAUISINBANG_BRANCHES, NAUISINBANG_THEMES, fetchNauisinbangThemeSlots, fetchAllNauisinbangSlots } from './nauisinbang'

// 새 벤뉴 추가 시 이 파일만 수정하면 됩니다.
// VENUES 배열에 { branches, themes, fetchSlots, fetchAll } 형태로 추가하세요.
const VENUES = [
  { branches: BRANCHES,               themes: THEMES,               fetchSlots: fetchThemeSlots,              fetchAll: fetchAllSlots },
  { branches: OASIS_BRANCHES,         themes: OASIS_THEMES,         fetchSlots: fetchOasisThemeSlots,         fetchAll: fetchAllOasisSlots },
  { branches: FRANK_BRANCHES,         themes: FRANK_THEMES,         fetchSlots: fetchFrankThemeSlots,         fetchAll: fetchAllFrankSlots },
  { branches: PLAY33_BRANCHES,        themes: PLAY33_THEMES,        fetchSlots: fetchPlay33ThemeSlots,        fetchAll: fetchAllPlay33Slots },
  { branches: SEOULSCAPE_BRANCHES,    themes: SEOULSCAPE_THEMES,    fetchSlots: fetchSeoulscapeThemeSlots,    fetchAll: fetchAllSeoulscapeSlots },
  { branches: JIGU_BRANCHES,          themes: JIGU_THEMES,          fetchSlots: fetchJiguThemeSlots,          fetchAll: fetchAllJiguSlots },
  { branches: THECHAPTER_BRANCHES,    themes: THECHAPTER_THEMES,    fetchSlots: fetchTheChapterThemeSlots,    fetchAll: fetchAllTheChapterSlots },
  { branches: DOOMESCAPE_BRANCHES,    themes: DOOMESCAPE_THEMES,    fetchSlots: fetchDoomescapeThemeSlots,    fetchAll: fetchAllDoomescapeSlots },
  { branches: PANORAMA_BRANCHES,      themes: PANORAMA_THEMES,      fetchSlots: fetchPanoramaThemeSlots,      fetchAll: fetchAllPanoramaSlots },
  { branches: CHANNEL27_BRANCHES,     themes: CHANNEL27_THEMES,     fetchSlots: fetchChannel27ThemeSlots,     fetchAll: fetchAllChannel27Slots },
  { branches: NEXTEDITION_BRANCHES,   themes: NEXTEDITION_THEMES,   fetchSlots: fetchNexteditionThemeSlots,   fetchAll: fetchAllNexteditionSlots },
  { branches: ZEROHONGDAE_BRANCHES,   themes: ZEROHONGDAE_THEMES,   fetchSlots: fetchZerohongdaeThemeSlots,   fetchAll: fetchAllZerohongdaeSlots },
  { branches: DREAMESCAPE_BRANCHES,   themes: DREAMESCAPE_THEMES,   fetchSlots: fetchDreamescapeThemeSlots,   fetchAll: fetchAllDreamescapeSlots },
  { branches: YUMIPLAY_BRANCHES,      themes: YUMIPLAY_THEMES,      fetchSlots: fetchYumiplayThemeSlots,      fetchAll: fetchAllYumiplaySlots },
  { branches: TODAYPAGE_BRANCHES,    themes: TODAYPAGE_THEMES,    fetchSlots: fetchTodaypageThemeSlots,    fetchAll: fetchAllTodaypageSlots },
  { branches: XDUNGEON_BRANCHES,     themes: XDUNGEON_THEMES,     fetchSlots: fetchXdungeonThemeSlots,     fetchAll: fetchAllXdungeonSlots },
  { branches: DANPYUNSUN_BRANCHES,   themes: DANPYUNSUN_THEMES,   fetchSlots: fetchDanpyunsunThemeSlots,   fetchAll: fetchAllDanpyunsunSlots },
  { branches: ZEROGANGNAM_BRANCHES,  themes: ZEROGANGNAM_THEMES,  fetchSlots: fetchZerogangnamThemeSlots,  fetchAll: fetchAllZerogangnamSlots },
  { branches: ZERODIVE_BRANCHES,     themes: ZERODIVE_THEMES,     fetchSlots: fetchZerodiveThemeSlots,     fetchAll: fetchAllZerodiveSlots },
  { branches: POINTNINE_BRANCHES,    themes: POINTNINE_THEMES,    fetchSlots: fetchPointnineThemeSlots,    fetchAll: fetchAllPointnineSlots },
  { branches: ROOMSA_BRANCHES,       themes: ROOMSA_THEMES,       fetchSlots: fetchRoomsaThemeSlots,       fetchAll: fetchAllRoomsaSlots },
  { branches: SHOWROOM404_BRANCHES,  themes: SHOWROOM404_THEMES,  fetchSlots: fetchShowroom404ThemeSlots,  fetchAll: fetchAllShowroom404Slots },
  { branches: CLEVERTOWN_BRANCHES,   themes: CLEVERTOWN_THEMES,   fetchSlots: fetchClevertownThemeSlots,   fetchAll: fetchAllClevertownSlots },
  { branches: NAUISINBANG_BRANCHES,  themes: NAUISINBANG_THEMES,  fetchSlots: fetchNauisinbangThemeSlots,  fetchAll: fetchAllNauisinbangSlots },
]

// { themeId: fetchSlotsFn } — 단일 테마 조회용
export const THEME_FETCHER = Object.fromEntries(
  VENUES.flatMap(({ themes, fetchSlots }) => themes.map(t => [t.id, fetchSlots]))
)

// 전체 지점 목록
export const ALL_BRANCHES = VENUES.flatMap(v => v.branches)

// 전체 테마 목록
export const ALL_THEMES = VENUES.flatMap(v => v.themes)

// 전체 슬롯 일괄 조회 함수 목록
export const ALL_FETCHERS = VENUES.map(v => v.fetchAll)
