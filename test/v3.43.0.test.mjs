// v3.43.0 (implementacao.md, "[Suíte] Larguras móveis decididas, LM1 a
// LM15, e o esboço aprovado", 21/12): as larguras móveis das colunas. A
// .ov-tabela[data-larguras] fica em table-layout: fixed de 768px para cima,
// só na tela e fora do modo foco; a divisa (.ov-divisa) na borda direita do
// th, 8px no ponteiro fino e 24px no toque (exceção registrada à regra dos
// 48). O núcleo (js/larguras-nucleo.js) e o ligador da divisa
// (js/larguras-divisa.js) nascem; o comportamento de cada um está no teste
// dele. Minor: classe, atributo, regras e arquivos novos. Nenhuma regra de
// antes muda: as fixtures da v3.42.0 (telas e janelas, os bytes da tag)
// ficam iguais regra a regra, e o resto do pacote fica com os bytes da tag.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

import { problemasDeBase, regras, semComentario } from '../scripts/css-regras.mjs';

const url = (p) => new URL(`../${p}`, import.meta.url);
const ler = (p) => readFileSync(url(p), 'utf8');
const sha256 = (p) => createHash('sha256').update(readFileSync(url(p))).digest('hex');
const pacote = JSON.parse(ler('package.json'));
const leiame = ler('README.md');
const exemplo = ler('exemplo/index.html');

const declaracoes = (corpo) => corpo.split(';').map((d) => d.replace(/\s+/g, ' ').trim()).filter(Boolean);
const chaveDaRegra = (r) => `${r.media}|${r.seletores.join(', ')}|${declaracoes(r.corpo).join('; ')}`;

const TELAS_V3420 = 'test/fixtures/telas-v3.42.0.css';
const JANELAS_V3420 = 'test/fixtures/janelas-v3.42.0.css';
const TELA = '@media screen and (min-width: 768px)';
const TOQUE = '@media screen and (min-width: 768px) and (pointer: coarse)';
const T = '.ov-tabela[data-larguras]';

// O que nasce no telas.css, na ordem: [media, seletores, declarações].
const NOVAS_TELAS = [
  ['', '.ov-divisa', 'display: none'],
  ['', `${T} th`, 'position: relative'],
  [TELA, T, 'table-layout: fixed'],
  [TELA, `${T} th`, 'width: var(--ov-largura-coluna)'],
  [TELA, `${T} td`, 'overflow: hidden; text-overflow: ellipsis'],
  [TELA, `${T} .nome`, 'max-width: none'],
  [TELA, `${T} .ov-ordenar`, 'min-width: 0; overflow: hidden'],
  [TELA, `${T} .ov-ordenar > span`, 'min-width: 0; overflow: hidden; text-overflow: ellipsis'],
  [TELA, `${T} .ov-divisa`, 'position: absolute; top: 0; bottom: 0; right: -4px; z-index: 1; display: block; width: 8px; cursor: col-resize; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none'],
  [TELA, `${T} .ov-divisa::after`, 'content: ""; position: absolute; top: 0; bottom: 0; left: calc(50% - 1px); width: 1px; background: var(--ov-borda-controle); opacity: 0'],
  [TELA, `${T} .ov-divisa:hover::after, ${T} .ov-divisa:focus-visible::after`, 'opacity: 1'],
  [TELA, `${T} .ov-divisa[data-arrastando]::after`, 'width: 2px; background: var(--ov-acao); opacity: 1'],
  [TELA, `${T} .ov-divisa:focus-visible`, 'outline: 2px solid var(--ov-foco); outline-offset: -2px'],
  [TOQUE, `${T} .ov-divisa`, 'right: -12px; width: 24px'],
  [TOQUE, `${T} .ov-divisa::after`, 'opacity: 1'],
].map(([m, s, d]) => `${m}|${s}|${d}`);

