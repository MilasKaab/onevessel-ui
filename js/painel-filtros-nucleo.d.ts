/**
 * Os tipos do Painel de filtros (`painel-filtros-nucleo.js`, v3.39.0), para
 * os apps em TypeScript.
 */

/** Os filtros ligados, como o app os lê da URL (e do estado). Um valor por campo. */
export type Filtros = Readonly<Record<string, string | null | undefined>>;

export interface OpcaoDoCampo {
  valor: string;
  rotulo: string;
}

export interface CampoDoPainel<L> {
  /** O nome do parâmetro (o da URL). */
  chave: string;
  /** O rótulo acima do campo: "Local". */
  rotulo: string;
  /** O texto da opção vazia: "Todos os locais". Sem uso no campo de data. */
  vazio?: string;
  /** O começo da etiqueta: "Local é", "De", "Vence em". */
  etiqueta: string;
  /** "escolha" (padrão): select com contagem. "data": campo de data, sem opções, nunca desabilitado. */
  tipo?: "escolha" | "data";
  /** As opções possíveis, na ordem da tela; função quando saem da lista (Fabricante, Setor). */
  opcoes?: readonly OpcaoDoCampo[] | ((linhas: readonly L[]) => readonly OpcaoDoCampo[]);
  /** A linha casa com o valor? É o que conta "(n)". */
  casa?: (linha: L, valor: string) => boolean;
  /** O texto da etiqueta para o valor ligado (a data em dd/mm/aaaa, "até 30 dias"); `null` = ainda não filtra, sem etiqueta. Padrão: o rótulo da opção. */
  valorDaEtiqueta?: (valor: string, filtros: Filtros) => string | null;
}

export interface OpcaoContada extends OpcaoDoCampo {
  /** Quantas linhas casam; `null` quando o campo não tem `casa`. */
  n: number | null;
}

export interface CampoContado<L> extends Omit<CampoDoPainel<L>, "opcoes"> {
  /** As opções que alguma linha usa, com a contagem; a ligada fica mesmo com 0. */
  opcoes: readonly OpcaoContada[];
  /** O valor ligado neste campo, ou `null`. */
  valor: string | null;
  /** Uma opção só, ou nenhuma, e nada ligado nele (PF2). O campo de data nunca. */
  desabilitado: boolean;
}

/** Os campos sobre `linhas` (as da visão aberta, sem os outros filtros nem a busca), na ordem dada. */
export declare function camposDoPainel<L>(
  campos: readonly CampoDoPainel<L>[], linhas: readonly L[], filtros: Filtros,
): CampoContado<L>[];

/** "Convés (1.234)"; sem o número quando `n` é null. */
export declare function textoDaOpcao(opcao: OpcaoContada): string;

export interface Etiqueta {
  chave: string;
  /** "Local é" */
  campo: string;
  /** "Convés" */
  valor: string;
}

/** As etiquetas do que está ligado, na ordem dos campos. O N do botão é quantas são. */
export declare function etiquetasDosFiltros<L>(
  campos: readonly (CampoDoPainel<L> | CampoContado<L>)[], filtros: Filtros,
): Etiqueta[];

/** O resumo da linha da busca. */
export interface ResumoDoPainel {
  etiquetas: Etiqueta[];
  /** O N de "Filtros N"; 0 = só "Filtros". */
  n: number;
  /** "Limpar" aparece (e vale no rodapé da Folha): algum filtro ligado ou busca com texto. */
  podeLimpar: boolean;
}
export declare function resumoDoPainel<L>(
  campos: readonly (CampoDoPainel<L> | CampoContado<L>)[], filtros: Filtros, busca?: string,
): ResumoDoPainel;

/** Os filtros sem um campo; `junto` tira também os que andam com ele (o `vence_ate` com o `vence`). */
export declare function semOFiltro(filtros: Filtros, chave: string, junto?: readonly string[]): Record<string, string>;

/** A marca "mudou na Folha" (D102). */
export interface MarcaDaFolha {
  /** Chamar a cada filtro mudado; só marca com a Folha aberta. */
  filtrou(folhaAberta: boolean): void;
  /** Chamar ao fechar a Folha (qualquer caminho): `true` = regrave os filtros de agora na URL. Zera a marca. */
  fechou(): boolean;
}
export declare function criarMarcaDaFolha(): MarcaDaFolha;
