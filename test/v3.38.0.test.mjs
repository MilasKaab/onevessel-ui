// v3.38.0 (decisão do Salim de 12/12, opção A do levantamento da adoção da
// v3.37.0 no Certificados): o ponto de estado (.ov-estado) ganha o tom
// atencao-alta. No ajuste do PR 44 (12/12), o Salim viu que a cor do texto
// da tag (#7c2d12 no claro) sai marrom, não laranja, e pediu o token de ponto
// do tom, como a atenção tem o ov-atencao: nasce ov-atencao-alta (escuro
// #fb923c, claro #ea580c), usado pelo ponto novo e pelo .ov-tag-ponto do tom,
// que vinha da v3.37.0 na cor do texto.
// No segundo ajuste do PR 44 (12/12), o Salim viu que a tag laranja pesava
// mais que a de erro (no claro, o fundo #fed7aa é mais escuro que o #fee2e2
// do erro) e decidiu a hierarquia atenção < atenção alta < erro: claro fundo
// #ffedd5 e texto #9a3412; escuro fundo rgba(249,115,22,.17) (abaixo da
// opacidade do erro, .18, e a 10 ou mais do fundo dele); o texto do escuro
// (#fdba74) não muda.
// Minor pela regra do pacote (token e regra novos): as fixtures da v3.37.0
// (da tag, fixas) ficam iguais regra a regra e token a token, fora a lista
// pelo nome (o .ov-tag-ponto atencao-alta e os dois tokens da tag laranja).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { extname, join, normalize } from 'node:path';

import { problemasDeBase, regras, semComentario } from '../scripts/css-regras.mjs';

// Desde a v3.39.0, o telas.css é lido pela fixture da v3.38.0 (os bytes da
// tag, fixos): o painel de filtros muda as telas, e o painel-filtros-nucleo.js
// (e o export dele) fica fora da conta.
// Desde a v3.40.1, os tokens (css/tokens.css e tokens/tokens.json) são lidos
// pelas fixtures da v3.40.0 (os mesmos bytes desta tag, conferidos pelo
// hash): o --ov-z-menu sobe acima do Toast.
const FIXTURAS_V3380 = {
  'css/tokens.css': 'test/fixtures/tokens-v3.40.0.css',
  'tokens/tokens.json': 'test/fixtures/tokens-v3.40.0.json',
  'css/telas.css': 'test/fixtures/telas-v3.38.0.css',
  // Desde a v3.43.0 (larguras móveis), o janelas.css é lido pela fixture
  // da v3.42.0 (os bytes da tag, fixos).
  'css/janelas.css': 'test/fixtures/janelas-v3.42.0.css',
};
const url = (p) => new URL(`../${FIXTURAS_V3380[p] ?? p}`, import.meta.url);
const ler = (p) => readFileSync(url(p), 'utf8');
const sha256 = (p) => createHash('sha256').update(readFileSync(url(p))).digest('hex');
const pacote = JSON.parse(ler('package.json'));
// Desde a v3.42.0, o export "./paginas/*" (nascido depois desta versão) fica
// fora da conta, pelo nome.
delete pacote.exports['./paginas/*'];
const leiame = ler('README.md');
const exemplo = ler('exemplo/index.html');

const declaracoes = (corpo) => corpo.split(';').map((d) => d.replace(/\s+/g, ' ').trim()).filter(Boolean);
const declaracoesEm = (texto, media, seletor) => {
  const r = regras(texto).find((x) => x.media === media && x.seletores.includes(seletor));
  return r ? declaracoes(r.corpo) : null;
};
const chaves = (texto) => regras(texto).flatMap((r) => r.seletores.map((s) => `${r.media}|${s}`));

const FIX = 'test/fixtures/casca-v3.37.0.css';
const FIX_TOKENS = { css: 'test/fixtures/tokens-v3.37.0.css', json: 'test/fixtures/tokens-v3.37.0.json' };
const PONTO = '.ov-estado[data-tom="atencao-alta"]';
const TAG_PONTO = '.ov-tag[data-tom="atencao-alta"] .ov-tag-ponto';
const NOVAS = { [`|${PONTO}`]: ['--estado-cor: var(--ov-atencao-alta)'] };
const ALTERADAS = {
  [`|${TAG_PONTO}`]: { antes: ['background: var(--ov-tag-atencao-alta-texto)'], agora: ['background: var(--ov-atencao-alta)'] },
};
const VALOR = { escuro: '#fb923c', claro: '#ea580c' };
const TOKENS_ALTERADOS = {
  'ov-tag-atencao-alta-fundo': { antes: { escuro: 'rgba(249,115,22,.20)', claro: '#fed7aa' }, agora: { escuro: 'rgba(249,115,22,.17)', claro: '#ffedd5' } },
  'ov-tag-atencao-alta-texto': { antes: { escuro: '#fdba74', claro: '#7c2d12' }, agora: { escuro: '#fdba74', claro: '#9a3412' } },
};

