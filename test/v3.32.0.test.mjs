// v3.32.0 (implementacao.md, "[Plataforma] Dívidas da v3.31.0 … achado do
// pacote" e "[Materiais] ML3-1 (#50, PWA único) mergeado e provado …", 30/11):
// 1. sem preferência do sistema, o tema cai no escuro ("tema escuro por
//    padrão", o livro): `temaDoSistema` lê as duas consultas e devolve
//    "claro", "escuro" ou null; o `temaEfetivo` aceita esse valor, e o
//    booleano de antes continua igual;
// 2. `gravarPreferenciaTema` devolve se gravou, sem lançar;
// 3. `.ov-menu-item` com a altura de toque em todo menu no pointer: coarse
//    (antes, só dentro da .ov-folha-menu);
// 4. o ✓ da opção marcada na ponta direita do item, sem mudar a marcação.
// Minor: a fixture da v3.31.0 (`test/fixtures/casca-v3.31.0.css`, da tag,
// fixa) fica igual regra a regra; nascem só as duas regras.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { extname, join, normalize } from 'node:path';

import { problemasDeBase, regras, semComentario } from '../scripts/css-regras.mjs';

// Desde a v3.33.0, estes são lidos pelas fixtures da v3.32.0 (os bytes da
// tag, fixos): a tipografia sem mono muda os CSS, os tokens e o preset.
const FIXTURAS_V3320 = {
  'css/onevessel.css': 'test/fixtures/onevessel-v3.32.0.css',
  'css/casca.css': 'test/fixtures/casca-v3.32.0.css',
  'css/janelas.css': 'test/fixtures/janelas-v3.32.0.css',
  'css/telas.css': 'test/fixtures/telas-v3.32.0.css',
  'css/controles.css': 'test/fixtures/controles-v3.32.0.css',
  'css/tokens.css': 'test/fixtures/tokens-v3.32.0.css',
  'css/fontes.css': 'test/fixtures/fontes-v3.32.0.css',
  'tokens/tokens.json': 'test/fixtures/tokens-v3.32.0.json',
  'tailwind/preset.js': 'test/fixtures/preset-v3.32.0.js',
};
const url = (p) => new URL(`../${FIXTURAS_V3320[p] ?? p}`, import.meta.url);
const ler = (p) => readFileSync(url(p), 'utf8');
const sha256 = (p) => createHash('sha256').update(readFileSync(url(p))).digest('hex');
const pacote = JSON.parse(ler('package.json'));
// Desde a v3.42.0, o export "./paginas/*" (nascido depois desta versão) fica
// fora da conta, pelo nome.
delete pacote.exports['./paginas/*'];
const leiame = ler('README.md');
const exemplo = ler('exemplo/index.html');

const ATUAL = ler('css/casca.css');
const ANTES = ler('test/fixtures/casca-v3.31.0.css');

const declaracoes = (corpo) => corpo.split(';').map((d) => d.replace(/\s+/g, ' ').trim()).filter(Boolean);
const declaracoesEm = (texto, media, seletor) => {
  const r = regras(texto).find((x) => x.media === media && x.seletores.includes(seletor));
  return r ? declaracoes(r.corpo) : null;
};
const chaves = (texto) => regras(texto).flatMap((r) => r.seletores.map((s) => `${r.media}|${s}`));

const TOQUE = '@media (pointer: coarse)';
const MARCA = '.ov-menu-item:is([aria-checked="true"], [aria-pressed="true"]) > svg:last-child:not(:first-child)';
const NASCEM = [`|${MARCA}`, `${TOQUE}|.ov-menu-item`];

// ---------- casca.css ----------

