// src/data/seed.json 생성기 — 결정론적(고정 시드)으로 실행마다 동일 결과
// 곡: 실존 곡 메타(제목/아티스트/장르). 음원은 보유하지 않음(유튜브 딥링크로 연결).
import { writeFileSync, mkdirSync } from 'node:fs'

// 고정 시드 PRNG (mulberry32) — 재현성 보장
function mulberry32(a) {
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rnd = mulberry32(20260612)
const pick = (arr) => arr[Math.floor(rnd() * arr.length)]
const shuffle = (arr) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// 장르별 실존 곡 풀 — [제목, 아티스트]
const POOL = {
  '인디': [
    ['밤편지', '아이유'], ['언젠가는', '잔나비'], ['주저하는 연인들을 위해', '잔나비'],
    ['뜨거운 여름밤은 가고 남은 건 우리 뿐이야', '잔나비'], ['그대 고운 내사랑', '검정치마'],
    ['Antifreeze', '검정치마'], ['everything', '검정치마'], ['모든 날, 모든 순간', '폴킴'],
    ['너의 의미', '아이유'], ['언제나 봄', '카더가든'], ['명동콜링', '장기하와 얼굴들'],
    ['좋니', '윤종신'], ['오랜 날 오랜 밤', 'AKMU'], ['시간을 갖자', '데이브레이크'],
    ['우리의 밤을 외워요', '데이브레이크'], ['우주를 줄게', '볼빨간사춘기'],
  ],
  '힙합': [
    ['eight', '아이유'], ['Officially Missing You', 'Tamia'], ['flex', '리듬파워'],
    ['시차', 'pH-1'], ['붙어!Buッタ!', 'pH-1'], ['Bad Habits', 'pH-1'],
    ['Ach오', 'Loco'], ['우산', '에픽하이'], ['Born Hater', '에픽하이'],
    ['fly', '에픽하이'], ['hood', 'Beenzino'], ['Aqua Man', 'Beenzino'],
    ['Dali, Van, Picasso', '빈지노'], ['rrr', '저스디스'], ['VVS', '미란이'],
    ['시발점', 'BIG Naughty'], ['정이라고 하자', 'BIG Naughty'], ['해변', 'pH-1'],
  ],
  'R&B': [
    ['Stay With Me', '찬열'], ['선물', '멜로망스'], ['전화번호', '자이언티'],
    ['양화대교', '자이언티'], ['꺼내 먹어요', '자이언티'], ['No make up', '자이언티'],
    ['blue', '효린'], ['답을 찾지 못한 날', 'Crush'], ['잊어버리지마', 'Crush'],
    ['woo ah', 'Crush'], ['Cereal', 'Crush'], ['Beautiful', 'Crush'],
    ['좋아서 그래', '쏠'], ['헤어지자 말해요', '박재정'], ['모든 날 모든 순간', '폴킴'],
    ['선물', 'MeloMance'],
  ],
  '시티팝': [
    ['Plastic Love', 'Mariya Takeuchi'], ['真夜中のドア', 'Miki Matsubara'],
    ['Stay With Me', 'Miki Matsubara'], ['4:00AM', 'Taeko Onuki'], ['Ride on Time', 'Tatsuro Yamashita'],
    ['Sparkle', 'Tatsuro Yamashita'], ['夏色のナンシー', 'Hako Yamasaki'],
    ['Fly Day', 'Junko Ohashi'], ['Telephone Number', 'Junko Ohashi'],
    ['Midnight Pretenders', 'Tomoko Aran'], ['Remember Summer Days', 'Anri'],
    ['Last Summer Whisper', 'Anri'], ['Windy Summer', 'Anri'], ['I Want You', 'Taeko Onuki'],
  ],
  '재즈': [
    ['Fly Me To The Moon', 'Frank Sinatra'], ['My Funny Valentine', 'Chet Baker'],
    ['Take Five', 'Dave Brubeck'], ['So What', 'Miles Davis'], ['Autumn Leaves', 'Bill Evans'],
    ['Blue in Green', 'Miles Davis'], ['Round Midnight', 'Thelonious Monk'],
    ['Misty', 'Erroll Garner'], ['Cantaloupe Island', 'Herbie Hancock'],
    ['Feeling Good', 'Nina Simone'], ['What a Wonderful World', 'Louis Armstrong'],
    ['Georgia on My Mind', 'Ray Charles'], ['La Vie En Rose', 'Louis Armstrong'],
    ['Spain', 'Chick Corea'],
  ],
  '록': [
    ['Bohemian Rhapsody', 'Queen'], ['Creep', 'Radiohead'], ['Yellow', 'Coldplay'],
    ['Wonderwall', 'Oasis'], ["Don't Look Back in Anger", 'Oasis'], ['Mr. Brightside', 'The Killers'],
    ['Seven Nation Army', 'The White Stripes'], ['Smells Like Teen Spirit', 'Nirvana'],
    ['고요속의 외침', '서태지'], ['Hello', '신해철'], ['그대에게', '무한궤도'],
    ['벚꽃엔딩', '버스커버스커'], ['여수 밤바다', '버스커버스커'], ['걱정말아요 그대', '들국화'],
    ['좋아', '윤도현'], ['해야', '크라잉넛'],
  ],
  '일렉트로닉': [
    ['Strobe', 'deadmau5'], ['Midnight City', 'M83'], ['Opus', 'Eric Prydz'],
    ['Faded', 'Alan Walker'], ['Animals', 'Martin Garrix'], ['Clarity', 'Zedd'],
    ['Sun Models', 'ODESZA'], ['Say My Name', 'ODESZA'], ['Tadow', 'Masego'],
    ['Genesis', 'Grimes'], ['Latch', 'Disclosure'], ['You & Me', 'Disclosure'],
    ['Innerbloom', 'RÜFÜS DU SOL'], ['No Sleep', 'Martin Garrix'],
  ],
  '발라드': [
    ['이별택시', '김연우'], ['사랑보다 깊은 상처', '임재범'], ['너를 위해', '임재범'],
    ['소나기', '윤하'], ['비밀번호 486', '윤하'], ['안녕', '폴킴'],
    ['모든 날, 모든 순간', '폴킴'], ['보고싶다', '김범수'], ['하루', '김범수'],
    ['끝사랑', '김범수'], ['When I Was Your Man', 'Bruno Mars'], ['그게 나야', '김동률'],
    ['기억의 습작', '김동률'], ['감사', '김동률'], ['취중진담', '김동률'],
    ['내사람', 'SG워너비'],
  ],
  'K-팝': [
    ['Ditto', 'NewJeans'], ['Hype Boy', 'NewJeans'], ['Super Shy', 'NewJeans'],
    ['OMG', 'NewJeans'], ['Attention', 'NewJeans'], ['후라이의 꿈', 'AKMU'],
    ['ETA', 'NewJeans'], ['Love Lee', 'AKMU'], ['Antifragile', 'LE SSERAFIM'],
    ['FEARLESS', 'LE SSERAFIM'], ['Unforgiven', 'LE SSERAFIM'], ['Cupid', 'FIFTY FIFTY'],
    ['Spicy', 'aespa'], ['Next Level', 'aespa'], ['Savage', 'aespa'], ['Drama', 'aespa'],
  ],
  '로파이': [
    ['Snowman', 'WYS'], ['Affection', 'Jinsang'], ['Summertime', 'Jinsang'],
    ['Coffee', 'Beabadoobee'], ['Sleepless', 'L.Dre'], ['Aruarian Dance', 'Nujabes'],
    ['Feather', 'Nujabes'], ['Luv(sic)', 'Nujabes'], ['Reflection Eternal', 'Nujabes'],
    ['Lazy Sunday', 'Idealism'], ['Comfort Chain', 'Philanthrope'],
    ['Coffee Break', 'Towerz'], ['Sunset Lover', 'Petit Biscuit'], ['Mirage', 'Tomppabeats'],
  ],
  '앰비언트': [
    ['Weightless', 'Marconi Union'], ['An Ending (Ascent)', 'Brian Eno'],
    ['1/1', 'Brian Eno'], ['Avril 14th', 'Aphex Twin'], ['Music for Airports', 'Brian Eno'],
    ['Saman', 'Ólafur Arnalds'], ['Near Light', 'Ólafur Arnalds'], ['Re:stacks', 'Bon Iver'],
    ['Holocene', 'Bon Iver'], ['Spiegel im Spiegel', 'Arvo Pärt'], ['On the Nature of Daylight', 'Max Richter'],
    ['Experience', 'Ludovico Einaudi'], ['Nuvole Bianche', 'Ludovico Einaudi'], ['Una Mattina', 'Ludovico Einaudi'],
  ],
  '뉴진스류': [
    ['Eve, Psyche & The Bluebeard’s wife', 'LE SSERAFIM'], ['Perfect Night', 'LE SSERAFIM'],
    ['Get Up', 'NewJeans'], ['Cool With You', 'NewJeans'], ['New Jeans', 'NewJeans'],
    ['ASAP', 'STAYC'], ['Teddy Bear', 'STAYC'], ['Bubble', 'STAYC'],
    ['Queencard', '(여자)아이들'], ['Tomboy', '(여자)아이들'], ['Nxde', '(여자)아이들'],
    ['I AM', 'IVE'], ['LOVE DIVE', 'IVE'], ['After LIKE', 'IVE'], ['Either Way', 'IVE'], ['Baddie', 'IVE'],
  ],
}

// 한 줄 코멘트 풀 — 실제 인터뷰 톤 반영
const COMMENTS = [
  '드롭 미쳤음', '새벽 작업용', '비 오는 퇴근길', '가사 박힘', '새벽 산책용',
  '운전할 때 최고', '잠들기 전 루틴', '운동 텐션 올리는 용', '첫 소절에 소름',
  '계속 무한반복중', '브릿지가 진짜', '드라이브 필수곡', '아침에 들으면 좋음',
  '울고 싶을 때', '집중 잘됨', '베이스 라인 미침', '보컬 톤 미쳤다', '취향저격',
  '새벽 감성 그 자체', '이거 듣고 디깅 시작', '여운 오래감', '계절 타는 곡',
  '분위기 압도적', '코드 진행 예술', '귀에 감김', '',
]

const WEIGHTED_COMMENTS = () => {
  // 스킵(빈 코멘트) 빈도도 자연스럽게 — 약 20%
  return rnd() < 0.2 ? '' : pick(COMMENTS.filter((c) => c !== ''))
}

// ── 곡 생성 ──────────────────────────────────────────────
const genres = Object.keys(POOL)
const songs = []
let sid = 1
for (const g of genres) {
  for (const [title, artist] of POOL[g]) {
    songs.push({ id: `s${String(sid++).padStart(3, '0')}`, title, artist, genre: g })
  }
}
// 200곡 목표에 못 미치면 장르 내에서 라이브/리믹스 변형으로 보충
const variants = ['(Live)', '(Acoustic)', '(Remix)', '(Inst.)']
let vi = 0
while (songs.length < 200) {
  const base = songs[Math.floor(rnd() * (songs.length))]
  const v = variants[vi++ % variants.length]
  songs.push({
    id: `s${String(sid++).padStart(3, '0')}`,
    title: `${base.title} ${v}`,
    artist: base.artist,
    genre: base.genre,
  })
}

const songsByGenre = {}
for (const g of genres) songsByGenre[g] = songs.filter((s) => s.genre === g)

// ── 유저 생성 (15명) ────────────────────────────────────
const NICKS = [
  '새벽세시', '디깅중독', '음표줍는사람', '플리장인', '로파이러버',
  '베이스헤드', '재즈고양이', '시티팝키드', '인디감성', '비트메이커',
  '앰비언트룸', '취향수집가', '밤산책', '헤드폰귀신', '멜로디캐처',
]
const BIOS = [
  '새벽에만 음악이 들려요', '하루 3시간은 들어야 사는 사람',
  '용도별 플리 5개 운영중', '가사보다 분위기파', '베이스라인부터 듣습니다',
  '재즈로 하루를 닫아요', '시티팝이면 일단 저장', '인디씬 파고드는 중',
  '비트 찾으러 다녀요', '잔잔한 거 모으는 방', '취향 비슷한 사람 환영',
  '밤 산책 BGM 큐레이터', '헤드폰 없이 못 삽니다', '멜로디 한 줄에 꽂힘',
  '발견이 제일 즐거워요',
]

function makeGenreWeights() {
  // 1~3개 주력 장르
  const n = 1 + Math.floor(rnd() * 3)
  const chosen = shuffle(genres).slice(0, n)
  const raw = chosen.map(() => 0.3 + rnd())
  const sum = raw.reduce((a, b) => a + b, 0)
  const w = {}
  chosen.forEach((g, i) => (w[g] = Math.round((raw[i] / sum) * 100) / 100))
  return w
}

const users = []
for (let i = 0; i < 15; i++) {
  const genreWeights = makeGenreWeights()
  const wGenres = Object.keys(genreWeights)
  // 좋아요 25~55곡, 주력 장르에 가중 샘플
  const likeN = 25 + Math.floor(rnd() * 31)
  const likedIds = new Set()
  let guard = 0
  while (likedIds.size < likeN && guard < likeN * 8) {
    guard++
    // 80%는 주력 장르에서, 20%는 전체에서
    let g
    if (rnd() < 0.8) {
      // 가중치 비례 선택
      const r = rnd()
      let acc = 0
      g = wGenres[wGenres.length - 1]
      for (const gg of wGenres) {
        acc += genreWeights[gg]
        if (r <= acc) { g = gg; break }
      }
    } else {
      g = pick(genres)
    }
    const pool = songsByGenre[g]
    if (!pool.length) continue
    likedIds.add(pick(pool).id)
  }
  const likes = [...likedIds].map((songId) => ({ songId, comment: WEIGHTED_COMMENTS() }))
  users.push({
    id: `u${String(i + 1).padStart(2, '0')}`,
    nickname: NICKS[i],
    genreWeights,
    likes,
    bio: BIOS[i],
  })
}

// ── 플레이리스트 생성 (20개) ────────────────────────────
const PL_TITLES = [
  '새벽 4시의 산책', '비 오는 날 카페에서', '집중 안 될 때 트는 것',
  '퇴근길 지하철', '드라이브 윈도우 다운', '잠 안 오는 밤',
  '운동 텐션 끌어올리기', '일요일 아침 햇살', '울고 싶은 날',
  '작업할 때 무한반복', '첫차 타고 집 가는 길', '눈 오는 날 창가',
  '여름밤 옥상', '혼술하는 금요일', '시티팝 입문 세트',
  '재즈로 닫는 하루', '로파이 공부방', '인디 디깅 스타터',
  '뉴진스류 모음', '앰비언트 수면',
]
const BLURBS = [
  '진짜 새벽에만 들려요', '빗소리랑 잘 어울림', '말 그대로 집중용',
  '퇴근길에 딱', '창문 내리고 들으세요', '잠들기 전 루틴',
  '심박수 올라감 주의', '햇살 맞으며', '같이 울어요',
  '몇 시간이고 가능', '감성 폭발', '눈 보면서',
  '여름 그 자체', '혼자 마시기 좋음', '여기서 시작하세요',
  '하루 마무리', '공부 잘됨 보장', '디깅 시작점',
  '요즘 이 톤', '재우는 용도',
]

const playlists = []
for (let i = 0; i < 20; i++) {
  const curator = users[Math.floor(rnd() * users.length)]
  const wGenres = Object.keys(curator.genreWeights)
  const themeGenre = wGenres[Math.floor(rnd() * wGenres.length)]
  // 큐레이터 좋아요 곡 우선 + 테마 장르 곡 보충, 8~14곡
  const n = 8 + Math.floor(rnd() * 7)
  const ids = new Set()
  const curatorLiked = shuffle(curator.likes.map((l) => l.songId))
  for (const id of curatorLiked) {
    if (ids.size >= n) break
    ids.add(id)
  }
  const themePool = shuffle(songsByGenre[themeGenre] || songs)
  for (const s of themePool) {
    if (ids.size >= n) break
    ids.add(s.id)
  }
  playlists.push({
    id: `p${String(i + 1).padStart(2, '0')}`,
    title: PL_TITLES[i],
    curatorId: curator.id,
    blurb: BLURBS[i],
    songIds: shuffle([...ids]),
    likeCount: 30 + Math.floor(rnd() * 1200),
    saveCount: 10 + Math.floor(rnd() * 500),
  })
}

const seed = { genres, songs, users, playlists }
mkdirSync(new URL('../src/data/', import.meta.url), { recursive: true })
writeFileSync(
  new URL('../src/data/seed.json', import.meta.url),
  JSON.stringify(seed, null, 2),
)
console.log(
  `seed.json: ${songs.length} songs, ${users.length} users, ${playlists.length} playlists`,
)
