/**
 * As larguras móveis das colunas (v3.43.0; implementacao.md, "[Suíte]
 * Larguras móveis decididas, LM1 a LM15", 21/12): o núcleo puro, sem DOM.
 * O modelo, o encaixe na largura da tabela, a regra da elástica, a volta à
 * padrão, a tecla → ação e a memória no aparelho. O ponteiro, o teclado e o
 * ARIA da divisa são do `larguras-divisa.js`; o `th`, a divisa e a aplicação
 * das larguras (a `--ov-largura-coluna` no `style` de cada `th`) são do app.
 *
 * As regras:
 * - cada coluna tem um `id` estável (como uma chave de função: nunca o
 *   rótulo nem a posição), a largura padrão em px e a mínima, com piso de
 *   64px (a do app vale se for maior; LM3). Uma coluna é a elástica: sem
 *   largura, recebe a sobra. A caixa e as ações são `fixa`: a padrão sempre,
 *   sem divisa;
 * - a soma nunca passa a largura da tabela (LM1, travar). Uma coluna comum
 *   cresce até a elástica chegar à mínima, e para: para passar, estreita-se
 *   outra antes. O teto do momento (o do arrasto, do End e do
 *   `aria-valuemax`) é a tabela menos as larguras atuais das outras e a
 *   mínima da elástica; o teto absoluto, o da leitura, é a tabela menos as
 *   mínimas das outras (respondido pelo Salim em 21/12);
 * - a elástica também tem divisa: alargá-la tira das colunas à direita, a
 *   mais próxima primeiro, até a mínima de cada uma; estreitá-la devolve a
 *   sobra à vizinha da direita. A volta à padrão na divisa dela volta a
 *   tabela inteira;
 * - a janela estreita (lateral aberta, tablet): a elástica vai à mínima,
 *   depois as outras encolhem na proporção até as mínimas, sem gravar
 *   (LM4). Se a pessoa mexe numa divisa assim, ao soltar grava as larguras
 *   que estão na tela de todas as colunas à vista, para nada pular
 *   (respondido pelo Salim em 21/12);
 * - a coluna escondida (`data-some-no-tablet`, outra visão, sem permissão)
 *   não conta na soma, e a guardada dela fica;
 * - a memória: `ov-larguras:<app>:<tabela>`, `{"v":1,"colunas":{"<id>":<px>}}`,
 *   por aparelho (estação compartilhada), não por pessoa. Toda leitura e
 *   escrita em `try/catch`, no molde do `lateral-nucleo.js`: bloqueado, vale
 *   só na página. A leitura é filtrada: id desconhecido (ou da elástica, ou
 *   de coluna fixa) é ignorado, o valor fica preso entre a mínima e a
 *   máxima, JSON inválido ou outra `v` é "sem larguras". Outra aba avisa
 *   pelo evento `storage`.
 */

/** O piso da mínima de toda coluna, em px (LM3). */
export const PISO_DA_MINIMA = 64;
/** ← e → mudam 16px; com Shift, 64px (LM9). */
export const PASSO = 16;
export const PASSO_LONGO = 64;
/** A versão do valor guardado. */
export const VERSAO_DAS_LARGURAS = 1;
const PREFIXO = "ov-larguras";

/**
 * Uma coluna como o app declara.
 * @typedef {object} ColunaDeclarada
 * @property {string} id estável: nunca muda depois de em uso.
 * @property {number} [padrao] a largura padrão em px; obrigatória fora da elástica.
 * @property {number} [minima] em px; abaixo de 64 vale 64.
 * @property {boolean} [elastica] a de texto principal; uma por tabela.
 * @property {boolean} [fixa] caixa e ações: a padrão sempre, sem divisa.
 */

/**
 * @typedef {object} Coluna
 * @property {string} id
 * @property {number} padrao 0 na elástica.
 * @property {number} minima
 * @property {boolean} elastica
 * @property {boolean} fixa
 */

/** @typedef {readonly Coluna[]} ModeloDasLarguras */
/** As larguras do usuário (as guardadas), por id. @typedef {Readonly<Record<string, number>>} LargurasDoUsuario */
/** As larguras na tela, por id, a elástica inclusive. @typedef {Readonly<Record<string, number>>} LargurasNaTela */

/**
 * @param {unknown} n
 * @returns {n is number}
 */
