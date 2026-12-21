/**
 * O ligador de DOM da divisa das larguras móveis (v3.43.0; implementacao.md,
 * LM10 (b)): recebe o elemento da divisa (`.ov-divisa`, irmão do
 * `button.ov-ordenar` no `th`) e as opções, trata o ponteiro, o duplo
 * clique ou duplo toque, o teclado e o ARIA, e chama o app de volta com as
 * larguras. As contas são do `larguras-nucleo.js`; o app desenha o `th` e a
 * divisa, mede a tabela e aplica as larguras (a `--ov-largura-coluna` no
 * `style` de cada `th`). Sem framework.
 *
 * As regras:
 * - o ponteiro: `pointerdown` com o botão principal (ou o dedo) captura o
 *   ponteiro (`setPointerCapture`); o arrasto começa depois de 4px, chama
 *   `aplicar` a cada movimento e grava só ao soltar (`gravar`), nunca a
 *   cada movimento. `pointercancel` desfaz o arrasto. O `touch-action: none`
 *   é do CSS, só na divisa;
 * - arrastar e clicar na divisa não ordenam: o `click` dela não sobe ao
 *   `th`, e o `pointerdown` não vira seleção de texto;
 * - dois toques (ou cliques) sem arrasto em até 500ms voltam a coluna à
 *   padrão (a da elástica, a tabela inteira). Não depende do `dblclick`,
 *   que o toque não dá sempre (LM7: medir no iPad);
 * - o teclado (LM9): ← → 16px, Shift 64, Home à mínima, End à máxima,
 *   Enter à padrão; grava a cada tecla;
 * - o ARIA (padrão *window splitter*): `role="separator"`,
 *   `aria-orientation="vertical"`, `tabindex="0"`, `aria-label` "Largura da
 *   coluna <rótulo>", `aria-valuenow`, `aria-valuemin` e `aria-valuemax` em
 *   px e `aria-valuetext` "<n> pixels". Sem região viva: o leitor anuncia o
 *   valor do separador.
 */

import { acaoDaTecla, encaixar, largurasDoGesto, limitesDaColuna, redimensionar, voltarAPadrao } from "./larguras-nucleo.js";

/** O arrasto começa depois de tantos px: abaixo, é toque ou clique. */
export const FOLGA_DO_ARRASTO = 4;
/** Dois toques ou cliques em até tantos ms voltam à padrão. */
export const INTERVALO_DO_DUPLO = 500;

/**
 * @typedef {import("./larguras-nucleo.js").ModeloDasLarguras} ModeloDasLarguras
 * @typedef {import("./larguras-nucleo.js").LargurasDoUsuario} LargurasDoUsuario
 * @typedef {import("./larguras-nucleo.js").LargurasNaTela} LargurasNaTela
 */

/**
 * O que se usa do elemento da divisa.
 * @typedef {object} ElementoDaDivisa
 * @property {(nome: string, valor: string) => void} setAttribute
 * @property {(nome: string) => void} removeAttribute
 * @property {(tipo: string, ouvinte: (evento: any) => void) => void} addEventListener
 * @property {(tipo: string, ouvinte: (evento: any) => void) => void} removeEventListener
 * @property {(id: number) => void} [setPointerCapture]
 * @property {(id: number) => void} [releasePointerCapture]
 * @property {(id: number) => boolean} [hasPointerCapture]
 */

/**
 * @typedef {object} OpcoesDaDivisa
 * @property {string} id o da coluna no modelo.
 * @property {string} rotulo o do cabeçalho, para o `aria-label`.
 * @property {ModeloDasLarguras} modelo
 * @property {() => { largura: number, escondidas?: readonly string[] }} medir a largura da tabela agora e as colunas fora da tela.
 * @property {() => LargurasDoUsuario} usuario as larguras do usuário agora (o estado do app).
 * @property {(naTela: LargurasNaTela) => void} aplicar põe as larguras na tela, durante o arrasto.
 * @property {(usuario: LargurasDoUsuario) => void} gravar as larguras do usuário depois do gesto: o app guarda (`gravarLarguras`) e aplica.
 * @property {(volta: { larguras: LargurasDoUsuario, tabelaInteira: boolean }) => void} [padrao] a volta à padrão; sem ela, `gravar(volta.larguras)`.
 */

/**
 * Liga a divisa. Devolve `atualizar` (o app chama quando a largura da
 * tabela ou as larguras mudam por fora) e `desligar`.
 * @param {ElementoDaDivisa} divisa
 * @param {OpcoesDaDivisa} opcoes
 * @returns {{ atualizar: () => void, desligar: () => void }}
 */
