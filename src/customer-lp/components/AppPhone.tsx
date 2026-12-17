import Image from 'next/image'
import SHOTS from './bookShots.json'
import BrandMark from '@/customer-lp/components/site/BrandMark'

// 客人广告页 /book 第二版（12-17 老板「任何我们手机截图 真实的我都没看到」）：手机框里放 App 真截图。
// 截图放 public/images/book/<语言>/<名字>.webp（主窗口在模拟器拍的英文 App，只出现墙上的真技师）。
// 文件还没放进来就画一个空手机框（data-shot-missing，检查脚本见了就报，不能带着空框上正式站）。
const SHOT_W = 600

// 官网版（12-18 窗口 5 从 .ph 搬来）：.ph 是打包时读 public 里的图和同名 .json 量高度；官网服务器上按时重算这页时读不到 public，
// 所以搬图时把用到的截图和宽高写成 bookShots.json 一起打进包里，有就显示、没有就画空框（跟 .ph 一样）
export function bookShot(lang: string, name: string): { src: string; height: number } | null {
  const meta = (SHOTS as Record<string, number[]>)[`${lang}/${name}`]
  if (!meta) return null
  return { src: `/images/lpc1218/book/${lang}/${name}.webp`, height: Math.round((meta[1] / meta[0]) * SHOT_W) }
}

export default function AppPhone({ lang = 'en', name, alt, className, priority = false }: { lang?: string; name: string; alt: string; className?: string; priority?: boolean }) {
  const shot = bookShot(lang, name)
  return (
    <div className={`phone bk-phone${className ? ` ${className}` : ''}`}>
      {shot ? (
        <Image src={shot.src} alt={alt} width={SHOT_W} height={shot.height} sizes="(min-width: 1100px) 260px, 62vw" unoptimized priority={priority} />
      ) : (
        <div className="bk-shot-ph" data-shot-missing={name} role="img" aria-label={alt}>
          <BrandMark size={34} />
        </div>
      )}
    </div>
  )
}