// ---------- casca.css: regra a regra contra a tag v3.37.0 ----------

test('css/casca.css: toda regra da v3.37.0 igual, fora a lista pelo nome; nasce só a do ponto, logo depois da da atenção; as velhas na mesma ordem', () => {
  const ATUAL = ler('css/casca.css');
  const ANTES = ler(FIX);
  for (const r of regras(ANTES)) {
    for (const s of r.seletores) {
      const chave = `${r.media}|${s}`;
      if (ALTERADAS[chave]) continue;
      assert.deepEqual(declaracoesEm(ATUAL, r.media, s), declaracoesEm(ANTES, r.media, s), chave);
    }
  }
  for (const [chave, { antes, agora }] of Object.entries(ALTERADAS)) {
    assert.deepEqual(declaracoesEm(ANTES, '', chave.slice(1)), antes, `${chave}, antes`);
    assert.deepEqual(declaracoesEm(ATUAL, '', chave.slice(1)), agora, `${chave}, agora`);
  }
  const velhas = chaves(ANTES);
  const agora = chaves(ATUAL);
  assert.deepEqual(velhas.filter((c) => !agora.includes(c)), [], 'nada some');
  assert.deepEqual(agora.filter((c) => !velhas.includes(c)), Object.keys(NOVAS), 'o que nasce');
  assert.deepEqual(agora.filter((c) => velhas.includes(c)), velhas, 'a ordem das velhas');
  assert.equal(agora[agora.indexOf(`|${PONTO}`) - 1], '|.ov-estado[data-tom="atencao"]');
  for (const [chave, esperadas] of Object.entries(NOVAS)) assert.deepEqual(declaracoesEm(ATUAL, '', chave.slice(1)), esperadas, chave);
});

