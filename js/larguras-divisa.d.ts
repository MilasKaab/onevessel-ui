/**
 * Os tipos do ligador da divisa das larguras móveis (`larguras-divisa.js`,
 * v3.43.0), para os apps em TypeScript.
 */
import type { LargurasDoUsuario, LargurasNaTela, ModeloDasLarguras } from "./larguras-nucleo.js";
/** O arrasto começa depois de tantos px: abaixo, é toque ou clique. */
export declare const FOLGA_DO_ARRASTO = 4;
/** Dois toques ou cliques em até tantos ms voltam à padrão. */
export declare const INTERVALO_DO_DUPLO = 500;
/** O que se usa do elemento da divisa (um `HTMLElement` serve). */
export interface ElementoDaDivisa {
    setAttribute(nome: string, valor: string): void;
    removeAttribute(nome: string): void;
    addEventListener(tipo: string, ouvinte: (evento: any) => void): void;
    removeEventListener(tipo: string, ouvinte: (evento: any) => void): void;
    setPointerCapture?(id: number): void;
    releasePointerCapture?(id: number): void;
    hasPointerCapture?(id: number): boolean;
}
export interface OpcoesDaDivisa {
    /** O da coluna no modelo. */
    id: string;
    /** O do cabeçalho, para o `aria-label` "Largura da coluna <rótulo>". */
    rotulo: string;
    modelo: ModeloDasLarguras;
    /** A largura da tabela agora e as colunas fora da tela. */
    medir(): {
        largura: number;
        escondidas?: readonly string[];
    };
    /** As larguras do usuário agora (o estado do app). */
    usuario(): LargurasDoUsuario;
    /** Põe as larguras na tela, durante o arrasto. */
    aplicar(naTela: LargurasNaTela): void;
    /** As larguras do usuário depois do gesto: o app guarda (`gravarLarguras`) e aplica. */
    gravar(usuario: LargurasDoUsuario): void;
    /** A volta à padrão; sem ela, `gravar(volta.larguras)`. */
    padrao?(volta: {
        larguras: LargurasDoUsuario;
        tabelaInteira: boolean;
    }): void;
}
/**
 * Liga a divisa: ponteiro com captura (grava ao soltar), duplo clique ou
 * duplo toque, teclado e ARIA. Devolve `atualizar` (o app chama quando a
 * largura da tabela ou as larguras mudam por fora) e `desligar`.
 */
export declare function ligarDivisa(divisa: ElementoDaDivisa, opcoes: OpcoesDaDivisa): {
    atualizar(): void;
    desligar(): void;
};
