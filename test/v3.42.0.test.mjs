// v3.42.0 (implementacao.md, "[Suíte] A 'Sem conexão' como peça do pacote:
// levantamento respondido, SC1 a SC11", 19/12; plataforma-e-pwa.md, "Conexão
// ruim a bordo"): a página "Sem conexão" dos módulos, pronta, uma por app
// (paginas/sem-conexao/<app>.html), gerada por scripts/gerar-sem-conexao.mjs
// no npm run build. Minor: pasta e arquivos novos, e o export "./paginas/*".
// Nenhum CSS, token, js/ ou ícone muda, então não há fixture: o
// css/tokens.css e os exports de antes são conferidos pelo sha256 da tag
// v3.41.1. Os testes passados que contam os exports tiram o "./paginas/*"
// da conta pelo nome.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';

import { APPS, CORES, escapar, gerar, iconeEmbutido, pagina } from '../scripts/gerar-sem-conexao.mjs';

const url = (p) => new URL(`../${p}`, import.meta.url);
const ler = (p) => readFileSync(url(p), 'utf8');
const sha256 = (texto) => createHash('sha256').update(texto).digest('hex');
const pacote = JSON.parse(ler('package.json'));
const leiame = ler('README.md');
const exemplo = ler('exemplo/index.html');
const TOKENS_CSS = ler('css/tokens.css');
const TOKENS = JSON.parse(ler('tokens/tokens.json'));

const NOMES = { bordo: ['A', 'Bordo'], materiais: ['O', 'Materiais'], estoque: ['O', 'Estoque'] };
const PAGINAS = Object.keys(NOMES).map((app) => ({ app, caminho: `paginas/sem-conexao/${app}.html`, html: ler(`paginas/sem-conexao/${app}.html`) }));

// ---------- o gerador ----------

test('a tabela: bordo, materiais e estoque, com o artigo e o nome, nessa ordem', () => {
  assert.deepEqual(APPS.map((a) => [a.app, a.artigo, a.nome]), [['bordo', 'A', 'Bordo'], ['materiais', 'O', 'Materiais'], ['estoque', 'O', 'Estoque']]);
  assert.deepEqual(readdirSync(url('paginas/sem-conexao')).sort(), ['bordo.html', 'estoque.html', 'materiais.html']);
});

test('determinístico: gerar de novo dá os bytes commitados, e duas vezes os mesmos', () => {
  const uma = gerar();
  const outra = gerar();
  assert.deepEqual(uma, outra);
  assert.deepEqual(Object.keys(uma), PAGINAS.map((p) => p.caminho));
  for (const p of PAGINAS) assert.equal(uma[p.caminho], p.html, p.caminho);
});

test('o build gera as páginas depois dos tokens', () => {
  assert.equal(pacote.scripts.build, 'node scripts/gerar-tokens.mjs && node scripts/gerar-sem-conexao.mjs');
});

