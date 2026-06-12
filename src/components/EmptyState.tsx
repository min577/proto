interface Props {
  title: string
  desc?: string
  cta?: { label: string; onClick: () => void }
}

/** 담백한 빈 상태 — 일러스트 대신 텍스트 + CTA */
export default function EmptyState({ title, desc, cta }: Props) {
  return (
    <div className="flex flex-col items-center justify-center px-8 py-20 text-center">
      <div className="mb-5 grid h-14 w-14 place-items-center rounded-full border border-border text-subtle">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
        </svg>
      </div>
      <p className="text-[15px] font-medium text-text">{title}</p>
      {desc && <p className="mt-1.5 max-w-[260px] text-[13px] leading-relaxed text-subtle">{desc}</p>}
      {cta && (
        <button
          onClick={cta.onClick}
          className="no-tap mt-6 rounded-xl bg-primary px-5 py-2.5 text-[14px] font-semibold text-bg active:scale-[0.98]"
        >
          {cta.label}
        </button>
      )}
    </div>
  )
}