const FOCO = '[data-painel="foco"]:has(> .ov-painel)';
const NOVAS_JANELAS = [
  `@media (min-width: 1024px)|${FOCO} ${T}|table-layout: auto`,
  `@media (min-width: 1024px)|${FOCO} ${T} th|width: auto`,
  `@media (min-width: 1024px)|${FOCO} ${T} .ov-divisa|display: none`,
];

function cobraIgual(atualCss, fixtura, novas) {
  const agora = regras(atualCss).map(chaveDaRegra);
  const velhas = regras(fixtura).map(chaveDaRegra);
  assert.deepEqual(agora.filter((c) => !velhas.includes(c)), novas, 'o que nasce, na ordem');
  assert.deepEqual(agora.filter((c) => !novas.includes(c)), velhas, 'as velhas, iguais e na mesma ordem');
  return agora;
}

// ---------- CSS: regra a regra contra a tag v3.42.0 ----------

test('css/telas.css: toda regra da v3.42.0 igual e na mesma ordem; nascem só as das larguras, logo depois do .ov-ordenar no toque', () => {
  const agora = cobraIgual(ler('css/telas.css'), ler(TELAS_V3420), NOVAS_TELAS);
  assert.equal(agora[agora.indexOf(NOVAS_TELAS[0]) - 1], '@media (pointer: coarse)|.ov-ordenar|min-height: var(--ov-altura-toque)');
  const i = agora.indexOf(NOVAS_TELAS[0]);
  assert.deepEqual(agora.slice(i, i + NOVAS_TELAS.length), NOVAS_TELAS, 'juntas, nessa ordem');
});

test('css/janelas.css: toda regra da v3.42.0 igual; nascem só as três do modo foco, logo depois do td.nome dele', () => {
  const agora = cobraIgual(ler('css/janelas.css'), ler(JANELAS_V3420), NOVAS_JANELAS);
  assert.equal(agora[agora.indexOf(NOVAS_JANELAS[0]) - 1], `@media (min-width: 1024px)|${FOCO} .ov-tabela td.nome|width: 100%; max-width: 0`);
});

test('sem o atributo nada muda: o fixed, a largura, o corte e o th relativo só na tabela com data-larguras', () => {
  const todas = ['casca', 'janelas', 'telas', 'controles', 'relatorio', 'onevessel', 'previa', 'impressao'].flatMap((n) => regras(ler(`css/${n}.css`)).map((r) => ({ ...r, n })));
  const com = (prop) => todas.filter((r) => new RegExp(`(^|;|\\s)${prop}\\s*:`).test(r.corpo));
  assert.deepEqual(com('table-layout').map((r) => `${r.n}|${r.media}|${r.seletores.join()}`).sort(), [`janelas|@media (min-width: 1024px)|${FOCO} ${T}`, `telas|${TELA}|${T}`]);
  assert.deepEqual(com('touch-action').filter((r) => r.seletores.some((x) => /ov-tabela|ov-divisa|ov-ordenar/.test(x))).map((r) => r.seletores.join()), [`${T} .ov-divisa`], 'na tabela, touch-action: none só na divisa');
  assert.deepEqual(com('cursor').filter((r) => /col-resize/.test(r.corpo)).map((r) => r.seletores.join()), [`${T} .ov-divisa`]);
  for (const r of regras(ler('css/telas.css')).filter((x) => x.seletores.some((s) => s.includes('data-larguras')))) {
    for (const s of r.seletores) assert.ok(s.startsWith(T), s);
    if (/table-layout|width: var|overflow|max-width/.test(r.corpo)) assert.equal(r.media, TELA, 'só na tela, de 768px para cima');
  }
  assert.doesNotMatch(semComentario(ler('css/telas.css')), /@media print/);
});

