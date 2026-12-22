// v3.41.0 (implementacao.md, "[Materiais] Divisão do Estoque em app próprio —
// levantamento respondido, EA1 a EA15", EA10, 16/12): o ícone do app Estoque,
// "Recebimento e estoque de materiais". Glifo `shelving-unit` do Lucide
// (lucide-react 1.74.0, a dos apps), escolhido pela prova de tamanho do P1: a
// estante com caixas não separava as caixas a 16 px. Não instalável, como os
// outros módulos: só o icons/estoque/icone.svg. Minor: arquivo novo. Nenhum
// CSS, token ou js/ muda, então não há fixture. O gerador passa a exportar o
// APPS e o svg(), e este teste confere que o icone.svg de todo app é o que o
// gerador produz.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

import { APPS, svg } from '../scripts/gerar-icones.mjs';

const url = (p) => new URL(`../${p}`, import.meta.url);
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

// Os paths do lucide-react 1.74.0 (dist/esm/icons/shelving-unit.mjs), literais.
const SHELVING_UNIT = [
  'M12 12V9a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3',
  'M16 20v-3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3',
  'M20 22V2',
  'M4 12h16',
  'M4 20h16',
  'M4 2v20',
  'M4 4h16',
];

// Os bytes de antes desta versão (iguais aos da v3.13.0 cobrados na v3.14.0).
const ANTES = {
  'icons/plataforma/icone.svg': '60a48063e53505523fbb9c0dadcc6cdb55a4bf6e8ff26a068f3c0a5224dca834',
  'icons/bordo/icone.svg': 'ccc4e486f7f6f60fc64fd35b700b7616c08e21609c37ce57b118a0c4374a335b',
  'icons/materiais/icone.svg': 'd6346b59c5e085e216ce00ca1ac9bfd6d38bfa807580a8cce7336e4e2a434725',
  'icons/paradas/icone.svg': 'fc952eb53c2962a37af1c2e7b1622f0908b33ede6883c3af59e06d14cc54ec1f',
};
const ESTOQUE = 'icons/estoque/icone.svg';
const ESTOQUE_SHA = '4a21daaf6d255f2ed432808e1180a214b4a501856e9c86167c9bcfc207c04f4e';

// ---------- Gerador ----------

test('APPS: a entrada do estoque, não instalável, com o shelving-unit do Lucide 1.74.0', () => {
  const estoque = APPS.find((a) => a.pasta === 'estoque');
  assert.ok(estoque);
  assert.equal(estoque.nome, 'Estoque');
  assert.equal(estoque.glifo, 'shelving-unit');
  assert.deepEqual(estoque.d, SHELVING_UNIT);
  assert.equal(estoque.instalavel, undefined, 'não instalável');
  assert.equal(estoque.circulos, undefined);
  assert.equal(estoque.extras, undefined);
  assert.deepEqual(APPS.map((a) => a.pasta), ['plataforma', 'materiais', 'paradas', 'bordo', 'estoque']);
  assert.deepEqual(APPS.filter((a) => a.instalavel).map((a) => a.pasta), ['plataforma']);
});

test('icone.svg de todo app é o que o gerador produz, byte a byte', () => {
  for (const app of APPS) assert.equal(ler(`icons/${app.pasta}/icone.svg`), svg(app, 512, 1), app.pasta);
});

test('importar o gerador não gera nada: o Chromium só abre quando o script é executado', () => {
  const script = ler('scripts/gerar-icones.mjs');
  assert.doesNotMatch(script, /^import .*playwright/m);
  assert.match(script, /const \{ chromium \} = await import\('playwright'\)/);
  assert.match(script, /if \(process\.argv\[1\] && resolve\(process\.argv\[1\]\) === fileURLToPath\(import\.meta\.url\)\) \{\n {2}await gerar\(process\.argv\.slice\(2\)\)\n\}/);
});

// ---------- Arquivos ----------

test('icons/estoque: só o icone.svg, sem manifesto nem PNG, com os bytes desta versão', () => {
  assert.deepEqual(readdirSync(url('icons/estoque')), ['icone.svg']);
  assert.ok(!existsSync(url('manifestos/estoque.webmanifest')));
  assert.equal(sha256(ESTOQUE), ESTOQUE_SHA);
});

test('os ícones de antes não mudam (sha256)', () => {
  for (const [arquivo, hash] of Object.entries(ANTES)) assert.equal(sha256(arquivo), hash, arquivo);
});

test('icons/: os quatro de antes e o estoque, nada mais', () => {
  assert.deepEqual(readdirSync(url('icons')).sort(), ['bordo', 'estoque', 'materiais', 'paradas', 'plataforma']);
});

// ---------- Exemplo ----------

test('exemplo: o ícone do Estoque entre os módulos, depois do Bordo', () => {
  const exemplo = ler('exemplo/index.html');
  const i = exemplo.indexOf('<h2 class="ov-titulo-1">Ícones de PWA</h2>');
  assert.ok(i > 0);
  const secao = exemplo.slice(i, exemplo.indexOf('</section>', i));
  const imagens = [...secao.matchAll(/<img src="\.\.\/([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(imagens, ['icons/plataforma/icone-192.png', 'icons/materiais/icone.svg', 'icons/paradas/icone.svg', 'icons/bordo/icone.svg', ESTOQUE]);
  assert.match(secao, /<img src="\.\.\/icons\/estoque\/icone\.svg" width="64" height="64" alt="Ícone do Estoque"[^>]*><figcaption class="ov-rotulo">Estoque<\/figcaption>/);
});

// ---------- package.json e README ----------

// Desde a v3.41.1, a versão e a tag ficam com o teste da versão mais nova.
test('package.json com os mesmos exports; README com a pasta, a tabela dos ícones e a seção', () => {
  assert.equal(Object.keys(pacote.exports).length, 35, 'nenhum export muda');
  assert.equal(pacote.exports['./icons/*'], './icons/*');
  assert.match(leiame, /`materiais\/` e, desde a v3\.41\.0, `estoque\/`: só o `icone\.svg`/);
  assert.match(leiame, /Os módulos \(Bordo, Paradas, Materiais, Estoque\) não têm manifesto nem PNG/);
  assert.match(leiame, /\| `estoque\/` \| Estoque — Recebimento e estoque de materiais \| estante \(`shelving-unit`\), desde a v3\.41\.0 \|/);
  const titulo = '### Ícone do Estoque (v3.41.0)';
  const anterior = '### O cartão e o indicador que são link não sublinham, e o menu fica acima do Toast (v3.40.1)';
  assert.equal(leiame.split(titulo).length, 2);
  assert.ok(leiame.indexOf(titulo) < leiame.indexOf(anterior), 'a seção nova antes da anterior');
  const secao = leiame.slice(leiame.indexOf(titulo), leiame.indexOf(anterior));
  for (const v of ['EA10', '`icons/estoque/icone.svg`', '"Recebimento e estoque de materiais"', '`shelving-unit`', '`lucide-react` 1.74.0',
    'node scripts/gerar-icones.mjs estoque', 'v3.14.0']) assert.ok(secao.includes(v), v);
  assert.match(secao, /\*\*Alteradas pelo nome:\*\* nenhuma/);
  assert.match(secao, /\*\*Por que a v3\.41\.0 é minor:\*\* arquivo novo/);
  assert.match(secao, /\*\*O que muda na tela dos apps:\*\* nada, até a adoção/);
  assert.doesNotMatch(leiame, /@[a-z0-9-]+\.[a-z]{2,}/i, 'nenhum e-mail');
});
