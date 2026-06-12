import { SONG_BY_ID, useStore } from '../store/useStore'
import { useRankedUsers } from '../hooks/useMe'
import DailyCard from '../components/DailyCard'

/** 홈 — 데일리 1곡(히어로) + 최근 매칭 유저 활동 2~3개 */
export default function Home() {
  const me = useStore((s) => s.me)
  const ranked = useRankedUsers()

  // 매칭 상위 유저 3명의 최근 활동(한 줄 코멘트 있는 곡 우선)
  const activities = ranked.slice(0, 3).map(({ user, match }) => {
    const withComment = user.likes.find((l) => l.comment) ?? user.likes[0]
    const song = withComment ? SONG_BY_ID.get(withComment.songId) : undefined
    return { user, match, like: withComment, song }
  })

  return (
    <div className="mx-auto max-w-md px-5 pb-28 pt-6">
      <header className="mb-5">
        <p className="text-[13px] text-subtle">안녕하세요, {me?.nickname}님</p>
        <h1 className="text-[22px] font-bold">오늘의 발견</h1>
      </header>

      <DailyCard />

      <section className="mt-8">
        <h2 className="mb-1 text-[15px] font-semibold">취향이 닿은 사람들</h2>
        <p className="mb-3 text-[12px] text-subtle">매칭률 높은 사람들이 최근 담은 한 줄</p>
        <div className="space-y-3">
          {activities.map(({ user, match, like, song }) =>
            song && like ? (
              <div key={user.id} className="rounded-card border border-border bg-surface p-4">
                <div className="flex items-center gap-1.5 text-[13px]">
                  <span className="font-medium text-text">{user.nickname}</span>
                  <span className="text-border">·</span>
                  <span className="tabular font-semibold text-primary">매칭 {match.score}%</span>
                </div>
                <p className="mt-2 text-[15px] font-medium">{song.title}</p>
                <p className="text-[13px] text-subtle">{song.artist}</p>
                {like.comment && (
                  <p className="mt-2 text-[13px] text-primary">“{like.comment}”</p>
                )}
              </div>
            ) : null,
          )}
        </div>
      </section>
    </div>
  )
}
