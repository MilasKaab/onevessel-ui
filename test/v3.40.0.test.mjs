// v3.40.0 (implementacao.md, "[Certificados] C6 Painel decidido", item 4, e
// "[Certificados] Levantamento do C6 respondido (J1 a J9)", J1 e J9, 13/12;
// componentes.md, "Indicador (Indicador)"): o filete atencao-alta no
// indicador, no token ov-atencao-alta da v3.38.0, logo depois do de atencao,
// e o título de grupo .ov-titulo-grupo, com os valores do .rotulo-grupo do
// Paradas. O alerta continua vencendo o filete pela ordem.
// Minor pela regra do pacote (regra e classe novas): a fixture da v3.39.0
// (da tag, fixa) fica igual regra a regra; nada é alterado pelo nome.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { extname, join, normalize } from 'node:path';

import { problemasDeBase, regras, semComentario } from '../scripts/css-regras.mjs';

// Desde a v3.40.1, o telas.css é lido pela fixture da v3.40.0 (os bytes da
// tag, fixos): o cartão e o indicador que são link deixam de sublinhar.
// Desde a v3.40.1, os tokens (css/tokens.css e tokens/tokens.json) são lidos
// pelas fixtures da v3.40.0 (os mesmos bytes desta tag, conferidos pelo
// hash): o --ov-z-menu sobe acima do Toast.
const FIXTURAS_V3400 = {
  'css/tokens.css': 'test/fixtures/tokens-v3.40.0.css',
  'tokens/tokens.json': 'test/fixtures/tokens-v3.40.0.json',
  'css/telas.css': 'test/fixtures/telas-v3.40.0.css',
  // Desde a v3.43.0 (larguras móveis), o janelas.css é lido pela fixture
  // da v3.42.0 (os bytes da tag, fixos).
  'css/janelas.css': 'test/fixtures/janelas-v3.42.0.css',
};
const url = (p) => new URL(`../${FIXTURAS_V3400[p] ?? p}`, import.meta.url);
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

const FIXTURA = 'test/fixtures/telas-v3.39.0.css';
const FILETE = '.ov-indicador[data-filete="atencao-alta"]';
const ALERTA = '.ov-indicador[data-alerta="true"]';
const TITULO = '.ov-titulo-grupo';
const NOVAS = {
  [`|${FILETE}`]: ['box-shadow: inset 3px 0 0 var(--ov-atencao-alta)'],
  [`|${TITULO}`]: ['margin: 0 0 var(--ov-esp-2)', 'font: var(--ov-fonte-legenda)', 'font-weight: 500', 'color: var(--ov-texto-secundario)'],
};

// ---------- telas.css: regra a regra contra a tag v3.39.0 ----------

test('css/telas.css: toda regra da v3.39.0 igual; nascem só o filete (depois do de atencao) e o título (depois da grade); as velhas na mesma ordem', () => {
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
  assert.equal(agora[agora.indexOf(`|${FILETE}`) - 1], '|.ov-indicador[data-filete="atencao"]');
  assert.equal(agora[agora.indexOf(`|${TITULO}`) - 1], '|.ov-indicadores > li > .ov-indicador');
  for (const [chave, esperadas] of Object.entries(NOVAS)) assert.deepEqual(declaracoesEm(ATUAL, '', chave.slice(1)), esperadas, chave);
});

// Força de um seletor simples de classe e atributo: (ids, classes+atributos+pseudo, tipos).
const forca = (s) => [0, (s.match(/\.[a-z-]+|\[[^\]]+\]|:[a-z-]+/g) ?? []).length, (s.match(/(^|[\s>+~])[a-z]+/g) ?? []).length];

