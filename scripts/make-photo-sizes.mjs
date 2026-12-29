// 给格子小的照片备几档小图，手机按格子大小自己挑（看起来一样清楚，不用再下 1536 宽的原图）。原图不动，点开大图照旧用原图。
// 换照片、加照片后跑一次 node scripts/make-photo-sizes.mjs（要装 cwebp、dwebp），生成的小图和 src/lib/photoSizes.json 一起提交。
// 打包时跑 --check：照片换了却没重新备小图就停下来，不会把旧照片放上去。
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const DIR = '/global/photos'
const OUT = `${DIR}/sizes`
const LIST = 'src/lib/photoSizes.json'
const beauty = readdirSync(`public${DIR}/beauty`).filter((f) => f.endsWith('.webp')).sort().map((f) => `${DIR}/beauty/${f}`)
const massage = ['deep', 'stone', 'aroma', 'shiatsu', 'swedish', 'thai'].map((k) => `${DIR}/svc-${k}.webp`)
const cats = [`${DIR}/cat-beauty-1223.webp`, `${DIR}/cat-styling-1223.webp`]
const team = `${DIR}/join-team-1229.webp` // 首页招技师：手机 358 宽、电脑 712 宽
const PHOTOS = [...massage, ...cats, ...beauty, team]
// 每档宽度要跟格子一格对一格（格子宽 × 手机的两倍、三倍清晰），差一点浏览器就要再缩一次，会发软。r = 照片的宽比高
const widthsOf = (src, r) => {
  if (src === team) return [716, 1074, 1424]
  const small = [112 * r, 168 * r] // 价目表 56 高的小圆图
  if (beauty.includes(src)) return small
  const tab = [264 * r, 396 * r] // 三个入口，手机上 132 高
  return massage.includes(src) ? [...small, ...tab, 768, 872, 1152] : [...small, ...tab, 768] // 384 宽的项目卡；872 给电脑上的图集
}

const mark = (src) => createHash('sha256').update(readFileSync(`public${src}`)).digest('hex').slice(0, 8)
const base = (src) => `${OUT}/${src.split('/').pop().replace('.webp', '')}-${mark(src)}`

function readPpm(file) {
  const b = readFileSync(file)
  const head = b.subarray(0, 40).toString('latin1').match(/^P6\s+(\d+)\s+(\d+)\s+255\s/)
  return { w: +head[1], h: +head[2], d: Float32Array.from(b.subarray(head[0].length)) }
}
const sinc = (x) => (x === 0 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x))
// 一个方向上缩（Lanczos）；cwebp 自带的缩法偏软
function shrink(m, n, vert) {
  const r = (vert ? m.h : m.w) / n
  const W = vert ? m.w : n
  const H = vert ? n : m.h
  const d = new Float32Array(W * H * 3)
  for (let i = 0; i < n; i++) {
    const c = (i + 0.5) * r - 0.5
    const parts = []
    let sum = 0
    for (let j = Math.ceil(c - 3 * r); j <= Math.floor(c + 3 * r); j++) {
      const k = (j - c) / r
      const w = sinc(k) * sinc(k / 3)
      parts.push([Math.min((vert ? m.h : m.w) - 1, Math.max(0, j)), w])
      sum += w
    }
    for (let o = 0; o < (vert ? W : H); o++) for (let q = 0; q < 3; q++) {
      let s = 0
      for (const [j, w] of parts) s += w * m.d[(vert ? j * W + o : o * m.w + j) * 3 + q]
      d[(vert ? i * W + o : o * W + i) * 3 + q] = s / sum
    }
  }
  return { w: W, h: H, d }
}
// 缩得很小的图再提一点清晰度，跟浏览器直接缩原图看起来一样脆
function crisp(m, a) {
  const d = new Float32Array(m.d.length)
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) for (let q = 0; q < 3; q++) {
    let s = 0
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
      const at = (Math.min(m.h - 1, Math.max(0, y + j)) * m.w + Math.min(m.w - 1, Math.max(0, x + i))) * 3 + q
      s += (j ? 1 : 2) * (i ? 1 : 2) * m.d[at]
    }
    const o = m.d[(y * m.w + x) * 3 + q]
    d[(y * m.w + x) * 3 + q] = o + a * (o - s / 16)
  }
  return { ...m, d }
}

if (process.argv.includes('--check')) {
  const list = JSON.parse(readFileSync(LIST, 'utf8'))
  const bad = PHOTOS.filter((src) => list[src]?.base !== base(src) || list[src].widths.some((w) => !existsSync(`public${base(src)}-${w}.webp`)))
  if (bad.length) { console.error(`这些照片换过，还没重新备小图，先跑 node scripts/make-photo-sizes.mjs：\n${bad.join('\n')}`); process.exit(1) }
} else {
  const tmp = join(mkdtempSync(join(tmpdir(), 'egs-photo-')), 'a.ppm')
  rmSync(`public${OUT}`, { recursive: true, force: true })
  mkdirSync(`public${OUT}`, { recursive: true })
  const list = {}
  for (const src of PHOTOS) {
    execFileSync('dwebp', ['-quiet', '-ppm', `public${src}`, '-o', tmp])
    const m = readPpm(tmp)
    const widths = [...new Set(widthsOf(src, m.w / m.h).map(Math.round))].filter((w) => w < m.w)
    for (const w of widths) {
      const small = crisp(shrink(shrink(m, w, false), Math.round((m.h * w) / m.w), true), w <= 300 ? 0.6 : w < 700 ? 0.3 : 0.1)
      writeFileSync(tmp, Buffer.concat([Buffer.from(`P6\n${small.w} ${small.h}\n255\n`), Buffer.from(Uint8ClampedArray.from(small.d))]))
      execFileSync('cwebp', ['-quiet', '-m', '6', '-sharp_yuv', '-q', w <= 300 ? '90' : '87', tmp, '-o', `public${base(src)}-${w}.webp`])
    }
    list[src] = { base: base(src), widths, w: m.w, h: m.h }
  }
  rmSync(join(tmp, '..'), { recursive: true })
  writeFileSync(LIST, `${JSON.stringify(list, null, 1)}\n`)
  console.log(`备好 ${PHOTOS.length} 张照片的小图`)
}
