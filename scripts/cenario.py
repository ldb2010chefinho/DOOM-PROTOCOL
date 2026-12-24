"""Cenários de Latvéria em pixel (arte original). Gera src/assets/pixel/cenario/*.png.
Cada pixel aqui vale 2 unidades do mapa (ver src/components/Mapa.tsx)."""
import math, random
from pathlib import Path
from PIL import Image, ImageDraw

DESTINO = Path(__file__).resolve().parent.parent / 'src/assets/pixel/cenario'
BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]

def rgb(h, a=255):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5)) + (a,)

def mistura(a, b, t):
    return tuple(round(x + (y - x) * t) for x, y in zip(rgb(a), rgb(b)))

def nova(w, h):
    return Image.new('RGBA', (w, h), (0, 0, 0, 0))

def salvar(img, nome):
    img.save(DESTINO / f'{nome}.png', optimize=True)

def degrade(img, y0, y1, cores):
    """degradê vertical com pontilhado, como nos jogos antigos"""
    px, n = img.load(), len(cores) - 1
    for y in range(y0, y1):
        t = (y - y0) / max(1, y1 - y0 - 1) * n
        i = min(int(t), n - 1)
        for x in range(img.width):
            px[x, y] = rgb(cores[i + 1] if t - i > (BAYER[y % 4][x % 4] + 0.5) / 16 else cores[i])

