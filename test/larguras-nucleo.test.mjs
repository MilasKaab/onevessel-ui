// O núcleo das larguras móveis (js/larguras-nucleo.js, v3.43.0;
// implementacao.md, LM1 a LM15, 21/12): modelo, encaixe, travar, janela
// estreita, a regra da elástica, a volta à padrão, as teclas e a memória.
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  PASSO, PASSO_LONGO, PISO_DA_MINIMA, VERSAO_DAS_LARGURAS,
  acaoDaTecla, chaveDasLarguras, encaixar, filtrarLarguras, gravarLarguras, largurasDoGesto,
  largurasMudaram, lerLarguras, limitesDaColuna, maximaAbsoluta, modeloDasLarguras, ouvirLarguras,
  redimensionar, retratoDasLarguras, temDivisa, voltarAPadrao,
} from '../js/larguras-nucleo.js';

// A tabela do exemplo: Item elástica primeiro, e quatro colunas.
const MODELO = modeloDasLarguras([
  { id: 'item', elastica: true, minima: 160 },
  { id: 'categoria', padrao: 160 },
  { id: 'qtd', padrao: 96 },
  { id: 'local', padrao: 160 },
  { id: 'validade', padrao: 120, minima: 100 },
]);
const soma = (l) => Object.values(l).reduce((a, b) => a + b, 0);

function memoria(inicial = {}) {
  const dados = new Map(Object.entries(inicial));
  return {
    dados,
    getItem: (k) => (dados.has(k) ? dados.get(k) : null),
    setItem: (k, v) => { dados.set(k, String(v)); },
    removeItem: (k) => { dados.delete(k); },
  };
}
const bloqueado = {
  getItem() { throw new Error('SecurityError'); },
  setItem() { throw new Error('QuotaExceededError'); },
  removeItem() { throw new Error('SecurityError'); },
};

// ---------- modelo ----------

test('modelo: piso de 64 px na mínima, a do app se maior; padrão nunca abaixo da mínima', () => {
  const m = modeloDasLarguras([
    { id: 'a', elastica: true },
    { id: 'b', padrao: 80, minima: 20 },
    { id: 'c', padrao: 50, minima: 140 },
    { id: 'caixa', padrao: 44, fixa: true },
  ]);
  assert.equal(PISO_DA_MINIMA, 64);
  assert.deepEqual(m.map((c) => [c.id, c.padrao, c.minima, c.elastica, c.fixa]), [
    ['a', 0, 64, true, false],
    ['b', 80, 64, false, false],
    ['c', 140, 140, false, false],
    ['caixa', 44, 44, false, true],
  ]);
  assert.ok(Object.isFrozen(m) && Object.isFrozen(m[0]));
});

test('modelo: recusa id repetido ou vazio, sem elástica, duas elásticas e coluna sem padrão', () => {
  assert.throws(() => modeloDasLarguras([{ id: 'a', elastica: true }, { id: 'a', padrao: 80 }]), /repetido/);
  assert.throws(() => modeloDasLarguras([{ id: '', elastica: true }]), /sem id/);
  assert.throws(() => modeloDasLarguras([{ id: 'a', padrao: 80 }]), /elástica/);
  assert.throws(() => modeloDasLarguras([{ id: 'a', elastica: true }, { id: 'b', elastica: true }]), /elástica/);
  assert.throws(() => modeloDasLarguras([{ id: 'a', elastica: true }, { id: 'b' }]), /padrão/);
  assert.throws(() => modeloDasLarguras([{ id: 'a', elastica: true }, { id: 'b', fixa: true }]), /padrão/);
});

// ---------- encaixe ----------

test('encaixe: as padrões e a sobra na elástica; a soma é a tabela', () => {
  const { larguras, estreita } = encaixar(MODELO, {}, 1000);
  assert.deepEqual(larguras, { item: 464, categoria: 160, qtd: 96, local: 160, validade: 120 });
  assert.equal(estreita, false);
  assert.equal(soma(larguras), 1000);
  assert.deepEqual(Object.keys(larguras), ['item', 'categoria', 'qtd', 'local', 'validade'], 'na ordem da tabela');
});

