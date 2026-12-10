/**
 * A paginação da suíte (`componentes.md`, Tabela, "Paginação", 09/12,
 * opção B; v3.35.0): a conta que os três apps fariam cada um a seu modo — a
 * faixa à vista ("1–25 de 2.847 itens"), o "Página N de M" (e o "N de M" do
 * celular), o destino de cada botão (nenhum quando não há para onde ir:
 * o botão fica `disabled`) e se a paginação aparece (só com mais de uma
 * página). E, ao trocar de página, levar ao topo da lista com o foco nela.
 *
 * As regras:
 * - 25 por página, sem seletor (outro número só com motivo da tela);
 * - a página vem do estado do app, nunca da URL: filtro e busca recomeçam
 *   da primeira (o app volta a 1 quando eles mudam);
 * - a página pedida fora do intervalo vira a mais próxima (o total encolheu
 *   depois de uma exclusão, por exemplo): o app guarda a `pagina` devolvida;
 * - os números em pt-BR, com o ponto do milhar; a faixa com o travessão
 *   curto (–), sem espaço ("26 de 26 itens" quando a página tem um item só);
 *   plural certo ("1 item", "0 itens").
 *
 * Sem DOM obrigatório: `paginacao` é conta pura; `levarAoTopoDaLista`
 * recebe o elemento da lista e usa a janela dele.
 */

export const POR_PAGINA = 25;

const NUMERO = new Intl.NumberFormat("pt-BR");

/**
 * @typedef {object} Paginacao
 * @property {number} pagina A página à vista, já dentro do intervalo (1 a `paginas`).
 * @property {number} paginas Quantas páginas (1 quando não há item).
 * @property {number} inicio O primeiro item à vista, contado de 1 (0 sem item).
 * @property {number} fim O último item à vista (0 sem item).
 * @property {boolean} visivel Só com mais de uma página.
 * @property {number | null} primeira Destino do "Primeira página"; null desativa.
 * @property {number | null} anterior Destino do "Página anterior"; null desativa.
 * @property {number | null} proxima Destino do "Próxima página"; null desativa.
 * @property {number | null} ultima Destino do "Última página"; null desativa.
 * @property {string} faixa "1–25 de 2.847 itens".
 * @property {string} faixaCurta "1–25 de 2.847": a faixa sem o nome do item, que
 *   no celular sai da vista (o esboço da opção B; o nome vai num
 *   `.ov-paginacao-palavra`).
 * @property {string} nomeDoItem "itens" (ou "item"), no plural certo.
 * @property {string} rotulo "Página 1 de 114".
 * @property {string} rotuloCurto "1 de 114" (o do celular; o CSS já esconde a palavra).
 */

/**
 * @param {object} opcoes
 * @param {number} opcoes.total Quantos itens a lista tem (depois do filtro e da busca).
 * @param {number} [opcoes.pagina] A página pedida, contada de 1. Padrão 1.
 * @param {number} [opcoes.porPagina] Padrão 25.
 * @param {[string, string]} [opcoes.nome] Singular e plural do item. Padrão ["item", "itens"].
 * @returns {Paginacao}
 */
export function paginacao({ total, pagina = 1, porPagina = POR_PAGINA, nome = ["item", "itens"] }) {
  const n = Math.max(0, Math.floor(Number(total) || 0));
  const por = Math.max(1, Math.floor(Number(porPagina) || POR_PAGINA));
  const paginas = Math.max(1, Math.ceil(n / por));
  const pedida = Math.floor(Number(pagina) || 1);
  const atual = Math.min(paginas, Math.max(1, pedida));
  const inicio = n === 0 ? 0 : (atual - 1) * por + 1;
  const fim = Math.min(n, atual * por);
  const nomeDoItem = n === 1 ? nome[0] : nome[1];
  const vista = inicio === fim ? NUMERO.format(fim) : `${NUMERO.format(inicio)}–${NUMERO.format(fim)}`;
  const faixaCurta = n === 0 ? NUMERO.format(n) : `${vista} de ${NUMERO.format(n)}`;
  const rotuloCurto = `${NUMERO.format(atual)} de ${NUMERO.format(paginas)}`;
  return {
    pagina: atual,
    paginas,
    inicio,
    fim,
    visivel: paginas > 1,
    primeira: atual > 1 ? 1 : null,
    anterior: atual > 1 ? atual - 1 : null,
    proxima: atual < paginas ? atual + 1 : null,
    ultima: atual < paginas ? paginas : null,
    faixa: `${faixaCurta} ${nomeDoItem}`,
    faixaCurta,
    nomeDoItem,
    rotulo: `Página ${rotuloCurto}`,
    rotuloCurto,
  };
}

/**
 * Depois de trocar de página (com a lista nova já na tela): o foco vai à
 * lista e, se o topo dela ficou acima da vista (a pessoa clicou embaixo),
 * a janela sobe até ele, abaixo da barra superior (`--ov-barra-superior`)
 * com 16px de folga. Sem animação. A lista ganha `tabindex="-1"` se não
 * tiver (recebe foco pelo script, não pelo Tab). Sem elemento, nada.
 * @param {HTMLElement | null | undefined} lista O contêiner da lista (o cartão, ou a tabela).
 */
export function levarAoTopoDaLista(lista) {
  if (!lista) return;
  const janela = lista.ownerDocument?.defaultView;
  if (!lista.hasAttribute("tabindex")) lista.setAttribute("tabindex", "-1");
  lista.focus({ preventScroll: true });
  if (!janela) return;
  const barra = parseFloat(janela.getComputedStyle(lista).getPropertyValue("--ov-barra-superior")) || 0;
  const margem = barra + 16;
  const topo = lista.getBoundingClientRect().top;
  if (topo < margem) janela.scrollBy({ top: topo - margem, left: 0, behavior: "instant" });
}
