import { useStore } from '../store/useStore'
import { useMyTopGenres, useRankedUsers } from '../hooks/useMe'
import MatchBadge from '../components/MatchBadge'

/** 프로필 — 내 취향 요약(상위 장르 3개, ♡ 수), 공개/비공개 토글 */
export default function Profile() {
  const me = useStore((s) => s.me)
  const likes = useStore((s) => s.likes)
  const savedPlaylists = useStore((s) => s.savedPlaylists)
  const setPublic = useStore((s) => s.setPublic)
  const reset = useStore((s) => s.reset)
  const topGenres = useMyTopGenres(3)
  const ranked = useRankedUsers()
  const bestMatch = ranked[0]

  if (!me) return null

  return (
    <div className="mx-auto max-w-md px-5 pb-28 pt-6">
      <header className="mb-6 flex items-center gap-4">
        <div className="grid h-16 w-16 place-items-center rounded-full border border-border bg-surface text-2xl font-bold text-primary">
          {me.nickname.slice(0, 1)}
        </div>
        <div>
          <h1 className="text-[20px] font-bold">{me.nickname}</h1>
          <p className="text-[13px] text-subtle">
            {me.isPublic ? '공개 프로필' : '비공개 프로필'}
          </p>
        </div>
      </header>

      {/* 취향 요약 */}
      <section className="grid grid-cols-2 gap-3">
        <div className="rounded-card border border-border bg-surface p-4">
          <p className="text-[12px] text-subtle">담은 곡</p>
          <p className="tabular mt-1 text-2xl font-bold">{likes.length}</p>
        </div>
        <div className="rounded-card border border-border bg-surface p-4">
          <p className="text-[12px] text-subtle">저장한 플리</p>
          <p className="tabular mt-1 text-2xl font-bold">{savedPlaylists.length}</p>
        </div>
      </section>

      <section className="mt-3 rounded-card border border-border bg-surface p-4">
        <p className="text-[12px] text-subtle">상위 장르</p>
        <div className="mt-3 space-y-2.5">
          {topGenres.map((g) => (
            <div key={g.genre}>
              <div className="mb-1 flex justify-between text-[13px]">
                <span className="text-text">{g.genre}</span>
                <span className="tabular text-subtle">{g.pct}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-bg">
                <div className="h-full rounded-full bg-primary" style={{ width: `${g.pct}%` }} />
              </div>
            </div>
          ))}
          {topGenres.length === 0 && (
            <p className="text-[13px] text-subtle">곡을 담을수록 장르가 또렷해져요.</p>
          )}
        </div>
      </section>

      {bestMatch && (
        <section className="mt-3 rounded-card border border-border bg-surface p-4">
          <p className="text-[12px] text-subtle">가장 취향이 가까운 사람</p>
          <p className="mt-1.5 text-[15px] font-semibold">{bestMatch.user.nickname}</p>
          <p className="text-[13px] text-subtle">“{bestMatch.user.bio}”</p>
          <div className="mt-2">
            <MatchBadge pct={bestMatch.match.score} common={bestMatch.match.common} size="md" />
          </div>
        </section>
      )}

      {/* 공개/비공개 토글 — 기록은 기본 비공개 (채널별 동기 분리) */}
      <section className="mt-3 flex items-center justify-between rounded-card border border-border bg-surface p-4">
        <div className="pr-4">
          <p className="text-[14px] font-medium">프로필 공개</p>
          <p className="mt-0.5 text-[12px] text-subtle">
            끄면 내 기록은 나만 봐요. 켜면 매칭된 사람에게 보여요.
          </p>
        </div>
        <button
          onClick={() => setPublic(!me.isPublic)}
          aria-pressed={me.isPublic}
          className="no-tap relative h-7 w-12 shrink-0 rounded-full transition-colors"
          style={{ background: me.isPublic ? '#7C9A92' : '#2A2E37' }}
        >
          <span
            className="absolute top-1 h-5 w-5 rounded-full bg-white transition-transform"
            style={{ transform: me.isPublic ? 'translateX(22px)' : 'translateX(4px)' }}
          />
        </button>
      </section>

      <button
        onClick={() => {
          if (confirm('온보딩부터 다시 시작할까요? 담은 곡과 기록이 모두 지워져요.')) reset()
        }}
        className="no-tap mt-6 w-full rounded-xl border border-border py-3 text-[13px] text-subtle active:scale-[0.98]"
      >
        처음부터 다시 시작
      </button>
    </div>
  )
}