test('a divisa: 8px centrados na borda no ponteiro fino, 24px (12 de cada lado) no toque; a linha em ov-borda-controle, à vista no toque; ov-acao de 2px no arrasto; anel ov-foco', () => {
  const telas = regras(ler('css/telas.css'));
  const de = (m, s) => declaracoes(telas.find((r) => r.media === m && r.seletores.join(', ') === s).corpo);
  const fino = de(TELA, `${T} .ov-divisa`);
  assert.ok(fino.includes('width: 8px') && fino.includes('right: -4px'));
  const toque = de(TOQUE, `${T} .ov-divisa`);
  assert.deepEqual(toque, ['right: -12px', 'width: 24px']);
  assert.ok(de(TELA, `${T} .ov-divisa::after`).includes('background: var(--ov-borda-controle)'));
  assert.deepEqual(de(TOQUE, `${T} .ov-divisa::after`), ['opacity: 1']);
  assert.deepEqual(de(TELA, `${T} .ov-divisa[data-arrastando]::after`), ['width: 2px', 'background: var(--ov-acao)', 'opacity: 1']);
  assert.deepEqual(de(TELA, `${T} .ov-divisa:focus-visible`), ['outline: 2px solid var(--ov-foco)', 'outline-offset: -2px']);
  // O botão de ordenar tem 12px de padding; a seta da .num termina a 12px
  // da borda: os 12px da divisa no toque encostam nela sem cobrir.
  assert.match(ler('css/telas.css'), /\.ov-ordenar \{[^}]*padding: 0 12px;/);
});

test('telas.css e janelas.css continuam importáveis sozinhos, sem outline: none nem !important novo', () => {
  for (const [nome, fixtura] of [['telas', TELAS_V3420], ['janelas', JANELAS_V3420]]) {
    const atual = ler(`css/${nome}.css`);
    assert.deepEqual(problemasDeBase(`${nome}.css`, atual), []);
    assert.doesNotMatch(atual, /outline:\s*(none|0)\b/);
    assert.equal((semComentario(atual).match(/!important/g) ?? []).length, (semComentario(ler(fixtura)).match(/!important/g) ?? []).length, nome);
  }
});

// ---------- o resto do pacote com os bytes da tag ----------

const DA_V3420 = {
  'css/casca.css': '75f1340aecda9b7bec81fe24f28315b70544d7f6a708b97076199633edb97cf1',
  'css/controles.css': '373bacd93eb40a82c6f763d57dba0085018f983ff9a7dfaefd9c5695a2af2e2f',
  'css/fontes.css': '247c7154589b920f39e0d4d3a78e73b8eafd5fc8a341f79abc2de71f4d24e7c7',
  'css/impressao.css': 'caa847f2a4f114828ac12e95ddbc68e47b89ec6b616bf5014121d0f28c52deaf',
  'css/onevessel.css': '0c6cd31589e4e715e1e7458fc939248da8e6ea3fcf18bb702500160b3d237c01',
  'css/previa.css': '381b9e557fb598785fbe0caed5e322dec6912afe4ec63a8391c159110259554e',
  'css/relatorio.css': '4e541be44ca429a6f113b4fe29478477f9c914af709fddcd2f4556cf22ac50b1',
  'css/tokens.css': 'd681b69026efba6094cbffd70ed2489c368b7d869f4c24d2d03cdfebd5b70729',
  'tokens/tokens.json': 'b85dfee09d6a82f18ac9aded31e440a9b89efaa26a338dabd83afeec3bdead32',
  'tailwind/preset.js': '17bd2f3ddea62c2ab5e675a5e0f3aa04dd193366faef1c4062ff413aa51e90c6',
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
  'js/package.json': '3ca9d4afd21425087cf31893b8f9f63c81b0b8408db5e343ca76e5f8aa26ab9a',
  'js/paginacao-nucleo.d.ts': 'c72e3a4ecabe21d9dfcf20096e55391042c61f87c0d25240d2d7e1c2763d1be8',
  'js/paginacao-nucleo.js': '31997ddc2144344f970770c943310baeb3ad191f9da6910d4ab8959c64e1873f',
  'js/painel-filtros-nucleo.d.ts': 'a991f8ba8b6e29a9d547a24a81fa0f26bce0c5f1a9e9f2dcbbf8d572d33edb52',
  'js/painel-filtros-nucleo.js': '32580845a3b4e1459efcbca734948d5f3bb30d71d116ef10abc414f1e3b274c0',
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
};

