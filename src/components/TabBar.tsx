export type Tab = 'home' | 'explore' | 'library' | 'profile'

const TABS: { key: Tab; label: string; icon: (active: boolean) => JSX.Element }[] = [
  {
    key: 'home',
    label: '홈',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={a ? '#7C9A92' : '#8A8F98'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V20h14V9.5" />
      </svg>
    ),
  },
  {
    key: 'explore',
    label: '탐색',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={a ? '#7C9A92' : '#8A8F98'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.2-3.2" />
      </svg>
    ),
  },
  {
    key: 'library',
    label: '보관함',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? '#E8B4B8' : 'none'} stroke={a ? '#E8B4B8' : '#8A8F98'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
    ),
  },
  {
    key: 'profile',
    label: '프로필',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={a ? '#7C9A92' : '#8A8F98'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
      </svg>
    ),
  },
]

export default function TabBar({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md border-t border-border bg-bg/95 backdrop-blur safe-bottom">
      <div className="flex">
        {TABS.map((t) => {
          const active = tab === t.key
          return (
            <button
              key={t.key}
              onClick={() => onChange(t.key)}
              className="no-tap flex flex-1 flex-col items-center gap-1 py-2.5"
            >
              {t.icon(active)}
              <span className={`text-[11px] ${active ? 'text-text' : 'text-subtle'}`}>{t.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
