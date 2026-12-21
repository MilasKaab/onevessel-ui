// v3.41.1 (implementacao.md, "[Suíte] A 'Sem conexão' como peça do pacote:
// levantamento respondido, SC1 a SC11", SC10, opção b, e SC11, 19/12): o
// pacote é público, e a origem da paleta e do timbre deixa de ser dita pelo
// nome de uma embarcação. Só texto: o usage do ov-acao e o meta.source do
// tokens.json, e uma linha do README. Patch: nenhum seletor, classe, token
// ou valor muda, e o css/tokens.css gerado é o da v3.41.0 byte a byte.
// Fixture: tokens-v3.41.0.json (os bytes da tag). A embarcação de exemplo
// do seletor, no README e no exemplo/, fica.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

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

const FIXTURA = 'test/fixtures/tokens-v3.41.0.json';
const acao = (json) => json.color.tokens.find((t) => t.name === 'ov-acao');

// ---------- tokens.json contra a tag v3.41.0 ----------

test('fixture: os bytes do tokens.json da tag v3.41.0', () => {
  // O sha256 de `git show v3.41.0:tokens/tokens.json`.
  assert.equal(sha256(FIXTURA), '18ead96400019fb531339177d3df2beec8dba04822a0bfe1f90cf5b87ec3abd3');
  const antes = JSON.parse(ler(FIXTURA));
  assert.match(acao(antes).usage, /Petrol da Bram Power, o mesmo nos dois temas\.$/);
  assert.match(antes.meta.source, /seguem o padrão Bram Power novo: rel-\* e IBM Plex\./);
});

test('tokens.json: o usage do ov-acao e o meta.source com os textos novos, sem o nome da embarcação', () => {
  const agora = JSON.parse(ler('tokens/tokens.json'));
  assert.equal(acao(agora).usage, 'Única cor de ação: botão primário, link, ícone do item ativo, seleção e borda de campo em foco. O petrol da interface, o mesmo nos dois temas.');
  assert.ok(agora.meta.source.includes('Relatórios internos e marca seguem o timbre da BRAM Offshore: rel-* e IBM Plex.'));
  assert.doesNotMatch(ler('tokens/tokens.json'), /Bram Power/i);
});

test('tokens.json: igual ao da v3.41.0 fora os alterados pelo nome (usage do ov-acao e meta.source)', () => {
  const agora = JSON.parse(ler('tokens/tokens.json'));
  const antes = JSON.parse(ler(FIXTURA));
  // O meta.source só troca a frase dos relatórios; o resto do texto fica.
  assert.equal(
    agora.meta.source,
    antes.meta.source.replace('seguem o padrão Bram Power novo: rel-* e IBM Plex.', 'seguem o timbre da BRAM Offshore: rel-* e IBM Plex.'),
  );
  // Devolvidos os dois campos, é a v3.41.0 inteira.
  acao(agora).usage = acao(antes).usage;
  agora.meta.source = antes.meta.source;
  assert.deepEqual(agora, antes);
});

test('css/tokens.css: o gerado é o da v3.41.0 byte a byte (nenhum valor mudou)', () => {
  // O sha256 de `git show v3.41.0:css/tokens.css`: o npm run build com os
  // textos novos gera os mesmos bytes.
  assert.equal(sha256('css/tokens.css'), 'd681b69026efba6094cbffd70ed2489c368b7d869f4c24d2d03cdfebd5b70729');
  assert.doesNotMatch(ler('css/tokens.css'), /Bram Power/i);
});

// ---------- package.json e README ----------

// Desde a v3.42.0, a versão e a tag ficam com o teste da versão mais nova.
test('package.json com os mesmos exports; README com a linha da paleta e a seção', () => {
  assert.equal(Object.keys(pacote.exports).length, 35, 'nenhum export muda');
  assert.match(leiame, /- \*\*Interface dos apps\*\* — paleta petrol\/ciano sobre o navy `#040a12`:/);
  assert.doesNotMatch(leiame, /da Bram Power/i, 'a paleta não é "da" embarcação');
  const titulo = '### Textos sem o nome do navio (v3.41.1)';
  const anterior = '### Ícone do Estoque (v3.41.0)';
  assert.equal(leiame.split(titulo).length, 2);
  assert.ok(leiame.indexOf(titulo) < leiame.indexOf(anterior), 'a seção nova antes da anterior');
  const secao = leiame.slice(leiame.indexOf(titulo), leiame.indexOf(anterior));
  for (const v of ['SC10', '`usage` do `ov-acao`', '`meta.source`', '"O petrol da interface, o mesmo nos dois temas."',
    'timbre da BRAM Offshore', 'tokens-v3.41.0.json', 'v3.40.1']) assert.ok(secao.includes(v), v);
  assert.doesNotMatch(secao, /Bram Power/i, 'a seção não repete o nome que sai');
  assert.match(secao, /\*\*Alteradas pelo nome:\*\* o `usage` do `ov-acao` e o `meta\.source`/);
  assert.match(secao, /\*\*Por que a v3\.41\.1 é patch:\*\* só texto/);
  assert.match(secao, /\*\*O que muda na tela dos apps:\*\* nada/);
  assert.doesNotMatch(leiame, /@[a-z0-9-]+\.[a-z]{2,}/i, 'nenhum e-mail');
});

test('a embarcação de exemplo fica no README e no exemplo/', () => {
  assert.match(leiame, /<span class="ov-lateral-texto">Bram Power<\/span>/);
  assert.match(ler('exemplo/index.html'), /<span class="ov-lateral-texto">Bram Power<\/span>/);
});
