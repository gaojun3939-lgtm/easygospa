// 给必应核对「这个网站是我们的」的钥匙文件（IndexNow，改了页自动告诉必应用的）。
// 网址是 /<钥匙>.txt，由 next.config.ts 转到这里。官网的代码仓库是公开的，所以钥匙不放进代码和 public/，
// 只存在网站后台的设置 INDEXNOW_KEY 里：问对了才给看，问错了或没设置都是 404。
export const dynamic = 'force-dynamic'

export async function GET(_request, { params }) {
  const { key } = await params
  const real = (process.env.INDEXNOW_KEY || '').trim()
  if (!/^[0-9a-f]{32}$/.test(real) || key !== real) {
    return new Response('Not found\n', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } })
  }
  return new Response(real, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } })
}
