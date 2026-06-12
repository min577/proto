import { useMemo } from 'react'
import { PLAYLISTS, SEED_USERS } from '../store/useStore'
import { useRankedUsers } from '../hooks/useMe'
import PlaylistCard from '../components/PlaylistCard'

/** 탐색 — 매칭률 높은 순으로 정렬한 플리 카드 피드 (F5) */
export default function Explore() {
  const ranked = useRankedUsers()

  // 큐레이터 매칭률 기준 내림차순 정렬
  const sorted = useMemo(() => {
    const scoreOf = (curatorId: string) =>
      ranked.find((r) => r.user.id === curatorId)?.match.score ?? 0
    return [...PLAYLISTS].sort((a, b) => scoreOf(b.curatorId) - scoreOf(a.curatorId))
  }, [ranked])

  return (
    <div className="mx-auto max-w-md px-5 pb-28 pt-6">
      <header className="mb-4">
        <h1 className="text-[22px] font-bold">탐색</h1>
        <p className="mt-1 text-[13px] text-subtle">
          취향이 가까운 큐레이터의 플리부터. 큐레이터 {SEED_USERS.length}명 · 플리 {PLAYLISTS.length}개
        </p>
      </header>

      <div className="space-y-4">
        {sorted.map((pl) => (
          <PlaylistCard key={pl.id} pl={pl} />
        ))}
      </div>
    </div>
  )
}
