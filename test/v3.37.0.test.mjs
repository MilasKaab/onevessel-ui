// v3.37.0 (implementacao.md, "[Suíte] Tom novo de tag pastel: atencao-alta
// (laranja, "atenção maior")", decidido pelo Salim em 11/12, 17h35): nasce o
// tom atencao-alta da .ov-tag, laranja, entre a atenção (amarela, que não
// muda) e o erro: precisa de alguém logo. Valores da opção B do levantamento:
// escuro fundo rgba(249,115,22,.20) e texto #fdba74; claro fundo #fed7aa e
// texto #7c2d12. O ponto do cabeçalho com contagem usa a cor do texto (não há
// token de ponto laranja de estado).
// Minor pela regra do pacote (tokens e regras novos): as fixtures da v3.36.0
// (da tag, fixas) ficam iguais regra a regra e linha a linha; nada é
// alterado pelo nome.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { extname, join, normalize } from 'node:path';

import { problemasDeBase, regras, semComentario } from '../scripts/css-regras.mjs';

// Desde a v3.38.0, a casca e os tokens são lidos pelas fixtures da v3.37.0
// (os bytes da tag, fixos): o ponto atencao-alta e o token ov-atencao-alta
// mudam os três.
// Desde a v3.39.0, o telas.css é lido pela fixture da v3.38.0 (os bytes da
// tag, fixos; iguais aos desta versão): o painel de filtros muda as telas, e
// o painel-filtros-nucleo.js (e o export dele) fica fora da conta.
const FIXTURAS_V3370 = {
  'css/telas.css': 'test/fixtures/telas-v3.38.0.css',
  'css/casca.css': 'test/fixtures/casca-v3.37.0.css',
  'css/tokens.css': 'test/fixtures/tokens-v3.37.0.css',
  'tokens/tokens.json': 'test/fixtures/tokens-v3.37.0.json',
  // Desde a v3.43.0 (larguras móveis), o janelas.css é lido pela fixture
  // da v3.42.0 (os bytes da tag, fixos).
  'css/janelas.css': 'test/fixtures/janelas-v3.42.0.css',
};
const url = (p) => new URL(`../${FIXTURAS_V3370[p] ?? p}`, import.meta.url);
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

const FIX = {
  casca: 'test/fixtures/casca-v3.36.0.css',
  tokensCss: 'test/fixtures/tokens-v3.36.0.css',
  tokensJson: 'test/fixtures/tokens-v3.36.0.json',
};
const TOM = '.ov-tag[data-tom="atencao-alta"]';
const NOVAS = {
  [`|${TOM}`]: ['background: var(--ov-tag-atencao-alta-fundo)', 'color: var(--ov-tag-atencao-alta-texto)'],
  [`|${TOM} .ov-tag-ponto`]: ['background: var(--ov-tag-atencao-alta-texto)'],
};
const VALORES = {
  'ov-tag-atencao-alta-fundo': { escuro: 'rgba(249,115,22,.20)', claro: '#fed7aa' },
  'ov-tag-atencao-alta-texto': { escuro: '#fdba74', claro: '#7c2d12' },
};

// ---------- casca.css: regra a regra contra a tag v3.36.0 ----------

test('css/casca.css: toda regra da v3.36.0 igual; nascem só as duas do tom, cada uma logo depois da da atenção; as velhas na mesma ordem', () => {
  const ATUAL = ler('css/casca.css');
  const ANTES = ler(FIX.casca);
  for (const r of regras(ANTES)) {
    for (const s of r.seletores) assert.deepEqual(declaracoesEm(ATUAL, r.media, s), declaracoesEm(ANTES, r.media, s), `${r.media}|${s}`);
  }
  const velhas = chaves(ANTES);
  const agora = chaves(ATUAL);
  assert.deepEqual(velhas.filter((c) => !agora.includes(c)), [], 'nada some');
  assert.deepEqual(agora.filter((c) => !velhas.includes(c)), Object.keys(NOVAS), 'o que nasce, nesta ordem');
  assert.deepEqual(agora.filter((c) => velhas.includes(c)), velhas, 'a ordem das velhas');
  assert.equal(agora[agora.indexOf(`|${TOM}`) - 1], '|.ov-tag[data-tom="atencao"]');
  assert.equal(agora[agora.indexOf(`|${TOM} .ov-tag-ponto`) - 1], '|.ov-tag[data-tom="atencao"] .ov-tag-ponto');
  for (const [chave, esperadas] of Object.entries(NOVAS)) assert.deepEqual(declaracoesEm(ATUAL, '', chave.slice(1)), esperadas, chave);
});