test('casca.css, minor: toda regra da v3.31.0 igual; nascem só a marca (depois do item da seção aberta) e o item no toque (depois do .ov-pular); as velhas na mesma ordem', () => {
  for (const r of regras(ANTES)) {
    for (const s of r.seletores) assert.deepEqual(declaracoesEm(ATUAL, r.media, s), declaracoesEm(ANTES, r.media, s), `${r.media}|${s}`);
  }
  const velhas = chaves(ANTES);
  const agora = chaves(ATUAL);
  assert.deepEqual(agora.filter((c) => !velhas.includes(c)), NASCEM, 'o que nasce, nesta ordem');
  assert.deepEqual(agora.filter((c) => velhas.includes(c)), velhas, 'a ordem das velhas');
  assert.equal(agora[agora.indexOf(NASCEM[0]) - 1], '|.ov-menu-item[aria-current="page"] svg');
  assert.equal(agora[agora.indexOf(NASCEM[1]) - 1], `${TOQUE}|.ov-pular`);
});

test('as declarações novas: o ✓ vai para a ponta como o atalho; o item tem a altura de toque, como o da folha', () => {
  assert.deepEqual(declaracoesEm(ATUAL, '', MARCA), ['margin-left: auto']);
  assert.deepEqual(declaracoesEm(ATUAL, '', '.ov-menu-item .ov-tecla'), ['margin-left: auto'], 'a mesma regra do atalho');
  assert.deepEqual(declaracoesEm(ATUAL, TOQUE, '.ov-menu-item'), ['height: var(--ov-altura-toque)']);
  assert.deepEqual(declaracoesEm(ATUAL, '', '.ov-folha-menu .ov-menu-item'), ['height: var(--ov-altura-toque)'], 'a da folha continua');
  assert.ok(declaracoesEm(ATUAL, '', '.ov-menu-item').includes('height: 36px'), 'no computador, 36');
});

test('casca.css importável sozinho, sem outline: none nem !important novo; os seletores novos em nenhum outro CSS', () => {
  const importantes = (t) => (semComentario(t).match(/!important/g) ?? []).length;
  assert.deepEqual(problemasDeBase('casca.css', ATUAL), []);
  assert.doesNotMatch(ATUAL, /outline:\s*(none|0)\b/);
  assert.equal(importantes(ATUAL), importantes(ANTES));
  for (const nome of ['janelas', 'telas', 'controles', 'onevessel', 'relatorio', 'previa', 'impressao']) {
    const css = semComentario(ler(`css/${nome}.css`));
    assert.doesNotMatch(css, /aria-checked="true"\], \[aria-pressed|ov-menu-item/, nome);
  }
});

// ---------- Os outros arquivos ----------