test('o alerta vence o filete atencao-alta como vence os outros: mesma força e depois de todos os filetes; a regra do alerta não muda', () => {
  const atual = ler('css/telas.css');
  const agora = chaves(atual);
  const filetes = agora.filter((c) => c.startsWith('|.ov-indicador[data-filete='));
  assert.deepEqual(filetes.map((c) => c.match(/"(.+)"/)[1]), ['neutro', 'info', 'andamento', 'atencao', 'atencao-alta', 'erro', 'sucesso']);
  const iAlerta = agora.indexOf(`|${ALERTA}`);
  for (const f of filetes) {
    assert.ok(agora.indexOf(f) < iAlerta, `${f} antes do alerta`);
    assert.deepEqual(forca(f.slice(1)), forca(ALERTA), `${f}: mesma força do alerta`);
  }
  assert.deepEqual(forca(FILETE), [0, 2, 0]);
  assert.deepEqual(declaracoesEm(atual, '', ALERTA), ['border-color: var(--ov-destaque)', 'box-shadow: inset 3px 0 0 var(--ov-destaque)']);
  assert.deepEqual(declaracoesEm(atual, '', ALERTA), declaracoesEm(ler(FIXTURA), '', ALERTA));
  // Nenhuma outra regra mexe no box-shadow do indicador por atributo.
  const outras = regras(atual).filter((r) => r.seletores.some((s) => s.includes('ov-indicador[')) && /box-shadow/.test(r.corpo));
  assert.equal(outras.length, 8, 'os sete filetes e o alerta');
});

