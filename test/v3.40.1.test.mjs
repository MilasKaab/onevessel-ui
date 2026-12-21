// v3.40.1 (achado no C6 do Certificados, Painel, em 13/12): o cartão e o
// indicador que são link não sublinham. O telas.css é importável sozinho,
// sem o onevessel.css, e era o a { text-decoration: none } da base que
// tirava o sublinhado deles; o Certificados importa o telas.css sem a base e
// via o texto do indicador sublinhado. Duas regras novas, no molde do
// a.ov-btn (controles.css, v3.33.0): a.ov-cartao e a.ov-indicador sem
// sublinhado em repouso, no hover e no foco. Patch, como a v3.18.2: nenhuma
// classe nova e nenhuma regra de antes muda; a fixture da v3.40.0
// (test/fixtures/telas-v3.40.0.css, da tag, fixa) fica igual regra a regra.
// Segundo item (implementacao.md, "[Suíte] O menu acima do Toast, junto da
// v3.40.1", 13/12; opção 1 do levantamento, decidida pelo Salim): o
// --ov-z-menu sobe de 40 para 70, acima do --ov-z-toast (60); as outras
// camadas não mudam. Alterados pelo nome no tokens.json: o value e o usage do
// ov-z-menu e o usage do ov-z-toast ("sempre acima de tudo" deixou de valer).
// Fixtures: tokens-v3.40.0.css e tokens-v3.40.0.json (os bytes da tag).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { extname, join, normalize } from 'node:path';

import { problemasDeBase, regras, semComentario } from '../scripts/css-regras.mjs';

// Desde a v3.41.1, o tokens/tokens.json é lido pela fixture da v3.41.0 (os
// bytes da tag, fixos): o usage do ov-acao e o meta.source mudam de texto.
const FIXTURAS_V3410 = {
  'tokens/tokens.json': 'test/fixtures/tokens-v3.41.0.json',
  // Desde a v3.43.0 (larguras móveis), o telas.css e o janelas.css são
  // lidos pelas fixtures da v3.42.0 (os bytes da tag, fixos).
  'css/telas.css': 'test/fixtures/telas-v3.42.0.css',
  'css/janelas.css': 'test/fixtures/janelas-v3.42.0.css',
};
const url = (p) => new URL(`../${FIXTURAS_V3410[p] ?? p}`, import.meta.url);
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

const declaracoes = (corpo) => corpo.split(';').map((d) => d.replace(/\s+/g, ' ').trim()).filter(Boolean);
const chaveDaRegra = (r) => `${r.media}|${r.seletores.join(', ')}|${declaracoes(r.corpo).join('; ')}`;

const FIXTURA = 'test/fixtures/telas-v3.40.0.css';
const CARTAO = ['a.ov-cartao', 'a.ov-cartao:hover', 'a.ov-cartao:focus-visible'];
const INDICADOR = ['a.ov-indicador', 'a.ov-indicador:hover', 'a.ov-indicador:focus-visible'];
const NOVAS = [`|${CARTAO.join(', ')}|text-decoration: none`, `|${INDICADOR.join(', ')}|text-decoration: none`];

// ---------- telas.css: regra a regra contra a tag v3.40.0 ----------

test('css/telas.css: nascem só as duas regras sem sublinhado (o cartão logo depois do hover do cartão clicável, o indicador logo depois do hover dele); tirando as duas, é a v3.40.0 regra a regra, na mesma ordem', () => {
  const atual = regras(ler('css/telas.css'));
  const antes = regras(ler(FIXTURA));
  const velhas = antes.map(chaveDaRegra);
  const agora = atual.map(chaveDaRegra);
  assert.deepEqual(agora.filter((c) => !velhas.includes(c)), NOVAS, 'o que nasce, na ordem');
  assert.deepEqual(agora.filter((c) => !NOVAS.includes(c)), velhas, 'as velhas, iguais e na mesma ordem');
  const antesDe = (c) => agora[agora.indexOf(c) - 1].split('|')[1];
  assert.equal(antesDe(NOVAS[0]), '.ov-cartao:where(a:hover, button:hover:not(:disabled)):where(:not([aria-current="true"]))');
  assert.equal(antesDe(NOVAS[1]), 'a.ov-indicador:hover');
});

