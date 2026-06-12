// 음원은 보유하지 않는다. 외부 유튜브 검색 딥링크로 연결만 한다.
import type { Song } from '../types'

export function youtubeSearchUrl(song: Song): string {
  const q = encodeURIComponent(`${song.artist} ${song.title}`)
  return `https://www.youtube.com/results?search_query=${q}`
}
