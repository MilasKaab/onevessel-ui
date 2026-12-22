// v3.33.0 (implementacao.md, "[Suíte] Tipografia e ordenação em toda a
// suíte — 07/12"; livro da marca, "Tipografia", 07/12):
// 1. nenhuma monoespaçada: saem --font-mono, --font-rel-mono,
//    --ov-fonte-codigo, a .ov-codigo, o "mono" e o "rel-mono" do tokens.json
//    (e do preset, que lê dele), o grupo "Código" e a IBM Plex Mono
//    (woff2 e @font-face); .ov-pendencia-id (peso 400) e .ov-tecla no rotulo da fonte
//    do sistema com tabular-nums;
// 2. .ov-titulo-secao no rotulo, sem caixa alta e sem letter-spacing;
// 3. a.ov-btn sem sublinhado, no hover e no foco também;
// 4. nenhum tamanho de fonte fora da escala do livro em css/, tokens/,
//    tailwind/ e js/, com as exceções do papel uma a uma.
// Minor pela regra do pacote: as fixtures da v3.32.0 (da tag, fixas) ficam
// iguais regra a regra, fora as alteradas pelo nome.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { extname, join, normalize } from 'node:path';

import { problemasDeBase, regras, semComentario } from '../scripts/css-regras.mjs';

// Desde a v3.37.0, os tokens (e a casca, onde ainda era o arquivo atual)
// são lidos pelas fixtures da v3.36.0: o tom atencao-alta muda os dois.
// Desde a v3.34.0, estes são lidos pelas fixtures da v3.33.0 (os bytes da
// tag, fixos): as correções do celular mudam a casca e as telas.
const FIXTURAS_V3330 = {
  'css/casca.css': 'test/fixtures/casca-v3.33.0.css',
  'css/telas.css': 'test/fixtures/telas-v3.33.0.css',
  'css/tokens.css': 'test/fixtures/tokens-v3.36.0.css',
  'tokens/tokens.json': 'test/fixtures/tokens-v3.36.0.json',
  // Desde a v3.43.0 (larguras móveis), o janelas.css é lido pela fixture
  // da v3.42.0 (os bytes da tag, fixos).
  'css/janelas.css': 'test/fixtures/janelas-v3.42.0.css',
};
const url = (p) => new URL(`../${FIXTURAS_V3330[p] ?? p}`, import.meta.url);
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

// ---------- Os CSS que mudam: regra a regra contra a tag v3.32.0 ----------

const MUDAM = {
  'css/onevessel.css': { alteradas: [], sumiram: ['|.ov-codigo'], nascem: [] },
  'css/casca.css': { alteradas: ['|.ov-tecla'], sumiram: [], nascem: [] },
  'css/janelas.css': { alteradas: ['|.ov-titulo-secao'], sumiram: [], nascem: [] },
  'css/telas.css': { alteradas: ['|.ov-pendencia-id'], sumiram: [], nascem: [] },
  'css/controles.css': { alteradas: [], sumiram: [], nascem: ['|a.ov-btn', '|a.ov-btn:hover', '|a.ov-btn:focus-visible'] },
};
const fixtura = (arquivo) => `test/fixtures/${arquivo.slice(4, -4)}-v3.32.0.css`;

for (const [arquivo, { alteradas, sumiram, nascem }] of Object.entries(MUDAM)) {
  test(`${arquivo}: toda regra da v3.32.0 igual, fora as alteradas pelo nome; some e nasce exatamente a lista; as velhas na mesma ordem`, () => {
    const ATUAL = ler(arquivo);
    const ANTES = ler(fixtura(arquivo));
    for (const r of regras(ANTES)) {
      for (const s of r.seletores) {
        const chave = `${r.media}|${s}`;
        if (alteradas.includes(chave) || sumiram.includes(chave)) continue;
        assert.deepEqual(declaracoesEm(ATUAL, r.media, s), declaracoesEm(ANTES, r.media, s), chave);
      }
    }
    for (const chave of alteradas) {
      const [media, s] = chave.split('|');
      assert.notDeepEqual(declaracoesEm(ATUAL, media, s), declaracoesEm(ANTES, media, s), `alterada de verdade: ${chave}`);
    }
    const velhas = chaves(ANTES);
    const agora = chaves(ATUAL);
    assert.deepEqual(velhas.filter((c) => !agora.includes(c)), sumiram, 'o que some');
    assert.deepEqual(agora.filter((c) => !velhas.includes(c)), nascem, 'o que nasce');
    assert.deepEqual(agora.filter((c) => velhas.includes(c)), velhas.filter((c) => !sumiram.includes(c)), 'a ordem das velhas');
  });
}

