// v3.34.0 (implementacao.md, "[Suíte] v3.33.0 adotada no Paradas, na Bordo e
// na plataforma — 07/12" e "[Materiais F5] F5-4" e "F5-6", 07 a 09/12): as
// quatro correções do celular, vistas nos apps.
// 1. .ov-pendencia abaixo de 768px: o título quebra em até duas linhas, sem
//    reticências na primeira; o estado vira só o ponto, e a palavra fica no
//    HTML para o leitor de tela (variante A, escolhida pelo Salim em 09/12,
//    exceção registrada a "estado nunca só por cor", só nesta caixa no celular);
// 2. .ov-pendencias-cab abaixo de 768px: o título e o "Ver tudo" na
//    primeira linha, as tags na segunda (antes, o título quebrava em três);
// 3. lista do celular da .ov-tabela: o "·" preso ao fim da célula anterior
//    (::after), nunca no começo da linha (era o ::before da seguinte);
// 4. .ov-pular: a sombra só quando ele aparece (escondido, ela descia ~24px
//    sobre o topo da tela, por cima da Gaveta). Não era foco.
// Minor pela regra do pacote (regras novas): as fixtures da v3.33.0 (da tag,
// fixas) ficam iguais regra a regra, fora as alteradas pelo nome. A partir
// de 768px nada muda.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { extname, join, normalize } from 'node:path';

import { problemasDeBase, regras, semComentario } from '../scripts/css-regras.mjs';

// Desde a v3.37.0, os tokens (e a casca, onde ainda era o arquivo atual)
// são lidos pelas fixtures da v3.36.0: o tom atencao-alta muda os dois.
// Desde a v3.35.0, o telas.css é lido pela fixture da v3.34.0 (os bytes da
// tag, fixos): a paginação muda as telas.
const FIXTURAS_V3340 = {
  'css/telas.css': 'test/fixtures/telas-v3.34.0.css',
  'css/casca.css': 'test/fixtures/casca-v3.36.0.css',
  'css/tokens.css': 'test/fixtures/tokens-v3.36.0.css',
  'tokens/tokens.json': 'test/fixtures/tokens-v3.36.0.json',
  // Desde a v3.43.0 (larguras móveis), o janelas.css é lido pela fixture
  // da v3.42.0 (os bytes da tag, fixos).
  'css/janelas.css': 'test/fixtures/janelas-v3.42.0.css',
};
const url = (p) => new URL(`../${FIXTURAS_V3340[p] ?? p}`, import.meta.url);
const ler = (p) => readFileSync(url(p), 'utf8');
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

const CEL = '@media (max-width: 767px)';
const SEP_ANTES = `${CEL}|.ov-tabela:has(td.nome) td:not(.nome, :empty, :has(.ov-check)) ~ td:not(.nome, :empty, :has(.ov-check))::before`;
const SEP = '.ov-tabela:has(td.nome) td:not(.nome, :empty, :has(.ov-check)):has(~ td:not(.nome, :empty, .ov-fora-do-celular))::after';
const CAB = [
  '.ov-pendencias-cab',
  '.ov-pendencias-cab > :first-child',
  '.ov-pendencia-estado',
  '.ov-pendencia-titulo',
  '.ov-pendencias-cab > .ov-pendencias-ver-tudo',
  '.ov-pendencias-cab:has(> :nth-child(2):not(.ov-pendencias-ver-tudo))::after',
];

// ---------- Os CSS que mudam: regra a regra contra a tag v3.33.0 ----------

const MUDAM = {
  'css/casca.css': { alteradas: ['|.ov-pular', '|.ov-pular:focus-visible'], sumiram: [], nascem: [] },
  'css/telas.css': { alteradas: [], sumiram: [SEP_ANTES], nascem: [...CAB.map((s) => `${CEL}|${s}`), `${CEL}|${SEP}`] },
};
const fixtura = (arquivo) => `test/fixtures/${arquivo.slice(4, -4)}-v3.33.0.css`;