const numero = (n) => typeof n === "number" && Number.isFinite(n);

/**
 * O modelo das colunas, na ordem da tabela. Recusa id repetido ou vazio,
 * nenhuma ou mais de uma elástica e coluna comum ou fixa sem padrão.
 * @param {readonly ColunaDeclarada[]} colunas
 * @returns {ModeloDasLarguras}
 */
export function modeloDasLarguras(colunas) {
  const vistos = new Set();
  let elasticas = 0;
  const modelo = colunas.map((c) => {
    if (typeof c.id !== "string" || c.id === "") throw new Error("larguras: coluna sem id");
    if (vistos.has(c.id)) throw new Error(`larguras: id repetido: ${c.id}`);
    vistos.add(c.id);
    const elastica = c.elastica === true;
    const fixa = !elastica && c.fixa === true;
    if (elastica) elasticas++;
    if (!elastica && !(numero(c.padrao) && c.padrao > 0)) throw new Error(`larguras: coluna sem padrão: ${c.id}`);
    const padrao = elastica ? 0 : Math.round(/** @type {number} */ (c.padrao));
    const minima = fixa ? padrao : Math.max(PISO_DA_MINIMA, numero(c.minima) ? Math.round(c.minima) : 0);
    return Object.freeze({ id: c.id, padrao: elastica ? 0 : Math.max(padrao, minima), minima, elastica, fixa });
  });
  if (elasticas !== 1) throw new Error("larguras: uma coluna elástica por tabela");
  return Object.freeze(modelo);
}

/**
 * @param {ModeloDasLarguras} modelo
 * @param {readonly string[]} [escondidas]
 */
function aVista(modelo, escondidas = []) {
  const fora = new Set(escondidas);
  return modelo.filter((c) => !fora.has(c.id));
}

/**
 * Reparte `total` px entre as colunas, na proporção de `pesos`, presas às
 * mínimas, em px inteiros que somam `total` (o resto vai às maiores frações).
 * @param {readonly Coluna[]} colunas
 * @param {readonly number[]} desejadas
 * @param {number} total
 * @returns {number[]}
 */
