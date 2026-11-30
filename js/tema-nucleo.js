/**
 * O tema da suíte (D9, decidido em 12/10; v3.26.0, MC17): a chave `ov-tema`
 * do `localStorage`, com `"claro"` ou `"escuro"`; ausente = segue o sistema.
 * É a mesma chave em todos os apps da mesma origem. Sem DOM: o
 * armazenamento e a preferência do sistema vêm de quem chama.
 *
 * Era `src/lib/tema.js` no Paradas e `src/lib/tema.ts` na Bordo, iguais
 * tirando a chave antiga e o mapa dos valores dela. A migração recebe os
 * dois por parâmetro, e também quais valores antigos migram:
 * - Paradas: a chave antiga dele (`CHAVE_TEMA_ANTIGA`, em `src/lib/espaco.js`),
 *   `light` → `claro`, `dark` → `escuro`;
 * - Bordo: `tema`, os valores já eram `claro` e `escuro`;
 * - Materiais (MC6): `bp-tema`, só o `claro` migra (o `escuro` gravado pode
 *   ser só o padrão antigo, não uma escolha).
 *
 * As regras da migração:
 * - só grava o `ov-tema` se ele não tiver um tema válido (o da suíte vence);
 * - a chave antiga é apagada sempre que existe, migrando ou não;
 * - toda leitura e escrita em `try/catch`: armazenamento bloqueado (aba
 *   anônima, cota, política) dá `null` e segue o sistema.
 *
 * Desde a v3.32.0, sem preferência guardada e sem preferência do sistema o
 * tema é o escuro (`temaDoSistema` e `temaEfetivo`), e a gravação devolve se
 * gravou.
 */

export const CHAVE_TEMA = "ov-tema";

/** @typedef {"claro" | "escuro"} Tema */
/** @typedef {Tema | null} PreferenciaTema */

/**
 * O que se usa do `localStorage`.
 * @typedef {object} ArmazenamentoDoTema
 * @property {(chave: string) => string | null} getItem
 * @property {(chave: string, valor: string) => void} setItem
 * @property {(chave: string) => void} removeItem
 */

/**
 * A chave antiga de um app e como ela vira `ov-tema`.
 * @typedef {object} MigracaoDoTema
 * @property {string} chave a chave antiga
 * @property {Record<string, Tema>} mapa valor antigo → tema da suíte
 * @property {readonly string[]} [migram] quais valores antigos migram; sem
 *   ele, todos os do `mapa`
 */

/**
 * @param {unknown} valor
 * @returns {valor is Tema}
 */
export const ehTema = (valor) => valor === "claro" || valor === "escuro";

/**
 * Migra a chave antiga, uma vez: grava o `ov-tema` só se ele não tiver um
 * tema válido e o valor antigo estiver em `migram` e no `mapa`; depois
 * apaga a antiga, sempre. Bloqueado, nada.
 * @param {ArmazenamentoDoTema | null | undefined} storage
 * @param {MigracaoDoTema} migracao
 * @returns {void}
 */
export function migrarTemaAntigo(storage, migracao) {
  try {
    const antiga = storage?.getItem(migracao.chave);
    if (antiga === null || antiga === undefined) return;
    const migram = migracao.migram ?? Object.keys(migracao.mapa);
    const migrado = migram.includes(antiga) && Object.prototype.hasOwnProperty.call(migracao.mapa, antiga) ? migracao.mapa[antiga] : null;
    if (ehTema(migrado) && !ehTema(storage?.getItem(CHAVE_TEMA))) storage?.setItem(CHAVE_TEMA, migrado);
    storage?.removeItem(migracao.chave);
  } catch {
    /* armazenamento bloqueado: a antiga fica, e o tema segue o sistema */
  }
}

/**
 * A preferência guardada: `"claro"`, `"escuro"` ou `null` (segue o sistema).
 * Com `migracao`, migra a chave antiga antes de ler.
 * @param {ArmazenamentoDoTema | null | undefined} storage
 * @param {MigracaoDoTema} [migracao]
 * @returns {PreferenciaTema}
 */
export function lerPreferenciaTema(storage, migracao) {
  if (migracao) migrarTemaAntigo(storage, migracao);
  try {
    const valor = storage?.getItem(CHAVE_TEMA);
    return ehTema(valor) ? valor : null;
  } catch {
    return null;
  }
}

/**
 * Grava a escolha; `null` (ou qualquer outro valor) volta a seguir o
 * sistema e apaga a chave. Devolve se gravou (v3.32.0): `false` com o
 * armazenamento ausente ou bloqueado, e aí a escolha vale só enquanto a aba
 * estiver aberta, se o app a guardar na memória. Nunca lança.
 * @param {ArmazenamentoDoTema | null | undefined} storage
 * @param {PreferenciaTema} preferencia
 * @returns {boolean}
 */
export function gravarPreferenciaTema(storage, preferencia) {
  if (!storage) return false;
  try {
    if (ehTema(preferencia)) storage.setItem(CHAVE_TEMA, preferencia);
    else storage.removeItem(CHAVE_TEMA);
    return true;
  } catch {
    /* modo privativo, cota, política */
    return false;
  }
}

/** A consulta do sistema escuro. */
export const CONSULTA_ESCURO = "(prefers-color-scheme: dark)";
/** A consulta do sistema claro. */
export const CONSULTA_CLARO = "(prefers-color-scheme: light)";

/**
 * O que se usa da janela: só o `matchMedia`, chamado como método (o do
 * navegador lança se for chamado solto).
 * @typedef {object} JanelaDoTema
 * @property {(consulta: string) => { matches: boolean }} [matchMedia]
 */

/**
 * O tema do sistema (v3.32.0): `"escuro"`, `"claro"` ou `null` quando o
 * sistema não diz (navegador sem `matchMedia`, sem suporte a
 * `prefers-color-scheme`, ou `no-preference`). Lê as duas consultas, porque
 * o `false` de uma só não separa o claro do "sem preferência". Passe a
 * janela (`window`), não o `matchMedia` solto.
 * @param {JanelaDoTema | null | undefined} janela
 * @returns {PreferenciaTema}
 */
export function temaDoSistema(janela) {
  try {
    if (typeof janela?.matchMedia !== "function") return null;
    if (janela.matchMedia(CONSULTA_ESCURO)?.matches) return "escuro";
    if (janela.matchMedia(CONSULTA_CLARO)?.matches) return "claro";
  } catch {
    /* matchMedia que falha: o sistema não disse nada */
  }
  return null;
}

/**
 * O tema que vale: o escolhido; senão, o do sistema; e, sem preferência
 * nenhuma, o **escuro** (o livro: "tema escuro por padrão").
 *
 * `sistema` é o `temaDoSistema(window)` (`"claro"`, `"escuro"` ou `null`).
 * A forma de antes da v3.32.0, um booleano (o
 * `matchMedia("(prefers-color-scheme: dark)").matches`), continua valendo
 * igual: `true` é escuro e `false` é claro; ela não sabe dizer "sem
 * preferência", e por isso cai no claro. Sem o segundo argumento, escuro.
 * @param {PreferenciaTema | undefined} preferencia
 * @param {PreferenciaTema | boolean | undefined} [sistema]
 * @returns {Tema}
 */
export function temaEfetivo(preferencia, sistema) {
  if (ehTema(preferencia)) return preferencia;
  if (ehTema(sistema)) return sistema;
  return sistema === false ? "claro" : "escuro";
}
