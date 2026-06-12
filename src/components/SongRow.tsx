import { SONG_BY_ID } from '../store/useStore'
import { youtubeSearchUrl } from '../lib/links'
import { contextLabel } from '../lib/context'
import type { ContextTag } from '../types'
import HeartButton from './HeartButton'

interface Props {
  songId: string
  /** 좋아요라면 맥락 라벨 표시 */
  context?: ContextTag
  /** 한 줄 코멘트 */
  comment?: string
}

/** 곡 한 줄 — 듣기(외부 링크) + ♡ + 맥락 라벨 + 한 줄 코멘트 */
export default function SongRow({ songId, context, comment }: Props) {
  const song = SONG_BY_ID.get(songId)
  if (!song) return null

  return (
    <div className="flex items-center gap-3 py-3">
      <a
        href={youtubeSearchUrl(song)}
        target="_blank"
        rel="noreferrer"
        className="no-tap grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border bg-bg text-subtle active:scale-95 hover:border-primary hover:text-primary"
        aria-label="유튜브에서 듣기"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      </a>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-medium text-text">{song.title}</p>
        <p className="truncate text-[13px] text-subtle">{song.artist}</p>
        {comment ? (
          <p className="mt-1 truncate text-[13px] text-primary">“{comment}”</p>
        ) : null}
        {context ? (
          <p className="mt-0.5 text-[11px] text-subtle/80">{contextLabel(context)}</p>
        ) : null}
      </div>

      <HeartButton songId={songId} size={22} />
    </div>
  )
}