def crista(d, w, base, alto, cor, luz, semente, neve=None, passo=14):
    """uma serra: picos irregulares, face iluminada à esquerda"""
    r = random.Random(semente)
    pts, x = [], -passo
    while x <= w + passo:
        pts.append((x, base - r.randint(alto // 3, alto)))
        x += r.randint(passo // 2, passo)
        pts.append((x, base - r.randint(0, alto // 3)))
        x += r.randint(passo // 2, passo)
    d.polygon([(-passo, base + 1)] + pts + [(x, base + 1)], fill=rgb(cor))
    for i in range(0, len(pts) - 1, 2):
        (px, py), (qx, qy) = pts[i], pts[i + 1]
        d.polygon([(px, py), (px - (qx - px) // 2, py + (qy - py) // 2 + 3), (px - 1, py + (base - py) // 2)], fill=rgb(luz))
        if neve and base - py > alto * 0.55:
            d.polygon([(px, py), (px + 6, py + 7), (px + 3, py + 6), (px + 1, py + 10), (px - 2, py + 6), (px - 6, py + 8)], fill=rgb(neve))

def pedras(img, caixa, base, semente, alto=4, largo=7):
    """preenche com blocos de pedra, cada um um pouco diferente, só onde já há tinta"""
    r, px = random.Random(semente), img.load()
    x0, y0, x1, y1 = caixa
    for linha, y in enumerate(range(y0, y1, alto)):
        x = x0 - (linha % 2) * (largo // 2)
        while x < x1:
            tom = r.choice([0, 0, 0, 9, -7, 5])
            for j in range(y, min(y + alto, y1)):
                for i in range(max(x, x0), min(x + largo, x1)):
                    if 0 <= i < img.width and 0 <= j < img.height and px[i, j][3]:
                        junta = j == y + alto - 1 or i == x + largo - 1
                        cr = px[i, j]
                        px[i, j] = tuple(max(0, min(255, c + tom - (16 if junta else 0))) for c in cr[:3]) + (255,)
            x += largo

# ---------------------------------------------------------------- o castelo
PEDRA = ['#141c24', '#1f2b35', '#2d3d49', '#3c515d', '#56707a', '#7b969b']  # da sombra à luz do luar
TELHA = ['#0b2418', '#123c27', '#1b5436', '#287048', '#3f9460']
OURO, OURO2, FOGO, LUZ = '#d0c416', '#857c0a', '#4dff63', '#f4e66a'

def cilindro(d, x, y, w, h, tons):
    """torre redonda: faixas de luz, mais clara um pouco à esquerda do meio"""
    faixas = [1, 2, 3, 4, 3, 3, 2, 2, 1, 1, 0]
    for i in range(w):
        d.line([(x + i, y), (x + i, y + h - 1)], fill=rgb(tons[faixas[i * len(faixas) // w]]))

def telhado(d, cx, base, meia, alto, bandeira=True):
    for j in range(alto):
        m = max(0, round(meia * ((j + 1) / alto) ** 1.25))
        y = base - alto + j
        for i in range(-m, m + 1):
            t = 3 if i < -m * 0.35 else 2 if i < m * 0.35 else 1
            if j % 4 == 3:
                t -= 1  # fiada de telhas
            d.point((cx + i, y), fill=rgb(TELHA[t]))
        d.point((cx - m, y), fill=rgb(TELHA[4]))
    d.line([(cx - meia - 2, base), (cx + meia + 2, base)], fill=rgb(TELHA[0]), width=2)
    d.line([(cx, base - alto - 5), (cx, base - alto)], fill=rgb(OURO))
    if bandeira:
        d.polygon([(cx + 1, base - alto - 5), (cx + 8, base - alto - 4), (cx + 5, base - alto - 2), (cx + 8, base - alto), (cx + 1, base - alto - 1)], fill=rgb(TELHA[3]))
        d.point((cx + 3, base - alto - 3), fill=rgb(OURO))

def ameias(d, x0, x1, y, tons):
    d.rectangle([x0, y, x1, y + 2], fill=rgb(tons[4]))
    d.rectangle([x0 + 1, y + 3, x1 - 1, y + 3], fill=rgb(tons[0]))
    for x in range(x0, x1 - 2, 6):
        d.rectangle([x, y - 4, x + 3, y - 1], fill=rgb(tons[3]))
        d.line([(x, y - 4), (x + 3, y - 4)], fill=rgb(tons[5]))
    for x in range(x0 + 2, x1 - 1, 5):
        d.rectangle([x, y + 4, x + 1, y + 5], fill=rgb(tons[2]))  # mísulas

def fresta(d, x, y, cor=LUZ, alto=5):
    d.rectangle([x - 1, y, x + 2, y + alto], fill=rgb(PEDRA[0]))
    d.rectangle([x, y + 1, x + 1, y + alto - 1], fill=rgb(cor))
    d.point((x, y - 1), fill=rgb(PEDRA[5]))
    d.line([(x - 1, y + alto + 1), (x + 2, y + alto + 1)], fill=rgb(PEDRA[5]))

def torre(img, d, cx, topo, w, base, teto, semente, tons=PEDRA, bandeira=True, luzes=2, cor=LUZ):
    x = cx - w // 2
    cilindro(d, x, topo, w, base - topo, tons)
    pedras(img, (x, topo, x + w, base), None, semente, 4, 6)
    ameias(d, x - 2, x + w + 1, topo, tons)
    telhado(d, cx, topo - 5, w // 2 + 2, teto, bandeira)
    for k in range(luzes):
        fresta(d, cx - 1, topo + 10 + k * 14, cor)

def castelo():
    """170x112. O portão fica em (85, 98); a janela do Doom, de (70, 30) a (100, 70)."""
    img = nova(170, 112)
    d = ImageDraw.Draw(img)
    fundo = ['#101a2a', '#16233a', '#1d2c46', '#263a56', '#33496a', '#46608a']  # mais longe, mais azul
    for cx, topo, w, teto, s in [(44, 30, 12, 20, 1), (126, 30, 12, 20, 2), (60, 20, 10, 16, 3), (110, 20, 10, 16, 4)]:
        torre(img, d, cx, topo, w, 84, teto, s, fundo, False, 2, '#9fd6dc')
    # muralhas
    d.rectangle([20, 62, 149, 93], fill=rgb(PEDRA[2]))
    pedras(img, (20, 62, 150, 94), None, 7)
    ameias(d, 19, 150, 62, PEDRA)
    for x in (32, 44, 124, 136):
        fresta(d, x, 74)
    # torreão central e a cumeeira
    d.rectangle([60, 26, 109, 93], fill=rgb(PEDRA[3]))
    d.rectangle([60, 26, 63, 93], fill=rgb(PEDRA[4]))
    d.rectangle([104, 26, 109, 93], fill=rgb(PEDRA[2]))
    pedras(img, (60, 26, 110, 94), None, 11, 4, 8)
    telhado(d, 85, 22, 24, 20, True)
    ameias(d, 58, 111, 24, PEDRA)
    for cx in (62, 108):
        torre(img, d, cx, 30, 8, 50, 14, cx, PEDRA, False, 1, FOGO)
    # contrafortes
    for x in (60, 104):
        d.polygon([(x, 56), (x + 5, 56), (x + 7, 93), (x - 2, 93)], fill=rgb(PEDRA[2]))
        d.line([(x, 56), (x - 2, 93)], fill=rgb(PEDRA[5]))
    # torres da frente
    torre(img, d, 24, 44, 22, 98, 30, 21)
    torre(img, d, 146, 44, 22, 98, 30, 22)
    # a janela grande: moldura em arco de pedra e ouro (o Doom entra por cima, no app)
    for folga, cor in [(4, PEDRA[0]), (3, PEDRA[5]), (1, OURO2), (0, OURO)]:
        d.ellipse([70 - folga, 30 - folga, 99 + folga, 59 + folga], fill=rgb(cor))
        d.rectangle([70 - folga, 45, 99 + folga, 68 + folga], fill=rgb(cor))
    d.ellipse([71, 31, 98, 58], fill=rgb('#0a1f14'))
    d.rectangle([71, 45, 98, 68], fill=rgb('#0a1f14'))
    d.polygon([(85, 22), (88, 26), (85, 30), (82, 26)], fill=rgb(OURO))  # fecho do arco
    # sacada
    d.rectangle([64, 70, 105, 72], fill=rgb(PEDRA[5]))
    d.rectangle([66, 73, 103, 74], fill=rgb(PEDRA[1]))
    for x in range(67, 104, 5):
        d.rectangle([x, 75, x + 1, 78], fill=rgb(PEDRA[4]))
    # estandartes de Latvéria
    for x in (46, 116):
        d.line([(x - 1, 66), (x + 9, 66)], fill=rgb(OURO))
        d.polygon([(x, 67), (x + 8, 67), (x + 8, 88), (x + 4, 84), (x, 88)], fill=rgb(TELHA[3]))
        d.line([(x, 67), (x, 87)], fill=rgb(TELHA[4]))
        d.ellipse([x + 1, 71, x + 7, 77], fill=rgb(OURO))
        d.rectangle([x + 3, 73, x + 5, 75], fill=rgb(TELHA[1]))
    # portão com grade
    d.ellipse([72, 80, 97, 101], fill=rgb(PEDRA[5]))
    d.rectangle([72, 90, 97, 99], fill=rgb(PEDRA[5]))
    d.ellipse([74, 82, 95, 101], fill=rgb('#060a0e'))
    d.rectangle([74, 91, 95, 99], fill=rgb('#060a0e'))
    for x in range(77, 95, 4):
        d.line([(x, 86), (x, 97)], fill=rgb(PEDRA[3]))
    d.line([(74, 92), (95, 92)], fill=rgb(PEDRA[3]))
    # rochedo
    r = random.Random(5)
    cume = [(x, 93 + (0 if 66 < x < 104 else r.randint(-1, 4))) for x in range(2, 170, 7)]
    d.polygon([(0, 112), (0, 106)] + cume + [(169, 104), (169, 112)], fill=rgb('#1a242b'))
    for x, y in cume:
        if not 66 < x < 104:
            d.polygon([(x, y), (x - 5, y + 9), (x - 1, y + 7)], fill=rgb('#33454e'))
            d.polygon([(x + 2, y + 2), (x + 7, y + 13), (x + 1, y + 12)], fill=rgb('#0e151a'))
    d.rectangle([72, 99, 97, 111], fill=rgb('#4a4638'))  # escadaria
    for y in range(99, 112, 3):
        d.line([(72 - (y - 99) // 2, y), (97 + (y - 99) // 2, y)], fill=rgb('#77725c'))
    # o rochedo some no chão, sem borda reta
    px = img.load()
    for y in range(104, 112):
        for x in range(170):
            if px[x, y][3] and (y - 103) / 9 > (BAYER[y % 4][x % 4] + 0.5) / 16 and not 70 < x < 100:
                px[x, y] = (0, 0, 0, 0)
    salvar(img, 'castelo')

# ---------------------------------------------------------------- fundos
REGIOES = [
    dict(ceu=['#0b1230', '#1b2a52', '#3a3f6e', '#8a5a6e'], serra=[('#2b3a5e', '#41537c'), ('#1c3a46', '#2b5560'), ('#12352a', '#1d4d3a')], chao=['#143a26', '#0d2a1b', '#081a11'], tufo=['#1f5a37', '#2b7548']),
    dict(ceu=['#050d12', '#0a1c20', '#123530', '#2b5a44'], serra=[('#14332f', '#1f4a41'), ('#0d2721', '#15392e'), ('#071a15', '#0d2a20')], chao=['#0c2417', '#081a11', '#040f0a'], tufo=['#163f27', '#1f5535']),
    dict(ceu=['#0a0f2a', '#1c2a50', '#3c5078', '#7d8fae'], serra=[('#4a5a82', '#6c7fa6'), ('#2c3f5c', '#43597a'), ('#1b2c38', '#29404c')], chao=['#26383f', '#1a2930', '#101b20'], tufo=['#3d5660', '#6d8a90'], neve='#dbe8ee'),
    dict(ceu=['#0d0a22', '#241a40', '#4a2c55', '#8c4a55'], serra=[('#2e2748', '#453a66'), ('#1f2438', '#303754'), ('#141d28', '#202c3a')], chao=['#1c2a2c', '#131e20', '#0b1314'], tufo=['#2a3d3f', '#3b5250']),
    dict(ceu=['#04060f', '#0c1428', '#1c2c48', '#34506a'], serra=[('#1c2c46', '#2a4060'), ('#121f30', '#1c2e44'), ('#0b141e', '#132030')], chao=['#182428', '#10191c', '#080e10'], tufo=['#243538', '#30464a']),
]

def fundo(n, c, w, h, hz, sufixo):
    img = nova(w, h)
    d = ImageDraw.Draw(img)
    degrade(img, 0, hz, c['ceu'])
    r = random.Random(n * 31 + w)
    for _ in range(w * hz // 500):
        x, y = r.randrange(w), r.randrange(int(hz * 0.6))
        d.point((x, y), fill=rgb(r.choice(['#8fa6c8', '#cfe0f0', '#6f86aa'])))
    for k, (cor, luz) in enumerate(c['serra']):
        crista(d, w, hz - 14 + k * 7, [hz // 3, hz // 4, hz // 7][k], cor, luz, n * 7 + k, c.get('neve') if k < 2 else None, [26, 18, 9][k])
    degrade(img, hz - 1, h, c['chao'])
    d = ImageDraw.Draw(img)
    for _ in range(w * (h - hz) // 90):  # tufos de mato, maiores perto de quem olha
        y = r.randrange(hz + 2, h - 2)
        x = r.randrange(w)
        cor = rgb(r.choice(c['tufo']))
        t = 1 + (y - hz) * 2 // (h - hz)
        d.line([(x, y), (x, y - t)], fill=cor)
        d.point((x - 1, y - t // 2), fill=cor)
        d.point((x + 1, y - t // 2), fill=cor)
    for _ in range(w // 6):  # névoa no pé da serra
        x, y = r.randrange(w), hz + r.randrange(-3, 5)
        d.line([(x, y), (x + r.randrange(6, 22), y)], fill=mistura(c['ceu'][-1], c['chao'][0], 0.5))
    salvar(img.convert('RGB'), f'fundo{n}-{sufixo}')

def salao(w, h, hz, sufixo):
    """dentro do castelo: parede de pedra, pilastras, vitrais e piso em xadrez"""
    img = nova(w, h)
    d = ImageDraw.Draw(img)
    degrade(img, 0, hz, ['#0d0b14', '#1c1a26', '#2a2632'])
    pedras(img, (0, 0, w, hz), None, 3, 7, 16)
    d = ImageDraw.Draw(img)
    for f in (0.11, 0.89) if w < 300 else (0.07, 0.3, 0.55, 0.96):
        x = int(w * f)
        for folga, cor in [(3, PEDRA[4]), (1, PEDRA[0])]:
            d.ellipse([x - 9 - folga, 24 - folga, x + 9 + folga, 42 + folga], fill=rgb(cor))
            d.rectangle([x - 9 - folga, 33, x + 9 + folga, 68 + folga], fill=rgb(cor))
        for j in range(25, 68):
            for i in range(-8, 9):
                if j > 33 or i * i + (j - 33) ** 2 < 81:
                    d.point((x + i, j), fill=rgb(['#12305a', '#1c4a7a', '#1f6b3b', '#2b5c66'][(i + 8) // 5 % 4 if (j // 9) % 2 else (j // 9) % 4]))
        d.line([(x, 25), (x, 68)], fill=rgb(PEDRA[0]))
        for j in (38, 52):
            d.line([(x - 9, j), (x + 9, j)], fill=rgb(PEDRA[0]))
    d.rectangle([0, hz - 5, w, hz], fill=rgb(PEDRA[2]))
    d.line([(0, hz - 5), (w, hz - 5)], fill=rgb(OURO2))
    px = img.load()
    meio = w / 2
    for y in range(hz, h):
        k = (y - hz + 6) / 26
        for x in range(w):
            claro = (int((x - meio) / (9 * k + 3) + 100) + int(math.log(y - hz + 6) * 5)) % 2
            px[x, y] = rgb('#232830' if claro else '#161a21')
    salvar(img.convert('RGB'), f'fundo5-{sufixo}')

# ---------------------------------------------------------------- peças (o pé fica no meio da base)
def peca(nome, w, h, desenho):
    img = nova(w, h)
    desenho(img, ImageDraw.Draw(img))
    salvar(img, nome)

def pinheiro(tons):
    def f(img, d):
        d.rectangle([10, 30, 12, 35], fill=rgb('#2a1d14'))
        for topo, meia, alto in [(0, 6, 13), (7, 8, 14), (15, 11, 16)]:
            d.polygon([(11, topo), (11 - meia, topo + alto), (11 + meia, topo + alto)], fill=rgb(tons[1]))
            d.polygon([(11, topo), (11 - meia, topo + alto), (10, topo + alto - 2)], fill=rgb(tons[2]))
            d.line([(11 - meia + 1, topo + alto), (11 + meia, topo + alto)], fill=rgb(tons[0]))
            for i in range(-meia + 2, meia - 1, 4):
                d.point((11 + i, topo + alto + 1), fill=rgb(tons[1]))
    return f

def casa(parede, telha):
    def f(img, d):
        d.rectangle([29, 6, 33, 16], fill=rgb('#4a3a34'))
        d.rectangle([28, 5, 34, 6], fill=rgb('#6d5a4e'))
        d.rectangle([6, 18, 37, 35], fill=rgb(parede[1]))
        d.rectangle([6, 18, 12, 35], fill=rgb(parede[2]))
        for x in (6, 14, 29, 37):
            d.line([(x, 18), (x, 35)], fill=rgb('#2f2018'))
        d.line([(6, 26), (37, 26)], fill=rgb('#2f2018'))
        for j in range(14):
            m = 6 + j * 14 // 13
            cor = telha[2] if j % 3 else telha[1]
            d.line([(22 - m, 5 + j), (22 + m, 5 + j)], fill=rgb(cor))
            d.line([(22 - m, 5 + j), (22 - m // 3, 5 + j)], fill=rgb(telha[3] if j % 3 else telha[2]))
        d.line([(2, 19), (42, 19)], fill=rgb(telha[0]))
        for x in (9, 30):
            d.rectangle([x, 28, x + 4, 32], fill=rgb(LUZ))
            d.line([(x + 2, 28), (x + 2, 32)], fill=rgb('#6b4a10'))
        d.rectangle([19, 28, 24, 35], fill=rgb('#3a2416'))
        d.point((23, 32), fill=rgb(OURO))
        d.rectangle([20, 20, 23, 23], fill=rgb(LUZ))
    return f

def moinho(img, d):
    for y in range(16, 48):
        m = 7 + (y - 16) // 4
        d.line([(20 - m, y), (20 + m, y)], fill=rgb('#6b6450'))
        d.line([(20 - m, y), (20 - m // 2, y)], fill=rgb('#8d8468'))
        d.line([(20 + m // 2, y), (20 + m, y)], fill=rgb('#4a4436'))
    pedras(img, (8, 16, 33, 48), None, 9, 4, 6)
    telhado(d, 20, 16, 10, 13, False)
    d.rectangle([17, 38, 23, 47], fill=rgb('#3a2416'))
    d.rectangle([18, 26, 21, 30], fill=rgb(LUZ))

def pas(img, d):
    for dx, dy in [(0, -1), (1, 0), (0, 1), (-1, 0)]:
        d.line([(23, 23), (23 + dx * 22, 23 + dy * 22)], fill=rgb('#8a6f48'), width=2)
        for k in range(8, 22, 3):
            x, y = 23 + dx * k, 23 + dy * k
            d.line([(x, y), (x - dy * 6, y + dx * 6)], fill=rgb('#d9d2b0'), width=2)
    d.rectangle([21, 21, 25, 25], fill=rgb(OURO))

def tenda(pano):
    def f(img, d):
        for x in (4, 30):
            d.rectangle([x, 12, x + 1, 27], fill=rgb('#4a3020'))
        d.rectangle([3, 19, 33, 23], fill=rgb('#6b4a2c'))
        for i, cor in enumerate(['#c0392b', LUZ, '#287048', '#c0392b', LUZ]):
            d.rectangle([7 + i * 5, 16, 9 + i * 5, 18], fill=rgb(cor))
        d.polygon([(1, 13), (9, 3), (26, 3), (34, 13)], fill=rgb(pano))
        for x in range(4, 33, 7):
            d.polygon([(x, 13), (x + 6, 3), (x + 8, 3), (x + 3, 13)], fill=rgb('#efe6c0'))
        for x in range(1, 34, 5):
            d.polygon([(x, 13), (x + 4, 13), (x + 2, 16)], fill=rgb(pano))
    return f

def ruina(img, d):
    cilindro(d, 6, 10, 18, 40, PEDRA)
    d.polygon([(6, 10), (9, 2), (13, 9), (17, 5), (19, 12), (23, 8), (23, 16), (6, 16)], fill=rgb(PEDRA[2]))
    pedras(img, (6, 2, 24, 50), None, 13, 4, 6)
    fresta(d, 14, 22, FOGO, 7)
    d.ellipse([12, 38, 18, 46], fill=rgb('#060a0e'))
    d.rectangle([12, 42, 18, 49], fill=rgb('#060a0e'))
    for x, y in [(7, 30), (8, 33), (7, 36), (20, 46), (22, 43)]:
        d.rectangle([x, y, x + 2, y + 2], fill=rgb(TELHA[2]))

def pico(img, d):
    d.polygon([(0, 35), (20, 6), (24, 8), (28, 2), (52, 35)], fill=rgb('#33475c'))
    d.polygon([(0, 35), (20, 6), (24, 8), (22, 20), (16, 35)], fill=rgb('#4d6680'))
    d.polygon([(20, 6), (24, 8), (28, 2), (37, 15), (31, 12), (29, 18), (25, 12), (21, 17), (19, 12), (15, 15)], fill=rgb('#e6f0f4'))
    d.polygon([(28, 2), (37, 15), (31, 12)], fill=rgb('#a9bfd0'))

def predio(alto, semente):
    def f(img, d):
        r, topo = random.Random(semente), 62 - alto
        d.rectangle([4, topo, 27, 61], fill=rgb('#2a2c42'))
        d.rectangle([4, topo, 9, 61], fill=rgb('#3b3f5c'))
        pedras(img, (4, topo, 28, 62), None, semente, 3, 5)
        telhado(d, 15, topo, 14, 16, False)
        for y in range(topo + 5, 52, 9):
            for x in (8, 15, 22):
                acesa = r.random() < 0.6
                d.rectangle([x, y, x + 2, y + 4], fill=rgb(LUZ if acesa else '#141828'))
                d.point((x + 1, y - 1), fill=rgb(LUZ if acesa else '#141828'))
        d.rectangle([12, 53, 19, 61], fill=rgb('#1a120e'))
    return f

def muro(img, d):
    d.rectangle([2, 8, 45, 29], fill=rgb(PEDRA[2]))
    pedras(img, (2, 8, 46, 30), None, 17)
    ameias(d, 1, 46, 8, PEDRA)

def coluna(img, d):
    cilindro(d, 6, 6, 12, 60, PEDRA)
    for x in (9, 14):
        d.line([(x, 10), (x, 60)], fill=rgb(PEDRA[1]))
    for y, x0 in [(4, 3), (7, 5), (62, 5), (65, 3)]:
        d.rectangle([x0, y, 23 - x0, y + 2], fill=rgb(PEDRA[4]))
    d.line([(3, 4), (20, 4)], fill=rgb(OURO))

def estante(img, d):
    r = random.Random(23)
    d.rectangle([1, 1, 38, 49], fill=rgb('#3a2416'))
    d.rectangle([3, 3, 36, 46], fill=rgb('#1a0f0a'))
    for y in (4, 15, 26, 37):
        x = 4
        while x < 35:
            lg, al = r.randint(2, 3), r.randint(6, 9)
            cor = r.choice(['#7a2a24', '#1f6b3b', '#857c0a', '#2a4a6b', '#5a3a6b'])
            d.rectangle([x, y + 9 - al, min(x + lg - 1, 35), y + 8], fill=rgb(cor))
            d.point((x, y + 11 - al), fill=rgb(OURO))
            x += lg + 1
        d.rectangle([3, y + 9, 36, y + 10], fill=rgb('#6b4a2c'))

def bancada(img, d):
    d.rectangle([2, 24, 37, 27], fill=rgb('#6b4a2c'))
    for x in (4, 33):
        d.rectangle([x, 28, x + 2, 37], fill=rgb('#4a3020'))
    for x, cor, alto in [(5, FOGO, 14), (16, '#9fd6dc', 19), (28, '#c058ff', 11)]:
        d.polygon([(x + 2, 24 - alto), (x + 5, 24 - alto), (x + 5, 17), (x + 8, 23), (x - 1, 23), (x + 2, 17)], fill=rgb('#cfe0e4'))
        d.polygon([(x + 2, 18), (x + 5, 18), (x + 7, 22), (x, 22)], fill=rgb(cor))
        d.point((x + 3, 24 - alto - 3), fill=rgb(cor))

def sebe(img, d):
    r = random.Random(3)
    for cx, cy, m in [(8, 14, 8), (18, 10, 10), (30, 14, 8)]:
        d.ellipse([cx - m, cy - m, cx + m, cy + m], fill=rgb(TELHA[1]))
    for _ in range(90):
        x, y = r.randint(2, 35), r.randint(2, 20)
        if img.getpixel((x, y))[3]:
            d.point((x, y), fill=rgb(r.choice([TELHA[2], TELHA[3], TELHA[2], '#c0392b'])))

def trono(img, d):
    for y, x0, cor in [(78, 0, '#5a5440'), (72, 6, '#77725c'), (66, 12, '#8f8a70')]:
        d.rectangle([x0, y, 71 - x0, y + 5], fill=rgb(cor))
    d.polygon([(14, 66), (14, 18), (22, 8), (30, 8), (36, 0), (42, 8), (50, 8), (58, 18), (58, 66)], fill=rgb(OURO2))
    d.polygon([(18, 62), (18, 20), (24, 12), (48, 12), (54, 20), (54, 62)], fill=rgb(TELHA[1]))
    for x in (10, 58):
        d.rectangle([x, 14, x + 3, 66], fill=rgb(OURO))
        d.ellipse([x - 1, 8, x + 4, 14], fill=rgb(FOGO))
    for x0, x1 in [(10, 21), (50, 61)]:
        d.rectangle([x0, 44, x1, 49], fill=rgb(OURO))
        d.rectangle([x0 + 2, 50, x1 - 2, 65], fill=rgb(OURO2))
    d.rectangle([22, 56, 49, 61], fill=rgb('#7a2a24'))
    d.rectangle([18, 62, 53, 65], fill=rgb(OURO))

def lua(cheia):
    def f(img, d):
        for m, a in [(17, 24), (14, 45)]:
            d.ellipse([18 - m, 18 - m, 18 + m, 18 + m], fill=rgb('#cfe0ff', a))
        d.ellipse([7, 7, 29, 29], fill=rgb('#efeccf'))
        for x, y, m in [(13, 13, 3), (21, 20, 4), (14, 23, 2), (23, 12, 2)]:
            d.ellipse([x - m, y - m, x + m, y + m], fill=rgb('#cdc9a8'))
        if not cheia:
            px, sombra = img.load(), nova(36, 36)
            ImageDraw.Draw(sombra).ellipse([13, 3, 35, 25], fill=(0, 0, 0, 255))
            s = sombra.load()
            for y in range(36):
                for x in range(36):
                    if s[x, y][3] and px[x, y][3] == 255:
                        px[x, y] = rgb('#cfe0ff', 30)
    return f

def nuvem(img, d):
    for cx, cy, m in [(14, 12, 7), (26, 9, 9), (39, 11, 8), (50, 14, 5)]:
        d.ellipse([cx - m, cy - m, cx + m, cy + m], fill=rgb('#9fb0d8', 46))
    d.rectangle([8, 13, 56, 17], fill=rgb('#9fb0d8', 46))

def gerar():
    DESTINO.mkdir(parents=True, exist_ok=True)
    castelo()
    for n, c in enumerate(REGIOES):
        fundo(n, c, 180, 258, 86, 'p')
        fundo(n, c, 640, 320, 165, 'l')
    salao(180, 258, 86, 'p')
    salao(640, 320, 165, 'l')
    peca('pinheiro', 23, 36, pinheiro(['#0f3322', '#1b5436', '#287048']))
    peca('pinheiro-escuro', 23, 36, pinheiro(['#081c13', '#0f3322', '#18492f']))
    peca('pinheiro-neve', 23, 36, pinheiro(['#1d4238', '#2f5f52', '#dbe8ee']))
    peca('casa', 44, 36, casa(['#6b5c48', '#a8977a', '#c4b291'], ['#3a1614', '#6b2420', '#8c332c', '#b04a3c']))
    peca('casa-verde', 44, 36, casa(['#5a5f58', '#8d948a', '#a9b0a4'], TELHA[:4]))
    peca('moinho', 40, 48, moinho)
    peca('pas', 47, 47, pas)
    peca('tenda', 36, 28, tenda('#c0392b'))
    peca('tenda-verde', 36, 28, tenda('#287048'))
    peca('ruina', 30, 50, ruina)
    peca('pico', 53, 36, pico)
    for i, alto in enumerate([34, 44]):
        peca(f'predio{i}', 32, 62, predio(alto, 40 + i))
    peca('muro', 48, 30, muro)
    peca('coluna', 24, 68, coluna)
    peca('estante', 40, 50, estante)
    peca('bancada', 40, 38, bancada)
    peca('sebe', 40, 23, sebe)
    peca('trono', 72, 84, trono)
    peca('lua', 36, 36, lua(False))
    peca('lua-cheia', 36, 36, lua(True))
    peca('nuvem', 64, 24, nuvem)

gerar()
