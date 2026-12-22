/**
 * Os tipos do núcleo das larguras móveis (`larguras-nucleo.js`, v3.43.0),
 * para os apps em TypeScript.
 */
/** O piso da mínima de toda coluna, em px (LM3). */
export declare const PISO_DA_MINIMA = 64;
/** ← e → mudam 16px; com Shift, 64px (LM9). */
export declare const PASSO = 16;
export declare const PASSO_LONGO = 64;
/** A versão do valor guardado. */
export declare const VERSAO_DAS_LARGURAS = 1;
/** Uma coluna como o app declara. */
export interface ColunaDeclarada {
    /** Estável: nunca muda depois de em uso. */
    id: string;
    /** A largura padrão em px; obrigatória fora da elástica. */
    padrao?: number;
    /** Em px; abaixo de 64 vale 64. */
    minima?: number;
    /** A de texto principal; uma por tabela. */
    elastica?: boolean;
    /** Caixa e ações: a padrão sempre, sem divisa. */
    fixa?: boolean;
}
export interface Coluna {
    readonly id: string;
    /** 0 na elástica. */
    readonly padrao: number;
    readonly minima: number;
    readonly elastica: boolean;
    readonly fixa: boolean;
}
export type ModeloDasLarguras = readonly Coluna[];
/** As larguras do usuário (as guardadas), por id. */
export type LargurasDoUsuario = Readonly<Record<string, number>>;
/** As larguras na tela, por id, a elástica inclusive. */
export type LargurasNaTela = Readonly<Record<string, number>>;
/**
 * O modelo das colunas, na ordem da tabela. Recusa id repetido ou vazio,
 * nenhuma ou mais de uma elástica e coluna comum ou fixa sem padrão.
 */
export declare function modeloDasLarguras(colunas: readonly ColunaDeclarada[]): ModeloDasLarguras;
/** O resultado do encaixe. */
export interface Encaixe {
    /** As das colunas à vista, a elástica inclusive. */
    larguras: LargurasNaTela;
    /** A janela não cabia as larguras: as colunas encolheram, sem gravar. */
    estreita: boolean;
}
/**
 * As larguras na tela para uma tabela de `largura` px: a do usuário, ou a
 * padrão, presa à mínima; o que sobra é da elástica. Sem caber, a elástica
 * vai à mínima e as outras encolhem na proporção até as mínimas (LM4), sem
 * mudar o que está guardado.
 */
export declare function encaixar(modelo: ModeloDasLarguras, usuario: LargurasDoUsuario, largura: number, escondidas?: readonly string[]): Encaixe;
/**
 * Os limites de uma coluna agora (o arrasto, o Home, o End e o
 * `aria-valuemin`/`aria-valuemax`). Comum: da mínima até a tabela menos as
 * atuais das outras e a mínima da elástica (travar). Elástica: da mínima dela
 * até a tabela menos as atuais à esquerda e as mínimas à direita.
 */
export declare function limitesDaColuna(modelo: ModeloDasLarguras, naTela: LargurasNaTela, id: string, largura: number, escondidas?: readonly string[]): {
    minima: number;
    maxima: number;
};
/** O teto absoluto de uma coluna, o da leitura: a tabela menos as mínimas das outras (LM1). */
export declare function maximaAbsoluta(modelo: ModeloDasLarguras, id: string, largura: number, escondidas?: readonly string[]): number;
/**
 * As larguras na tela depois de levar a coluna `id` a `alvo` px, presas aos
 * limites. Comum: só ela e a elástica mudam. Elástica: alargar tira das
 * colunas à direita, a mais próxima primeiro, até a mínima de cada uma;
 * estreitar dá a sobra à vizinha da direita.
 */
export declare function redimensionar(modelo: ModeloDasLarguras, naTela: LargurasNaTela, id: string, alvo: number, largura: number, escondidas?: readonly string[]): LargurasNaTela;
/**
 * O que gravar depois de um gesto: as colunas que o gesto mudou; com a
 * janela estreita, todas as comuns à vista, para nada pular. A elástica e
 * as fixas nunca; a largura igual à padrão sai.
 */