test('o hover do indicador continua o de antes (fundo ov-linha-hover e cor herdada); a regra nova só tira o sublinhado; cor, borda, filete e alerta não mudam', () => {
  const atual = ler('css/telas.css');
  const hover = regras(atual).filter((r) => r.seletores.includes('a.ov-indicador:hover'));
  assert.equal(hover.length, 2);
  assert.deepEqual(declaracoes(hover[0].corpo), ['background-image: linear-gradient(var(--ov-linha-hover), var(--ov-linha-hover))', 'color: inherit']);
  assert.deepEqual(declaracoes(hover[1].corpo), ['text-decoration: none']);
  for (const s of [...CARTAO, ...INDICADOR]) {
    const r = regras(atual).filter((x) => x.seletores.includes(s) && /text-decoration/.test(x.corpo));
    assert.equal(r.length, 1, s);
    assert.deepEqual(declaracoes(r[0].corpo), ['text-decoration: none'], s);
  }
});

// Todo seletor do telas.css que mira um <a>: ou alguma regra com ele tira o
// sublinhado (o a.ov-indicador:hover do fundo, pela regra nova), ou o
// mesmo seletor sem o :hover ou o :focus-visible tira (o text-decoration
// do elemento vale em todo estado: o item do Precisa de você), ou é uma
// das duas regras fracas do cartão clicável (cursor e fundo do hover),
// cobertas pela a.ov-cartao.
const MIRA_A = /(^|[\s>+~(,])a(?=[.:[,)\s]|$)/;
const SEM_SUBLINHADO_AQUI = [
  '.ov-cartao:where(a, button:not(:disabled))',
  '.ov-cartao:where(a:hover, button:hover:not(:disabled)):where(:not([aria-current="true"]))',
];

test('todo link do telas.css tira o próprio sublinhado (o a.ov-visao, o item e o "Ver tudo" do Precisa de você, a ação da linha, o cartão e o indicador)', () => {
  const atual = ler('css/telas.css');
  const vistos = [];
  for (const r of regras(atual)) {
    for (const s of r.seletores.filter((x) => MIRA_A.test(x))) {
      vistos.push(s);
      if (SEM_SUBLINHADO_AQUI.includes(s)) continue;
      const tira = (sel) => regras(atual).some((x) => x.seletores.includes(sel) && /text-decoration:\s*none/.test(x.corpo));
      assert.ok(tira(s) || tira(s.replace(/:(hover|focus-visible)$/, '')), s);
    }
  }
  assert.deepEqual(vistos, ['a.ov-visao', ...SEM_SUBLINHADO_AQUI, ...CARTAO, 'a.ov-indicador:hover', ...INDICADOR,
    '.ov-pendencias a.ov-pendencia', '.ov-pendencias a.ov-pendencia:hover', '.ov-pendencias a.ov-pendencia:focus-visible']);
  // Os que não miram a pela tag e também são link.
  for (const s of ['.ov-pendencias-ver-tudo', '.ov-tabela td [data-abre-linha]']) {
    assert.ok(regras(atual).some((r) => r.seletores.includes(s) && /text-decoration:\s*none/.test(r.corpo)), s);
  }
});

test('telas.css continua importável sozinho, sem outline: none nem !important novo; a.ov-cartao e a.ov-indicador em nenhum outro CSS', () => {
  const atual = ler('css/telas.css');
  assert.deepEqual(problemasDeBase('telas.css', atual), []);
  assert.doesNotMatch(atual, /outline:\s*(none|0)\b/);
  assert.equal((semComentario(atual).match(/!important/g) ?? []).length, (semComentario(ler(FIXTURA)).match(/!important/g) ?? []).length);
  for (const nome of readdirSync(url('css')).filter((n) => n.endsWith('.css') && n !== 'telas.css')) {
    assert.doesNotMatch(semComentario(ler(`css/${nome}`)), /a\.ov-(cartao|indicador)\b/, nome);
  }
});

// ---------- os arquivos que não mudam ----------

const DA_V3400 = {
  'css/casca.css': '75f1340aecda9b7bec81fe24f28315b70544d7f6a708b97076199633edb97cf1',
  'css/controles.css': '373bacd93eb40a82c6f763d57dba0085018f983ff9a7dfaefd9c5695a2af2e2f',
  'css/fontes.css': '247c7154589b920f39e0d4d3a78e73b8eafd5fc8a341f79abc2de71f4d24e7c7',
  'css/impressao.css': 'caa847f2a4f114828ac12e95ddbc68e47b89ec6b616bf5014121d0f28c52deaf',
  'css/janelas.css': 'f21e3f8d5055de8a72a3deb4da6253d512487060ceca731be1553750ed22fe00',
  'css/onevessel.css': '0c6cd31589e4e715e1e7458fc939248da8e6ea3fcf18bb702500160b3d237c01',
  'css/previa.css': '381b9e557fb598785fbe0caed5e322dec6912afe4ec63a8391c159110259554e',
  'css/relatorio.css': '4e541be44ca429a6f113b4fe29478477f9c914af709fddcd2f4556cf22ac50b1',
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
};

test('os outros CSS, o preset e todo js/ com os bytes da v3.40.0; nenhum arquivo nasce; as fixtures são as da tag', () => {
  for (const [arquivo, sha] of Object.entries(DA_V3400)) assert.equal(sha256(arquivo), sha, arquivo);
  const css = readdirSync(url('css')).filter((n) => n.endsWith('.css')).map((n) => `css/${n}`).sort();
  assert.deepEqual(css, [...Object.keys(DA_V3400).filter((a) => a.startsWith('css/')), 'css/telas.css', 'css/tokens.css'].sort(), 'nenhum CSS nasce nem some');
  // Desde a v3.43.0, os larguras-*.js ficam fora da conta: nascem na v3.43.0.
  const js = readdirSync(url('js')).filter((n) => !n.startsWith('larguras-')).map((n) => `js/${n}`).sort();
  assert.deepEqual(js, Object.keys(DA_V3400).filter((a) => a.startsWith('js/')).sort(), 'nenhum js nasce nem some');
  assert.ok(existsSync(url(FIXTURA)));
  assert.equal(sha256(FIXTURA), '06dfec05510ff19a0e141959733e378af3f9d81887e15481fc296fe573b0f918', 'os bytes da tag v3.40.0');
  assert.equal(sha256(TOKENS_CSS), 'e10db018b5e056cdd6dcc2fa639e31579005f48cfee565690dff4fe5502442ea', 'tokens.css da tag v3.40.0');
  assert.equal(sha256(TOKENS_JSON), '1b526041421d33b1e9d15af44a8b47adb9747ccbaf21c66f11a4125ceda181aa', 'tokens.json da tag v3.40.0');
});

// ---------- camadas: o menu acima do Toast ----------

const TOKENS_CSS = 'test/fixtures/tokens-v3.40.0.css';
const TOKENS_JSON = 'test/fixtures/tokens-v3.40.0.json';
const camadasDoJson = (json) => Object.fromEntries(json.zIndex.tokens.map((t) => [t.name, Number(t.value)]));
const camadasDoCss = (css) => Object.fromEntries([...css.matchAll(/--(ov-z-[a-z]+):\s*(\d+);/g)].map((m) => [m[1], Number(m[2])]));

test('camadas: o menu (70) acima do Toast (60); flutuante, barra, diálogo e Toast com os valores da v3.40.0; a ordem é flutuante < barra < diálogo < Toast < menu', () => {
  const agora = camadasDoJson(JSON.parse(ler('tokens/tokens.json')));
  const antes = camadasDoJson(JSON.parse(ler(TOKENS_JSON)));
  assert.deepEqual(antes, { 'ov-z-flutuante': 20, 'ov-z-barra': 30, 'ov-z-menu': 40, 'ov-z-dialogo': 50, 'ov-z-toast': 60 });
  assert.deepEqual(agora, { ...antes, 'ov-z-menu': 70 });
  const ordem = Object.entries(agora).sort((a, b) => a[1] - b[1]).map(([n]) => n);
  assert.deepEqual(ordem, ['ov-z-flutuante', 'ov-z-barra', 'ov-z-dialogo', 'ov-z-toast', 'ov-z-menu']);
  assert.ok(agora['ov-z-menu'] > agora['ov-z-toast'] && agora['ov-z-toast'] > agora['ov-z-dialogo']);
  // O .ov-pular (casca.css, sem mudança) fica em calc(Toast + 1) = 61: abaixo
  // do menu, que tira o foco dele ao abrir; os dois não aparecem juntos.
  assert.match(ler('css/casca.css'), /\.ov-pular \{[^}]*z-index: calc\(var\(--ov-z-toast\) \+ 1\)/);
});

test('tokens.css tem as mesmas camadas do tokens.json e é a v3.40.0 linha a linha, fora a do --ov-z-menu', () => {
  const css = ler('css/tokens.css');
  assert.deepEqual(camadasDoCss(css), camadasDoJson(JSON.parse(ler('tokens/tokens.json'))));
  const agora = css.split('\n');
  const antes = ler(TOKENS_CSS).split('\n');
  assert.equal(agora.length, antes.length);
  const mudou = agora.map((l, i) => [antes[i], l]).filter(([a, b]) => a !== b);
  assert.deepEqual(mudou, [['  --ov-z-menu: 40;', '  --ov-z-menu: 70;']]);
});

test('tokens.json: igual ao da v3.40.0 fora os alterados pelo nome (value e usage do ov-z-menu, usage do ov-z-toast)', () => {
  const agora = JSON.parse(ler('tokens/tokens.json'));
  const antes = JSON.parse(ler(TOKENS_JSON));
  const z = (j, n) => j.zIndex.tokens.find((t) => t.name === n);
  assert.equal(z(agora, 'ov-z-menu').value, '70');
  assert.match(z(agora, 'ov-z-menu').usage, /^Menus e popovers\. Acima do Toast desde a v3\.40\.1/);
  assert.match(z(agora, 'ov-z-menu').usage, /fecha quando o foco sai dele/);
  assert.doesNotMatch(z(agora, 'ov-z-toast').usage, /acima de tudo/);
  assert.match(z(agora, 'ov-z-toast').usage, /só o menu aberto fica acima/);
  // Devolvidos os três campos, é a v3.40.0 byte a byte (o JSON reescrito igual).
  z(agora, 'ov-z-menu').value = z(antes, 'ov-z-menu').value;
  z(agora, 'ov-z-menu').usage = z(antes, 'ov-z-menu').usage;
  z(agora, 'ov-z-toast').usage = z(antes, 'ov-z-toast').usage;
  assert.deepEqual(agora, antes);
});

// ---------- package.json e README ----------

// Desde a v3.41.0, a versão e a tag ficam com o teste da versão mais nova.
test('package.json com os mesmos exports; README com a seção dos dois itens, as camadas e a adoção do Menu em cada app', () => {
  assert.equal(Object.keys(pacote.exports).length, 35, 'nenhum export muda');
  const titulo = '### O cartão e o indicador que são link não sublinham, e o menu fica acima do Toast (v3.40.1)';
  const anterior = '### Filete atencao-alta no indicador e título de grupo (v3.40.0)';
  assert.equal(leiame.split(titulo).length, 2);
  assert.ok(leiame.indexOf(titulo) < leiame.indexOf(anterior), 'a seção nova antes da anterior');
  const secao = leiame.slice(leiame.indexOf(titulo), leiame.indexOf(anterior));
  for (const v of [CARTAO.join(', '), INDICADOR.join(', '), 'a.ov-btn', 'telas-v3.40.0.css', 'onevessel.css',
    '#### 1. O cartão e o indicador que são link não sublinham', '#### 2. O menu aberto fica acima do Toast',
    '**`--ov-z-menu` passa de 40 para 70**', 'tokens-v3.40.0.css', 'tokens-v3.40.0.json', '`focusout`', '`relatedTarget`', 'Ctrl K / ⌘K',
    'src/components/casca/menu.tsx', 'src/components/casca/Menu.jsx', 'src/Menu.jsx', 'src/casca/Menu.jsx', '.ov-pular']) assert.ok(secao.includes(v), v);
  assert.match(secao, /\*\*Alteradas pelo nome:\*\* nenhuma regra de CSS/);
  assert.match(secao, /\*\*O que muda na tela dos apps:\*\*/);
  for (const app of ['Bordo', 'Paradas', 'Plataforma', 'Materiais', 'Certificados']) assert.match(secao.slice(secao.indexOf('**Apps com Menu próprio**')), new RegExp(`\\*\\*${app}:\\*\\*`), app);
  assert.match(secao, /Não fecha quando o foco anda entre os itens/);
  assert.match(secao, /Não fecha quando o foco volta ao botão/);
  assert.equal((secao.slice(secao.indexOf('**O teste, em cada app.**')).match(/^ {4}\d\. /gm) ?? []).length, 5, 'os cinco casos do teste');
  assert.doesNotMatch(leiame, /@[a-z0-9-]+\.[a-z]{2,}/i, 'nenhum e-mail');
});

test('exemplo: menu aberto sobre o Toast, nos dois temas, com o menu da barra de massa (Convés) e o "Desfeito."', () => {
  const exemplo = ler('exemplo/index.html');
  for (const tema of ['escuro', 'claro']) {
    const inicio = exemplo.indexOf(`data-menu-toast-ex="${tema}"`);
    assert.ok(inicio > 0, tema);
    const bloco = exemplo.slice(inicio, exemplo.indexOf('</div>\n    </div>', exemplo.indexOf('role="menu"', inicio)));
    assert.match(exemplo.slice(exemplo.lastIndexOf('<div', inicio), inicio), /class="moldura" data-theme="/);
    assert.match(bloco, /class="ov-toasts"/);
    assert.match(bloco, /<span>Desfeito\.<\/span>/);
    assert.match(bloco, /class="ov-menu menu-aberto" role="menu"/);
    assert.match(bloco, />Convés</);
  }
  assert.match(exemplo, /\.menu-aberto \{ position: absolute; z-index: var\(--ov-z-menu\); \}/);
});

// ---------- medido no navegador, sem a base ----------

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

// Uma página só com tokens.css e telas.css (sem onevessel.css), como o
// Certificados importa. /sem-base/atual.html usa o telas.css de hoje;
// /sem-base/v3.40.0.html, a fixture da tag, que mostra o defeito.
const PAGINA = (telas) => `<!DOCTYPE html>
<html lang="pt-BR" data-theme="dark"><head><meta charset="utf-8">
<link rel="stylesheet" href="/css/tokens.css">
<link rel="stylesheet" href="${telas}">
</head><body>
<a id="texto" href="#">link de texto solto</a>
<div class="ov-indicadores">
  <a id="cartao-indicador" class="ov-cartao ov-indicador" href="#"><div class="ov-indicador-rotulo">Vencidos</div><div class="ov-indicador-valor">3</div><div class="ov-indicador-nota">itens</div></a>
  <a id="indicador" class="ov-indicador" href="#" data-filete="atencao-alta"><div class="ov-indicador-rotulo">Até 30 dias</div><div class="ov-indicador-valor">5</div></a>
  <a id="indicador-alerta" class="ov-cartao ov-indicador" href="#" data-alerta="true"><div class="ov-indicador-rotulo">Em alerta</div><div class="ov-indicador-valor">1</div></a>
</div>
<a id="cartao" class="ov-cartao" href="#" style="display:block;padding:16px">cartão que é link</a>
<div class="ov-visoes"><a id="visao" class="ov-visao" href="#">Visão</a></div>
<div class="ov-cartao ov-pendencias"><div class="ov-pendencias-cab">Precisa de você<a id="ver-tudo" class="ov-pendencias-ver-tudo" href="#">Ver tudo</a></div>
  <a id="pendencia" class="ov-pendencia" href="#">Item</a></div>
<table class="ov-tabela"><tbody><tr><td><a id="abre-linha" href="#" data-abre-linha>Abrir</a></td></tr></tbody></table>
</body></html>`;

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const TIPOS = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
const servir = () => new Promise((resolve) => {
  const servidor = createServer((pedido, resposta) => {
    const nome = decodeURIComponent(new URL(pedido.url, 'http://x').pathname);
    if (nome === '/sem-base/atual.html' || nome === '/sem-base/v3.40.0.html') {
      resposta.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      resposta.end(PAGINA(nome.endsWith('atual.html') ? '/css/telas.css' : `/${FIXTURA}`));
      return;
    }
    const caminho = normalize(join(RAIZ, nome));
    if (!caminho.startsWith(RAIZ) || !existsSync(caminho)) { resposta.writeHead(404); resposta.end(); return; }
    resposta.writeHead(200, { 'content-type': TIPOS[extname(caminho)] ?? 'application/octet-stream' });
    resposta.end(readFileSync(caminho));
  });
  servidor.listen(0, '127.0.0.1', () => resolve(servidor));
});

const sublinhado = (locator) => locator.evaluate((el) => getComputedStyle(el).textDecorationLine);
// Foco pelo teclado, para casar o :focus-visible.
const focarPeloTeclado = async (pagina, id) => {
  await pagina.evaluate(() => document.activeElement?.blur());
  for (let i = 0; i < 20; i += 1) {
    await pagina.keyboard.press('Tab');
    if (await pagina.evaluate((x) => document.activeElement?.id === x && document.activeElement.matches(':focus-visible'), id)) return;
  }
  throw new Error(`sem foco pelo teclado em #${id}`);
};

const CORRIGIDOS = ['cartao-indicador', 'indicador', 'indicador-alerta', 'cartao'];
const JA_SEM = ['visao', 'ver-tudo', 'pendencia', 'abre-linha'];

test('medido sem o onevessel.css: o cartão e o indicador que são link têm text-decoration-line "none" em repouso, no hover e no foco; os outros links do telas.css também; o link solto sublinha (a base não está)', { skip: chromium ? false : motivo }, async () => {
  const servidor = await servir();
  const navegador = await chromium.launch();
  const base = `http://127.0.0.1:${servidor.address().port}`;
  try {
    const pagina = await navegador.newPage({ viewport: { width: 1280, height: 900 } });
    await pagina.goto(`${base}/sem-base/atual.html`, { waitUntil: 'networkidle' });
    assert.equal(await pagina.evaluate(() => [...document.styleSheets].some((s) => /onevessel\.css/.test(s.href ?? ''))), false, 'sem a base');
    assert.equal(await sublinhado(pagina.locator('#texto')), 'underline', 'o link solto sublinha: a base não está');
    for (const id of [...CORRIGIDOS, ...JA_SEM]) {
      const el = pagina.locator(`#${id}`);
      assert.equal(await sublinhado(el), 'none', `#${id} em repouso`);
      await el.hover();
      assert.equal(await sublinhado(el), 'none', `#${id} no hover`);
      await pagina.mouse.move(0, 899);
      await focarPeloTeclado(pagina, id);
      assert.equal(await sublinhado(el), 'none', `#${id} no foco`);
    }
    // O hover, o filete e o alerta do indicador seguem os de antes.
    const ind = pagina.locator('#indicador');
    await ind.hover();
    const m = await pagina.evaluate(() => {
      const cs = (id) => getComputedStyle(document.getElementById(id));
      return { fundo: cs('indicador').backgroundImage, filete: cs('indicador').boxShadow, alerta: cs('indicador-alerta').boxShadow };
    });
    assert.match(m.fundo, /^linear-gradient\(/);
    assert.match(m.filete, /3px 0px 0px 0px inset$/);
    assert.match(m.alerta, /3px 0px 0px 0px inset$/);
    await pagina.close();
  } finally {
    await navegador.close();
    servidor.close();
  }
});

test('medido sem o onevessel.css, na v3.40.0: o defeito (o cartão e o indicador que são link sublinhavam) e os outros links já sem sublinhado', { skip: chromium ? false : motivo }, async () => {
  const servidor = await servir();
  const navegador = await chromium.launch();
  try {
    const pagina = await navegador.newPage({ viewport: { width: 1280, height: 900 } });
    await pagina.goto(`http://127.0.0.1:${servidor.address().port}/sem-base/v3.40.0.html`, { waitUntil: 'networkidle' });
    for (const id of CORRIGIDOS) assert.equal(await sublinhado(pagina.locator(`#${id}`)), 'underline', `#${id} sublinhava na v3.40.0`);
    for (const id of JA_SEM) assert.equal(await sublinhado(pagina.locator(`#${id}`)), 'none', `#${id} já sem sublinhado na v3.40.0`);
    await pagina.close();
  } finally {
    await navegador.close();
    servidor.close();
  }
});

test('medido no exemplo: nos dois temas e em 1280, 900 e 375px, o menu (z 70) cobre o Toast (z 60) onde os dois se cruzam; sem rolagem lateral', { skip: chromium ? false : motivo }, async () => {
  const servidor = await servir();
  const navegador = await chromium.launch();
  try {
    for (const largura of [1280, 900, 375]) {
      const pagina = await navegador.newPage({ viewport: { width: largura, height: 900 } });
      await pagina.goto(`http://127.0.0.1:${servidor.address().port}/exemplo/index.html`, { waitUntil: 'networkidle' });
      for (const tema of ['escuro', 'claro']) {
        const m = await pagina.evaluate((t) => {
          const raiz = document.querySelector(`[data-menu-toast-ex="${t}"]`);
          raiz.scrollIntoView({ block: 'center' });
          const menu = raiz.querySelector('.ov-menu');
          const toast = raiz.querySelector('.ov-toast');
          const a = menu.getBoundingClientRect();
          const b = toast.getBoundingClientRect();
          const x = (Math.max(a.left, b.left) + Math.min(a.right, b.right)) / 2;
          const y = (Math.max(a.top, b.top) + Math.min(a.bottom, b.bottom)) / 2;
          const topo = document.elementFromPoint(x, y);
          return {
            z: [getComputedStyle(menu).zIndex, getComputedStyle(raiz.querySelector('.ov-toasts')).zIndex],
            cruzam: a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom,
            emCima: menu.contains(topo),
            tema: getComputedStyle(raiz).getPropertyValue('--ov-z-menu').trim(),
          };
        }, tema);
        assert.deepEqual(m.z, ['70', '60'], `${largura}, ${tema}`);
        assert.ok(m.cruzam, `${largura}, ${tema}: o menu e o Toast se cruzam`);
        assert.ok(m.emCima, `${largura}, ${tema}: o menu por cima`);
        assert.equal(m.tema, '70');
      }
      assert.equal(await pagina.evaluate(() => document.documentElement.scrollWidth), largura, `${largura}: sem rolagem lateral`);
      await pagina.close();
    }
  } finally {
    await navegador.close();
    servidor.close();
  }
});
