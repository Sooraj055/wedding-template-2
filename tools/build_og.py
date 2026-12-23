"""Makes assets/images/og-preview.jpg (1200x630), the picture WhatsApp shows with the link.
Reads the names and date from config.js. Run from the project folder: python tools/build_og.py"""
import pathlib
from playwright.sync_api import sync_playwright
root = pathlib.Path('.').resolve().as_uri() + '/'
html = f'''<base href="{root}"><script src="config.js"></script><link rel="stylesheet" href="css/variables.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Great+Vibes&display=block">
<style>*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;overflow:hidden;position:relative;background:radial-gradient(circle at 50% 35%,#fbeee9,#f4dcd7);text-align:center;color:var(--title)}}
img{{position:absolute}}.g{{top:-8px;height:330px}}
.t{{position:absolute;inset:62px 0 auto}}.c{{font:600 25px var(--f-serif);letter-spacing:.3em;text-transform:uppercase;color:var(--ink)}}
.n{{font:400 118px/1.25 var(--f-script);white-space:nowrap}}.d{{font:600 34px var(--f-serif);color:var(--ink);letter-spacing:.04em}}</style>
<img class="g" style="left:44px" src="assets/images/decor/garland.webp"><img class="g" style="left:96px;height:230px" src="assets/images/decor/garland.webp">
<img class="g" style="right:44px" src="assets/images/decor/garland.webp"><img class="g" style="right:96px;height:230px" src="assets/images/decor/garland.webp">
<img src="assets/images/decor/temple-sketch.webp" style="width:760px;left:220px;bottom:14px">
<img src="assets/images/decor/lamp.webp" style="height:290px;left:176px;bottom:22px"><img src="assets/images/decor/lamp.webp" style="height:290px;right:176px;bottom:22px;transform:scaleX(-1)">
<div class="t"><p class="c">The wedding of</p><p class="n"></p><p class="d"></p></div>
<script>const C=WEDDING_CONFIG,n=document.querySelector('.n');n.textContent=C.couple.coupleNames;document.querySelector('.d').textContent=C.wedding.dateLabel+'  ·  '+C.lamps.place;
document.fonts.ready.then(()=>{{let s=118;const r=document.createRange();r.selectNodeContents(n);while(r.getBoundingClientRect().width>820&&s>50)n.style.fontSize=(s-=2)+'px'}})</script>'''
tmp = pathlib.Path('_og.html'); tmp.write_text('<!doctype html><meta charset="utf-8">' + html, encoding='utf8')
try:
    with sync_playwright() as p:
        b = p.chromium.launch(); g = b.new_page(viewport={'width': 1200, 'height': 630})
        g.goto(root + '_og.html'); g.wait_for_timeout(1500)
        g.screenshot(path='assets/images/og-preview.jpg', type='jpeg', quality=86); b.close()
finally:
    tmp.unlink()