test('encaixe: a do usuário vence a padrão, presa à mínima', () => {
  const { larguras } = encaixar(MODELO, { categoria: 240, qtd: 10 }, 1000);
  assert.equal(larguras.categoria, 240);
  assert.equal(larguras.qtd, 64);
  assert.equal(soma(larguras), 1000);
});

test('encaixe: coluna escondida não conta, e a guardada dela fica', () => {
  const usuario = { local: 300 };
  const { larguras } = encaixar(MODELO, usuario, 900, ['local']);
  assert.equal('local' in larguras, false);
  assert.equal(larguras.item, 900 - 160 - 96 - 120);
  assert.deepEqual(usuario, { local: 300 });
});

test('encaixe: coluna fixa (caixa, ações) fica na padrão e entra na soma', () => {
  const m = modeloDasLarguras([{ id: 'caixa', padrao: 44, fixa: true }, { id: 'nome', elastica: true }, { id: 'b', padrao: 120 }, { id: 'acoes', padrao: 48, fixa: true }]);
  const { larguras } = encaixar(m, { caixa: 300, acoes: 300 }, 800);
  assert.deepEqual(larguras, { caixa: 44, nome: 588, b: 120, acoes: 48 });
});

test('janela estreita: a elástica vai à mínima, as outras encolhem na proporção até as mínimas, sem gravar', () => {
  const usuario = Object.freeze({ categoria: 300 });
  // 160 (item) + 300 + 96 + 160 + 120 = 836; numa tabela de 700 não cabe.
  const { larguras, estreita } = encaixar(MODELO, usuario, 700);
  assert.equal(estreita, true);
  assert.equal(larguras.item, 160);
  assert.equal(soma(larguras), 700);
  // 540 para 676 desejados: fator ~0,799; a Qtd cairia a 76,7 e fica (>=64).
  assert.ok(larguras.categoria < 300 && larguras.categoria > 230);
  assert.ok(larguras.qtd >= 64 && larguras.validade >= 100);
  assert.ok(Math.abs(larguras.categoria / 300 - larguras.local / 160) < 0.02, 'na proporção');
  assert.deepEqual(usuario, { categoria: 300 }, 'não grava');
});

test('janela estreita: quem chega à mínima para nela, e o resto reparte o que falta', () => {
  const { larguras } = encaixar(MODELO, {}, 560);
  // espaço das comuns: 560 − 160 = 400 para 536 desejados.
  assert.equal(larguras.item, 160);
  assert.equal(larguras.validade, 100, 'a mínima da Validade (100) segura');
  assert.ok(larguras.qtd >= 64);
  assert.equal(soma(larguras), 560);
});

test('janela estreita demais: todas nas mínimas (a tabela passa da caixa, nada a repartir)', () => {
  const { larguras } = encaixar(MODELO, {}, 300);
  assert.deepEqual(larguras, { item: 160, categoria: 64, qtd: 64, local: 64, validade: 100 });
});

// ---------- travar (LM1) ----------

test('travar: a coluna comum cresce até a elástica chegar à mínima, e para; a soma nunca passa a tabela', () => {
  const { larguras } = encaixar(MODELO, {}, 1000);
  const lim = limitesDaColuna(MODELO, larguras, 'categoria', 1000);
  // 1000 − (96 + 160 + 120) − 160 (mínima do Item) = 464.
  assert.deepEqual(lim, { minima: 64, maxima: 464 });
  const depois = redimensionar(MODELO, larguras, 'categoria', 9999, 1000);
  assert.equal(depois.categoria, 464);
  assert.equal(depois.item, 160);
  assert.equal(soma(depois), 1000);
  assert.equal(depois.local, 160, 'as outras ficam onde estão');
  const menor = redimensionar(MODELO, larguras, 'categoria', 10, 1000);
  assert.equal(menor.categoria, 64);
  assert.equal(menor.item, 464 + 96);
});

test('travar: para passar, estreita-se outra antes; o teto absoluto é a tabela menos as mínimas das outras', () => {
  let l = encaixar(MODELO, {}, 1000).larguras;
  l = redimensionar(MODELO, l, 'local', 0, 1000);
  assert.equal(limitesDaColuna(MODELO, l, 'categoria', 1000).maxima, 464 + 96);
  assert.equal(maximaAbsoluta(MODELO, 'categoria', 1000), 1000 - 160 - 64 - 64 - 100);
});

// ---------- a elástica ----------

