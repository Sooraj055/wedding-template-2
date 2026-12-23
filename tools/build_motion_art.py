"""Builds the art used by the scroll effects. Usage: python tools/build_motion_art.py <night.jpg> <couple.jpg>
night.jpg and couple.jpg are the Stitch originals; the lamp comes from assets/images/decor/lamp.webp."""
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageOps, ImageEnhance
D = 'assets/images/decor/'; P = 'assets/images/photos/'
night, couple = sys.argv[1:3]

# --- night temple: replace the Tamil-style tower with the tree line beside it
n = Image.open(night).convert('RGB')
x0, x1, y0, y1 = 228, 320, 868, 1003
patch = ImageOps.mirror(n.crop((x0 - (x1 - x0) + 8, y0, x0 + 8, 940)))
fill = Image.new('RGB', (x1 - x0, y1 - y0))
low = patch.crop((0, 45, patch.width, 72)).filter(ImageFilter.GaussianBlur(1))
for y in range(60, fill.height, low.height): fill.paste(low if (y // low.height) % 2 else ImageOps.flip(low), (0, y))
fill.paste(patch, (0, 0))
m = Image.new('L', n.size, 0)
ImageDraw.Draw(m).polygon([(249, 874), (302, 874), (318, 950), (300, 966), (291, 984), (291, 1002), (266, 1002), (266, 986), (234, 962)], fill=255)
full = n.copy(); full.paste(fill, (x0, y0))
n = Image.composite(full, n, m.filter(ImageFilter.GaussianBlur(2)))
n.save(D + 'night-temple.webp', quality=80, method=6)

# --- couple portraits, 4:5
c = Image.open(couple).convert('RGB')
c.crop((250, 172, 590, 597)).save(P + 'bride.webp', quality=86, method=6)
c.crop((592, 95, 940, 530)).save(P + 'groom.webp', quality=86, method=6)

# --- lamp without its flames, and one flame as its own sprite
l = Image.open(D + 'lamp.webp').convert('RGBA')
flame = Image.open(D + 'hanging-lamp.webp').convert('RGBA').crop((40, 125, 53, 143)).resize((52, 72), Image.LANCZOS)
fp = flame.load()
for y in range(72):                           # warm the pale flame and round off its base
    k = y / 71; tail = min(1, (66 - y) / 9) if y < 66 else 0
    for x in range(52):
        r, g, b, a = fp[x, y]
        fp[x, y] = (255, round(g * (1 - .16 * k)), round(b * (.72 - .3 * k)), round(a * max(0, tail)))
flame.save(D + 'flame.webp', quality=90, method=6)
px = l.load()
for (a, b, t, z) in [(0, 9, 136, 153), (33, 45, 132, 147), (106, 118, 130, 146), (146, 155, 135, 152)]:
    for x in range(a, b):
        for y in range(t, z):
            r, g, bl, al = px[x, y]
            if r > 120: px[x, y] = (r, g, bl, 0)
for y in range(140, 160):                      # front flame sits on the brass: blend across it
    A, B = px[74, y], px[88, y]
    for x in range(75, 88):
        k = (x - 74) / 14; px[x, y] = tuple(round(A[i] + (B[i] - A[i]) * k) for i in range(4))
l.save(D + 'lamp-unlit.webp', quality=88, method=6)
