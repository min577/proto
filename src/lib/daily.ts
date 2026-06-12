// F4. 데일리 1곡 (Daily Discovery)
// 매일 다른 곡 1개를 '날짜 시드 결정론적'으로 고른다.
// "취향 매칭 N%인 누군가가 어제 ♡한 곡" + 그 사람의 한 줄 코멘트.
// 자정 리셋. 스킵하면 내일까지 없음(절제 유지) — 스킵 상태는 store가 관리.

import type { Genre, SeedUser, Song } from '../types'
import { matchScore } from './tasteMatch'

/** YYYY-MM-DD 로컬 날짜 키 (자정 리셋 기준) */
export function todayKey(d: Date = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

/** 문자열 → 32bit 해시 (날짜 시드) */
function hashStr(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export interface DailyPick {
  song: Song
  /** 추천 출처 유저 */
  from: SeedUser
  /** 그 유저의 한 줄 코멘트 */
  comment: string
  /** 나와 그 유저의 매칭률 */
  matchPct: number
}

/**
 * 오늘의 1곡을 고른다.
 * 후보: 매칭률 상위 유저들이 ♡한 곡 중 내가 아직 ♡하지 않은 곡.
 * 날짜 키로 시드를 만들어 매일 다른(그러나 그날은 고정된) 곡을 노출.
 */
export function pickDaily(
  myGenreVec: number[],
  myLikedIds: Set<string>,
  users: SeedUser[],
  songById: Map<string, Song>,
  genres: Genre[],
  dateKey: string = todayKey(),
): DailyPick | null {
  // 매칭률 순으로 유저 정렬, 상위 절반을 후보 풀로
  const ranked = users
    .map((u) => ({ u, m: matchScore(myGenreVec, myLikedIds, u, genres) }))
    .sort((a, b) => b.m.score - a.m.score)

  const topPool = ranked.slice(0, Math.max(1, Math.ceil(ranked.length / 2)))

  // 후보 곡 = (유저, 코멘트, 곡) 중 내가 아직 좋아요 안 한 곡
  const candidates: { song: Song; from: SeedUser; comment: string; matchPct: number }[] = []
  for (const { u, m } of topPool) {
    for (const like of u.likes) {
      if (myLikedIds.has(like.songId)) continue
      const song = songById.get(like.songId)
      if (!song) continue
      candidates.push({ song, from: u, comment: like.comment, matchPct: m.score })
    }
  }
  if (candidates.length === 0) {
    // 폴백: 매칭 1위 유저의 아무 곡
    const top = ranked[0]
    if (!top) return null
    const like = top.u.likes[0]
    const song = like ? songById.get(like.songId) : undefined
    if (!song) return null
    return { song, from: top.u, comment: like.comment, matchPct: top.m.score }
  }

  // 날짜 시드로 후보 중 하나 선택 (그날은 고정)
  const idx = hashStr(dateKey) % candidates.length
  return candidates[idx]
}
