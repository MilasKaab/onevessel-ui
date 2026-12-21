// O ligador da divisa (js/larguras-divisa.js, v3.43.0). O Node não tem DOM:
// a divisa é um objeto com os métodos que o ligador usa, e os eventos são
// objetos com os campos que ele lê. A prova no navegador está no exemplo e no
// roteiro do iPad do PR.
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { FOLGA_DO_ARRASTO, INTERVALO_DO_DUPLO, ligarDivisa } from '../js/larguras-divisa.js';
import { encaixar, modeloDasLarguras } from '../js/larguras-nucleo.js';

const MODELO = modeloDasLarguras([
  { id: 'item', elastica: true, minima: 160 },
  { id: 'categoria', padrao: 160 },
  { id: 'qtd', padrao: 96 },
  { id: 'local', padrao: 160 },
  { id: 'validade', padrao: 120, minima: 100 },
]);

function divisaFalsa() {
  const atributos = new Map();
  const ouvintes = new Map();
  const capturas = new Set();
  return {
    atributos, ouvintes, capturas,
    setAttribute: (n, v) => atributos.set(n, String(v)),
    removeAttribute: (n) => atributos.delete(n),
    addEventListener: (t, f) => ouvintes.set(t, f),
    removeEventListener: (t, f) => { if (ouvintes.get(t) === f) ouvintes.delete(t); },
    setPointerCapture: (id) => capturas.add(id),
    releasePointerCapture: (id) => capturas.delete(id),
    hasPointerCapture: (id) => capturas.has(id),
    disparar(tipo, campos = {}) {
      const e = { defaultPrevented: false, propagou: true, preventDefault() { this.defaultPrevented = true; }, stopPropagation() { this.propagou = false; }, ...campos };
      ouvintes.get(tipo)?.(e);
      return e;
    },
  };
}

function montar(id = 'categoria', inicial = {}, largura = 1000) {
  const divisa = divisaFalsa();
  const estado = { usuario: Object.freeze({ ...inicial }), aplicadas: [], gravadas: [], voltas: [] };
  const ligacao = ligarDivisa(divisa, {
    id, rotulo: id === 'item' ? 'Item' : 'Categoria', modelo: MODELO,
    medir: () => ({ largura }),
    usuario: () => estado.usuario,
    aplicar: (l) => estado.aplicadas.push(l),
    gravar: (u) => { estado.gravadas.push(u); estado.usuario = u; },
  });
  return { divisa, estado, ligacao };
}

const ponteiro = (campos) => ({ pointerId: 1, pointerType: 'touch', button: 0, clientX: 300, timeStamp: 0, ...campos });

test('ARIA: separator vertical, na ordem do Tab, rótulo e valores em pixels', () => {
  const { divisa } = montar();
  const a = Object.fromEntries(divisa.atributos);
  assert.deepEqual(a, {
    role: 'separator',
    'aria-orientation': 'vertical',
    tabindex: '0',
    'aria-label': 'Largura da coluna Categoria',
    'aria-valuenow': '160',
    'aria-valuemin': '64',
    'aria-valuemax': '464',
    'aria-valuetext': '160 pixels',
  });
});

test('arrasto: captura o ponteiro, aplica a cada movimento e grava só ao soltar', () => {
  const { divisa, estado } = montar();
  const baixo = divisa.disparar('pointerdown', ponteiro());
  assert.equal(baixo.defaultPrevented, true, 'sem seleção de texto nem rolagem');
  assert.ok(divisa.capturas.has(1));
  divisa.disparar('pointermove', ponteiro({ clientX: 300 + FOLGA_DO_ARRASTO - 1 }));
  assert.equal(estado.aplicadas.length, 0, 'abaixo da folga não é arrasto');
  divisa.disparar('pointermove', ponteiro({ clientX: 340 }));
  divisa.disparar('pointermove', ponteiro({ clientX: 360 }));
  assert.equal(divisa.atributos.has('data-arrastando'), true);
  assert.deepEqual(estado.aplicadas.map((l) => l.categoria), [200, 220]);
  assert.equal(estado.aplicadas.at(-1).item, 464 - 60);
  assert.equal(estado.gravadas.length, 0, 'nada gravado durante o arrasto');
  assert.equal(divisa.atributos.get('aria-valuenow'), '220');
  divisa.disparar('pointerup', ponteiro({ clientX: 360 }));
  assert.deepEqual(estado.gravadas, [{ categoria: 220 }]);
  assert.equal(divisa.atributos.has('data-arrastando'), false);
  assert.equal(divisa.capturas.size, 0);
});

test('arrasto: preso aos limites (travar); o mouse só com o botão principal', () => {
  const { divisa, estado } = montar();
  divisa.disparar('pointerdown', ponteiro({ pointerType: 'mouse', button: 2 }));
  assert.equal(divisa.capturas.size, 0, 'o botão direito não arrasta');
  divisa.disparar('pointerdown', ponteiro({ pointerType: 'mouse' }));
  divisa.disparar('pointermove', ponteiro({ pointerType: 'mouse', clientX: 2000 }));
  divisa.disparar('pointerup', ponteiro({ pointerType: 'mouse', clientX: 2000 }));
  assert.deepEqual(estado.gravadas, [{ categoria: 464 }]);
});

test('arrasto cancelado (pointercancel): volta ao de antes, sem gravar', () => {
  const { divisa, estado } = montar();
  divisa.disparar('pointerdown', ponteiro());
  divisa.disparar('pointermove', ponteiro({ clientX: 380 }));
  divisa.disparar('pointercancel', ponteiro());
  assert.equal(estado.gravadas.length, 0);
  assert.equal(estado.aplicadas.at(-1).categoria, 160);
  assert.equal(divisa.atributos.get('aria-valuenow'), '160');
});

