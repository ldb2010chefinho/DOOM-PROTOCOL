# Monta uma pintura por módulo (24), em pé e deitada. Carregado por cenario.py, que tem os desenhos das peças.
import json

# estrada: do pé da tela até o portão. As lições ficam sobre ela.
ESTRADAS = {
    'p': [(96, 356), (64, 318), (50, 292), (84, 274), (130, 260), (126, 238), (82, 228), (58, 212), (78, 196), (90, 186)],
    'l': [(-8, 296), (60, 276), (130, 290), (205, 262), (285, 286), (360, 258), (430, 272), (460, 244), (488, 230), (505, 216)],
}
TELAS = {'p': (180, 350, 124), 'l': (640, 320, 130)}   # largura, altura, horizonte
PORTAO = {'p': (90, 186), 'l': (505, 214)}

def suave(pts, passos=14):
    """curva suave (Catmull-Rom) pelos pontos"""
    p = [pts[0]] + pts + [pts[-1]]
    saida = []
    for i in range(1, len(p) - 2):
        for k in range(passos):
            t = k / passos
            saida.append(tuple(0.5 * (2 * p[i][c] + (-p[i - 1][c] + p[i + 1][c]) * t + (2 * p[i - 1][c] - 5 * p[i][c] + 4 * p[i + 1][c] - p[i + 2][c]) * t * t
                                      + (-p[i - 1][c] + 3 * p[i][c] - 3 * p[i + 1][c] + p[i + 2][c]) * t ** 3) for c in (0, 1)))
    return saida + [pts[-1]]

