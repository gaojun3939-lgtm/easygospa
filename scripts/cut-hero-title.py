#!/usr/bin/env python3
"""把首页首屏大标题那几个字从自己的字体里单独切出来，存成 src/fonts/hero-title.json（12-26 老板「首页接着做」，首页要更快出来）。

为什么：中文大标题九个字散在 6 个字体文件里，手机要下 234 KB；切出来只要几 KB，直接写进网页，一出来就是正式的字。
什么时候跑：改了 src/messages/<语言>/home.json 里的 hero.title1 / title2 以后。忘了跑也不会坏：打包时发现字对不上，
那种语言自动退回去下整块的字体文件（scripts/build-home-css.mjs 会提醒）。
怎么跑：python3 -m venv ftenv && ./ftenv/bin/pip install fonttools brotli && ./ftenv/bin/python scripts/cut-hero-title.py
"""
import base64, io, json, os, re
from fontTools import subset

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
read = lambda p: open(os.path.join(ROOT, p), encoding='utf8').read()
LISTS = {'zh-Hans': 'sc', 'zh-Hant': 'tc', 'ja': 'jp', 'ko': 'kr', 'th': 'th'}
names = os.listdir(os.path.join(ROOT, 'public/fonts'))


def faces(css):
    """[(字体名, 文件, [(从, 到)])]，照原来的先后"""
    out = []
    for f in re.findall(r'@font-face\{[^}]*\}', css):
        u, r = re.search(r'url\((/fonts/[^)]+)\)', f), re.search(r'unicode-range:([^;}]+)', f)
        if not u or not r: continue
        rs = []
        for x in r[1].split(','):
            a, _, b = x.strip()[2:].partition('-')
            rs.append((int(a.replace('?', '0'), 16), int((b or a).replace('?', 'F'), 16)))
        out.append((re.search(r'font-family:([^;}]+)', f)[1].strip(' "'), u[1], rs))
    return out


def cut(path, chars):
    o = subset.Options()
    o.flavor = 'woff2'; o.layout_features = ['*']; o.notdef_outline = True; o.name_IDs = []
    font = subset.load_font(os.path.join(ROOT, 'public' + path), o)
    s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in chars]); s.subset(font)
    buf = io.BytesIO(); subset.save_font(font, buf, o); return base64.b64encode(buf.getvalue()).decode()


latin = faces(read('src/fonts/hero-latin.css'))
result = {}
for locale, short in LISTS.items():
    hero = json.loads(read(f'src/messages/{locale}/home.json'))['hero']
    chars = sorted(set(hero['title1'] + hero['title2'] + ' '))  # 空格要有：浏览器按「有空格的第一个字体」定行的高低
    todo, got = list(chars), []
    for family, path, rs in latin + faces(read('public/fonts/' + next(n for n in names if n.startswith(f'hero-{short}-')))):
        mine = [c for c in todo if any(a <= ord(c) <= b for a, b in rs)]
        if not mine: continue
        todo = [c for c in todo if c not in mine]
        got.append({'family': family, 'range': ','.join('U+%X' % ord(c) for c in mine), 'woff2': cut(path, mine)})
    assert not todo, (locale, todo)
    result[locale] = {'chars': ''.join(chars), 'faces': got}
    print(locale, ''.join(chars).strip(), len(got), '块', round(sum(len(g['woff2']) for g in got) / 1024, 1), 'KB')
open(os.path.join(ROOT, 'src/fonts/hero-title.json'), 'w', encoding='utf8').write(json.dumps(result, ensure_ascii=False, indent=1) + '\n')