test('os dois pontos do tom no mesmo token; a cor do texto da tag só no texto; todo var() da casca existe', () => {
  const casca = semComentario(ler('css/casca.css'));
  assert.equal((casca.match(/var\(--ov-atencao-alta\)/g) ?? []).length, 2, 'o ponto de estado e o da tag');
  assert.deepEqual(declaracoesEm(casca, '', '.ov-tag[data-tom="atencao-alta"]'), ['background: var(--ov-tag-atencao-alta-fundo)', 'color: var(--ov-tag-atencao-alta-texto)']);
  assert.equal((casca.match(/var\(--ov-tag-atencao-alta-texto\)/g) ?? []).length, 1, 'só a cor do texto da tag');
  const tokens = ler('css/tokens.css');
  const usados = new Set([...casca.matchAll(/var\((--ov-[a-z0-9-]+)/g)].map((m) => m[1]));
  for (const v of usados) assert.match(tokens, new RegExp(`${v}:`), v);
});

// ---------- tokens: só o novo, logo depois do ov-atencao ----------

const listaDeTokens = (json) => json.color.tokens;

test('tokens.json: igual ao da v3.37.0 com o ov-atencao-alta logo depois do ov-atencao e os dois tokens da tag laranja alterados pelo nome', () => {
  const json = JSON.parse(ler('tokens/tokens.json'));
  const jsonAntes = JSON.parse(ler(FIX_TOKENS.json));
  const antes = listaDeTokens(jsonAntes);
  const agora = listaDeTokens(json);
  const i = antes.findIndex((t) => t.name === 'ov-atencao');
  assert.equal(agora[i + 1].name, 'ov-atencao-alta');
  assert.deepEqual(agora[i + 1].value, VALOR);
  assert.match(agora[i + 1].usage, /nunca texto/);
  const semNovo = [...agora.slice(0, i + 1), ...agora.slice(i + 2)];
  assert.deepEqual(semNovo.map((t) => t.name), antes.map((t) => t.name), 'nenhum token some nem muda de lugar');
  for (const [k, t] of antes.entries()) {
    const alterado = TOKENS_ALTERADOS[t.name];
    if (!alterado) { assert.deepEqual(semNovo[k], t, t.name); continue; }
    assert.deepEqual(t.value, alterado.antes, `${t.name}, antes`);
    assert.deepEqual(semNovo[k], { ...t, value: alterado.agora }, `${t.name}, agora (só o valor)`);
  }
  const resto = (j) => ({ ...j, color: { ...j.color, tokens: null } });
  assert.deepEqual(resto(json), resto(jsonAntes), 'o resto do tokens.json igual');
});

test('tokens.css: igual ao da v3.37.0 com as duas linhas novas, depois do ov-atencao em cada tema, e as três linhas da tag laranja trocadas', () => {
  const linhas = (t) => t.split('\n');
  const antes = linhas(ler(FIX_TOKENS.css));
  const TROCA = {
    '  --ov-tag-atencao-alta-fundo: rgba(249,115,22,.20);': '  --ov-tag-atencao-alta-fundo: rgba(249,115,22,.17);',
    '  --ov-tag-atencao-alta-fundo: #fed7aa;': '  --ov-tag-atencao-alta-fundo: #ffedd5;',
    '  --ov-tag-atencao-alta-texto: #7c2d12;': '  --ov-tag-atencao-alta-texto: #9a3412;',
  };
  for (const l of Object.keys(TROCA)) assert.equal(antes.filter((x) => x === l).length, 1, l);
  const esperado = antes.flatMap((l) => {
    if (l === '  --ov-atencao: #facc15;') return [l, '  --ov-atencao-alta: #fb923c;'];
    if (l === '  --ov-atencao: #a16207;') return [l, '  --ov-atencao-alta: #ea580c;'];
    return [TROCA[l] ?? l];
  });
  assert.equal(esperado.length, antes.length + 2);
  assert.deepEqual(linhas(ler('css/tokens.css')), esperado);
});

test('casca.css continua importável sozinho, sem outline: none nem !important novo; o ponto em nenhum outro CSS', () => {
  const atual = ler('css/casca.css');
  assert.deepEqual(problemasDeBase('casca.css', atual), []);
  assert.doesNotMatch(atual, /outline:\s*(none|0)\b/);
  assert.equal((semComentario(atual).match(/!important/g) ?? []).length, (semComentario(ler(FIX)).match(/!important/g) ?? []).length);
  for (const nome of readdirSync(url('css')).filter((n) => n.endsWith('.css') && n !== 'casca.css')) {
    assert.doesNotMatch(semComentario(ler(`css/${nome}`)), /\.ov-estado\[data-tom="atencao-alta"\]/, nome);
  }
});

// ---------- contraste calculado (WCAG 2.x): ponto, 3:1 ou mais ----------

const rgb = (cor) => { const h = cor.replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
// A cor composta sobre um fundo opaco (o fundo da tag no escuro é translúcido).
const sobre = (cor, fundo) => {
  const m = cor.match(/^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)$/);
  if (!m) return rgb(cor);
  const a = +m[4];
  return [+m[1], +m[2], +m[3]].map((v, i) => Math.round(v * a + rgb(fundo)[i] * (1 - a)));
};
const linear = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const lum = (c) => { const [r, g, b] = c.map(linear); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const SUPERFICIES = ['ov-fundo', 'ov-superficie', 'ov-superficie-elevada', 'ov-superficie-recuada'];

const tokensAtuais = () => Object.fromEntries(listaDeTokens(JSON.parse(ler('tokens/tokens.json'))).map((t) => [t.name, t.value]));

test('contraste: o ponto laranja sobre toda superfície dos dois temas, 3:1 ou mais (ícone/ponto); a pior de cada tema é a do README', () => {
  const tokens = tokensAtuais();
  const pior = {};
  for (const tema of ['escuro', 'claro']) {
    const cor = tokens['ov-atencao-alta'][tema];
    assert.match(cor, /^#[0-9a-f]{6}$/, `${tema}: o ponto é opaco`);
    const medidas = SUPERFICIES.map((s) => contraste(rgb(cor), rgb(tokens[s][tema])));
    for (const [i, m] of medidas.entries()) assert.ok(m >= 3, `${tema} sobre ${SUPERFICIES[i]}: ${m.toFixed(2)}:1`);
    pior[tema] = Math.min(...medidas);
  }
  assert.equal(pior.escuro.toFixed(2), '6.98', 'escuro, na superfície elevada');
  assert.equal(pior.claro.toFixed(2), '3.16', 'claro, no fundo');
});

// Distância de cor (CIE76, em Lab) do ponto laranja aos pontos vizinhos da
// escala, a atenção (amarela) e o erro (vermelho). No claro o laranja fica
// mais perto do erro (23,3) que da atenção (36,9); no escuro, 40,9 e 39,7.
const lab = (c) => {
  const [r, g, b] = c.map(linear);
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const [X, Y, Z] = [(r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047, r * 0.2126 + g * 0.7152 + b * 0.0722, (r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883];
  return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))];
};
const distancia = (a, b) => { const [p, q] = [lab(a), lab(b)]; return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); };

test('distinto: o ponto laranja a 20 ou mais da atenção e do erro nos dois temas; mais longe do marrom da v3.37.0 no claro', () => {
  const tokens = tokensAtuais();
  const medidas = {};
  for (const tema of ['escuro', 'claro']) {
    const cor = rgb(tokens['ov-atencao-alta'][tema]);
    for (const outro of ['ov-atencao', 'ov-erro']) {
      const d = distancia(cor, rgb(tokens[outro][tema]));
      assert.ok(d >= 20, `${tema}: contra ${outro}, ${d.toFixed(1)}`);
      medidas[`${tema}|${outro}`] = d.toFixed(1);
    }
  }
  assert.deepEqual(medidas, { 'escuro|ov-atencao': '40.9', 'escuro|ov-erro': '39.7', 'claro|ov-atencao': '36.9', 'claro|ov-erro': '23.3' });
  // O ponto da v3.37.0 no claro (#7c2d12) ficava a 29,7 da atenção; o novo fica a 36,9.
  const velho = distancia(rgb(TOKENS_ALTERADOS['ov-tag-atencao-alta-texto'].antes.claro), rgb(tokens['ov-atencao'].claro));
  assert.ok(distancia(rgb(VALOR.claro), rgb(tokens['ov-atencao'].claro)) > velho);
});

// ---------- a tag laranja: o laranja não pode pesar mais que o erro ----------

test('tag laranja: texto sobre o fundo 6,1:1 ou mais em toda superfície dos dois temas; as piores são as do README', () => {
  const tokens = tokensAtuais();
  const pior = {};
  for (const tema of ['escuro', 'claro']) {
    const medidas = SUPERFICIES.map((s) => contraste(rgb(tokens['ov-tag-atencao-alta-texto'][tema]), sobre(tokens['ov-tag-atencao-alta-fundo'][tema], tokens[s][tema])));
    for (const [i, m] of medidas.entries()) assert.ok(m >= 6.1, `${tema} sobre ${SUPERFICIES[i]}: ${m.toFixed(2)}:1`);
    pior[tema] = Math.min(...medidas);
  }
  assert.equal(pior.escuro.toFixed(2), '7.56', 'escuro, na superfície elevada');
  assert.equal(pior.claro.toFixed(2), '6.38', 'claro (fundo opaco)');
});

// No claro os três textos são escuros e quem separa é o fundo (12,9 do
// erro): entre textos, 12 ou mais (decisão de 12/12); no escuro, 20 ou mais.
test('tag laranja distinta: fundos a 10 ou mais da atenção e do erro em toda superfície; textos a 20 ou mais no escuro e 12 ou mais no claro', () => {
  const tokens = tokensAtuais();
  const piorFundo = {};
  for (const tema of ['escuro', 'claro']) {
    for (const outro of ['atencao', 'erro']) {
      const dt = distancia(rgb(tokens['ov-tag-atencao-alta-texto'][tema]), rgb(tokens[`ov-tag-${outro}-texto`][tema]));
      assert.ok(dt >= (tema === 'escuro' ? 20 : 12), `${tema}: texto contra ${outro}, ${dt.toFixed(1)}`);
      const fundo = (tom, s) => sobre(tokens[`ov-tag-${tom}-fundo`][tema], tokens[s][tema]);
      const df = SUPERFICIES.map((s) => distancia(fundo('atencao-alta', s), fundo(outro, s)));
      for (const [i, d] of df.entries()) assert.ok(d >= 10, `${tema}/${SUPERFICIES[i]}: fundo contra ${outro}, ${d.toFixed(1)}`);
      piorFundo[`${tema}|${outro}`] = Math.min(...df).toFixed(1);
    }
  }
  assert.deepEqual(piorFundo, { 'escuro|atencao': '11.9', 'escuro|erro': '10.1', 'claro|atencao': '10.4', 'claro|erro': '12.9' });
  assert.equal(distancia(rgb(tokens['ov-tag-atencao-alta-texto'].claro), rgb(tokens['ov-tag-erro-texto'].claro)).toFixed(1), '12.5');
});

test('tag laranja no meio da escala: no claro, luminância do fundo atenção > atenção alta > erro; no escuro, opacidade do fundo laranja abaixo da do erro', () => {
  const tokens = tokensAtuais();
  const l = (tom) => lum(rgb(tokens[`ov-tag-${tom}-fundo`].claro));
  assert.ok(l('atencao') > l('atencao-alta'), `atenção ${l('atencao').toFixed(3)} > atenção alta ${l('atencao-alta').toFixed(3)}`);
  assert.ok(l('atencao-alta') > l('erro'), `atenção alta ${l('atencao-alta').toFixed(3)} > erro ${l('erro').toFixed(3)}`);
  assert.deepEqual(['atencao', 'atencao-alta', 'erro'].map((t) => l(t).toFixed(3)), ['0.893', '0.866', '0.810']);
  const alfa = (tom) => +tokens[`ov-tag-${tom}-fundo`].escuro.match(/,\s*([\d.]+)\)$/)[1];
  assert.ok(alfa('atencao-alta') < alfa('erro'), 'escuro: abaixo da opacidade do erro');
  assert.ok(alfa('atencao-alta') >= alfa('atencao'), 'escuro: não abaixo da opacidade da atenção');
});