test('as declarações das alteradas e das novas', () => {
  assert.deepEqual(declaracoesEm(ler('css/telas.css'), '', '.ov-pendencia-id'), [
    'margin-right: 8px',
    'font: var(--ov-fonte-rotulo)',
    'font-weight: 400',
    'font-variant-numeric: tabular-nums',
    'color: var(--ov-texto-terciario)',
  ], 'margem, cor e peso 400 de antes (metadado); rotulo da fonte do sistema, tabular');
  const tecla = declaracoesEm(ler('css/casca.css'), '', '.ov-tecla');
  const teclaAntes = declaracoesEm(ler('test/fixtures/casca-v3.32.0.css'), '', '.ov-tecla');
  assert.deepEqual(tecla.filter((d) => !d.startsWith('font')), teclaAntes.filter((d) => !d.startsWith('font')), 'a caixa da tecla não muda');
  assert.deepEqual(tecla.filter((d) => d.startsWith('font')), ['font: var(--ov-fonte-rotulo)', 'font-variant-numeric: tabular-nums']);
  assert.deepEqual(declaracoesEm(ler('css/janelas.css'), '', '.ov-titulo-secao'), [
    'margin: 0 0 var(--ov-esp-2)',
    'font: var(--ov-fonte-rotulo)',
    'color: var(--ov-texto-secundario)',
  ], 'sem caixa alta, sem letter-spacing, a cor de antes');
  const controles = ler('css/controles.css');
  for (const s of ['a.ov-btn', 'a.ov-btn:hover', 'a.ov-btn:focus-visible']) assert.deepEqual(declaracoesEm(controles, '', s), ['text-decoration: none'], s);
  const ordem = chaves(controles);
  assert.equal(ordem[ordem.indexOf('|a.ov-btn') - 1], '|.ov-btn', 'logo depois do .ov-btn');
});

test('os CSS que mudam continuam importáveis sozinhos, sem outline: none nem !important novo; os seletores novos em nenhum outro CSS', () => {
  const importantes = (t) => (semComentario(t).match(/!important/g) ?? []).length;
  for (const arquivo of ['css/casca.css', 'css/janelas.css', 'css/telas.css', 'css/controles.css']) {
    const atual = ler(arquivo);
    assert.deepEqual(problemasDeBase(arquivo.slice(4), atual), [], arquivo);
    assert.doesNotMatch(atual, /outline:\s*(none|0)\b/, arquivo);
    assert.equal(importantes(atual), importantes(ler(fixtura(arquivo))), arquivo);
  }
  for (const nome of ['casca', 'janelas', 'telas', 'onevessel', 'relatorio', 'previa', 'impressao']) {
    assert.doesNotMatch(semComentario(ler(`css/${nome}.css`)), /a\.ov-btn/, nome);
  }
});

// ---------- Tokens, preset e fontes ----------

test('tokens.css: igual ao da v3.32.0 sem as três variáveis da mono, nessa ordem', () => {
  const linhas = (t) => t.split('\n');
  const SAEM = ['--font-mono:', '--font-rel-mono:', '--ov-fonte-codigo:'];
  const antes = linhas(ler('test/fixtures/tokens-v3.32.0.css'));
  const tiradas = antes.filter((l) => SAEM.some((v) => l.trim().startsWith(v)));
  assert.equal(tiradas.length, 3);
  assert.deepEqual(linhas(ler('css/tokens.css')), antes.filter((l) => !tiradas.includes(l)));
});

test('tokens.json: igual ao da v3.32.0 sem "mono", "rel-mono" e o grupo "Código"', () => {
  const antes = JSON.parse(ler('test/fixtures/tokens-v3.32.0.json'));
  delete antes.type.families.mono;
  delete antes.type.families['rel-mono'];
  antes.type.groups = antes.type.groups.filter((g) => g.name !== 'Código');
  assert.deepEqual(JSON.parse(ler('tokens/tokens.json')), antes);
  assert.deepEqual(Object.keys(antes.type.families), ['sans', 'rel-sans']);
});