test('arrasto da elástica: grava as colunas da direita que cederam', () => {
  const { divisa, estado } = montar('item');
  divisa.disparar('pointerdown', ponteiro());
  divisa.disparar('pointermove', ponteiro({ clientX: 420 }));
  divisa.disparar('pointerup', ponteiro({ clientX: 420 }));
  assert.deepEqual(estado.gravadas, [{ categoria: 64, qtd: 72 }]);
});

test('clique e duplo clique na divisa não sobem (não ordenam)', () => {
  const { divisa } = montar();
  for (const tipo of ['click', 'dblclick']) {
    const e = divisa.disparar(tipo);
    assert.equal(e.propagou, false, tipo);
    assert.equal(e.defaultPrevented, true, tipo);
  }
});

test('duplo toque (dois toques sem arrasto em até 500 ms): a coluna volta à padrão', () => {
  const { divisa, estado } = montar('categoria', { categoria: 220, local: 200 });
  assert.equal(INTERVALO_DO_DUPLO, 500);
  divisa.disparar('pointerdown', ponteiro({ timeStamp: 1000 }));
  divisa.disparar('pointerup', ponteiro({ timeStamp: 1080 }));
  assert.equal(estado.gravadas.length, 0, 'um toque só não faz nada');
  divisa.disparar('pointerdown', ponteiro({ timeStamp: 1300 }));
  divisa.disparar('pointerup', ponteiro({ timeStamp: 1380 }));
  assert.deepEqual(estado.gravadas, [{ local: 200 }]);
});

test('dois toques longe um do outro, ou com arrasto entre eles, não voltam', () => {
  const { divisa, estado } = montar('categoria', { categoria: 220 });
  divisa.disparar('pointerdown', ponteiro({ timeStamp: 1000 }));
  divisa.disparar('pointerup', ponteiro({ timeStamp: 1050 }));
  divisa.disparar('pointerdown', ponteiro({ timeStamp: 1700 }));
  divisa.disparar('pointerup', ponteiro({ timeStamp: 1750 }));
  assert.equal(estado.gravadas.length, 0);
  divisa.disparar('pointerdown', ponteiro({ timeStamp: 1800 }));
  divisa.disparar('pointermove', ponteiro({ clientX: 320 }));
  divisa.disparar('pointerup', ponteiro({ clientX: 320, timeStamp: 1850 }));
  divisa.disparar('pointerdown', ponteiro({ timeStamp: 1900 }));
  divisa.disparar('pointerup', ponteiro({ timeStamp: 1950 }));
  assert.deepEqual(estado.gravadas, [{ categoria: 240 }], 'só o arrasto gravou');
});

test('duplo toque na elástica: o app recebe a tabela inteira', () => {
  const divisa = divisaFalsa();
  const voltas = [];
  ligarDivisa(divisa, {
    id: 'item', rotulo: 'Item', modelo: MODELO, medir: () => ({ largura: 1000 }),
    usuario: () => ({ categoria: 200 }), aplicar() {}, gravar() { throw new Error('não grava: o app decide'); },
    padrao: (v) => voltas.push(v),
  });
  divisa.disparar('pointerdown', ponteiro({ timeStamp: 10 }));
  divisa.disparar('pointerup', ponteiro({ timeStamp: 20 }));
  divisa.disparar('pointerdown', ponteiro({ timeStamp: 200 }));
  divisa.disparar('pointerup', ponteiro({ timeStamp: 210 }));
  assert.deepEqual(voltas, [{ larguras: {}, tabelaInteira: true }]);
});

test('teclado: ← → 16, Shift 64, Home mínima, End máxima, Enter padrão; grava a cada tecla e não sobe', () => {
  const { divisa, estado } = montar();
  const tecla = (key, shiftKey = false) => divisa.disparar('keydown', { key, shiftKey });
  let e = tecla('ArrowRight');
  assert.equal(e.defaultPrevented, true);
  assert.equal(e.propagou, false);
  assert.deepEqual(estado.usuario, { categoria: 176 });
  tecla('ArrowLeft', true);
  assert.deepEqual(estado.usuario, { categoria: 112 });
  tecla('End');
  assert.deepEqual(estado.usuario, { categoria: 464 });
  assert.equal(divisa.atributos.get('aria-valuetext'), '464 pixels');
  tecla('Home');
  assert.deepEqual(estado.usuario, { categoria: 64 });
  tecla('Enter');
  assert.deepEqual(estado.usuario, {});
  assert.equal(divisa.atributos.get('aria-valuenow'), '160');
  e = tecla('Tab');
  assert.equal(e.defaultPrevented, false, 'o Tab segue');
  assert.equal(estado.gravadas.length, 5);
});

test('teclado no limite: nada a gravar', () => {
  const { divisa, estado } = montar('categoria', { categoria: 64 });
  divisa.disparar('keydown', { key: 'ArrowLeft' });
  assert.equal(estado.gravadas.length, 0);
});

test('atualizar segue a largura da tabela; desligar tira os ouvintes', () => {
  let largura = 1000;
  const divisa = divisaFalsa();
  const l = ligarDivisa(divisa, { id: 'categoria', rotulo: 'Categoria', modelo: MODELO, medir: () => ({ largura }), usuario: () => ({}), aplicar() {}, gravar() {} });
  largura = 800;
  l.atualizar();
  assert.equal(divisa.atributos.get('aria-valuemax'), String(800 - 96 - 160 - 120 - 160));
  assert.equal(encaixar(MODELO, {}, 800).larguras.item, 264);
  l.desligar();
  assert.equal(divisa.ouvintes.size, 0);
});
