import { useMemo } from 'react'
import { useStore } from '../store/useStore'
import { TIME_EMOJI } from '../lib/context'
import type { Like, TimeBand } from '../types'
import SongRow from '../components/SongRow'
import EmptyState from '../components/EmptyState'

const ORDER: TimeBand[] = ['새벽', '아침', '낮', '저녁', '밤']
const THREE_MONTHS = 1000 * 60 * 60 * 24 * 90

/**
 * 보관함 — 내 ♡ 곡을 자동 맥락(시간대) 기준으로 그룹핑(무덤 해소 뷰).
 * "3개월간 안 들은 곡 N개" 리마인드 배너 1개.
 */
export default function Library({ onGoHome }: { onGoHome: () => void }) {
  const likes = useStore((s) => s.likes)

  const groups = useMemo(() => {
    const map = new Map<TimeBand, Like[]>()
    for (const l of likes) {
      const k = l.context.timeBand
      if (!map.has(k)) map.set(k, [])
      map.get(k)!.push(l)
    }
    return ORDER.filter((k) => map.has(k)).map((k) => ({ band: k, items: map.get(k)! }))
  }, [likes])

  const staleCount = useMemo(() => {
    // savedAt 은 캡처 시점 기준 — 데모 환경에선 대부분 최근.
    // 그래도 3개월 경과 곡이 있으면 배너 노출.
    const now = Date.now()
    return likes.filter((l) => now - l.context.savedAt > THREE_MONTHS).length
  }, [likes])

  if (likes.length === 0) {
    return (
      <div className="mx-auto max-w-md px-5 pb-28 pt-6">
        <h1 className="text-[22px] font-bold">보관함</h1>
        <EmptyState
          title="아직 담은 곡이 없어요"
          desc="마음에 닿은 곡에 ♡를 눌러보세요. 누른 시간과 상황까지 함께 기록돼요."
          cta={{ label: '오늘의 한 곡 보러가기', onClick: onGoHome }}
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-md px-5 pb-28 pt-6">
      <header className="mb-4">
        <h1 className="text-[22px] font-bold">보관함</h1>
        <p className="mt-1 text-[13px] text-subtle">
          담은 곡 {likes.length} · 누른 맥락으로 묶었어요
        </p>
      </header>

      {staleCount > 0 && (
        <div className="mb-5 rounded-card border border-border bg-surface px-4 py-3">
          <p className="text-[13px] text-text">
            3개월간 안 들은 곡 <span className="tabular font-semibold text-accent">{staleCount}개</span>,
            다시 꺼내볼까요?
          </p>
        </div>
      )}

      <div className="space-y-7">
        {groups.map(({ band, items }) => (
          <section key={band}>
            <h2 className="mb-1 flex items-center gap-2 text-[15px] font-semibold">
              <span>{TIME_EMOJI[band]}</span>
              <span>{band}에 누른 곡</span>
              <span className="tabular text-[13px] font-normal text-subtle">{items.length}</span>
            </h2>
            <div className="divide-y divide-border/60">
              {items.map((l) => (
                <SongRow key={l.songId} songId={l.songId} context={l.context} comment={l.comment} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