test('preset do Tailwind: só sans e rel-sans; nenhum tamanho além dos nove da escala; o código igual ao da v3.32.0 fora o comentário', () => {
  const exigir = createRequire(import.meta.url);
  const preset = exigir('../tailwind/preset.js');
  assert.deepEqual(Object.keys(preset.theme.extend.fontFamily), ['sans', 'rel-sans']);
  assert.deepEqual(Object.keys(preset.theme.extend.fontSize), ['numero-grande', 'titulo-1', 'titulo-2', 'titulo-3', 'corpo', 'corpo-forte', 'corpo-grande', 'legenda', 'rotulo']);
  const codigo = (t) => t.split('\n').filter((l) => !l.trim().startsWith('//')).join('\n');
  assert.equal(codigo(ler('tailwind/preset.js')), codigo(ler('test/fixtures/preset-v3.32.0.js')));
});

test('fontes.css: as três @font-face da Sans com os bytes de antes, nenhuma da Mono; fonts/ só com a Sans e a licença', () => {
  const faces = (t) => semComentario(t).match(/@font-face\s*\{[^}]*\}/g) ?? [];
  const antes = faces(ler('test/fixtures/fontes-v3.32.0.css'));
  assert.deepEqual(faces(ler('css/fontes.css')), antes.filter((f) => !/IBM Plex Mono/.test(f)));
  assert.equal(faces(ler('css/fontes.css')).length, 3);
  assert.deepEqual(readdirSync(url('fonts')).sort(), [
    'LICENCA-IBM-Plex.txt',
    'ibm-plex-sans-latin-400-normal.woff2',
    'ibm-plex-sans-latin-500-normal.woff2',
    'ibm-plex-sans-latin-600-normal.woff2',
  ]);
});

// ---------- O teste da tipografia: escala e nenhuma mono ----------

const ESCALA_PX = [12, 13, 14, 16, 20, 24, 32];
// Exceções, uma a uma, com motivo. Todas do papel: os relatórios seguem a
// régua do relatorios-e-logos.md (A4, mínimo de 8,5pt, rodapé 8pt), não a
// escala da tela. Se o papel passar à escala da tela, saem daqui num PR
// próprio. `vezes` é quantas vezes a declaração aparece no arquivo.
const PAPEL = 'papel: régua do relatorios-e-logos.md (mín. 8,5pt; rodapé 8pt), não a escala da tela';
const EXCECOES = [
  { arquivo: 'css/relatorio.css', tamanho: '13.3px', vezes: 1, motivo: `${PAPEL}; corpo da .rel-pagina (10pt)` },
  { arquivo: 'css/relatorio.css', tamanho: '26px', vezes: 1, motivo: `${PAPEL}; número do .rel-resumo` },
  { arquivo: 'css/relatorio.css', tamanho: '15px', vezes: 1, motivo: `${PAPEL}; título de seção da folha (.rel-secao)` },
  { arquivo: 'css/relatorio.css', tamanho: '8.5pt', vezes: 1, motivo: `${PAPEL}; .rel-tabela th, o mínimo do papel` },
  { arquivo: 'css/relatorio.css', tamanho: '11px', vezes: 1, motivo: `${PAPEL}; .rel-rodape na tela (≈ 8,25pt)` },
  { arquivo: 'css/impressao.css', tamanho: '8pt', vezes: 4, motivo: `${PAPEL}; as caixas de margem do @page` },
];

const arquivosDe = (pasta, extensoes) => {
  const saida = [];
  const andar = (rel) => {
    for (const nome of readdirSync(url(rel))) {
      const caminho = `${rel}/${nome}`;
      if (statSync(url(caminho)).isDirectory()) andar(caminho);
      else if (extensoes.includes(extname(nome))) saida.push(caminho);
    }
  };
  andar(pasta);
  return saida.sort();
};
const ALVOS = [...arquivosDe('css', ['.css']), ...arquivosDe('tokens', ['.json']), ...arquivosDe('tailwind', ['.js']), ...arquivosDe('js', ['.js', '.ts'])];

