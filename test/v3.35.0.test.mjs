// v3.35.0 (componentes.md, Tabela, "Paginação", decidida pelo Salim em 09/12,
// opção B; icones.md, os quatro da paginação e a exceção do chevron-right;
// implementacao.md, "[Materiais F5] F5-7 dividido e decisões D1–D3, paginação
// da suíte — 09/12"): a paginação da suíte no pacote.
// 1. telas.css: nav.ov-paginacao colada embaixo da lista, dentro do cartão,
//    com a linha de cima; à esquerda a .ov-paginacao-faixa, à direita os
//    botões quadrados de 32px (48 no toque) e o "Página N de M"; botão sem
//    destino disabled; abaixo de 768px, sem primeira e última e sem a palavra
//    "Página" ("‹ N de M ›").
// 2. js/paginacao-nucleo.js: a conta (faixa, rótulos, destinos, se aparece) e
//    levarAoTopoDaLista (o foco na lista e a janela no topo dela).
// Minor pela regra do pacote (classes e módulo novos): a fixture da v3.34.0
// (da tag, fixa) fica igual regra a regra; nada é alterado pelo nome.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { extname, join, normalize } from 'node:path';

import { problemasDeBase, regras, semComentario } from '../scripts/css-regras.mjs';

// Desde a v3.37.0, os tokens (e a casca, onde ainda era o arquivo atual)
// são lidos pelas fixtures da v3.36.0: o tom atencao-alta muda os dois.
// Desde a v3.36.0, o telas.css é lido pela fixture da v3.35.0 (os bytes da
// tag, fixos): a barra de ações em massa do celular muda as telas.
const FIXTURAS_V3350 = {
  'css/telas.css': 'test/fixtures/telas-v3.35.0.css',
  'css/casca.css': 'test/fixtures/casca-v3.36.0.css',
  'css/tokens.css': 'test/fixtures/tokens-v3.36.0.css',
  'tokens/tokens.json': 'test/fixtures/tokens-v3.36.0.json',
  // Desde a v3.43.0 (larguras móveis), o janelas.css é lido pela fixture
  // da v3.42.0 (os bytes da tag, fixos).
  'css/janelas.css': 'test/fixtures/janelas-v3.42.0.css',
};
const url = (p) => new URL(`../${FIXTURAS_V3350[p] ?? p}`, import.meta.url);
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

const TOQUE = '@media (pointer: coarse)';
const CEL = '@media (max-width: 767px)';
const NOVAS = {
  '|.ov-paginacao': ['box-sizing: border-box', 'position: relative', 'display: flex', 'flex-wrap: wrap', 'align-items: center', 'gap: 8px 12px', 'margin: -1px 0 0', 'padding: 10px 16px', 'border-top: 1px solid var(--ov-borda)', 'color: var(--ov-texto-secundario)', 'font: var(--ov-fonte-legenda)'],
  '|.ov-paginacao-faixa': ['min-width: 0', 'font-variant-numeric: tabular-nums'],
  '|.ov-paginacao-botoes': ['display: flex', 'align-items: center', 'gap: 6px', 'margin-left: auto'],
  '|.ov-paginacao-pagina': ['padding: 0 6px', 'white-space: nowrap', 'font-variant-numeric: tabular-nums'],
  '|.ov-paginacao-botao': ['box-sizing: border-box', 'display: inline-flex', 'flex: none', 'align-items: center', 'justify-content: center', 'width: 32px', 'height: 32px', 'padding: 0', 'border: 1px solid var(--ov-borda-controle)', 'border-radius: var(--ov-raio-sm)', 'background: transparent', 'color: var(--ov-texto)', 'cursor: pointer'],
  '|.ov-paginacao-botao:hover:not(:disabled)': ['background: var(--ov-linha-hover)'],
  '|.ov-paginacao-botao:focus-visible': ['outline: 2px solid var(--ov-foco)', 'outline-offset: 2px'],
  '|.ov-paginacao-botao:disabled': ['opacity: .6', 'cursor: not-allowed'],
  '|.ov-paginacao-botao svg': ['flex: none', 'width: 16px', 'height: 16px'],
  [`${TOQUE}|.ov-paginacao-botao`]: ['width: var(--ov-altura-toque)', 'height: var(--ov-altura-toque)'],
  [`${CEL}|.ov-paginacao-extremo`]: ['display: none'],
  [`${CEL}|.ov-paginacao-palavra`]: ['display: none'],
};
const FIXTURA = 'test/fixtures/telas-v3.34.0.css';