// ---------- os arquivos que não mudam ----------

const DA_V3370 = {
  'css/controles.css': '373bacd93eb40a82c6f763d57dba0085018f983ff9a7dfaefd9c5695a2af2e2f',
  'css/fontes.css': '247c7154589b920f39e0d4d3a78e73b8eafd5fc8a341f79abc2de71f4d24e7c7',
  'css/impressao.css': 'caa847f2a4f114828ac12e95ddbc68e47b89ec6b616bf5014121d0f28c52deaf',
  'css/janelas.css': 'f21e3f8d5055de8a72a3deb4da6253d512487060ceca731be1553750ed22fe00',
  'css/onevessel.css': '0c6cd31589e4e715e1e7458fc939248da8e6ea3fcf18bb702500160b3d237c01',
  'css/previa.css': '381b9e557fb598785fbe0caed5e322dec6912afe4ec63a8391c159110259554e',
  'css/relatorio.css': '4e541be44ca429a6f113b4fe29478477f9c914af709fddcd2f4556cf22ac50b1',
  'css/telas.css': 'a17d90755b79f017ba44055783c7c045432e04db6eb2a6aa08b268ce041f5fac',
  'js/alteracoes-nucleo.d.ts': 'b802858cef25fd528dcf1ef15eb2165eb4aa73d8376a7c4f55044046c5c89c7a',
  'js/alteracoes-nucleo.js': '3275de25a16812f027b05c60b8de52ea78eb9bce2143166437241c4a5b62cc71',
  'js/barra-nucleo.d.ts': '2d8d8da847e9806ad6a9f83dc704a27093af8c08e7c936b98f562b4d03f627c8',
  'js/barra-nucleo.js': 'b011ba7cb2cf663aa10831d8413e38e81da1415e5502169601089034428a6e1e',
  'js/camada.d.ts': '6bdde06e7102cdd9f324d54b3eee2bb78be3cb9c5b158378c4cab09277682cb2',
  'js/camada.js': '45a04d3a63f1ccf2910e6cc347ebc01efe64182bcf30489921f4fb93e8a66c69',
  'js/datas.d.ts': 'f03e597347ab9f6153cdee5c0d8134ee444b19bcfd7c194805f0b66eed14b181',
  'js/datas.js': '553a02c5a53509b091d31b5b05f22d3957bd81b1bfba26f0c29a907cc4d15eea',
  'js/embarcacao-nucleo.d.ts': '30aad463fe35146a2c85226960c87af954eecb769dc540c24f08e7fce143379c',
  'js/embarcacao-nucleo.js': '79eaf167ecd5a6c14bf0b81f03f7dc4003431602b1cdfe621f7382fba70c2e45',
  'js/filtro-nucleo.d.ts': 'eea598afc57ba2c33fa7f73c45a998e07ae0dc466a6e30613e94506d64a8c3c2',
  'js/filtro-nucleo.js': 'e261b28b16cf397aa957baef59e7cec2e1fdfa5c02d3e87c01d6a64dbb302ad5',
  'js/foco-preso.d.ts': '4f4282234d45a8c9402ea2a5e71f568d6ec5b79d3f5579cd36f3b50209254821',
  'js/foco-preso.js': 'f9e36b7575c949c5d97ec1286f76cc9e5c84f73647201372dc646cfe35e7052c',
  'js/lateral-nucleo.d.ts': '22ba640a788d8bab28d97b1109b66b6fdde1aab9e001b422ba1c5f8dcf234485',
  'js/lateral-nucleo.js': '7dba92ae5496d8c33f1a9503f8c6157827bf8e7358aabd22710d22d8ca6e7323',
  'js/menu-nucleo.d.ts': 'c5d69017f5d9b5a1827f1ee5175f697dcbcbf49d356d7b692fd3e6fc87a16cc8',
  'js/menu-nucleo.js': '794ddaefa8f7f130e732fa3f26dfa36389179de70f99c840f826336c3350f0da',
  'js/paginacao-nucleo.d.ts': 'c72e3a4ecabe21d9dfcf20096e55391042c61f87c0d25240d2d7e1c2763d1be8',
  'js/paginacao-nucleo.js': '31997ddc2144344f970770c943310baeb3ad191f9da6910d4ab8959c64e1873f',
  'js/paleta-nucleo.d.ts': 'a0117772ce0439bfbf044397e11e4d61db38afa831a7d82e4ea7be82ba1b9450',
  'js/paleta-nucleo.js': '79882b9d8f636c4daec672b2475474ee999f56d0240cc0b525d30dad4fbfc7fc',
  'js/teclas-da-lista.d.ts': 'efb47465a1bde7f5dbd65b1a5296955d4ecd2d74e18b675099e87c8d136a03e4',
  'js/teclas-da-lista.js': 'e8c4ea0a969926a1c21c487ff6d358c07b44734323f6abc5894570c7c2bc3e79',
  'js/teclas-da-tabela.d.ts': '7c7c3f334d54ecb0810939914e819a1929afb7447ebfe8aa2a8f4497934da7f3',
  'js/teclas-da-tabela.js': 'fb950d7d9178a5ec6a0cc9e25eb17c6c5548838483f720474beee2e56d4dd9dd',
  'js/teclas-das-abas.d.ts': '0ab8a7a0bc0fbdb435bca3a844403bf6fb492000e8d4c26dd40f43c11b304c6c',
  'js/teclas-das-abas.js': '92daaf05a306d2f767ec2348d333ad0763a42d00105fa75f01e9e4962e1d9964',
  'js/teclas-do-painel.d.ts': '5ea8b24465c5f75a452affc2cfbc858e0cbdc33c458b548b1b02dd93cb8751fc',
  'js/teclas-do-painel.js': '890e36d9f5d26cdb9f6af6d16961bccc1b53ad4b910aea1536d63f9e71714c6d',
  'js/tema-nucleo.d.ts': '9088cd4bea8fe0941a6d1ab20a1c27b12a35a11985a94922f5ca729810ec175e',
  'js/tema-nucleo.js': '43e61c4c41979c0252e52f5e26ace63b507d5c4f551d4ed18fcf0b9bfa6f7764',
  'js/texto.d.ts': '3ab09a6ceeaefea03a0e60b0aa423b3a4ea80f5b70f094eea03e4a1e294b1b09',
  'js/texto.js': '95f98b2d6ba6e3215deb415ceaf8d22b65a7126b45ded877d3b7028dc3e2205d',
  'js/toast-acao.d.ts': 'ab93d78506797397d7e261db5b21a45eb634dea120ed06b71636ed0c146ea9ed',
  'js/toast-acao.js': 'd6e9298f5773a4d1ab3c122224ddb11345554fd1dced18ebf72f499fa9f02458',
  'js/toast-nucleo.d.ts': '3a017e3c0e3c2d2a14787aa0d3074b1f1ff57f747cb9595800e691a186e5448d',
  'js/toast-nucleo.js': 'e647098ae7813e085e5094afd28775442ec1241e75a7106c43a0c8fb23226dce',
  'tailwind/preset.js': '17bd2f3ddea62c2ab5e675a5e0f3aa04dd193366faef1c4062ff413aa51e90c6',
};

