import { useState } from 'react'
import { ARTIST_OPTIONS, GENRES, useStore } from '../store/useStore'
import type { Genre } from '../types'

/**
 * 온보딩: 좋아하는 장르 3개 + 아티스트 5명 선택 → 초기 매칭 계산용.
 * 실명/사진 강제 없음(닉네임만).
 */
export default function Onboarding() {
  const complete = useStore((s) => s.completeOnboarding)
  const [step, setStep] = useState(0)
  const [nickname, setNickname] = useState('')
  const [genres, setGenres] = useState<Genre[]>([])
  const [artists, setArtists] = useState<string[]>([])

  const toggleGenre = (g: Genre) =>
    setGenres((cur) =>
      cur.includes(g) ? cur.filter((x) => x !== g) : cur.length < 3 ? [...cur, g] : cur,
    )
  const toggleArtist = (a: string) =>
    setArtists((cur) =>
      cur.includes(a) ? cur.filter((x) => x !== a) : cur.length < 5 ? [...cur, a] : cur,
    )

  const canNext = step === 0 ? nickname.trim().length > 0 : step === 1 ? genres.length === 3 : artists.length === 5

  const finish = () =>
    complete({
      nickname: nickname.trim(),
      topGenres: genres,
      seedArtists: artists,
      isPublic: false, // 기본 비공개
    })

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col px-6 pb-8 pt-12">
      {/* 진행 표시 */}
      <div className="mb-8 flex gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`h-1 flex-1 rounded-full ${i <= step ? 'bg-primary' : 'bg-border'}`} />
        ))}
      </div>

      {step === 0 && (
        <div className="animate-fade-up">
          <h1 className="text-2xl font-bold leading-tight">
            취향이 비슷한 사람의<br />한 줄로 음악을 발견해요
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-subtle">
            알고리즘이 아니라, 사람의 맥락으로. 먼저 뭐라고 부를까요?
          </p>
          <input
            autoFocus
            value={nickname}
            maxLength={12}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="닉네임 (실명·사진 필요 없어요)"
            className="mt-8 w-full rounded-xl border border-border bg-surface px-4 py-3.5 text-[15px] outline-none placeholder:text-subtle/70 focus:border-primary"
          />
        </div>
      )}

      {step === 1 && (
        <div className="animate-fade-up">
          <h1 className="text-2xl font-bold">어떤 장르를 좋아해요?</h1>
          <p className="mt-2 text-[14px] text-subtle">3개를 골라주세요. 초기 매칭에 쓰여요.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {GENRES.map((g) => {
              const on = genres.includes(g)
              return (
                <button
                  key={g}
                  onClick={() => toggleGenre(g)}
                  className={`no-tap rounded-full border px-4 py-2 text-[14px] active:scale-95 ${
                    on ? 'border-primary bg-primary text-bg' : 'border-border text-subtle'
                  }`}
                >
                  {g}
                </button>
              )
            })}
          </div>
          <p className="mt-4 text-[13px] text-subtle tabular">{genres.length}/3</p>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fade-up">
          <h1 className="text-2xl font-bold">자주 듣는 아티스트는?</h1>
          <p className="mt-2 text-[14px] text-subtle">5명을 골라주세요.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {ARTIST_OPTIONS.slice(0, 28).map((a) => {
              const on = artists.includes(a)
              return (
                <button
                  key={a}
                  onClick={() => toggleArtist(a)}
                  className={`no-tap rounded-full border px-3.5 py-2 text-[13px] active:scale-95 ${
                    on ? 'border-primary bg-primary text-bg' : 'border-border text-subtle'
                  }`}
                >
                  {a}
                </button>
              )
            })}
          </div>
          <p className="mt-4 text-[13px] text-subtle tabular">{artists.length}/5</p>
        </div>
      )}

      <div className="mt-auto pt-8">
        <button
          disabled={!canNext}
          onClick={() => (step < 2 ? setStep(step + 1) : finish())}
          className="no-tap w-full rounded-xl bg-primary py-3.5 text-[15px] font-semibold text-bg active:scale-[0.98] disabled:opacity-30"
        >
          {step < 2 ? '다음' : '시작하기'}
        </button>
      </div>
    </div>
  )
}
