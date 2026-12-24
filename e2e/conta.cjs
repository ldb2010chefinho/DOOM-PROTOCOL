// Precisa do emulador e do site com VITE_EMULADOR=1 (veja o README, seção Conta). Usa só o projeto falso demo-doom.
const { chromium } = require('playwright');
const U = process.env.E2E_URL || 'http://localhost:4323/DOOM-PROTOCOL/', S = process.env.E2E_SHOTS;
const K = (n) => `doomProtocol.${n}.v1`;
let ruim = 0;
const ok = (n, c, x) => { if (!c) ruim++; console.log(c ? 'PASS' : 'FAIL', n, c ? '' : x ?? ''); };
const DB = 'http://127.0.0.1:8085/v1/projects/demo-doom/databases/(default)/documents/progresso/';
(async () => {
  const b = await chromium.launch(); const erros = [];
  const aparelho = async (w, quem, dados = {}) => {
    const c = await b.newContext({ viewport: { width: w, height: 850 } });
    // a tela de chegada do dia já foi vista (o teste dela está em e2e.cjs)
    await c.addInitScript(() => { const d = new Date(), z = (n) => String(n).padStart(2, '0'); localStorage.setItem('doomProtocol.chegada.v1', `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`); });
    const p = await c.newPage();
    p.on('pageerror', (e) => erros.push(e.message));
    await p.goto(U); await p.evaluate(([d, q]) => { localStorage.setItem('emulador.quem', q); for (const [k, v] of Object.entries(d)) localStorage.setItem(k, v); }, [dados, quem]);
    await p.reload(); return p;
  };
  const ler = (p, n) => p.evaluate((k) => localStorage.getItem(k), K(n));
  const espera = async (p, f, a) => p.waitForFunction(f, a, { timeout: 12000 }).then(() => true, () => false);
  const tem = (p, n, t) => espera(p, ([k, x]) => (localStorage.getItem(k) ?? '').includes(x), [K(n), t]);
  const entrar = async (p) => { await p.goto(U + '#/conta'); await p.click('.conta .btn-primary:not([disabled])'); await p.waitForSelector('text=Progresso guardado na conta'); };

  const [pc, cel] = await Promise.all([aparelho(1440, 'ana', { [K('licoes')]: '{"01-1":true}' }), aparelho(375, 'ana', { [K('licoes')]: '{"02-1":true}' })]);
  ok('sem entrar, o Firebase não é baixado', !(await pc.evaluate(() => performance.getEntriesByType('resource').some((r) => /sdk-/.test(r.name)))));
  await pc.goto(U + '#/conta'); await cel.goto(U + '#/conta'); await cel.waitForTimeout(700);
  if (S) { await pc.screenshot({ path: S + '/c1.png' }); await cel.screenshot({ path: S + '/c2.png' }); }
  ok('conta cabe em 375 px', await cel.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await entrar(pc); await entrar(cel);
  ok('celular soma o que o PC fez', (await tem(cel, 'licoes', '01-1')) && (await tem(cel, 'licoes', '02-1')), await ler(cel, 'licoes'));
  if (S) await cel.screenshot({ path: S + '/c3.png' });
  await pc.goto(U + '#/'); ok('PC recebe o que o celular fez', await tem(pc, 'licoes', '02-1'), await ler(pc, 'licoes'));

  // lição de verdade no celular aparece no PC, sem interromper quem está em outra lição
  await pc.goto(U + '#/licao/03-1'); await cel.goto(U + '#/licao/01-2');
  await cel.click('.licao-acoes .btn-primary');
  for (let i = 0; i < 3; i++) { await cel.locator('.quiz-option').first().click(); await cel.locator('.quiz-submit-btn').click(); await cel.waitForTimeout(80); if (await cel.locator('.quiz-submit-btn').count()) await cel.locator('.quiz-submit-btn').click().catch(() => {}); await cel.waitForTimeout(80); }
  ok('lição concluída no celular', await tem(cel, 'licoes', '01-2'), await ler(cel, 'licoes'));
  await cel.waitForTimeout(6500);
  await pc.goto(U + '#/'); ok('e aparece no PC', await tem(pc, 'licoes', '01-2'), await ler(pc, 'licoes'));
  ok('a tela do PC mostra a lição feita', await espera(pc, () => !!document.querySelector('.curva a.feita[href$="/licao/01-2"]')));

  // sem internet: nada se perde e sobe depois
  await cel.context().setOffline(true);
  await cel.evaluate((k) => localStorage.setItem(k, JSON.stringify({ ...JSON.parse(localStorage.getItem(k)), '04-1': true })), K('licoes'));
  await cel.waitForTimeout(6000); ok('sem internet guarda no aparelho', (await ler(cel, 'licoes')).includes('04-1'));
  await cel.context().setOffline(false); await cel.waitForTimeout(3000);
  await pc.goto(U + '#/conta'); ok('sobe quando a internet volta', await tem(pc, 'licoes', '04-1'), await ler(pc, 'licoes'));

  // regras: outra pessoa e visitante não leem nem escrevem
  const login = async (q) => (await (await fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key=demo', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ requestUri: 'http://localhost', returnSecureToken: true, postBody: 'providerId=google.com&id_token=' + encodeURIComponent(JSON.stringify({ sub: q, email: q + '@exemplo.test' })) }) })).json());
  const [ana, beto] = [await login('ana'), await login('beto')];
  const pede = (uid, tk, corpo) => fetch(DB + uid, { method: corpo ? 'PATCH' : 'GET', headers: { ...(tk && { authorization: 'Bearer ' + tk }), 'content-type': 'application/json' }, body: corpo && JSON.stringify({ fields: corpo }) }).then((r) => r.status);
  ok('regra: a dona lê', (await pede(ana.localId, ana.idToken)) === 200);
  ok('regra: outra conta não lê', (await pede(ana.localId, beto.idToken)) === 403);
  ok('regra: visitante não lê', (await pede(ana.localId)) === 403);
  ok('regra: outra conta não escreve', (await pede(ana.localId, beto.idToken, { licoes: { stringValue: '{}' } })) === 403);
const grava = (uid, tk, fields) => fetch('http://127.0.0.1:8085/v1/projects/demo-doom/databases/(default)/documents:commit', { method: 'POST', headers: { authorization: 'Bearer ' + tk, 'content-type': 'application/json' }, body: JSON.stringify({ writes: [{ update: { name: `projects/demo-doom/databases/(default)/documents/progresso/${uid}`, fields }, updateTransforms: [{ fieldPath: 'atualizado', setToServerValue: 'REQUEST_TIME' }] }] }) }).then((r) => r.status);
  const bom = { licoes: { stringValue: '{}' } };
  ok('regra: o dono grava os campos conhecidos', (await grava(beto.localId, beto.idToken, bom)) === 200);
  ok('regra: campo desconhecido é recusado', (await grava(beto.localId, beto.idToken, { ...bom, qualquer: { stringValue: 'x' } })) === 403);
  ok('regra: tipo errado é recusado', (await grava(beto.localId, beto.idToken, { licoes: { integerValue: '1' } })) === 403);
  ok('regra: texto gigante é recusado', (await grava(beto.localId, beto.idToken, { licoes: { stringValue: 'x'.repeat(100001) } })) === 403);
  ok('regra: gravar no documento de outra pessoa é recusado', (await grava(ana.localId, beto.idToken, bom)) === 403);

  // sair limpa o aparelho; entrar de novo traz tudo; apagar remove da nuvem
  await pc.click('text=Sair deste aparelho'); await pc.waitForSelector('text=Entrar com o Google');
  ok('sair limpa este aparelho', (await ler(pc, 'licoes')) === null && (await ler(pc, 'conta')) === null);
  await entrar(pc); ok('entrar de novo traz tudo', await tem(pc, 'licoes', '04-1'));
  pc.on('dialog', (d) => d.accept());
  await pc.click('.conta-apagar'); await pc.waitForSelector('text=Conta apagada');
  ok('apagar tira da nuvem e mantém no aparelho', (await pede(ana.localId, ana.idToken)) !== 200 && (await ler(pc, 'licoes')).includes('04-1'));
  ok('sem erros de JS', erros.length === 0, erros.join('|'));
  await b.close(); process.exit(ruim ? 1 : 0);
})().catch((e) => { console.log('FAIL', e.message.slice(0, 400)); process.exit(1); });
