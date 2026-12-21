// v3.36.0 (componentes.md, "Barra de ações em massa (AcoesMassa)", decidida
// pelo Salim em 11/12, opção A; implementacao.md, "[Suíte] Barra de ações em
// massa no celular (v3.36.0) e a exceção do Paradas"): abaixo de 768px a
// .ov-acoes-massa[data-flutuante] tem a largura da tela menos 32px e duas
// linhas, a contagem e o ✕ em cima e cada ação numa linha embaixo, na largura
// toda; o rótulo quebra; o ✕ e as ações com 44px ou mais (48 no toque). A
// marcação não muda: o primeiro filho é a contagem, o .ov-btn-icone é o ✕ e
// os outros filhos são as ações. A posição e a entrada ficam; a partir de
// 768px nada muda.
// Minor pela regra do pacote (regras novas): a fixture da v3.35.0 (da tag,
// fixa) fica igual regra a regra; nada é alterado pelo nome.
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
// Desde a v3.39.0, o telas.css é lido pela fixture da v3.38.0 (os bytes da
// tag, fixos; iguais aos desta versão): o painel de filtros muda as telas, e
// o painel-filtros-nucleo.js (e o export dele) fica fora da conta.
const FIXTURAS_V3360 = {
  'css/telas.css': 'test/fixtures/telas-v3.38.0.css',
  'css/casca.css': 'test/fixtures/casca-v3.36.0.css',
  'css/tokens.css': 'test/fixtures/tokens-v3.36.0.css',
  'tokens/tokens.json': 'test/fixtures/tokens-v3.36.0.json',
  // Desde a v3.43.0 (larguras móveis), o janelas.css é lido pela fixture
  // da v3.42.0 (os bytes da tag, fixos).
  'css/janelas.css': 'test/fixtures/janelas-v3.42.0.css',
};
const url = (p) => new URL(`../${FIXTURAS_V3360[p] ?? p}`, import.meta.url);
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

const CEL = '@media (max-width: 767px)';
const CEL_TOQUE = '@media (max-width: 767px) and (pointer: coarse)';
const BARRA = '.ov-acoes-massa[data-flutuante]';
const ACAO = `${BARRA} > :not(:first-child, .ov-btn-icone)`;
const NOVAS = {
  [`${CEL}|${BARRA}`]: ['box-sizing: border-box', 'flex-wrap: wrap', 'width: calc(100vw - 32px)', 'height: auto', 'padding: 4px 4px 8px 8px', 'row-gap: 4px', 'white-space: normal'],
  [`${CEL}|${BARRA} > :first-child`]: ['flex: 1 1 0', 'min-width: 0', 'padding-left: 8px'],
  [`${CEL}|${BARRA} > .ov-btn-icone`]: ['order: 1', 'min-width: 44px', 'min-height: 44px'],
  [`${CEL}|${ACAO}`]: ['order: 2', 'flex: 1 1 100%', 'box-sizing: border-box', 'height: auto', 'min-height: 44px', 'margin-right: 4px', 'padding-top: 4px', 'padding-bottom: 4px', 'white-space: normal', 'text-align: center'],
  [`${CEL_TOQUE}|${ACAO}`]: ['min-height: var(--ov-altura-toque)'],
};
const FIXTURA = 'test/fixtures/telas-v3.35.0.css';

// ---------- telas.css: regra a regra contra a tag v3.35.0 ----------

test('css/telas.css: toda regra da v3.35.0 igual; nascem exatamente as da barra no celular, logo depois da barra acima da barra inferior; as velhas na mesma ordem', () => {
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
  const i = agora.indexOf(`${CEL}|${BARRA}`);
  assert.equal(agora[i - 1], `${CEL}|.ov-casca:has(.ov-barra-inferior) ${BARRA}`, 'no bloco do celular, depois da posição acima da barra inferior');
  assert.equal(agora[i + 4], `${CEL_TOQUE}|${ACAO}`);
  assert.ok(agora.indexOf(`${CEL_TOQUE}|${ACAO}`) < agora.indexOf(`@media (prefers-reduced-motion: reduce)|${BARRA}`), 'antes do movimento reduzido');
});