test('casca.css continua importável sozinho, sem outline: none nem !important novo; o tom em nenhum outro CSS', () => {
  const atual = ler('css/casca.css');
  assert.deepEqual(problemasDeBase('casca.css', atual), []);
  assert.doesNotMatch(atual, /outline:\s*(none|0)\b/);
  assert.equal((semComentario(atual).match(/!important/g) ?? []).length, (semComentario(ler(FIX.casca)).match(/!important/g) ?? []).length);
  for (const nome of readdirSync(url('css')).filter((n) => n.endsWith('.css') && !['casca.css', 'tokens.css'].includes(n))) {
    assert.doesNotMatch(semComentario(ler(`css/${nome}`)), /atencao-alta/, nome);
  }
});

// ---------- tokens: só os dois novos, depois dos da atenção ----------

const listaDeTokens = (json) => json.color.tokens;

test('tokens.json: igual ao da v3.36.0 com os dois tokens novos logo depois do ov-tag-atencao-texto', () => {
  const json = JSON.parse(ler('tokens/tokens.json'));
  const jsonAntes = JSON.parse(ler(FIX.tokensJson));
  const antes = listaDeTokens(jsonAntes);
  const agora = listaDeTokens(json);
  const i = antes.findIndex((t) => t.name === 'ov-tag-atencao-texto');
  const novos = agora.slice(i + 1, i + 3);
  assert.deepEqual(novos.map((t) => t.name), Object.keys(VALORES));
  for (const t of novos) assert.deepEqual(t.value, VALORES[t.name], t.name);
  assert.deepEqual([...agora.slice(0, i + 1), ...agora.slice(i + 3)], antes, 'nenhum token velho muda');
  const resto = (j) => ({ ...j, color: { ...j.color, tokens: null } });
  assert.deepEqual(resto(json), resto(jsonAntes), 'o resto do tokens.json igual');
});

test('tokens.css: igual ao da v3.36.0 com as quatro linhas novas, depois do texto da atenção em cada tema', () => {
  const linhas = (t) => t.split('\n');
  const antes = linhas(ler(FIX.tokensCss));
  const esperado = antes.flatMap((l) => {
    if (l === '  --ov-tag-atencao-texto: #fde68a;') return [l, '  --ov-tag-atencao-alta-fundo: rgba(249,115,22,.20);', '  --ov-tag-atencao-alta-texto: #fdba74;'];
    if (l === '  --ov-tag-atencao-texto: #854d0e;') return [l, '  --ov-tag-atencao-alta-fundo: #fed7aa;', '  --ov-tag-atencao-alta-texto: #7c2d12;'];
    return [l];
  });
  assert.equal(esperado.length, antes.length + 4);
  assert.deepEqual(linhas(ler('css/tokens.css')), esperado);
});

// ---------- contraste calculado (WCAG 2.x) ----------