const DA_V3310 = {
  'css/controles.css': '9a08e7397838c3242b88ec4b8c8e06566fad3f31f2fcfd485dece6c553487b1e',
  'css/fontes.css': '0732cb23d0c11661eebf32380715f9cde350a05bb57104393ccd735fa5332e8d',
  'css/impressao.css': 'caa847f2a4f114828ac12e95ddbc68e47b89ec6b616bf5014121d0f28c52deaf',
  'css/janelas.css': '2a137520192345242a7245929c056e5b7bc6aa787297e5e9f6fb123b99cd7aaf',
  'css/onevessel.css': 'e95d5e92d34181ed2f907b755c46cfc958c417960512adda386138d50eb728d4',
  'css/previa.css': '381b9e557fb598785fbe0caed5e322dec6912afe4ec63a8391c159110259554e',
  'css/relatorio.css': '4e541be44ca429a6f113b4fe29478477f9c914af709fddcd2f4556cf22ac50b1',
  'css/telas.css': 'aca9e4153479af32f7a1170dc146e40e41705a5b9ba244994e56be27a6f6e177',
  'css/tokens.css': '5c4b6eec97edf1d5a498e754e1506db51d2979c73c9ef328b4660b79014d5470',
  'tokens/tokens.json': 'dab4aa009922f1e426a78c6985604ddc3840fdeee077885e11e966668d5c98d8',
  'tailwind/preset.js': '9adaa96a15e4741e0aa5c9386bc87dd894159e7e04774ae854a5b0c04eb4af0a',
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
  'js/texto.d.ts': '3ab09a6ceeaefea03a0e60b0aa423b3a4ea80f5b70f094eea03e4a1e294b1b09',
  'js/texto.js': '95f98b2d6ba6e3215deb415ceaf8d22b65a7126b45ded877d3b7028dc3e2205d',
  'js/toast-acao.d.ts': 'ab93d78506797397d7e261db5b21a45eb634dea120ed06b71636ed0c146ea9ed',
  'js/toast-acao.js': 'd6e9298f5773a4d1ab3c122224ddb11345554fd1dced18ebf72f499fa9f02458',
  'js/toast-nucleo.d.ts': '3a017e3c0e3c2d2a14787aa0d3074b1f1ff57f747cb9595800e691a186e5448d',
  'js/toast-nucleo.js': 'e647098ae7813e085e5094afd28775442ec1241e75a7106c43a0c8fb23226dce',
};
test('os outros CSS, os tokens, o preset e os outros js com os bytes da v3.31.0; as fixtures da tag', () => {
  for (const [arquivo, sha] of Object.entries(DA_V3310)) assert.equal(sha256(arquivo), sha, arquivo);
  const css = readdirSync(url('css')).filter((n) => n.endsWith('.css')).map((n) => `css/${n}`).sort();
  assert.deepEqual(css, [...Object.keys(DA_V3310).filter((a) => a.startsWith('css/')), 'css/casca.css'].sort(), 'nenhum CSS nasce nem some');
  // Desde a v3.35.0, o paginacao-nucleo fica fora da conta: nasce na v3.35.0;
  // desde a v3.39.0, o painel-filtros-nucleo também: nasce na v3.39.0.
  const js = readdirSync(url('js')).filter((n) => /\.(js|d\.ts)$/.test(n) && !n.startsWith('paginacao-nucleo.') && !n.startsWith('painel-filtros-nucleo.') && !n.startsWith('larguras-')).map((n) => `js/${n}`).sort();
  assert.deepEqual(js, [...Object.keys(DA_V3310).filter((a) => a.startsWith('js/')), 'js/tema-nucleo.d.ts', 'js/tema-nucleo.js'].sort(), 'nenhum js nasce nem some');
  assert.equal(sha256('test/fixtures/casca-v3.31.0.css'), 'dec8032af2c2ca28e82bdfe576d867610c546bb768a9fdc0a1728e24ae0be338');
  assert.equal(sha256('test/fixtures/tema-nucleo-v3.31.0.js'), '86d8cbd3b750dcb064e6167dcba79549c49a0e2bbdf504273bacd01358618870');
  assert.equal(sha256('test/fixtures/tema-nucleo-v3.31.0.d.ts'), '4dde993aedc0fd048203d1f19ef2938440d7522518cd0180931535d68e8ed4c2');
});

// ---------- js/tema-nucleo.js ----------

const tema = await import('../js/tema-nucleo.js');
const antes = await import(url('test/fixtures/tema-nucleo-v3.31.0.js').href);
const declarados = (dts) => [...dts.matchAll(/^export declare (?:function|const) (\w+)/gm)].map((m) => m[1]).sort();

test('tema-nucleo.js: os exports de antes continuam; nascem só temaDoSistema e as duas consultas; o .d.ts declara exatamente o módulo; sem import e sem DOM', () => {
  const nomes = Object.keys(tema).sort();
  assert.deepEqual(nomes, declarados(ler('js/tema-nucleo.d.ts')));
  assert.deepEqual(nomes.filter((n) => !(n in antes)), ['CONSULTA_CLARO', 'CONSULTA_ESCURO', 'temaDoSistema']);
  for (const n of Object.keys(antes)) assert.ok(n in tema, `sumiu: ${n}`);
  const fonte = semComentario(ler('js/tema-nucleo.js')).replace(/^\s*\/\/.*$/gm, '');
  assert.doesNotMatch(fonte, /^\s*import\s/m);
  assert.doesNotMatch(fonte, /\b(document|window|localStorage)\s*\./, 'a janela vem de quem chama');
  assert.deepEqual(pacote.exports['./js/tema-nucleo.js'], { types: './js/tema-nucleo.d.ts', default: './js/tema-nucleo.js' });
  assert.equal(tema.CHAVE_TEMA, antes.CHAVE_TEMA);
});