export declare function largurasDoGesto(modelo: ModeloDasLarguras, usuario: LargurasDoUsuario, antes: LargurasNaTela, depois: LargurasNaTela, estreita: boolean): LargurasDoUsuario;
/**
 * A volta à padrão pela divisa (LM7): a da coluna apaga a entrada dela; a da
 * elástica volta a tabela inteira.
 */
export declare function voltarAPadrao(modelo: ModeloDasLarguras, usuario: LargurasDoUsuario, id: string): {
    larguras: LargurasDoUsuario;
    tabelaInteira: boolean;
};
/** Alguma largura mudou? Mostra o botão "Larguras padrão" (LM7). */
export declare function largurasMudaram(modelo: ModeloDasLarguras, usuario: LargurasDoUsuario): boolean;
/** Um retrato das larguras para o Desfazer do Toast "Larguras padrão.". */
export declare function retratoDasLarguras(usuario: LargurasDoUsuario): LargurasDoUsuario;
/** Tem divisa? Não: a fixa, a última à vista e a elástica sem coluna comum à direita. */
export declare function temDivisa(modelo: ModeloDasLarguras, id: string, escondidas?: readonly string[]): boolean;
/** O que uma tecla faz na divisa (LM9). */
export type AcaoDaTecla = {
    tipo: "passo";
    delta: number;
} | {
    tipo: "minima";
} | {
    tipo: "maxima";
} | {
    tipo: "padrao";
};
/**
 * ← e → mudam 16px (com Shift, 64); Home vai à mínima, End à máxima, Enter
 * volta à padrão. Outra tecla, ou com Ctrl, Alt ou Meta: `null`.
 */
export declare function acaoDaTecla(tecla: {
    key: string;
    shiftKey?: boolean;
    ctrlKey?: boolean;
    altKey?: boolean;
    metaKey?: boolean;
}): AcaoDaTecla | null;
/** O que se usa do `localStorage`. */
export interface ArmazenamentoDasLarguras {
    getItem(chave: string): string | null;
    setItem(chave: string, valor: string): void;
    removeItem?(chave: string): void;
}
/** `ov-larguras:<app>:<tabela>` (LM8). App e tabela em minúsculas, algarismos e hífen. */
export declare function chaveDasLarguras(app: string, tabela: string): string;
/**
 * Lê o texto guardado, filtrado: id desconhecido, da elástica ou de coluna
 * fixa é ignorado; o valor fica preso entre a mínima e a máxima absoluta
 * (com `largura`; sem ela, só a mínima); JSON inválido ou outra `v` é `{}`.
 */
export declare function filtrarLarguras(texto: string | null | undefined, modelo: ModeloDasLarguras, largura?: number): LargurasDoUsuario;
/** As larguras guardadas no aparelho; sem armazenamento, bloqueado, ausente ou inválido, `{}`. */
export declare function lerLarguras(storage: ArmazenamentoDasLarguras | null | undefined, chave: string, modelo: ModeloDasLarguras, largura?: number): LargurasDoUsuario;
/** Guarda as larguras; devolve se conseguiu (bloqueado, vale só na página). Sem nenhuma, apaga a chave. */
export declare function gravarLarguras(storage: ArmazenamentoDasLarguras | null | undefined, chave: string, usuario: LargurasDoUsuario): boolean;
/** O que se usa do evento `storage`. */
export interface EventoDasLarguras {
    /** `null` quando a outra aba limpou o armazenamento. */
    key: string | null;
    newValue: string | null;
}
/** O que se usa da `window`. */
export interface JanelaDasLarguras {
    addEventListener(tipo: "storage", ouvinte: (evento: EventoDasLarguras) => void): void;
    removeEventListener(tipo: "storage", ouvinte: (evento: EventoDasLarguras) => void): void;
}
/** Avisa quando outra aba muda as larguras desta tabela, já filtradas. Devolve quem para de ouvir. */
export declare function ouvirLarguras(janela: JanelaDasLarguras | null | undefined, chave: string, modelo: ModeloDasLarguras, callback: (larguras: LargurasDoUsuario) => void): () => void;
