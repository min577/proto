import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import seedRaw from '../data/seed.json'
import type { Genre, Like, Me, SeedData, Song } from '../types'
import { captureContext } from '../lib/context'

const seed = seedRaw as unknown as SeedData

// 시드 룩업 (모듈 레벨 1회 생성)
export const SONG_BY_ID = new Map<string, Song>(seed.songs.map((s) => [s.id, s]))
export const GENRES = seed.genres
export const SEED_USERS = seed.users
export const PLAYLISTS = seed.playlists
export const SONGS = seed.songs

/** 온보딩 아티스트 선택용 — 곡 수 많은 순 대표 아티스트 */
export const ARTIST_OPTIONS: string[] = (() => {
  const count = new Map<string, number>()
  for (const s of seed.songs) count.set(s.artist, (count.get(s.artist) ?? 0) + 1)
  return [...count.entries()].sort((a, b) => b[1] - a[1]).map(([a]) => a)
})()

interface State {
  /** 온보딩 완료 후의 '나'. null 이면 온보딩 필요 */
  me: Me | null
  /** 내 좋아요 (최신순으로 unshift) */
  likes: Like[]
  /** 데일리를 스킵/저장 처리한 날짜 키 집합 */
  dailyDone: Record<string, 'skipped' | 'saved'>
  /** 내가 저장한 플레이리스트 id */
  savedPlaylists: string[]

  completeOnboarding: (me: Me) => void
  /** 곡 ♡ 저장 (+ 한 줄 코멘트, 자동 맥락). 이미 있으면 무시 */
  addLike: (songId: string, comment: string, weather?: string | null) => void
  removeLike: (songId: string) => void
  hasLike: (songId: string) => boolean
  setComment: (songId: string, comment: string) => void

  markDaily: (dateKey: string, kind: 'skipped' | 'saved') => void

  toggleSavePlaylist: (id: string) => void
  setPublic: (v: boolean) => void
  reset: () => void
}

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      me: null,
      likes: [],
      dailyDone: {},
      savedPlaylists: [],

      completeOnboarding: (me) => set({ me }),

      addLike: (songId, comment, weather = null) => {
        if (get().likes.some((l) => l.songId === songId)) return
        const like: Like = {
          songId,
          comment: comment.slice(0, 30),
          context: captureContext(weather),
        }
        set((s) => ({ likes: [like, ...s.likes] }))
      },

      removeLike: (songId) =>
        set((s) => ({ likes: s.likes.filter((l) => l.songId !== songId) })),

      hasLike: (songId) => get().likes.some((l) => l.songId === songId),

      setComment: (songId, comment) =>
        set((s) => ({
          likes: s.likes.map((l) =>
            l.songId === songId ? { ...l, comment: comment.slice(0, 30) } : l,
          ),
        })),

      markDaily: (dateKey, kind) =>
        set((s) => ({ dailyDone: { ...s.dailyDone, [dateKey]: kind } })),

      toggleSavePlaylist: (id) =>
        set((s) => ({
          savedPlaylists: s.savedPlaylists.includes(id)
            ? s.savedPlaylists.filter((x) => x !== id)
            : [...s.savedPlaylists, id],
        })),

      setPublic: (v) =>
        set((s) => (s.me ? { me: { ...s.me, isPublic: v } } : {})),

      reset: () =>
        set({ me: null, likes: [], dailyDone: {}, savedPlaylists: [] }),
    }),
    { name: 'moodcatch-v1' },
  ),
)

/** 내 좋아요 곡 id 집합 (매칭 계산용) */
export function myLikedIdSet(likes: Like[]): Set<string> {
  return new Set(likes.map((l) => l.songId))
}

export type { Genre }