test('o que os apps chamam hoje dá o mesmo: o temaEfetivo com o booleano, o ler, a migração e o ehTema', () => {
  for (const p of ['claro', 'escuro', null]) {
    for (const s of [true, false]) assert.equal(tema.temaEfetivo(p, s), antes.temaEfetivo(p, s), `${p} ${s}`);
  }
  for (const v of ['claro', 'escuro', 'light', '', null, undefined, 1]) assert.equal(tema.ehTema(v), antes.ehTema(v));
  const armazem = (inicial) => {
    const m = new Map(Object.entries(inicial));
    return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => void m.set(k, String(v)), removeItem: (k) => void m.delete(k), tudo: () => Object.fromEntries(m) };
  };
  const MIGRACAO = { chave: 'bp-tema', mapa: { claro: 'claro', escuro: 'escuro' }, migram: ['claro'] };
  for (const inicial of [{}, { 'ov-tema': 'claro' }, { 'bp-tema': 'claro' }, { 'bp-tema': 'escuro' }, { 'bp-tema': 'claro', 'ov-tema': 'escuro' }]) {
    const [a, b] = [armazem(inicial), armazem(inicial)];
    assert.equal(tema.lerPreferenciaTema(a, MIGRACAO), antes.lerPreferenciaTema(b, MIGRACAO), JSON.stringify(inicial));
    assert.deepEqual(a.tudo(), b.tudo(), JSON.stringify(inicial));
  }
  // A gravação faz o mesmo no armazenamento; só passa a devolver o booleano.
  for (const p of ['claro', 'escuro', null, 'light']) {
    const [a, b] = [armazem({ 'ov-tema': 'claro' }), armazem({ 'ov-tema': 'claro' })];
    assert.equal(tema.gravarPreferenciaTema(a, p), true);
    assert.equal(antes.gravarPreferenciaTema(b, p), undefined);
    assert.deepEqual(a.tudo(), b.tudo(), String(p));
  }
});

test('sem preferência do sistema, o escuro: o caminho novo, e o booleano de antes que caía no claro', () => {
  const janela = (escuro, claro) => ({ matchMedia: (q) => ({ matches: q === tema.CONSULTA_ESCURO ? escuro : q === tema.CONSULTA_CLARO ? claro : false }) });
  assert.equal(tema.temaEfetivo(null, tema.temaDoSistema(janela(false, false))), 'escuro');
  assert.equal(antes.temaEfetivo(null, false), 'claro', 'o que a v3.31.0 fazia no "sem preferência"');
  assert.equal(tema.temaEfetivo(null, tema.temaDoSistema(janela(true, false))), 'escuro');
  assert.equal(tema.temaEfetivo(null, tema.temaDoSistema(janela(false, true))), 'claro');
  assert.equal(tema.temaEfetivo(null, tema.temaDoSistema(undefined)), 'escuro', 'sem matchMedia');
  assert.equal(tema.gravarPreferenciaTema(null, 'claro'), false);
});

// ---------- package.json, README e exemplo ----------