const rgb = (cor) => {
  const m = cor.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)$/);
  if (m) return { c: [+m[1], +m[2], +m[3]], a: m[4] === undefined ? 1 : +m[4] };
  const h = cor.replace('#', '');
  return { c: [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)), a: 1 };
};
// A cor composta sobre um fundo opaco (o fundo do escuro é translúcido).
const sobre = (cor, fundo) => { const f = rgb(cor); const b = rgb(fundo).c; return f.c.map((v, i) => Math.round(v * f.a + b[i] * (1 - f.a))); };
const linear = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const lum = (c) => { const [r, g, b] = c.map(linear); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const SUPERFICIES = ['ov-fundo', 'ov-superficie', 'ov-superficie-elevada', 'ov-superficie-recuada'];
const tokensAtuais = () => Object.fromEntries(listaDeTokens(JSON.parse(ler('tokens/tokens.json'))).map((t) => [t.name, t.value]));

test('contraste: o texto sobre o fundo da tag, em toda superfície dos dois temas, 4,5:1 ou mais (e 6,1:1 ou mais, como diz o comentário da .ov-tag); a pior é a do levantamento', () => {
  const tokens = tokensAtuais();
  const pior = {};
  for (const tema of ['escuro', 'claro']) {
    const medidas = SUPERFICIES.map((s) => contraste(rgb(tokens['ov-tag-atencao-alta-texto'][tema]).c, sobre(tokens['ov-tag-atencao-alta-fundo'][tema], tokens[s][tema])));
    pior[tema] = Math.min(...medidas);
    for (const [i, m] of medidas.entries()) {
      assert.ok(m >= 4.5, `${tema} sobre ${SUPERFICIES[i]}: ${m.toFixed(2)}:1`);
      assert.ok(m >= 6.1, `${tema} sobre ${SUPERFICIES[i]}: ${m.toFixed(2)}:1`);
    }
  }
  assert.equal(pior.escuro.toFixed(2), '7.15', 'escuro, na superfície elevada');
  assert.equal(pior.claro.toFixed(2), '6.92', 'claro (fundo opaco)');
});

// Distância de cor (CIE76, em Lab) do tom novo à atenção e ao erro: no
// escuro, onde a atenção é o mesmo amarelo do andamento, o laranja precisa
// ficar longe dos dois vizinhos da escala.
const lab = (c) => {
  const [r, g, b] = c.map(linear);
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const [X, Y, Z] = [(r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047, r * 0.2126 + g * 0.7152 + b * 0.0722, (r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883];
  return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))];
};
const distancia = (a, b) => { const [p, q] = [lab(a), lab(b)]; return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); };

// No claro os três textos são escuros para dar contraste (marrom, marrom
// avermelhado, vinho: 18,9 da atenção e 17,6 do erro); quem separa é o
// fundo. No escuro o texto é claro e separa mais (23,6 e 38,1).
test('distinto: fundo (10 ou mais, em toda superfície) e texto (20 ou mais no escuro, 15 no claro) longe da atenção e do erro', () => {
  const tokens = tokensAtuais();
  for (const tema of ['escuro', 'claro']) {
    for (const outro of ['atencao', 'erro']) {
      assert.ok(distancia(rgb(tokens['ov-tag-atencao-alta-texto'][tema]).c, rgb(tokens[`ov-tag-${outro}-texto`][tema]).c) >= (tema === 'escuro' ? 20 : 15), `${tema}: texto contra ${outro}`);
      for (const s of SUPERFICIES) {
        const fundo = (tom) => sobre(tokens[`ov-tag-${tom}-fundo`][tema], tokens[s][tema]);
        assert.ok(distancia(fundo('atencao-alta'), fundo(outro)) >= 10, `${tema}/${s}: fundo contra ${outro}`);
      }
    }
  }
});

// ---------- os arquivos que não mudam ----------

