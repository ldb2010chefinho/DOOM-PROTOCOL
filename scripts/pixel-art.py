#!/usr/bin/env python3
"""Gera a arte em pixel do site (arte original, desenhada por código).

Uso:  python3 scripts/pixel-art.py      (precisa de Pillow)
Saída em src/assets/pixel/: cena-doom.png, bandeira.png (tiras de quadros),
selo-doom.png e brasao.png (32x32).
"""
import math, random
from pathlib import Path
from PIL import Image, ImageDraw

SAIDA = Path(__file__).resolve().parent.parent / 'src' / 'assets' / 'pixel'
Q = 8  # quadros por animação

def rgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5)) + (255,)

LINHA = rgb('#050807')
# aço (escuro -> brilho)
A1, A2, A3, A4, A5, A6 = map(rgb, ('#222932', '#3b4550', '#5d6975', '#86929f', '#b4bfca', '#e8eef3'))
# verdes do capuz e da túnica
V1, V2, V3, V4, V5, V6 = map(rgb, ('#0a1b0e', '#14301c', '#1f4a2a', '#2f5d39', '#3e7a47', '#66a464'))
OU1, OU2, OU3 = map(rgb, ('#5e5809', '#b3a812', '#ece27a'))
VM1, VM2 = map(rgb, ('#66090a', '#a80f10'))
BANDEIRA_V = rgb('#27763e')
VAZIO = rgb('#030605')
OLHO1, OLHO2, OLHO3 = map(rgb, ('#e4ffe8', '#4dff63', '#1d7c35'))