test('telas.css continua importável sozinho, sem outline: none nem !important novo; o título em nenhum outro CSS; todo var() existe', () => {
  const atual = ler('css/telas.css');
  assert.deepEqual(problemasDeBase('telas.css', atual), []);
  assert.doesNotMatch(atual, /outline:\s*(none|0)\b/);
  assert.equal((semComentario(atual).match(/!important/g) ?? []).length, (semComentario(ler(FIXTURA)).match(/!important/g) ?? []).length);
  assert.doesNotMatch(declaracoesEm(atual, '', TITULO).join(';'), /text-transform|letter-spacing/, 'sem caixa alta');
  for (const nome of readdirSync(url('css')).filter((n) => n.endsWith('.css') && n !== 'telas.css')) {
    assert.doesNotMatch(semComentario(ler(`css/${nome}`)), /ov-titulo-grupo/, nome);
  }
  const tokens = ler('css/tokens.css');
  const usados = new Set([...semComentario(atual).matchAll(/var\((--ov-[a-z0-9-]+)/g)].map((m) => m[1]));
  for (const v of usados) assert.match(tokens, new RegExp(`${v}:`), v);
  assert.match(tokens, /--ov-fonte-legenda: 400 13px\/18px var\(--font-sans\);/);
});

// ---------- contraste (WCAG 2.x), dos tokens ----------

const tokens = Object.fromEntries(JSON.parse(ler('tokens/tokens.json')).color.tokens.map((t) => [t.name, t.value]));
const luminancia = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a, b) => {
  const [x, y] = [luminancia(a), luminancia(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
const duas = (n) => Math.round(n * 100) / 100;

test('contraste: o filete (não é texto, 3:1) sobre ov-superficie e ov-fundo; o título (texto, 4,5:1) sobre ov-fundo e ov-superficie; nos dois temas', () => {
  const medido = {};
  for (const tema of ['escuro', 'claro']) {
    medido[tema] = {
      fileteSuperficie: duas(contraste(tokens['ov-atencao-alta'][tema], tokens['ov-superficie'][tema])),
      fileteFundo: duas(contraste(tokens['ov-atencao-alta'][tema], tokens['ov-fundo'][tema])),
      tituloFundo: duas(contraste(tokens['ov-texto-secundario'][tema], tokens['ov-fundo'][tema])),
      tituloSuperficie: duas(contraste(tokens['ov-texto-secundario'][tema], tokens['ov-superficie'][tema])),
    };
  }
  assert.deepEqual(medido, {
    escuro: { fileteSuperficie: 7.75, fileteFundo: 8.78, tituloFundo: 8.28, tituloSuperficie: 7.31 },
    claro: { fileteSuperficie: 3.56, fileteFundo: 3.16, tituloFundo: 6.47, tituloSuperficie: 7.28 },
  });
  for (const t of Object.values(medido)) {
    assert.ok(t.fileteSuperficie >= 3 && t.fileteFundo >= 3);
    assert.ok(t.tituloFundo >= 4.5 && t.tituloSuperficie >= 4.5);
  }
});

// ---------- os arquivos que não mudam ----------

const DA_V3390 = {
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
  'tailwind/preset.js': '17bd2f3ddea62c2ab5e675a5e0f3aa04dd193366faef1c4062ff413aa51e90c6',
  'tokens/tokens.json': '1b526041421d33b1e9d15af44a8b47adb9747ccbaf21c66f11a4125ceda181aa',
};

test('os outros CSS, os tokens, o preset e todo js/ com os bytes da v3.39.0; nenhum arquivo nasce; a fixture é a da tag', () => {
  for (const [arquivo, sha] of Object.entries(DA_V3390)) assert.equal(sha256(arquivo), sha, arquivo);
  const css = readdirSync(url('css')).filter((n) => n.endsWith('.css')).map((n) => `css/${n}`).sort();
  assert.deepEqual(css, [...Object.keys(DA_V3390).filter((a) => a.startsWith('css/')), 'css/telas.css'].sort(), 'nenhum CSS nasce nem some');
  // Desde a v3.43.0, os larguras-*.js ficam fora da conta: nascem na v3.43.0.
  const js = readdirSync(url('js')).filter((n) => !n.startsWith('larguras-')).map((n) => `js/${n}`).sort();
  assert.deepEqual(js, Object.keys(DA_V3390).filter((a) => a.startsWith('js/')).sort(), 'nenhum js nasce nem some');
  assert.ok(existsSync(url(FIXTURA)));
  assert.equal(sha256(FIXTURA), 'fe95cee587d34275780185b3d0677842165f4f29d452a568d21a632756502c37', 'os bytes da tag v3.39.0');
});

// ---------- package.json, README e exemplo ----------

// Desde a v3.40.1, a versão e a tag ficam com o teste da versão mais nova.
test('package.json com os mesmos exports; README com a seção, os filetes, os contrastes e a adoção', () => {
  assert.equal(Object.keys(pacote.exports).length, 35, 'nenhum export muda');
  const titulo = '### Filete atencao-alta no indicador e título de grupo (v3.40.0)';
  const anterior = '### Painel de filtros (v3.39.0)';
  assert.equal(leiame.split(titulo).length, 2);
  assert.ok(leiame.indexOf(titulo) < leiame.indexOf(anterior), 'a seção nova antes da anterior');
  const secao = leiame.slice(leiame.indexOf(titulo), leiame.indexOf(anterior));
  for (const v of [FILETE, ALERTA, TITULO, 'var(--ov-atencao-alta)', 'var(--ov-fonte-legenda)', '7,75:1', '3,56:1', '8,28:1', '6,47:1', '7,31:1', '7,28:1',
    'telas-v3.39.0.css', '.ov-titulo-secao', '.rotulo-grupo']) assert.ok(secao.includes(v), v);
  assert.match(secao, /\*\*Alteradas pelo nome:\*\* nenhuma/);
  assert.match(secao, /\*\*O que muda na tela dos apps:\*\*/);
  for (const app of ['Certificados', 'Paradas']) assert.match(secao, new RegExp(`\\*\\*${app}:\\*\\*`));
  assert.match(leiame, /data-filete="neutro\|info\|andamento\|atencao\|atencao-alta\|erro\|sucesso"/, 'a lista de filetes');
  assert.match(leiame, /<h2 class="ov-titulo-grupo"/, 'a marcação na seção Telas');
  assert.doesNotMatch(leiame, /@[a-z0-9-]+\.[a-z]{2,}/i, 'nenhum e-mail');
});

test('exemplo: nos dois temas, "Vencimentos" sobre os quatro filetes na ordem, e o atencao-alta ao lado do alerta', () => {
  for (const tema of ['escuro', 'claro']) {
    const inicio = exemplo.indexOf(`data-vencimentos-ex="${tema}"`);
    assert.ok(inicio > 0, tema);
    const fim = exemplo.indexOf('<p class="ov-rotulo moldura-rotulo">', inicio);
    const bloco = exemplo.slice(inicio, fim > 0 && fim < exemplo.indexOf('</section>', inicio) ? fim : exemplo.indexOf('</section>', inicio));
    assert.match(bloco, /<h3 class="ov-titulo-grupo" id="venc-[a-z]+">Vencimentos<\/h3>/);
    const grade = bloco.slice(0, bloco.indexOf('data-laranjas-ex'));
    assert.deepEqual([...grade.matchAll(/data-filete="([a-z-]+)"/g)].map((m) => m[1]), ['erro', 'atencao-alta', 'atencao', 'info'], tema);
    assert.deepEqual([...grade.matchAll(/ov-indicador-rotulo">([^<]+)</g)].map((m) => m[1]), ['Vencidos', 'Até 30 dias', '31 a 60 dias', '61 a 90 dias'], tema);
    assert.equal([...grade.matchAll(/ov-indicador-nota">itens</g)].length, 4, tema);
    const laranjas = bloco.slice(bloco.indexOf('data-laranjas-ex'));
    assert.match(laranjas, /data-filete="atencao-alta"/);
    assert.match(laranjas, /data-alerta="true"/);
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

const rgb = (hex) => `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')})`;

test('medido no exemplo: grade 4/2/1 sob o título; o título em 13px, 500, cor secundária, sem caixa alta; cada filete na cor do token; com alerta e atencao-alta juntos, vence o alerta', { skip: chromium ? false : motivo }, async () => {
  const servidor = await servir();
  const navegador = await chromium.launch();
  const endereco = `http://127.0.0.1:${servidor.address().port}/exemplo/index.html`;
  try {
    for (const [largura, esperado] of [[1280, 4], [900, 2], [375, 1]]) {
      const pagina = await navegador.newPage({ viewport: { width: largura, height: 900 } });
      await pagina.goto(endereco, { waitUntil: 'networkidle' });
      for (const tema of ['escuro', 'claro']) {
        const m = await pagina.evaluate((t) => {
          const raiz = document.querySelector(`[data-vencimentos-ex="${t}"]`);
          const titulo = raiz.querySelector('.ov-titulo-grupo');
          const cs = getComputedStyle(titulo);
          const grade = raiz.querySelector('ul.ov-indicadores');
          const sombra = (el) => getComputedStyle(el).boxShadow;
          // Prova da ordem: os dois atributos no mesmo cartão.
          const junto = raiz.querySelector('[data-laranjas-ex] [data-filete="atencao-alta"]').cloneNode(true);
          junto.setAttribute('data-alerta', 'true');
          raiz.querySelector('[data-laranjas-ex]').append(junto);
          const resultado = {
            colunas: getComputedStyle(grade).gridTemplateColumns.split(' ').length,
            titulo: [cs.fontSize, cs.lineHeight, cs.fontWeight, cs.color, cs.textTransform, cs.marginTop, cs.marginBottom],
            tituloAcima: titulo.getBoundingClientRect().bottom <= grade.getBoundingClientRect().top,
            filetes: [...grade.querySelectorAll('.ov-indicador')].map(sombra),
            laranja: sombra(raiz.querySelector('[data-laranjas-ex] > [data-filete="atencao-alta"]')),
            alerta: [sombra(raiz.querySelector('[data-laranjas-ex] > [data-alerta="true"]:not([data-filete])')), getComputedStyle(raiz.querySelector('[data-laranjas-ex] > [data-alerta="true"]')).borderLeftColor],
            junto: [sombra(junto), getComputedStyle(junto).borderTopColor],
          };
          junto.remove();
          return resultado;
        }, tema);
        const tk = (n) => rgb(tokens[n][tema]);
        assert.equal(m.colunas, esperado, `${largura}, ${tema}: colunas`);
        assert.deepEqual(m.titulo, ['13px', '18px', '500', tk('ov-texto-secundario'), 'none', '0px', '8px'], `${largura}, ${tema}: título`);
        assert.ok(m.tituloAcima, `${largura}, ${tema}: o título acima da grade`);
        assert.deepEqual(m.filetes, ['ov-erro', 'ov-atencao-alta', 'ov-atencao', 'ov-info'].map((n) => `${tk(n)} 3px 0px 0px 0px inset`), `${largura}, ${tema}: filetes`);
        assert.equal(m.laranja, `${tk('ov-atencao-alta')} 3px 0px 0px 0px inset`);
        assert.deepEqual(m.alerta, [`${tk('ov-destaque')} 3px 0px 0px 0px inset`, tk('ov-destaque')]);
        assert.deepEqual(m.junto, [`${tk('ov-destaque')} 3px 0px 0px 0px inset`, tk('ov-destaque')], `${largura}, ${tema}: o alerta vence o atencao-alta`);
      }
      assert.equal(await pagina.evaluate(() => document.documentElement.scrollWidth), largura, `${largura}: sem rolagem lateral`);
      await pagina.close();
    }
  } finally {
    await navegador.close();
    servidor.close();
  }
});