function encolherNaProporcao(colunas, desejadas, total) {
  const n = colunas.length;
  const minimas = colunas.map((c) => c.minima);
  const somaMin = minimas.reduce((a, b) => a + b, 0);
  if (total <= somaMin) return minimas;
  /** @type {(number | null)[]} */
  const presas = new Array(n).fill(null);
  // Encolhe todas pelo mesmo fator; a que cai abaixo da mínima fica nela e
  // sai da conta, até nenhuma cair.
  for (;;) {
    let livre = total;
    let soma = 0;
    for (let i = 0; i < n; i++) {
      if (presas[i] !== null) livre -= /** @type {number} */ (presas[i]);
      else soma += desejadas[i];
    }
    const fator = soma > 0 ? livre / soma : 0;
    let caiu = false;
    for (let i = 0; i < n; i++) {
      if (presas[i] === null && desejadas[i] * fator < minimas[i]) { presas[i] = minimas[i]; caiu = true; }
    }
    if (caiu) continue;
    const exatas = desejadas.map((d, i) => (presas[i] !== null ? /** @type {number} */ (presas[i]) : d * fator));
    const inteiras = exatas.map(Math.floor);
    let resto = total - inteiras.reduce((a, b) => a + b, 0);
    const ordem = exatas.map((e, i) => [e - Math.floor(e), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
    for (const [, i] of ordem) { if (resto <= 0) break; inteiras[i]++; resto--; }
    return inteiras;
  }
}

/**
 * O resultado do encaixe.
 * @typedef {object} Encaixe
 * @property {LargurasNaTela} larguras as das colunas à vista, a elástica inclusive.
 * @property {boolean} estreita a janela não cabia as larguras: as colunas encolheram, sem gravar.
 */

/**
 * As larguras na tela para uma tabela de `largura` px: a do usuário, ou a
 * padrão, presa à mínima; o que sobra é da elástica. Sem caber, a elástica
 * vai à mínima e as outras encolhem na proporção até as mínimas (LM4), sem
 * mudar o que está guardado.
 * @param {ModeloDasLarguras} modelo
 * @param {LargurasDoUsuario} usuario
 * @param {number} largura a da tabela, em px.
 * @param {readonly string[]} [escondidas] ids das colunas fora da tela agora.
 * @returns {Encaixe}
 */
export function encaixar(modelo, usuario, largura, escondidas) {
  const colunas = aVista(modelo, escondidas);
  const elastica = colunas.find((c) => c.elastica);
  const comuns = colunas.filter((c) => !c.elastica && !c.fixa);
  const fixas = colunas.filter((c) => c.fixa).reduce((a, c) => a + c.padrao, 0);
  const minimaDaElastica = elastica ? elastica.minima : 0;
  const espaco = Math.max(0, Math.floor(largura) - fixas - minimaDaElastica);
  const desejadas = comuns.map((c) => {
    const u = usuario[c.id];
    return Math.max(c.minima, numero(u) ? Math.round(u) : c.padrao);
  });
  const soma = desejadas.reduce((a, b) => a + b, 0);
  const estreita = soma > espaco;
  const finais = estreita ? encolherNaProporcao(comuns, desejadas, espaco) : desejadas;
  /** @type {Record<string, number>} */
  const larguras = {};
  let usadas = fixas;
  for (const c of colunas) {
    if (c.fixa) larguras[c.id] = c.padrao;
  }
  comuns.forEach((c, i) => { larguras[c.id] = finais[i]; usadas += finais[i]; });
  if (elastica) larguras[elastica.id] = Math.max(minimaDaElastica, Math.floor(largura) - usadas);
  return { larguras: ordenar(colunas, larguras), estreita };
}

/**
 * @param {readonly Coluna[]} colunas
 * @param {Record<string, number>} larguras
 * @returns {LargurasNaTela}
 */
function ordenar(colunas, larguras) {
  /** @type {Record<string, number>} */
  const saida = {};
  for (const c of colunas) if (c.id in larguras) saida[c.id] = larguras[c.id];
  return Object.freeze(saida);
}

/**
 * Os limites de uma coluna agora, para o arrasto, o Home, o End e o
 * `aria-valuemin`/`aria-valuemax`. Coluna comum: da mínima até a tabela
 * menos as atuais das outras e a mínima da elástica (travar). Elástica: da
 * mínima dela até a tabela menos as atuais à esquerda e as mínimas à
 * direita. Fixa ou fora da tela: a largura dela.
 * @param {ModeloDasLarguras} modelo
 * @param {LargurasNaTela} naTela as do `encaixar`.
 * @param {string} id
 * @param {number} largura a da tabela.
 * @param {readonly string[]} [escondidas]
 * @returns {{ minima: number, maxima: number }}
 */
export function limitesDaColuna(modelo, naTela, id, largura, escondidas) {
  const colunas = aVista(modelo, escondidas);
  const i = colunas.findIndex((c) => c.id === id);
  if (i < 0) return { minima: 0, maxima: 0 };
  const c = colunas[i];
  const agora = naTela[id] ?? c.padrao;
  if (c.fixa) return { minima: agora, maxima: agora };
  const total = Math.floor(largura);
  if (c.elastica) {
    let ocupado = 0;
    colunas.forEach((o, j) => {
      if (j === i) return;
      if (o.fixa || j < i) ocupado += naTela[o.id] ?? o.padrao;
      else ocupado += o.minima;
    });
    const temQuemCeda = colunas.some((o, j) => j > i && !o.fixa);
    if (!temQuemCeda) return { minima: agora, maxima: agora };
    return { minima: c.minima, maxima: Math.max(agora, c.minima, total - ocupado) };
  }
  let ocupado = 0;
  for (const o of colunas) {
    if (o.id === id) continue;
    ocupado += o.elastica ? o.minima : (naTela[o.id] ?? o.padrao);
  }
  return { minima: c.minima, maxima: Math.max(c.minima, agora, total - ocupado) };
}

/**
 * O teto absoluto de uma coluna, o da leitura: a tabela menos as mínimas
 * das outras (LM1).
 * @param {ModeloDasLarguras} modelo
 * @param {string} id
 * @param {number} largura
 * @param {readonly string[]} [escondidas]
 * @returns {number}
 */
export function maximaAbsoluta(modelo, id, largura, escondidas) {
  const colunas = aVista(modelo, escondidas);
  const c = colunas.find((o) => o.id === id);
  if (!c) return 0;
  const outras = colunas.filter((o) => o.id !== id).reduce((a, o) => a + o.minima, 0);
  return Math.max(c.minima, Math.floor(largura) - outras);
}

/**
 * As larguras na tela depois de levar a coluna `id` a `alvo` px, presas aos
 * limites. Coluna comum: só ela e a elástica mudam. Elástica: alargar tira
 * das colunas à direita, a mais próxima primeiro, até a mínima de cada uma;
 * estreitar dá a sobra à vizinha da direita.
 * @param {ModeloDasLarguras} modelo
 * @param {LargurasNaTela} naTela as de antes (as do `encaixar`).
 * @param {string} id
 * @param {number} alvo
 * @param {number} largura a da tabela.
 * @param {readonly string[]} [escondidas]
 * @returns {LargurasNaTela}
 */
export function redimensionar(modelo, naTela, id, alvo, largura, escondidas) {
  const colunas = aVista(modelo, escondidas);
  const i = colunas.findIndex((c) => c.id === id);
  if (i < 0 || colunas[i].fixa || !numero(alvo)) return naTela;
  const c = colunas[i];
  const { minima, maxima } = limitesDaColuna(modelo, naTela, id, largura, escondidas);
  const novo = Math.round(Math.min(maxima, Math.max(minima, alvo)));
  /** @type {Record<string, number>} */
  const saida = { ...naTela };
  const agora = naTela[id] ?? c.padrao;
  if (!c.elastica) {
    const elastica = colunas.find((o) => o.elastica);
    saida[id] = novo;
    if (elastica) saida[elastica.id] = (naTela[elastica.id] ?? elastica.minima) - (novo - agora);
    return ordenar(colunas, saida);
  }
  const direita = colunas.slice(i + 1).filter((o) => !o.fixa);
  let delta = novo - agora;
  if (delta > 0) {
    for (const o of direita) {
      if (delta <= 0) break;
      const dela = saida[o.id] ?? o.padrao;
      const tira = Math.min(delta, Math.max(0, dela - o.minima));
      saida[o.id] = dela - tira;
      delta -= tira;
    }
    saida[id] = novo - delta;
  } else if (delta < 0 && direita.length) {
    const vizinha = direita[0];
    saida[vizinha.id] = (saida[vizinha.id] ?? vizinha.padrao) - delta;
    saida[id] = novo;
  }
  return ordenar(colunas, saida);
}

/**
 * O que gravar depois de um gesto (soltar a divisa, uma tecla): as colunas
 * que o gesto mudou, com a largura da tela; com a janela estreita, todas as
 * comuns à vista, para nada pular. A elástica e as fixas nunca se gravam; a
 * largura igual à padrão sai (é a padrão). As guardadas das colunas fora da
 * tela ficam.
 * @param {ModeloDasLarguras} modelo
 * @param {LargurasDoUsuario} usuario as guardadas antes.
 * @param {LargurasNaTela} antes as da tela antes do gesto.
 * @param {LargurasNaTela} depois as da tela depois.
 * @param {boolean} estreita o `estreita` do `encaixar` de antes do gesto.
 * @returns {LargurasDoUsuario}
 */
export function largurasDoGesto(modelo, usuario, antes, depois, estreita) {
  /** @type {Record<string, number>} */
  const saida = { ...usuario };
  let mudou = false;
  for (const c of modelo) {
    if (c.elastica || c.fixa || !(c.id in depois)) continue;
    if (depois[c.id] !== antes[c.id]) mudou = true;
  }
  if (!mudou) return usuario;
  for (const c of modelo) {
    if (c.elastica || c.fixa || !(c.id in depois)) continue;
    if (!estreita && depois[c.id] === antes[c.id]) continue;
    if (depois[c.id] === c.padrao) delete saida[c.id];
    else saida[c.id] = depois[c.id];
  }
  return Object.freeze(saida);
}

/**
 * A volta à padrão pela divisa (duplo clique, duplo toque ou Enter; LM7): a
 * da coluna apaga a entrada dela; a da elástica volta a tabela inteira.
 * @param {ModeloDasLarguras} modelo
 * @param {LargurasDoUsuario} usuario
 * @param {string} id
 * @returns {{ larguras: LargurasDoUsuario, tabelaInteira: boolean }}
 */
export function voltarAPadrao(modelo, usuario, id) {
  const c = modelo.find((o) => o.id === id);
  if (!c || c.fixa) return { larguras: usuario, tabelaInteira: false };
  if (c.elastica) return { larguras: Object.freeze({}), tabelaInteira: true };
  if (!(id in usuario)) return { larguras: usuario, tabelaInteira: false };
  /** @type {Record<string, number>} */
  const saida = { ...usuario };
  delete saida[id];
  return { larguras: Object.freeze(saida), tabelaInteira: false };
}

/**
 * Alguma largura mudou? É o que mostra o botão "Larguras padrão" na linha
 * da contagem (LM7). Conta só coluna do modelo, comum, com largura diferente
 * da padrão.
 * @param {ModeloDasLarguras} modelo
 * @param {LargurasDoUsuario} usuario
 * @returns {boolean}
 */
export function largurasMudaram(modelo, usuario) {
  return modelo.some((c) => !c.elastica && !c.fixa && numero(usuario[c.id]) && usuario[c.id] !== c.padrao);
}

/**
 * Um retrato das larguras para o Desfazer do Toast "Larguras padrão.":
 * guarda antes de voltar, e grava o retrato ao desfazer.
 * @param {LargurasDoUsuario} usuario
 * @returns {LargurasDoUsuario}
 */
export function retratoDasLarguras(usuario) {
  return Object.freeze({ ...usuario });
}

/**
 * Tem divisa? Não: a coluna fixa, a última à vista (a borda da tabela) e a
 * elástica sem coluna comum à direita (não teria de onde tirar).
 * @param {ModeloDasLarguras} modelo
 * @param {string} id
 * @param {readonly string[]} [escondidas]
 * @returns {boolean}
 */
export function temDivisa(modelo, id, escondidas) {
  const colunas = aVista(modelo, escondidas);
  const i = colunas.findIndex((c) => c.id === id);
  if (i < 0 || i === colunas.length - 1) return false;
  const c = colunas[i];
  if (c.fixa) return false;
  if (c.elastica) return colunas.slice(i + 1).some((o) => !o.fixa);
  return true;
}

/**
 * O que uma tecla faz na divisa (LM9).
 * @typedef {{ tipo: "passo", delta: number } | { tipo: "minima" } | { tipo: "maxima" } | { tipo: "padrao" }} AcaoDaTecla
 */

/**
 * ← e → mudam 16px (com Shift, 64); Home vai à mínima, End à máxima, Enter
 * volta à padrão. Outra tecla, ou com Ctrl, Alt ou Meta: `null` (fica com o
 * navegador).
 * @param {{ key: string, shiftKey?: boolean, ctrlKey?: boolean, altKey?: boolean, metaKey?: boolean }} tecla
 * @returns {AcaoDaTecla | null}
 */
export function acaoDaTecla(tecla) {
  if (tecla.ctrlKey || tecla.altKey || tecla.metaKey) return null;
  const passo = tecla.shiftKey ? PASSO_LONGO : PASSO;
  switch (tecla.key) {
    case "ArrowLeft": return { tipo: "passo", delta: -passo };
    case "ArrowRight": return { tipo: "passo", delta: passo };
    case "Home": return { tipo: "minima" };
    case "End": return { tipo: "maxima" };
    case "Enter": return tecla.shiftKey ? null : { tipo: "padrao" };
    default: return null;
  }
}

// ---------- memória ----------

/**
 * O que se usa do `localStorage`.
 * @typedef {object} ArmazenamentoDasLarguras
 * @property {(chave: string) => string | null} getItem
 * @property {(chave: string, valor: string) => void} setItem
 * @property {(chave: string) => void} [removeItem]
 */

/**
 * `ov-larguras:<app>:<tabela>` (LM8). Uma chave por tabela: as visões do
 * mesmo assunto compartilham pelo id da coluna; tabelas diferentes ganham
 * nome próprio. App e tabela sem `:` nem espaço.
 * @param {string} app
 * @param {string} tabela
 * @returns {string}
 */
export function chaveDasLarguras(app, tabela) {
  for (const parte of [app, tabela]) {
    if (typeof parte !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(parte)) throw new Error(`larguras: nome inválido na chave: ${String(parte)}`);
  }
  return `${PREFIXO}:${app}:${tabela}`;
}

/**
 * Lê o texto guardado, filtrado: id desconhecido, da elástica ou de coluna
 * fixa é ignorado; o valor fica preso entre a mínima e a máxima absoluta
 * (com `largura`; sem ela, só a mínima); JSON inválido ou outra `v` é "sem
 * larguras" (`{}`).
 * @param {string | null | undefined} texto
 * @param {ModeloDasLarguras} modelo
 * @param {number} [largura] a da tabela, para o teto.
 * @returns {LargurasDoUsuario}
 */
export function filtrarLarguras(texto, modelo, largura) {
  if (typeof texto !== "string") return Object.freeze({});
  /** @type {unknown} */
  let valor;
  try {
    valor = JSON.parse(texto);
  } catch {
    return Object.freeze({});
  }
  if (!valor || typeof valor !== "object" || /** @type {{v?: unknown}} */ (valor).v !== VERSAO_DAS_LARGURAS) return Object.freeze({});
  const colunas = /** @type {{colunas?: unknown}} */ (valor).colunas;
  if (!colunas || typeof colunas !== "object" || Array.isArray(colunas)) return Object.freeze({});
  /** @type {Record<string, number>} */
  const saida = {};
  for (const c of modelo) {
    if (c.elastica || c.fixa || !Object.prototype.hasOwnProperty.call(colunas, c.id)) continue;
    const px = /** @type {Record<string, unknown>} */ (colunas)[c.id];
    if (!numero(px)) continue;
    let v = Math.max(c.minima, Math.round(px));
    if (numero(largura)) v = Math.min(v, maximaAbsoluta(modelo, c.id, largura));
    saida[c.id] = v;
  }
  return Object.freeze(saida);
}

/**
 * As larguras guardadas no aparelho; sem armazenamento, bloqueado, ausente
 * ou inválido, `{}`.
 * @param {ArmazenamentoDasLarguras | null | undefined} storage
 * @param {string} chave a do `chaveDasLarguras`.
 * @param {ModeloDasLarguras} modelo
 * @param {number} [largura]
 * @returns {LargurasDoUsuario}
 */
export function lerLarguras(storage, chave, modelo, largura) {
  try {
    return filtrarLarguras(storage?.getItem(chave), modelo, largura);
  } catch {
    return Object.freeze({});
  }
}

/**
 * Guarda as larguras; devolve se conseguiu (bloqueado, vale só na página).
 * Sem nenhuma, apaga a chave (ou grava `colunas` vazio, sem `removeItem`).
 * @param {ArmazenamentoDasLarguras | null | undefined} storage
 * @param {string} chave
 * @param {LargurasDoUsuario} usuario
 * @returns {boolean}
 */
export function gravarLarguras(storage, chave, usuario) {
  if (!storage) return false;
  try {
    /** @type {Record<string, number>} */
    const colunas = {};
    for (const [id, px] of Object.entries(usuario)) if (numero(px)) colunas[id] = Math.round(px);
    if (Object.keys(colunas).length === 0 && typeof storage.removeItem === "function") storage.removeItem(chave);
    else storage.setItem(chave, JSON.stringify({ v: VERSAO_DAS_LARGURAS, colunas }));
    return true;
  } catch {
    return false;
  }
}

/**
 * O que se usa do evento `storage`.
 * @typedef {object} EventoDasLarguras
 * @property {string | null} key `null` quando a outra aba limpou o armazenamento.
 * @property {string | null} newValue
 */

/**
 * O que se usa da `window`.
 * @typedef {object} JanelaDasLarguras
 * @property {(tipo: "storage", ouvinte: (evento: EventoDasLarguras) => void) => void} addEventListener
 * @property {(tipo: "storage", ouvinte: (evento: EventoDasLarguras) => void) => void} removeEventListener
 */

/**
 * Avisa quando outra aba muda as larguras desta tabela, já filtradas.
 * Devolve quem para de ouvir.
 * @param {JanelaDasLarguras | null | undefined} janela
 * @param {string} chave
 * @param {ModeloDasLarguras} modelo
 * @param {(larguras: LargurasDoUsuario) => void} callback
 * @returns {() => void}
 */
export function ouvirLarguras(janela, chave, modelo, callback) {
  if (!janela) return () => {};
  /** @param {EventoDasLarguras} evento */
  const ouvinte = (evento) => {
    if (evento.key !== chave && evento.key !== null) return;
    callback(filtrarLarguras(evento.newValue, modelo));
  };
  janela.addEventListener("storage", ouvinte);
  return () => janela.removeEventListener("storage", ouvinte);
}