test('escape: o que vem da tabela não abre tag nem atributo', () => {
  assert.equal(escapar(`<a href="x">'&'</a>`), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;');
  const html = pagina({ artigo: 'O', nome: '<b>"Teste" & cia</b>' }, TOKENS, ler('icons/bordo/icone.svg'));
  assert.ok(html.includes('<title>Sem conexão · &lt;b&gt;&quot;Teste&quot; &amp; cia&lt;/b&gt;</title>'));
  assert.ok(html.includes('<p>O &lt;b&gt;&quot;Teste&quot; &amp; cia&lt;/b&gt; precisa de internet para abrir e salvar.</p>'));
  assert.doesNotMatch(html, /<b>/);
});

// ---------- cada página ----------

for (const { app, caminho, html } of PAGINAS) {
  const [artigo, nome] = NOMES[app];

  test(`${caminho}: cabeça, textos exatos e os dois controles`, () => {
    assert.ok(html.startsWith('<!doctype html>\n'));
    assert.match(html, /<html lang="pt-BR">/);
    assert.match(html, /<meta charset="utf-8">/);
    assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">/);
    assert.match(html, /<meta name="robots" content="noindex">/);
    assert.match(html, /<meta name="theme-color" content="#040a12">/);
    assert.equal(html.match(/<title>[^<]*<\/title>/g).join(), `<title>Sem conexão · ${nome}</title>`);
    assert.equal(html.match(/<h1[\s>][\s\S]*?<\/h1>/g).join(), '<h1>Sem conexão</h1>', 'um h1, sem ponto');
    assert.equal(html.match(/<p>[\s\S]*?<\/p>/g).join(), `<p>${artigo} ${nome} precisa de internet para abrir e salvar.</p>`);
    assert.equal(html.match(/<button[\s\S]*?<\/button>/g).join(), '<button type="button" class="botao primario" id="tentar" autofocus>Tentar novamente</button>');
    assert.equal(html.match(/<a\s[\s\S]*?<\/a>/g).join(), '<a class="botao secundario" href="/">Abrir OneVessel</a>');
    assert.match(html, /tentar\.addEventListener\("click", function \(\) \{ location\.reload\(\); \}\);\ntentar\.focus\(\);/);
  });

  test(`${caminho}: autossuficiente — o único href é o "/", nenhum src=, url(, @import, link, script externo ou fetch`, () => {
    assert.deepEqual(html.match(/\bhref=/g), ['href=']);
    assert.match(html, /href="\/"/);
    assert.doesNotMatch(html, /\bsrc=|url\(|@import|<link\b|<script\s+[^>]*src|fetch\(|https?:\/\/(?!www\.w3\.org\/2000\/svg")/i);
    assert.doesNotMatch(html, /bp-tema/);
    assert.doesNotMatch(html, /outline:\s*(none|0)\b/);
    assert.doesNotMatch(html, /@[a-z0-9-]+\.[a-z]{2,}/i, 'nenhum e-mail');
  });

  test(`${caminho}: o icons/${app}/icone.svg embutido, com aria-hidden`, () => {
    const svg = ler(`icons/${app}/icone.svg`).trim();
    assert.ok(html.includes(iconeEmbutido(svg)));
    assert.ok(html.includes(`<svg class="icone" aria-hidden="true" focusable="false" ${svg.slice('<svg '.length)}`));
    assert.equal(html.match(/<svg\b/g).length, 1);
  });

  test(`${caminho}: centrada, até 380 px, área segura nos quatro lados e 100dvh`, () => {
    const body = html.match(/\nbody\{([^}]*)\}/)[1];
    assert.match(body, /display:grid;place-items:center/);
    assert.match(body, /min-height:100vh;min-height:100dvh/);
    for (const lado of ['top', 'right', 'bottom', 'left']) assert.match(body, new RegExp(`env\\(safe-area-inset-${lado}, 0px\\)`), lado);
    assert.match(body, new RegExp(`font-family:${TOKENS.type.families.sans.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
    assert.match(html, /\nmain\{width:100%;max-width:380px;text-align:center\}/);
  });

  test(`${caminho}: o botão com o visual do .ov-btn e 48 px sempre`, () => {
    const regra = (seletor) => html.match(new RegExp(`\\n${seletor.replace(/[.:]/g, '\\$&')}\\{([^}]*)\\}`))[1];
    const botao = regra('.botao');
    for (const d of ['height:48px', 'padding:0 14px', 'border:1px solid transparent', 'border-radius:8px', 'font-size:14px', 'line-height:20px', 'font-weight:500', 'text-decoration:none'])
      assert.ok(botao.includes(d), d);
    assert.doesNotMatch(html, /@media \(pointer: coarse\)/, 'a mesma altura no computador e no toque');
    assert.equal(regra('.primario'), 'background:var(--ov-acao);color:var(--ov-sobre-acao)');
    assert.equal(regra('.primario:hover'), 'background:var(--ov-acao-hover);color:var(--ov-fundo)');
    assert.equal(regra('.secundario'), 'background:var(--ov-superficie-elevada);border-color:var(--ov-borda-controle);color:var(--ov-texto)');
    assert.equal(regra('.secundario:hover'), 'background:var(--ov-linha-hover)');
    assert.equal(regra('.botao:focus-visible'), 'outline:2px solid var(--ov-foco);outline-offset:2px');
    // Os mesmos valores do .ov-btn do pacote.
    const controles = ler('css/controles.css');
    assert.match(controles, /\.ov-btn \{[^}]*padding: 0 14px; border-radius: var\(--ov-raio-md\); border: 1px solid transparent; font: 500 14px\/20px var\(--font-sans\)/);
    assert.match(controles, /\.ov-btn-secundario \{ background: var\(--ov-superficie-elevada\); border-color: var\(--ov-borda-controle\); color: var\(--ov-texto\); \}/);
    assert.match(controles, /\.ov-btn-secundario:hover:not\(:disabled\) \{ background: var\(--ov-linha-hover\); \}/);
    assert.match(TOKENS_CSS, /--ov-altura-toque: 48px;/);
    assert.match(TOKENS_CSS, /--ov-raio-md: 8px;/);
  });
}

// ---------- cores e tema ----------

/** Os --ov-* de um bloco do CSS, pelo seletor exato. */
function variaveis(css, seletor) {
  const i = css.indexOf(`${seletor}{`) >= 0 ? css.indexOf(`${seletor}{`) : css.indexOf(`${seletor} {`);
  assert.ok(i >= 0, seletor);
  const corpo = css.slice(css.indexOf('{', i) + 1, css.indexOf('}', i));
  const saida = {};
  for (const decl of corpo.split(';')) {
    const k = decl.indexOf(':');
    if (k > 0 && decl.trim().startsWith('--')) saida[decl.slice(0, k).trim()] = decl.slice(k + 1).trim();
  }
  return saida;
}
const DO_PACOTE = {
  escuro: variaveis(TOKENS_CSS, ':root,\n[data-theme="escuro"]'),
  claro: variaveis(TOKENS_CSS, '[data-theme="claro"]'),
};

for (const { caminho, html } of PAGINAS) {
  const estilo = html.match(/<style>([\s\S]*?)<\/style>/)[1];

  test(`${caminho}: cada --ov-* igual à do css/tokens.css, nos dois temas; o claro também sem script`, () => {
    const escuro = variaveis(estilo, ':root');
    const claroMidia = variaveis(estilo, ':root:not([data-theme="escuro"])');
    const claro = variaveis(estilo, ':root[data-theme="claro"]');
    assert.deepEqual(Object.keys(escuro), CORES.map((n) => `--${n}`));
    assert.deepEqual(claroMidia, claro);
    for (const nome of Object.keys(escuro)) {
      assert.equal(escuro[nome], DO_PACOTE.escuro[nome], `${nome} (escuro)`);
      assert.equal(claro[nome], DO_PACOTE.claro[nome], `${nome} (claro)`);
    }
    assert.match(estilo, /\n@media \(prefers-color-scheme: light\)\{:root:not\(\[data-theme="escuro"\]\)\{color-scheme:light;/);
    assert.match(estilo, /^\n:root\{color-scheme:dark;/);
    assert.match(estilo, /\n:root\[data-theme="claro"\]\{color-scheme:light;/);
    // Fora dos três blocos, nenhuma cor solta; e só variáveis da lista.
    assert.doesNotMatch(estilo.replace(/:root[^{]*\{[^}]*\}/g, ''), /#[0-9a-f]{3,8}\b|rgba?\(/i);
    const usadas = [...estilo.matchAll(/var\((--[\w-]+)\)/g)].map((m) => m[1]);
    assert.deepEqual([...new Set(usadas)].filter((n) => !Object.keys(escuro).includes(n)), []);
  });
}

/** Contraste WCAG; `sobre` compõe uma cor rgba sobre um fundo hex. */
function rgb(cor, sobre) {
  if (cor.startsWith('#')) return [1, 3, 5].map((i) => parseInt(cor.slice(i, i + 2), 16));
  const [r, g, b, a] = cor.match(/rgba\(([^)]*)\)/)[1].split(',').map(Number);
  const f = rgb(sobre);
  return [r, g, b].map((c, i) => c * a + f[i] * (1 - a));
}
function contraste(a, b) {
  const lum = (c) => {
    const [r, g, bb] = c.map((x) => x / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bb;
  };
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

test('contraste AA nos dois temas: texto 4,5:1; borda do secundário e foco 3:1; também no hover', () => {
  for (const tema of ['escuro', 'claro']) {
    const v = (n) => DO_PACOTE[tema][`--${n}`];
    const fundo = rgb(v('ov-fundo'));
    const hover = rgb(v('ov-linha-hover'), v('ov-fundo'));
    const pares = [
      ['h1 ov-texto / ov-fundo', rgb(v('ov-texto')), fundo, 4.5],
      ['frase ov-texto-secundario / ov-fundo', rgb(v('ov-texto-secundario')), fundo, 4.5],
      ['primário ov-sobre-acao / ov-acao', rgb(v('ov-sobre-acao')), rgb(v('ov-acao')), 4.5],
      ['primário hover ov-fundo / ov-acao-hover', fundo, rgb(v('ov-acao-hover')), 4.5],
      ['secundário ov-texto / ov-superficie-elevada', rgb(v('ov-texto')), rgb(v('ov-superficie-elevada')), 4.5],
      ['secundário hover ov-texto / ov-linha-hover sobre ov-fundo', rgb(v('ov-texto')), hover, 4.5],
      ['borda do secundário / ov-fundo', rgb(v('ov-borda-controle')), fundo, 3],
      ['foco / ov-fundo', rgb(v('ov-foco')), fundo, 3],
    ];
    for (const [nome, a, b, minimo] of pares) assert.ok(contraste(a, b) >= minimo, `${tema}: ${nome} ${contraste(a, b).toFixed(2)}:1`);
  }
});

/** Roda o script do tema da página com um localStorage e um sistema dados. */
function rodarTema(html, { guardado, sistema, armazenamentoQuebrado = false }) {
  const script = html.match(/<script>\n(\(function \(\) \{[\s\S]*?\}\)\(\);)\n<\/script>/)[1];
  const atributos = {};
  const meta = { content: '#040a12', setAttribute(k, v) { if (k === 'content') this.content = v; } };
  const documento = {
    documentElement: { setAttribute: (k, v) => { atributos[k] = v; } },
    querySelector: (s) => (s === 'meta[name="theme-color"]' ? meta : null),
  };
  const armazenamento = { getItem: (k) => { if (armazenamentoQuebrado) throw new Error('bloqueado'); return k === 'ov-tema' ? guardado ?? null : 'claro'; } };
  const janela = {
    matchMedia: (q) => ({
      matches: (q === '(prefers-color-scheme: dark)' && sistema === 'escuro') || (q === '(prefers-color-scheme: light)' && sistema === 'claro'),
    }),
  };
  new Function('localStorage', 'window', 'document', script)(armazenamento, janela, documento);
  return { dataTheme: atributos['data-theme'] ?? null, themeColor: meta.content };
}

for (const { caminho, html } of PAGINAS) {
  test(`${caminho}: o script do tema — a escolha, senão o sistema, senão o escuro; data-theme só com escolha`, () => {
    const casos = [
      [{ guardado: null, sistema: 'escuro' }, { dataTheme: null, themeColor: '#040a12' }],
      [{ guardado: null, sistema: 'claro' }, { dataTheme: null, themeColor: '#eef2f6' }],
      [{ guardado: null, sistema: null }, { dataTheme: null, themeColor: '#040a12' }],
      [{ guardado: 'claro', sistema: 'escuro' }, { dataTheme: 'claro', themeColor: '#eef2f6' }],
      [{ guardado: 'escuro', sistema: 'claro' }, { dataTheme: 'escuro', themeColor: '#040a12' }],
      [{ guardado: 'azul', sistema: 'claro' }, { dataTheme: null, themeColor: '#eef2f6' }],
      [{ guardado: 'light', sistema: 'escuro' }, { dataTheme: null, themeColor: '#040a12' }],
      [{ armazenamentoQuebrado: true, sistema: 'claro' }, { dataTheme: null, themeColor: '#eef2f6' }],
    ];
    for (const [entrada, esperado] of casos) assert.deepEqual(rodarTema(html, entrada), esperado, JSON.stringify(entrada));
    assert.match(html, /localStorage\.getItem\("ov-tema"\)/);
  });
}

// ---------- o resto do pacote não muda ----------

test('nada do resto muda: o css/tokens.css é o da v3.41.1, os exports de antes iguais, mais o "./paginas/*"', () => {
  // sha256 de `git show v3.41.1:css/tokens.css`.
  assert.equal(sha256(TOKENS_CSS), 'd681b69026efba6094cbffd70ed2489c368b7d869f4c24d2d03cdfebd5b70729');
  const antes = { ...pacote.exports };
  delete antes['./paginas/*'];
  // Desde a v3.43.0, os exports dos dois js das larguras móveis também saem da conta.
  delete antes['./js/larguras-nucleo.js'];
  delete antes['./js/larguras-divisa.js'];
  // sha256 do JSON.stringify dos exports de `git show v3.41.1:package.json` (35).
  assert.equal(sha256(JSON.stringify(antes)), '5d8678b2896fd1a096c8f7029d76da32f5697a8664baa30ffc63252465643342');
  assert.equal(Object.keys(pacote.exports).filter((k) => !k.startsWith('./js/larguras-')).length, 36);
  assert.equal(Object.keys(pacote.exports).at(-1), './paginas/*');
  assert.equal(pacote.exports['./paginas/*'], './paginas/*');
  assert.deepEqual(pacote.files, ['css', 'fonts', 'icons', 'js', 'manifestos', 'marca', 'paginas', 'tokens', 'tailwind']);
});

// ---------- package.json, README e exemplo ----------

// Desde a v3.43.0, a versão e a tag ficam com o teste da versão mais nova.
test('package.json; README com a pasta e a seção da versão', () => {
  assert.match(leiame, /\| `paginas\/` \| `sem-conexao\/<app>\.html` \(v3\.42\.0\)/);
  const titulo = '### Sem conexão dos módulos (v3.42.0)';
  const anterior = '### Textos sem o nome do navio (v3.41.1)';
  assert.equal(leiame.split(titulo).length, 2);
  assert.ok(leiame.indexOf(titulo) < leiame.indexOf(anterior), 'a seção nova antes da anterior');
  const secao = leiame.slice(leiame.indexOf(titulo), leiame.indexOf(anterior));
  for (const v of ['SC1 a SC11', '`scripts/gerar-sem-conexao.mjs`', '`paginas/sem-conexao/bordo.html`', '"Sem conexão"', '"Tentar novamente"', '"Abrir OneVessel"',
    'precisa de internet para abrir e salvar.', '`bp-tema`', '48 px sempre', '`public/sem-conexao.html` ← `bordo.html`',
    '`public/estoque/sem-conexao.html` ← `estoque.html`', '**não adota** (SC1)', '(SC8)', 'C17']) assert.ok(secao.includes(v), v);
  assert.match(secao, /\*\*Alteradas pelo nome:\*\* nenhuma/);
  assert.match(secao, /\*\*Por que a v3\.42\.0 é minor:\*\* pasta e arquivos novos/);
  assert.match(secao, /\*\*O que muda na tela dos apps:\*\* nada, até a adoção/);
  assert.doesNotMatch(leiame, /@[a-z0-9-]+\.[a-z]{2,}/i, 'nenhum e-mail');
});

test('exemplo: as três páginas nos dois temas, em iframe sem script, com o link de cada uma', () => {
  const secao = exemplo.slice(exemplo.indexOf('<h2 class="ov-titulo-1">Sem conexão (v3.42.0)</h2>'));
  assert.ok(secao.length > 0 && exemplo.includes('<h2 class="ov-titulo-1">Sem conexão (v3.42.0)</h2>'));
  for (const tema of ['escuro', 'claro']) {
    for (const app of Object.keys(NOMES)) {
      assert.match(exemplo, new RegExp(`<iframe src="\\.\\./paginas/sem-conexao/${app}\\.html" data-tema-da-pagina="${tema}" title="[^"]+" loading="lazy" sandbox="allow-same-origin"></iframe>`), `${app} ${tema}`);
    }
  }
  for (const app of Object.keys(NOMES)) assert.equal(exemplo.split(`<a href="../paginas/sem-conexao/${app}.html">`).length, 3, app);
});
