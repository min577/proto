// 무드캐치 도메인 타입

/** 장르 — 온보딩/매칭의 기본 축 */
export type Genre =
  | '인디'
  | '힙합'
  | 'R&B'
  | '시티팝'
  | '재즈'
  | '록'
  | '일렉트로닉'
  | '발라드'
  | 'K-팝'
  | '로파이'
  | '앰비언트'
  | '뉴진스류'

/** 시간대 — 자동 맥락 캡처 (F2) */
export type TimeBand = '새벽' | '아침' | '낮' | '저녁' | '밤'

/** 곡 메타 — 음원은 보유하지 않고 유튜브 검색 딥링크로 연결 */
export interface Song {
  id: string
  title: string
  artist: string
  genre: Genre
}

/** 곡 저장 시 함께 캡처되는 맥락 (F2) + 한 줄 코멘트 (F1) */
export interface ContextTag {
  timeBand: TimeBand
  /** 0~23 시 */
  hour: number
  minute: number
  /** '월'~'일' */
  weekday: string
  /** 브라우저 허용 시에만, 없으면 null */
  weather: string | null
  /** epoch ms — 정렬·리마인드용 */
  savedAt: number
}

/** 내가 ♡ 한 곡 = 곡 + 맥락 + 한 줄 */
export interface Like {
  songId: string
  /** 30자 이내 한 줄 코멘트, 스킵 시 빈 문자열 */
  comment: string
  context: ContextTag
}

/** 시드 유저 (목업) */
export interface SeedUser {
  id: string
  nickname: string
  /** 상위 장르 분포 (장르 → 가중치 0~1, 합이 1에 가깝게) */
  genreWeights: Partial<Record<Genre, number>>
  /** 이 유저가 ♡한 곡 id + 한 줄 코멘트 */
  likes: { songId: string; comment: string }[]
  bio: string
}

/** 플레이리스트 (F5) */
export interface Playlist {
  id: string
  title: string
  /** 큐레이터 = 시드 유저 id */
  curatorId: string
  /** 큐레이터 한 줄 소개 */
  blurb: string
  /** 수록곡 id 목록 (대표 3곡은 앞 3개) */
  songIds: string[]
  /** 사회적 검증 */
  likeCount: number
  saveCount: number
}

/** 시드 JSON 루트 */
export interface SeedData {
  genres: Genre[]
  songs: Song[]
  users: SeedUser[]
  playlists: Playlist[]
}

/** 온보딩으로 만들어지는 '나' */
export interface Me {
  nickname: string
  /** 온보딩에서 고른 장르 3개 */
  topGenres: Genre[]
  /** 온보딩에서 고른 아티스트 5명 (시드 곡의 아티스트명) */
  seedArtists: string[]
  /** 프로필 공개 여부 — 기본 비공개 (채널별 동기 분리) */
  isPublic: boolean
}
