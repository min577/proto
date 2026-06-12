// F3. 취향 매칭 점수 (Taste Match)
//
// 두 유저의 매칭률(%)을 계산한다. 친밀도가 아니라 "취향 유사도"가 연결의 유일한 축이다.
// (리서치: 취향 비슷한 낯선 사람 36.9% > 친한 친구 13.8%, 인터뷰 10/10 만장일치)
//
// 매칭률 = 가중평균(장르 분포 유사도, 공통 좋아요 유사도)
//
//   1) 장르 코사인 유사도  cos(A, B) = (A·B) / (‖A‖·‖B‖)
//      - A, B 는 장르별 좋아요 비율 벡터(0~1). 같은 방향일수록 1에 가까움.
//   2) 공통 좋아요 유사도  Jaccard = |A∩B| / |A∪B|
//      - 실제로 같은 곡을 얼마나 겹쳐 좋아했는가.
//
//   최종 = 0.6 · 장르유사도 + 0.4 · 공통좋아요유사도
//      - 장르 분포에 더 큰 가중(취향의 '결'). 공통 곡은 보조 신호.
//
// 반환: { score: 0~100 정수, common: 공통 좋아요 곡 수 }

import type { Genre, SeedUser, Song } from '../types'

/** 장르별 좋아요 비율 벡터를 만든다 (정규화된 분포) */
export function genreVector(
  likedSongIds: string[],
  songById: Map<string, Song>,
  genres: Genre[],
): number[] {
  const counts = new Map<Genre, number>()
  for (const id of likedSongIds) {
    const s = songById.get(id)
    if (!s) continue
    counts.set(s.genre, (counts.get(s.genre) ?? 0) + 1)
  }
  const total = likedSongIds.length || 1
  return genres.map((g) => (counts.get(g) ?? 0) / total)
}

/** 시드 유저의 명시적 genreWeights 를 장르 벡터로 변환 */
export function weightsToVector(
  weights: Partial<Record<Genre, number>>,
  genres: Genre[],
): number[] {
  return genres.map((g) => weights[g] ?? 0)
}

/** 코사인 유사도 (0~1) */
export function cosine(a: number[], b: number[]): number {
  let dot = 0
  let na = 0
  let nb = 0
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i]
    na += a[i] * a[i]
    nb += b[i] * b[i]
  }
  if (na === 0 || nb === 0) return 0
  return dot / (Math.sqrt(na) * Math.sqrt(nb))
}

/** 자카드 유사도 (0~1) + 교집합 크기 */
export function jaccard(a: Set<string>, b: Set<string>): { sim: number; common: number } {
  if (a.size === 0 && b.size === 0) return { sim: 0, common: 0 }
  let common = 0
  for (const x of a) if (b.has(x)) common++
  const union = a.size + b.size - common
  return { sim: union === 0 ? 0 : common / union, common }
}

export interface MatchResult {
  /** 0~100 매칭률 */
  score: number
  /** 공통으로 좋아한 곡 수 — 근거로 함께 노출 */
  common: number
}

const GENRE_W = 0.6
const COMMON_W = 0.4

/**
 * '나'와 시드 유저 간 매칭률 계산.
 * @param myGenreVec   나의 장르 분포 벡터 (genreVector 로 생성)
 * @param myLikedIds   나의 좋아요 곡 id 집합
 * @param other        비교할 시드 유저
 * @param genres       장르 목록(벡터 차원 순서)
 */
export function matchScore(
  myGenreVec: number[],
  myLikedIds: Set<string>,
  other: SeedUser,
  genres: Genre[],
): MatchResult {
  const otherVec = weightsToVector(other.genreWeights, genres)
  const genreSim = cosine(myGenreVec, otherVec)

  const otherLiked = new Set(other.likes.map((l) => l.songId))
  const { sim: commonSim, common } = jaccard(myLikedIds, otherLiked)

  const score = Math.round((GENRE_W * genreSim + COMMON_W * commonSim) * 100)
  return { score: Math.max(0, Math.min(100, score)), common }
}

/**
 * 온보딩 직후처럼 '나의 좋아요'가 거의 없을 때를 위한 부트스트랩 매칭.
 * 고른 장르 3개로 장르 벡터를 만들고, 시드 아티스트 겹침을 공통 신호로 사용.
 */
export function bootstrapGenreVector(topGenres: Genre[], genres: Genre[]): number[] {
  const set = new Set(topGenres)
  const base = genres.map((g) => (set.has(g) ? 1 : 0))
  const total = topGenres.length || 1
  return base.map((v) => v / total)
}