test('os outros CSS, o preset e todo js/ com os bytes da v3.37.0; nenhum arquivo nasce nem some; as fixtures são as da tag', () => {
  for (const [arquivo, sha] of Object.entries(DA_V3370)) assert.equal(sha256(arquivo), sha, arquivo);
  const css = readdirSync(url('css')).filter((n) => n.endsWith('.css')).map((n) => `css/${n}`).sort();
  assert.deepEqual(css, [...Object.keys(DA_V3370).filter((a) => a.startsWith('css/')), 'css/casca.css', 'css/tokens.css'].sort(), 'nenhum CSS nasce nem some');
  const js = readdirSync(url('js')).filter((n) => /\.(js|d\.ts)$/.test(n) && !n.startsWith('painel-filtros-nucleo.') && !n.startsWith('larguras-')).map((n) => `js/${n}`).sort();
  assert.deepEqual(js, Object.keys(DA_V3370).filter((a) => a.startsWith('js/')).sort(), 'nenhum js nasce nem some');
  assert.equal(sha256(FIX), 'e1970a2f277cf43666a5e84c6cb9cbb0e08b3522f89a43b7ff54a5422009acd2', 'casca da tag v3.37.0');
  assert.equal(sha256(FIX_TOKENS.css), '634de8de65aa3631727a829ee6b5a9a0a2fb5ffd3b7bbf221dd08d79fc074948', 'tokens.css da tag v3.37.0');
  assert.equal(sha256(FIX_TOKENS.json), '7506dbf7b812b2339d4a39ba4abaac554a6e85d481d1467a3e001300d524f92d', 'tokens.json da tag v3.37.0');
});

