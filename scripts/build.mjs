// 官网打包（npm run build）。跟直接跑 next build --turbopack 一样，只多一件事：碰上谷歌字体那个老毛病就自动重打。
//
// 老毛病：打包时要去谷歌取字体清单，大约 14 次里有 1 次，谷歌给的是带问号的地址（…/l/font?kit=…&skey=…），
// Turbopack 不认，报「next/font/google queries have exactly one entry」，整次打包失败；再打一次就好（12-25 查到的）。
// 只有这一种失败才重打，最多打 5 次；别的错误照旧当场停下，不会被盖住。
import { spawn } from 'node:child_process'

const MAX = 5
const FONT_GLITCH = 'next/font/google queries have exactly one entry'

const once = () => new Promise((resolve) => {
  const p = spawn('next', ['build', '--turbopack'], { stdio: ['inherit', 'pipe', 'pipe'], shell: process.platform === 'win32' })
  let log = ''
  const pass = (from, to) => from.on('data', (d) => { to.write(d); log += d })
  pass(p.stdout, process.stdout)
  pass(p.stderr, process.stderr)
  p.on('error', (e) => { console.error(e); resolve({ code: 1, glitch: false }) })
  p.on('close', (code) => resolve({ code: code ?? 1, glitch: log.includes(FONT_GLITCH) }))
})

for (let n = 1; ; n++) {
  const { code, glitch } = await once()
  if (code === 0) break
  if (!glitch || n === MAX) process.exit(code)
  console.log(`\n谷歌字体这次给的写法打包工具不认，自动重打（第 ${n + 1} 次，最多 ${MAX} 次）\n`)
}