def relevo(w, semente, aspereza, niveis=7):
    """linha de montanha por deslocamento do ponto médio: -1 a 1"""
    r = random.Random(semente)
    n = 2 ** niveis
    v = [0.0] * (n + 1)
    v[0], v[n], passo, amp = r.uniform(-.5, .5), r.uniform(-.5, .5), n, 1.0
    while passo > 1:
        for i in range(passo // 2, n, passo):
            v[i] = (v[i - passo // 2] + v[i + passo // 2]) / 2 + r.uniform(-amp, amp)
        passo //= 2
        amp *= aspereza
    m = max(abs(x) for x in v) or 1
    return [v[int(x * n / (w - 1))] / m for x in range(w)]

def pontilha(img, x, y, cor, alfa):
    """pinta um pixel com transparência em quatro degraus, com pontilhado"""
    if 0 <= x < img.width and 0 <= y < img.height:
        nivel = alfa * 4
        a = int(nivel) + (1 if nivel - int(nivel) > (BAYER[y % 4][x % 4] + .5) / 16 else 0)
        if a:
            r, g, b = rgb(cor)[:3]
            R, G, B, A = img.getpixel((x, y))
            t = min(a, 4) / 4
            img.putpixel((x, y), (round(R + (r - R) * t), round(G + (g - G) * t), round(B + (b - B) * t), A))

def mistura_px(img, x, y, cor, t):
    if 0 <= x < img.width and 0 <= y < img.height:
        r, g, b = rgb(cor)[:3]
        R, G, B, A = img.getpixel((x, y))
        img.putpixel((x, y), (round(R + (r - R) * t), round(G + (g - G) * t), round(B + (b - B) * t), A))

def luz(img, cx, cy, raio, cor, forca, achata=1.0):
    """poça de luz em anéis, como nos jogos de 16 bits"""
    for y in range(int(cy - raio * achata), int(cy + raio * achata) + 1):
        for x in range(int(cx - raio), int(cx + raio) + 1):
            d = math.hypot(x - cx, (y - cy) / achata) / raio
            if d < 1:
                anel = math.ceil((1 - d) * 3) / 3
                mistura_px(img, x, y, cor, forca * anel * .6)

def tinge(sprite, cor, t):
    """névoa da distância: mistura a peça com a cor do ar"""
    if t <= 0:
        return sprite
    base = Image.new('RGBA', sprite.size, rgb(cor))
    mix = Image.blend(sprite, base, t)
    mix.putalpha(sprite.getchannel('A'))
    return mix

def cola(img, sprite, x, y, escala=1.0, sombra=True, nevoa=None, t=0.0, espelha=False, luar=True):
    """cola uma peça com o pé em (x, y), com sombra no chão e fio de luar na borda"""
    s = sprite.copy()
    if escala != 1:
        s = s.resize((max(1, round(s.width * escala)), max(1, round(s.height * escala))), Image.NEAREST)
    if espelha:
        s = s.transpose(Image.FLIP_LEFT_RIGHT)
    if luar:
        px = s.load()
        borda = [(i, j) for j in range(s.height) for i in range(s.width) if px[i, j][3] > 200 and (i == 0 or px[i - 1, j][3] < 60)]
        for i, j in borda:
            r, g, b, a = px[i, j]
            px[i, j] = (min(255, r + 34), min(255, g + 44), min(255, b + 58), a)
    if nevoa:
        s = tinge(s, nevoa, t)
    if sombra:
        luz(img, x + s.width * .12, y - 1, s.width * .55, '#02060a', .75, .24)
    img.alpha_composite(s, (round(x - s.width / 2), round(y - s.height)), ) if 0 <= round(x - s.width / 2) and round(y - s.height) >= 0 and round(x - s.width / 2) + s.width <= img.width and y <= img.height else img.paste(s, (round(x - s.width / 2), round(y - s.height)), s)

CLIMAS = [  # céu (de cima para baixo), serras (longe, meio, perto), chão (longe, perto), mato, ar
    dict(ceu=['#070b22', '#111c44', '#28356a', '#564a80', '#a8647a', '#e0946e'], serra=['#54568a', '#2f3f68', '#16313e'], chao=['#21503a', '#0b2417'], mato=['#2c6b44', '#3f8a55', '#17402a'], ar='#6a6a9a', trigo=['#8a7a3a', '#b49a4a']),
    dict(ceu=['#02080b', '#061519', '#0d2a2c', '#17463e', '#2d6b52', '#5a9a6e'], serra=['#2d5a52', '#18403a', '#0b2620'], chao=['#10301f', '#04110b'], mato=['#1a4a2e', '#2a6a3e', '#0a2416'], ar='#3f7a66'),
    dict(ceu=['#060a1e', '#122048', '#25406e', '#456a94', '#7b9cb8', '#c2d4de'], serra=['#8298ba', '#52688c', '#2b3f56'], chao=['#8ba2ae', '#3b515e'], mato=['#c4d6de', '#eaf2f4', '#5a7482'], ar='#9ab0c8', neve=True),
    dict(ceu=['#080618', '#191238', '#35204e', '#62305a', '#a04a52', '#d8794a'], serra=['#4a355e', '#2e2647', '#181a30'], chao=['#2c3636', '#0e1516'], mato=['#3a4c46', '#4d635a', '#1c2826'], ar='#7a4a6a'),
    dict(ceu=['#020308', '#070c1c', '#0e1a34', '#182e4e', '#28486a', '#41667e'], serra=['#24405e', '#162a42', '#0a1626'], chao=['#1d2c30', '#080f12'], mato=['#2a4244', '#3a585a', '#101e22'], ar='#35587a'),
]

def ceu_e_serras(img, c, hz, semente, aurora=False):
    w, r = img.width, random.Random(semente)
    px, cores, n = img.load(), c['ceu'], len(c['ceu']) - 1
    for y in range(hz + 8):
        t = min(.999, (y / hz) ** 1.25) * n
        i, f = int(t), t - int(t)
        f = 0 if f < .7 else (f - .7) / .3   # faixas lisas, pontilhado só na passagem
        for x in range(w):
            px[x, y] = rgb(cores[i + 1] if f > (BAYER[y % 4][x % 4] + .5) / 16 else cores[i])
    for _ in range(w * hz // 260):
        x, y = r.randrange(w), int(r.random() ** 1.8 * hz * .7)
        pontilha(img, x, y, r.choice(['#ffffff', '#bcd0ff', '#ffe9c4']), r.choice([.4, .5, .75, 1]))
    if aurora:
        for faixa, cor in enumerate(['#3cffa0', '#46c8ff']):
            onda = relevo(w, semente + faixa, .55)
            for x in range(w):
                topo = int(hz * (.14 + faixa * .1) + onda[x] * 9)
                for k in range(26):
                    pontilha(img, x, topo + k, cor, .5 * (1 - k / 26) * (.6 + .4 * math.sin(x / 4)))
    for k in range(4):   # nuvens compridas, com a barriga acesa pelo horizonte
        cy, cx = int(hz * r.uniform(.22, .7)), r.randrange(w)
        lg = r.randrange(30, 70)
        for x in range(cx - lg, cx + lg):
            alto = int((1 - ((x - cx) / lg) ** 2) * r.randrange(3, 7)) + int(2 * math.sin(x / 5 + k))
            for j in range(-alto, 2):
                pontilha(img, x, cy + j, cores[-2] if j >= 0 else cores[2], .75 if j < 0 else .5)
    d = ImageDraw.Draw(img)
    for camada, (cor, alto, base, passo) in enumerate(zip(c['serra'], [58, 38, 16], [hz - 12, hz - 4, hz + 4], [46, 34, 16])):
        picos, x = [], -passo
        while x < w + passo:
            picos.append((x, r.uniform(.35, 1) * alto, r.uniform(.75, 1.25)))
            x += r.randrange(passo // 2, passo)
        ruido = relevo(w, semente * 7 + camada, .62)
        claro, escuro = mistura_hex(cor, '#cfdcff', .2), mistura_hex(cor, '#02040a', .18)
        topos = []
        for x in range(w):
            h, ap = max((hh - abs(x - px_) * inc, px_) for px_, hh, inc in picos)
            topo = int(base - max(3, h) - ruido[x] * 3)
            topos.append(topo)
            lado = claro if x + ruido[(x * 3) % w] * 5 < ap else escuro
            if camada == 2:
                lado = cor
            d.line([(x, topo), (x, hz + 8)], fill=rgb(lado))
            if c.get('neve') and camada < 2 and h > alto * .5:
                prof = int((h - alto * .5) * .55 + 2 + (x * 5 % 7) / 2)
                d.line([(x, topo), (x, topo + prof)], fill=rgb('#f0f6fb' if x < ap else '#a9bdd6'))
        for x in range(w):   # névoa no pé de cada serra
            for k in range(14):
                mistura_px(img, x, base - 6 + k, c['ar'], .45 * (k / 14))
        if camada == 2:
            for x in range(0, w, 3):   # floresta ao longe
                h = r.randrange(3, 10)
                d.polygon([(x, topos[x] - h), (x - 2, topos[x] + 2), (x + 2, topos[x] + 2)], fill=rgb(cor))

def chao(img, c, hz, semente, neve=False):
    w, h, r = img.width, img.height, random.Random(semente)
    px = img.load()
    a, b = c['chao']
    faixas = [mistura(a, b, i / 5) for i in range(6)]
    onda = [relevo(w, semente + i, .55) for i in range(6)]
    for x in range(w):
        for y in range(hz + 2, h):
            t = (y - hz) / (h - hz) * 5
            i = min(4, int(t))
            px[x, y] = faixas[i + 1 if y - hz > (i + 1) * (h - hz) / 5 + onda[i][x] * 7 - 4 else i]
    for _ in range(w * (h - hz) // 34):
        y = r.randrange(hz + 3, h)
        x = r.randrange(w)
        prof = (y - hz) / (h - hz)
        t = 1 + int(prof * 3.4)
        cor = r.choice(c['mato'])
        for k in range(t):
            pontilha(img, x, y - k, cor, .75 if k < t - 1 else 1)
        if t > 1:
            pontilha(img, x - 1, y, cor, .75)
            pontilha(img, x + 1, y - 1, cor, .75)
        if not neve and prof > .4 and r.random() < .025:
            pontilha(img, x, y - t, r.choice(['#f4e66a', '#e86a7a', '#cfe0ff']), 1)

def estrada(img, o, semente, tapete=False):
    """de pedra, mais larga perto de quem olha"""
    pts, r = suave(ESTRADAS[o], 40), random.Random(semente)
    _, h, hz = TELAS[o]
    larg = lambda y: 5 + 15 * max(0, min(1, (y - 160) / (h - 160))) if o == 'p' else 7 + 11 * max(0, min(1, (y - 210) / 90))
    d = ImageDraw.Draw(img)
    for extra, cor in [(5, '#07100c'), (3, '#857c0a' if tapete else '#2a2822'), (0, '#17452c' if tapete else '#57503f')]:
        for x, y in pts:
            m = (larg(y) + extra) / 2
            d.ellipse([x - m, y - m * .62, x + m, y + m * .62], fill=rgb(cor))
    if tapete:
        for x, y in pts[::5]:
            m = larg(y) / 2
            for s in (-1, 1):
                d.point((x + s * (m - 2), y), fill=rgb(OURO))
        return
    for x, y in pts[::2]:   # pedras do calçamento
        m = larg(y) / 2 - 1
        dx, dy = r.uniform(-m, m), r.uniform(-m * .55, m * .55)
        lg = 1 + int(larg(y) / 9)
        cor = r.choice(['#6d6551', '#7b7360', '#4a4436', '#857d68'])
        d.rectangle([x + dx, y + dy, x + dx + lg, y + dy + lg // 2], fill=rgb(cor))
        d.line([(x + dx, y + dy + lg // 2 + 1), (x + dx + lg, y + dy + lg // 2 + 1)], fill=rgb('#2c281f'))

def vagas(o, semente, quantas):
    """lugares para as peças: fora da estrada e longe do castelo, de trás para a frente"""
    w, h, hz = TELAS[o]
    r, pts, saida = random.Random(semente), suave(ESTRADAS[o]), []
    gx, gy = PORTAO[o]
    for _ in range(4000):
        x, y = r.uniform(4, w - 4), r.uniform(hz + 18, h + 8)
        if abs(x - gx) < (92 if o == 'p' else 116) and y < gy + 16:
            continue
        if any(math.hypot(x - a, (y - b) * 1.3) < (26 if o == 'p' else 30) or (abs(x - a) < 20 and 0 < y - b < 40) for a, b in pts):
            continue
        if any(math.hypot(x - a, (y - b) * 1.5) < 27 for a, b in saida):
            continue
        saida.append((x, y))
        if len(saida) == quantas:
            break
    return sorted(saida, key=lambda v: v[1])

def guardiao():
    tira = Image.open(DESTINO.parent / 'automato.png').convert('RGBA')
    q = tira.crop((0, 0, tira.width // 8, tira.height))
    return q.resize((q.width // 3, q.height // 3), Image.NEAREST)

def cipreste(img, d):
    for y in range(2, 34):
        m = max(1, int(5 * math.sin((y - 1) / 36 * math.pi)) + (y % 3 == 0))
        d.line([(7 - m, y), (7 + m, y)], fill=rgb('#123c27'))
        d.line([(7 - m, y), (6, y)], fill=rgb('#1f5c3a'))
    d.rectangle([6, 34, 8, 37], fill=rgb('#2a1d14'))

def pedra(img, d):
    d.polygon([(0, 11), (3, 4), (8, 1), (14, 3), (19, 11)], fill=rgb('#3a4a52'))
    d.polygon([(0, 11), (3, 4), (8, 1), (7, 7)], fill=rgb('#6a8088'))

def lampiao(img, d):
    d.rectangle([4, 7, 5, 22], fill=rgb('#2a2018'))
    d.rectangle([2, 2, 7, 8], fill=rgb('#857c0a'))
    d.rectangle([3, 3, 6, 7], fill=rgb('#fff6a0'))
    d.point((4, 0), fill=rgb(OURO))

def cerca(img, d):
    for x in (1, 10, 19):
        d.rectangle([x, 1, x + 1, 11], fill=rgb('#6b4a2c'))
    for y in (4, 8):
        d.line([(0, y), (22, y)], fill=rgb('#8a6438'))

peca('cipreste', 15, 38, cipreste)
peca('pedra', 20, 12, pedra)
peca('lampiao', 10, 23, lampiao)
peca('cerca', 23, 12, cerca)
castelo()
for nome, w, h, f in [('pinheiro', 23, 36, pinheiro(['#0f3322', '#1b5436', '#287048'])), ('pinheiro-escuro', 23, 36, pinheiro(['#06150e', '#0c2a1b', '#153c28'])),
                      ('pinheiro-neve', 23, 36, pinheiro(['#1d4238', '#2f5f52', '#e6f0f4'])), ('casa', 44, 36, casa(['#6b5c48', '#a8977a', '#c4b291'], ['#3a1614', '#6b2420', '#8c332c', '#b04a3c'])),
                      ('casa-verde', 44, 36, casa(['#5a5f58', '#8d948a', '#a9b0a4'], TELHA[:4])), ('moinho', 40, 48, moinho), ('pas', 47, 47, pas), ('tenda', 36, 28, tenda('#c0392b')),
                      ('tenda-verde', 36, 28, tenda('#287048')), ('ruina', 30, 50, ruina), ('predio0', 32, 62, predio(34, 40)), ('predio1', 32, 62, predio(46, 41)), ('muro', 48, 30, muro),
                      ('coluna', 24, 68, coluna), ('estante', 40, 50, estante), ('bancada', 40, 38, bancada), ('sebe', 40, 23, sebe), ('trono', 72, 84, trono),
                      ('lua', 36, 36, lua(False)), ('lua-cheia', 36, 36, lua(True)), ('nuvem', 64, 24, nuvem)]:
    peca(nome, w, h, f)
PECAS['guardiao'] = guardiao()

# o que aparece em cada um dos 16 cenários com mato, muro ou rua (4 por região)
ELENCO = [
    [['casa', 'casa-verde', 'pinheiro', 'cerca', 'cipreste'], ['moinho', 'casa', 'pinheiro', 'cerca'], ['tenda', 'tenda-verde', 'casa-verde', 'lampiao', 'cerca'], ['casa', 'casa-verde', 'pinheiro', 'pedra']],
    [['pinheiro-escuro', 'pinheiro', 'pinheiro-escuro', 'pedra'], ['pinheiro-escuro', 'pinheiro-escuro', 'cipreste', 'pedra'], ['pinheiro-escuro', 'ruina', 'pinheiro-escuro', 'pedra'], ['pinheiro', 'pinheiro-escuro', 'pedra', 'pedra']],
    [['pinheiro-escuro', 'pedra', 'pinheiro-neve'], ['pinheiro-neve', 'pinheiro-neve', 'pedra'], ['pinheiro-neve', 'ruina', 'pedra'], ['pinheiro-neve', 'pedra', 'pedra']],
    [['predio0', 'muro', 'lampiao', 'predio1'], ['predio1', 'predio0', 'casa-verde', 'lampiao'], ['predio0', 'tenda-verde', 'guardiao', 'lampiao'], ['predio1', 'predio0', 'lampiao']],
    [['muro', 'muro', 'lampiao', 'cipreste'], ['guardiao', 'muro', 'cipreste', 'sebe'], ['sebe', 'sebe', 'cipreste', 'lampiao'], ['ruina', 'muro', 'lampiao', 'pedra']],
]
LUZES = {'casa': [(-.27, -.16, 13, '#ffd978')], 'casa-verde': [(-.27, -.16, 13, '#ffd978')], 'tenda': [(0, -.3, 15, '#ffb45a')], 'lampiao': [(0, -.75, 17, '#ffd978')],
         'predio0': [(0, -.35, 16, '#ffd978')], 'predio1': [(0, -.45, 16, '#ffd978')], 'ruina': [(0, -.55, 14, '#4dff63')], 'moinho': [(0, -.4, 10, '#ffd978')]}

def cena_fora(i, o):
    w, h, hz = TELAS[o]
    regiao, vez = i // 4, i % 4
    c = CLIMAS[regiao]
    img = nova(w, h)
    ceu_e_serras(img, c, hz, i * 11 + len(o), aurora=i in (9, 11, 17))
    chao(img, c, hz, i + 3, c.get('neve', False))
    extra = dict(casas=[], moinhos=[], lampioes=[])
    gx, gy = PORTAO[o]
    if i == 3:  # o rio e a ponte
        for x in range(w):
            y0 = int(hz + 30 + 6 * math.sin(x / 19))
            for y in range(y0, y0 + 14):
                pontilha(img, x, y, '#1a5a7a' if y - y0 > 2 else '#8fd0e0', 1)
                if (x * 3 + y * 11) % 29 == 0:
                    pontilha(img, x, y, '#cfefff', 1)
    if i == 7:  # a cachoeira
        x0 = 8 if o == 'p' else 210
        for x in range(x0, x0 + 18):
            for y in range(hz - 24, hz + 30):
                pontilha(img, x, y, '#cfefff' if (x * 5 + y // 3) % 4 else '#7fc0d8', .75)
        luz(img, x0 + 9, hz + 34, 24, '#9fd6e8', .75, .4)
    # o castelo, no alto do terreno, com o luar e a luz das janelas em volta
    pe = gy + 6
    luz(img, gx, pe - 64, 92, c['ceu'][-2], .5, .8)
    luz(img, gx, pe, 96, '#02060a', .75, .22)
    escala = 1 if o == 'p' else 1.25
    cola(img, PECAS['castelo'], gx, pe, escala, sombra=False, luar=False)
    for dx, dy, raio in [(-61, -46, 14), (61, -46, 14), (-20, -16, 16), (20, -16, 16), (0, -62, 30)]:
        luz(img, gx + dx * escala, pe + dy * escala, raio * escala, '#4dff63' if dy > -20 else '#ffd978', .25)
    luz(img, gx, pe - 14 * escala, 15 * escala, '#ffd978', .9)
    estrada(img, o, i)
    for lado in (-1, 1):
        cola(img, PECAS['guardiao'], gx + lado * 27 * escala, pe + 4, .75 if o == 'p' else 1, espelha=lado > 0)
    r = random.Random(i * 97 + len(o))
    nomes, robos = ELENCO[regiao][vez], 0
    for k, (x, y) in enumerate(vagas(o, i * 5 + 2, 24 if o == 'p' else 58)):
        nome = nomes[r.randrange(len(nomes))]
        prof = (y - hz) / (h - hz)
        esc = round((.55 + prof * .7) * 4) / 4
        if nome == 'guardiao':   # poucos, para não virar multidão
            robos += 1
            if robos > (4 if o == 'p' else 8):
                continue
            esc = max(.75, min(1, esc))
        cola(img, PECAS[nome], x, y, esc, nevoa=c['ar'], t=max(0, .45 - prof), espelha=r.random() < .5 and nome not in ('moinho',))
        sw, sh = PECAS[nome].width * esc, PECAS[nome].height * esc
        for dx, dy, raio, cor in LUZES.get(nome, []):
            luz(img, x + dx * sw, y + dy * sh, raio * esc, cor, .25)
            if nome.startswith('casa') or nome == 'tenda':
                luz(img, x + dx * sw, y + 2, raio * esc * 1.2, cor, .25, .35)
        if nome.startswith('casa') and len(extra['casas']) < 4 and y > hz + 30:
            extra['casas'].append([round(x + sw * .22), round(y - sh + 4)])
        if nome == 'moinho':
            extra['moinhos'].append([round(x), round(y - sh * .67), esc])
    for x, y in suave(ESTRADAS[o], 3)[2::5]:   # lampiões na beira da estrada
        if y > hz + 40:
            lado = 14 if (int(y) % 2) else -14
            cola(img, PECAS['lampiao'], x + lado, y - 4, .75, sombra=False)
            luz(img, x + lado, y - 18, 14, '#ffd978', .25)
            luz(img, x + lado * .5, y - 2, 18, '#ffd978', .25, .45)
            extra['lampioes'].append([round(x + lado), round(y - 12)])
    return img, extra

def salao_fundo(img, i, o):
    w, h, hz = TELAS[o]
    d = ImageDraw.Draw(img)
    cor = ['#2a2438', '#2e2418', '#16302c', '#321a2a'][i % 4]
    degrade(img, 0, hz, ['#07060c', mistura_hex('#07060c', cor, .5), cor])
    pedras(img, (0, 0, w, hz), None, i, 8, 18)
    d = ImageDraw.Draw(img)
    meio = w / 2 if o == 'p' else PORTAO[o][0]
    janelas = (20, 160) if o == 'p' else (60, 190, 320, 600)
    topo = 20 if o == 'p' else 0
    for x in janelas:   # vitrais com o facho do luar
        for folga, tom in [(4, PEDRA[4]), (2, PEDRA[1])]:
            d.ellipse([x - 11 - folga, topo + 30 - folga, x + 11 + folga, topo + 52 + folga], fill=rgb(tom))
            d.rectangle([x - 11 - folga, topo + 41, x + 11 + folga, topo + 84 + folga], fill=rgb(tom))
        for y in range(topo + 31, topo + 84):
            for k in range(-10, 11):
                if y > topo + 41 or k * k + (y - topo - 41) ** 2 < 110:
                    d.point((x + k, y), fill=rgb(['#14407a', '#1f66a0', '#1f7a48', '#7a2a5a', '#2f8a86'][((k + 10) // 5 + (y // 11) * 2 + i) % 5]))
        d.line([(x, topo + 31), (x, topo + 84)], fill=rgb(PEDRA[0]))
        for y in (44, 60, 74):
            d.line([(x - 11, topo + y), (x + 11, topo + y)], fill=rgb(PEDRA[0]))
        luz(img, x, topo + 56, 30, '#7fb0ff', .25)
    px = img.load()
    for y in range(hz, h):   # piso de mármore em perspectiva
        k = (y - hz + 8) / 30
        for x in range(w):
            claro = (int((x - meio) / (11 * k + 4) + 100) + int(math.log(y - hz + 8) * 5.5)) % 2
            base = '#2b3140' if claro else '#171b26'
            px[x, y] = mistura(base, cor, .25)
    for x in janelas:
        for y in range(hz, min(h, hz + 110)):
            for k in range(-12, 13):
                pontilha(img, x + k + (y - hz) // 3 * (1 if x < meio else -1), y, '#6f9ad8', .25)
    d = ImageDraw.Draw(img)
    d.rectangle([0, hz - 6, w, hz], fill=rgb(PEDRA[2]))
    d.line([(0, hz - 6), (w, hz - 6)], fill=rgb(OURO))
    d.line([(0, hz + 1), (w, hz + 1)], fill=rgb('#05070a'))

def cena_dentro(i, o):
    w, h, hz = TELAS[o]
    img = nova(w, h)
    salao_fundo(img, i, o)
    d = ImageDraw.Draw(img)
    gx, gy = PORTAO[o]
    pe = gy - 4
    if i == 23:
        cola(img, PECAS['trono'], gx, pe + 6, 1.5 if o == 'p' else 1.7, luar=False)
        janela = [gx - 18, pe - 74, 36] if o == 'p' else [gx - 21, pe - 84, 42]
        luz(img, gx, pe - 50, 70, '#ffd978', .25)
    else:
        for folga, tom in [(9, PEDRA[1]), (7, PEDRA[4]), (4, OURO2), (2, OURO)]:
            d.ellipse([gx - 15 - folga, pe - 62 - folga, gx + 15 + folga, pe - 32 + folga], fill=rgb(tom))
            d.rectangle([gx - 15 - folga, pe - 47, gx + 15 + folga, pe + folga // 2], fill=rgb(tom))
        d.ellipse([gx - 15, pe - 62, gx + 14, pe - 33], fill=rgb('#06140d'))
        d.rectangle([gx - 15, pe - 47, gx + 14, pe], fill=rgb('#06140d'))
        janela = [gx - 14, pe - 58, 28]
        luz(img, gx, pe - 34, 50, '#4dff63', .25)
    estrada(img, o, i, tapete=True)
    # colunas em fila, das mais distantes às de perto
    nomes = [['coluna'], ['estante', 'estante', 'coluna'], ['bancada', 'coluna'], ['coluna', 'guardiao']][i % 4]
    r = random.Random(i)
    fileira = [(hz + 26, .75, 44), (hz + 74, 1, 30), (hz + 132, 1.25, 22), (hz + 205, 1.5, 14)]
    xs = lambda y, m: [m, w - m] if o == 'p' else [m + 20, 160 + m, 320 - m, 620 - m]
    for k, (y, esc, margem) in enumerate(fileira):
        if y > h + 40:
            continue
        for j, x in enumerate(xs(y, margem)):
            if any(math.hypot(x - a, y - b) < 24 for a, b in suave(ESTRADAS[o])):
                continue
            nome = nomes[(k + j) % len(nomes)]
            cola(img, PECAS[nome], x, min(y, h), esc if nome != 'coluna' else esc, espelha=j % 2 == 1)
            if nome == 'coluna':
                luz(img, x, y - 68 * esc, 18 * esc, '#4dff63', .5)
                ImageDraw.Draw(img).polygon([(x - 3, y - 68 * esc), (x, y - 68 * esc - 9 * esc), (x + 3, y - 68 * esc)], fill=rgb('#c8ffd0'))
            if nome == 'bancada':
                luz(img, x, y - 30 * esc, 22 * esc, '#4dff63', .25)
    for x in ([45, 135] if o == 'p' else [125, 255, 390]):   # estandartes e lustres
        d = ImageDraw.Draw(img)
        d.line([(x, 0), (x, 24)], fill=rgb(OURO2))
        d.rectangle([x - 12, 24, x + 12, 26], fill=rgb(OURO))
        for k in (-11, 0, 11):
            d.rectangle([x + k - 1, 19, x + k, 23], fill=rgb('#f4ecc0'))
            d.point((x + k - 1, 17), fill=rgb('#ffd978'))
            luz(img, x + k, 18, 9, '#ffd978', .5)
        luz(img, x, hz + 50, 34, '#ffd978', .25, .4)
    return img, dict(casas=[], moinhos=[], lampioes=[], janela=janela)

def mistura_hex(a, b, t):
    return '#%02x%02x%02x' % mistura(a, b, t)[:3]

def vinheta(img):
    """escurece as bordas para o olhar ir ao castelo"""
    w, h = img.size
    for y in range(h):
        for x in range(w):
            d = math.hypot((x - w / 2) / (w / 2), (y - h * .52) / (h * .62))
            if d > .82:
                pontilha(img, x, y, '#020509', min(.75, (d - .82) * 1.1))

def gerar():
    DESTINO.mkdir(parents=True, exist_ok=True)
    dados = dict(estradas=ESTRADAS, cenas={})
    for o in ('p', 'l'):
        for i in range(24):
            img, extra = (cena_dentro if i >= 20 else cena_fora)(i, o)
            vinheta(img)
            if i < 20:
                gx, pe = PORTAO[o][0], PORTAO[o][1] + 6
                e = 1 if o == 'p' else 1.25
                extra['janela'] = [round(gx - 14 * e), round(pe - 81 * e), round(28 * e)]
            img.convert('RGB').quantize(colors=128, method=Image.MEDIANCUT, dither=Image.NONE).save(DESTINO / f'cena{i}-{o}.png', optimize=True)
            dados['cenas'][f'{i}-{o}'] = extra
    for nome in ('lua', 'lua-cheia', 'nuvem', 'pas'):
        PECAS[nome].save(DESTINO / f'{nome}.png', optimize=True)
    (DESTINO / 'dados.json').write_text(json.dumps(dados, separators=(',', ':')))

gerar()
