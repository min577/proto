import { SEED_USERS, SONG_BY_ID, useStore } from '../store/useStore'
import { useMatchWith } from '../hooks/useMe'
import { youtubeSearchUrl } from '../lib/links'
import MatchBadge from './MatchBadge'
import type { Playlist } from '../types'

/**
 * F5. 플리 카드 3종 신뢰 신호 (모두 동시 노출 필수)
 *  ① 대표 트랙 3곡 미리보기
 *  ② 큐레이터 닉네임 + 매칭률 + 한 줄 소개
 *  ③ 사회적 검증 (♡ 수, 저장 수)
 */
export default function PlaylistCard({ pl }: { pl: Playlist }) {
  const curator = SEED_USERS.find((u) => u.id === pl.curatorId)
  const match = useMatchWith(pl.curatorId)
  const saved = useStore((s) => s.savedPlaylists.includes(pl.id))
  const toggleSave = useStore((s) => s.toggleSavePlaylist)

  const top3 = pl.songIds.slice(0, 3).map((id) => SONG_BY_ID.get(id)).filter(Boolean)

  return (
    <article className="rounded-card border border-border bg-surface p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-[16px] font-semibold">{pl.title}</h3>
          {/* ② 큐레이터 + 매칭률 + 한 줄 소개 */}
          <div className="mt-1 flex items-center gap-1.5 text-[13px]">
            <span className="text-subtle">by</span>
            <span className="text-text">{curator?.nickname ?? '익명'}</span>
            {match && (
              <>
                <span className="text-border">·</span>
                <span className="tabular font-semibold text-primary">매칭 {match.score}%</span>
              </>
            )}
          </div>
          <p className="mt-1 truncate text-[13px] text-primary/90">“{pl.blurb}”</p>
        </div>

        <button
          onClick={() => toggleSave(pl.id)}
          aria-pressed={saved}
          className="no-tap shrink-0 rounded-lg border border-border px-3 py-1.5 text-[12px] active:scale-95"
          style={{ color: saved ? '#0F1115' : '#8A8F98', background: saved ? '#7C9A92' : 'transparent', borderColor: saved ? '#7C9A92' : '#2A2E37' }}
        >
          {saved ? '저장됨' : '저장'}
        </button>
      </div>

      {/* ① 대표 트랙 3곡 미리보기 */}
      <div className="mt-3 divide-y divide-border/60 rounded-xl border border-border/60 bg-bg/40">
        {top3.map((s, i) => (
          <a
            key={s!.id}
            href={youtubeSearchUrl(s!)}
            target="_blank"
            rel="noreferrer"
            className="no-tap flex items-center gap-3 px-3 py-2.5 active:bg-surface"
          >
            <span className="tabular w-4 text-center text-[12px] text-subtle">{i + 1}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] text-text">{s!.title}</span>
              <span className="block truncate text-[12px] text-subtle">{s!.artist}</span>
            </span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#8A8F98"><path d="M8 5v14l11-7z" /></svg>
          </a>
        ))}
      </div>

      {/* ③ 사회적 검증 */}
      <div className="mt-3 flex items-center gap-4 text-[12px] text-subtle">
        <span className="flex items-center gap-1">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="#E8B4B8"><path d="M12 21l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.18L12 21z" /></svg>
          <span className="tabular">{pl.likeCount.toLocaleString()}</span>
        </span>
        <span className="flex items-center gap-1">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#8A8F98" strokeWidth="2"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" /></svg>
          <span className="tabular">{pl.saveCount.toLocaleString()} 저장</span>
        </span>
        <span className="ml-auto text-subtle/70">{pl.songIds.length}곡</span>
      </div>

      {match && (
        <div className="mt-3 border-t border-border/60 pt-3">
          <MatchBadge pct={match.score} common={match.common} />
        </div>
      )}
    </article>
  )
}