// ---------- telas.css: regra a regra contra a tag v3.34.0 ----------

test('css/telas.css: toda regra da v3.34.0 igual; nasce exatamente a paginação, logo depois da .ov-rolagem; as velhas na mesma ordem', () => {
  const ATUAL = ler('css/telas.css');
  const ANTES = ler(FIXTURA);
  for (const r of regras(ANTES)) {
    for (const s of r.seletores) assert.deepEqual(declaracoesEm(ATUAL, r.media, s), declaracoesEm(ANTES, r.media, s), `${r.media}|${s}`);
  }
  const velhas = chaves(ANTES);
  const agora = chaves(ATUAL);
  assert.deepEqual(velhas.filter((c) => !agora.includes(c)), [], 'nada some');
  assert.deepEqual(agora.filter((c) => !velhas.includes(c)), Object.keys(NOVAS), 'o que nasce, nesta ordem');
  assert.deepEqual(agora.filter((c) => velhas.includes(c)), velhas, 'a ordem das velhas');
  const i = agora.indexOf('|.ov-paginacao');
  assert.equal(agora[i - 1], '|.ov-rolagem', 'a seção vem depois da tabela');
});

test('1. as declarações da paginação', () => {
  const telas = ler('css/telas.css');
  for (const [chave, esperadas] of Object.entries(NOVAS)) {
    const [media, s] = [chave.slice(0, chave.indexOf('|')), chave.slice(chave.indexOf('|') + 1)];
    assert.deepEqual(declaracoesEm(telas, media, s), esperadas, chave);
  }
});

test('telas.css continua importável sozinho, sem outline: none nem !important; a paginação em nenhum outro CSS', () => {
  const atual = ler('css/telas.css');
  assert.deepEqual(problemasDeBase('telas.css', atual), []);
  assert.doesNotMatch(atual, /outline:\s*(none|0)\b/);
  assert.equal((semComentario(atual).match(/!important/g) ?? []).length, (semComentario(ler(FIXTURA)).match(/!important/g) ?? []).length);
  for (const nome of readdirSync(url('css')).filter((n) => n.endsWith('.css') && n !== 'telas.css')) {
    assert.doesNotMatch(semComentario(ler(`css/${nome}`)), /ov-paginacao/, nome);
  }
});

