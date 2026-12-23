"""Monta as capas da coleção Rota 21 a partir das artes sem texto em design/capas/arte.

Uso (na raiz do projeto):  python design/capas/compor_capas.py

Gera:
  src/assets/covers/*.webp      capas com moldura, selo, título, faixa e rodapé
  src/assets/img/paisagem.webp  paisagem usada na página
  public/og-rota-21.jpg         imagem de compartilhamento (1200×630)

Fontes: Fraunces (títulos) e Inter (selos), as mesmas da página, lidas de node_modules.
Para mudar um título, edite COVERS abaixo e rode de novo.
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[2]
ART = ROOT / 'design/capas/arte'
OUT_COVERS = ROOT / 'src/assets/covers'
FRAUNCES = ROOT / 'node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2'
INTER = ROOT / 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'

W, H = 960, 1440
CREAM = (244, 237, 220)
GOLD = (216, 182, 108)
TERRA = (192, 96, 58)
DEEP = (6, 22, 19)
BAND = (13, 44, 38)

COVERS = [
    dict(art='1-rota21-principal', out='rota21-principal', pill='GUIA BÍBLICO ILUSTRADO',
         title=['ROTA 21'], cap=104, sub=['Seu primeiro mapa', 'da Bíblia'], sub_size=54,
         band='21 sessões guiadas · 10–15 minutos', top=0.78),
    dict(art='2-caderno-oracao', out='caderno-oracao', pill='EXTRA · ROTA 21',
         title=['CADERNO', 'DE', 'ORAÇÃO'], sub=['e gratidão'], band='90 registros para cada dia', top=0.8, reach=0.5),
    dict(art='3-salmos-dias-dificeis', out='salmos-dias-dificeis', pill='EXTRA · ROTA 21',
         title=['SALMOS PARA', 'DIAS', 'DIFÍCEIS'], sub=['21 leituras de esperança'], band='Luz no meio da tempestade', top=0.82, reach=0.5),
    dict(art='4-rota-evangelhos', out='rota-evangelhos', pill='EXTRA · ROTA 21',
         title=['ROTA DOS', 'EVANGELHOS'], sub=['12 semanas de leitura'], band='Caminhe pela história passo a passo', top=0.92, reach=0.55),
    dict(art='5-perguntas-familia', out='perguntas-familia', pill='EXTRA · ROTA 21',
         title=['PERGUNTAS', 'PARA LER', 'EM FAMÍLIA'], sub=['Conversas que unem'], band='Para grupo, casal e família', top=0.6),
    dict(art='6-historias-criancas', out='historias-criancas', pill='EXTRA · ROTA 21',
         title=['HISTÓRIAS', 'PARA', 'CONVERSAR'], sub=['com crianças'], band='12 encontros para descobrir juntos', top=0.7),
    # Sem arte própria: usa o fundo verde com curvas douradas da imagem de compartilhamento.
    dict(art='8-fundo-compartilhamento', out='memorize-versiculos', pill='EXTRA · ROTA 21',
         title=['MEMORIZE', 'VERSÍCULOS'], sub=['para guardar', 'no coração'], band='Guia opcional em PDF', top=0.3),
]


# ---------------------------------------------------------------- utilitários
def fraunces(size, wght=720, opsz=144, soft=0):
    f = ImageFont.truetype(str(FRAUNCES), round(size))
    f.set_variation_by_axes([opsz, wght, soft, 0])
    return f


def inter(size, wght=700):
    f = ImageFont.truetype(str(INTER), round(size))
    f.set_variation_by_axes([wght])
    return f


def cap_height(f):
    return -f.getbbox('H', anchor='ls')[1]


def width(f, text, track=0.0):
    if not track:
        return f.getlength(text)
    return sum(f.getlength(c) for c in text) + track * (len(text) - 1)


def draw_line(mask, f, text, cx, baseline, track=0.0):
    """Escreve `text` centrado em cx sobre a máscara L (255 = texto)."""
    d = ImageDraw.Draw(mask)
    x = cx - width(f, text, track) / 2
    if not track:
        d.text((x, baseline), text, font=f, fill=255, anchor='ls')
        return
    for c in text:
        d.text((x, baseline), c, font=f, fill=255, anchor='ls')
        x += f.getlength(c) + track


def blur_np(a, sigma):
    img = Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8))
    return np.asarray(img.filter(ImageFilter.GaussianBlur(sigma))).astype(np.float32) / 255


def paint(base, mask, color, alpha=1.0):
    """Pinta `color` em `base` (RGBA) usando a máscara L."""
    layer = Image.new('RGBA', base.size, color + (255,))
    m = mask if alpha == 1.0 else mask.point(lambda v: int(v * alpha))
    layer.putalpha(m)
    base.alpha_composite(layer)


def shadow(base, mask, radius=6, strength=0.65, dy=2):
    sh = mask.filter(ImageFilter.GaussianBlur(radius))
    sh = Image.fromarray(np.roll(np.asarray(sh), dy, axis=0))
    paint(base, sh, DEEP, strength)


def cover_fit(img, w, h):
    s = max(w / img.width, h / img.height)
    img = img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS)
    x, y = (img.width - w) // 2, (img.height - h) // 2
    return img.crop((x, y, x + w, y + h))


# ---------------------------------------------------------------- capa
def compose(spec):
    art = cover_fit(Image.open(ART / f"{spec['art']}.webp").convert('RGB'), W, H)
    a = np.asarray(art).astype(np.float32) / 255

    # Véus: escurece o alto (título) e o pé (faixa) para o texto ler bem em qualquer arte
    y = np.linspace(0, 1, H)[:, None]
    top = spec.get('top', 0.75) * np.clip(1 - y / spec.get('reach', 0.46), 0, 1) ** 1.6
    bottom = 0.82 * np.clip((y - 0.74) / 0.26, 0, 1) ** 1.4
    veil = np.clip(top + bottom, 0, 0.92)[..., None]
    deep = np.array(DEEP, np.float32) / 255
    a = a * (1 - veil) + deep * veil
    base = Image.fromarray((a * 255).astype(np.uint8)).convert('RGBA')
    d = ImageDraw.Draw(base)

    # Moldura dupla dourada
    d.rectangle((22, 22, W - 23, H - 23), outline=GOLD + (230,), width=3)
    d.rectangle((33, 33, W - 34, H - 34), outline=GOLD + (150,), width=1)

    # Selo do topo
    fp = inter(22, 700)
    tw = width(fp, spec['pill'], 2.2)
    pw, ph, pcy = tw + 56, 50, 92
    d.rounded_rectangle((W / 2 - pw / 2, pcy - ph / 2, W / 2 + pw / 2, pcy + ph / 2), radius=ph / 2,
                        fill=BAND + (235,), outline=GOLD + (235,), width=2)
    m = Image.new('L', base.size, 0)
    draw_line(m, fp, spec['pill'], W / 2, pcy + cap_height(fp) / 2, 2.2)
    paint(base, m, CREAM)

    # Título (mesmo tamanho em todas as linhas; reduz se alguma passar da largura útil)
    cap = spec.get('cap', 76)
    size = cap / 0.72
    for _ in range(40):
        ft = fraunces(size)
        ch = cap_height(ft)
        size *= cap / ch
        ft = fraunces(size)
        track = ft.size * 0.02
        widest = max(width(ft, t, track) for t in spec['title'])
        if widest <= W - 2 * 84:
            break
        cap *= (W - 2 * 84) / widest
    ch = cap_height(ft)
    gap = round(ch * 0.32)
    mt = Image.new('L', base.size, 0)
    yy = 150 if len(spec['title']) > 1 else 152
    for t in spec['title']:
        draw_line(mt, ft, t, W / 2, yy + ch, track)
        yy += ch + gap
    title_bottom = yy - gap

    # Divisor dourado com ponto terracota
    dy = title_bottom + 36
    d.line((W / 2 - 112, dy, W / 2 + 112, dy), fill=GOLD + (235,), width=3)
    d.ellipse((W / 2 - 10, dy - 10, W / 2 + 10, dy + 10), fill=TERRA + (255,), outline=GOLD + (255,), width=2)

    # Subtítulo
    fs = fraunces(spec.get('sub_size', 46), wght=640, opsz=36)
    sch = cap_height(fs)
    yy = dy + 30 + sch
    for t in spec['sub']:
        draw_line(mt, fs, t, W / 2, yy)
        yy += round(sch * 1.75)

    shadow(base, mt, 7, 0.7)
    paint(base, mt, CREAM)

    # Faixa inferior
    bx0, by0, bx1, by1 = 118, 1262, W - 118, 1346
    d = ImageDraw.Draw(base)
    d.rounded_rectangle((bx0, by0, bx1, by1), radius=18, fill=BAND + (238,), outline=GOLD + (220,), width=2)
    fb = inter(29, 650)
    while width(fb, spec['band']) > (bx1 - bx0) - 56:
        fb = inter(fb.size - 1, 650)
    m = Image.new('L', base.size, 0)
    draw_line(m, fb, spec['band'], W / 2, (by0 + by1) / 2 + cap_height(fb) / 2)
    paint(base, m, CREAM)

    # Rodapé
    ff = inter(19, 700)
    m = Image.new('L', base.size, 0)
    draw_line(m, ff, 'PRODUTO DIGITAL · PDF', W / 2, 1392, 2.6)
    paint(base, m, (226, 216, 194))

    out = base.convert('RGB')
    out.save(OUT_COVERS / f"{spec['out']}.webp", 'WEBP', quality=90, method=6)
    return out


# ---------------------------------------------------------------- compartilhamento
def og(covers):
    OW, OH = 1200, 630
    bg = cover_fit(Image.open(ART / '8-fundo-compartilhamento.webp').convert('RGB'), OW, OH).convert('RGBA')

    # Leque de capas: principal no centro, extras dos lados
    order = [('caderno-oracao', -2), ('salmos-dias-dificeis', -1), ('rota-evangelhos', 1), ('historias-criancas', 2)]
    slots = {-2: (180, 318, -9, 270), -1: (372, 292, -5, 300), 1: (828, 292, 5, 300), 2: (1020, 318, 9, 270)}
    for name, k in order:
        cx, top, rot, h = slots[k]
        c = covers[name].resize((round(h * W / H), h), Image.LANCZOS).convert('RGBA')
        c = c.rotate(-rot, resample=Image.BICUBIC, expand=True)
        sh = Image.new('RGBA', c.size, (0, 0, 0, 0))
        sh.putalpha(c.split()[3].filter(ImageFilter.GaussianBlur(14)).point(lambda v: int(v * 0.6)))
        bg.alpha_composite(sh, (round(cx - c.width / 2) + 6, top + 14))
        bg.alpha_composite(c, (round(cx - c.width / 2), top))
    h = 368
    c = covers['rota21-principal'].resize((round(h * W / H), h), Image.LANCZOS).convert('RGBA')
    sh = Image.new('RGBA', (c.width + 80, c.height + 80), (0, 0, 0, 0))
    sm = Image.new('L', sh.size, 0)
    ImageDraw.Draw(sm).rectangle((40, 40, 40 + c.width, 40 + c.height), fill=200)
    sh.putalpha(sm.filter(ImageFilter.GaussianBlur(22)))
    bg.alpha_composite(sh, (OW // 2 - c.width // 2 - 40, 238 - 40 + 18))
    bg.alpha_composite(c, (OW // 2 - c.width // 2, 238))

    # Textos do topo
    m = Image.new('L', bg.size, 0)
    fk = inter(24, 700)
    draw_line(m, fk, 'ROTA 21 · GUIA DIGITAL EM PDF', OW / 2, 70, 3)
    paint(bg, m, GOLD)
    m = Image.new('L', bg.size, 0)
    ft = fraunces(70, wght=700, opsz=96)
    draw_line(m, ft, 'Seu primeiro mapa da Bíblia', OW / 2, 160)
    shadow(bg, m, 8, 0.7)
    paint(bg, m, CREAM)

    bg.convert('RGB').save(ROOT / 'public/og-rota-21.jpg', 'JPEG', quality=88, optimize=True, progressive=True)


if __name__ == '__main__':
    made = {}
    for spec in COVERS:
        made[spec['out']] = compose(spec)
        print('capa', spec['out'])
    land = Image.open(ART / '7-paisagem.webp').convert('RGB')
    land.save(ROOT / 'src/assets/img/paisagem.webp', 'WEBP', quality=84, method=6)
    print('paisagem', land.size)
    og(made)
    print('og-rota-21.jpg')
