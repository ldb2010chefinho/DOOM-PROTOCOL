const { chromium } = require('playwright'); const fs=require('fs');
const path=require('path'); const meta = JSON.parse(fs.readFileSync(path.join(__dirname,'esperado.json'),'utf8'));
const sem=t=>(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const S=process.env.E2E_SHOTS||require('os').tmpdir();
const U=process.env.E2E_URL||'http://localhost:4173/DOOM-PROTOCOL/';
(async()=>{
  const b=await chromium.launch();
  const errs=[];
  const ok=(n,c,x='')=>console.log((c?'PASS':'FAIL')+'  '+n+(x?'  '+x:''));
  const fonte=fs.readFileSync(path.join(__dirname,'../src/data/quiz.ts'),'utf8');
  const quiz=new Function('return '+fonte.slice(fonte.indexOf('= {')+2).replace(/;\s*$/,''))();
  const nums=Object.keys(quiz);
  // cada parte tem navegador limpo (contexto próprio), então todas rodam ao mesmo tempo
  const parte=async(nome,fn)=>{
    const ctx=await b.newContext({viewport:{width:1280,height:900}});
    // a tela de chegada do dia já foi vista: o teste dela limpa a marca
    if(nome!=='chegada') await ctx.addInitScript(()=>{const d=new Date(), z=n=>String(n).padStart(2,'0'); localStorage.setItem('doomProtocol.chegada.v1', `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`);});
    const p=await ctx.newPage();
    p.on('pageerror',e=>errs.push('PAGEERR '+e.message)); p.on('console',m=>{ if(m.type()==='error'&&!/ERR_|net::|Failed to load resource/.test(m.text())) errs.push('CONSOLE '+m.text()); });
    // as alternativas são embaralhadas: clica pelo texto. erradas = quantas responder errado
    const um=async alvo=>{ await p.locator('.quiz-card .quiz-option').filter({has:p.getByText(alvo,{exact:true})}).click(); await p.click('.quiz-card .quiz-submit-btn'); };
    const responder=async(mod,erradas=0)=>{ for(let q=0;q<quiz[mod].length;q++){ const x=quiz[mod][q];
      await um(x.options[q<erradas?(x.correct+1)%4:x.correct]); } };
    try { await fn(p,responder,ctx); } catch(e){ ok('parte '+nome+' terminou',false,e.message.slice(0,300)); process.exitCode=1; }
    await ctx.close(); };
  await Promise.all([
  parte('chegada',async p=>{
  await p.goto(U); await p.waitForTimeout(900);
  ok('primeira visita: apresentação em 3 passos', (await p.locator('dialog.chegada[open] .chegada-pontos i').count())===3);
  await p.click('.chegada-ir'); await p.click('.chegada-ir'); await p.click('.chegada-ir');
  ok('começar fecha a apresentação', (await p.locator('dialog.chegada[open]').count())===0);
  await p.reload(); await p.waitForTimeout(900);
  ok('no mesmo dia a chegada não repete', (await p.locator('dialog.chegada').count())===0);
  await p.evaluate(()=>localStorage.setItem('doomProtocol.chegada.v1','2000-01-01')); await p.reload(); await p.waitForTimeout(900);
  ok('outro dia: resumo curto com o próximo passo', (await p.textContent('dialog.chegada[open]')).includes('Os três pilares'));
  await p.keyboard.press('Escape'); ok('Esc fecha o resumo', (await p.locator('dialog.chegada[open]').count())===0);
  }),
  parte('home',async p=>{
  await p.goto(U); await p.waitForTimeout(2800);
  ok('home: Doom na janela do castelo', (await p.locator('.doom-janela image').count())===1);
  await p.goto(U+'#/trilhas'); await p.waitForTimeout(500);
  ok('trilhas: 24 cards de módulo', (await p.locator('.module-card').count())===24);
  ok('trilhas: ilustrações das 4 trilhas carregadas', await p.evaluate(()=>[...document.querySelectorAll('.trilha img')].filter(i=>i.naturalWidth>0).length===4));
  await p.goto(U+'#/'); await p.waitForTimeout(400);
  // missão diária: 3 perguntas, sequência de 1 dia e nada se perde ao recarregar
  await p.goto(U+'#/missao'); await p.waitForTimeout(300);
  await p.click('.missao .quiz-submit-btn');
  for(let i=0;i<3;i++){ await p.locator('.missao .quiz-option').first().click(); await p.locator('.missao .quiz-submit-btn').click(); }
  ok('missão diária: cumprida e sequência de 1 dia', /3\/3/.test(await p.textContent('.tarefas')) && await p.evaluate(()=>JSON.parse(localStorage.getItem('doomProtocol.diario.v1')).ofensiva===1));
  await p.reload(); await p.waitForTimeout(800);
  ok('missão diária: persiste após recarregar', /de 3 hoje/.test(await p.textContent('.missao-card')));
  await p.evaluate(()=>localStorage.clear()); await p.reload(); await p.waitForTimeout(800);
  ok('home: sidebar 25 links', (await p.locator('.sidebar-nav a').count())===25);
  ok('home: rank Súdito', sem(await p.textContent('.clearance-rank .titulo-nome'))==='sudito');
  await p.goto(U+'#/glossario'); await p.waitForTimeout(500);
  ok('glossário com tabela', (await p.locator('#resumo table tr').count())>10);
  await p.goto(U); await p.waitForTimeout(500);
  await p.screenshot({path:S+'/r_home.png'});
  }),
  parte('recompensas',async p=>{
  const ls=(o)=>p.evaluate(o=>{localStorage.clear();for(const [k,v] of Object.entries(o)) localStorage.setItem('doomProtocol.'+k+'.v1',JSON.stringify(v));},o);
  const premios=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('doomProtocol.premios.v1')||'{}'));
  const dia=n=>p.evaluate(n=>{const d=new Date();d.setDate(d.getDate()-n);return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')},n);
  const abrir=async r=>{ await p.goto(U+'#/'+r); await p.reload(); await p.waitForTimeout(500); };
  // responde certo, olhando o enunciado
  const certas=Object.fromEntries([...Object.values(quiz).flat()].map(x=>[x.q,x.options[x.correct]]));
  await abrir(''); ok('iniciante não vê francos nem baú', (await p.locator('.hoje-francos,.missao-bau,.inicio-missao').count())===0);
  await abrir('licao/01-1'); await p.click('.licao-acoes .btn-primary');
  for(const alvo of ['Disponibilidade','Confidencialidade','Comparar o hash SHA-256']){ await p.locator('.quiz-option').filter({hasText:alvo}).click(); await p.click('.quiz-submit-btn'); }
  const r=await p.textContent('.recompensa'); ok('primeira lição: +10 francos e o primeiro selo', /\+10 francos/.test(r)&&/Portões de Doomstadt/.test(r), r);
  await abrir('licao/01-1'); await p.click('.licao-acoes .btn-primary');
  for(let i=0;i<3;i++){ await p.locator('.quiz-option').first().click(); await p.click('.quiz-submit-btn'); }
  ok('refazer a lição não paga de novo', (await p.locator('.recompensa').count())===0 && (await p.locator('.licao-placar').count())===1);
  // baú: três tarefas do dia
  const hoje=await dia(0), qs=quiz['01'].slice(0,3).map(x=>x.q);
  await ls({licoes:{'01-1':true},diario:{dia:hoje,ids:qs,escolhas:[],checkpoint:true,ofensiva:6,ultimoCumprido:await dia(1)}});
  await abrir(''); ok('Início mostra a missão 1/3', /1\/3/.test(await p.textContent('.inicio-missao')));
  await p.click('.inicio-missao'); await p.waitForTimeout(300); ok('baú aparece depois da primeira lição', /abrem o baú/.test(await p.textContent('.missao-bau')));
  await p.click('.missao .quiz-submit-btn');
  for(const q of qs){ await p.locator('.missao .quiz-option').filter({has:p.getByText(certas[q],{exact:true})}).click(); await p.locator('.missao .quiz-submit-btn').click(); }
  const pr=await premios(); ok('missão completa abre o baú e o 7º dia dá uma folga', pr['bau:'+hoje]===25&&pr['missao:'+hoje]===10&&pr['folga-ganha:'+hoje]===1, JSON.stringify(pr));
  ok('resultado soma 35 francos e o selo da sequência', /\+35 francos/.test(await p.textContent('.recompensa'))&&/Patrulha dos robôs/.test(await p.textContent('.recompensa')));
  await abrir(''); ok('Início mostra 45 francos', /45 francos/.test(await p.textContent('.hoje-francos')));
  // folga segura um dia de falta, mas não dois
  const diario=async n=>({dia:await dia(n),escolhas:[],checkpoint:false,ofensiva:9,ultimoCumprido:await dia(n)});
  await ls({diario:await diario(2),premios:{'folga-ganha:2020-01-01':1}}); await abrir('');
  ok('folga segura a sequência', /9 dias/.test(await p.textContent('.hoje-seq')) && (await premios())['folga-usada:'+await dia(1)]===-1);
  await ls({diario:await diario(2)}); await abrir(''); ok('sem folga, a sequência zera', /0 dias/.test(await p.textContent('.hoje-seq')));
  await ls({diario:await diario(3),premios:{'folga-ganha:2020-01-01':1}}); await abrir(''); ok('uma folga não cobre dois dias', /0 dias/.test(await p.textContent('.hoje-seq')) && Object.keys(await premios()).length===1);
  await ls({aprovados:{'01':true,'02':true,'03':true,'04':true},licoes:{'01-1':true}}); await abrir('perfil');
  ok('perfil: quem já estudava recebe francos e selos', /130/.test(await p.textContent('.perfil-numeros')) && (await p.locator('.selos .ganho').count())===3 && (await p.locator('.selos li').count())===9);
  }),
  parte('glossário',async p=>{
  const abrir=async(o,r)=>{ await p.goto(U); await p.evaluate(o=>{localStorage.clear();for(const [k,v] of Object.entries(o)) localStorage.setItem('doomProtocol.'+k+'.v1',JSON.stringify(v));},o); await p.goto(U+'#/'+r); await p.reload(); await p.waitForTimeout(500); };
  await abrir({},'glossario'); ok('glossário começa selado', (await p.locator('.glossario tr.selado').count())===21 && !/Remote Code/.test(await p.textContent('#resumo')));
  await abrir({licoes:{'01-1':true}},'glossario'); ok('a lição abre o termo dela', (await p.locator('.glossario tr.aberto').count())===1 && /Confidencialidade/.test(await p.textContent('#resumo')));
  await abrir({aprovados:{'07':true}},'glossario'); ok('a prova abre os termos do módulo', /Remote Code Execution/.test(await p.textContent('#resumo')) && (await p.locator('.glossario tr.aberto').count())===5);
  await p.evaluate(()=>sessionStorage.clear()); await p.goto(U+'#/'); await p.waitForTimeout(500); await p.click('.mapa-chamar'); ok('tocar no robô chama o Doom', (await p.locator('.doom-magica').count())===1);
  }),
  parte('módulos',async(p,_r,ctx)=>{
  // todos os módulos: nº de cards e quiz batem com o original
  let bad=[];
  for(const n of nums){ await p.goto(U+'#/modulo/'+n); await p.waitForTimeout(150);
    const r=await p.evaluate(()=>({cards:document.querySelectorAll('.card:not(.quiz-card)').length, quiz:+document.querySelector('.quiz-card')?.dataset.total, h2:document.querySelector('.section-header h2')?.textContent}));
    if(r.cards!==meta['mod'+n].cards || r.quiz!==5 || sem(r.h2)!==sem(meta['mod'+n].titulo)) bad.push([n,r]); }
  ok('24 módulos: cards, quiz (5 perguntas) e título conferem', bad.length===0, JSON.stringify(bad));

  // toda lição dos caminhos abre, tem texto e pelo menos 3 perguntas
  await p.goto(U+'#/trilhas'); await p.waitForTimeout(500);
  const rotas=await p.$$eval('.caminho a[href*="/licao/"]',a=>a.map(x=>x.getAttribute('href')));
  const ruins=[]; for(const r of rotas){ await p.goto(U+r); await p.waitForTimeout(40);
    if((await p.locator('.licao-texto').count())!==1 || !/Responder [3-5] perguntas/.test(await p.textContent('.licao-acoes .btn-primary')) || await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) ruins.push(r); }
  ok('todas as lições abrem: '+rotas.length, rotas.length===82 && ruins.length===0, JSON.stringify(ruins));
  ok('só o caminho do módulo da vez começa aberto', (await p.goto(U+'#/trilhas'), await p.waitForTimeout(400), await p.locator('.caminho-caixa[open]').count())===1);
  await p.goto(U+'#/modulo/07'); await p.waitForTimeout(500);
  ok('módulo: índice, objetivos, exercícios e dica escondida', (await p.locator('.indice button').count())>=7 && (await p.locator('.bloco.objetivos').count())===1 && !(await p.locator('.bloco details p').first().isVisible()));
  ok('código longo começa recolhido e abre', (await p.locator('details.codigo-longo').count())>0 && !(await p.locator('details.codigo-longo pre').first().isVisible()));
  await p.locator('details.codigo-longo summary').first().click();
  ok('código abre ao tocar', await p.locator('details.codigo-longo pre').first().isVisible());
  await p.locator('.indice button').last().click(); await p.waitForTimeout(900);
  ok('índice rola até a seção', await p.evaluate(()=>window.scrollY>500));
  // realce de código e botão de copiar
  await p.goto(U+'#/modulo/06'); await p.waitForTimeout(400);
  ok('mod06: código com realce (hljs) e botão copiar', (await p.locator('pre code.hljs').count())>0 && (await p.locator('.copy-btn').count())>0, 'pre='+await p.locator('pre').count()+' hljs='+await p.locator('pre code.hljs').count());
  }),
  parte('quiz e busca',async(p,responder)=>{
  // navegação + quiz
  await p.goto(U); await p.waitForTimeout(500);
  ok('primeira visita já mostra a lição 1, sem propaganda', (await p.textContent('.no.atual .no-nome'))==='Os três pilares' && !/começar do zero|de graça/i.test(await p.textContent('main')));
  await p.click('.no.atual'); await p.waitForTimeout(400);
  ok('o botão principal abre a primeira lição', p.url().endsWith('#/licao/01-1'));
  await p.click('.licao-acoes .btn-primary');
  // erra a primeira de propósito e acerta o resto
  await p.locator('.quiz-option').filter({hasText:'Confidencialidade'}).click();
  ok('correção na hora, com explicação', (await p.locator('.quiz-option.wrong').count())===1 && /Ainda não/.test(await p.textContent('.quiz-explain')));
  await p.click('.quiz-submit-btn');
  for(const alvo of ['Confidencialidade','Comparar o hash SHA-256']){ await p.locator('.quiz-option').filter({hasText:alvo}).click(); await p.click('.quiz-submit-btn'); }
  ok('lição: placar e erro para revisar', /acertou 2 de 3/.test(await p.textContent('.licao-placar')) && (await p.locator('.revisar li').count())===1);
  ok('lição vale para a sequência', await p.evaluate(()=>{const d=JSON.parse(localStorage.getItem('doomProtocol.diario.v1'));return d.ofensiva===1&&d.checkpoint}));
  ok('erro entra na revisão', await p.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('doomProtocol.revisao.v1'))).length===1));
  await p.click('.quiz-proxima'); ok('próxima é a lição 2', p.url().endsWith('#/licao/01-2'));
  await p.goto(U); await p.waitForTimeout(600);
  ok('início: lição 2 é a próxima, caminho marcado', /LGPD/.test(await p.textContent('.no.atual')) && (await p.locator('.no.feita').count())===1 && (await p.locator('.no').count())===6);
  await p.goto(U+'#/perfil'); await p.waitForTimeout(400);
  ok('perfil conta a lição feita', /1\/82/.test(await p.textContent('.perfil-numeros')));
  const [baixado]=await Promise.all([p.waitForEvent('download'), p.click('.backup button')]);
  const arq=S+'/progresso.json'; await baixado.saveAs(arq);
  await p.evaluate(()=>localStorage.clear()); await p.reload(); await p.waitForTimeout(500);
  p.once('dialog',d=>d.accept()); await p.setInputFiles('.backup input',arq); await p.waitForTimeout(900);
  ok('exportar e importar trazem o progresso de volta', (await p.evaluate(()=>localStorage.getItem('doomProtocol.licoes.v1')))==='{"01-1":true}');
  await p.setInputFiles('.backup input',{name:'x.json',mimeType:'application/json',buffer:Buffer.from('{"oi":1}')}); await p.waitForTimeout(300);
  ok('arquivo estranho é recusado', /não é um progresso/.test(await p.textContent('.backup [role=alert]')));
  await p.goto(U+'#/modulo/01'); await p.waitForTimeout(400);
  ok('sidebar: módulo 01 ativo', /1 · Fundamentos/.test(await p.textContent('.sidebar-nav a.active')));
  const respostas = await p.evaluate(()=>1);
  ok('sem responder, não avança', await p.locator('.quiz-card .quiz-submit-btn').isDisabled());
  await responder('01'); await p.waitForTimeout(300);
  const res=await p.textContent('.quiz-result');
  ok('quiz 5/5 libera o acesso', /5\/5/.test(res)&&/liberado/.test(res), res);
  ok('passar no quiz conclui o módulo (1/24)', (await p.textContent('.overall-progress-label span:last-child'))==='1/24');
  ok('comemoração aparece dentro do resultado, sem nada flutuando', (await p.locator('.quiz-card .quiz-fim .doom-chamada').count())===1 && (await p.locator('.aparicao, .celebration-banner').count())===0);
  await p.locator('.quiz-fim').screenshot({path:S+'/r_fim.png'});
  ok('botão "Próxima lição"', /Próxima lição: LGPD|Próxima lição: As peças/.test(await p.textContent('.quiz-proxima')));
  await p.click('.quiz-proxima'); ok('leva ao próximo passo sem passar pelo 01L', /#\/licao\/02-1$/.test(p.url()), p.url());
  await p.goto(U); await p.waitForTimeout(500);
  ok('quem volta vê o próximo passo', /LGPD|As peças/.test(await p.textContent('.no.atual')));
  await p.goto(U+'#/modulo/01'); await p.waitForTimeout(400);
  ok('botão do módulo mostra Lido', /Lido/.test(await p.textContent('.mark-complete-btn')));
  const ls=await p.evaluate(()=>[localStorage.getItem('doomProtocol.progressoModulos.v1'),localStorage.getItem('doomProtocol.quizAnswers.v1')]);
  ok('localStorage com as mesmas chaves do site antigo', ls[0]==='{"01":true}' && ls[1].includes('"01":[0,2,0,0,0]'), JSON.stringify(ls));
  await p.reload(); await p.waitForTimeout(500);
  ok('persiste após recarregar', (await p.textContent('.overall-progress-label span:last-child'))==='1/24');

  // quiz reprovado
  await p.goto(U+'#/modulo/02'); await p.waitForTimeout(300);
  await responder('02',2); await p.waitForTimeout(200);
  ok('quiz errado: mostra "Refazer" e não conclui', (await p.locator('.quiz-retry-btn').count())===1 && (await p.textContent('.overall-progress-label span:last-child'))==='1/24');
  await p.click('.quiz-retry-btn'); await p.waitForTimeout(200);
  ok('refazer limpa as respostas', (await p.locator('.quiz-option.correct, .quiz-option.wrong').count())===0);

  // busca
  await p.keyboard.press('Control+k'); await p.waitForTimeout(200);
  ok('Ctrl+K abre a busca com foco no campo', await p.evaluate(()=>document.activeElement?.tagName==='INPUT' && !!document.querySelector('.search-overlay.open')));
  await p.keyboard.type('triad'); await p.waitForTimeout(300);
  const r1=await p.$$eval('.search-result-meta',e=>e.map(x=>x.textContent));
  ok('busca "triad" acha o módulo 01', r1.some(t=>/Fundamentos/.test(t)), JSON.stringify(r1.slice(0,2)));
  await p.keyboard.press('Enter'); await p.waitForTimeout(900);
  ok('Enter abre /modulo/01', p.url().endsWith('#/modulo/01'));
  ok('busca fechou', (await p.locator('.search-overlay.open').count())===0);
  await p.keyboard.press('Control+k'); await p.waitForTimeout(250); await p.keyboard.type('nmap'); await p.waitForTimeout(300);
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(900);
  ok('busca "nmap" leva a um módulo de pentest', /modulo\/0[89]|modulo\/1\d/.test(p.url()), p.url());
  await p.keyboard.press('Control+k'); await p.waitForTimeout(250); await p.keyboard.type('CVSS'); await p.waitForTimeout(300); await p.keyboard.press('Enter'); await p.waitForTimeout(900);
  ok('busca "CVSS" abre o glossário ou o módulo 18', /#\/(glossario|modulo\/18)$/.test(p.url()), p.url());
  await p.keyboard.press('Control+k'); await p.keyboard.press('Escape'); await p.waitForTimeout(150);
  ok('Esc fecha a busca', (await p.locator('.search-overlay.open').count())===0);

  // header: links
  await p.click('.nav-links a:has-text("Glossário")'); await p.waitForTimeout(300);
  ok('header "Glossário"', p.url().endsWith('#/glossario'));
  await p.click('.nav-links a:has-text("Trilhas")'); await p.waitForTimeout(1200);
  ok('header "Trilhas" abre a própria tela', p.url().endsWith('#/trilhas') && (await p.locator('.trilha').count())===4);
  // rota inválida
  await p.goto(U+'#/modulo/99'); await p.waitForTimeout(300); ok('módulo inexistente volta ao índice', p.url().endsWith('#/'));
  }),
  parte('celebração',async(p,responder)=>{
  // celebração (o menu lateral só existe nas páginas de módulo)
  await p.goto(U+'#/modulo/01'); await p.waitForTimeout(300);
  for(const n of nums){ const chk=p.locator(`.sidebar-item:has(a[href$="/modulo/${n}"]) .mod-check`); if(!(await chk.evaluate(e=>e.classList.contains('done')))) await chk.click(); }
  await p.waitForTimeout(300);
  ok('marcar tudo como lido não dá o título', sem(await p.textContent('.clearance-rank .titulo-nome'))==='sudito');
  await p.evaluate(resto=>localStorage.setItem('doomProtocol.aprovados.v1',JSON.stringify(Object.fromEntries(resto.map(n=>[n,true])))), nums.filter(n=>n!=='01'));
  await p.reload(); await p.goto(U+'#/modulo/01'); await p.waitForTimeout(500);
  if(await p.locator('.quiz-retry-btn').count()) await p.click('.quiz-retry-btn');
  await responder('01'); await p.waitForTimeout(500);
  ok('24/24: rank Mestre de Latvéria', sem(await p.textContent('.clearance-rank .titulo-nome'))==='mestre de latveria');
  await p.screenshot({path:S+'/r_trono.png'});
  ok('24/24: Doom com bruxaria no resultado', (await p.locator('.quiz-fim .doom-magia').count())===1);
  // reset
  p.once('dialog',d=>d.accept()); await p.click('.reset-progress-btn'); await p.waitForTimeout(300);
  ok('reset zera tudo (0/24 + storage limpo)', (await p.textContent('.overall-progress-label span:last-child'))==='0/24' && (await p.evaluate(()=>localStorage.getItem('doomProtocol.progressoModulos.v1')))===null);
  }),
  parte('celular',async m=>{ await m.setViewportSize({width:390,height:800}); await m.goto(U); await m.waitForTimeout(600);
  ok('mobile: menu fechado de início', (await m.locator('.sidebar.open').count())===0);
  await m.click('.menu-toggle'); await m.waitForTimeout(300);
  ok('mobile: hambúrguer abre a sidebar', (await m.locator('.sidebar.open').count())===1);
  await m.click('.sidebar-nav a:has-text("3 · Sistemas")');
  // espera o que se quer ver, não um tempo fixo: com a máquina carregada 400 ms às vezes não bastavam
  await m.waitForFunction(()=>location.hash==='#/modulo/03' && !document.querySelector('.sidebar.open'),null,{timeout:5000}).catch(()=>{});
  ok('mobile: navegar fecha o menu', (await m.locator('.sidebar.open').count())===0 && m.url().endsWith('/modulo/03'), m.url());
  ok('nenhum código como 01L ou 14R na tela', !(await m.evaluate(()=>/\b\d\d[A-Z]\b/.test(document.body.innerText))));
  await m.goto(U); await m.waitForTimeout(500);
  const b=await m.evaluate(()=>{const r=document.querySelector('.no.atual').getBoundingClientRect(), n=document.querySelector('.barra-baixo').getBoundingClientRect();return {livre:r.bottom<n.top,itens:document.querySelectorAll('.barra-baixo a,.barra-baixo button').length};});
  ok('mobile: barra com 5 destinos não cobre o botão principal', b.livre && b.itens===5, JSON.stringify(b));
  await m.screenshot({path:S+'/r_mobile.png'});
  // celular: módulo em partes, com anterior e próxima, e prova direta
  ok('mobile: Início quase sem rolagem', (await m.evaluate(()=>document.documentElement.scrollHeight))<1100, String(await m.evaluate(()=>document.documentElement.scrollHeight)));
  await m.goto(U+'#/modulo/01'); await m.waitForTimeout(400);
  const visiveis=()=>m.evaluate(()=>[...document.querySelectorAll('main h3')].filter(h=>h.offsetParent).map(h=>h.textContent));
  const p1=await visiveis(); await m.click('.passador .btn-primary'); await m.waitForTimeout(300); const p2=await visiveis();
  ok('mobile: módulo mostra uma parte por vez', p1.length>=1 && p2.length>=1 && p1[0]!==p2[0] && /Parte 2 de/.test(await m.textContent('.parte-atual')), JSON.stringify([p1,p2]));
  await m.waitForFunction(()=>scrollY===0,null,{timeout:5000}).catch(()=>{}); // a rolagem é suave
  ok('mobile: a nova parte começa no topo', (await m.evaluate(()=>scrollY))===0);
  await m.reload(); await m.waitForTimeout(400); ok('mobile: recarregar mantém a parte', (await visiveis())[0]===p2[0]);
  await m.click('.passador button:has-text("Anterior")'); await m.waitForTimeout(200); ok('mobile: Anterior volta', (await visiveis())[0]===p1[0]);
  await m.goto(U+'#/modulo/01?parte=prova'); await m.waitForTimeout(400);
  ok('mobile: a prova abre direto', await m.locator('.quiz-card .quiz-option').first().isVisible() && (await visiveis()).length===1);
  await m.click('.search-trigger'); await m.keyboard.type('triad'); await m.waitForTimeout(300); await m.keyboard.press('Enter'); await m.waitForTimeout(900);
  ok('mobile: a busca abre a parte certa', await m.evaluate(()=>!![...document.querySelectorAll('main .card')].find(c=>c.offsetParent&&/tr[ií]ad/i.test(c.textContent))), m.url());
  await m.goto(U+'#/licao/01-1'); await m.waitForTimeout(400);
  ok('mobile: botão da lição sempre à vista', await m.evaluate(()=>{const r=document.querySelector('.licao-principal .btn-primary').getBoundingClientRect();return r.bottom<=innerHeight&&r.top>0}));
  const largos=[]; for(const w of [375,769,1024,1151]){ await m.setViewportSize({width:w,height:800}); await m.waitForTimeout(80); if(await m.evaluate(()=>document.querySelector('header').scrollWidth>innerWidth)) largos.push(w); }
  ok('cabeçalho cabe do celular ao computador', largos.length===0, JSON.stringify(largos));
  }),
  ]);
  console.log('ERROS DE JS:', errs.length?errs:'nenhum'); await b.close();
})();