test('as declarações das regras novas; nada delas fora de max-width: 767px (acima de 768px a barra é a mesma)', () => {
  const telas = ler('css/telas.css');
  for (const [chave, esperadas] of Object.entries(NOVAS)) {
    const [media, s] = [chave.slice(0, chave.indexOf('|')), chave.slice(chave.indexOf('|') + 1)];
    assert.deepEqual(declaracoesEm(telas, media, s), esperadas, chave);
  }
  for (const r of regras(telas).filter((x) => x.seletores.some((s) => s.includes('.ov-acoes-massa')))) {
    const nova = r.seletores.some((s) => Object.keys(NOVAS).includes(`${r.media}|${s}`));
    if (nova) assert.match(r.media, /max-width: 767px/, r.seletores.join());
  }
  // A regra de fora do @media fica com a linha só e o corte do computador.
  assert.deepEqual(declaracoesEm(telas, '', BARRA), declaracoesEm(ler(FIXTURA), '', BARRA));
  assert.ok(declaracoesEm(telas, '', BARRA).includes('white-space: nowrap'));
});

test('telas.css continua importável sozinho, sem outline: none nem !important novo; as regras da barra em nenhum outro CSS', () => {
  const atual = ler('css/telas.css');
  assert.deepEqual(problemasDeBase('telas.css', atual), []);
  assert.doesNotMatch(atual, /outline:\s*(none|0)\b/);
  assert.equal((semComentario(atual).match(/!important/g) ?? []).length, (semComentario(ler(FIXTURA)).match(/!important/g) ?? []).length);
  for (const nome of readdirSync(url('css')).filter((n) => n.endsWith('.css') && n !== 'telas.css')) {
    for (const r of regras(ler(`css/${nome}`))) {
      for (const s of r.seletores) assert.ok(!(s.includes('.ov-acoes-massa') && /:first-child|ov-btn-icone/.test(s)), `${nome}: ${s}`);
    }
  }
});

const DA_V3350 = {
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
  'tokens/tokens.json': '86dc38074bbfe319bedf34981c3ffa5b163d77b80683ff25b499ae377b97ef26',
};
test('os outros CSS, os tokens, o preset e todo js/ com os bytes da v3.35.0; nenhum arquivo nasce nem some; a fixture é a da tag', () => {
  for (const [arquivo, sha] of Object.entries(DA_V3350)) assert.equal(sha256(arquivo), sha, arquivo);
  const css = readdirSync(url('css')).filter((n) => n.endsWith('.css')).map((n) => `css/${n}`).sort();
  assert.deepEqual(css, [...Object.keys(DA_V3350).filter((a) => a.startsWith('css/')), 'css/telas.css'].sort(), 'nenhum CSS nasce nem some');
  const js = readdirSync(url('js')).filter((n) => /\.(js|d\.ts)$/.test(n) && !n.startsWith('painel-filtros-nucleo.') && !n.startsWith('larguras-')).map((n) => `js/${n}`).sort();
  assert.deepEqual(js, Object.keys(DA_V3350).filter((a) => a.startsWith('js/')).sort(), 'nenhum js nasce nem some');
  assert.ok(existsSync(url(FIXTURA)));
  assert.equal(sha256(FIXTURA), '6423a6d83c576b66b5991948df412307de3402b469a8680de717c54a24eff43e', 'os bytes da tag v3.35.0');
});

// ---------- package.json, README e exemplo ----------