// Desde a v3.33.0, a versão e a tag ficam com o teste da versão mais nova.
test('package.json com os mesmos exports; README com a seção, a API e a adoção de cada app', () => {
  assert.equal(Object.keys(pacote.exports).filter((k) => !['./js/paginacao-nucleo.js', './js/painel-filtros-nucleo.js', './js/larguras-nucleo.js', './js/larguras-divisa.js'].includes(k)).length, 33, 'nenhum export novo');
  assert.match(leiame, /### Tema escuro sem preferência do sistema e o menu no toque \(v3\.32\.0\)/);
  assert.match(leiame, /\*\*Alteradas pelo nome:\*\*/);
  assert.match(leiame, /\*\*Por que a v3\.32\.0 é minor:\*\*/);
  assert.match(leiame, /temaEfetivo\(preferencia, temaDoSistema\(window\)\)/);
  assert.match(leiame, /matchMedia\('\(prefers-color-scheme: light\)'\)\.matches \? 'claro' : 'escuro'/, 'o script do <head>');
  for (const app of ['**Bordo**', '**Paradas**', '**Materiais, Portal**', '**Materiais, Operação**', '**Plataforma**']) assert.ok(leiame.includes(app), app);
  for (const arquivo of ['src/lib/tema.ts', 'src/components/providers/tema-botao.tsx', 'src/hooks/useTheme.js', 'src/casca/tema.js', 'src/operacao/tema.js', 'index.html', 'operacao.html']) {
    assert.ok(leiame.includes(`\`${arquivo}\``), arquivo);
  }
  assert.match(leiame, /import \{ lerPreferenciaTema, gravarPreferenciaTema, temaEfetivo, temaDoSistema \} from 'onevessel-ui\/js\/tema-nucleo\.js'/);
});

test('exemplo: o menu com a opção marcada nos dois temas, com o texto em span e solto; os glifos novos', () => {
  const i = exemplo.indexOf('<section class="menu-marca-ex">');
  assert.ok(i > 0);
  const secao = exemplo.slice(i, exemplo.indexOf('</section>', i));
  for (const t of ['escuro', 'claro']) assert.ok(secao.includes(`<div class="controles-moldura" data-theme="${t}">`), t);
  assert.equal((secao.match(/role="menuitemradio" aria-checked="true"/g) ?? []).length, 4);
  assert.equal((secao.match(/<span>Tema escuro<\/span><i data-icone="check"><\/i>/g) ?? []).length, 2);
  assert.equal((secao.match(/BRAM Power<i data-icone="check"><\/i>/g) ?? []).length, 2);
  for (const g of ['check', 'monitor', 'sun', 'moon']) assert.match(exemplo, new RegExp(`^    ${g}: '<`, 'm'), g);
});

// ---------- No navegador ----------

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

const SVG = (d) => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${d}"/></svg>`;
const LUA = SVG('M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z');
const OK = SVG('M20 6 9 17l-5-5');
const SETA = SVG('m9 18 6-6-6-6');

// Os casos: o ✓ depois do texto em span (Bordo, Paradas, plataforma,
// Materiais) e solto; sem ícone na frente; o ícone sozinho, marcado; um item
// que não está marcado, com um svg depois do texto; e o da folha, com
// aria-pressed.
const PAGINA = (casca) => `<!doctype html><html lang="pt-BR" data-theme="escuro"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="/css/tokens.css"><link rel="stylesheet" href="/${casca}">
<style>body { margin: 0; background: var(--ov-fundo); }</style></head><body>
<div class="ov-menu" role="menu" style="width: 280px">
  <button class="ov-menu-item" role="menuitemradio" aria-checked="true" type="button" id="span">${LUA}<span>Tema escuro</span>${OK}</button>
  <button class="ov-menu-item" role="menuitemradio" aria-checked="true" type="button" id="solto">${LUA}Tema escuro${OK}</button>
  <button class="ov-menu-item" role="menuitemradio" aria-checked="true" type="button" id="sem-icone"><span>Tema escuro</span>${OK}</button>
  <button class="ov-menu-item" role="menuitemradio" aria-checked="true" type="button" id="so-icone">${LUA}Tema escuro</button>
  <button class="ov-menu-item" role="menuitemradio" aria-checked="false" type="button" id="desmarcado">${LUA}<span>Tema claro</span></button>
  <button class="ov-menu-item" role="menuitem" type="button" id="seta">${LUA}<span>Abrir</span>${SETA}</button>
</div>
<div class="ov-folha-menu" style="width: 280px">
  <button class="ov-menu-item" aria-pressed="true" type="button" id="folha">${LUA}<span>Tema escuro</span>${OK}</button>
</div></body></html>`;

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const TIPOS = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
const PAGINAS = { '/agora.html': PAGINA('css/casca.css'), '/antes.html': PAGINA('test/fixtures/casca-v3.31.0.css') };
const servir = () => new Promise((resolve) => {
  const servidor = createServer((pedido, resposta) => {
    const nome = decodeURIComponent(new URL(pedido.url, 'http://x').pathname);
    if (PAGINAS[nome]) { resposta.writeHead(200, { 'content-type': 'text/html' }); resposta.end(PAGINAS[nome]); return; }
    const caminho = normalize(join(RAIZ, nome));
    if (!caminho.startsWith(RAIZ) || !existsSync(caminho)) { resposta.writeHead(404); resposta.end(); return; }
    resposta.writeHead(200, { 'content-type': TIPOS[extname(caminho)] ?? 'application/octet-stream' });
    resposta.end(readFileSync(caminho));
  });
  servidor.listen(0, '127.0.0.1', () => resolve(servidor));
});

const medirTudo = () => {
  const caixa = (e) => { const r = e.getBoundingClientRect(); return { x: r.left, d: r.right, h: r.height }; };
  const fora = {};
  for (const item of document.querySelectorAll('.ov-menu-item')) {
    const svgs = [...item.querySelectorAll(':scope > svg')];
    fora[item.id] = { item: caixa(item), primeiro: caixa(svgs[0]), ultimo: caixa(svgs[svgs.length - 1]), n: svgs.length };
  }
  return { toque: matchMedia('(pointer: coarse)').matches, itens: fora };
};

const medirEm = async (toque, pagina) => {
  const servidor = await servir();
  const navegador = await chromium.launch();
  try {
    const contexto = await navegador.newContext({ viewport: { width: 390, height: 800 }, hasTouch: toque, isMobile: toque });
    const aba = await contexto.newPage();
    await aba.goto(`http://127.0.0.1:${servidor.address().port}${pagina}`);
    return await aba.evaluate(medirTudo);
  } finally {
    await navegador.close();
    servidor.close();
  }
};

const opcoes = { skip: chromium ? false : motivo };

for (const toque of [false, true]) {
  const onde = toque ? 'no toque' : 'no computador';
  test(`${onde}: o ✓ do marcado na ponta direita (o recuo de 10), com o texto em span ou solto, com ou sem ícone; o resto no lugar`, opcoes, async () => {
    const { toque: coarse, itens } = await medirEm(toque, '/agora.html');
    assert.equal(coarse, toque, 'o pointer: coarse emulado');
    for (const id of ['span', 'solto', 'sem-icone', 'folha']) {
      assert.ok(Math.abs(itens[id].item.d - 10 - itens[id].ultimo.d) < 0.5, `${id}: ✓ a ${itens[id].item.d - itens[id].ultimo.d}px da borda`);
    }
    for (const id of ['span', 'solto', 'so-icone', 'desmarcado', 'seta', 'folha']) {
      assert.ok(Math.abs(itens[id].primeiro.x - itens[id].item.x - 10) < 0.5, `${id}: o ícone da frente no lugar`);
    }
    assert.equal(itens['so-icone'].n, 1);
    assert.ok(itens.seta.item.d - itens.seta.ultimo.d > 100, 'o svg depois do texto, sem a marca, fica junto do texto');
  });

  test(`${onde}: a altura do item é ${toque ? 48 : 36} em todo menu, e 48 na folha`, opcoes, async () => {
    const { itens } = await medirEm(toque, '/agora.html');
    for (const id of ['span', 'solto', 'sem-icone', 'so-icone', 'desmarcado', 'seta']) assert.equal(itens[id].item.h, toque ? 48 : 36, id);
    assert.equal(itens.folha.item.h, 48);
  });
}

test('sem marca e fora do toque, nada muda em relação à v3.31.0; no toque, só a altura', opcoes, async () => {
  for (const toque of [false, true]) {
    const agora = (await medirEm(toque, '/agora.html')).itens;
    const tag = (await medirEm(toque, '/antes.html')).itens;
    for (const id of ['so-icone', 'desmarcado', 'seta']) {
      assert.deepEqual({ ...agora[id], item: { ...agora[id].item, h: 0 } }, { ...tag[id], item: { ...tag[id].item, h: 0 } }, `${id} ${toque}`);
      assert.equal(tag[id].item.h, 36, 'na v3.31.0, 36 também no toque');
    }
    assert.deepEqual(agora.folha.item, tag.folha.item, 'a folha já tinha 48');
  }
});
