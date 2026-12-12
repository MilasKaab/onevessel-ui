// O Painel de filtros (js/painel-filtros-nucleo.js, v3.39.0; componentes.md,
// Painel de filtros; [Suíte] 12/12, 15h20 e 15h35): contagem sobre as linhas
// dadas, a vazia some e a ligada fica com 0; campo com uma opção só, ou
// nenhuma, desabilitado salvo com filtro ligado; as etiquetas; o N; o
// podeLimpar com filtro ou busca; e a marca da Folha (D102).
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  camposDoPainel, criarMarcaDaFolha, etiquetasDosFiltros, resumoDoPainel, semOFiltro, textoDaOpcao,
} from '../js/painel-filtros-nucleo.js';

const LINHAS = [
  { local: 'conves', fabricante: 'Acme', unisea: true, vence: '2027-01-10' },
  { local: 'conves', fabricante: 'Acme', unisea: true, vence: null },
  { local: 'paiol', fabricante: 'Acme', unisea: true, vence: '2027-03-01' },
];
const LOCAIS = [
  { valor: 'conves', rotulo: 'Convés' },
  { valor: 'paiol', rotulo: 'Paiol' },
  { valor: 'oficina', rotulo: 'Oficina' },
];
const CAMPOS = [
  { chave: 'local', rotulo: 'Local', vazio: 'Todos os locais', etiqueta: 'Local é', opcoes: LOCAIS, casa: (l, v) => l.local === v },
  {
    chave: 'fabricante', rotulo: 'Fabricante', vazio: 'Todos os fabricantes', etiqueta: 'Fabricante é',
    opcoes: (linhas) => [...new Set(linhas.map((l) => l.fabricante))].map((f) => ({ valor: f, rotulo: f })),
    casa: (l, v) => l.fabricante === v,
  },
  {
    chave: 'unisea', rotulo: 'Unisea', vazio: 'Controlado ou não', etiqueta: 'Unisea é',
    opcoes: [{ valor: 'sim', rotulo: 'Controlado' }, { valor: 'nao', rotulo: 'Não controlado' }],
    casa: (l, v) => l.unisea === (v === 'sim'),
  },
  {
    chave: 'de', rotulo: 'De', etiqueta: 'De', tipo: 'data',
    valorDaEtiqueta: (v) => (/^\d{4}-\d{2}-\d{2}$/.test(v) ? v.split('-').reverse().join('/') : null),
  },
];
const porChave = (campos) => Object.fromEntries(campos.map((c) => [c.chave, c]));

test('contagem sobre as linhas dadas, na ordem das opções; a que nenhuma linha usa some', () => {
  const c = porChave(camposDoPainel(CAMPOS, LINHAS, {}));
  assert.deepEqual(c.local.opcoes, [{ valor: 'conves', rotulo: 'Convés', n: 2 }, { valor: 'paiol', rotulo: 'Paiol', n: 1 }]);
  assert.deepEqual(c.fabricante.opcoes, [{ valor: 'Acme', rotulo: 'Acme', n: 3 }], 'opções tiradas das linhas');
  assert.deepEqual(c.unisea.opcoes, [{ valor: 'sim', rotulo: 'Controlado', n: 3 }], 'a fixa sem linha também some');
  assert.deepEqual(Object.keys(c), ['local', 'fabricante', 'unisea', 'de'], 'os campos nunca somem nem mudam de ordem');
});

test('a opção ligada fica mesmo com 0, no lugar dela', () => {
  const c = porChave(camposDoPainel(CAMPOS, LINHAS, { local: 'oficina' }));
  assert.deepEqual(c.local.opcoes.map((o) => [o.valor, o.n]), [['conves', 2], ['paiol', 1], ['oficina', 0]]);
  assert.equal(c.local.valor, 'oficina');
});

test('a contagem não olha os outros filtros (o app passa as linhas da visão)', () => {
  const sem = camposDoPainel(CAMPOS, LINHAS, {});
  const com = camposDoPainel(CAMPOS, LINHAS, { local: 'paiol', fabricante: 'Acme' });
  assert.deepEqual(com.map((c) => c.opcoes), sem.map((c) => c.opcoes));
});

test('campo com uma opção só, ou nenhuma, desabilitado; com duas, não', () => {
  const c = porChave(camposDoPainel(CAMPOS, LINHAS, {}));
  assert.equal(c.local.desabilitado, false);
  assert.equal(c.fabricante.desabilitado, true, 'uma opção');
  assert.equal(c.unisea.desabilitado, true, 'uma opção (a outra sem linha)');
  const vazio = porChave(camposDoPainel(CAMPOS, [], {}));
  assert.equal(vazio.local.desabilitado, true, 'nenhuma opção');
  assert.deepEqual(vazio.local.opcoes, []);
});

test('com filtro ligado o campo fica habilitado, mesmo com uma opção ou nenhuma (para poder desligar)', () => {
  const c = porChave(camposDoPainel(CAMPOS, LINHAS, { fabricante: 'Acme', unisea: 'nao' }));
  assert.equal(c.fabricante.desabilitado, false);
  assert.equal(c.unisea.desabilitado, false);
  assert.deepEqual(c.unisea.opcoes.map((o) => [o.valor, o.n]), [['sim', 3], ['nao', 0]]);
  const vazio = porChave(camposDoPainel(CAMPOS, [], { local: 'conves' }));
  assert.equal(vazio.local.desabilitado, false);
  assert.deepEqual(vazio.local.opcoes, [{ valor: 'conves', rotulo: 'Convés', n: 0 }]);
});

