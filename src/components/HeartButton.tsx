import { useState } from 'react'
import { useStore } from '../store/useStore'
import { useUI } from '../store/ui'

interface Props {
  songId: string
  /** 데일리 카드에서 눌렀는지 */
  fromDaily?: boolean
  size?: number
  className?: string
}

/**
 * ♡ 버튼. 좋아요 시 한 줄 코멘트 시트를 연다(F1) + 자동 맥락 캡처는 store.addLike 에서(F2).
 * 누를 때 가벼운 스케일 바운스.
 */
export default function HeartButton({ songId, fromDaily = false, size = 24, className = '' }: Props) {
  const liked = useStore((s) => s.likes.some((l) => l.songId === songId))
  const removeLike = useStore((s) => s.removeLike)
  const openOneLiner = useUI((s) => s.openOneLiner)
  const [pop, setPop] = useState(false)

  const onClick = () => {
    setPop(true)
    window.setTimeout(() => setPop(false), 350)
    if (liked) {
      removeLike(songId)
    } else {
      // 시트에서 코멘트 입력 후 store.addLike 호출 (스킵 가능)
      openOneLiner(songId, fromDaily)
    }
  }

  return (
    <button
      onClick={onClick}
      aria-label={liked ? '좋아요 취소' : '좋아요'}
      aria-pressed={liked}
      className={`no-tap grid place-items-center ${pop ? 'animate-heart-pop' : ''} ${className}`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={liked ? '#E8B4B8' : 'none'}
        stroke={liked ? '#E8B4B8' : '#8A8F98'}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
    </button>
  )
}