test('elástica: alargar tira das colunas à direita, a mais próxima primeiro, até a mínima de cada uma', () => {
  const l = encaixar(MODELO, {}, 1000).larguras; // item 464
  const d = redimensionar(MODELO, l, 'item', 464 + 120, 1000);
  assert.deepEqual(d, { item: 584, categoria: 64, qtd: 72, local: 160, validade: 120 });
  const tudo = redimensionar(MODELO, l, 'item', 5000, 1000);
  assert.deepEqual(tudo, { item: 1000 - 64 - 64 - 64 - 100, categoria: 64, qtd: 64, local: 64, validade: 100 });
  assert.equal(limitesDaColuna(MODELO, l, 'item', 1000).maxima, 708);
});

test('elástica: estreitar devolve a sobra à vizinha da direita, até a mínima da elástica', () => {
  const l = encaixar(MODELO, {}, 1000).larguras;
  const d = redimensionar(MODELO, l, 'item', 400, 1000);
  assert.deepEqual(d, { item: 400, categoria: 224, qtd: 96, local: 160, validade: 120 });
  const fundo = redimensionar(MODELO, l, 'item', 0, 1000);
  assert.equal(fundo.item, 160);
  assert.equal(fundo.categoria, 160 + 304);
  assert.equal(soma(fundo), 1000);
});

test('elástica no meio: as colunas à esquerda não mudam; sem coluna comum à direita, não tem divisa', () => {
  const m = modeloDasLarguras([{ id: 'a', padrao: 100 }, { id: 'nome', elastica: true }, { id: 'b', padrao: 100 }, { id: 'acoes', padrao: 48, fixa: true }]);
  const l = encaixar(m, {}, 800).larguras;
  const d = redimensionar(m, l, 'nome', l.nome + 50, 800);
  assert.equal(d.a, 100);
  assert.equal(d.b, 64);
  assert.equal(d.nome, l.nome + 36);
  const so = modeloDasLarguras([{ id: 'a', padrao: 100 }, { id: 'nome', elastica: true }, { id: 'acoes', padrao: 48, fixa: true }]);
  assert.equal(temDivisa(so, 'nome'), false);
  assert.deepEqual(limitesDaColuna(so, encaixar(so, {}, 800).larguras, 'nome', 800), { minima: 652, maxima: 652 });
});

test('divisa: a última coluna à vista e a fixa não têm; a elástica tem', () => {
  assert.equal(temDivisa(MODELO, 'item'), true);
  assert.equal(temDivisa(MODELO, 'local'), true);
  assert.equal(temDivisa(MODELO, 'validade'), false);
  assert.equal(temDivisa(MODELO, 'local', ['validade']), false, 'com a Validade escondida, a Local é a última');
  assert.equal(temDivisa(MODELO, 'nao-existe'), false);
});

// ---------- o que gravar ----------

test('gesto: grava só a coluna mexida; a elástica nunca; igual à padrão sai', () => {
  const { larguras: antes, estreita } = encaixar(MODELO, { local: 200 }, 1000);
  const depois = redimensionar(MODELO, antes, 'categoria', 200, 1000);
  assert.deepEqual(largurasDoGesto(MODELO, { local: 200 }, antes, depois, estreita), { local: 200, categoria: 200 });
  const volta = redimensionar(MODELO, depois, 'categoria', 160, 1000);
  assert.deepEqual(largurasDoGesto(MODELO, { local: 200, categoria: 200 }, depois, volta, false), { local: 200 });
});

test('gesto da elástica: grava as colunas da direita que cederam', () => {
  const { larguras: antes } = encaixar(MODELO, {}, 1000);
  const depois = redimensionar(MODELO, antes, 'item', 584, 1000);
  assert.deepEqual(largurasDoGesto(MODELO, {}, antes, depois, false), { categoria: 64, qtd: 72 });
});

test('gesto sem mudança: devolve as mesmas, sem gravar nada novo', () => {
  const usuario = Object.freeze({ local: 200 });
  const { larguras } = encaixar(MODELO, usuario, 1000);
  assert.equal(largurasDoGesto(MODELO, usuario, larguras, larguras, false), usuario);
});

