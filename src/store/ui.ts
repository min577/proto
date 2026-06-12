import { create } from 'zustand'

interface UIState {
  /** 한 줄 코멘트 시트를 띄울 대상 곡 id (null이면 닫힘) */
  oneLinerSongId: string | null
  /** 시트가 데일리 카드에서 열렸는지 (저장 후 데일리 마킹용) */
  oneLinerFromDaily: boolean
  openOneLiner: (songId: string, fromDaily?: boolean) => void
  closeOneLiner: () => void
}

export const useUI = create<UIState>((set) => ({
  oneLinerSongId: null,
  oneLinerFromDaily: false,
  openOneLiner: (songId, fromDaily = false) =>
    set({ oneLinerSongId: songId, oneLinerFromDaily: fromDaily }),
  closeOneLiner: () => set({ oneLinerSongId: null, oneLinerFromDaily: false }),
}))
