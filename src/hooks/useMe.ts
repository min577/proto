import { useMemo } from 'react'
import {
  GENRES,
  SEED_USERS,
  SONG_BY_ID,
  myLikedIdSet,
  useStore,
} from '../store/useStore'
import {
  bootstrapGenreVector,
  genreVector,
  matchScore,
  type MatchResult,
} from '../lib/tasteMatch'
import type { Genre, SeedUser } from '../types'

/**
 * 나의 장르 벡터를 만든다.
 * - 좋아요가 충분(>=3)하면 실제 좋아요 분포 사용
 * - 부족하면 온보딩에서 고른 장르 3개로 부트스트랩
 * 좋아요가 쌓일수록 매칭이 '실제로' 달라지는 핵심 지점.
 */
export function useMyGenreVector(): number[] {
  const me = useStore((s) => s.me)
  const likes = useStore((s) => s.likes)
  return useMemo(() => {
    const ids = likes.map((l) => l.songId)
    if (ids.length >= 3) return genreVector(ids, SONG_BY_ID, GENRES)
    const topGenres = (me?.topGenres ?? []) as Genre[]
    return bootstrapGenreVector(topGenres, GENRES)
  }, [me, likes])
}

export interface RankedUser {
  user: SeedUser
  match: MatchResult
}

/** 시드 유저를 매칭률 내림차순으로 */
export function useRankedUsers(): RankedUser[] {
  const likes = useStore((s) => s.likes)
  const vec = useMyGenreVector()
  return useMemo(() => {
    const likedSet = myLikedIdSet(likes)
    return SEED_USERS.map((user) => ({
      user,
      match: matchScore(vec, likedSet, user, GENRES),
    })).sort((a, b) => b.match.score - a.match.score)
  }, [likes, vec])
}

/** 특정 유저와 나의 매칭 */
export function useMatchWith(userId: string): MatchResult | null {
  const ranked = useRankedUsers()
  return ranked.find((r) => r.user.id === userId)?.match ?? null
}

/** 나의 상위 장르 N개 (좋아요 기반, 없으면 온보딩 기반) */
export function useMyTopGenres(n = 3): { genre: Genre; pct: number }[] {
  const vec = useMyGenreVector()
  return useMemo(
    () =>
      GENRES.map((genre, i) => ({ genre, pct: Math.round(vec[i] * 100) }))
        .filter((g) => g.pct > 0)
        .sort((a, b) => b.pct - a.pct)
        .slice(0, n),
    [vec, n],
  )
}