// Todo tamanho de fonte declarado: font-size, o shorthand font e o
// "fontSize" do tokens.json. var(), inherit e afins não são tamanho solto.
const tamanhos = (arquivo) => {
  const texto = arquivo.endsWith('.css') ? semComentario(ler(arquivo)) : ler(arquivo);
  const achados = [];
  for (const m of texto.matchAll(/font-size\s*:\s*([^;}]+)/g)) achados.push(m[1].trim());
  for (const m of texto.matchAll(/(?<![-\w])font\s*:\s*([^;}]+)/g)) {
    const t = m[1].match(/(?:^|\s)(\d*\.?\d+(?:px|pt|rem|em|%))(?=\/|\s|$)/);
    if (t) achados.push(t[1]);
  }
  for (const m of texto.matchAll(/"fontSize"\s*:\s*"([^"]+)"/g)) achados.push(m[1]);
  for (const m of texto.matchAll(/fontSize\s*:\s*['"](\d[^'"]*)['"]/g)) achados.push(m[1]);
  return achados;
};

test('escala: nenhum tamanho de fonte fora de 12, 13, 14, 16, 20, 24 e 32px em css/, tokens/, tailwind/ e js/; as exceções do papel, uma a uma', () => {
  assert.ok(ALVOS.includes('css/tokens.css') && ALVOS.includes('tokens/tokens.json') && ALVOS.includes('tailwind/preset.js'));
  const fora = [];
  for (const arquivo of ALVOS) {
    for (const t of tamanhos(arquivo)) {
      const px = t.match(/^(\d*\.?\d+)px$/);
      if (px && ESCALA_PX.includes(Number(px[1]))) continue;
      if (!/^\d/.test(t)) continue; // var(), inherit, calc() com token: não é tamanho solto
      fora.push(`${arquivo}|${t}`);
    }
  }
  const esperado = EXCECOES.flatMap((e) => Array(e.vezes).fill(`${e.arquivo}|${e.tamanho}`));
  assert.deepEqual(fora.sort(), esperado.sort(), 'fora da escala, só as exceções listadas');
  for (const e of EXCECOES) assert.match(e.arquivo, /^css\/(relatorio|impressao)\.css$/, `exceção só no papel: ${e.tamanho}`);
  for (const e of EXCECOES) assert.ok(e.motivo.length > 20, 'toda exceção com motivo');
});

test('nada abaixo de 12px na tela: o que fica abaixo é só o papel', () => {
  const emPx = (t) => (t.endsWith('pt') ? parseFloat(t) * (4 / 3) : parseFloat(t));
  for (const arquivo of ALVOS) {
    for (const t of tamanhos(arquivo)) {
      if (!/^\d.*(px|pt)$/.test(t) || emPx(t) >= 12) continue;
      assert.ok(EXCECOES.some((e) => e.arquivo === arquivo && e.tamanho === t), `${arquivo}: ${t} abaixo de 12px`);
    }
  }
});

const MONO = /monospace|ui-monospace|SFMono|Menlo|Consolas|--font-mono|--font-rel-mono|IBM Plex Mono|ibm-plex-mono|--ov-fonte-codigo|\.ov-codigo\b|"mono"|'mono'|\bcodigo\b/i;

test('nenhuma monoespaçada em css/, tokens/, tailwind/ e js/ (o código, sem os comentários)', () => {
  for (const arquivo of ALVOS) {
    const texto = arquivo.endsWith('.json') ? ler(arquivo) : semComentario(ler(arquivo)).replace(/^\s*\/\/.*$/gm, '');
    assert.doesNotMatch(texto, MONO, arquivo);
  }
});

test('o exemplo sem a .ov-codigo e sem mono; o code no texto herda a fonte, com tabular-nums', () => {
  assert.doesNotMatch(exemplo, /ov-codigo|font-mono|monospace|fonte-codigo/);
  assert.match(exemplo, /code \{ font: inherit; font-variant-numeric: tabular-nums; \}/);
  assert.doesNotMatch(exemplo, /<(pre|samp|tt|kbd)>/, 'sem elemento que o navegador põe em mono sem classe');
});

// ---------- Os outros arquivos, com os bytes da v3.32.0 ----------