export function ligarDivisa(divisa, opcoes) {
  const { id, modelo } = opcoes;
  divisa.setAttribute("role", "separator");
  divisa.setAttribute("aria-orientation", "vertical");
  divisa.setAttribute("tabindex", "0");
  divisa.setAttribute("aria-label", `Largura da coluna ${opcoes.rotulo}`);

  const situacao = () => {
    const { largura, escondidas } = opcoes.medir();
    const usuario = opcoes.usuario();
    const encaixe = encaixar(modelo, usuario, largura, escondidas);
    return { largura, escondidas, usuario, ...encaixe };
  };

  /** @param {LargurasNaTela} naTela @param {number} largura @param {readonly string[] | undefined} escondidas */
  const marcar = (naTela, largura, escondidas) => {
    const { minima, maxima } = limitesDaColuna(modelo, naTela, id, largura, escondidas);
    const agora = naTela[id] ?? minima;
    divisa.setAttribute("aria-valuenow", String(agora));
    divisa.setAttribute("aria-valuemin", String(minima));
    divisa.setAttribute("aria-valuemax", String(maxima));
    divisa.setAttribute("aria-valuetext", `${agora} pixels`);
  };

  const atualizar = () => {
    const s = situacao();
    marcar(s.larguras, s.largura, s.escondidas);
  };

  const aPadrao = () => {
    const volta = voltarAPadrao(modelo, opcoes.usuario(), id);
    if (opcoes.padrao) opcoes.padrao(volta);
    else opcoes.gravar(volta.larguras);
    atualizar();
  };

  /** @type {null | { ponteiro: number, x: number, inicio: ReturnType<typeof situacao>, depois: LargurasNaTela, arrastando: boolean }} */
  let gesto = null;
  let ultimoToque = -Infinity;

  /** @param {any} e */
  const aoApertar = (e) => {
    if (gesto) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.preventDefault();
    const inicio = situacao();
    gesto = { ponteiro: e.pointerId, x: e.clientX, inicio, depois: inicio.larguras, arrastando: false };
    try { divisa.setPointerCapture?.(e.pointerId); } catch { /* sem captura, o arrasto segue enquanto o ponteiro estiver na divisa */ }
  };

  /** @param {any} e */
  const aoMover = (e) => {
    if (!gesto || e.pointerId !== gesto.ponteiro) return;
    const dx = e.clientX - gesto.x;
    if (!gesto.arrastando && Math.abs(dx) < FOLGA_DO_ARRASTO) return;
    if (!gesto.arrastando) { gesto.arrastando = true; divisa.setAttribute("data-arrastando", ""); }
    const { inicio } = gesto;
    gesto.depois = redimensionar(modelo, inicio.larguras, id, (inicio.larguras[id] ?? 0) + dx, inicio.largura, inicio.escondidas);
    opcoes.aplicar(gesto.depois);
    marcar(gesto.depois, inicio.largura, inicio.escondidas);
  };

  const encerrar = () => {
    if (!gesto) return null;
    const g = gesto;
    gesto = null;
    divisa.removeAttribute("data-arrastando");
    try { if (divisa.hasPointerCapture?.(g.ponteiro)) divisa.releasePointerCapture?.(g.ponteiro); } catch { /* já solta */ }
    return g;
  };

  /** @param {any} e */
  const aoSoltar = (e) => {
    if (!gesto || e.pointerId !== gesto.ponteiro) return;
    const g = /** @type {NonNullable<typeof gesto>} */ (encerrar());
    if (g.arrastando) {
      ultimoToque = -Infinity;
      const novo = largurasDoGesto(modelo, g.inicio.usuario, g.inicio.larguras, g.depois, g.inicio.estreita);
      if (novo !== g.inicio.usuario) opcoes.gravar(novo);
      atualizar();
      return;
    }
    const agora = typeof e.timeStamp === "number" ? e.timeStamp : Date.now();
    if (agora - ultimoToque <= INTERVALO_DO_DUPLO) {
      ultimoToque = -Infinity;
      aPadrao();
    } else {
      ultimoToque = agora;
    }
  };

  /** @param {any} e */
  const aoCancelar = (e) => {
    if (!gesto || (e.pointerId !== undefined && e.pointerId !== gesto.ponteiro)) return;
    const g = /** @type {NonNullable<typeof gesto>} */ (encerrar());
    if (g.arrastando) opcoes.aplicar(g.inicio.larguras);
    marcar(g.inicio.larguras, g.inicio.largura, g.inicio.escondidas);
  };

  /** @param {any} e */
  const aoClicar = (e) => {
    e.stopPropagation();
    e.preventDefault();
  };

  /** @param {any} e */
  const aoTeclar = (e) => {
    const acao = acaoDaTecla(e);
    if (!acao) return;
    e.preventDefault();
    e.stopPropagation();
    if (acao.tipo === "padrao") { aPadrao(); return; }
    const s = situacao();
    const { minima, maxima } = limitesDaColuna(modelo, s.larguras, id, s.largura, s.escondidas);
    const agora = s.larguras[id] ?? minima;
    const alvo = acao.tipo === "passo" ? agora + acao.delta : acao.tipo === "minima" ? minima : maxima;
    const depois = redimensionar(modelo, s.larguras, id, alvo, s.largura, s.escondidas);
    const novo = largurasDoGesto(modelo, s.usuario, s.larguras, depois, s.estreita);
    if (novo !== s.usuario) {
      opcoes.aplicar(depois);
      opcoes.gravar(novo);
    }
    marcar(depois, s.largura, s.escondidas);
  };

  /** @type {[string, (e: any) => void][]} */
  const ouvintes = [
    ["pointerdown", aoApertar],
    ["pointermove", aoMover],
    ["pointerup", aoSoltar],
    ["pointercancel", aoCancelar],
    ["lostpointercapture", aoCancelar],
    ["click", aoClicar],
    ["dblclick", aoClicar],
    ["keydown", aoTeclar],
  ];
  for (const [tipo, f] of ouvintes) divisa.addEventListener(tipo, f);
  atualizar();

  return {
    atualizar,
    desligar() {
      encerrar();
      for (const [tipo, f] of ouvintes) divisa.removeEventListener(tipo, f);
    },
  };
}
