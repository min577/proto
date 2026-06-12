import { GENRES, SEED_USERS, SONG_BY_ID, myLikedIdSet, useStore } from '../store/useStore'
import { useUI } from '../store/ui'
import { pickDaily, todayKey } from '../lib/daily'
import { useMyGenreVector } from '../hooks/useMe'
import { youtubeSearchUrl } from '../lib/links'

/**
 * F4. 데일리 1곡. 홈 최상단 히어로. 하루 1곡만.
 * "취향 매칭 N%인 누군가가 어제 ♡한 곡" + 그 사람의 한 줄 코멘트.
 * 듣기 / ♡ 저장 / 스킵. 자정 리셋. 스킵하면 내일까지 없음.
 */
export default function DailyCard() {
  const likes = useStore((s) => s.likes)
  const dailyDone = useStore((s) => s.dailyDone)
  const markDaily = useStore((s) => s.markDaily)
  const openOneLiner = useUI((s) => s.openOneLiner)
  const vec = useMyGenreVector()

  const key = todayKey()
  const done = dailyDone[key]

  const pick = pickDaily(vec, myLikedIdSet(likes), SEED_USERS, SONG_BY_ID, GENRES, key)

  if (done === 'skipped') {
    return (
      <section className="rounded-card border border-border bg-surface p-6 text-center">
        <p className="text-[15px] font-medium text-text">오늘의 한 곡은 여기까지</p>
        <p className="mt-1.5 text-[13px] text-subtle">내일 새로운 한 곡이 도착해요.</p>
      </section>
    )
  }

  if (done === 'saved') {
    return (
      <section className="rounded-card border border-border bg-surface p-6 text-center">
        <p className="text-[15px] font-medium text-text">오늘의 한 곡을 보관함에 담았어요</p>
        <p className="mt-1.5 text-[13px] text-subtle">내일 또 한 곡이 도착해요.</p>
      </section>
    )
  }

  if (!pick) {
    return (
      <section className="rounded-card border border-border bg-surface p-6 text-center">
        <p className="text-[15px] font-medium text-text">오늘의 한 곡을 준비 중이에요</p>
      </section>
    )
  }

  const { song, from, comment, matchPct } = pick

  return (
    <section className="animate-fade-up overflow-hidden rounded-card border border-border bg-surface">
      <div className="bg-gradient-to-b from-primary/10 to-transparent px-6 pt-6">
        <p className="text-[13px] text-subtle">오늘의 한 곡이 도착했어요</p>
        <p className="mt-1 text-[13px] text-primary">
          취향 매칭 <span className="tabular font-semibold">{matchPct}%</span>인{' '}
          <span className="text-text">{from.nickname}</span>님이 어제 ♡한 곡
        </p>

        <h2 className="mt-4 text-2xl font-bold leading-tight">{song.title}</h2>
        <p className="mt-1 text-[15px] text-subtle">{song.artist}</p>

        {comment ? (
          <div className="mt-4 rounded-xl border border-border bg-bg/60 px-4 py-3">
            <p className="text-[14px] text-text">“{comment}”</p>
            <p className="mt-1 text-[11px] text-subtle">— {from.nickname}</p>
          </div>
        ) : (
          <div className="mt-4 rounded-xl border border-border bg-bg/60 px-4 py-3">
            <p className="text-[13px] text-subtle">코멘트 없이 조용히 담아둔 곡이에요.</p>
          </div>
        )}
      </div>

      <div className="flex gap-2 p-4">
        <a
          href={youtubeSearchUrl(song)}
          target="_blank"
          rel="noreferrer"
          className="no-tap flex flex-[1.4] items-center justify-center gap-2 rounded-xl bg-primary py-3 text-[15px] font-semibold text-bg active:scale-[0.98]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
          듣기
        </a>
        <button
          onClick={() => openOneLiner(song.id, true)}
          className="no-tap flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border py-3 text-[15px] text-text active:scale-[0.98]"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E8B4B8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
          </svg>
          저장
        </button>
        <button
          onClick={() => markDaily(key, 'skipped')}
          className="no-tap flex flex-1 items-center justify-center rounded-xl border border-border py-3 text-[15px] text-subtle active:scale-[0.98]"
        >
          스킵
        </button>
      </div>
    </section>
  )
}
