/**
 * O Painel de filtros (`componentes.md` · Painel de filtros (PainelDeFiltros);
 * implementacao.md, [Suíte] 12/12, 15h20 e 15h35): filtros com rótulo num
 * painel recolhido, para a lista com muitos campos de filtro. O núcleo não
 * desenha nem toca a URL: dá ao app os campos com as opções contadas, quais
 * ficam desabilitados, as etiquetas, o N do botão "Filtros", quando "Limpar"
 * vale e a marca de que algo mudou na Folha do celular.
 *
 * As condutas (uma só na suíte):
 * - **Contagem sobre a visão aberta, sem os outros filtros nem a busca**: o
 *   app passa essas linhas. Toda opção com contagem; a que nenhuma linha usa
 *   some, salvo a ligada, que fica com 0.
 * - **Campo com uma opção só, ou nenhuma, fica desabilitado**, salvo com
 *   filtro ligado nele (PF2). O campo de data nunca.
 * - **Um valor por campo.** O N do botão é o número de etiquetas.
 * - **"Limpar" vale com filtro ou busca** e tira os dois.
 * - **Fechar a Folha depois de mudar algo nela regrava os filtros de agora na
 *   URL** (a Folha tem entrada própria no histórico; D102 do Certificados).
 *
 * Do onevessel-ui (`js/`, v3.39.0): a lógica do `PainelDeFiltros.jsx` e de
 * `camposDoPainel`/`etiquetasDosFiltros`/`semOFiltro` (`src/lib/itens.js`)
 * do Certificados, que vinham das Requisições do Materiais
 * (`Requisicoes.jsx`: `CamposDosFiltros`, `FolhaDosFiltros`).
 */

const NUMERO = new Intl.NumberFormat('pt-BR')

/** Valor ligado: nem `null`, nem `undefined`, nem texto vazio. */
const ligado = (v) => v != null && v !== ''

/** As opções possíveis do campo (fixas ou tiradas das linhas). */
const possiveis = (campo, linhas) => {
  const { opcoes } = campo
  if (typeof opcoes === 'function') return opcoes(linhas) ?? []
  return opcoes ?? []
}

/**
 * Os campos do painel sobre `linhas` (as da visão aberta, sem os outros
 * filtros nem a busca), na ordem dada. Cada opção vem com `n`, quantas linhas
 * casam (`casa`); sem `casa`, `n` é `null` e a opção fica. A opção com 0 some,
 * salvo a ligada. `desabilitado`: uma opção só, ou nenhuma, e nada ligado no
 * campo; o campo de data nunca.
 * @template L
 * @param {readonly import('./painel-filtros-nucleo').CampoDoPainel<L>[]} campos
 * @param {readonly L[]} linhas
 * @param {import('./painel-filtros-nucleo').Filtros} filtros
 * @returns {import('./painel-filtros-nucleo').CampoContado<L>[]}
 */
export function camposDoPainel(campos, linhas, filtros) {
  return campos.map((campo) => {
    const valor = ligado(filtros?.[campo.chave]) ? String(filtros[campo.chave]) : null
    if (campo.tipo === 'data') return { ...campo, opcoes: [], valor, desabilitado: false }
    const opcoes = []
    for (const o of possiveis(campo, linhas)) {
      const n = campo.casa ? linhas.filter((l) => campo.casa(l, o.valor)).length : null
      if (n === 0 && o.valor !== valor) continue
      opcoes.push({ valor: o.valor, rotulo: o.rotulo, n })
    }
    return { ...campo, opcoes, valor, desabilitado: valor == null && opcoes.length <= 1 }
  })
}

/**
 * O texto da opção no painel: "Convés (1.234)", o número em pt-BR; sem o
 * número quando `n` é `null`.
 * @param {import('./painel-filtros-nucleo').OpcaoContada} opcao
 * @returns {string}
 */
export function textoDaOpcao(opcao) {
  return opcao.n == null ? opcao.rotulo : `${opcao.rotulo} (${NUMERO.format(opcao.n)})`
}