const DA_V3340 = {
  'css/casca.css': '96a91d59667ca154bf1e802bf4e6725734efb601edaeb8e8f30d452f974aeff9',
  'css/controles.css': '373bacd93eb40a82c6f763d57dba0085018f983ff9a7dfaefd9c5695a2af2e2f',
  'css/fontes.css': '247c7154589b920f39e0d4d3a78e73b8eafd5fc8a341f79abc2de71f4d24e7c7',
  'css/impressao.css': 'caa847f2a4f114828ac12e95ddbc68e47b89ec6b616bf5014121d0f28c52deaf',
  'css/janelas.css': 'f21e3f8d5055de8a72a3deb4da6253d512487060ceca731be1553750ed22fe00',
  'css/onevessel.css': '0c6cd31589e4e715e1e7458fc939248da8e6ea3fcf18bb702500160b3d237c01',
  'css/previa.css': '381b9e557fb598785fbe0caed5e322dec6912afe4ec63a8391c159110259554e',
  'css/relatorio.css': '4e541be44ca429a6f113b4fe29478477f9c914af709fddcd2f4556cf22ac50b1',
  'css/tokens.css': '54ab5fbf16ee95db775db35fb8cb1d78b6d9ed985e3181acb49a21f304757557',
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
  'js/tema-nucleo.d.ts': '9088cd4bea8fe0941a6d1ab20a1c27b12a35a11985a94922f5ca729810ec175e',
  'js/tema-nucleo.js': '43e61c4c41979c0252e52f5e26ace63b507d5c4f551d4ed18fcf0b9bfa6f7764',
  'js/texto.d.ts': '3ab09a6ceeaefea03a0e60b0aa423b3a4ea80f5b70f094eea03e4a1e294b1b09',
  'js/texto.js': '95f98b2d6ba6e3215deb415ceaf8d22b65a7126b45ded877d3b7028dc3e2205d',
  'js/toast-acao.d.ts': 'ab93d78506797397d7e261db5b21a45eb634dea120ed06b71636ed0c146ea9ed',
  'js/toast-acao.js': 'd6e9298f5773a4d1ab3c122224ddb11345554fd1dced18ebf72f499fa9f02458',
  'js/toast-nucleo.d.ts': '3a017e3c0e3c2d2a14787aa0d3074b1f1ff57f747cb9595800e691a186e5448d',
  'js/toast-nucleo.js': 'e647098ae7813e085e5094afd28775442ec1241e75a7106c43a0c8fb23226dce',
  'tailwind/preset.js': '17bd2f3ddea62c2ab5e675a5e0f3aa04dd193366faef1c4062ff413aa51e90c6',
  'tokens/tokens.json': '86dc38074bbfe319bedf34981c3ffa5b163d77b80683ff25b499ae377b97ef26',
};
test('os outros CSS, os tokens, o preset e todo js/ de antes com os bytes da v3.34.0; nasce só o paginacao-nucleo; a fixture é a da tag', () => {
  for (const [arquivo, sha] of Object.entries(DA_V3340)) assert.equal(sha256(arquivo), sha, arquivo);
  const css = readdirSync(url('css')).filter((n) => n.endsWith('.css')).map((n) => `css/${n}`).sort();
  assert.deepEqual(css, [...Object.keys(DA_V3340).filter((a) => a.startsWith('css/')), 'css/telas.css'].sort(), 'nenhum CSS nasce nem some');
  const js = readdirSync(url('js')).filter((n) => /\.(js|d\.ts)$/.test(n) && !n.startsWith('painel-filtros-nucleo.') && !n.startsWith('larguras-')).map((n) => `js/${n}`).sort();
  assert.deepEqual(js, [...Object.keys(DA_V3340).filter((a) => a.startsWith('js/')), 'js/paginacao-nucleo.d.ts', 'js/paginacao-nucleo.js'].sort(), 'nasce só o paginacao-nucleo');
  assert.ok(existsSync(url(FIXTURA)));
  assert.equal(sha256(FIXTURA), '8dfff8f9a5aa2996dc0ac53756bf7024b2bbf62cadb8dd20c172cba57081652b', 'os bytes da tag v3.34.0');
});

// ---------- js/paginacao-nucleo.js ----------

const modulo = await import('../js/paginacao-nucleo.js');
const { paginacao, levarAoTopoDaLista, POR_PAGINA } = modulo;

test('paginacao-nucleo.js exporta exatamente o que o .d.ts declara, sem import, e está em exports', () => {
  assert.deepEqual(Object.keys(modulo).sort(), ['POR_PAGINA', 'levarAoTopoDaLista', 'paginacao']);
  const tipos = ler('js/paginacao-nucleo.d.ts');
  for (const nome of Object.keys(modulo)) assert.match(tipos, new RegExp(`export declare (const|function) ${nome}\\b`), nome);
  assert.equal((tipos.match(/export declare/g) ?? []).length, 3);
  assert.doesNotMatch(semComentario(ler('js/paginacao-nucleo.js')), /^\s*import\b/m);
  assert.doesNotMatch(semComentario(ler('js/paginacao-nucleo.js')), /\bdocument\b|\bwindow\b|location|history|URLSearchParams/, 'sem DOM global e sem URL: a página não vai à URL');
  assert.deepEqual(pacote.exports['./js/paginacao-nucleo.js'], { types: './js/paginacao-nucleo.d.ts', default: './js/paginacao-nucleo.js' });
  assert.equal(POR_PAGINA, 25);
});