const DA_V3360 = {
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

test('os outros CSS, o preset e todo js/ com os bytes da v3.36.0; nenhum arquivo nasce nem some; as fixtures são as da tag', () => {
  for (const [arquivo, sha] of Object.entries(DA_V3360)) assert.equal(sha256(arquivo), sha, arquivo);
  const css = readdirSync(url('css')).filter((n) => n.endsWith('.css')).map((n) => `css/${n}`).sort();
  assert.deepEqual(css, [...Object.keys(DA_V3360).filter((a) => a.startsWith('css/')), 'css/casca.css', 'css/tokens.css'].sort(), 'nenhum CSS nasce nem some');
  const js = readdirSync(url('js')).filter((n) => /\.(js|d\.ts)$/.test(n) && !n.startsWith('painel-filtros-nucleo.') && !n.startsWith('larguras-')).map((n) => `js/${n}`).sort();
  assert.deepEqual(js, Object.keys(DA_V3360).filter((a) => a.startsWith('js/')).sort(), 'nenhum js nasce nem some');
  assert.equal(sha256(FIX.casca), '96a91d59667ca154bf1e802bf4e6725734efb601edaeb8e8f30d452f974aeff9', 'casca da tag v3.36.0');
  assert.equal(sha256(FIX.tokensCss), '54ab5fbf16ee95db775db35fb8cb1d78b6d9ed985e3181acb49a21f304757557', 'tokens.css da tag v3.36.0');
  assert.equal(sha256(FIX.tokensJson), '86dc38074bbfe319bedf34981c3ffa5b163d77b80683ff25b499ae377b97ef26', 'tokens.json da tag v3.36.0');
});

// ---------- package.json, README e exemplo ----------

// Desde a v3.38.0, a versão e a tag ficam com o teste da versão mais nova.
test('package.json com os mesmos exports; README com a seção, os valores, o contraste e a adoção; exemplo nos dois temas', () => {
  assert.equal(Object.keys(pacote.exports).filter((k) => !['./js/painel-filtros-nucleo.js', './js/larguras-nucleo.js', './js/larguras-divisa.js'].includes(k)).length, 34, 'nenhum export muda');
  const titulo = '### Tom atencao-alta da tag (v3.37.0)';
  const anterior = '### Barra de ações em massa no celular (v3.36.0)';
  assert.equal(leiame.split(titulo).length, 2);
  assert.ok(leiame.indexOf(titulo) < leiame.indexOf(anterior), 'a seção nova antes da anterior');
  const secao = leiame.slice(leiame.indexOf(titulo), leiame.indexOf(anterior));
  assert.match(secao, /<span class="ov-tag" data-tom="atencao-alta">/);
  for (const v of ['rgba(249,115,22,.20)', '#fdba74', '#fed7aa', '#7c2d12', '7,15:1', '6,92:1']) assert.ok(secao.includes(v), v);
  assert.match(secao, /\*\*Alteradas pelo nome:\*\* nenhuma/);
  assert.match(secao, /\*\*O que muda na tela dos apps:\*\*/);
  assert.match(secao, /\*\*Certificados:\*\*/);
  assert.doesNotMatch(leiame, /@[a-z0-9-]+\.[a-z]{2,}/i, 'nenhum e-mail');
  const inicio = exemplo.indexOf('<section class="secao estados-tags">');
  const secaoEx = exemplo.slice(inicio, exemplo.indexOf('</section>', inicio));
  const meio = secaoEx.indexOf('data-theme="claro"');
  for (const [tema, bloco] of [['escuro', secaoEx.slice(0, meio)], ['claro', secaoEx.slice(meio)]]) {
    const tags = [...bloco.matchAll(/<span class="ov-tag" data-tom="([a-z-]+)">(?!<span)/g)].map((m) => m[1]);
    const i = tags.indexOf('atencao-alta');
    assert.ok(i > 0, `${tema}: a tag laranja`);
    assert.deepEqual([tags[i - 1], tags[i + 1]], ['atencao', 'erro'], `${tema}: entre a atenção e o erro`);
    assert.match(bloco, /data-tom="atencao-alta"><span class="ov-tag-ponto"><\/span>/, `${tema}: com ponto e contagem`);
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

test('medido no exemplo: a atenção igual à da v3.36.0', { skip: chromium ? false : motivo }, async () => {
  const servidor = await servir();
  const navegador = await chromium.launch();
  try {
    const pagina = await navegador.newPage({ viewport: { width: 1280, height: 800 } });
    await pagina.goto(`http://127.0.0.1:${servidor.address().port}/exemplo/index.html`, { waitUntil: 'networkidle' });
    const cores = await pagina.evaluate(() => Object.fromEntries(['escuro', 'claro'].map((tema) => {
      const m = document.querySelector(`.estados-tags .controles-moldura[data-theme="${tema}"]`);
      const cs = (sel) => getComputedStyle(m.querySelector(sel));
      return [tema, {
        atencao: [cs('.ov-tag[data-tom="atencao"]').backgroundColor, cs('.ov-tag[data-tom="atencao"]').color],
      }];
    })));
    // Desde a v3.38.0, o fundo e o texto da tag laranja mudam (a hierarquia
    // atenção < atenção alta < erro): medidos no teste da v3.38.0.
    // Desde a v3.38.0, o ponto vem do ov-atencao-alta: medido no teste da v3.38.0.
    assert.deepEqual(cores.escuro.atencao, ['rgba(250, 204, 21, 0.16)', 'rgb(253, 230, 138)'], 'a atenção não muda');
    assert.deepEqual(cores.claro.atencao, ['rgb(254, 243, 199)', 'rgb(133, 77, 14)'], 'a atenção não muda');
  } finally {
    await navegador.close();
    servidor.close();
  }
});