test('os outros CSS, os tokens, o preset e todo js/ de antes com os bytes da v3.42.0; nascem só os dois js das larguras; as fixtures são as da tag', () => {
  for (const [arquivo, sha] of Object.entries(DA_V3420)) assert.equal(sha256(arquivo), sha, arquivo);
  const css = readdirSync(url('css')).filter((n) => n.endsWith('.css')).map((n) => `css/${n}`).sort();
  assert.deepEqual(css, [...Object.keys(DA_V3420).filter((a) => a.startsWith('css/')), 'css/janelas.css', 'css/telas.css'].sort(), 'nenhum CSS nasce nem some');
  const js = readdirSync(url('js')).map((n) => `js/${n}`).sort();
  const novos = ['js/larguras-divisa.d.ts', 'js/larguras-divisa.js', 'js/larguras-nucleo.d.ts', 'js/larguras-nucleo.js'];
  assert.deepEqual(js, [...Object.keys(DA_V3420).filter((a) => a.startsWith('js/')), ...novos].sort(), 'nascem só os dois js, cada um com o .d.ts');
  assert.equal(sha256(TELAS_V3420), 'c6492e2219820baf0c052b06f9b60e87df8d1f7068554361b0179a93fa1bd9ef', 'telas.css da tag v3.42.0');
  assert.equal(sha256(JANELAS_V3420), 'f21e3f8d5055de8a72a3deb4da6253d512487060ceca731be1553750ed22fe00', 'janelas.css da tag v3.42.0');
});

// ---------- js/ ----------

const declarados = (dts) => [...dts.matchAll(/^export declare (?:function|const) (\w+)/gm)].map((m) => m[1]).sort();

for (const nome of ['larguras-nucleo', 'larguras-divisa']) {
  test(`js/${nome}.js exporta exatamente o que o .d.ts declara, e está em exports logo depois do painel de filtros`, async () => {
    const modulo = await import(`../js/${nome}.js`);
    assert.deepEqual(Object.keys(modulo).sort(), declarados(ler(`js/${nome}.d.ts`)));
    assert.deepEqual(pacote.exports[`./js/${nome}.js`], { types: `./js/${nome}.d.ts`, default: `./js/${nome}.js` });
  });
}