test('gesto na janela estreita: grava o que está na tela de todas as comuns à vista, e nada pula', () => {
  const usuario = { categoria: 300 };
  const { larguras: antes, estreita } = encaixar(MODELO, usuario, 700);
  assert.equal(estreita, true);
  const depois = redimensionar(MODELO, antes, 'qtd', antes.qtd - 10, 700);
  const novo = largurasDoGesto(MODELO, usuario, antes, depois, estreita);
  assert.deepEqual(Object.keys(novo).sort(), ['categoria', 'local', 'qtd', 'validade']);
  const outra = encaixar(MODELO, novo, 700);
  for (const id of ['categoria', 'qtd', 'local', 'validade']) assert.equal(outra.larguras[id], depois[id], id);
});

test('gesto: a guardada de coluna escondida fica', () => {
  const usuario = { validade: 150 };
  const { larguras: antes } = encaixar(MODELO, usuario, 1000, ['validade']);
  const depois = redimensionar(MODELO, antes, 'local', 200, 1000, ['validade']);
  assert.deepEqual(largurasDoGesto(MODELO, usuario, antes, depois, false), { validade: 150, local: 200 });
});

// ---------- volta à padrão ----------

test('volta à padrão: a coluna apaga a entrada dela; a elástica volta a tabela inteira', () => {
  const usuario = Object.freeze({ categoria: 200, local: 100 });
  assert.deepEqual(voltarAPadrao(MODELO, usuario, 'categoria'), { larguras: { local: 100 }, tabelaInteira: false });
  assert.deepEqual(voltarAPadrao(MODELO, usuario, 'item'), { larguras: {}, tabelaInteira: true });
  assert.equal(voltarAPadrao(MODELO, usuario, 'qtd').larguras, usuario, 'sem entrada, nada muda');
});

test('mudou?: só com alguma comum diferente da padrão; o retrato é uma cópia', () => {
  assert.equal(largurasMudaram(MODELO, {}), false);
  assert.equal(largurasMudaram(MODELO, { categoria: 160 }), false);
  assert.equal(largurasMudaram(MODELO, { outra: 300 }), false);
  assert.equal(largurasMudaram(MODELO, { categoria: 200 }), true);
  const u = { categoria: 200 };
  const r = retratoDasLarguras(u);
  u.categoria = 300;
  assert.deepEqual(r, { categoria: 200 });
  assert.ok(Object.isFrozen(r));
});

// ---------- teclas (LM9) ----------

test('teclas: ← → 16 px, Shift 64; Home mínima, End máxima, Enter padrão; o resto fica com o navegador', () => {
  assert.equal(PASSO, 16);
  assert.equal(PASSO_LONGO, 64);
  assert.deepEqual(acaoDaTecla({ key: 'ArrowLeft' }), { tipo: 'passo', delta: -16 });
  assert.deepEqual(acaoDaTecla({ key: 'ArrowRight' }), { tipo: 'passo', delta: 16 });
  assert.deepEqual(acaoDaTecla({ key: 'ArrowLeft', shiftKey: true }), { tipo: 'passo', delta: -64 });
  assert.deepEqual(acaoDaTecla({ key: 'ArrowRight', shiftKey: true }), { tipo: 'passo', delta: 64 });
  assert.deepEqual(acaoDaTecla({ key: 'Home' }), { tipo: 'minima' });
  assert.deepEqual(acaoDaTecla({ key: 'End' }), { tipo: 'maxima' });
  assert.deepEqual(acaoDaTecla({ key: 'Enter' }), { tipo: 'padrao' });
  for (const t of [{ key: 'Tab' }, { key: 'ArrowUp' }, { key: ' ' }, { key: 'ArrowLeft', ctrlKey: true }, { key: 'ArrowRight', metaKey: true }, { key: 'Home', altKey: true }, { key: 'Enter', shiftKey: true }]) {
    assert.equal(acaoDaTecla(t), null, JSON.stringify(t));
  }
});

// ---------- memória (LM8) ----------

test('chave: ov-larguras:<app>:<tabela>; nome com : ou espaço é recusado', () => {
  assert.equal(chaveDasLarguras('certificados', 'itens'), 'ov-larguras:certificados:itens');
  assert.equal(chaveDasLarguras('bordo', 'convites'), 'ov-larguras:bordo:convites');
  for (const [a, t] of [['bordo', 'a:b'], ['', 'x'], ['bordo', 'Pessoas'], ['bordo', 'com espaço']]) assert.throws(() => chaveDasLarguras(a, t), /inválido/);
});