const DA_V3320 = {
  'css/impressao.css': 'caa847f2a4f114828ac12e95ddbc68e47b89ec6b616bf5014121d0f28c52deaf',
  'css/previa.css': '381b9e557fb598785fbe0caed5e322dec6912afe4ec63a8391c159110259554e',
  'css/relatorio.css': '4e541be44ca429a6f113b4fe29478477f9c914af709fddcd2f4556cf22ac50b1',
};
const FIXTURAS = {
  'test/fixtures/onevessel-v3.32.0.css': 'onevessel',
  'test/fixtures/casca-v3.32.0.css': 'casca',
  'test/fixtures/janelas-v3.32.0.css': 'janelas',
  'test/fixtures/telas-v3.32.0.css': 'telas',
  'test/fixtures/controles-v3.32.0.css': 'controles',
  'test/fixtures/tokens-v3.32.0.css': 'tokens',
  'test/fixtures/fontes-v3.32.0.css': 'fontes',
};
test('relatorio, impressao e previa com os bytes da v3.32.0; nenhum CSS nem js nasce ou some; as fixtures são as da tag', () => {
  for (const [arquivo, sha] of Object.entries(DA_V3320)) assert.equal(sha256(arquivo), sha, arquivo);
  const css = readdirSync(url('css')).filter((n) => n.endsWith('.css')).sort();
  assert.deepEqual(css, ['casca.css', 'controles.css', 'fontes.css', 'impressao.css', 'janelas.css', 'onevessel.css', 'previa.css', 'relatorio.css', 'telas.css', 'tokens.css']);
  // Desde a v3.35.0, o paginacao-nucleo fica fora da conta: nasce na v3.35.0;
  // desde a v3.39.0, o painel-filtros-nucleo também: nasce na v3.39.0.
  assert.equal(readdirSync(url('js')).filter((n) => /\.(js|d\.ts)$/.test(n) && !n.startsWith('paginacao-nucleo.') && !n.startsWith('painel-filtros-nucleo.') && !n.startsWith('larguras-')).length, 36, 'nenhum js nasce nem some');
  // As fixtures guardam a tag v3.32.0: o tokens.css dela tinha as três da mono.
  assert.match(ler('test/fixtures/tokens-v3.32.0.css'), /--font-mono: ui-monospace/);
  assert.match(ler('test/fixtures/onevessel-v3.32.0.css'), /\.ov-codigo \{ font: 400 13px\/20px var\(--font-mono\); \}/);
  assert.match(ler('test/fixtures/janelas-v3.32.0.css'), /font: 700 11px\/16px var\(--font-sans\); letter-spacing: \.12em; text-transform: uppercase;/);
  for (const f of Object.keys(FIXTURAS)) assert.ok(existsSync(url(f)), f);
});

// ---------- package.json, README e exemplo ----------

