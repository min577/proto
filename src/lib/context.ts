// F2. 자동 맥락 캡처 (Context Tag)
// ♡ 누르는 순간 시간대/요일/(허용 시)날씨를 사용자 입력 0으로 캡처한다.
// 위치 정보는 수집하지 않는다(수용도 24.6%로 낮음 — 시간대·상황으로 대체).

import type { ContextTag, TimeBand } from '../types'

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

export function timeBandOf(hour: number): TimeBand {
  if (hour >= 0 && hour < 6) return '새벽'
  if (hour >= 6 && hour < 11) return '아침'
  if (hour >= 11 && hour < 17) return '낮'
  if (hour >= 17 && hour < 21) return '저녁'
  return '밤'
}

export const TIME_EMOJI: Record<TimeBand, string> = {
  새벽: '🌙',
  아침: '🌅',
  낮: '☀️',
  저녁: '🌆',
  밤: '🌃',
}

/**
 * 지금 시점의 맥락을 캡처한다. 날씨는 브라우저 세션에 캐시된 값이 있으면 사용.
 * (실제 날씨 API는 키가 필요하므로 MVP에선 옵션 인자로 주입)
 */
export function captureContext(weather: string | null = null): ContextTag {
  const now = new Date()
  const hour = now.getHours()
  return {
    timeBand: timeBandOf(hour),
    hour,
    minute: now.getMinutes(),
    weekday: WEEKDAYS[now.getDay()],
    weather,
    savedAt: now.getTime(),
  }
}

/** 카드용 짧은 라벨: "🌙 새벽 2:14 · 수요일" */
export function contextLabel(c: ContextTag): string {
  const mm = String(c.minute).padStart(2, '0')
  const base = `${TIME_EMOJI[c.timeBand]} ${c.timeBand} ${c.hour}:${mm} · ${c.weekday}요일`
  return c.weather ? `${base} · ${c.weather}` : base
}

/** 보관함 그룹핑 키: 시간대 기준 */
export function groupKey(c: ContextTag): TimeBand {
  return c.timeBand
}