test('valor vazio não conta como ligado', () => {
  const c = porChave(camposDoPainel(CAMPOS, LINHAS, { fabricante: '', unisea: null }));
  assert.equal(c.fabricante.valor, null);
  assert.equal(c.fabricante.desabilitado, true);
});

test('campo de data: sem opções, nunca desabilitado, com o valor ligado', () => {
  const c = porChave(camposDoPainel(CAMPOS, [], { de: '2026-12-01' }));
  assert.deepEqual([c.de.opcoes, c.de.desabilitado, c.de.valor], [[], false, '2026-12-01']);
  assert.equal(porChave(camposDoPainel(CAMPOS, [], {})).de.desabilitado, false);
});

test('sem casa, a opção fica e não tem número', () => {
  const [campo] = camposDoPainel([{ chave: 'x', rotulo: 'X', etiqueta: 'X é', opcoes: [{ valor: 'a', rotulo: 'A' }, { valor: 'b', rotulo: 'B' }] }], LINHAS, {});
  assert.deepEqual(campo.opcoes, [{ valor: 'a', rotulo: 'A', n: null }, { valor: 'b', rotulo: 'B', n: null }]);
});

test('o texto da opção: o número em pt-BR entre parênteses; sem número quando n é null', () => {
  assert.equal(textoDaOpcao({ valor: 'c', rotulo: 'Convés', n: 12 }), 'Convés (12)');
  assert.equal(textoDaOpcao({ valor: 'c', rotulo: 'Convés', n: 1234 }), 'Convés (1.234)');
  assert.equal(textoDaOpcao({ valor: 'c', rotulo: 'Convés', n: 0 }), 'Convés (0)');
  assert.equal(textoDaOpcao({ valor: 'd', rotulo: 'Até a data…', n: null }), 'Até a data…');
});

test('etiquetas na ordem dos campos, "Campo é" e o rótulo da opção; valorDaEtiqueta manda', () => {
  const filtros = { de: '2026-12-01', unisea: 'nao', local: 'paiol' };
  const esperadas = [
    { chave: 'local', campo: 'Local é', valor: 'Paiol' },
    { chave: 'unisea', campo: 'Unisea é', valor: 'Não controlado' },
    { chave: 'de', campo: 'De', valor: '01/12/2026' },
  ];
  assert.deepEqual(etiquetasDosFiltros(CAMPOS, filtros), esperadas, 'com os campos de definição');
  assert.deepEqual(etiquetasDosFiltros(camposDoPainel(CAMPOS, LINHAS, filtros), filtros), esperadas, 'com os campos contados');
});

test('etiqueta: valorDaEtiqueta null = sem etiqueta; opção desconhecida mostra o valor; opções de função sem linhas mostram o valor', () => {
  assert.deepEqual(etiquetasDosFiltros(CAMPOS, { de: 'data' }), []);
  assert.deepEqual(etiquetasDosFiltros(CAMPOS, { local: 'sumiu' }), [{ chave: 'local', campo: 'Local é', valor: 'sumiu' }]);
  assert.deepEqual(etiquetasDosFiltros(CAMPOS, { fabricante: 'Acme' }), [{ chave: 'fabricante', campo: 'Fabricante é', valor: 'Acme' }]);
  assert.deepEqual(etiquetasDosFiltros(CAMPOS, { outro: 'x' }), [], 'chave fora dos campos não vira etiqueta');
});

test('resumo: N = etiquetas; podeLimpar com filtro ou busca', () => {
  assert.deepEqual(resumoDoPainel(CAMPOS, {}), { etiquetas: [], n: 0, podeLimpar: false });
  assert.deepEqual(resumoDoPainel(CAMPOS, {}, '   '), { etiquetas: [], n: 0, podeLimpar: false }, 'busca só com espaços não conta');
  assert.equal(resumoDoPainel(CAMPOS, {}, 'cabo').podeLimpar, true, 'a busca conta como algo ligado');
  const r = resumoDoPainel(CAMPOS, { local: 'paiol', unisea: 'sim' });
  assert.equal(r.n, 2);
  assert.equal(r.podeLimpar, true);
  const semData = resumoDoPainel(CAMPOS, { de: 'data' });
  assert.deepEqual([semData.n, semData.podeLimpar], [0, true], 'ligado sem etiqueta: N 0, mas Limpar vale');
  assert.equal(resumoDoPainel(CAMPOS, { local: '', unisea: null }).podeLimpar, false);
});

test('semOFiltro tira o campo, os que andam com ele e os vazios; não muda o original', () => {
  const filtros = Object.freeze({ local: 'paiol', vence: 'data', vence_ate: '2027-01-31', unisea: '' });
  assert.deepEqual(semOFiltro(filtros, 'local'), { vence: 'data', vence_ate: '2027-01-31' });
  assert.deepEqual(semOFiltro(filtros, 'vence', ['vence_ate']), { local: 'paiol' });
  assert.deepEqual(semOFiltro({}, 'local'), {});
  assert.deepEqual(semOFiltro(null, 'local'), {});
});

test('marca da Folha: filtrar com a Folha aberta pede regravar ao fechar, uma vez', () => {
  const marca = criarMarcaDaFolha();
  assert.equal(marca.fechou(), false, 'sem mudança, nada a regravar');
  marca.filtrou(false);
  assert.equal(marca.fechou(), false, 'filtro com a Folha fechada (o painel do computador) não marca');
  marca.filtrou(true);
  marca.filtrou(true);
  assert.equal(marca.fechou(), true);
  assert.equal(marca.fechou(), false, 'fechou() zera a marca');
  const outra = criarMarcaDaFolha();
  marca.filtrou(true);
  assert.equal(outra.fechou(), false, 'cada marca é sua');
  assert.equal(marca.fechou(), true);
});