/** O rótulo da opção `valor` (das opções já contadas ou das fixas); sem ele, o próprio valor. */
const rotuloDoValor = (campo, valor) => {
  const lista = Array.isArray(campo.opcoes) ? campo.opcoes : []
  return lista.find((o) => String(o.valor) === valor)?.rotulo ?? valor
}

/**
 * As etiquetas removíveis do que está ligado, na ordem dos campos:
 * `{ chave, campo, valor }` ("Local é", "Convés"). `valorDaEtiqueta` dá o
 * texto (a data em dd/mm/aaaa); quando devolve `null`, o valor ainda não
 * filtra e não tem etiqueta.
 * @template L
 * @param {readonly (import('./painel-filtros-nucleo').CampoDoPainel<L> | import('./painel-filtros-nucleo').CampoContado<L>)[]} campos
 * @param {import('./painel-filtros-nucleo').Filtros} filtros
 * @returns {import('./painel-filtros-nucleo').Etiqueta[]}
 */
export function etiquetasDosFiltros(campos, filtros) {
  const lista = []
  for (const campo of campos) {
    const bruto = filtros?.[campo.chave]
    if (!ligado(bruto)) continue
    const valor = String(bruto)
    const texto = campo.valorDaEtiqueta ? campo.valorDaEtiqueta(valor, filtros) : rotuloDoValor(campo, valor)
    if (texto == null) continue
    lista.push({ chave: campo.chave, campo: campo.etiqueta, valor: texto })
  }
  return lista
}

/**
 * O resumo da linha da busca: as etiquetas, o N de "Filtros N" (quantas
 * etiquetas; 0 = só "Filtros") e se "Limpar" vale (algum filtro ligado ou
 * busca com texto).
 * @template L
 * @param {readonly (import('./painel-filtros-nucleo').CampoDoPainel<L> | import('./painel-filtros-nucleo').CampoContado<L>)[]} campos
 * @param {import('./painel-filtros-nucleo').Filtros} filtros
 * @param {string} [busca]
 * @returns {import('./painel-filtros-nucleo').ResumoDoPainel}
 */
export function resumoDoPainel(campos, filtros, busca = '') {
  const etiquetas = etiquetasDosFiltros(campos, filtros)
  const algumFiltro = Object.values(filtros ?? {}).some(ligado)
  return { etiquetas, n: etiquetas.length, podeLimpar: algumFiltro || String(busca ?? '').trim() !== '' }
}

/**
 * Os filtros sem o campo `chave` e sem os que andam com ele (`junto`: a data
 * do "Até a data…" com o campo dela). Os vazios também saem.
 * @param {import('./painel-filtros-nucleo').Filtros} filtros
 * @param {string} chave
 * @param {readonly string[]} [junto]
 * @returns {Record<string, string>}
 */
export function semOFiltro(filtros, chave, junto = []) {
  const tirar = new Set([chave, ...junto])
  const resto = {}
  for (const [k, v] of Object.entries(filtros ?? {})) {
    if (!tirar.has(k) && ligado(v)) resto[k] = String(v)
  }
  return resto
}

/**
 * A marca "mudou na Folha" (D102). Com a Folha aberta, o filtro grava a URL
 * na entrada do histórico DELA; ao fechar, a navegação volta à entrada da
 * lista, que ainda tem a URL de antes. O app chama `filtrou(folhaAberta)` a
 * cada filtro mudado e `fechou()` ao fechar a Folha por qualquer caminho
 * (Esc, véu, Fechar, "Ver N", o voltar): `true` pede regravar os filtros de
 * agora na URL. `fechou()` zera a marca.
 * @returns {import('./painel-filtros-nucleo').MarcaDaFolha}
 */
export function criarMarcaDaFolha() {
  let mudou = false
  return {
    filtrou(folhaAberta) {
      if (folhaAberta) mudou = true
    },
    fechou() {
      const era = mudou
      mudou = false
      return era
    },
  }
}