def parte(tela, poligonos, cor, detalhes=(), contorno=LINHA):
    """Pinta uma peça: preenchimento, detalhes presos à peça e contorno de 1px."""
    mascara = Image.new('1', tela.size, 0)
    d = ImageDraw.Draw(mascara)
    for p in poligonos:
        d.polygon(p, fill=1, outline=1)
    camada = Image.new('RGBA', tela.size, cor)
    dc = ImageDraw.Draw(camada)
    for tipo, pontos, c in detalhes:
        if tipo == 'p':
            dc.polygon(pontos, fill=c, outline=c)
        elif tipo == 'l':
            dc.line(pontos, fill=c, width=1)
        elif tipo == 'd':  # pontos soltos (rebites, brilhos)
            dc.point(pontos, fill=c)
        elif tipo == 'e':
            dc.ellipse(pontos, fill=c)
    if contorno:
        m, px, tp = mascara.load(), tela.load(), tela.size
        for y in range(tp[1]):
            for x in range(tp[0]):
                if not m[x, y] and any(0 <= x + i < tp[0] and 0 <= y + j < tp[1] and m[x + i, y + j]
                                       for i, j in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                    px[x, y] = contorno
    tela.paste(camada, (0, 0), mascara)


def esp(pontos, cx):
    """Espelha uma lista de pontos em torno do eixo cx."""
    return [(2 * cx - x, y) for x, y in pontos]


# ---------------------------------------------------------------- máscara ----
MEIA = [4, 7, 9, 10, 11, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13,
        13, 13, 12, 12, 12, 12, 11, 11, 11, 10, 10, 9, 9, 8, 8, 7, 7, 7]


def mascara(tela, cx, y0, olho=0):
    """Máscara 27x37. olho: 0 aceso, 1 fraco, 2 fechado."""
    px = tela.load()

    def p(dx, r, cor, lado=None):
        for s in ((-1, 1) if lado is None else (lado,)):
            px[cx + s * dx, y0 + r] = cor

    pts = [(cx - w, y0 + r) for r, w in enumerate(MEIA)] + [(cx + w, y0 + r) for r, w in reversed(list(enumerate(MEIA)))]
    parte(tela, [pts], A4, contorno=LINHA)
    # volume: luz de cima e da esquerda
    for r, w in enumerate(MEIA):
        for dx in range(w + 1):
            if r < 7:
                p(dx, r, A5 if dx < w - 3 else A4, -1)
                p(dx, r, A4 if dx < w - 2 else A3, 1)
            elif r > 26:
                p(dx, r, A3)
            if dx >= w - 1:
                p(dx, r, A5 if r < 26 else A4, -1)
                p(dx, r, A2, 1)
    for r in range(1, 11):
        p(0, r, A6 if r < 6 else A5)
    p(5, 3, A6, -1); p(6, 3, A6, -1); p(4, 4, A6, -1)
    # faixa em V da testa, com rebites
    for dx in range(13):
        r = 14 - dx // 2
        p(dx, r - 1, A6 if dx % 2 == 0 else A3)
        p(dx, r, A2); p(dx, r + 1, A1)
    # janelas dos olhos em relevo
    for r in range(15, 23):
        for dx in range(2, 13):
            p(dx, r, A2)
    for dx in range(2, 13):
        p(dx, 15, A5 if dx > 3 else A4)
    for r in range(16, 22):
        for dx in range(3, 12):
            p(dx, r, VAZIO)
    p(3, 16, A2); p(11, 21, A2)
    if olho < 2:
        claro, meio = (OLHO1, OLHO2) if olho == 0 else (OLHO2, OLHO3)
        for dx in range(4, 10):
            r = 19 if dx < 7 else 18
            p(dx, r - 1, OLHO3); p(dx, r, claro); p(dx, r + 1, meio if dx < 9 else VAZIO)
    else:
        for dx in range(4, 10):
            p(dx, 19 if dx < 7 else 18, OLHO3)
    for dx in range(3, 13, 2):
        p(dx, 23, A6); p(dx, 24, A2)
    # nariz em lâmina
    for r in range(15, 29):
        w = 1 if r < 21 else 2 if r < 26 else 3
        for dx in range(1, w + 1):
            p(dx, r, A5, -1); p(dx, r, A2, 1)
        p(0, r, A6 if r < 26 else A5)
        p(w + 1, r, A3, -1); p(w + 1, r, A1, 1)
    for dx in range(0, 4):
        p(dx, 28, A2)
    p(1, 27, A1); p(2, 27, A1)
    # emendas da bochecha e rebites da borda
    for r in range(24, 34):
        p(10 - (r - 24) // 3, r, A2)
    for r in range(23, 33, 2):
        p(MEIA[r] - 1, r, A6)
    # boca em carranca com grade
    for dx in range(0, 9):
        t = 29 + max(0, dx - 3) // 2
        p(dx, t - 1, A6 if dx % 2 == 0 else A3)
        p(dx, t, A1)
        for r in (t + 1, t + 2):
            p(dx, r, A5 if dx % 2 == 1 else VAZIO)
        p(dx, t + 3, A1)
    # queixo trapezoidal claro
    for r in range(33, 37):
        for dx in range(0, MEIA[r] - 1):
            if r == 33 and dx > 3:
                continue
            p(dx, r, A5 if r < 36 else A3)
    for dx in range(0, 4):
        p(dx, 34, A6, -1)


# ------------------------------------------------------------- emblema -------
def emblema(tela, cx, cy, r):
    """Anéis (vermelho/verde/vermelho) e figura de máscara angular, desenho próprio."""
    d = ImageDraw.Draw(tela)
    bola = lambda raio, cor: d.ellipse([cx - raio, cy - raio, cx + raio, cy + raio], fill=cor)
    bola(r + 1, LINHA); bola(r, VM2); bola(r - 2, LINHA); bola(r - 3, BANDEIRA_V)
    bola(r - 4, VM2); bola(r - 6, VAZIO)
    k = (r - 6) / 10.0
    pt = lambda x, y: (round(cx + x * k), round(cy + y * k))
    d.polygon([pt(-3, -8), pt(3, -8), pt(7, -5), pt(6, 2), pt(3, 8), pt(-3, 8), pt(-6, 2), pt(-7, -5)], fill=BANDEIRA_V)
    d.polygon([pt(-6, -3), pt(-1, -1), pt(-2, 1), pt(-5, 0)], fill=VAZIO)
    d.polygon([pt(6, -3), pt(1, -1), pt(2, 1), pt(5, 0)], fill=VAZIO)
    d.polygon([pt(0, 0), pt(-1.4, 4), pt(1.4, 4)], fill=VAZIO)
    d.line([pt(-3, 6), pt(3, 6)], fill=VAZIO)


# ------------------------------------------------------------- bandeira ------
def bandeira_plana(w=96, h=56):
    im = Image.new('RGBA', (w, h), BANDEIRA_V)
    d = ImageDraw.Draw(im)
    cx, cy = 30, h // 2
    faixa = [LINHA, VM2, LINHA, BANDEIRA_V] + [VAZIO] * 10 + [BANDEIRA_V, LINHA, VM2, LINHA]
    ini = -len(faixa) // 2
    for i, c in enumerate(faixa):
        d.line([(cx + ini + i, 0), (cx + ini + i, h)], fill=c)
    for i, c in enumerate(faixa):
        d.line([(0, cy + ini + i), (w, cy + ini + i)], fill=c)
    d.rectangle([cx + ini + 4, cy + ini + 4, cx - ini - 5, cy - ini - 5], fill=VAZIO)
    for j in range(ini + 4, -ini - 4):  # miolo preto contínuo
        d.line([(0, cy + j), (w, cy + j)], fill=VAZIO)
        d.line([(cx + j, 0), (cx + j, h)], fill=VAZIO)
    emblema(im, cx, cy, 19)
    return im


def clarear(c, f):
    return tuple(max(0, min(255, int(v * f))) for v in c[:3]) + (255,)


def bandeira_quadro(q, base):
    """Bandeira tremulando num mastro: cada coluna sobe/desce e recebe luz ou sombra."""
    w, h = base.size
    tela = Image.new('RGBA', (w + 10, h + 16), (0, 0, 0, 0))
    px, bp = tela.load(), base.load()
    for x in range(w):
        fase = x / 13.0 - q * 2 * math.pi / Q
        amp = 4.0 * min(1.0, x / 30.0)
        dy = round(math.sin(fase) * amp)
        luz = 1.0 + math.cos(fase) * 0.22 * min(1.0, x / 20.0)
        for y in range(h):
            px[x + 7, y + 7 + dy] = clarear(bp[x, y], luz)
        px[x + 7, 6 + dy] = LINHA
        px[x + 7, h + 7 + dy] = LINHA
    d = ImageDraw.Draw(tela)
    d.rectangle([3, 3, 6, h + 15], fill=A2, outline=LINHA)
    d.line([(4, 4), (4, h + 14)], fill=A4)
    d.ellipse([1, 0, 8, 6], fill=OU2, outline=LINHA)
    d.point([(3, 2), (4, 2)], fill=OU3)
    return tela


# ---------------------------------------------------------------- cena -------
LARG, ALT, CX = 168, 224, 84


def fundo():
    im = Image.new('RGBA', (LARG, ALT), rgb('#0b130f'))
    d = ImageDraw.Draw(im)
    sorte = random.Random(7)
    # parede de pedra
    for linha, y in enumerate(range(0, 196, 9)):
        x = -(linha % 2) * 9
        while x < LARG:
            tom = sorte.choice(('#101b15', '#0e1813', '#121f18', '#0f1a14'))
            d.rectangle([x + 1, y + 1, x + 17, y + 8], fill=rgb(tom))
            d.line([(x + 1, y + 1), (x + 17, y + 1)], fill=rgb('#17261d'))
            x += 18
    # arco com céu noturno
    d.ellipse([34, 6, 134, 106], fill=A2); d.rectangle([34, 56, 134, 196], fill=A2)
    d.ellipse([39, 11, 129, 101], fill=rgb('#06140f')); d.rectangle([39, 56, 129, 196], fill=rgb('#06140f'))
    for y, cor in ((120, '#082016'), (140, '#0a2a1c'), (160, '#0d3522'), (176, '#104028')):
        d.rectangle([39, y, 129, 196], fill=rgb(cor))
    for _ in range(46):
        x, y = sorte.randint(44, 124), sorte.randint(18, 110)
        d.point((x, y), fill=rgb(sorte.choice(('#6f9a7c', '#cfe8d3', '#3f6a4d'))))
    d.ellipse([101, 24, 115, 38], fill=rgb('#cfe0b8')); d.ellipse([97, 21, 111, 35], fill=rgb('#06140f'))
    # castelo de Doomstadt ao longe
    pedra, luz = rgb('#04100b'), OU2
    d.polygon([(39, 196), (39, 164), (60, 150), (84, 158), (108, 146), (129, 162), (129, 196)], fill=pedra)
    for x, topo, l in ((43, 128, 9), (55, 140, 7), (106, 122, 10), (119, 138, 8)):
        d.rectangle([x, topo, x + l, 180], fill=pedra)
        d.polygon([(x - 2, topo), (x + l // 2, topo - 14), (x + l + 2, topo)], fill=pedra)
        d.point([(x + l // 2, topo + 7), (x + l // 2, topo + 8), (x + l // 2, topo + 20)], fill=luz)
    # aduelas do arco
    for ang in range(180, 361, 15):
        a = math.radians(ang)
        d.line([(84 + 45 * math.cos(a), 56 + 45 * math.sin(a)), (84 + 50 * math.cos(a), 56 + 50 * math.sin(a))], fill=LINHA)
    for y in range(66, 196, 14):
        d.line([(34, y), (38, y)], fill=LINHA); d.line([(130, y), (134, y)], fill=LINHA)
    # piso e degraus
    d.rectangle([0, 196, LARG, ALT], fill=rgb('#141c1a'))
    for y, m, cor in ((197, 46, A2), (206, 58, rgb('#333c46')), (215, 70, rgb('#2b333c'))):
        d.rectangle([CX - m, y, CX + m, y + 8], fill=cor, outline=LINHA)
        d.line([(CX - m + 1, y + 1), (CX + m - 1, y + 1)], fill=A4)
        for x in range(CX - m + 14, CX + m, 23):
            d.line([(x, y + 2), (x, y + 7)], fill=LINHA)
    # tapete verde nos degraus
    d.polygon([(70, 197), (98, 197), (108, 223), (60, 223)], fill=V3)
    d.line([(70, 197), (60, 223)], fill=OU2); d.line([(98, 197), (108, 223)], fill=OU2)
    return im


def estandarte(tela, x0, q, fase0):
    """Estandarte pendurado (25x96), com leve balanço."""
    w, h = 25, 100
    b = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(b)
    d.polygon([(0, 0), (24, 0), (24, 96), (18, 88), (12, 99), (6, 88), (0, 96)], fill=BANDEIRA_V, outline=LINHA)
    for dx, c in ((-7, LINHA), (-6, VM2), (-5, LINHA), (5, LINHA), (6, VM2), (7, LINHA)):
        d.line([(12 + dx, 1), (12 + dx, 89)], fill=c)
    d.rectangle([8, 1, 16, 92], fill=VAZIO)
    emblema(b, 12, 36, 11)
    d.line([(1, 2), (23, 2)], fill=OU2)
    px, bp = tela.load(), b.load()
    for y in range(h):
        onda = math.sin(y / 17.0 - q * 2 * math.pi / Q + fase0)
        dx = round(onda * 1.6 * y / h)
        for x in range(w):
            if bp[x, y][3]:
                px[x0 + x + dx, 30 + y] = clarear(bp[x, y], 0.92 + 0.14 * onda)
    d = ImageDraw.Draw(tela)
    d.rectangle([x0 - 2, 27, x0 + w + 1, 29], fill=OU2, outline=LINHA)
    for x in (x0 - 3, x0 + w + 2):
        d.ellipse([x - 2, 26, x + 2, 30], fill=OU3, outline=LINHA)


def doom(tela, q):
    c = CX
    sw = (0, 1, 2, 2, 1, 0, -1, -1)[q]  # balanço da capa
    # sombra no chão
    s = Image.new('RGBA', tela.size, (0, 0, 0, 0))
    ImageDraw.Draw(s).ellipse([c - 50, 192, c + 50, 204], fill=(0, 0, 0, 150))
    tela.alpha_composite(s)
    # --- capa (atrás) ---
    capa = [(58, 66), (110, 66), (122, 100), (128 + sw, 150), (136 + sw, 194), (124 + sw, 190), (116 + sw, 198),
            (104, 192), (84, 196), (64, 192), (52 - sw, 198), (44 - sw, 190), (32 - sw, 194), (40 - sw, 150), (46, 100)]
    dobras = []
    for base, xb in (((60, 80), 46 - sw), ((66, 90), 60 - sw)):
        dobras.append(('p', [base, (xb - 4, 193), (xb + 4, 193)], V2))
        dobras.append(('p', esp([base], c) + [(2 * c - xb + 4, 193), (2 * c - xb - 4, 193)], V1))
    dobras.append(('p', [(62, 90), (106, 90), (112, 196), (56, 196)], V1))
    dobras.append(('l', [(47, 101), (40 - sw, 150), (33 - sw, 192)], V5))
    parte(tela, [capa], V3, dobras)
    # --- pernas e botas ---
    for lado in (-1, 1):
        m = (lambda p: p) if lado < 0 else (lambda p: esp(p, c))
        coxa = m([(70, 140), (83, 140), (82, 166), (71, 166)])
        parte(tela, [coxa], A3 if lado < 0 else A2, [('l', m([(72, 142), (73, 164)]), A5 if lado < 0 else A3),
                                                     ('l', m([(79, 142), (78, 164)]), A1)])
        canela = m([(70, 167), (82, 167), (81, 188), (72, 188)])
        parte(tela, [canela], A3 if lado < 0 else A2, [('l', m([(74, 170), (75, 187)]), A5 if lado < 0 else A4),
                                                       ('l', m([(70, 181), (82, 181)]), A1), ('d', m([(72, 183), (79, 183)]), A6)])
        joelho = m([(69, 162), (76, 158), (83, 162), (81, 171), (76, 174), (71, 171)])
        parte(tela, [joelho], A4, [('p', m([(71, 163), (76, 160), (76, 166), (72, 168)]), A5), ('d', m([(76, 169), (72, 163), (80, 163)]), A6)])
        bota = m([(70, 186), (82, 186), (83, 195), (83, 199), (62, 199), (62, 195), (70, 193)])
        parte(tela, [bota], A2, [('l', m([(71, 188), (81, 188)]), A5), ('l', m([(64, 195), (78, 193)]), A4),
                                 ('l', m([(62, 198), (83, 198)]), A1), ('d', m([(73, 191), (79, 191)]), A6)])
    # --- túnica ---
    tunica = [(66, 74), (102, 74), (100, 110), (104, 140), (109 + sw // 2, 162), (96, 158), (84, 165), (72, 158),
              (59 + sw // 2, 162), (64, 140), (68, 110)]
    parte(tela, [tunica], V4, [
        ('p', [(68, 76), (75, 76), (74, 110), (70, 140), (66, 157), (64, 140), (69, 110)], V5),
        ('p', [(93, 76), (101, 76), (99, 110), (108, 160), (97, 157), (94, 120)], V3),
        ('p', [(82, 120), (86, 120), (90, 160), (84, 164), (78, 160)], V3),
        ('l', [(84, 120), (84, 163)], V2), ('l', [(72, 122), (68, 155)], V2), ('l', [(96, 122), (100, 155)], V1),
        ('l', [(59, 160), (72, 156), (84, 163), (96, 156), (109, 160)], OU2),
    ])
    # couraça sob a gola
    peito = [(70, 74), (98, 74), (96, 92), (84, 99), (72, 92)]
    parte(tela, [peito], A3, [('p', [(72, 76), (83, 76), (82, 94), (74, 90)], A4), ('l', [(84, 76), (84, 97)], A1),
                              ('l', [(85, 76), (85, 97)], A5), ('l', [(73, 86), (84, 92), (95, 86)], A1),
                              ('d', [(74, 80), (74, 87), (94, 80), (94, 87), (79, 92), (89, 92)], A6)])
    # --- cinto, fivela e coldre ---
    parte(tela, [[(67, 108), (101, 108), (101, 117), (67, 117)]], A2, [
        ('l', [(68, 110), (100, 110)], A4), ('d', [(x, 114) for x in range(70, 100, 4)], A5)])
    parte(tela, [[(79, 106), (89, 106), (90, 119), (84, 122), (78, 119)]], OU2, [
        ('l', [(80, 107), (88, 107)], OU3), ('p', [(82, 110), (86, 110), (86, 116), (82, 116)], OU1),
        ('d', [(83, 112), (84, 112), (83, 113), (84, 113)], OLHO2)])
    parte(tela, [[(96, 117), (106, 117), (107, 132), (99, 134)]], A2, [('l', [(98, 119), (104, 119)], A4), ('d', [(101, 124)], OU3)])
    # --- braços e manoplas ---
    for lado in (-1, 1):
        m = (lambda p: p) if lado < 0 else (lambda p: esp(p, c))
        base, brilho = (A3, A5) if lado < 0 else (A2, A4)
        parte(tela, [m([(54, 82), (66, 84), (63, 108), (52, 106)])], base,
              [('l', m([(56, 85), (54, 104)]), brilho), ('l', m([(53, 100), (64, 102)]), A1)])
        parte(tela, [m([(50, 105), (64, 108), (62, 134), (48, 132)])], base,
              [('l', m([(52, 108), (50, 130)]), brilho), ('l', m([(49, 124), (63, 127)]), A1),
               ('l', m([(49, 125), (63, 128)]), brilho), ('d', m([(55, 112), (55, 118), (54, 130), (59, 131)]), A6)])
        parte(tela, [m([(49, 104), (58, 101), (66, 108), (58, 112)])], A4, [('l', m([(51, 104), (58, 102)]), A6)])
        punho = m([(48, 134), (61, 136), (62, 145), (58, 150), (50, 149), (47, 142)])
        parte(tela, [punho], base, [('l', m([(49, 136), (60, 138)]), brilho), ('l', m([(51, 142), (51, 148)]), A1),
                                    ('l', m([(54, 143), (54, 149)]), A1), ('l', m([(57, 143), (57, 148)]), A1),
                                    ('d', m([(51, 141), (54, 142), (57, 142)]), A6)])
    # --- ombreiras ---
    for lado in (-1, 1):
        m = (lambda p: p) if lado < 0 else (lambda p: esp(p, c))
        base, brilho = (A3, A5) if lado < 0 else (A2, A4)
        omb = m([(46, 86), (46, 76), (52, 68), (62, 65), (72, 68), (70, 80), (60, 88)])
        parte(tela, [omb], base, [('p', m([(49, 76), (54, 70), (62, 68), (66, 69), (56, 74), (50, 82)]), brilho),
                                  ('l', m([(48, 84), (60, 82), (70, 73)]), A1), ('l', m([(48, 85), (60, 83), (70, 74)]), brilho),
                                  ('d', m([(50, 80), (55, 79), (60, 78), (64, 75), (68, 71)]), A6)])
    # gorjal
    parte(tela, [[(68, 66), (100, 66), (96, 78), (84, 83), (72, 78)]], A2,
          [('l', [(70, 68), (73, 77), (84, 81), (95, 77), (98, 68)], A4), ('d', [(75, 75), (80, 78), (88, 78), (93, 75)], A6)])
    # --- capuz ---
    capuz = [(84, 14), (90, 19), (101, 24), (107, 33), (110, 46), (110, 60), (116, 72), (106, 78), (96, 70),
             (72, 70), (62, 78), (52, 72), (58, 60), (58, 46), (61, 33), (67, 24), (78, 19)]
    parte(tela, [capuz], V4, [
        ('p', [(84, 16), (78, 21), (68, 26), (63, 34), (60, 47), (60, 60), (56, 70), (62, 70), (65, 56), (66, 40), (72, 28), (84, 21)], V5),
        ('p', [(96, 24), (106, 34), (108, 48), (108, 62), (113, 72), (106, 76), (100, 66), (103, 44)], V3),
        ('l', [(84, 15), (78, 20), (67, 25), (62, 33), (59, 46), (59, 60), (54, 71)], V6),
    ])
    parte(tela, [[(84, 24), (93, 26), (99, 33), (101, 44), (100, 60), (95, 72), (73, 72), (68, 60), (67, 44), (69, 33), (75, 26)]],
          VAZIO, [('l', [(70, 34), (68, 46), (69, 60)], V2)], contorno=V2)
    mascara(tela, c, 31, olho=2 if q == 6 else 1 if q == 3 else 0)
    # sombra do capuz sobre a testa
    px = tela.load()
    for y in range(31, 36):
        for x in range(c - 13, c + 14):
            if px[x, y] != LINHA:
                px[x, y] = clarear(px[x, y], 0.55 + (y - 31) * 0.09)
    # --- fechos dourados da capa e corrente ---
    d = ImageDraw.Draw(tela)
    for i, x in enumerate(range(68, 101, 2)):
        y = 78 + round(9 * math.sin(math.pi * (x - 68) / 32))
        d.point((x, y), fill=OU3 if i % 2 == 0 else OU2)
        d.point((x + 1, y), fill=OU1)
    for x in (65, 103):
        d.ellipse([x - 6, 70, x + 6, 82], fill=OU2, outline=LINHA)
        d.ellipse([x - 3, 73, x + 3, 79], fill=OU1)
        d.ellipse([x - 2, 74, x + 2, 78], fill=V5)
        d.point([(x - 4, 73), (x - 3, 72), (x - 2, 72)], fill=OU3)
        d.point((x - 1, 75), fill=OLHO1)


def moldura(tela):
    d = ImageDraw.Draw(tela)
    d.rectangle([0, 0, LARG - 1, ALT - 1], outline=LINHA)
    d.rectangle([1, 1, LARG - 2, ALT - 2], outline=OU2)
    d.rectangle([2, 2, LARG - 3, ALT - 3], outline=OU1)
    d.rectangle([3, 3, LARG - 4, ALT - 4], outline=LINHA)
    for x in (4, LARG - 5):
        for y in (4, ALT - 5):
            d.polygon([(x, y - 4), (x + 4, y), (x, y + 4), (x - 4, y)], fill=OU2, outline=LINHA)
            d.point((x, y), fill=OU3)


def tira(quadros):
    w, h = quadros[0].size
    out = Image.new('RGBA', (w * len(quadros), h), (0, 0, 0, 0))
    for i, q in enumerate(quadros):
        out.paste(q, (i * w, 0))
    return out


def cena():
    base = fundo()
    quadros = []
    for q in range(Q):
        t = base.copy()
        estandarte(t, 8, q, 0.0)
        estandarte(t, 135, q, 1.9)
        doom(t, q)
        moldura(t)
        quadros.append(t)
    return tira(quadros)


# ---------------------------------------------------------------- selos ------
def selo_doom():
    """32x32: capuz e máscara inteiros dentro do medalhão."""
    t = Image.new('RGBA', (32, 32), (0, 0, 0, 0))
    d = ImageDraw.Draw(t)
    d.ellipse([0, 0, 31, 31], fill=OU2, outline=LINHA)
    d.ellipse([2, 2, 29, 29], fill=rgb('#06140f'), outline=LINHA)
    parte(t, [[(16, 4), (21, 7), (24, 12), (24, 20), (26, 25), (20, 28), (11, 28), (5, 25), (7, 20), (7, 12), (10, 7)]], V4,
          [('l', [(15, 4), (10, 8), (8, 12), (8, 20), (6, 25)], V6)])
    d.polygon([(12, 8), (19, 8), (22, 12), (22, 21), (19, 26), (12, 26), (9, 21), (9, 12)], fill=VAZIO)
    d.polygon([(13, 9), (18, 9), (21, 12), (21, 20), (18, 25), (13, 25), (10, 20), (10, 12)], fill=A4)
    d.line([(13, 9), (10, 12), (10, 20)], fill=A5); d.line([(21, 12), (21, 20), (18, 25)], fill=A2)
    d.line([(11, 12), (15, 15)], fill=A1); d.line([(20, 12), (16, 15)], fill=A1)
    d.line([(11, 16), (14, 17)], fill=VAZIO); d.line([(17, 17), (20, 16)], fill=VAZIO)
    d.point([(12, 17), (13, 17), (18, 17), (19, 17)], fill=OLHO2)
    d.line([(15, 16), (15, 20)], fill=A6); d.line([(16, 16), (16, 20)], fill=A2)
    d.line([(13, 22), (18, 22)], fill=VAZIO); d.point([(12, 23), (19, 23), (14, 22), (17, 22)], fill=A1)
    d.line([(14, 24), (17, 24)], fill=A6)
    return t


def brasao():
    t = Image.new('RGBA', (32, 32), (0, 0, 0, 0))
    emblema(t, 15.5, 15.5, 15)
    return t


if __name__ == '__main__':
    SAIDA.mkdir(parents=True, exist_ok=True)
    cena().save(SAIDA / 'cena-doom.png', optimize=True)
    plana = bandeira_plana()
    tira([bandeira_quadro(q, plana) for q in range(Q)]).save(SAIDA / 'bandeira.png', optimize=True)
    selo_doom().save(SAIDA / 'selo-doom.png', optimize=True)
    brasao().save(SAIDA / 'brasao.png', optimize=True)