// ---------- package.json, README e exemplo ----------

// Desde a v3.39.0, a versão e a tag ficam com o teste da versão mais nova.
test('package.json com os mesmos exports; README com a seção, a regra, o contraste e a adoção; exemplo nos dois temas', () => {
  assert.equal(Object.keys(pacote.exports).filter((k) => !['./js/painel-filtros-nucleo.js', './js/larguras-nucleo.js', './js/larguras-divisa.js'].includes(k)).length, 34, 'nenhum export muda');
  const titulo = '### Ponto de estado atencao-alta, o token ov-atencao-alta e a tag laranja abaixo do erro (v3.38.0)';
  const anterior = '### Tom atencao-alta da tag (v3.37.0)';
  assert.equal(leiame.split(titulo).length, 2);
  assert.ok(leiame.indexOf(titulo) < leiame.indexOf(anterior), 'a seção nova antes da anterior');
  const secao = leiame.slice(leiame.indexOf(titulo), leiame.indexOf(anterior));
  assert.match(secao, /<span class="ov-estado" data-tom="atencao-alta">/);
  for (const v of ['ov-atencao-alta', '#fb923c', '#ea580c', '6,98:1', '3,16:1', '23,3', '.ov-tag[data-tom="atencao-alta"] .ov-tag-ponto',
    'rgba(249,115,22,.17)', '#ffedd5', '#9a3412', '7,56:1', '6,38:1', '0,893', '0,866', '0,810', 'não pode pesar mais que o erro']) assert.ok(secao.includes(v), v);
  for (const t of ['ov-tag-atencao-alta-fundo', 'ov-tag-atencao-alta-texto']) assert.ok(secao.includes('`' + t + '`'), t);
  assert.match(secao, /\*\*Alteradas pelo nome:\*\* `\.ov-tag\[data-tom="atencao-alta"\] \.ov-tag-ponto`/);
  assert.match(secao, /\*\*O que muda na tela dos apps:\*\*/);
  assert.match(secao, /\*\*Certificados:\*\*/);
  assert.doesNotMatch(leiame, /@[a-z0-9-]+\.[a-z]{2,}/i, 'nenhum e-mail');
  const inicio = exemplo.indexOf('<section class="secao estados-tags">');
  const secaoEx = exemplo.slice(inicio, exemplo.indexOf('</section>', inicio));
  const meio = secaoEx.indexOf('data-theme="claro"');
  for (const [tema, bloco] of [['escuro', secaoEx.slice(0, meio)], ['claro', secaoEx.slice(meio)]]) {
    const pontos = [...bloco.matchAll(/<span class="ov-estado" data-tom="([a-z-]+)">/g)].map((m) => m[1]);
    assert.deepEqual(pontos, ['neutro', 'info', 'andamento', 'atencao-alta', 'erro', 'sucesso'], `${tema}: o laranja entre o amarelo e o vermelho`);
  }
});

