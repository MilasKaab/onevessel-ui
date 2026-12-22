// v3.39.0 (implementacao.md, "[Suíte] Painel de filtros como componente do
// onevessel-ui e o voltar da Folha no Materiais" e "[Suíte] Painel de
// filtros: API do núcleo e cinco condutas", 12/12; componentes.md, "Painel de
// filtros (PainelDeFiltros)"): o painel das Requisições do Materiais, copiado
// pelo Certificados no L1, vira componente do pacote: .ov-painel-filtros* no
// telas.css e js/painel-filtros-nucleo.js. Contagem sobre a visão, a vazia
// some e a ligada fica com 0; campo com uma opção só, ou nenhuma,
// desabilitado salvo com filtro ligado (PF2); "Limpar" com filtro ou busca;
// fechar a Folha depois de mudar algo regrava a URL (D102); o foco volta ao
// "Filtros".
// Minor pela regra do pacote (classes, regras, arquivo e export novos): a
// fixture da v3.38.0 (da tag, fixa) fica igual regra a regra; nada é
// alterado pelo nome.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { extname, join, normalize } from 'node:path';

import { problemasDeBase, regras, semComentario } from '../scripts/css-regras.mjs';

// Desde a v3.40.0, o telas.css é lido pela fixture da v3.39.0 (os bytes da
// tag, fixos): o filete atencao-alta e o título de grupo mudam as telas.
// Desde a v3.40.1, os tokens (css/tokens.css e tokens/tokens.json) são lidos
// pelas fixtures da v3.40.0 (os mesmos bytes desta tag, conferidos pelo
// hash): o --ov-z-menu sobe acima do Toast.
const FIXTURAS_V3390 = {
  'css/tokens.css': 'test/fixtures/tokens-v3.40.0.css',
  'tokens/tokens.json': 'test/fixtures/tokens-v3.40.0.json',
  'css/telas.css': 'test/fixtures/telas-v3.39.0.css',
  // Desde a v3.43.0 (larguras móveis), o janelas.css é lido pela fixture
  // da v3.42.0 (os bytes da tag, fixos).
  'css/janelas.css': 'test/fixtures/janelas-v3.42.0.css',
};
const url = (p) => new URL(`../${FIXTURAS_V3390[p] ?? p}`, import.meta.url);
const ler = (p) => readFileSync(url(p), 'utf8');
const sha256 = (p) => createHash('sha256').update(readFileSync(url(p))).digest('hex');
const pacote = JSON.parse(ler('package.json'));
// Desde a v3.42.0, o export "./paginas/*" (nascido depois desta versão) fica
// fora da conta, pelo nome.
delete pacote.exports['./paginas/*'];
// Desde a v3.43.0, os exports dos dois js das larguras móveis (nascidos
// depois desta versão) também.
delete pacote.exports['./js/larguras-nucleo.js'];
delete pacote.exports['./js/larguras-divisa.js'];
const leiame = ler('README.md');
const exemplo = ler('exemplo/index.html');

const declaracoes = (corpo) => corpo.split(';').map((d) => d.replace(/\s+/g, ' ').trim()).filter(Boolean);
const declaracoesEm = (texto, media, seletor) => {
  const r = regras(texto).find((x) => x.media === media && x.seletores.includes(seletor));
  return r ? declaracoes(r.corpo) : null;
};
const chaves = (texto) => regras(texto).flatMap((r) => r.seletores.map((s) => `${r.media}|${s}`));