test('paginacao: a faixa, os rótulos e os destinos da primeira, do meio e da última página', () => {
  assert.deepEqual(paginacao({ total: 2847 }), {
    pagina: 1, paginas: 114, inicio: 1, fim: 25, visivel: true,
    primeira: null, anterior: null, proxima: 2, ultima: 114,
    faixa: '1–25 de 2.847 itens', faixaCurta: '1–25 de 2.847', nomeDoItem: 'itens',
    rotulo: 'Página 1 de 114', rotuloCurto: '1 de 114',
  });
  const meio = paginacao({ total: 2847, pagina: 57 });
  assert.deepEqual([meio.inicio, meio.fim, meio.primeira, meio.anterior, meio.proxima, meio.ultima], [1401, 1425, 1, 56, 58, 114]);
  assert.equal(meio.faixa, '1.401–1.425 de 2.847 itens');
  const ultima = paginacao({ total: 2847, pagina: 114 });
  assert.deepEqual([ultima.inicio, ultima.fim, ultima.proxima, ultima.ultima], [2826, 2847, null, null]);
  assert.equal(ultima.faixa, '2.826–2.847 de 2.847 itens');
  assert.equal(ultima.rotulo, 'Página 114 de 114');
});

test('paginacao: só aparece com mais de uma página; a página fora do intervalo vira a mais próxima; plural e o nome do item', () => {
  assert.equal(paginacao({ total: 25 }).visivel, false, '25 cabem numa página');
  assert.equal(paginacao({ total: 26 }).visivel, true);
  assert.equal(paginacao({ total: 26, pagina: 2 }).faixa, '26 de 26 itens', 'um item na página: sem a faixa 26–26');
  assert.equal(paginacao({ total: 0 }).faixa, '0 itens');
  assert.equal(paginacao({ total: 0 }).paginas, 1);
  assert.equal(paginacao({ total: 1 }).faixa, '1 de 1 item');
  assert.deepEqual([paginacao({ total: 1 }).faixaCurta, paginacao({ total: 1 }).nomeDoItem], ['1 de 1', 'item']);
  assert.equal(paginacao({ total: 60, pagina: 9 }).pagina, 3, 'o total encolheu: a última que existe');
  assert.equal(paginacao({ total: 60, pagina: 0 }).pagina, 1);
  assert.equal(paginacao({ total: 60, pagina: Number.NaN }).pagina, 1);
  assert.equal(paginacao({ total: 1200, pagina: 2, nome: ['registro', 'registros'] }).faixa, '26–50 de 1.200 registros');
  assert.equal(paginacao({ total: 100, porPagina: 50 }).paginas, 2, 'outro número só com motivo da tela');
});

test('levarAoTopoDaLista: o foco na lista (tabindex -1 se não tiver) e a janela sobe só se o topo ficou acima da barra', () => {
  const chamadas = [];
  const lista = (topo, comTabindex = false) => {
    const attrs = new Map(comTabindex ? [['tabindex', '0']] : []);
    const janela = {
      getComputedStyle: () => ({ getPropertyValue: (v) => (v === '--ov-barra-superior' ? ' 56px' : '') }),
      scrollBy: (o) => chamadas.push(['scrollBy', o]),
    };
    return {
      ownerDocument: { defaultView: janela },
      hasAttribute: (n) => attrs.has(n),
      setAttribute: (n, v) => attrs.set(n, v),
      attrs,
      focus: (o) => chamadas.push(['focus', o]),
      getBoundingClientRect: () => ({ top: topo }),
    };
  };
  const acima = lista(-800);
  levarAoTopoDaLista(acima);
  assert.equal(acima.attrs.get('tabindex'), '-1');
  assert.deepEqual(chamadas, [['focus', { preventScroll: true }], ['scrollBy', { top: -872, left: 0, behavior: 'instant' }]]);
  chamadas.length = 0;
  const visivel = lista(120, true);
  levarAoTopoDaLista(visivel);
  assert.equal(visivel.attrs.get('tabindex'), '0', 'o tabindex do app fica');
  assert.deepEqual(chamadas, [['focus', { preventScroll: true }]], 'já à vista: não rola');
  assert.doesNotThrow(() => levarAoTopoDaLista(null));
});