// ---------- medido no navegador ----------

let chromium = null;
let motivo = '';
try {
  ({ chromium } = await import('playwright'));
  const navegador = await chromium.launch();
  await navegador.close();
} catch (erro) {
  chromium = null;
  motivo = `sem o Chromium do Playwright (npx playwright install chromium): ${erro.message.split('\n')[0]}`;
}

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const TIPOS = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
const servir = () => new Promise((resolve) => {
  const servidor = createServer((pedido, resposta) => {
    const caminho = normalize(join(RAIZ, decodeURIComponent(new URL(pedido.url, 'http://x').pathname)));
    if (!caminho.startsWith(RAIZ) || !existsSync(caminho)) { resposta.writeHead(404); resposta.end(); return; }
    resposta.writeHead(200, { 'content-type': TIPOS[extname(caminho)] ?? 'application/octet-stream' });
    resposta.end(readFileSync(caminho));
  });
  servidor.listen(0, '127.0.0.1', () => resolve(servidor));
});

test('medido no exemplo: os dois pontos laranja no ov-atencao-alta nos dois temas, a tag com o fundo e o texto novos, a palavra igual à dos outros tons', { skip: chromium ? false : motivo }, async () => {
  const servidor = await servir();
  const navegador = await chromium.launch();
  try {
    const pagina = await navegador.newPage({ viewport: { width: 1280, height: 800 } });
    await pagina.goto(`http://127.0.0.1:${servidor.address().port}/exemplo/index.html`, { waitUntil: 'networkidle' });
    const cores = await pagina.evaluate(() => Object.fromEntries(['escuro', 'claro'].map((tema) => {
      const m = document.querySelector(`.estados-tags .controles-moldura[data-theme="${tema}"]`);
      const ponto = (sel) => getComputedStyle(m.querySelector(sel), '::before').backgroundColor;
      return [tema, {
        alta: ponto('.ov-estado[data-tom="atencao-alta"]'),
        tagPonto: getComputedStyle(m.querySelector('.ov-tag[data-tom="atencao-alta"] .ov-tag-ponto')).backgroundColor,
        neutro: ponto('.ov-estado[data-tom="neutro"]'),
        texto: getComputedStyle(m.querySelector('.ov-tag[data-tom="atencao-alta"]')).color,
        fundo: getComputedStyle(m.querySelector('.ov-tag[data-tom="atencao-alta"]')).backgroundColor,
        palavra: [getComputedStyle(m.querySelector('.ov-estado[data-tom="atencao-alta"]')).color, getComputedStyle(m.querySelector('.ov-estado[data-tom="erro"]')).color],
      }];
    })));
    assert.equal(cores.escuro.alta, 'rgb(251, 146, 60)');
    assert.equal(cores.claro.alta, 'rgb(234, 88, 12)');
    assert.deepEqual([cores.escuro.fundo, cores.escuro.texto], ['rgba(249, 115, 22, 0.17)', 'rgb(253, 186, 116)'], 'a tag no escuro');
    assert.deepEqual([cores.claro.fundo, cores.claro.texto], ['rgb(255, 237, 213)', 'rgb(154, 52, 18)'], 'a tag no claro');
    for (const tema of ['escuro', 'claro']) {
      assert.equal(cores[tema].alta, cores[tema].tagPonto, `${tema}: o ponto de estado e o da tag iguais`);
      assert.notEqual(cores[tema].alta, cores[tema].neutro, `${tema}: não cai no neutro`);
      assert.equal(cores[tema].palavra[0], cores[tema].palavra[1], `${tema}: a palavra como a dos outros tons`);
    }
  } finally {
    await navegador.close();
    servidor.close();
  }
});
