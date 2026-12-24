// Liga a máquina virtual, resolve um desafio e confere em tela de PC e de celular.
const { chromium } = require('playwright');
const U = process.env.E2E_URL || 'http://localhost:4173/DOOM-PROTOCOL/';

async function testar(b, nome, width, height) {
  const p = await b.newPage({ viewport: { width, height } });
  // a tela de chegada do dia já foi vista (o teste dela está em e2e.cjs)
  await p.addInitScript(() => { const d = new Date(), z = (n) => String(n).padStart(2, '0'); localStorage.setItem('doomProtocol.chegada.v1', `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`); });
  const erros = [];
  p.on('pageerror', (e) => erros.push(e.message));
  const ok = (t, c, x = '') => console.log((c ? 'PASS' : 'FAIL') + ` ${nome}: ${t} ${c ? '' : x}`);
  const linhas = () => p.textContent('.maquina-tela .xterm-rows');
  await p.goto(U);
  await p.locator('nav button:has-text("Máquina"):visible').click();
  await p.waitForSelector('.maquina-luz.ligada', { timeout: 60000 });
  await p.waitForFunction(() => document.querySelector('.maquina-tela .xterm-rows').textContent.includes('$'), null, { timeout: 30000 });
  await p.locator('.maquina-tela .xterm-screen').click();
  await p.keyboard.type('cat .segredo; stty size\n');
  await p.waitForTimeout(1500);
  ok('máquina liga e executa comandos', /DP\{arquivo_oculto\}/.test(await linhas()), await linhas());
  ok('terminal cabe na tela', await p.evaluate(() => document.querySelector('.maquina-tela .xterm-screen').getBoundingClientRect().right <= innerWidth));
  if (width < 860) {
    await p.locator('.maquina-teclas button:has-text("↑")').click(); // repete o último comando
    await p.keyboard.press('Enter');
    await p.waitForTimeout(800);
    ok('teclas extras chegam ao Linux', (await linhas()).split('cat .segredo').length > 2, await linhas());
    await p.locator('.maquina-abas button:has-text("Desafios")').click();
    ok('alterna para os desafios', !(await p.locator('.maquina-tela').isVisible()));
  }
  await p.keyboard.type('');
  const d = p.locator('.desafio').first();
  await d.locator('input').fill('errado');
  await d.locator('button').click();
  await p.waitForTimeout(300);
  ok('desafio recusa resposta errada', (await p.locator('.desafio.feito').count()) === 0);
  await d.locator('input').fill(' dp{arquivo_oculto} ');
  await d.locator('button').click();
  await p.waitForTimeout(300);
  ok('desafio aceita a resposta certa', (await p.locator('.desafio.feito').count()) === 1);
  await p.locator('.maquina-barra button:has-text("Fechar")').focus();
  await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Shift+Tab');
  ok('foco do teclado fica na janela', await p.evaluate(() => !!document.activeElement.closest('.maquina')));
  if (width >= 860) {
    await p.locator('.maquina-tela .xterm-screen').click();
    await p.keyboard.type('clear; cd; grep 200 soc/*; grep cifr incidente/*; grep Path phishing/*\n');
    await p.waitForTimeout(1500);
    const t = await linhas();
    ok('arquivos dos desafios novos existem', /backup\.zip/.test(t) && /financeiro/.test(t) && /latverla-seguro/.test(t), t);
  }
  await p.screenshot({ path: (process.env.E2E_SHOTS || '/tmp') + `/maquina-${nome}.png` });
  await p.locator('.maquina-barra button:has-text("Fechar")').click();
  ok('máquina fecha', (await p.locator('.maquina.aberta').count()) === 0);
  await p.reload();
  await p.locator('nav button:has-text("Máquina"):visible').click();
  ok('desafio resolvido continua salvo', (await p.locator('.desafio.feito').count()) === 1);
  console.log(`${nome}: erros de JS: ${erros.length ? erros.join(' | ') : 'nenhum'}`);
}

(async () => {
  const b = await chromium.launch();
  await Promise.all([testar(b, 'pc', 1280, 800), testar(b, 'celular', 390, 844)]);
  await b.close();
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
