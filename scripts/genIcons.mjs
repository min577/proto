// PWA용 PNG 아이콘 생성기 (의존성 없이 zlib만 사용)
// 새벽 감성: 차콜 배경 + 세이지 초승달 + 뮤트 로즈 점
import { deflateSync } from 'node:zlib'
import { writeFileSync, mkdirSync } from 'node:fs'

const CRC_TABLE = (() => {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c >>> 0
  }
  return t
})()
function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const typeBuf = Buffer.from(type, 'ascii')
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0)
  return Buffer.concat([len, typeBuf, data, crc])
}

const BG = [15, 17, 21]
const SAGE = [124, 154, 146]
const ROSE = [232, 180, 184]

function colorAt(X, Y) {
  // 512 좌표계 기준 디자인
  const R = 112 // 라운드 코너 반경
  // 라운드 사각 바깥은 투명
  const corners = [
    [R, R], [512 - R, R], [R, 512 - R], [512 - R, 512 - R],
  ]
  const inCorner = (cx, cy, px, py) => px < Math.min(cx, 512 - cx) || py < Math.min(cy, 512 - cy)
  let transparent = false
  for (const [cx, cy] of corners) {
    const nearX = (cx === R && X < R) || (cx === 512 - R && X > 512 - R)
    const nearY = (cy === R && Y < R) || (cy === 512 - R && Y > 512 - R)
    if (nearX && nearY) {
      const dx = X - cx, dy = Y - cy
      if (dx * dx + dy * dy > R * R) transparent = true
    }
  }
  if (inCorner) { /* no-op, keeps lints calm */ }
  if (transparent) return [0, 0, 0, 0]

  // 로즈 점
  const dxr = X - 300, dyr = Y - 304
  if (dxr * dxr + dyr * dyr <= 16 * 16) return [...ROSE, 255]

  // 초승달: 큰 원 - 잘라내는 원
  const dxb = X - 250, dyb = Y - 256
  const inBig = dxb * dxb + dyb * dyb <= 124 * 124
  const dxc = X - 318, dyc = Y - 244
  const inCut = dxc * dxc + dyc * dyc <= 108 * 108
  if (inBig && !inCut) return [...SAGE, 255]

  return [...BG, 255]
}

function makePNG(size) {
  const s = size / 512
  const raw = Buffer.alloc((size * 4 + 1) * size)
  let p = 0
  for (let y = 0; y < size; y++) {
    raw[p++] = 0 // filter: none
    for (let x = 0; x < size; x++) {
      const [r, g, b, a] = colorAt((x + 0.5) / s, (y + 0.5) / s)
      raw[p++] = r; raw[p++] = g; raw[p++] = b; raw[p++] = a
    }
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8   // bit depth
  ihdr[9] = 6   // color type RGBA
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

mkdirSync(new URL('../public/', import.meta.url), { recursive: true })
for (const size of [192, 512]) {
  const out = new URL(`../public/icon-${size}.png`, import.meta.url)
  writeFileSync(out, makePNG(size))
  console.log(`wrote icon-${size}.png`)
}