const FIXTURA = 'test/fixtures/telas-v3.38.0.css';
const NOVAS = {
  '|.ov-painel-filtros': ['box-sizing: border-box', 'display: flex', 'flex-direction: column', 'gap: 12px', 'min-width: 0', 'font: var(--ov-fonte-corpo)', 'color: var(--ov-texto)'],
  '|.ov-painel-filtros-linha': ['display: flex', 'flex-wrap: wrap', 'align-items: center', 'gap: 8px'],
  '|.ov-painel-filtros-busca': ['position: relative', 'display: block', 'flex: 1 1 260px', 'min-width: 0'],
  '|.ov-painel-filtros-busca > svg': ['position: absolute', 'left: 12px', 'top: 50%', 'width: 16px', 'height: 16px', 'transform: translateY(-50%)', 'color: var(--ov-texto-terciario)', 'pointer-events: none'],
  '|.ov-painel-filtros-busca > .ov-campo': ['padding-left: 36px'],
  '|.ov-painel-filtros-n': ['box-sizing: border-box', 'display: inline-grid', 'place-items: center', 'min-width: 20px', 'height: 20px', 'padding: 0 6px', 'border-radius: var(--ov-raio-pill)', 'background: var(--ov-acao)', 'color: var(--ov-sobre-acao)', 'font: var(--ov-fonte-rotulo)', 'font-variant-numeric: tabular-nums'],
  '|.ov-painel-filtros-expandir': ['flex: none', 'width: 16px', 'height: 16px'],
  '|[aria-expanded="true"] > .ov-painel-filtros-expandir': ['transform: rotate(180deg)'],
  '|.ov-painel-filtros-campos': ['display: grid', 'grid-template-columns: repeat(3, minmax(0, 1fr))', 'gap: 12px'],
  '|.ov-painel-filtros-campos .ov-campo:disabled': ['opacity: .6', 'cursor: not-allowed'],
  '|.ov-painel-filtros-data': ['margin-top: 2px'],
  '|.ov-painel-filtros-etiquetas': ['display: flex', 'flex-wrap: wrap', 'align-items: center', 'gap: 8px'],
  '|.ov-painel-filtros-etiquetas .ov-chip-filtro button svg': ['flex: none'],
  '|.ov-painel-filtros-contagem': ['margin-left: auto', 'font: var(--ov-fonte-legenda)', 'font-variant-numeric: tabular-nums', 'color: var(--ov-texto-terciario)'],
  '|.ov-painel-filtros-folha': ['padding: 8px 16px 16px', 'font: var(--ov-fonte-corpo)', 'color: var(--ov-texto)'],
  '|.ov-painel-filtros-folha .ov-painel-filtros-campos': ['grid-template-columns: minmax(0, 1fr)'],
  '@media (max-width: 1023px)|.ov-painel-filtros-campos': ['grid-template-columns: repeat(2, minmax(0, 1fr))'],
  '@media (max-width: 767px)|.ov-painel-filtros-campos': ['grid-template-columns: minmax(0, 1fr)'],
  '@media (max-width: 767px)|.ov-painel-filtros-contagem': ['margin-left: 0', 'flex-basis: 100%'],
};

// ---------- telas.css: regra a regra contra a tag v3.38.0 ----------

test('css/telas.css: toda regra da v3.38.0 igual; nascem exatamente as do painel, logo depois do chip de filtro no toque; as velhas na mesma ordem', () => {
  const ATUAL = ler('css/telas.css');
  const ANTES = ler(FIXTURA);
  for (const r of regras(ANTES)) {
    for (const s of r.seletores) assert.deepEqual(declaracoesEm(ATUAL, r.media, s), declaracoesEm(ANTES, r.media, s), `${r.media}|${s}`);
  }
  const velhas = chaves(ANTES);
  const agora = chaves(ATUAL);
  assert.deepEqual(velhas.filter((c) => !agora.includes(c)), [], 'nada some');
  assert.deepEqual(agora.filter((c) => !velhas.includes(c)), Object.keys(NOVAS), 'o que nasce, na ordem');
  assert.deepEqual(agora.filter((c) => velhas.includes(c)), velhas, 'a ordem das velhas');
  assert.equal(agora[agora.indexOf('|.ov-painel-filtros') - 1], '@media (pointer: coarse)|.ov-chip-filtro button');
  for (const [chave, esperadas] of Object.entries(NOVAS)) {
    const [media, seletor] = chave.split('|');
    assert.deepEqual(declaracoesEm(ATUAL, media, seletor), esperadas, chave);
  }
});

