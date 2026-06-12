interface Props {
  pct: number
  /** 공통 좋아요 곡 수 — 근거 함께 노출 */
  common?: number
  size?: 'sm' | 'md' | 'lg'
}

/** 매칭률을 근거와 함께 보여주는 배지. "매칭 87% · 같이 좋아한 곡 23개" */
export default function MatchBadge({ pct, common, size = 'sm' }: Props) {
  const num =
    size === 'lg' ? 'text-3xl' : size === 'md' ? 'text-lg' : 'text-[13px]'
  return (
    <span className="inline-flex items-baseline gap-1.5 text-primary">
      <span className={`tabular font-semibold ${num}`}>매칭 {pct}%</span>
      {common !== undefined && (
        <span className="text-[12px] text-subtle">
          · 같이 좋아한 곡 {common}개
        </span>
      )}
    </span>
  )
}
