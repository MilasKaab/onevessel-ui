/**
 * Os tipos da paginação (`paginacao-nucleo.js`, v3.35.0), para os apps em TypeScript.
 */
/** 25 por página, sem seletor. */
export declare const POR_PAGINA: 25;
export interface Paginacao {
  /** A página à vista, já dentro do intervalo (1 a `paginas`). */
  pagina: number;
  /** Quantas páginas (1 quando não há item). */
  paginas: number;
  /** O primeiro item à vista, contado de 1 (0 sem item). */
  inicio: number;
  /** O último item à vista (0 sem item). */
  fim: number;
  /** Só com mais de uma página. */
  visivel: boolean;
  /** Destino do "Primeira página"; null desativa. */
  primeira: number | null;
  /** Destino do "Página anterior"; null desativa. */
  anterior: number | null;
  /** Destino do "Próxima página"; null desativa. */
  proxima: number | null;
  /** Destino do "Última página"; null desativa. */
  ultima: number | null;
  /** "1–25 de 2.847 itens". */
  faixa: string;
  /** "1–25 de 2.847": sem o nome do item, que no celular sai da vista. */
  faixaCurta: string;
  /** "itens" (ou "item"), no plural certo. */
  nomeDoItem: string;
  /** "Página 1 de 114". */
  rotulo: string;
  /** "1 de 114". */
  rotuloCurto: string;
}
export declare function paginacao(opcoes: {
  total: number;
  pagina?: number;
  porPagina?: number;
  nome?: [string, string];
}): Paginacao;
/** Foco na lista e, se o topo dela ficou acima da vista, a janela sobe até ele, abaixo da barra superior. */
export declare function levarAoTopoDaLista(lista: HTMLElement | null | undefined): void;
