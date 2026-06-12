# 무드캐치 · MoodCatch

> **"알고리즘이 아니라, 취향이 비슷한 사람이 맥락과 함께 한 줄로 큐레이션한 음악을 발견하는 앱"**

UX 리서치(서베이 N=65, 심층 인터뷰 N=10)를 기반으로 도출한 음악 발견·기록 웹앱 MVP입니다.
스트리밍 서비스가 아니라 **발견·기록·큐레이션 레이어**만 담당하며, 음원 재생은
유튜브 검색 딥링크로 외부 연결합니다.

기존 음악 앱과의 차별점:

| | 스포티파이·멜론·애플뮤직 | 무드캐치 |
| --- | --- | --- |
| 연결 축 | 알고리즘 추천 + 친구(SNS) | **취향 유사도 매칭** |
| 기록 단위 | 좋아요 / 긴 글 | **30자 한 줄 코멘트** |

## 핵심 기능 (MVP)

- **F1. 한 줄 코멘트** — ♡ 저장 시 30자 이내 한 줄(스킵 가능) + 상황 칩 6개. 멀티라인 금지.
- **F2. 자동 맥락 캡처** — ♡ 누르는 순간 시간대·요일·(허용 시)날씨를 입력 0으로 기록.
- **F3. 취향 매칭 점수** — 장르 코사인 유사도(60%) + 공통 좋아요 자카드(40%)의 가중평균.
  근거("같이 좋아한 곡 N개")와 함께 노출.
- **F4. 데일리 1곡** — 하루 1곡. "매칭 N%인 누군가가 어제 ♡한 곡" + 한 줄. 자정 리셋, 스킵 시 내일까지 없음.
- **F5. 플리 카드 3종 신뢰 신호** — ① 대표 트랙 3곡 ② 큐레이터 닉네임+매칭률+한 줄 소개 ③ ♡·저장 수.
- **보관함(무덤 해소)** — ♡ 목록을 누른 시간대 기준으로 자동 그룹핑 + 3개월 미청취 리마인드 배너.

## 화면 (IA)

하단 탭 4개: **홈** · **탐색** · **보관함** · **프로필**
첫 방문 시 온보딩(장르 3개 + 아티스트 5명) → 초기 매칭 계산.

## 기술 스택

- React + Vite (SPA) · TypeScript
- Tailwind CSS (다크모드 고정)
- zustand (+ persist · localStorage)
- 백엔드 없음 — `src/data/seed.json` 목업(유저 15 · 곡 200 · 플리 20)
- PWA (manifest + service worker, 홈 화면 설치 가능)
- 모바일 우선 390px, 데스크탑 `max-w-md` 중앙 정렬

### 주요 파일

```
src/
├─ lib/tasteMatch.ts   # F3 매칭률 수식 (코사인·자카드 가중평균)
├─ lib/context.ts      # F2 자동 맥락 캡처
├─ lib/daily.ts        # F4 날짜 시드 결정론적 1곡 선정
├─ data/seed.json      # 시드 데이터 (scripts/genSeed.mjs 로 생성)
├─ store/useStore.ts   # zustand 영속 상태
├─ hooks/useMe.ts      # 나의 장르 벡터·매칭 파생 상태
├─ components/         # HeartButton, OneLinerSheet, DailyCard, PlaylistCard …
└─ screens/            # Onboarding, Home, Explore, Library, Profile
```

## 로컬 실행

```bash
npm install
npm run dev          # http://localhost:5173

# 시드 데이터/아이콘 재생성 (결정론적)
npm run gen:seed
node scripts/genIcons.mjs
```

## 빌드 & 배포 (Vercel)

```bash
npm run build        # tsc --noEmit && vite build → dist/
npx vercel --prod    # Vercel 프로덕션 배포
```

`vercel.json`에 프레임워크(vite)·빌드 명령·SPA rewrite가 포함되어 있어 추가 설정 없이 배포됩니다.

## 설계 원칙 (리서치 근거)

- 친밀도 < 취향 유사도 → **친구/팔로우 기능 없음**. 매칭이 연결의 유일한 축.
- 좋아요 무덤 → 저장 시점 맥락 자동 캡처로 재발견.
- 한 줄 욕구 → 모든 기록의 기본 단위는 30자 한 줄.
- 디깅 페인 = 방향성 → 데일리 1곡의 절제된 발견.
- 채널별 동기 분리 → 기록 기본 비공개, 공개는 명시 토글.

## 하지 않은 것

친구 추가/팔로우 · 긴 글 에디터 · 별점/평점 · 무한 추천 피드 · 실명/사진 강제 · 위치 정보 수집.