test('gravar e ler: {"v":1,"colunas":{...}}, de volta igual', () => {
  const s = memoria();
  const chave = chaveDasLarguras('exemplo', 'registros');
  assert.equal(gravarLarguras(s, chave, { categoria: 200, local: 180 }), true);
  assert.equal(s.dados.get(chave), '{"v":1,"colunas":{"categoria":200,"local":180}}');
  assert.equal(VERSAO_DAS_LARGURAS, 1);
  assert.deepEqual(lerLarguras(s, chave, MODELO), { categoria: 200, local: 180 });
  assert.equal(gravarLarguras(s, chave, {}), true);
  assert.equal(s.dados.has(chave), false, 'sem nenhuma, a chave sai');
  const semRemover = { dados: new Map(), getItem: (k) => semRemover.dados.get(k) ?? null, setItem: (k, v) => semRemover.dados.set(k, v) };
  assert.equal(gravarLarguras(semRemover, chave, {}), true);
  assert.equal(semRemover.dados.get(chave), '{"v":1,"colunas":{}}');
});

test('leitura filtrada: id desconhecido, da elástica e da fixa ignorados; valor preso entre mínima e máxima', () => {
  const m = modeloDasLarguras([...MODELO, { id: 'acoes', padrao: 48, fixa: true }]);
  const texto = JSON.stringify({ v: 1, colunas: { item: 500, sumiu: 300, categoria: 10, local: 5000, qtd: '120', validade: 130.6, acoes: 200 } });
  assert.deepEqual(filtrarLarguras(texto, m), { categoria: 64, local: 5000, validade: 131 });
  // Com a largura da tabela, o teto é a tabela menos as mínimas das outras.
  assert.deepEqual(filtrarLarguras(texto, m, 1000), { categoria: 64, local: 1000 - 160 - 64 - 64 - 100 - 48, validade: 131 });
});

test('leitura filtrada: JSON inválido, outra v, sem colunas ou nada guardado = sem larguras', () => {
  for (const t of ['{', 'null', '42', '"x"', '[]', '{"v":2,"colunas":{"categoria":200}}', '{"colunas":{"categoria":200}}', '{"v":1}', '{"v":1,"colunas":[200]}', null, undefined]) {
    assert.deepEqual(filtrarLarguras(t, MODELO), {}, String(t));
  }
  assert.deepEqual(lerLarguras(memoria(), 'ov-larguras:x:y', MODELO), {});
  assert.deepEqual(lerLarguras(null, 'ov-larguras:x:y', MODELO), {});
});

test('armazenamento bloqueado: ler dá sem larguras, gravar devolve false, e nada estoura', () => {
  assert.deepEqual(lerLarguras(bloqueado, 'ov-larguras:x:y', MODELO), {});
  assert.equal(gravarLarguras(bloqueado, 'ov-larguras:x:y', { categoria: 200 }), false);
  assert.equal(gravarLarguras(bloqueado, 'ov-larguras:x:y', {}), false);
  assert.equal(gravarLarguras(null, 'ov-larguras:x:y', { categoria: 200 }), false);
});

test('entre abas: o evento storage da mesma chave avisa já filtrado; outra chave não; para de ouvir', () => {
  const ouvintes = new Set();
  const janela = { addEventListener: (_t, f) => ouvintes.add(f), removeEventListener: (_t, f) => ouvintes.delete(f) };
  const chave = 'ov-larguras:exemplo:registros';
  const vistas = [];
  const parar = ouvirLarguras(janela, chave, MODELO, (l) => vistas.push(l));
  const disparar = (key, newValue) => { for (const f of ouvintes) f({ key, newValue }); };
  disparar('ov-larguras:exemplo:outra', '{"v":1,"colunas":{"categoria":300}}');
  disparar(chave, '{"v":1,"colunas":{"categoria":300,"sumiu":1}}');
  disparar(null, null);
  assert.deepEqual(vistas, [{ categoria: 300 }, {}]);
  parar();
  assert.equal(ouvintes.size, 0);
  assert.equal(typeof ouvirLarguras(null, chave, MODELO, () => {}), 'function');
});