// Desde a v3.37.0, a versão e a tag ficam com o teste da versão mais nova.
test('package.json com os mesmos exports; README com a seção, a marcação, a medida e a adoção', () => {
  assert.equal(Object.keys(pacote.exports).filter((k) => !['./js/painel-filtros-nucleo.js', './js/larguras-nucleo.js', './js/larguras-divisa.js'].includes(k)).length, 34, 'nenhum export muda');
  const titulo = '### Barra de ações em massa no celular (v3.36.0)';
  assert.equal(leiame.split(titulo).length, 2);
  assert.ok(leiame.indexOf(titulo) < leiame.indexOf('### Paginação (v3.35.0)'), 'a seção nova antes da anterior');
  const secao = leiame.slice(leiame.indexOf(titulo), leiame.indexOf('### Paginação (v3.35.0)'));
  assert.match(secao, /\*\*A contagem é o primeiro filho\*\* \(`> :first-child`\)/);
  assert.match(secao, /\*\*O ✕ é o filho com `\.ov-btn-icone`\*\*/);
  assert.match(secao, /\*\*As ações são todos os outros filhos\*\* \(`> :not\(:first-child, \.ov-btn-icone\)`\)/);
  assert.match(secao, /\| No toque \(`pointer: coarse`, o celular\) \| 114px \| 166px \| 218px \|/);
  assert.match(secao, /\| Com mouse \(janela estreita\) \| 106px \| 154px \| 202px \|/);
  assert.match(secao, /a altura da barra \+ 40px/);
  assert.match(secao, /\*\*Alteradas pelo nome:\*\* nenhuma/);
  assert.match(secao, /\*\*O que muda na tela dos apps:\*\*/);
  assert.match(secao, /\*\*Materiais:\*\* tira a correção local/);
  assert.match(secao, /\*\*Bordo:\*\* só a tag; confere o Embarcar/);
  assert.match(secao, /\*\*Paradas e plataforma:\*\* só a tag/);
  assert.doesNotMatch(leiame, /@[a-z0-9-]+\.[a-z]{2,}/i, 'nenhum e-mail');
  assert.equal((exemplo.match(/<section class="acoes-massa-ex">/g) ?? []).length, 1);
  const ex = exemplo.slice(exemplo.indexOf('<section class="acoes-massa-ex">'), exemplo.indexOf('</section>', exemplo.indexOf('<section class="acoes-massa-ex">')));
  for (const tema of ['escuro', 'claro']) assert.match(ex, new RegExp(`class="controles-moldura" data-theme="${tema}"`));
  assert.equal((ex.match(/class="ov-acoes-massa" data-flutuante/g) ?? []).length, 8, 'uma, duas, três ações e o rótulo longo, nos dois temas');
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

// Mede as quatro barras de um tema: a caixa (em relação ao palco, que faz
// as vezes da tela) e cada filho (em relação à barra), e se algo transborda.
const medir = (tema) => [...document.querySelectorAll(`.acoes-massa-ex .controles-moldura[data-theme="${tema}"] .massa-palco`)].map((palco) => {
  const barra = palco.querySelector('.ov-acoes-massa');
  const r = (e) => e.getBoundingClientRect();
  const p = r(palco);
  const b = r(barra);
  return {
    largura: Math.round(b.width), altura: Math.round(b.height),
    esquerda: Math.round(b.left - p.left), direita: Math.round(p.right - b.right), pe: Math.round(p.bottom - b.bottom),
    janela: innerWidth,
    filhos: [...barra.children].map((k) => ({
      tipo: k.matches(':first-child') ? 'contagem' : k.classList.contains('ov-btn-icone') ? 'x' : 'acao',
      x: Math.round(r(k).left - b.left), y: Math.round(r(k).top - b.top), l: Math.round(r(k).width), a: Math.round(r(k).height),
      corta: k.scrollWidth > k.clientWidth + 1 || r(k).right > b.right || r(k).left < b.left,
      linhas: k.matches(':first-child') ? 1 : Math.round((r(k).height - 8) / 20),
    })),
  };
});

test('medido no exemplo: 1280 igual à v3.35.0; a 375 no toque e a 420 com mouse, duas linhas, nada cortado, 48 e 44', { skip: chromium ? false : motivo }, async () => {
  const servidor = await servir();
  const navegador = await chromium.launch();
  const endereco = `http://127.0.0.1:${servidor.address().port}/exemplo/index.html`;
  const abrir = async (largura, toque, antes = false) => {
    const contexto = await navegador.newContext({ viewport: { width: largura, height: 800 }, isMobile: toque, hasTouch: toque });
    const pagina = await contexto.newPage();
    if (antes) await pagina.route('**/css/telas.css', (rota) => rota.fulfill({ contentType: 'text/css', body: readFileSync(url(FIXTURA)) }));
    await pagina.goto(endereco, { waitUntil: 'networkidle' });
    await pagina.addStyleTag({ content: '.acoes-massa-ex .ov-acoes-massa { animation: none; }' });
    return { contexto, pagina };
  };
  try {
    // 1280: as barras com o telas.css da tag e com o de agora, iguais.
    for (const tema of ['escuro', 'claro']) {
      const a = await abrir(1280, false, true);
      const d = await abrir(1280, false);
      assert.deepEqual(await d.pagina.evaluate(medir, tema), await a.pagina.evaluate(medir, tema), `1280 ${tema}: nada muda`);
      const m = await d.pagina.evaluate(medir, tema);
      assert.deepEqual(m.map((x) => x.altura), [48, 48, 48, 48], 'uma linha de 48');
      await a.contexto.close();
      await d.contexto.close();
    }

    for (const [largura, toque, lado] of [[375, true, 48], [420, false, 44]]) {
      const { contexto, pagina } = await abrir(largura, toque);
      assert.equal(await pagina.evaluate(() => matchMedia('(pointer: coarse)').matches), toque);
      for (const tema of ['escuro', 'claro']) {
        const m = await pagina.evaluate(medir, tema);
        const onde = `${largura} ${tema}`;
        // A seção do exemplo encosta nas bordas: o palco tem a largura de
        // um app (a janela menos 32), e a barra, a mesma.
        for (const barra of m) {
          assert.equal(barra.largura, largura - 32, `${onde}: a tela menos 32px`);
          assert.deepEqual([barra.esquerda, barra.direita], [0, 0], `${onde}: centrada`);
          assert.equal(barra.pe, 24, `${onde}: 24px acima do pé, como antes`);
          const [contagem, ...resto] = barra.filhos;
          assert.equal(contagem.tipo, 'contagem');
          const x = resto.find((f) => f.tipo === 'x');
          const acoes = resto.filter((f) => f.tipo === 'acao');
          assert.deepEqual([x.l, x.a], [lado, lado], `${onde}: o ✕ de ${lado}`);
          assert.equal(x.x + x.l, barra.largura - 5, `${onde}: o ✕ à direita (borda de 1 e 4 de recuo)`);
          assert.equal(x.y, 5, `${onde}: o ✕ em cima`);
          assert.equal(contagem.x, 9, `${onde}: a contagem à esquerda (o texto a 17 com o recuo de 8)`);
          assert.ok(Math.abs((contagem.y + 10) - (x.y + x.a / 2)) <= 1, `${onde}: a contagem no meio da linha do ✕`);
          let y = x.y + x.a + 4;
          for (const acao of acoes) {
            assert.deepEqual([acao.x, acao.l], [9, barra.largura - 18], `${onde}: a ação na largura toda, 8px de cada lado`);
            assert.equal(acao.y, y, `${onde}: uma ação por linha, 4px abaixo da anterior`);
            assert.ok(acao.a >= lado, `${onde}: a ação com ${lado} ou mais`);
            y += acao.a + 4;
          }
          assert.equal(barra.altura, y - 4 + 8 + 1, `${onde}: 8px embaixo e a borda`);
          for (const f of barra.filhos) assert.equal(f.corta, false, `${onde}: nada cortado (${f.tipo})`);
        }
        assert.deepEqual(m.map((b) => b.filhos.filter((f) => f.tipo === 'acao').length), [1, 2, 3, 1]);
        assert.deepEqual(m.map((b) => b.altura), toque ? [114, 166, 218, 116] : [106, 154, 202, 112], `${onde}: a medida do README`);
        // O rótulo longo quebra em duas linhas (50px), em vez de ser cortado.
        assert.equal(m[3].filhos[1].a, 50, `${onde}: o rótulo longo em duas linhas`);
      }
      await contexto.close();
    }
  } finally {
    await navegador.close();
    servidor.close();
  }
});