// ---------- package.json, README e exemplo ----------

// Desde a v3.36.0, a versão e a tag ficam com o teste da versão mais nova;
// desde a v3.39.0, o painel-filtros-nucleo.js fica fora da conta: nasce na v3.39.0.
test('package.json com o export novo depois do toast-acao; README com a seção, o HTML, as regras e a adoção', () => {
  const lista = Object.keys(pacote.exports).filter((k) => !['./js/painel-filtros-nucleo.js', './js/larguras-nucleo.js', './js/larguras-divisa.js'].includes(k));
  assert.equal(lista.length, 34);
  assert.equal(lista[lista.indexOf('./js/paginacao-nucleo.js') - 1], './js/toast-acao.js');
  assert.match(leiame, /### Paginação \(v3\.35\.0\)/);
  assert.ok(leiame.indexOf('### Paginação (v3.35.0)') < leiame.indexOf('### Correções do celular (v3.34.0)'), 'a seção nova antes da anterior');
  assert.match(leiame, /<nav class="ov-paginacao" aria-label="Paginação">/);
  for (const rotulo of ['Primeira página', 'Página anterior', 'Próxima página', 'Última página']) {
    assert.match(leiame, new RegExp(`aria-label="${rotulo}" title="${rotulo}"`), rotulo);
  }
  assert.match(leiame, /\*\*Alteradas pelo nome:\*\* nenhuma/);
  assert.match(leiame, /\*\*O que muda na tela dos apps:\*\*/);
  assert.match(leiame, /\*\*Adoção\*\*/);
  assert.match(leiame, /js\/paginacao-nucleo\.js/);
  assert.doesNotMatch(leiame, /@[a-z0-9-]+\.[a-z]{2,}/i, 'nenhum e-mail');
  assert.equal((exemplo.match(/<section class="paginacao-ex">/g) ?? []).length, 1);
  const secao = exemplo.slice(exemplo.indexOf('<section class="paginacao-ex">'), exemplo.indexOf('</section>', exemplo.indexOf('<section class="paginacao-ex">')));
  for (const tema of ['escuro', 'claro']) assert.match(secao, new RegExp(`class="controles-moldura" data-theme="${tema}"`));
  assert.equal((secao.match(/<nav class="ov-paginacao" aria-label="Paginação">/g) ?? []).length, 2);
});

// ---------- Medida no navegador ----------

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

// Mede a paginação de um tema: onde ela está, a linha de cima, os lados, os
// botões que aparecem e o texto.
const medir = (tema) => {
  const cartao = document.querySelector(`.paginacao-ex .controles-moldura[data-theme="${tema}"] [data-lista-paginada]`);
  const nav = cartao.querySelector('nav.ov-paginacao');
  const caixa = (el) => el.getBoundingClientRect();
  const tabela = caixa(cartao.querySelector('table'));
  const faixa = nav.querySelector('.ov-paginacao-faixa');
  const botoes = nav.querySelector('.ov-paginacao-botoes');
  const visiveis = [...nav.querySelectorAll('button')].filter((b) => b.getClientRects().length);
  const pagina = nav.querySelector('.ov-paginacao-pagina');
  const estilo = getComputedStyle(nav);
  return {
    dentroDoCartao: nav.parentElement === cartao && cartao.lastElementChild === nav && cartao.classList.contains('ov-cartao'),
    linhaDeCima: [estilo.borderTopWidth, estilo.borderTopStyle],
    // A linha de cima da nav sobe 1px, sobre a linha de baixo da tabela
    // (borda colapsada: metade dela passa da caixa da tabela): uma só.
    umaLinhaSo: Math.abs(caixa(nav).top - (tabela.bottom - 1)) < 0.01,
    faixaAEsquerda: Math.round(caixa(faixa).left - caixa(nav).left),
    botoesADireita: Math.round(caixa(nav).right - caixa(botoes).right),
    mesmaLinha: Math.abs((caixa(faixa).top + caixa(faixa).bottom) / 2 - (caixa(botoes).top + caixa(botoes).bottom) / 2) < 2,
    botoesAbaixo: caixa(botoes).top >= caixa(faixa).bottom,
    faixa: faixa.textContent,
    faixaVista: faixa.innerText.trim(),
    faixaNumeros: getComputedStyle(faixa).fontVariantNumeric,
    pagina: pagina.innerText.trim(),
    rotulos: visiveis.map((b) => b.getAttribute('aria-label')),
    titles: visiveis.map((b) => b.title),
    tamanhos: visiveis.map((b) => [Math.round(caixa(b).width), Math.round(caixa(b).height)]),
    desativados: visiveis.map((b) => b.disabled),
    icones: visiveis.map((b) => { const s = b.querySelector('svg'); return s ? [Math.round(caixa(s).width), s.getAttribute('aria-hidden')] : null; }),
    rotuloNav: nav.getAttribute('aria-label'),
    altura: Math.round(caixa(nav).height),
  };
};

test('medido no exemplo a 1280 e a 375 (toque), nos dois temas: lugar, linha de cima, lados, botões, Tab e a troca de página', { skip: chromium ? false : motivo }, async () => {
  const servidor = await servir();
  const navegador = await chromium.launch();
  try {
    for (const largura of [1280, 375]) {
      const movel = largura < 768;
      const lado = movel ? 48 : 32;
      const contexto = await navegador.newContext({ viewport: { width: largura, height: 800 }, isMobile: movel, hasTouch: movel });
      const pagina = await contexto.newPage();
      await pagina.goto(`http://127.0.0.1:${servidor.address().port}/exemplo/index.html`, { waitUntil: 'networkidle' });
      for (const tema of ['escuro', 'claro']) {
        const m = await pagina.evaluate(medir, tema);
        const onde = `${largura} ${tema}`;
        assert.ok(m.dentroDoCartao, `${onde}: a nav é o último filho do cartão da lista`);
        assert.equal(m.rotuloNav, 'Paginação');
        assert.deepEqual(m.linhaDeCima, ['1px', 'solid'], onde);
        assert.ok(m.umaLinhaSo, `${onde}: a linha de cima cobre a de baixo da última linha`);
        assert.equal(m.faixaAEsquerda, 16, `${onde}: a faixa à esquerda`);
        assert.equal(m.botoesADireita, 16, `${onde}: os botões à direita`);
        // A 375 no toque, a última página do claro ("2.826–2.847 de 2.847",
        // 137px, e "‹ 114 de 114 ›", 191px) não cabe nos 309px: os botões
        // descem para a segunda linha, à direita (8px entre as linhas).
        const quebra = movel && tema === 'claro';
        assert.equal(m.mesmaLinha, !quebra, `${onde}: faixa e botões na mesma linha`);
        assert.equal(m.botoesAbaixo, quebra, `${onde}: os botões embaixo só onde não cabem`);
        assert.equal(m.faixaNumeros, 'tabular-nums');
        assert.equal(m.altura, quebra ? 18 + 8 + lado + 20 + 1 : lado + 20 + 1, `${onde}: 10px em cima e embaixo, e a linha`);
        const todos = ['Primeira página', 'Página anterior', 'Próxima página', 'Última página'];
        const esperados = movel ? todos.slice(1, 3) : todos;
        assert.deepEqual(m.rotulos, esperados, `${onde}: no celular, sem primeira e última`);
        assert.deepEqual(m.titles, esperados, `${onde}: o title igual ao aria-label`);
        assert.deepEqual(m.tamanhos, esperados.map(() => [lado, lado]), `${onde}: quadrados de ${lado}`);
        assert.deepEqual(m.icones, esperados.map(() => [16, 'true']), `${onde}: o ícone de 16, escondido do leitor`);
        if (tema === 'escuro') {
          assert.equal(m.faixa, '1–25 de 2.847 itens');
          assert.equal(m.faixaVista, movel ? '1–25 de 2.847' : '1–25 de 2.847 itens', `${onde}: no celular, sem "itens" (o esboço da opção B)`);
          assert.equal(m.pagina, movel ? '1 de 114' : 'Página 1 de 114');
          assert.deepEqual(m.desativados, movel ? [true, false] : [true, true, false, false]);
        } else {
          assert.equal(m.faixa, '2.826–2.847 de 2.847 itens');
          assert.equal(m.faixaVista, movel ? '2.826–2.847 de 2.847' : '2.826–2.847 de 2.847 itens');
          assert.equal(m.pagina, movel ? '114 de 114' : 'Página 114 de 114');
          assert.deepEqual(m.desativados, movel ? [false, true] : [false, false, true, true]);
        }
      }

      // Tab: o desativado fica fora; da "Próxima página" do escuro, o Tab
      // anda para a "Última página" (no celular, ela não está na tela).
      const escuro = '.paginacao-ex .controles-moldura[data-theme="escuro"] [data-lista-paginada]';
      await pagina.focus(`${escuro} [data-ir="proxima"]`);
      await pagina.keyboard.press('Shift+Tab');
      const antes = await pagina.evaluate((sel) => document.activeElement.closest(sel) === null, escuro);
      assert.ok(antes, `${largura}: Shift+Tab da próxima sai da lista (primeira e anterior desativadas)`);
      await pagina.focus(`${escuro} [data-ir="proxima"]`);
      await pagina.keyboard.press('Tab');
      const depois = await pagina.evaluate((sel) => ({ dentro: document.activeElement.closest(sel) !== null, rotulo: document.activeElement.getAttribute('aria-label') }), escuro);
      // No celular, a "Última página" não está na tela: o Tab sai da lista.
      assert.deepEqual(depois, movel ? { dentro: false, rotulo: depois.rotulo } : { dentro: true, rotulo: 'Última página' }, `${largura}: Tab da próxima`);

      // Trocar de página: rolar até o topo da lista ficar 100px acima da
      // vista (como numa lista de 25), clicar na próxima; a lista volta ao
      // topo da vista, abaixo da barra, com o foco nela, e o texto muda.
      // Perto do fim da página não há como rolar: o teste põe espaço embaixo.
      await pagina.evaluate((sel) => { document.body.style.paddingBottom = '100vh'; const l = document.querySelector(sel); window.scrollBy(0, l.getBoundingClientRect().top + 100); }, escuro);
      assert.ok(await pagina.evaluate((sel) => document.querySelector(sel).getBoundingClientRect().top < 0, escuro), 'antes, o topo da lista fora da vista');
      await pagina.locator(`${escuro} [data-ir="proxima"]`).click();
      const trocou = await pagina.evaluate((sel) => {
        const lista = document.querySelector(sel);
        return {
          foco: document.activeElement === lista,
          tabindex: lista.getAttribute('tabindex'),
          topo: Math.round(lista.getBoundingClientRect().top),
          faixa: lista.querySelector('.ov-paginacao-faixa').textContent,
          pagina: lista.querySelector('.ov-paginacao-pagina').textContent,
          desativados: [...lista.querySelectorAll('[data-ir]')].map((b) => b.disabled),
          primeiraLinha: lista.querySelector('tbody td.nome').textContent,
        };
      }, escuro);
      assert.ok(trocou.foco, `${largura}: o foco vai à lista`);
      assert.equal(trocou.tabindex, '-1');
      const barra = await pagina.evaluate(() => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ov-barra-superior')));
      assert.equal(trocou.topo, barra + 16, `${largura}: o topo da lista abaixo da barra, com 16 de folga`);
      assert.equal(trocou.faixa, '26–50 de 2.847 itens');
      assert.equal(trocou.pagina, 'Página 2 de 114');
      assert.deepEqual(trocou.desativados, [false, false, false, false]);
      assert.equal(trocou.primeiraLinha, 'REQ 48026');
      await contexto.close();
    }
  } finally {
    await navegador.close();
    servidor.close();
  }
});