test('o núcleo é puro (sem import, sem DOM, armazenamento injetado); o ligador só importa o núcleo e não lê window nem document', () => {
  const nucleo = semComentario(ler('js/larguras-nucleo.js'));
  assert.doesNotMatch(nucleo, /^\s*import\b/m);
  assert.doesNotMatch(nucleo, /\b(document|window|localStorage|sessionStorage|navigator)\b/);
  const divisa = semComentario(ler('js/larguras-divisa.js'));
  assert.deepEqual([...divisa.matchAll(/^\s*import\b[^;]*from\s*"([^"]+)"/gm)].map((m) => m[1]), ['./larguras-nucleo.js']);
  assert.doesNotMatch(divisa, /\b(document|window|localStorage)\b/);
  assert.doesNotMatch(divisa, /\balert\(|\bconfirm\(/);
});

test('package.json 3.43.0: os exports de antes iguais e os dois novos depois do painel de filtros', () => {
  assert.equal(pacote.version, '3.43.0');
  const lista = Object.keys(pacote.exports);
  assert.equal(lista.length, 38);
  const i = lista.indexOf('./js/painel-filtros-nucleo.js');
  assert.deepEqual(lista.slice(i + 1, i + 3), ['./js/larguras-nucleo.js', './js/larguras-divisa.js']);
  const antes = { ...pacote.exports };
  delete antes['./js/larguras-nucleo.js'];
  delete antes['./js/larguras-divisa.js'];
  // sha256 do JSON.stringify dos exports de `git show v3.42.0:package.json` (36).
  assert.equal(createHash('sha256').update(JSON.stringify(antes)).digest('hex'), '44bb5baefbd65e8818837e05bcc43351188579fb04b1a9170d62728b248f5555');
});

// ---------- README e exemplo ----------

test('README: a tag, a regra nova da Tabela no lugar do "Sem table-layout: fixed", a linha do js/ e a seção antes da v3.42.0', () => {
  assert.match(leiame, /npm i "onevessel-ui@github:MilasKaab\/onevessel-ui#v3\.43\.0"/);
  assert.match(leiame, /Sem `table-layout: fixed`, salvo na tabela que liga as larguras móveis \(abaixo\)\./);
  assert.match(leiame, /- \*\*Larguras móveis das colunas\*\* \(v3\.43\.0\): a `\.ov-tabela\[data-larguras\]` fica em \*\*`table-layout: fixed`\*\*/);
  assert.match(leiame, /\*\*24px no toque\*\* \(`pointer: coarse`\), 12 de cada lado da borda, com a linha sempre à vista — \*\*exceção registrada à regra dos 48px\*\*/);
  assert.match(leiame, /\| `js\/larguras-nucleo\.js` \|/);
  assert.match(leiame, /\| `js\/larguras-divisa\.js` \|/);
  const titulo = '### Larguras móveis das colunas (v3.43.0)';
  const anterior = '### Sem conexão dos módulos (v3.42.0)';
  assert.equal(leiame.split(titulo).length, 2);
  assert.ok(leiame.indexOf(titulo) < leiame.indexOf(anterior), 'a seção nova antes da anterior');
  const secao = leiame.slice(leiame.indexOf(titulo), leiame.indexOf(anterior));
  for (const v of ['LM1 a LM15', '`ov-larguras:<app>:<tabela>`', '`{"v":1,"colunas":{"<id>":<px>}}`', 'piso de 64px', '**travar**', '**sem gravar**',
    '"Larguras padrão"', '"Larguras padrão."', 'Desfazer', '`role="separator"`', '`aria-orientation="vertical"`', '"<n> pixels"', '`--ov-largura-coluna`',
    '`telas-v3.42.0.css`', '`janelas-v3.42.0.css`', '**Por que a v3.43.0 é minor:**', 'respondido pelo Salim em 21/12', 'grava só ao soltar']) {
    assert.ok(secao.includes(v), v);
  }
  assert.doesNotMatch(leiame, /@[a-z0-9-]+\.[a-z]{2,}/i, 'nenhum e-mail');
});

test('exemplo: a tabela de registros nos dois temas, com data-larguras, o núcleo e o ligador, "Larguras padrão" escondido e o Toast com Desfazer', () => {
  const secao = exemplo.slice(exemplo.indexOf('<section class="secao larguras-ex">'), exemplo.indexOf('</section>', exemplo.indexOf('<section class="secao larguras-ex">')));
  assert.match(secao, /<h2 class="ov-titulo-1">Larguras móveis das colunas \(v3\.43\.0\)<\/h2>/);
  for (const tema of ['escuro', 'claro']) {
    assert.match(secao, new RegExp(`<div class="larguras-moldura" data-theme="${tema}" data-larguras-ex>`), tema);
    assert.match(secao, new RegExp(`<table class="ov-tabela" data-larguras aria-label="Registros, tema ${tema}">`), tema);
  }
  assert.equal(secao.match(/data-larguras-padrao hidden>Larguras padrão<\/button>/g).length, 2);
  assert.match(exemplo, /await import\('\.\.\/js\/larguras-nucleo\.js'\)/);
  assert.match(exemplo, /await import\('\.\.\/js\/larguras-divisa\.js'\)/);
  assert.match(exemplo, /N\.chaveDasLarguras\('exemplo', 'registros'\)/);
  assert.match(exemplo, /<span class="ov-toast-texto">Larguras padrão\.<\/span><button class="ov-toast-acao" type="button">Desfazer<\/button>/);
  assert.match(exemplo, /\{ id: 'item', rotulo: 'Item', elastica: true, minima: 160 \}/);
  assert.match(exemplo, /\{ id: 'qtd', rotulo: 'Qtd', padrao: 96, num: true \}/);
  assert.doesNotMatch(exemplo, /\balert\(|\bconfirm\(/);
});
