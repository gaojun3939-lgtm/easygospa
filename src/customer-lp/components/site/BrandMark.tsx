// EasyGoSpa 的标：老板 2026-09-11 定稿的五瓣线描莲花（跟 App、easygospa.com 同一个文件 public/images/lotus-mark.png）。
// 图是透明底黑色，这里当遮罩用，颜色随 tone 换（brand = 橄榄绿，light = 白）。size 是宽，高按原图 512×242 算。
export default function BrandMark({ size = 32, tone = 'brand', className = '' }: { size?: number; tone?: 'brand' | 'light'; className?: string }) {
  const mask = 'url(/images/lpc1218/lotus-mark.png) center / contain no-repeat'
  return (
    <span
      aria-hidden="true"
      className={`inline-block flex-none ${className}`}
      style={{ width: size, height: Math.round((size * 242) / 512), backgroundColor: tone === 'light' ? '#ffffff' : '#64734F', WebkitMask: mask, mask }}
    />
  )
}