for (const [arquivo, { alteradas, sumiram, nascem }] of Object.entries(MUDAM)) {
  test(`${arquivo}: toda regra da v3.33.0 igual, fora as alteradas pelo nome; some e nasce exatamente a lista; as velhas na mesma ordem`, () => {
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

test('4. .ov-pular: a sombra passa do escondido para o visível; o resto da caixa não muda', () => {
  const agora = declaracoesEm(ler('css/casca.css'), '', '.ov-pular');
  const antes = declaracoesEm(ler(fixtura('css/casca.css')), '', '.ov-pular');
  assert.deepEqual(agora, antes.filter((d) => d !== 'box-shadow: var(--ov-sombra-1)'), 'só sai a sombra');
  assert.deepEqual(declaracoesEm(ler('css/casca.css'), '', '.ov-pular:focus-visible'), [
    'transform: none',
    'box-shadow: var(--ov-sombra-1)',
    'outline: 2px solid var(--ov-foco)',
    'outline-offset: 2px',
  ]);
});

test('1, 2 e 3. as declarações das regras novas do celular', () => {
  const telas = ler('css/telas.css');
  assert.deepEqual(declaracoesEm(telas, CEL, '.ov-pendencias-cab'), ['flex-wrap: wrap', 'row-gap: 8px']);
  assert.deepEqual(declaracoesEm(telas, CEL, '.ov-pendencias-cab > :first-child'), ['order: -2', 'flex: 1 1 auto', 'min-width: 0']);
  assert.deepEqual(declaracoesEm(telas, CEL, '.ov-pendencias-cab > .ov-pendencias-ver-tudo'), ['order: -1']);
  assert.deepEqual(declaracoesEm(telas, CEL, CAB[5]), ['content: ""', 'order: -1', 'flex: 0 0 100%']);
  assert.deepEqual(declaracoesEm(telas, CEL, '.ov-pendencia-estado'), ['flex: 0 0 8px', 'gap: 0', 'overflow: hidden'], 'variante A: só o ponto');
  assert.deepEqual(declaracoesEm(telas, CEL, '.ov-pendencia-titulo'), ['display: -webkit-box', '-webkit-box-orient: vertical', '-webkit-line-clamp: 2', 'white-space: normal'], 'até duas linhas');
  const antes = declaracoesEm(ler(fixtura('css/telas.css')), CEL, SEP_ANTES.slice(CEL.length + 1));
  assert.deepEqual(declaracoesEm(telas, CEL, SEP), antes, 'o mesmo "·", com o mesmo texto alternativo vazio e o mesmo recuo');
});

test('os CSS que mudam continuam importáveis sozinhos, sem outline: none nem !important novo; os seletores novos em nenhum outro CSS', () => {
  const importantes = (t) => (semComentario(t).match(/!important/g) ?? []).length;
  for (const arquivo of Object.keys(MUDAM)) {
    const atual = ler(arquivo);
    assert.deepEqual(problemasDeBase(arquivo.slice(4), atual), [], arquivo);
    assert.doesNotMatch(atual, /outline:\s*(none|0)\b/, arquivo);
    assert.equal(importantes(atual), importantes(ler(fixtura(arquivo))), arquivo);
  }
  for (const nome of ['casca', 'janelas', 'onevessel', 'relatorio', 'previa', 'impressao', 'controles']) {
    assert.doesNotMatch(semComentario(ler(`css/${nome}.css`)), /ov-pendencias-cab|ov-pendencia-titulo/, nome);
  }
});

test('as fixtures da v3.33.0 existem (os bytes da tag)', () => {
  for (const f of ['test/fixtures/casca-v3.33.0.css', 'test/fixtures/telas-v3.33.0.css']) assert.ok(existsSync(url(f)), f);
});

// ---------- package.json, README e exemplo ----------

// Desde a v3.35.0, a versão e a tag ficam com o teste da versão mais nova, e
// o paginacao-nucleo.js (e a entrada dele em exports) fica fora da conta:
// nasce na v3.35.0.
test('package.json com os mesmos exports; README com a seção e o que muda na tela', () => {
  assert.equal(Object.keys(pacote.exports).filter((k) => !['./js/paginacao-nucleo.js', './js/painel-filtros-nucleo.js', './js/larguras-nucleo.js', './js/larguras-divisa.js'].includes(k)).length, 33, 'nenhum export muda');
  assert.match(leiame, /### Correções do celular \(v3\.34\.0\)/);
  assert.match(leiame, /\*\*O que muda na tela dos apps:\*\*/);
  assert.match(leiame, /\*\*Alteradas pelo nome:\*\*/);
  assert.doesNotMatch(leiame, /@[a-z0-9-]+\.[a-z]{2,}/i, 'nenhum e-mail');
  assert.equal((exemplo.match(/<section class="celular-ex">/g) ?? []).length, 1);
  const secao = exemplo.slice(exemplo.indexOf('<section class="celular-ex">'), exemplo.indexOf('</section>\n\n<script', exemplo.indexOf('<section class="celular-ex">')));
  for (const tema of ['escuro', 'claro']) {
    assert.match(secao, new RegExp(`class="controles-moldura" data-theme="${tema}"`));
    assert.match(secao, new RegExp(`aria-labelledby="cel-pv-${tema}"`));
  }
  assert.equal((secao.match(/<table class="ov-tabela">/g) ?? []).length, 2);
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

// Mede, na seção do exemplo, o cabeçalho, os itens e a lista do celular.
const medir = () => {
  const linhas = (el) => Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight));
  const r = {};
  for (const tema of ['escuro', 'claro']) {
    const sec = document.querySelector(`section[aria-labelledby="cel-pv-${tema}"]`);
    const cab = sec.querySelector('.ov-pendencias-cab');
    const titulo = cab.querySelector('h2');
    const ver = cab.querySelector('.ov-pendencias-ver-tudo');
    const tags = [...cab.querySelectorAll('.ov-tag')];
    const meio = (el) => { const b = el.getBoundingClientRect(); return b.top + b.height / 2; };
    r[tema] = {
      cab: { altura: Math.round(cab.getBoundingClientRect().height), tituloLinhas: linhas(titulo), verNaLinhaDoTitulo: Math.abs(meio(ver) - meio(titulo)) < 2, tagsAbaixo: tags.every((t) => t.getBoundingClientRect().top >= titulo.getBoundingClientRect().bottom) },
      itens: [...sec.querySelectorAll('.ov-pendencia')].map((it) => {
        const t = it.querySelector('.ov-pendencia-titulo');
        const e = it.querySelector('.ov-pendencia-estado');
        return { linhas: linhas(t), cortaNaPrimeira: getComputedStyle(t).whiteSpace === 'nowrap' && t.scrollWidth > t.clientWidth, estadoLargura: Math.round(e.getBoundingClientRect().width), palavra: e.textContent };
      }),
      tabela: [...document.querySelectorAll(`.celular-ex .controles-moldura[data-theme="${tema}"] .ov-tabela tbody tr`)].map((tr) => {
        const cels = [...tr.querySelectorAll('td')].filter((td) => !td.classList.contains('nome') && !td.querySelector('.ov-check') && td.getClientRects().length);
        const pontos = cels.map((td) => [getComputedStyle(td, '::before').content, getComputedStyle(td, '::after').content]);
        // O "·" de uma célula está no ::after; a seguinte começa linha nova
        // quando o topo dela passa o da anterior. O "·" nunca é a primeira
        // coisa de uma linha: nenhuma célula tem ::before com ele.
        const comeca = pontos.some(([antes]) => antes.includes('·'));
        const nPontos = pontos.filter(([, depois]) => depois.includes('·')).length;
        const ultimoSemPonto = cels.length === 0 || !pontos[pontos.length - 1][1].includes('·');
        return { celulas: cels.length, nPontos, comeca, ultimoSemPonto };
      }),
    };
  }
  const pular = document.querySelector('body > .ov-pular');
  r.pular = { sombra: getComputedStyle(pular).boxShadow, fundo: pular.getBoundingClientRect().bottom };
  return r;
};

test('medido no exemplo a 375 (toque) e a 1280: cabeçalho, título do item, "·" da lista e o .ov-pular escondido sem sombra', { skip: chromium ? false : motivo }, async () => {
  const servidor = await servir();
  const navegador = await chromium.launch();
  try {
    for (const largura of [375, 1280]) {
      const movel = largura < 768;
      const contexto = await navegador.newContext({ viewport: { width: largura, height: 900 }, isMobile: movel, hasTouch: movel });
      const pagina = await contexto.newPage();
      await pagina.goto(`http://127.0.0.1:${servidor.address().port}/exemplo/index.html`, { waitUntil: 'networkidle' });
      const r = await pagina.evaluate(medir);
      for (const tema of ['escuro', 'claro']) {
        const m = r[tema];
        assert.equal(m.cab.tituloLinhas, 1, `${largura} ${tema}: "Precisa de você" numa linha`);
        assert.ok(m.cab.verNaLinhaDoTitulo, `${largura} ${tema}: "Ver tudo" na linha do título`);
        assert.equal(m.cab.tagsAbaixo, movel, `${largura} ${tema}: tags na segunda linha só no celular`);
        if (!movel) assert.equal(m.cab.altura, 52, 'o cabeçalho de antes no computador');
        for (const it of m.itens) {
          if (movel) {
            assert.equal(it.cortaNaPrimeira, false, `${tema}: título sem reticências na primeira linha`);
            assert.ok(it.linhas >= 1 && it.linhas <= 2, `${tema}: título em até duas linhas`);
            assert.equal(it.estadoLargura, 8, `${tema}: o estado é só o ponto (coluna de 8px)`);
          } else {
            assert.equal(it.linhas, 1, 'no computador, uma linha, como antes');
            assert.equal(it.estadoLargura, 88, 'a coluna de 88px de antes');
          }
          assert.match(it.palavra, /^(Urgente|Atenção)$/, 'a palavra do estado continua no HTML');
        }
        assert.equal(m.tabela.length, 4);
        for (const linha of m.tabela) {
          assert.equal(linha.comeca, false, `${largura} ${tema}: nenhum "·" no ::before`);
          if (movel) {
            assert.equal(linha.nPontos, linha.celulas - 1, `${tema}: um "·" entre cada par de valores`);
            assert.ok(linha.ultimoSemPonto, `${tema}: o último valor sem "·"`);
          } else {
            assert.equal(linha.nPontos, 0, 'no computador, tabela sem "·"');
          }
        }
      }
      assert.ok(movel ? r.escuro.itens.some((it) => it.linhas === 2) : true, 'no celular, o título longo vai a duas linhas');
      assert.equal(r.pular.sombra, 'none', `${largura}: escondido, sem sombra`);
      assert.ok(r.pular.fundo <= 0, `${largura}: escondido, fora da janela`);

      // Tab do teclado: o .ov-pular aparece, com a sombra e o anel.
      await pagina.evaluate(() => { document.activeElement?.blur(); window.scrollTo(0, 0); });
      await pagina.keyboard.press('Tab');
      const visivel = await pagina.evaluate(() => {
        const p = document.querySelector('body > .ov-pular');
        return { focusVisible: p.matches(':focus-visible'), topo: p.getBoundingClientRect().top, sombra: getComputedStyle(p).boxShadow, anel: getComputedStyle(p).outlineStyle };
      });
      assert.equal(visivel.focusVisible, true);
      assert.equal(visivel.topo, 8);
      assert.notEqual(visivel.sombra, 'none');
      assert.equal(visivel.anel, 'solid');
      await contexto.close();
    }
  } finally {
    await navegador.close();
    servidor.close();
  }
});