test('telas.css continua importável sozinho, sem outline: none nem !important novo, sem transition no painel; o painel em nenhum outro CSS; todo var() existe', () => {
  const atual = ler('css/telas.css');
  assert.deepEqual(problemasDeBase('telas.css', atual), []);
  assert.doesNotMatch(atual, /outline:\s*(none|0)\b/);
  assert.equal((semComentario(atual).match(/!important/g) ?? []).length, (semComentario(ler(FIXTURA)).match(/!important/g) ?? []).length);
  for (const r of regras(atual).filter((x) => x.seletores.some((s) => s.includes('ov-painel-filtros')))) assert.doesNotMatch(r.corpo, /transition|animation/);
  for (const nome of readdirSync(url('css')).filter((n) => n.endsWith('.css') && n !== 'telas.css')) {
    assert.doesNotMatch(semComentario(ler(`css/${nome}`)), /ov-painel-filtros/, nome);
  }
  const tokens = ler('css/tokens.css');
  const usados = new Set([...semComentario(atual).matchAll(/var\((--ov-[a-z0-9-]+)/g)].map((m) => m[1]));
  for (const v of usados) assert.match(tokens, new RegExp(`${v}:`), v);
});

// ---------- os arquivos que não mudam ----------

const DA_V3380 = {
  'css/casca.css': '75f1340aecda9b7bec81fe24f28315b70544d7f6a708b97076199633edb97cf1',
  'css/controles.css': '373bacd93eb40a82c6f763d57dba0085018f983ff9a7dfaefd9c5695a2af2e2f',
  'css/fontes.css': '247c7154589b920f39e0d4d3a78e73b8eafd5fc8a341f79abc2de71f4d24e7c7',
  'css/impressao.css': 'caa847f2a4f114828ac12e95ddbc68e47b89ec6b616bf5014121d0f28c52deaf',
  'css/janelas.css': 'f21e3f8d5055de8a72a3deb4da6253d512487060ceca731be1553750ed22fe00',
  'css/onevessel.css': '0c6cd31589e4e715e1e7458fc939248da8e6ea3fcf18bb702500160b3d237c01',
  'css/previa.css': '381b9e557fb598785fbe0caed5e322dec6912afe4ec63a8391c159110259554e',
  'css/relatorio.css': '4e541be44ca429a6f113b4fe29478477f9c914af709fddcd2f4556cf22ac50b1',
  'css/tokens.css': 'e10db018b5e056cdd6dcc2fa639e31579005f48cfee565690dff4fe5502442ea',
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
  'tokens/tokens.json': '1b526041421d33b1e9d15af44a8b47adb9747ccbaf21c66f11a4125ceda181aa',
};

test('os outros CSS, os tokens, o preset e todo js/ de antes com os bytes da v3.38.0; nasce só o painel-filtros-nucleo; a fixture é a da tag', () => {
  for (const [arquivo, sha] of Object.entries(DA_V3380)) assert.equal(sha256(arquivo), sha, arquivo);
  const css = readdirSync(url('css')).filter((n) => n.endsWith('.css')).map((n) => `css/${n}`).sort();
  assert.deepEqual(css, [...Object.keys(DA_V3380).filter((a) => a.startsWith('css/')), 'css/telas.css'].sort(), 'nenhum CSS nasce nem some');
  // Desde a v3.43.0, os larguras-*.js ficam fora da conta: nascem na v3.43.0.
  const js = readdirSync(url('js')).filter((n) => /\.(js|d\.ts)$/.test(n) && !n.startsWith('larguras-')).map((n) => `js/${n}`).sort();
  assert.deepEqual(js, [...Object.keys(DA_V3380).filter((a) => a.startsWith('js/') && /\.(js|d\.ts)$/.test(a)), 'js/painel-filtros-nucleo.d.ts', 'js/painel-filtros-nucleo.js'].sort(), 'nasce só o painel-filtros-nucleo');
  assert.ok(existsSync(url(FIXTURA)));
  assert.equal(sha256(FIXTURA), 'a17d90755b79f017ba44055783c7c045432e04db6eb2a6aa08b268ce041f5fac', 'os bytes da tag v3.38.0');
});

// ---------- js/painel-filtros-nucleo.js ----------

const modulo = await import('../js/painel-filtros-nucleo.js');

test('painel-filtros-nucleo.js exporta exatamente o que o .d.ts declara, sem import, sem DOM nem URL, e está em exports', () => {
  const nomes = ['camposDoPainel', 'criarMarcaDaFolha', 'etiquetasDosFiltros', 'resumoDoPainel', 'semOFiltro', 'textoDaOpcao'];
  assert.deepEqual(Object.keys(modulo).sort(), nomes);
  const tipos = ler('js/painel-filtros-nucleo.d.ts');
  for (const nome of nomes) assert.match(tipos, new RegExp(`export declare function ${nome}\\b`), nome);
  assert.equal((tipos.match(/export declare/g) ?? []).length, nomes.length);
  const codigo = semComentario(ler('js/painel-filtros-nucleo.js'));
  assert.doesNotMatch(codigo, /^\s*import\b/m);
  assert.doesNotMatch(codigo, /\b(document|window|history|location|localStorage)\b/);
  assert.deepEqual(pacote.exports['./js/painel-filtros-nucleo.js'], { types: './js/painel-filtros-nucleo.d.ts', default: './js/painel-filtros-nucleo.js' });
});

// ---------- package.json, README e exemplo ----------

// Desde a v3.40.0, a versão e a tag ficam com o teste da versão mais nova.
test('package.json com o export novo depois do paginacao-nucleo; README com a seção, as condutas e a adoção', () => {
  const lista = Object.keys(pacote.exports);
  assert.equal(lista.length, 35);
  assert.equal(lista[lista.indexOf('./js/painel-filtros-nucleo.js') - 1], './js/paginacao-nucleo.js');
  const titulo = '### Painel de filtros (v3.39.0)';
  const anterior = '### Ponto de estado atencao-alta, o token ov-atencao-alta e a tag laranja abaixo do erro (v3.38.0)';
  assert.equal(leiame.split(titulo).length, 2);
  assert.ok(leiame.indexOf(titulo) < leiame.indexOf(anterior), 'a seção nova antes da anterior');
  const secao = leiame.slice(leiame.indexOf(titulo), leiame.indexOf(anterior));
  for (const v of ['camposDoPainel', 'textoDaOpcao', 'etiquetasDosFiltros', 'resumoDoPainel', 'semOFiltro', 'criarMarcaDaFolha', '.ov-folha[data-altura="cheia"]',
    'sobre a visão aberta, sem os outros filtros nem a busca', 'uma opção só, ou nenhuma', '"Limpar" aparece com filtro ou busca', 'O foco volta ao botão "Filtros"', 'D102']) assert.ok(secao.includes(v), v);
  assert.match(secao, /\*\*Alteradas pelo nome:\*\* nenhuma/);
  assert.match(secao, /\*\*O que muda na tela dos apps:\*\*/);
  for (const app of ['Certificados', 'Materiais']) assert.match(secao, new RegExp(`\\*\\*${app}:\\*\\*`));
  assert.match(leiame, /\| `js\/painel-filtros-nucleo\.js` \|/);
  assert.doesNotMatch(leiame, /@[a-z0-9-]+\.[a-z]{2,}/i, 'nenhum e-mail');
});

test('exemplo: o painel fechado e o aberto nos dois temas, pelo núcleo', () => {
  const inicio = exemplo.indexOf('<section class="painel-filtros-ex">');
  assert.ok(inicio > 0);
  const secao = exemplo.slice(inicio, exemplo.indexOf('</section>', inicio));
  const meio = secao.indexOf('data-theme="claro"');
  assert.ok(meio > 0);
  for (const [tema, bloco] of [['escuro', secao.slice(0, meio)], ['claro', secao.slice(meio)]]) {
    assert.deepEqual([...bloco.matchAll(/data-painel-ex="([a-z-]+)"/g)].map((m) => m[1]), [`${tema}-fechado`, `${tema}-aberto`], tema);
  }
  assert.match(exemplo, /await import\('\.\.\/js\/painel-filtros-nucleo\.js'\)/);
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

const colunas = (pagina, sel) => pagina.evaluate((s) => getComputedStyle(document.querySelector(s)).gridTemplateColumns.split(' ').length, sel);

test('medido no exemplo: grade 3/2/1, o campo desabilitado, o N, a seta; no celular a Folha regrava a URL ao fechar e o foco volta ao "Filtros"; 48px no toque', { skip: chromium ? false : motivo }, async () => {
  const servidor = await servir();
  const navegador = await chromium.launch();
  const endereco = `http://127.0.0.1:${servidor.address().port}/exemplo/index.html`;
  try {
    for (const [largura, esperado] of [[1280, 3], [900, 2]]) {
      const pagina = await navegador.newPage({ viewport: { width: largura, height: 900 } });
      await pagina.goto(endereco, { waitUntil: 'networkidle' });
      await pagina.waitForSelector('[data-painel-ex="claro-aberto"] .ov-painel-filtros-campos');
      for (const tema of ['escuro', 'claro']) {
        assert.equal(await colunas(pagina, `[data-painel-ex="${tema}-aberto"] .ov-painel-filtros-campos`), esperado, `${largura}, ${tema}`);
        const medida = await pagina.evaluate((t) => {
          const r = document.querySelector(`[data-painel-ex="${t}-aberto"]`);
          const desabilitados = [...r.querySelectorAll('select:disabled')].map((s) => [s.dataset.campo, getComputedStyle(s).opacity]);
          const fechado = document.querySelector(`[data-painel-ex="${t}-fechado"]`);
          return {
            desabilitados,
            n: fechado.querySelector('.ov-painel-filtros-n').textContent,
            etiquetas: [...fechado.querySelectorAll('.ov-chip-filtro')].length,
            limpar: Boolean(fechado.querySelector('[data-acao="limpar"]')),
            seta: getComputedStyle(r.querySelector('.ov-painel-filtros-expandir')).transform,
            setaFechado: getComputedStyle(fechado.querySelector('.ov-painel-filtros-expandir')).transform,
            camposNoFechado: fechado.querySelectorAll('.ov-painel-filtros-campos').length,
          };
        }, tema);
        assert.deepEqual(medida.desabilitados, [['fabricante', '0.6']], `${tema}: só o Fabricante, com uma opção`);
        assert.deepEqual([medida.n, medida.etiquetas, medida.limpar, medida.camposNoFechado], ['2', 2, true, 0], tema);
        assert.equal(medida.seta, 'matrix(-1, 0, 0, -1, 0, 0)', `${tema}: aberto, a seta girada`);
        assert.equal(medida.setaFechado, 'none', `${tema}: fechado, a seta para baixo`);
      }
      assert.equal(await pagina.evaluate(() => document.documentElement.scrollWidth), largura, `${largura}: sem rolagem lateral`);
      await pagina.close();
    }

    const contexto = await navegador.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });
    const pagina = await contexto.newPage();
    await pagina.goto(endereco, { waitUntil: 'networkidle' });
    await pagina.waitForSelector('[data-painel-ex="escuro-fechado"] .ov-painel-filtros');
    const raiz = '[data-painel-ex="escuro-fechado"]';
    assert.equal(await pagina.locator('.painel-filtros-ex .ov-folha').count(), 0, 'no celular nada abre sozinho');
    await pagina.click(`${raiz} [data-acao="filtros"]`);
    await pagina.waitForSelector(`${raiz} .ov-folha[data-altura="cheia"] .ov-painel-filtros-folha`);
    assert.equal(await colunas(pagina, `${raiz} .ov-folha .ov-painel-filtros-campos`), 1);
    const toque = await pagina.evaluate((r) => {
      const f = document.querySelector(`${r} .ov-folha`);
      return {
        rodape: [...f.querySelectorAll('.ov-folha-rodape button')].map((b) => [b.textContent, Math.round(b.getBoundingClientRect().height)]),
        campo: Math.round(f.querySelector('select').getBoundingClientRect().height),
        foco: document.activeElement.dataset.campo,
      };
    }, raiz);
    assert.deepEqual(toque.rodape, [['Limpar', 48], ['Ver 3 itens', 48]]);
    assert.equal(toque.campo, 48);
    assert.equal(toque.foco, 'local', 'o foco entra no primeiro campo');
    await pagina.selectOption(`${raiz} .ov-folha select[data-campo="local"]`, 'paiol');
    assert.match(await pagina.textContent(`${raiz} .painel-ex-url`), /\?local=paiol&certificado=vencido · gravada na entrada da Folha/);
    await pagina.keyboard.press('Escape');
    await pagina.waitForSelector(`${raiz} .ov-folha`, { state: 'detached' });
    assert.match(await pagina.textContent(`${raiz} .painel-ex-url`), /regravada na entrada da lista ao fechar a Folha/);
    assert.equal(await pagina.evaluate(() => document.activeElement.dataset.acao), 'filtros', 'fechar a Folha devolve o foco');
    await pagina.click(`${raiz} [data-tirar="local"]`);
    assert.equal(await pagina.evaluate(() => document.activeElement.dataset.acao), 'filtros', 'tirar a etiqueta devolve o foco');
    const chip = await pagina.evaluate((r) => Math.round(document.querySelector(`${r} .ov-chip-filtro`).getBoundingClientRect().height), raiz);
    assert.ok(chip >= 48, `a etiqueta no toque: ${chip}`);
    await pagina.click(`${raiz} [data-acao="limpar"]`);
    assert.equal(await pagina.evaluate(() => document.activeElement.dataset.acao), 'filtros', '"Limpar" devolve o foco');
    assert.equal(await pagina.locator(`${raiz} [data-acao="limpar"]`).count(), 0, 'sem nada ligado, "Limpar" some');
    assert.equal(await pagina.evaluate(() => document.documentElement.scrollWidth), 375, 'sem rolagem lateral');
    await contexto.close();
  } finally {
    await navegador.close();
    servidor.close();
  }
});
