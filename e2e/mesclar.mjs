// node --experimental-strip-types e2e/mesclar.mjs
import { mesclar } from '../src/lib/mesclar.ts';
let ruim = 0;
const j = JSON.stringify, ord = (v) => j(v && !Array.isArray(v) && typeof v === 'object' ? Object.fromEntries(Object.entries(v).sort()) : v);
function ok(nome, campo, base, local, nuvem, quero) {
  const p = (v) => (v === undefined ? {} : { [campo]: j(v) });
  const deu = mesclar(p(base), p(local), p(nuvem))[campo];
  const certo = ord(deu && JSON.parse(deu)) === ord(quero);
  if (!certo) ruim++;
  console.log(certo ? 'PASS' : 'FAIL', nome, certo ? '' : deu);
}
ok('primeiro login soma os dois', 'licoes', undefined, { a: true }, { b: true }, { a: true, b: true });
ok('desmarcar aqui vale na nuvem', 'progressoModulos', { '01': true }, { '01': false }, { '01': true }, { '01': false });
ok('desmarcar lá vale aqui', 'progressoModulos', { '01': true }, { '01': true }, { '01': false }, { '01': false });
ok('zerar aqui apaga lá e mantém o que é novo lá', 'licoes', { a: true, b: true }, undefined, { a: true, b: true, c: true }, { c: true });
ok('zerar tudo não ressuscita', 'licoes', { a: true }, undefined, { a: true }, undefined);
ok('aparelho novo recebe tudo', 'aprovados', undefined, undefined, { '01': true }, { '01': true });
ok('desafios da máquina continuam lista', 'maquina', undefined, ['x'], ['y'], ['x', 'y']);
ok('quiz: fica o mais respondido', 'quizAnswers', undefined, { '01': [1, null] }, { '01': [1, 2] }, { '01': [1, 2] });
ok('revisão: acerto aqui tira da fila', 'revisao', { q: { n: 2, dia: '2026-01-01' } }, undefined, { q: { n: 2, dia: '2026-01-01' } }, undefined);
ok('prêmios dos dois aparelhos se somam sem duplicar', 'premios', undefined, { 'bau:1': 25, 'selo:a': 0 }, { 'bau:1': 25, 'bau:2': 25 }, { 'bau:1': 25, 'bau:2': 25, 'selo:a': 0 });
const d = (dia, ofensiva, escolhas = [], checkpoint = false) => ({ dia, escolhas, checkpoint, ofensiva, ultimoCumprido: dia });
ok('sequência: PC 3 dias + celular no 4º = 4', 'diario', undefined, d('2026-03-03', 3), d('2026-03-04', 1), d('2026-03-04', 4));
ok('sequência: dias repetidos não contam em dobro', 'diario', undefined, d('2026-03-04', 4), d('2026-03-04', 2), d('2026-03-04', 4));
ok('sequência: com buraco não soma', 'diario', undefined, d('2026-03-01', 5), d('2026-03-04', 1), d('2026-03-04', 1));
ok('sequência: virada do mês', 'diario', undefined, d('2026-02-28', 2), d('2026-03-01', 1), d('2026-03-01', 3));
ok('mesmo dia: mais respostas e tarefa concluída', 'diario', undefined, d('2026-03-04', 1, [1, 2], false), d('2026-03-04', 1, [1], true), { ...d('2026-03-04', 1, [1, 2], true) });
const lixo = mesclar({}, { licoes: '{"a":true}' }, { licoes: 'não é json' });
if (lixo.licoes !== '{"a":true}') { ruim++; console.log('FAIL dado estragado'); } else console.log('PASS dado estragado na nuvem não apaga o aparelho');
process.exit(ruim ? 1 : 0);