// Desde a v3.34.0, a versão e a tag ficam com o teste da versão mais nova.
test('package.json com os mesmos exports; README com a seção, o que sai e o que usar, as exceções e a adoção', () => {
  assert.equal(Object.keys(pacote.exports).filter((k) => !['./js/paginacao-nucleo.js', './js/painel-filtros-nucleo.js', './js/larguras-nucleo.js', './js/larguras-divisa.js'].includes(k)).length, 33, 'nenhum export muda');
  assert.match(leiame, /### Tipografia sem monoespaçada \(v3\.33\.0\)/);
  assert.match(leiame, /\*\*Alteradas pelo nome:\*\*/);
  assert.match(leiame, /\*\*Por que a v3\.33\.0 é minor:\*\*/);
  for (const sai of ['`--font-mono`', '`--font-rel-mono`', '`--ov-fonte-codigo`', '`.ov-codigo`', '`fonts/ibm-plex-mono-latin-400-normal.woff2`', '`text-codigo`']) assert.ok(leiame.includes(sai), sai);
  for (const app of ['**Paradas:**', '**Bordo:**', '**Plataforma:**', '**Materiais:**', '**Certificados:**']) assert.ok(leiame.includes(app), app);
  assert.doesNotMatch(leiame.slice(leiame.indexOf('### App com Tailwind 4 (Bordo)')), /--font-mono/, 'o @theme da Bordo sem a mono');
  assert.doesNotMatch(leiame, /@[a-z0-9-]+\.[a-z]{2,}/i, 'nenhum e-mail');
  assert.equal((exemplo.match(/<section class="tipografia-ex">/g) ?? []).length, 1);
  const secao = exemplo.slice(exemplo.indexOf('<section class="tipografia-ex">'), exemplo.indexOf('</section>', exemplo.indexOf('<section class="tipografia-ex">')));
  assert.match(secao, /data-theme="escuro"/);
  assert.match(secao, /data-theme="claro"/);
  assert.equal((secao.match(/<a class="ov-btn /g) ?? []).length, 6, 'três links com .ov-btn em cada tema');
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

test('medido no exemplo: nenhuma fonte mono nem tamanho fora da escala em texto visível; tecla de 20px; identificador e título no rotulo; a.ov-btn sem sublinhado no hover e no foco', { skip: chromium ? false : motivo }, async () => {
  const servidor = await servir();
  const navegador = await chromium.launch();
  try {
    const pagina = await (await navegador.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })).newPage();
    await pagina.goto(`http://127.0.0.1:${servidor.address().port}/exemplo/index.html`, { waitUntil: 'networkidle' });
    const r = await pagina.evaluate(() => {
      const ehMono = (f) => /mono|Menlo|Consolas|SFMono|Courier/i.test(f);
      const monos = [];
      const tamanhos = new Set();
      for (const el of document.querySelectorAll('body *')) {
        if (el.closest('.rel-pagina, svg, script, style')) continue;
        const temTexto = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
        if (!temTexto) continue;
        const cs = getComputedStyle(el);
        if (ehMono(cs.fontFamily)) monos.push(`${el.tagName}.${el.className}`);
        tamanhos.add(cs.fontSize);
      }
      const medir = (sel) => [...document.querySelectorAll(sel)].map((e) => {
        const cs = getComputedStyle(e);
        return { fonte: [cs.fontSize, cs.lineHeight, cs.fontWeight, cs.letterSpacing, cs.textTransform, cs.fontVariantNumeric], familia: cs.fontFamily, altura: e.getBoundingClientRect().height };
      });
      return { monos, tamanhos: [...tamanhos].sort(), tecla: medir('.ov-tecla'), id: medir('.ov-pendencia-id'), titulo: medir('.ov-titulo-secao') };
    });
    assert.deepEqual(r.monos, [], 'nenhum texto em fonte mono');
    for (const t of r.tamanhos) assert.ok(['12px', '13px', '14px', '16px', '20px', '24px', '32px'].includes(t), `tamanho fora da escala na tela: ${t}`);
    assert.equal(r.tecla.length, 3, "Ctrl K, ⌘K e o atalho da paleta");
    for (const m of r.tecla) {
      assert.deepEqual(m.fonte, ['12px', '16px', '500', 'normal', 'none', 'tabular-nums']);
      assert.equal(m.altura, 20, 'a caixa da tecla continua com 20px');
    }
    assert.ok(r.id.length >= 2);
    for (const m of r.id) assert.deepEqual(m.fonte, ['12px', '16px', '400', 'normal', 'none', 'tabular-nums'], 'peso 400: metadado');
    assert.equal(r.titulo.length, 4);
    for (const m of r.titulo) assert.deepEqual(m.fonte, ['12px', '16px', '500', 'normal', 'none', 'normal']);
    for (const m of [...r.tecla, ...r.id, ...r.titulo]) assert.match(m.familia, /^ui-sans-serif/);

    const links = pagina.locator('.tipografia-ex a.ov-btn');
    assert.equal(await links.count(), 6);
    const sublinhado = (l) => l.evaluate((e) => getComputedStyle(e).textDecorationLine);
    for (let i = 0; i < 6; i++) assert.equal(await sublinhado(links.nth(i)), 'none', `link ${i} em repouso`);
    await links.nth(1).hover();
    assert.equal(await sublinhado(links.nth(1)), 'none', 'no hover');
    await links.nth(4).focus();
    await pagina.keyboard.press('Shift+Tab');
    await pagina.keyboard.press('Tab');
    assert.equal(await links.nth(4).evaluate((e) => e.matches(':focus-visible')), true);
    assert.equal(await sublinhado(links.nth(4)), 'none', 'no foco');
    const texto = pagina.locator('.tipografia-ex .app-sublinha a:not(.ov-btn)').first();
    assert.equal(await sublinhado(texto), 'underline', 'a base do app ainda sublinha o link de texto');
  } finally {
    await navegador.close();
    servidor.close();
  }
});
