import { useEffect, useState } from 'react'
import { SONG_BY_ID, useStore } from '../store/useStore'
import { useUI } from '../store/ui'
import { todayKey } from '../lib/daily'

const MAX = 30
// 자주 쓰는 상황 칩 6개 — 탭하면 자동 입력
const CHIPS = ['새벽', '출퇴근', '작업', '운동', '드라이브', '잠들기 전']

/**
 * F1. 한 줄 코멘트 시트. 곡 저장(♡) 시 30자 이내 한 줄 입력(스킵 가능).
 * 텍스트필드 1개 + 글자수 카운터 + 상황 칩만. 멀티라인 금지.
 */
export default function OneLinerSheet() {
  const songId = useUI((s) => s.oneLinerSongId)
  const fromDaily = useUI((s) => s.oneLinerFromDaily)
  const close = useUI((s) => s.closeOneLiner)
  const addLike = useStore((s) => s.addLike)
  const markDaily = useStore((s) => s.markDaily)
  const [text, setText] = useState('')

  useEffect(() => {
    if (songId) setText('')
  }, [songId])

  if (!songId) return null
  const song = SONG_BY_ID.get(songId)
  if (!song) return null

  const save = (comment: string) => {
    addLike(songId, comment)
    if (fromDaily) markDaily(todayKey(), 'saved')
    close()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center animate-fade-in">
      <div className="absolute inset-0 bg-black/60" onClick={() => close()} />
      <div className="relative w-full max-w-md rounded-t-modal border border-border bg-surface px-5 pb-8 pt-5 safe-bottom animate-sheet-up">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border" />

        <p className="text-sm text-subtle">이 곡, 왜 좋았어요?</p>
        <h3 className="mt-0.5 text-[17px] font-semibold">
          {song.title}
          <span className="ml-2 text-sm font-normal text-subtle">{song.artist}</span>
        </h3>

        <div className="mt-4">
          <input
            autoFocus
            value={text}
            maxLength={MAX}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && save(text.trim())}
            placeholder="드롭 미쳤음 / 비 오는 퇴근길 / 새벽 작업용"
            className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-[15px] text-text outline-none placeholder:text-subtle/70 focus:border-primary"
          />
          <div className="mt-1.5 flex justify-between text-xs text-subtle">
            <span>한 줄이면 충분해요</span>
            <span className="tabular">
              {text.length}/{MAX}
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {CHIPS.map((c) => (
            <button
              key={c}
              onClick={() => setText(c)}
              className="no-tap rounded-full border border-border bg-bg px-3 py-1.5 text-[13px] text-subtle active:scale-95 hover:border-primary hover:text-text"
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={() => save('')}
            className="no-tap flex-1 rounded-xl border border-border py-3 text-[15px] text-subtle active:scale-[0.98]"
          >
            건너뛰기
          </button>
          <button
            onClick={() => save(text.trim())}
            className="no-tap flex-[1.4] rounded-xl bg-primary py-3 text-[15px] font-semibold text-bg active:scale-[0.98]"
          >
            ♡ 저장
          </button>
        </div>
      </div>
    </div>
  )
}
