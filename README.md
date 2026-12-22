# onevessel-ui

Identidade compartilhada dos apps OneVessel: **Materiais**, **Paradas** e **Bordo**, mais a plataforma.

Este repositório é a única fonte das cores, tipografia, espaçamentos, CSS de componentes, fontes, ícones de PWA e do logo dos relatórios. Os apps instalam por versão; nenhum app copia valores para dentro de si.

## O que tem aqui

| Pasta | O que é |
| --- | --- |
| `tokens/tokens.json` | Fonte de tudo: cores nos dois temas, tipografia, espaçamentos, raios, sombras, tamanhos e camadas |
| `css/tokens.css` | Gerado do arquivo acima. Variáveis CSS (`--ov-*`), tema escuro na raiz e claro em `[data-theme="claro"]` |
| `css/casca.css` | Só a estrutura das telas: barra lateral (240px; 56px recolhida abaixo de 1024px e, desde a v3.15.0, por escolha da pessoa, com o botão `.ov-lateral-alternar`), barra superior, cabeçalho e barra inferior do celular (abaixo de 768px), seletor de embarcação, conta, sincronização, menu (com o rótulo de grupo e o item da seção aberta), paleta (com a lista, o aviso e o anel do campo), folha móvel do "Mais" (com o topo, a lista e a conta, desde a v3.11.0), etiqueta, estado (`.ov-estado`), faixa e estados de tela. Importável sozinha: sem `body`, sem base de 14px, sem impressão |
| `css/janelas.css` | As camadas sobre a tela: Diálogo, Toast, Painel lateral, rodapé e alturas da folha móvel, e o `ov-btn-perigo`. Importável sozinho, como a casca (depende de `tokens.css` e `casca.css`; o `ov-btn-perigo`, da base do `controles.css`) |
| `css/telas.css` | O que vai dentro da tela (v3.7.0; o miolo do item do Precisa de você e o cartão que estica na grade desde a v3.8.0): tipografia, cartão e indicadores (grade 4/2/1; o título de grupo desde a v3.40.0), Precisa de você, visões e filtros, contador, progresso, segmentado, checkbox, tabela (lista de linhas abaixo de 768px), paginação (desde a v3.35.0), painel de filtros (desde a v3.39.0), barra de ações em massa e esqueleto. Importável sozinho, como a casca (depende de `tokens.css` e, para o movimento reduzido, de `casca.css`) |
| `css/controles.css` | Botões e campo (v3.12.0; antes, só no `onevessel.css`): `.ov-btn` e as variantes, `.ov-campo-grupo`, `.ov-label`, `.ov-campo`, `.ov-ajuda` e `.ov-erro-campo`; desde a v3.13.0, o `textarea.ov-campo`, o campo de linha (`.ov-campo[data-densidade="linha"]`) e o ícone do erro. Importável sozinho, como a casca (depende só de `tokens.css`) |
| `css/onevessel.css` | A base de 14px, o ícone de app e a matriz de permissões. Começa importando `casca.css`, `janelas.css`, `telas.css`, `relatorio.css` e `controles.css` |
| `css/relatorio.css` | O papel dos relatórios internos (v3.10.0): folha, timbre, resumo, seções, tabela, coluna numérica e estado com símbolo. Só `.rel-*`; importável sozinho, como a casca (depende de `tokens.css` e `fontes.css`). Importa o `previa.css` |
| `css/previa.css` | A barra da Página de impressão e a área em volta da folha (v3.11.0): `.rel-barra`, `.rel-barra-titulo` e `.rel-area`, interface em `--ov-*`, sem a folha e sem `@page`; no papel, a barra some. Importável sozinho, também pela prévia de um formulário oficial |
| `css/impressao.css` | O `@page relatorio` e o `@page relatorio-paisagem` (com o rodapé nas caixas de margem) e o `@media print` das `.rel-*`. Sem seletor global (v3.10.0) |
| `css/fontes.css` | IBM Plex Sans servida pelo próprio app, sem Google Fonts. Só para o que é impresso: a interface usa a fonte do sistema. A Mono saiu na v3.33.0 |
| `fonts/` | Os `.woff2` da IBM Plex Sans, subconjunto latino (400, 500, 600) |
| `tailwind/preset.js` | Preset do Tailwind 3 que aponta para as mesmas variáveis |
| `icons/` | `plataforma/`: os ícones do PWA da OneVessel (192, 512, maskable, apple-touch-icon e o SVG de origem); `bordo/`, `paradas/`, `materiais/` e, desde a v3.41.0, `estoque/`: só o `icone.svg` de cada módulo, que não é instalável (v3.14.0) |
| `marca/` | O logo horizontal da BRAM Offshore (`bram-offshore-horizontal.png`, 2425×1073, fundo transparente), para o timbre dos relatórios (v3.10.0) |
| `manifestos/` | O `plataforma.webmanifest`, modelo do manifesto do PWA da OneVessel, o único instalável (desde a v3.14.0; os dos módulos saíram) |
| `paginas/` | `sem-conexao/<app>.html` (v3.42.0): a página "Sem conexão" pronta de cada módulo (`bordo`, `materiais`, `estoque`), autossuficiente, gerada no `npm run build` por `scripts/gerar-sem-conexao.mjs`. Cada app copia a sua para o `public/` dele |
| `js/` | O comportamento que os apps repetiam linha a linha (D1): o núcleo da paleta de comandos, o foco preso dos diálogos e, desde a v3.6.0, o núcleo do Toast, o teclado do Painel lateral, a pilha de camadas modais e o registro de alterações, e, desde a v3.8.0, o teclado da linha da tabela; desde a v3.15.0, a lateral recolhida por escolha; desde a v3.20.0, o plural, as datas e os teclados das abas, da lista de cards, do menu e do "+ Filtro"; desde a v3.26.0, o tema, o cookie do navio e a barra inferior; desde a v3.31.0, a medida da ação do Toast; desde a v3.35.0, a conta da paginação; desde a v3.39.0, o painel de filtros; desde a v3.43.0, as larguras móveis das colunas (o núcleo e o ligador da divisa). ESM puro, sem dependência (nem de React), com `.d.ts` |
| `exemplo/` | Página de conferência com tudo aplicado nos dois temas, inclusive a casca |
| `scripts/conferir.mjs` | `npm run conferir`: confere a divisão entre `casca.css`, `janelas.css`, `telas.css`, `controles.css`, `relatorio.css`, `previa.css`, `onevessel.css` e `impressao.css` (o `relatorio.css` só com `.rel-*`, sem base e importando o `previa.css`; o `previa.css` só com a barra e a área, sem `@page` e, no papel, só escondendo; o `impressao.css` só com `.rel-*` e `@page` com nome, sem `visibility` nem `position: absolute`; e que todo CSS está em `exports`), que nenhum CSS tem `outline: none` (sem exceção desde a v3.12.0), que nenhum nome antigo de app sobrou e que `js/` só importa caminho relativo, tem um `.d.ts` por `.js` e está todo em `exports` |
| `test/` | `npm run testar`: os testes de `js/`, sem DOM, e os da divisão do CSS (`css.test.mjs`: o que saiu do `onevessel.css` na v3.5.0 mora no `janelas.css`, o `.ov-estado` da v3.6.0 no `casca.css` e as telas da v3.7.0 no `telas.css`, com os mesmos valores; na v3.8.0, toda regra do `telas.css` da v3.7.0 com os mesmos valores, mais o miolo do item e o cartão que estica; na v3.9.0, toda regra do `casca.css` e do `janelas.css` da v3.8.0 igual, fora a lista que ganhou o recuo lateral, e nela a fórmula da v3.8.0 com o recuo em 0; e o contraste dos estados novos nos dois temas, pelos tokens; e `relatorio.test.mjs`, da v3.10.0: o `onevessel.css` com o que importa igual ao da v3.9.0 fora as três regras alteradas pelo nome, o `relatorio.css` e o `impressao.css` sem seletor global, `th` com 8,5pt ou mais, as duas páginas com nome e o logo pelo sha256; `temas.test.mjs`, da v3.10.1: o `tokens.css` com `color-scheme: dark` na raiz e no escuro e `light` no claro; e `v3.11.0.test.mjs`: toda regra dos CSS da v3.10.1 igual, fora as alteradas pelo nome (a sombra do cartão no claro, a alça, o campo da paleta e o hover do primário), o que nasceu exatamente pela lista, os valores das classes novas, o `previa.css` e o contraste do hover do primário, do cartão aberto e da paleta; e `v3.12.0.test.mjs`: toda regra dos CSS da v3.11.0 igual, fora as alteradas pelo nome (o campo, o foco do campo, o botão no toque e o hover do indicador), o que nasceu exatamente pela lista, o `controles.css` importável sozinho e importado por último pelo `onevessel.css`, nenhum `outline: none`, o cartão clicável, os alvos de toque e o contraste do campo e do realce; e `v3.13.0.test.mjs`: toda regra dos CSS da v3.12.0 igual, sem alterada nenhuma, o que nasceu exatamente pela lista (com a barra de ações em massa no toque pelo nome), o campo de linha no computador e no toque, o `textarea`, o ícone do erro, o `controles.css` importável sozinho e o exemplo; e `v3.14.0.test.mjs`: `manifestos/` e `icons/` com exatamente os 9 arquivos que ficam, com o sha256 da v3.13.0, os módulos sem manifesto nem PNG, o `gerar-icones.mjs` com PNG só para a plataforma e o exemplo; e `v3.15.0.test.mjs`: toda regra do `casca.css` da v3.14.0 igual, o que nasceu exatamente pela lista, a lateral recolhida por escolha com as mesmas declarações da de abaixo de 1024px (sem a margem), nenhuma `transition`, o botão escondido abaixo de 1024px, o núcleo (ler, gravar, alternar, aplicar, armazenamento quebrado, evento de outra aba) e o exemplo; e `v3.15.1.test.mjs`: toda regra do `casca.css` da v3.15.0 igual, fora as alteradas pelo nome (o `data-fixo` e o botão), nenhuma nascida, os dois blocos de recolhido ainda iguais, o botão com texto, o rodapé na ordem e, com o Chromium do Playwright instalado, os centros dos ícones medidos no exemplo recolhido (iguais, com 1px de tolerância, a 1280px pelo atributo e a 900px pela largura). Desde a v3.11.0, os testes das versões anteriores comparam fixture com fixture). Roda `node --test "test/*.test.mjs"`, com o glob do próprio Node: no Node 24, `node --test test/` não abre pasta |

## Cor e tipografia, em uma linha

Duas identidades, e nunca se misturam:

- **Interface dos apps** — paleta petrol/ciano sobre o navy `#040a12`: `--ov-acao` é o petrol `#0e7490`, igual nos dois temas; `--ov-acao-hover` e `--ov-foco` são o ciano `#22d3ee` no escuro e o petrol escurecido `#0a5f77` no claro. Tipografia é a **fonte do sistema** (`--font-sans`): a bordo a conexão cai e o app tem que abrir sem esperar download nenhum.
- **Tudo que é impresso** — timbre da BRAM: `--rel-*` (marinho `#0d4b88` e laranja `#ec6a3b`) e **IBM Plex Sans** (`--font-rel-sans`), servida em woff2 pelo próprio app. É o que as classes `.rel-*` usam.

**Nenhuma monoespaçada**, nem na tela nem no papel (livro da marca, 07/12): código e identificador vão em `--font-sans` com `font-variant-numeric: tabular-nums` (`.ov-tnum`), e todo tamanho de fonte sai da escala do livro (12, 13, 14, 16, 20, 24 e 32px, pelos `--ov-fonte-*`).

Fora disso ficam os **formulários oficiais** (NORMAM-08/DPC, ANVISA): reproduzem o anexo do órgão e não recebem nada daqui.

## Instalar num app

```bash
npm i "onevessel-ui@github:MilasKaab/onevessel-ui#v3.43.0"
```

Use sempre uma **tag de versão**. Quando a design system mudar, sai uma tag nova e cada app atualiza quando quiser — nunca no meio de outra entrega.

### Qual CSS importar

| Arquivo | Quem importa |
| --- | --- |
| `tokens.css` | Todo app, sempre primeiro |
| `casca.css` | App que mantém a própria base (Bordo, Paradas): só as classes de estrutura (e, desde a v3.6.0, o `.ov-estado`), sem mexer no `body` nem na impressão |
| `janelas.css` | App que mantém a própria base (Bordo, Paradas), depois de `casca.css`: Diálogo, Toast, Painel lateral e folha |
| `telas.css` | App que mantém a própria base (Bordo, Paradas), depois de `janelas.css`: indicadores, Precisa de você, visões, tabela, barra de massa, esqueleto |
| `controles.css` | App que mantém a própria base (Bordo, Paradas), depois de `telas.css`: botões e campo (v3.12.0). Quem importa `janelas.css` importa este também (o `ov-btn-perigo` é só a cor sobre o `ov-btn`) |
| `onevessel.css` | App que adota a base de 14px e todos os componentes (já traz `casca.css`, `janelas.css`, `telas.css`, `relatorio.css` e `controles.css`; não importe junto) |
| `relatorio.css` | Bordo e Paradas: **só nas rotas dos relatórios internos**, nunca no CSS global. No Materiais chega pelo `onevessel.css` (só `.rel-*`, nenhum `@page`: sem dano). Já traz o `previa.css` |
| `previa.css` | A prévia de um formulário oficial, que não pode receber o `relatorio.css`: só a barra e a área (v3.11.0). Nas rotas dos relatórios internos ele já vem pelo `relatorio.css` |
| `impressao.css` | Todo app: **só nas rotas dos relatórios internos**, depois do `relatorio.css` (ou do `onevessel.css`). Nunca no CSS global, nunca numa rota de formulário oficial |
| `fontes.css` | Quem imprime relatório (IBM Plex) |

### Casca

```html
<a class="ov-pular" href="#titulo-da-tela">Pular para o conteúdo</a>   <!-- primeiro elemento da página (v3.19.0) -->
<div class="ov-casca">
  <nav class="ov-lateral">
    <div class="ov-lateral-marca">
      <svg …glifo do app…/>
      <div class="ov-lateral-marca-texto">
        <span class="ov-lateral-marca-nome">Bordo</span>
        <span class="ov-lateral-marca-sub">Pessoas e acomodação</span>
      </div>
    </div>
    <button class="ov-seletor-embarcacao" aria-haspopup="menu" aria-expanded="false" title="Bram Power">
      <svg …anchor…/><span class="ov-lateral-texto">Bram Power</span>
    </button>
    <button class="ov-busca-gatilho" title="Buscar">
      <svg …search…/><span class="ov-lateral-texto">Buscar…</span><kbd class="ov-tecla">Ctrl K</kbd>
    </button>
    <a class="ov-nav" href="/bordo/" aria-current="page" title="Conveses">
      <svg …/><span class="ov-lateral-texto">Conveses</span>
    </a>
    <div class="ov-lateral-grupo">Outros apps</div>
    …
    <div class="ov-lateral-rodape">                     <!-- nesta ordem -->
      <div class="ov-lateral-grupo"></div>
      <button class="ov-lateral-alternar" type="button" aria-expanded="true" aria-label="Recolher barra lateral" title="Recolher barra lateral">
        <svg …panel-left-close…/><span class="ov-lateral-texto">Recolher barra lateral</span>
      </button>
      …linhas do app…                                  <!-- sem a conta desde a v3.19.0 (C26, L8) -->
    </div>
  </nav>
  <div class="ov-conteudo">
    <header class="ov-cabecalho-movel">…</header>        <!-- só abaixo de 768px -->
    <header class="ov-superior">
      <div class="ov-trilha">Bordo / <b>Conveses</b></div>
      <div class="ov-superior-direita">                  <!-- nesta ordem -->
        <button class="ov-conta">Ana Souza</button>
        <span class="ov-sincronizacao" data-tom="atencao">Sem conexão<span class="ov-sincronizacao-fila"> · 3 na fila</span></span>
        …até 2 ações (um Menu ⋮ conta como uma)…
      </div>
    </header>
    <main class="ov-tela" data-largura="larga">…</main>   <!-- lista ou grade; sem o atributo, 1280px -->
    <nav class="ov-barra-inferior">                      <!-- só abaixo de 768px -->
      <a class="ov-barra-inferior-item" aria-current="page">…</a>   <!-- até 4 destinos -->
      <button class="ov-barra-inferior-item" aria-expanded="false">…Mais</button>
    </nav>
  </div>
</div>
```

- Tudo que é texto na lateral vai em `.ov-lateral-texto` (ou `.ov-lateral-marca-texto`): abaixo de 1024px a lateral recolhe para 56px, esse texto sai da tela (continua para o leitor de tela) e o `title` de cada item fica.
- **Lateral recolhida por escolha** (v3.15.0): abaixo de 1024px a lateral recolhe sozinha; a partir de 1024px, recolhe por escolha da pessoa, com `data-lateral="recolhida"` na `.ov-casca` — o mesmo estado de 56px de abaixo de 1024px, **só a lateral**: a margem da tela continua 32px. Com o atributo ausente ou `"aberta"`, 240px como sempre; abaixo de 1024px o atributo não muda nada. Sem atalho de teclado, sem expandir ao passar o mouse, sem animação (troca seca).
- **O botão** `.ov-lateral-alternar` vai no `.ov-lateral-rodape` e só aparece a partir de 1024px. Segue a régua da lateral (100% de largura, 32px, 48 no toque; o ícone centrado na recolhida) e tem o anel único do livro. Desde a v3.15.1 é ícone + `<span class="ov-lateral-texto">`, como os outros itens: aberta mostra o texto, recolhida só o ícone, com o `title`; o `aria-label` continua. O pacote não traz ícone: o app põe o SVG do Lucide e troca texto e atributos pelo estado (`botaoDaLateral` do núcleo dá `icone`, `texto`, `rotulo` e `expandido`):

  | Estado | Ícone | Texto, `aria-label` e `title` | `aria-expanded` |
  | --- | --- | --- | --- |
  | aberta | `panel-left-close` | Recolher barra lateral | `true` |
  | recolhida | `panel-left-open` | Expandir barra lateral | `false` |

- **O rodapé, nesta ordem** (v3.15.1): um `.ov-lateral-grupo` vazio, que separa o rodapé das seções (na recolhida é o filete que já divide "Outros apps"; aberta, só o espaço), o botão como primeiro item, as linhas que o app puser ali e a conta por último.

- A escolha mora no aparelho, em `localStorage` na chave `ov-lateral` (`js/lateral-nucleo.js`), e vale para todos os módulos na mesma origem; é **por aparelho** (estação compartilhada), não por pessoa. Com o armazenamento bloqueado, vale só na página, como o `ov-tema`. Aplique o `data-lateral` antes da primeira pintura, como o tema, e ouça outra aba com `ouvirLateral`:

```js
import { lerLateral, alternarLateral, aplicarLateral, botaoDaLateral, ouvirLateral } from 'onevessel-ui/js/lateral-nucleo.js'

const casca = document.querySelector('.ov-casca')
aplicarLateral(casca, lerLateral(localStorage))
// No clique do botão: o estado da página vence o guardado (armazenamento bloqueado).
const novo = alternarLateral(localStorage, casca.dataset.lateral)
aplicarLateral(casca, novo)
const { icone, texto, rotulo, expandido } = botaoDaLateral(novo)
const parar = ouvirLateral(window, (estado) => aplicarLateral(casca, estado))
```

  O `localStorage` pode lançar só de ser lido (aba anônima, política): pegue-o num `try/catch` e passe `null` se lançar; o núcleo aceita `null`.
- **Por que a v3.15.0 é minor:** nada muda para quem não põe o atributo nem o botão. As regras de antes ficam iguais; o botão entra como seletor novo nas listas do toque e do centrado, e o recolhido por escolha é um bloco novo, `@media (min-width: 1024px)`, com as mesmas declarações da lateral de abaixo de 1024px sob `:where(.ov-casca[data-lateral="recolhida"])` (o `:where()` não soma força: a conta da barra superior fica como a 900px). CSS não junta `@media` e atributo numa regra só; o teste da v3.15.0 cobra que os dois blocos são iguais.
- **Por que a v3.15.1 é patch:** três correções sem classe nova. (1) Na recolhida, a âncora do seletor com `data-fixo` ficava 5px fora do eixo dos outros ícones (centro a 22,5px, os outros a 27,5px, na `@media` e no atributo): o `padding-right: 10px` do `[data-fixo]` (0,2,0) vencia o `padding: 0` do recolhido (0,1,0). O seletor passa a `.ov-seletor-embarcacao:where([data-fixo])`, com a força do seletor sozinho: pega os mesmos elementos, aberto fica igual, e os dois blocos de recolhido (iguais, como na v3.15.0) vencem. (2) O botão ganha o texto, e a regra dele, as declarações para mostrá-lo (`gap: 10px`, `min-width: 0`, `text-align: left`, `white-space: nowrap`). (3) O filete acima do botão é markup, com a classe que já existe. Na adoção, o app põe o `<span>` do texto e o `.ov-lateral-grupo` no rodapé; quem não puser fica como na v3.15.0, com a âncora já no eixo.
- O topo da lateral num app é o glifo solto de 20px em `currentColor`; `.ov-monograma` é só da plataforma.
- `.ov-seletor-embarcacao` desenha a própria seta. Com um navio só, use `data-fixo` num elemento que não é botão: sem seta, sem cursor.
- Em tela de toque (`pointer: coarse`), os itens da lateral passam a 48px.
- Margem da tela: 32px no computador, 24px de 768 a 1023px, 16px abaixo de 768px.
- **Largura da tela** (v3.16.0). Cada tela declara a largura: `data-largura="larga"` nas telas de lista ou grade (tabelas, conveses, históricos); sem o atributo, o teto de leitura de 1280px (formulários, painéis, texto, cartões de resumo). Recolher a lateral dá à tela larga o espaço da lateral; a de 1280 só cresce se a janela for estreita. A larga vai até `--ov-conteudo-largo` (1864px = 1920 − 56, com a margem de 32 de cada lado dentro): num 1920 a tela tem 1680 com a lateral aberta e 1864 recolhida, e o teto só age acima de 1920. Abaixo de 1024px o atributo não muda nada (a tela já cabe na janela).
- **Por que a v3.16.0 é minor:** um token novo (`--ov-conteudo-largo`) e duas regras novas, `.ov-tela[data-largura="larga"]` na casca e, num bloco `@media (min-width: 1024px)` novo, `.ov-tela[data-largura="larga"] .ov-tabela .nome` nas telas. Nada muda para a tela sem o atributo; `--ov-conteudo-max` continua 1280px. Na adoção, o app põe o atributo nas telas de lista ou grade.
- Abaixo de 768px, `.ov-paleta` vira a tela "Buscar", inteira.
- **Miolo da paleta** (v3.11.0): `.ov-paleta-lista` rola por dentro até `min(60vh, 480px)` (4px em cima; no celular, sem limite e com a área segura de baixo), os `.ov-paleta-item` dela com cursor de mão, `a.ov-paleta-item` sem cor de link (Ctrl/Cmd-clique abre outra aba) e `.ov-paleta-aviso` para o aviso de um grupo ou o vazio, em 13px e `ov-texto-terciario`. O campo da `.ov-paleta-busca` tem o anel único do livro no próprio campo (o `outline: none` saiu).
- **Folha do "Mais"** (v3.11.0): dentro da `.ov-folha`, depois da `.ov-folha-alca`, o `.ov-folha-topo` (com o `h2.ov-folha-titulo` e o Fechar do app) e a `.ov-folha-menu`, que rola por dentro com a área segura de baixo e dá 48px aos `.ov-menu-item` (desde a v3.32.0, todo `.ov-menu-item` tem 48px no toque). A alça e o topo são puxador (`touch-action: none`). A conta vai em `p.ov-folha-conta`. Os grupos ("Outros apps", "Conta") em `.ov-menu-grupo`, que serve também ao `.ov-menu` (lá com `aria-hidden`). O item da seção aberta leva `aria-current="page"` e ganha o desenho do `.ov-nav` ativo, no menu e na folha.

```html
<div class="ov-folha" role="dialog" aria-modal="true" aria-labelledby="mais">
  <div class="ov-folha-alca"></div>
  <div class="ov-folha-topo"><h2 class="ov-folha-titulo" id="mais">Mais</h2>…Fechar…</div>
  <div class="ov-folha-menu">
    <a class="ov-menu-item" href="…" aria-current="page">…</a>
    <h3 class="ov-menu-grupo">Conta</h3>
    <p class="ov-folha-conta"><svg …circle-user…/>Ana Souza</p>
  </div>
</div>
```
- Recuos laterais da área segura (desde a v3.9.0, para o iPhone deitado; precisam de `viewport-fit=cover`): a lateral cresce por dentro o recuo da esquerda, e o de baixo no rodapé, sem encolher o alvo; `.ov-superior`, `.ov-tela` e `.ov-faixa` recebem o da direita; abaixo de 768px, `.ov-cabecalho-movel`, `.ov-barra-inferior` e `.ov-tela` recebem os dois; a `.ov-folha` e o Painel lateral em folha (abaixo de 1024px), na própria caixa. Sem recorte, todo recuo vale 0 e nada muda.

### Janelas

Desde a v3.5.0 (D3 da F4). A Bordo e o Paradas importam `tokens.css`, `casca.css` e `janelas.css`; quem usa o `onevessel.css` já recebe tudo. As regras de uso (quando é Diálogo, quando é Toast, Desfazer) estão em `janelas-e-avisos.md`, no `onevessel-docs`.

```html
<!-- Diálogo: div do app, véu e foco preso (focoQueGira), não <dialog> -->
<div class="ov-veu"></div>
<div class="ov-dialogo" data-tamanho="confirmacao" role="alertdialog" aria-labelledby="t" aria-describedby="f">
  <h2 class="ov-dialogo-titulo" id="t">Remover o dia 14/10?</h2>
  <p class="ov-dialogo-frase" id="f">As atividades do dia somem para todas as estações.</p>
  <div class="ov-dialogo-acoes">                      <!-- Cancelar antes da ação -->
    <button class="… Cancelar">Cancelar</button>
    <button class="ov-btn-perigo …">Remover dia</button>
  </div>
</div>

<div class="ov-dialogo" data-tamanho="formulario" role="dialog" aria-labelledby="t2">
  <h2 class="ov-dialogo-titulo" id="t2">Encerrar TT</h2>
  <div class="ov-dialogo-corpo">…campos…</div>      <!-- rola por dentro -->
  <div class="ov-dialogo-acoes">…</div>
</div>

<!-- Toasts: no layout, sobrevivem à troca de tela -->
<div class="ov-toasts">                               <!-- data-com-barra com a .ov-acoes-massa na tela -->
  <div class="ov-toast" role="status">
    <div class="ov-toast-linha"><svg …/><span class="ov-toast-texto">3 contagens aprovadas</span><button class="ov-toast-acao">Desfazer</button></div>
    <div class="ov-toast-tempo"><span></span></div>
  </div>
  <div class="ov-toast" data-tipo="erro" role="alert">
    <div class="ov-toast-linha"><svg …/><span class="ov-toast-texto">Não consegui encerrar a TT.</span><button class="ov-toast-acao">Tentar novamente</button><button class="ov-toast-acao" data-dispensar aria-label="Dispensar"><svg …/></button></div>
  </div>
</div>

<!-- Painel lateral: data-abas dá 480px -->
<aside class="ov-painel" data-abas role="complementary">
  <div class="ov-painel-cab">…</div>
  <div class="ov-painel-corpo">…<div class="ov-abas-internas">…</div><dl class="ov-dados">…</dl></div>
</aside>

<!-- Painel dentro de uma coluna (v3.25.0): a célula e a altura são do app -->
<div class="coluna-de-380-do-app">
  <aside class="ov-painel" data-coluna role="complementary">…</aside>
</div>

<!-- Gaveta (v3.27.0): modal, à direita, 520px; o miolo é o do Painel -->
<div class="ov-veu"></div>
<div class="ov-gaveta" role="dialog" aria-modal="true" aria-labelledby="g">  <!-- data-altura="detalhe" sem campo -->
  <div class="ov-folha-alca"></div>                   <!-- só aparece abaixo de 768px, na de 90% -->
  <div class="ov-painel-cab">…tipo do registro e o fechar…</div>
  <div class="ov-painel-corpo"><h3 id="g">…</h3>…<dl class="ov-dados">…</dl></div>
  <div class="ov-gaveta-rodape">…Cancelar, ação…</div>  <!-- opcional -->
</div>

<!-- Título de seção da Gaveta ou da Folha (v3.30.0): em caixa normal no HTML -->
<h3 class="ov-titulo-secao">Informações principais</h3>
<dl class="ov-dados">…</dl>

<!-- Folha móvel: data-altura="rapida" (40%), "detalhe" (90%) ou "cheia" (100%) -->
<div class="ov-folha" data-altura="detalhe">
  <div class="ov-folha-alca"></div>
  <div class="ov-folha-corpo">…</div>
  <div class="ov-folha-rodape">…até 2 botões…</div>
</div>
```

- **Diálogo**: `data-tamanho="confirmacao"` (ou sem atributo) tem 440px (`--ov-dialogo`); `"formulario"` tem 640px (`--ov-dialogo-formulario`), com o `.ov-dialogo-corpo` rolando. Abaixo de 768px a confirmação continua centrada, com 16px de margem, e **o formulário vira folha em tela cheia pelo próprio CSS** (`@media` sobre `data-tamanho="formulario"`): o app não troca classe nem precisa saber a largura. Nesse caso as ações ganham a geometria do `.ov-folha-rodape`.
- **Pé que não cabe** (v3.28.0, MJ22): no Diálogo de confirmação, quando os dois botões não cabem lado a lado, a ação vai para cima e o Cancelar embaixo, os dois com a largura toda; onde cabem, nada muda. É pela largura dos rótulos, não da tela: o `.ov-dialogo-acoes` tem a largura do que leva (`fit-content`, encostado à direita) e cresce até a do Diálogo; passou dela, os botões quebram com `flex-wrap: wrap-reverse` (o último do HTML, a ação, fica em cima) e cada um cresce até a linha (`flex: 1 0 auto`). A ordem no HTML continua Cancelar, ação; o app não faz nada. "Cancelar" + "Tentar novamente" (245px) quebram a 320 (238 úteis) e cabem a partir de 328px de tela. Um botão só não quebra: se o rótulo passa da largura, vaza, como antes. O Diálogo de formulário não muda (640px; abaixo de 768, o rodapé da Folha).
- **`ov-btn-perigo`** só existe dentro do Diálogo e traz **só as cores** (`--ov-erro` e `--ov-sobre-erro`). A base do botão (altura, padding, fonte) é o `ov-btn` do `controles.css` (v3.12.0): o `janelas.css` não o importa, como não importa a casca (a soma do `onevessel.css` repetiria as regras); o app importa os dois.
- **Toast**: centro inferior no computador; com a barra de ações em massa na tela, o app põe `data-com-barra` na `.ov-toasts` e a pilha sobe para 96px. Abaixo de 768px, logo abaixo da barra superior (`--ov-barra-superior` + área segura + 12px), entrando de cima. Sem `data-tipo` (ou `"sucesso"`) o ícone vai em `--ov-toast-sucesso`; `data-tipo="erro"` usa `--ov-toast-erro` e o CSS esconde a barra de tempo. O máximo de 3 é do app.
- **Texto e ação embaixo** (v3.31.0; `janelas-e-avisos.md`, regra 6): o texto vai num elemento próprio, `.ov-toast-texto`, que quebra em qualquer ponto (`overflow-wrap: anywhere`, `min-width: 0`): nome de arquivo longo não vaza. A ação fica ao lado do texto quando ele cabe em até duas linhas com ela ao lado; passou de duas, a ação desce para baixo do texto, alinhada à direita. Quem decide é a medida do `js/toast-acao.js` (`medirAcaoDoToast`), que põe `data-acao="embaixo"` na `.ov-toast-linha`; com a marca, o texto ocupa a largura toda depois do ícone e as `.ov-toast-acao` descem juntas. O X de dispensar leva `data-dispensar` e fica no alto, à direita do texto (decidido pelo Salim em 26/11); ele não conta como ação. Sem a marca, a linha é a da v3.30.0. Ver "Toast com a ação embaixo (v3.31.0)".
- **Barra de tempo**: anda de 100% a 0 em `--ov-toast-duracao` (8s, em `tokens.css`; o app pode trocar a variável) e **pausa com `:hover` e `:focus-within`** no toast. O temporizador do núcleo do toast (`js/toast-nucleo.js` desde a v3.6.0) pausa e retoma **nos mesmos eventos** (`mouseenter`/`mouseleave`, `focusin`/`focusout` do toast), senão a barra e o fechamento se desencontram.
- **Painel lateral**: não é modal no computador. **Abaixo de 1024px vira Folha móvel de 90%** (`data-altura="cheia"` no painel dá a tela inteira) e passa a ser modal: **o app põe o `.ov-veu` antes dele e prende o foco** enquanto a folha estiver aberta.
- **Painel dentro de uma coluna** (v3.25.0), para a tela que reserva ao painel uma coluna fixa ao lado de outra área (os Conveses da Bordo: a planta e a coluna de 380px, a exceção do Painel lateral no `componentes.md`). Com `data-coluna` no `.ov-painel`, a partir de 1024px, o painel ocupa a largura e a altura do contêiner que o app montou (`width` e `height` 100%), com a borda inteira em `--ov-borda`, os cantos `--ov-raio-lg` e `overflow: hidden` (o corpo rola por dentro e o canto recorta). A célula, a largura dela e a altura da área ao lado continuam do app (C1 de 16/10). Abaixo de 1024px é a Folha, como todo painel. Sem `!important`: o app tira os utilitários com `!` que fazia isso.
- **Modo foco** (v3.17.0), para a tela em que a lista ao lado polui a leitura (em teste em Pessoas da Bordo). A tela põe `data-painel="foco"` no contêiner que tem, **como filhos**, a coluna da lista (o elemento que contém a `.ov-tabela`) e o `.ov-painel`; o modo age só a partir de 1024px e só enquanto o painel é filho dele (`:has`), então o atributo pode ficar fixo na tela. Cabeçalho e célula das colunas principais levam `data-principal` (`<th data-principal>`, `<td class="nome" data-principal>`); as outras somem e voltam ao fechar o painel. A lista fica numa coluna de 360px (se não sobram 520px para o painel, ela cede), com o nome em reticências; o texto das linhas que não estão abertas passa a `--ov-texto-secundario` (cor, nunca `opacity`) e volta com `:hover` e `:focus-visible`; a linha aberta mantém o destaque de seleção; `.meta` e `.ov-estado` guardam a cor própria. O painel ganha `--ov-superficie-elevada`, borda esquerda `--ov-borda-forte`, `--ov-sombra-2`, o resto da largura (mínimo 520px) e a altura toda abaixo da barra superior (`sticky`), com o corpo rolando por dentro. Os Detalhes vão para colunas de no mínimo 280px: na `.ov-dados`, cada par `dt`/`dd` embrulhado num `div` (fora do modo o `div` some, com `display: contents`, e a lista fica como a de pares soltos); no formulário, o elemento cujos filhos são `.ov-campo-grupo`, e o resto dele (botões, avisos) ocupa a linha toda. Sem véu: a lista continua clicável e rolável. Abaixo de 1024px nada muda (Folha móvel).
- **Por que a v3.17.0 é minor:** só regras novas no `janelas.css`: `.ov-dados > div` e um bloco `@media (min-width: 1024px)` com o modo foco, todo preso a `[data-painel="foco"]:has(> .ov-painel)`. Nenhuma regra de antes muda; tela sem o atributo e `.ov-dados` de pares soltos ficam iguais.
- **Modo foco, segundo plano revisto** (v3.18.1): as linhas que não estão abertas passam de `--ov-texto-secundario` a `--ov-texto-terciario` **e peso 400**, também no `.nome` (que tem 500): com o secundário (7,3:1 no claro, contra 16,7:1 do texto) o esmaecimento quase não se via. O terciário fica em 5,9:1 sobre `--ov-superficie` no claro e 5,8:1 no escuro (5,3 e 6,5 sobre `--ov-fundo`), ainda AA, porque as linhas continuam clicáveis. `:hover` e `:focus-visible` devolvem cor e peso; a linha aberta fica como estava.
- **Gaveta** (v3.27.0, ML7), para abrir, agir e fechar um registro sem percorrer a lista (percorrer é do Painel lateral; confirmar, do Diálogo). Modal: o app põe o `.ov-veu` logo antes dela (sem desfoque), prende o foco (`focoQueGira`), empilha pelo `camada.js` e cuida do Esc, do véu, do foco inicial e devolvido e da entrada no histórico, como no Diálogo; não há JS novo. `.ov-gaveta` encostada à direita (`top`, `right` e `bottom` 0, sem `100vh`), com `--ov-gaveta` (520px), sem raio, borda esquerda `--ov-borda-forte`, `--ov-sombra-2`, `--ov-superficie-elevada` e os recuos da área segura em cima, à direita e embaixo (o iPad com o app instalado: o cabeçalho fora da barra de status, o fim do corpo e o rodapé fora do indicador de início); `z-index` `--ov-z-dialogo` (o Toast passa por cima). Coluna flex com `overflow: hidden`: dentro, o `.ov-painel-cab`, o `.ov-painel-corpo` (rola) e a `.ov-dados` do Painel, que não herdam a largura, a Folha nem o modo foco (presos ao `.ov-painel`). **Rodapé opcional** `.ov-gaveta-rodape`: borda de cima `--ov-borda`, até 2 botões de 36px à direita, Cancelar antes. **Abaixo de 768px vira Folha móvel pelo próprio CSS**: cheia por padrão (com campo) e de 90%, com alça, com `data-altura="detalhe"` (sem campo, C21); o rodapé ganha a geometria do `.ov-folha-rodape` (botões de 48, mesma largura, área segura), e a caixa troca os recuos de cima e de baixo pelos da Folha, sem somar dois. De 768 a 1023 continua à direita. Entra deslizando da direita, a largura toda, em .22s com `cubic-bezier(.32,.72,0,1)` (`@keyframes ovEntraDaDireita`); abaixo de 768px sobe como a Folha (`ovSobe`); com movimento reduzido, `ovFade`. Sem saída animada, como as outras camadas.
- **Título de seção** (v3.30.0; revisto na v3.33.0, livro da marca, 07/12): `.ov-titulo-secao`, para separar as seções dentro de uma **Gaveta** ou de uma **Folha**. No rótulo (`font: var(--ov-fonte-rotulo)`, 12/16, peso 500), **sem caixa alta e sem letras espaçadas**, cor `--ov-texto-secundario`, `margin: 0 0 8px` (`--ov-esp-2`); a distância de cima é do app (no `.ov-painel-corpo`, o `gap` de 16px). Até a v3.32.0 era 11/16, peso 700, `.12em`, em maiúsculas pelo CSS. Vale para **qualquer elemento** (h2, h3, div): escolha o nível pela hierarquia da janela. **O texto vai em caixa normal no HTML** (`<h3 class="ov-titulo-secao">Informações principais</h3>`) e aparece assim na tela. Contraste do secundário sobre a `--ov-superficie-elevada` (o fundo das duas): 6,58:1 no escuro e 7,28:1 no claro.
- **Folha**: sem `data-altura`, a altura do conteúdo (o "Mais"). Na `"cheia"` some o raio e a alça, e entra a área segura de cima. Os botões do `.ov-folha-rodape` têm 48px e a mesma largura.
- **Movimento reduzido** (`janelas.css` e `casca.css`): as entradas não sobem nem escalam, só aparecem; a barra de tempo continua, porque diz quanto falta.

### Controles

Desde a v3.12.0 (V17: PV-2, PV-3, BV-4, BV-9, BV-10). Botões e campo saíram do `onevessel.css` para o `controles.css`, importável sozinho, com a régua do livro para a suíte inteira. As regras de uso estão em `componentes.md` (Botão, Campo), no `onevessel-docs`.

```html
<button class="ov-btn ov-btn-primario" type="button">Salvar</button>
<button class="ov-btn ov-btn-secundario" type="button">Cancelar</button>
<button class="ov-btn ov-btn-fantasma ov-btn-icone" type="button" aria-label="Imprimir" title="Imprimir"><svg …printer…/></button>  <!-- ícone de 18px pelo pacote (v3.19.0) -->

<!-- Desabilitado com o motivo (v3.19.0): no title e, no toque, escrito abaixo -->
<button class="ov-btn ov-btn-primario" type="button" disabled title="Preencha a embarcação" aria-describedby="motivo-aprovar">Aprovar</button>
<span class="ov-motivo" id="motivo-aprovar">Preencha a embarcação</span>

<!-- Salvando (v3.19.0): não fica desabilitado; rótulo e reticências num span só -->
<button class="ov-btn ov-btn-primario" type="button" aria-busy="true"><span>Salvando<span class="ov-reticencias" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span></span></button>

<div class="ov-campo-grupo">
  <label class="ov-label" for="imo">IMO</label>
  <input class="ov-campo" id="imo" aria-invalid="true" aria-describedby="imo-erro">
  <span class="ov-erro-campo" id="imo-erro"><svg aria-hidden="true">…CircleAlert…</svg>O IMO tem 7 dígitos.</span>
</div>

<textarea class="ov-campo" id="motivo" rows="3"></textarea>

<!-- Interruptor (v3.29.0): nome fixo, estado no aria-checked, palavra do app
     antes do trilho, num contêiner alinhado à direita (a dd, a td) -->
<dd style="text-align: right">
  <button type="button" role="switch" class="ov-interruptor" aria-checked="true" aria-label="Ativo">
    <span class="ov-interruptor-palavra" aria-hidden="true">Ativo</span>
    <span class="ov-interruptor-trilho" aria-hidden="true"></span>
  </button>
</dd>

<!-- Interruptor apagado pela regra (v3.29.0): aria-disabled, motivo logo depois -->
<dd style="text-align: right">
  <button type="button" role="switch" class="ov-interruptor" aria-checked="true" aria-label="Ativo"
          aria-disabled="true" title="Há endereços ativos dentro deste. Desative-os antes." aria-describedby="motivo-cv-p1">
    <span class="ov-interruptor-palavra" aria-hidden="true">Ativo</span>
    <span class="ov-interruptor-trilho" aria-hidden="true"></span>
  </button>
  <p class="ov-motivo" id="motivo-cv-p1">Há endereços ativos dentro deste. Desative-os antes.</p>
</dd>

<!-- Campo de linha: a célula editada dentro da linha da tabela -->
<td><input class="ov-campo" data-densidade="linha" aria-label="Camarote de João Pereira"></td>
```

- **Botão**: 36px no computador e **48px no toque** (`pointer: coarse`; até a v3.11.0, 44), peso 500, raio `ov-raio-md`. O `.ov-btn-sm` (28px) é só do computador: no toque vai a 48 como os outros. O `.ov-btn-icone` fica quadrado (36 ou 48). O `.ov-btn-primario` sob o mouse tem o texto em `ov-fundo` (desde a v3.11.0: 10,99:1 no escuro e 6,40:1 no claro, em vez de 1,72:1).
- **Campo**: 44px no computador e **48px no toque** (v3.19.0, C30; até a v3.18.2, 44 em qualquer tela), texto de 16px, borda `ov-borda-controle`, fundo `ov-superficie-recuada` (o do livro para o campo dentro de cartão, e o mesmo fora dele: no cartão fica recuado, na página um tom acima). **Foco: o anel único do livro** (`outline: 2px solid var(--ov-foco)`, recuo 2px), sem halo e sem trocar a borda; o `outline: none` saiu. Erro: `aria-invalid="true"` põe a borda em `ov-erro`.
- **Rótulo** (`.ov-label`): 14px/500 em `ov-texto`; `small` dentro dele para "(opcional)". Ajuda em `.ov-ajuda` e erro em `.ov-erro-campo`, os dois em 13px.
- **Ícone ao lado do texto** (v3.27.0, RP3): `.ov-btn > svg { flex: none; }`. Numa trilha que pode ficar menor que o botão (o `grid-cols-3` do Tailwind é `repeat(3, minmax(0, 1fr))`), o ícone encolhia até sumir antes do texto; agora fica com o tamanho dele, e onde o rótulo não cabe é o texto que passa da borda: a largura do botão é do app. O `.ov-btn-icone svg` (18px) fica como estava.
- **Interruptor** (v3.28.0, MJ18; T1 a T6 de 26/11): liga e desliga o ativo/inativo de um cadastro, gravando na hora. **Só CSS**, sem núcleo JS: é um `<button type="button" role="switch">`, e Espaço e Enter vêm dele. Trilho 36 × 20 (44 × 24 no toque, alvo de 48), borda `ov-borda-controle` nos dois estados; desligado, fundo `ov-superficie-recuada` e bolinha `ov-neutro`; ligado, fundo `ov-acao` e bolinha `ov-sobre-acao`. A bolinha fica centrada, com 2px de folga nos quatro lados nos dois tamanhos e nos dois estados. A palavra vem **antes** do trilho (v3.29.0, T8), 14/20 peso 500, alinhada à direita dentro da largura reservada de "Inativo" (a reserva sobra à esquerda). O trilho termina **exatamente** na borda direita do conteúdo, como os outros valores alinhados à direita: o botão tem 4px de folga do lado do trilho (`padding: 0 4px 0 6px`) e devolve os mesmos 4px numa margem negativa (`margin-right: -4px`), então o fundo do hover e o anel passam 4px da linha, por cima do padding da célula. Hover `ov-linha-hover`, foco no anel único em volta do trilho e da palavra, 120 ms; com movimento reduzido, a bolinha salta; nas cores forçadas, a bolinha aparece pela borda transparente.
  - **O contrato do app:** o `aria-checked` (`"true"` ligado, `"false"` desligado); o **nome fixo** no `aria-label` ("Ativo" ou "Ativa"), e o trilho e a palavra `aria-hidden` (o leitor diz "Ativo, interruptor, ligado / desligado"); **a palavra é do app**, no gênero do registro (Ativo/Inativo, Ativa/Inativa). **No clique**, o app troca o `aria-checked` e a palavra na hora e põe `aria-busy="true"` enquanto grava (trilho a .6, cursor `progress`), ignorando clique, Espaço e Enter até a resposta; gravou, tira o `aria-busy` e mostra o Toast com Desfazer; falhou, volta ao estado de antes e mostra o Toast de erro com "Tentar novamente" (servidor) ou "Recarregar" (concorrência). O foco fica no interruptor. **Apagado pela regra** (v3.29.0, T3 revisto no T7): **`aria-disabled="true"`**, não o `disabled` (o `disabled` nativo continua funcionando, mas não é mais o recomendado: o clique dele não chega ao app). Fica com a aparência do apagado (trilho e palavra a .6, `cursor: not-allowed`, sem hover), **recebe o foco** com o anel inteiro, e clique, Espaço e Enter chegam ao app, que **não grava** e **mostra o motivo**. O motivo vai no `title` e num `.ov-motivo` **logo depois do botão, no mesmo contêiner** (a dd, a td), com `id` próprio apontado pelo `aria-describedby`: fica na linha de baixo, alinhado à direita, sob o controle, e quebra em linhas mesmo na célula da tabela. No toque, sempre visível; **no computador, o app põe `data-visivel="true"` no `.ov-motivo`** no clique, Espaço ou Enter do apagado (o pacote não esconde: o motivo mostrado fica visível até a regra deixar de valer, quando a tela recarrega, ou até a pessoa sair da tela). Não ponha `aria-busy` num apagado. Sem a função, o app não desenha o interruptor: no lugar, a palavra em texto.
  - **Não use** para Sim/Não de formulário que grava no Salvar (`.ov-segmentado`), para filtro (botão com `aria-pressed`), nem para o que pede Diálogo num dos sentidos ou tira a linha da lista.
- **Ícone do erro** (v3.13.0): o `CircleAlert` do Lucide, 16px, `aria-hidden`, como primeiro filho do `.ov-erro-campo`; o `svg` filho direto não encolhe quando o texto quebra e fica centrado na primeira linha de 18px.
- **`textarea.ov-campo`** (v3.13.0): a altura vem do `rows` do app (`height: auto`), com o mínimo de 44px; padding de 9px em cima e embaixo, que põe a primeira linha de 16/24 na mesma altura do texto do input; `resize: vertical`.
- **Campo de linha** (v3.13.0, a exceção do livro): `data-densidade="linha"` no `.ov-campo` (`input`, `select` ou `textarea`) para o campo que edita uma célula dentro da linha da tabela (ou da lista densa): **36px e texto de 14/20 no computador**, com o fundo, a borda, o raio e o anel do `.ov-campo`; no `textarea`, mínimo de 36 e padding de 7px. **No toque, é o `.ov-campo` de 48 e 16px** (v3.19.0, C30: no toque, todo controle tem 48; até a v3.18.2 ficava em 44), e texto abaixo de 16px faz o Safari do iPhone dar zoom no foco; a linha da tabela cresce com ele no toque. Fica no meio da célula (`vertical-align: middle`): na linha de base, o espaço do descendente fazia a linha crescer (50 no toque). Formulário é sempre o `.ov-campo` sem o atributo.
- **O que muda na tela de quem recebe o `onevessel.css` (a plataforma):** o botão no toque sobe de 44 para 48px; o campo perde o halo e a borda `ov-acao` do foco e ganha o anel; o fundo do campo passa de `ov-fundo` a `ov-superficie-recuada`. No computador com mouse, o botão continua com 36. Das telas, sob o mouse o indicador que é link troca a borda forte pelo realce, e a `.ov-visao` e o segmentado sobem a 48 no toque. A plataforma muda ao adotar a tag, num PR dela.
- **O que muda na tela na v3.13.0:** só a barra de ações em massa, no toque, de 48 para 50px. O resto é classe nova: o `textarea.ov-campo` sem o atributo deixa de ter 44px fixos (vale o `rows`), e o campo de linha só aparece onde o app puser `data-densidade="linha"`.

### Telas

Desde a v3.7.0 (D1 da F5). O CSS que ficava só no `onevessel.css` (e que a Bordo e o Paradas não importam por causa da base) mora no `telas.css`, com os mesmos valores, e o que faltava nasceu lá. As regras de uso estão em `componentes.md`, no `onevessel-docs`.

```html
<!-- Precisa de você: até 5 itens (regra do app); sem item, o vazio -->
<section class="ov-cartao ov-pendencias" aria-labelledby="pv">
  <div class="ov-pendencias-cab">
    <h2 class="ov-titulo-3" id="pv">Precisa de você</h2>
    <span class="ov-tag" data-tom="erro"><span class="ov-tag-ponto"></span>Urgente <span class="ov-tnum">1</span></span>
    <span class="ov-tag" data-tom="atencao"><span class="ov-tag-ponto"></span>Atenção <span class="ov-tnum">2</span></span>
    <a class="ov-pendencias-ver-tudo" href="…">Ver tudo</a>
  </div>
  <ul class="ov-pendencias-lista">
    <li>
      <a class="ov-pendencia" href="…" data-tom="atencao">   <!-- filete reto de 2px na cor da tag (v3.19.0) -->
        <span class="ov-estado ov-pendencia-estado" data-tom="atencao">Atenção</span>
        <span class="ov-pendencia-texto">
          <span class="ov-pendencia-titulo"><span class="ov-pendencia-id">1234</span>Título</span>
          <span class="ov-pendencia-contexto">Contexto</span>
        </span>
        <svg class="ov-pendencia-seta" aria-hidden="true">…</svg>
      </a>
    </li>
    <!-- item sem link: <div class="ov-pendencia">…</div>, o mesmo miolo, sem a seta -->
  </ul>
  <!-- ou: <p class="ov-pendencias-vazio">Nada pendente com você.</p> -->
</section>

<!-- Aba de rota (v3.11.0): link com aria-current, no desenho da visão selecionada -->
<nav class="ov-visoes" aria-label="Conveses">
  <a class="ov-visao" href="…" aria-current="page">Principal</a>
  <a class="ov-visao" href="…">Superior</a>
</nav>

<!-- Visões grandes (v3.18.0): a divisão principal da tela, presa sob a barra superior -->
<div class="ov-visoes" data-tamanho="grande" role="tablist" aria-label="…">
  <button class="ov-visao" type="button" role="tab" aria-selected="true" aria-controls="…" tabindex="0">
    <svg aria-hidden="true">…</svg>Atividades planejadas
    <span class="ov-rotulo">30 atividades aguardando</span><span class="ov-tnum">30</span>
  </button>
  <button class="ov-visao" type="button" role="tab" aria-selected="false" aria-controls="…" tabindex="-1">…</button>
</div>

<!-- Cartão aberto (v3.11.0): o registro do painel -->
<button class="ov-cartao" aria-current="true">…</button>

<!-- Indicadores: 4 colunas, 2 de 768 a 1023px, 1 no celular.
     Filetes: neutro, info, andamento, atencao, atencao-alta (v3.40.0), erro, sucesso -->
<h2 class="ov-titulo-grupo" id="vencimentos">Vencimentos</h2>   <!-- título de grupo (v3.40.0) -->
<div class="ov-indicadores" aria-labelledby="vencimentos">
  <a class="ov-cartao ov-indicador" href="…" data-filete="andamento">…</a>   <!-- filete de status (v3.19.0) -->
</div>

<!-- Tabela: a célula do nome leva .nome; abaixo de 768px vira lista de linhas -->
<table class="ov-tabela">
  <thead><tr><th></th><th>Nome</th><th>Função</th><th>Estado</th></tr></thead>
  <tbody><tr><td><input class="ov-check" type="checkbox" aria-label="…"></td><td class="nome">João Pereira</td><td>Mecânico</td><td><span class="ov-estado" data-tom="sucesso">A bordo</span></td>
    <td class="num">14<span class="ov-so-no-celular"> dias a bordo</span></td><td class="ov-fora-do-celular">…Excluir…</td></tr></tbody>
</table>

<!-- Tabela larga (v3.19.0): a coluna que sai no tablet e a rolagem com sombra -->
<div class="ov-cartao ov-rolagem">
  <table class="ov-tabela">
    <thead><tr><th>Nome</th>…<th data-some-no-tablet>Encerrada em</th><th data-some-no-tablet>Encerrada por</th></tr></thead>
    <tbody><tr><td class="nome">…</td>…<td data-some-no-tablet>…</td><td data-some-no-tablet>…</td></tr></tbody>
  </table>
</div>

<!-- Aviso em bloco (v3.25.0): atencao ou erro; o role é do app -->
<div class="ov-aviso" data-tom="atencao" role="status">
  <svg aria-hidden="true">…</svg>                       <!-- 16px, na cor do texto -->
  <div class="ov-aviso-texto"><p class="ov-aviso-titulo">Importante</p><p>Este link é pessoal.</p></div>
</div>
<p class="ov-aviso" data-tom="erro" role="alert"><svg aria-hidden="true">…</svg><span class="ov-aviso-texto">Não consegui enviar.</span></p>

<!-- Barra de ações em massa: data-flutuante dá a posição e a entrada.
     A ordem conta (v3.36.0): a contagem primeiro, depois as ações, o ✕ com .ov-btn-icone -->
<div class="ov-acoes-massa" data-flutuante role="toolbar" aria-label="3 selecionadas">
  <span>3 selecionadas</span>
  <button class="ov-btn ov-btn-primario ov-btn-sm" type="button">Embarcar</button>
  <button class="ov-btn ov-btn-fantasma ov-btn-icone" type="button" aria-label="Limpar seleção" title="Limpar seleção (Esc)"><svg aria-hidden="true">…</svg></button>
</div>

<!-- Esqueleto: no formato da tela, sem spinner -->
<div aria-busy="true"><div aria-hidden="true">
  <div class="ov-esqueleto-linha"><span class="ov-esqueleto-texto"></span><span class="ov-esqueleto-texto"></span></div>
  <span class="ov-esqueleto" style="height: 120px"></span>
</div></div>
```

- **Tabela numa tela larga** (v3.16.0): dentro da `.ov-tela[data-largura="larga"]`, a partir de 1024px, o `.nome` perde o teto de 320px e as colunas de texto ficam com o espaço; números e datas continuam no tamanho natural (`nowrap`). Abaixo de 1024px o atributo não muda nada (no tablet o nome segue com o teto). Sem `table-layout: fixed`, salvo na tabela que liga as larguras móveis (abaixo). O pacote não põe rolagem lateral na `.ov-tabela`: tabela mais larga que a tela continua como antes, e a rolagem, quando houver, é de um contêiner do app.
- **Larguras móveis das colunas** (v3.43.0): a `.ov-tabela[data-larguras]` fica em **`table-layout: fixed`** de 768px para cima, só na tela (o papel ignora as larguras do usuário) e fora do modo foco; cada `th` com largura própria recebe a `--ov-largura-coluna` em px no `style`, e a coluna elástica (a de texto principal) fica sem ela, com a sobra. O que não cabe corta em reticências: a linha continua com no máximo duas linhas de texto. A **divisa** (`.ov-divisa`, irmã do `button.ov-ordenar`, ou sozinha no `th` que não ordena) fica na borda direita: **8px** de alvo no ponteiro fino, com a linha de 1px em `ov-borda-controle` só no hover e no foco; **24px no toque** (`pointer: coarse`), 12 de cada lado da borda, com a linha sempre à vista — **exceção registrada à regra dos 48px**: 48 tomariam metade de um `th` estreito. No arrasto, a linha em `ov-acao` de 2px; o foco, o anel `ov-foco`; `touch-action: none` só na divisa. A última coluna não tem divisa. Sem o atributo, a tabela não muda. Ver "Larguras móveis das colunas (v3.43.0)".
- **Lista do celular**: abaixo de 768px, **a `.ov-tabela` que tem uma `td.nome`** vira lista de linhas de 64px ou mais, com o nome em cima em 16px e as outras células numa linha de `legenda`, separadas por "·", e divisor `ov-borda`. O cabeçalho sai da tela e continua para o leitor de tela; a célula com `.ov-check` fica à esquerda. O app não troca de classe. Tabela sem `td.nome` (as da plataforma até a v3.6) continua como estava, rolando de lado, e navegador sem `:has()` também.
- **Só na lista, fora da lista** (v3.11.0): dentro da `.ov-tabela`, o `.ov-so-no-celular` (um rótulo, `inline`) só aparece na lista do celular, onde o cabeçalho sai ("12 atividades"); o `.ov-fora-do-celular` (uma célula, ou o `th` dela) some na lista e fica de 768px para cima, no tablet também.
- **Cartão** (v3.11.0): sem sombra em nenhum tema (o livro: cartão em repouso se separa por borda). **Cartão aberto**: `aria-current="true"` no `.ov-cartao` dá borda `ov-acao` e `ov-acao-suave` sobre a superfície, como a linha selecionada da tabela. A regra é fraca (`:where`): a borda de alerta que o app põe numa classe dele, depois do pacote, continua vencendo.
- **Aba de rota** (v3.11.0): a `.ov-visao` também é link de navegação, com `aria-current="page"` na rota aberta, no desenho da selecionada e sem sublinhado. O `tablist` (`aria-selected`) fica para a visão que filtra a mesma tela.
- **Visões grandes** (v3.18.0): `data-tamanho="grande"` no `.ov-visoes`, para a divisão principal de uma tela, que a pessoa troca o tempo todo (o filtro abaixo dela fica nas visões normais). As visões dividem a largura em partes iguais, num controle com cara de cartão: fundo opaco `--ov-superficie`, contorno de 1px `--ov-borda`, raio `--ov-raio-md` nos quatro cantos e divisória de 1px entre as visões; 64px no computador e 56 abaixo de 768px. No botão, ícone e rótulo centrados numa linha; a partir de 768px, o `.ov-rotulo` (a contagem por extenso) centrado numa linha própria abaixo, em `--ov-texto-secundario`; abaixo de 768px ele some e aparece o `.ov-tnum` (o número), na linha do rótulo; o app põe os dois no mesmo botão e o CSS troca. A selecionada (`aria-selected="true"`, ou `aria-current="page"` na aba de rota): fundo `--ov-acao-suave`, filete inferior de 2px `--ov-acao` por sombra interna, rótulo em `--ov-texto` e ícone em `--ov-acao-texto` (o rótulo em `--ov-acao-texto` dava 4,07:1 no tema claro); as outras com o rótulo em `--ov-texto-secundario`. O anel de foco vai para dentro (o cartão corta o que passa da borda). Fica presa sob a barra superior ao rolar (`sticky`, `top: var(--ov-barra-superior)`; abaixo de 768px somando `env(safe-area-inset-top)`, a altura do `.ov-cabecalho-movel`), em `--ov-z-flutuante`, abaixo da barra e dos menus. O teclado é o das visões, no app (setas, Home, End, só a selecionada no Tab); nenhum JS novo.
- **Por que a v3.18.0 é minor:** só regras novas no `telas.css`, todas presas a `.ov-visoes[data-tamanho="grande"]`. Nenhuma regra de antes muda; o `.ov-visoes` sem o atributo fica igual.
- **Visões grandes pela largura do controle** (v3.18.1): a troca do `.ov-rotulo` pelo `.ov-tnum`, e a altura 64/56, olham a largura do próprio controle (`@container`), não a da janela: numa coluna estreita no computador (o Paradas a 1024 com o painel aberto, ~115px por visão) o subtítulo não cabia nos 64px e era cortado. O limite é **400px de controle** (duas visões de 200: o subtítulo pede ~155px de texto e 24 de padding; a consulta mede sem o contorno, 398). O `.ov-visoes[data-tamanho="grande"]` passa a ser contêiner (`container-type: inline-size`, `container-name: ov-visoes`), e a altura vai para as visões (62px, ou 54 no estreito; mais o contorno, 64 e 56), porque um contêiner não se consulta a si mesmo. O `top` com a área segura continua abaixo de 768px de janela (é a barra do celular). O `sticky` e o `z-index` ficam iguais (medidos). **Na adoção:** o controle precisa de largura dada pelo pai (bloco, ou item esticado de flex/grid): com `container-type: inline-size` a largura não vem mais do conteúdo, e num pai `flex` com `align-items: flex-start` (em coluna) ou como item que encolhe ao conteúdo, ele iria a zero. E o rótulo é do app: a 115px por visão nem "Atividades planejadas" cabe; o "Planejadas" com o número cabe (sobra 1px de transbordo a 115).
- **Por que a v3.18.1 é patch:** nenhuma classe nova; as duas correções mexem só nas regras que já existiam, com as alteradas pelo nome no teste da versão. No `janelas.css`, a regra do segundo plano muda a cor e ganha o peso, e um seletor dela com ` .nome` leva o peso ao nome. No `telas.css`, `.ov-visoes[data-tamanho="grande"]` perde o `height` e vira contêiner, a visão troca `height: auto` por `62px`, e as três regras do número saem do `@media (max-width: 767px)` para o `@container ov-visoes (width < 398px)` (a visão também com a altura de 54px); no `@media` fica só o `top`. O `scripts/css-regras.mjs` passa a entrar em `@container`.
- **Ação da linha sem sublinhado** (v3.18.2): `data-abre-linha` marca o botão ou link da célula que faz o mesmo que clicar na linha (abrir o painel ou ir ao registro); dentro da `.ov-tabela` ele não sublinha, nem no hover (`.ov-tabela td [data-abre-linha] { text-decoration: none }`). Um link de célula que leva a outro lugar não leva o atributo e continua sublinhando. O `td` no seletor é de propósito: dá 0,2,1, que vence o `hover:underline` (0,2,0) de um Tailwind 3, fora de camada e depois do pacote (o Paradas); sem ele, a utilidade venceria pela ordem. No Tailwind 4 (a Bordo) a utilidade está em `@layer utilities` e perde para o pacote, que entra fora de camada. Sem `!important`: um `!underline` do app continua vencendo. Mesmo assim, na adoção, o app tira o `hover:underline` da ação da linha.
- **Por que a v3.18.2 é patch:** nenhuma classe nova e nenhuma regra de antes muda; nasce uma regra no `telas.css`, presa a um atributo que os apps já usam na ação da linha, e o que ela tira (o sublinhado) o pacote nunca pôs.
- **Cartão clicável** (v3.12.0): `a.ov-cartao` e `button.ov-cartao` têm cursor de mão e, sob o mouse, o realce do livro, `ov-linha-hover` por cima da superfície; a borda não muda e o cartão aberto fica como está. O `a.ov-indicador` ganhou o mesmo realce no lugar da borda `ov-borda-forte` (o livro cita cartão e indicador na mesma regra); a borda de alerta fica visível sob o mouse. Regras fracas (`:where`), como a do aberto.
- **Barra de ações em massa no toque** (v3.13.0): a `.ov-acoes-massa` tem 50px em `pointer: coarse` (48 de miolo e a borda de 1px dentro), para conter os botões de 48; com 48 eles passavam 1px em cima e embaixo, por cima da borda. No computador continua com 48.
- **Alvos de toque** (v3.12.0): em `pointer: coarse`, a `.ov-visao` e os botões do `.ov-segmentado` têm 48px de altura mínima (eram 32 e 30; o segmentado fica com 56). Uma linha de `.ov-visoes` que quebra ganha outra fileira de 48px, 4px abaixo: 52px a mais por fileira.
- **Miolo do item** (v3.8.0): o `.ov-pendencia-estado` vai ao lado do `.ov-estado`, numa coluna de 88px (as palavras alinham); título (`.ov-pendencia-titulo`, 600, com elipse) e contexto (`.ov-pendencia-contexto`, 12px/16px) em duas linhas; o identificador (`.ov-pendencia-id`, no rótulo 12/16 da fonte do sistema, peso 400, com algarismos tabulares desde a v3.33.0; era mono) antes do título; a seta (`.ov-pendencia-seta`) no fim. Identificador, contexto e seta em `ov-texto-terciario`. **Item sem link** é `div.ov-pendencia`, sem a seta e sem CSS próprio: o realce e o anel de foco são só do `a`. O título da caixa é do app.
- **Indicadores**: a grade é a `.ov-indicadores`, em `div` ou `ul`; o máximo de 4 é do app. Em `ul`, desde a v3.8.0 o `li` é flex e o cartão ocupa a altura dele: os cartões de uma linha ficam da mesma altura nas duas formas. A grade continua 4/2/1 (1 coluna até 767px).
- **Barra de ações em massa**: `data-flutuante` põe a `.ov-acoes-massa` fixa, centrada, 24px acima do rodapé e da área segura (no celular, acima da `.ov-barra-inferior`), em `--ov-z-flutuante` e `--ov-fundo-barra` sem desfoque, entrando de 12px em 180ms. Sem o atributo, a caixa é a da v3.6. Com ela na tela, a `.ov-toasts` leva `data-com-barra`. Esc e ✕ limpam a seleção no app. Abaixo de 768px, em duas linhas (v3.36.0; a marcação e o espaço que a lista reserva estão na seção da versão).
- **Aviso em bloco** (v3.25.0): `.ov-aviso`, uma frase que fica na tela, dentro do conteúdo (o que flutua e some é o Toast). Tons da tag pastel, com o mesmo vocabulário da `.ov-tag`: `data-tom="atencao"` (precisa de uma ação de alguém) e `data-tom="erro"` (não deu certo); sem `data-tom`, a tag neutra. Texto sobre o próprio fundo com 6,15:1 (atenção) e 6,80:1 (erro) no claro, 9,99:1 e 9,39:1 no escuro sobre `--ov-superficie`. O ícone (`svg` filho direto, 16px) vem do app e herda a cor do texto; `.ov-aviso-texto` leva a frase (num `p` ou num `div` com parágrafos), e `.ov-aviso-titulo`, opcional, fica em 600. O `role` (`status` ou `alert`) é do app.
- **Esqueleto**: `.ov-esqueleto` é o bloco (o app dá a altura; 48px sem ela), `.ov-esqueleto-texto` uma linha de texto (o app dá a largura) e `.ov-esqueleto-linha` uma linha de tabela (44px; 64px no celular). Também serve uma `<tr>` da `.ov-tabela` com um `.ov-esqueleto-texto` por célula. Pulsa só na opacidade.
- **Movimento reduzido** (`telas.css`): a barra de massa só aparece, já no lugar (`ovFade`, da casca), e o esqueleto não pulsa.
- **Teclado da tabela** (↑↓, Enter, X): o núcleo é o `js/teclas-da-tabela.js` desde a v3.8.0 (ver `js/`); quem diz onde está o foco dentro da linha é a tabela, no app.

### Livro v4 (v3.19.0)

CSS e tokens da direção visual e das regras C de 30 e 31/10 (livro v4) e o bloco A da antiga v3.18.3. Nenhum `js/` novo (plural, data e hora e os núcleos de teclado vão na v3.20.0). As regras de uso estão no `livro-da-marca.md` e no `componentes.md` (Estado, Precisa de você, Indicador, Botão, Campo, Tabela, Visões e filtros, Casca), no `onevessel-docs`.

```html
<!-- Estado de fluxo: ponto + palavra; Em andamento no amarelo, só no ponto -->
<span class="ov-estado" data-tom="andamento">Em andamento há 3h10</span>

<!-- Tag pastel: situação ou alerta do registro; sem data-tom, neutra -->
<span class="ov-tag" data-tom="info">A bordo</span>
<span class="ov-tag">Arquivada</span>
<!-- Com ponto e contagem, só no cabeçalho do "Precisa de você" -->
<span class="ov-tag" data-tom="erro"><span class="ov-tag-ponto"></span>Urgente <span class="ov-tnum">2</span></span>
<!-- Tag forte: só o Crítico, com o ícone -->
<span class="ov-tag" data-tom="critico"><svg …triangle-alert…/>Crítico</span>
```

- **Tokens novos** (`tokens.json`, o `tokens.css` gerado): `ov-status-andamento` (`#facc15` nos dois temas; ponto, filete e barra, nunca texto: 1,53:1 sobre o branco, a exceção do livro), `ov-critico` (`#f87171` / `#dc2626`, fundo da tag forte, texto `ov-sobre-erro`: 7,18:1 e 4,83:1), `ov-tag-<tom>-fundo` e `ov-tag-<tom>-texto` para neutro, info, atencao, erro e sucesso, e `ov-destaque-texto` (`#fb923c` / `#9a4508`). O texto de cada tag dá, sobre o próprio fundo composto em `ov-superficie`, `ov-superficie-elevada` e `ov-fundo`, no mínimo 7,74:1 no escuro e 6,15:1 no claro (o teste da versão calcula). O `ov-destaque-suave` não muda. O preset do Tailwind lê o `tokens.json` e já traz as cores novas.
- **Estado e tags** (`casca.css`): `.ov-estado[data-tom="andamento"]`; `.ov-tag` (12/16, 500, padding 2px 8px, `ov-raio-sm`, sem ícone) com `data-tom` neutro, info, atencao, erro e sucesso; `.ov-tag-ponto` (6px, na cor do tom: `ov-neutro`, `ov-info`, `ov-atencao`, `ov-erro`, `ov-sucesso`); a contagem em `.ov-tnum` (algarismos tabulares dentro da tag também sem o `onevessel.css`); `.ov-tag[data-tom="critico"]` com o ícone de 14px em `currentColor`.
- **Filetes** (`telas.css`): `.ov-indicador[data-filete="neutro|info|andamento|atencao|atencao-alta|erro|sucesso"]` (o `atencao-alta` desde a v3.40.0), 3px à esquerda por `box-shadow: inset`, não por borda. **Em alerta** (`.ov-indicador[data-alerta="true"]`), a borda e o filete vão a `ov-destaque`: o filete de alerta substitui o de status, com ou sem `data-filete` (a regra do alerta desceu para logo depois dos filetes, com a mesma força, e vence pela ordem). `.ov-pendencia[data-tom="erro|atencao"]`, filete reto de 2px na cor da tag. O `.ov-progresso` continua por `--estado-cor`: a barra em segmentos é um `span` por status, cada um com a cor dele (no exemplo).
- **Contador** (`.ov-contador-destaque`): o texto passa a `ov-destaque-texto`: no claro, de 4,26 para 5,52:1 sobre o próprio fundo; no escuro, a mesma cor (5,99:1 sobre `ov-superficie`, 5,37:1 sobre `ov-superficie-elevada`). No "Precisa de você", os apps trocam o contador pelas tags Urgente e Atenção.
- **Visão selecionada** (`.ov-visao[aria-selected="true"]`, `[aria-current="page"]`): fundo `ov-acao-suave`, contorno de 1px `ov-acao` por sombra interna e rótulo em `ov-texto` peso 600 (14,2:1 no claro, 12,0:1 no escuro). As visões grandes não mudam: a regra delas continua vencendo pela força, e ganha o `font-weight: 500` dela para não herdar o 600.
- **Toque** (`pointer: coarse`): o `.ov-campo` com 48 (o `textarea` com 48 de mínimo e padding de 11px), o campo de linha também (48 e 16px); `.ov-abas-internas button` com 48 (`janelas.css`); `.ov-superior .ov-conta` com 48 (era 36: a força da regra da barra vencia o 48 da conta); `.ov-chip-filtro` com 48 de altura mínima e o ✕ com 48×48 (era 22; o ícone continua o de 14px do app).
- **Paleta**: no item realçado, o `.meta` vai a `ov-texto-secundario` (5,33:1 no escuro; era 4,22:1).
- **Botão** (`controles.css`): desabilitado a `opacity: .6` (era .45); `.ov-btn-icone svg` com 18px, sem encolher (o app deixa de passar `size`); `.ov-btn[aria-busy="true"]` com `cursor: progress`; `.ov-reticencias`, três pontos que acendem em sequência, só por opacidade, 1,2 s por ciclo, parados e visíveis com `prefers-reduced-motion`; `.ov-motivo`, 12/16 em `ov-texto-terciario`, 4px acima, escondido fora do toque e visível em `pointer: coarse`.
- **Contrato do "Salvando…"**, que o CSS não garante e o app cumpre: com `aria-busy="true"`, o app **ignora todo clique e Enter no botão até a resposta** — o botão não fica `disabled`, então continua clicável, e é essa guarda que evita o duplo envio; troca o rótulo pelo gerúndio ("Salvando", "Enviando") seguido das `.ov-reticencias` (`aria-hidden`), com o rótulo e as reticências num `span` só (soltos no botão, o gap de 8px do `.ov-btn` os separaria); mantém a variante e a largura; e, quando o servidor responde, tira o `aria-busy` e volta ao rótulo normal ou ao erro.
- **Contrato do `.ov-motivo`**: o motivo tem `id` próprio, o botão desabilitado aponta para ele por `aria-describedby` (escondido fora do toque, ele continua valendo como descrição), e o mesmo texto vai no `title` do botão (o computador mostra no mouse; no toque o `title` não existe, e o motivo aparece escrito abaixo).
- **Tabela no tablet** (C5): entre 768 e 1023px, `th` e `td` com `data-some-no-tablet` na `.ov-tabela` saem (o `data-principal` é do modo foco; abaixo de 768 a lista do celular tem as células todas). **`.ov-rolagem`**, o contêiner da tabela que ainda transborda: `overflow-x: auto` e a sombra na borda do lado que tem conteúdo escondido, só com CSS (as capas com `background-attachment: local` cobrem as sombras, presas na caixa, quando se chega à ponta). A capa tem a cor `--rolagem-fundo` (sem ela, `ov-superficie`, a do cartão). A sombra é o `ov-texto-secundario` (`--rolagem-sombra` troca), claro no escuro e escuro no claro, a 40% na borda (a cor começa em −150% do raio; sem `color-mix`, que tablet antigo não tem): 2,2:1 sobre `ov-superficie` e `ov-superficie-elevada` no escuro e 1,9:1 no claro. Uma sombra escura não se vê no escuro (o `ov-veu` dava 1,1:1).
- **Pular para o conteúdo** (C25, `casca.css`): `.ov-pular`, primeiro elemento da página, um link para o `h1` da tela; fora da tela até o `:focus-visible`, aí no topo à esquerda (somando a área segura), acima de tudo (`--ov-z-toast` + 1), com o anel do livro; 48 no toque. O `h1` leva `id` e `tabindex="-1"`.
- **Conta** (C26, L8): mora só na barra superior a partir de 768px; o rodapé da lateral fica só com o Recolher. As regras `.ov-conta` da lateral ficam no `casca.css` até os apps adotarem (a base é a mesma da barra superior).
- **Alteradas pelo nome** (o teste da versão cobra cada uma; o resto das fixtures da v3.18.2 fica igual regra a regra): no `controles.css`, `.ov-btn:disabled` e, no toque, `.ov-campo[data-densidade="linha"]` e `textarea.ov-campo[data-densidade="linha"]`; no `telas.css`, `.ov-visao[aria-selected="true"]`, `.ov-visao[aria-current="page"]`, `.ov-visoes[data-tamanho="grande"] > .ov-visao:is([aria-selected="true"], [aria-current="page"])`, `.ov-contador-destaque` e `.ov-indicador[data-alerta="true"]` (ganha o filete e desce para depois dos filetes; a única velha que muda de lugar). No `casca.css`, no `janelas.css` e no `tokens.css` nenhuma regra muda: só nascem.
- **Por que a v3.19.0 é minor:** classes, tokens e regras novas (`.ov-tag`, `.ov-tag-ponto`, `.ov-motivo`, `.ov-reticencias`, `.ov-rolagem`, `.ov-pular`, os filetes e o `data-some-no-tablet`), e as regras que mudam de valor estão na lista acima.
- **O que muda na tela dos apps ao adotar:** todo `.ov-btn-icone` passa a desenhar o ícone com 18px (o app tira o `size`); a visão selecionada fica preenchida em `ov-acao-suave`, com contorno `ov-acao` e rótulo 600 (antes `ov-item-ativo` com contorno `ov-borda-forte` e 500); no toque, todo campo vai a 48px, o campo de linha também, e as abas internas, a conta da barra superior e o chip de filtro com o ✕ vão a 48; o texto do contador de pendências escurece no claro; o indicador em alerta ganha o filete laranja de 3px à esquerda; o desabilitado fica menos apagado (0,6); e o `.meta` do item realçado da paleta clareia no escuro. O resto só aparece onde o app puser a classe ou o atributo novo.

### Texto, datas e teclado (v3.20.0)

Seis núcleos novos em `js/`, das decisões C de 31/10 (C8, C18, C19, C10) e do bloco D do livro v4. Nenhum CSS, token ou `js/` de antes muda. As regras de uso estão no `livro-da-marca.md` (Tom e escrita; Acessibilidade) e no `componentes.md` (Lista de cards, Visões e filtros, Painel lateral, Menu), no `onevessel-docs`. Como os outros núcleos: lógica pura, sem DOM e sem framework; o app descreve a tecla (`{ key, ctrlKey, metaKey, altKey, shiftKey }`, o `TeclaPressionada` do `teclas-do-painel.js`) e aplica a ação. **Com Ctrl, ⌘, Alt ou Shift, setas, Home, End e Enter não são dos núcleos** (como na tabela e no painel; Alt ← é o voltar do navegador); só o Esc e o Tab do menu fecham com qualquer modificador.

**Plural** (`texto.js`, C8): nunca "(s)"; singular só para 1; zero com número; o número em pt-BR.

```js
import { plural, palavra } from 'onevessel-ui/js/texto.js'

plural(3, 'pessoa', 'pessoas')       // "3 pessoas"
plural(0, 'atividade', 'atividades') // "0 atividades"
plural(1234, 'pessoa', 'pessoas')    // "1.234 pessoas"
palavra(1, 'dia', 'dias')            // "dia" (só a palavra, para quem já escreve o número)
```

**Data e hora** (`datas.js`, C18): sempre no fuso de Brasília (`FUSO_DE_BRASILIA`, `America/Sao_Paulo`, V2 de 31/10), nunca o do aparelho nem o do processo (na Vercel, UTC: o instante 02:30Z ainda é o dia anterior em Brasília); 24 h, sem segundos, sem "h" na hora. Aceita `Date`, texto ISO e milissegundos; vazio ou inválido devolve `""`. **Texto só com a data** (`"2026-10-26"`, a chave de dia do Paradas) é o dia de Brasília que ele nomeia, à meia-noite. Um `Date` é sempre instante: a data de `type="date"` que a Bordo grava à meia-noite UTC (os documentos do despacho) continua no `formatarData` dela, que lê em UTC. O "às" da frase ("encerrada em 26/10/2026 às 09:00") é do app.

```js
import { data, dataHora, dataHoraCurta, decorrido, diaRelativo, title } from 'onevessel-ui/js/datas.js'

data(i)                          // "26/10/2026"
dataHora(i)                      // "26/10/2026 09:00" (registro histórico)
dataHoraCurta(i)                 // "27/10 20:00" no ano corrente (sem vírgula desde a v3.24.0); de outro ano, a dataHora
decorrido(Date.now() - inicio)   // "agora" · "há 45 min" · "há 3h" · "há 3h05" · "há 2 dias"
diaRelativo(i)                   // "hoje" · "ontem" · "24/10/2026"
title(i)                         // a dataHora, para o title de toda forma curta ou relativa
```

```html
<time datetime="2026-10-27T23:00:00Z" title="27/10/2026 20:00">27/10 20:00</time>
<span class="ov-estado" data-tom="andamento" title="31/10/2026 06:55">Em andamento há 3h05</span>
```

`decorrido` recebe milissegundos (negativo, de relógio adiantado, é "agora"); os minutos depois da hora vão com dois dígitos e só quando não são zero. `dataHoraCurta` e `diaRelativo` recebem um `agora` opcional (o teste passa um fixo).

**Teclado das abas** (`teclas-das-abas.js`, C19), para as visões (`.ov-visoes`) e as abas internas do painel (`.ov-abas-internas`): ←→ com volta, Home, End; o resto é `null`. **A troca acontece no foco** (o app ativa a aba que recebe o foco, no mesmo passo) e **só a ativa entra no Tab** (`tabindex="0"` nela e `-1` nas outras, do app, como o `role`, o `aria-selected` e o `aria-controls`). Sem aba ativa (`atual` -1), → vai à primeira e ← à última.

```js
import { abaDeDestino } from 'onevessel-ui/js/teclas-das-abas.js'

function aoTeclar(evento) {                    // no role="tablist"
  const destino = abaDeDestino(atual, abas.length, evento)
  if (destino === null) return
  evento.preventDefault()
  ativar(abas[destino].id)                     // aria-selected, tabindex 0/-1 e o painel
  botoes[destino].focus()
}
```

**Teclado da Lista de cards** (`teclas-da-lista.js`, C10): uma parada de Tab por lista; ↑↓ entre cards **sem volta** (no primeiro, ↑ não faz nada), Home, End; Enter abre e fecha o card em foco; Esc dentro do card devolve o foco ao card. `acaoDaTeclaNaLista(tecla, indice, total, alvo)` devolve `{ foco: i }`, `{ alternar: i }`, `{ voltarAoCard: i }` ou `null` (o app não chama `preventDefault`). `indice` é o card onde está o foco; `alvo` diz onde, dentro dele:

| `alvo` | O foco está | ↑↓ Home End | Enter | Esc |
| --- | --- | --- | --- | --- |
| `'card'` | no próprio card (o elemento com o `tabindex`) | andam entre cards | `{ alternar }` | `null` |
| `'controle'` | num botão ou link do card | andam entre cards (como da Excluir na linha da tabela) | `null` (é do botão) | `{ voltarAoCard }` |
| `'campo'` | num campo de texto ou de escolha do card | `null` (cursor do campo) | `null` (a quebra de linha do `textarea`) | `{ voltarAoCard }` |

**Num campo de texto dentro do card, o núcleo ignora ↑↓, Home, End e Enter**: são do campo. Só o Esc volta ao card; um campo que usa o Esc (uma lista aberta) chama `preventDefault`, e o app não pergunta ao núcleo com `evento.defaultPrevented`. Para classificar o foco, o `ehCampo` do `teclas-do-painel.js` serve.

**Os controles do card só entram no Tab no card ativo.** O card ativo é o de `cardDoTab(total, ultimoComFoco)` (o último que teve o foco, se ainda está na lista; senão o primeiro; -1 com a lista vazia): ele leva `tabindex="0"` e os outros cards `tabindex="-1"`; **os botões, links e campos de todo card que não é o ativo levam `tabindex="-1"`**, e os do ativo ficam sem `tabindex` (na ordem natural). Quando o foco entra noutro card (setas, clique), ele vira o ativo e os `tabindex` trocam. No índice de dias do Paradas, a lixeira só entra no Tab da linha em foco, pela mesma regra.

```js
import { acaoDaTeclaNaLista, cardDoTab } from 'onevessel-ui/js/teclas-da-lista.js'
import { ehCampo } from 'onevessel-ui/js/teclas-do-painel.js'

function aoTeclar(evento) {                    // na lista
  if (evento.defaultPrevented) return
  const card = evento.target.closest('[data-card]')
  const indice = cards.indexOf(card)
  const alvo = evento.target === card ? 'card' : ehCampo(evento.target) ? 'campo' : 'controle'
  const acao = acaoDaTeclaNaLista(evento, indice, cards.length, alvo)
  if (!acao) return
  evento.preventDefault()
  if ('foco' in acao) cards[acao.foco].focus()
  else if ('alternar' in acao) alternar(acao.alternar)
  else cards[acao.voltarAoCard].focus()
}
```

**Teclado do Menu** (`menu-nucleo.js`, bloco D): o ⋮, o "+ Filtro", o "Exibir", o seletor de embarcação e o menu da conta. ↑↓ com volta, Home, End; Esc fecha e devolve o foco ao gatilho; Tab (e Shift Tab) fecha **sem** `preventDefault`, e o foco segue; Enter e Espaço são do próprio item (botão ou link de verdade). `acaoDaTeclaNoMenu(tecla, atual, total)` devolve `{ foco: i }`, `{ fechar: true, devolverFoco }` ou `null`. Abrir, posicionar, focar o primeiro item, fechar no clique fora, na rolagem e no redimensionar ficam no app; o Esc o app ouve no `document`, para fechar mesmo com o foco fora do menu. O aviso do "+ Filtro" conta como item (focável, `aria-disabled`). Desde a v3.22.0, o item desabilitado do menu tem estilo no pacote (`.ov-menu-item[aria-disabled="true"]`, na seção da versão).

```js
import { acaoDaTeclaNoMenu } from 'onevessel-ui/js/menu-nucleo.js'

function aoTeclar(evento) {                    // no role="menu" (e o Esc no document)
  const itens = [...menu.querySelectorAll('[role^="menuitem"]')]
  const acao = acaoDaTeclaNoMenu(evento, itens.indexOf(document.activeElement), itens.length)
  if (!acao) return
  if ('foco' in acao) { evento.preventDefault(); itens[acao.foco].focus() }
  else fechar(acao.devolverFoco)               // Esc: foca o gatilho; Tab: deixa o foco seguir
}
```

**"+ Filtro"** (`filtro-nucleo.js`, bloco D): `menuDoFiltro(campos, emUso, opcoes)` devolve `{ itens, aviso }`. `itens` são os campos da visão que ainda não filtram e têm **duas opções ou mais** na lista, na ordem dos campos; sem nenhum, `aviso` é `TODOS_EM_USO` ("Todos os filtros em uso") quando algum filtro está em uso, e `NADA_PARA_FILTRAR` ("Nada para filtrar nesta lista") quando nenhum está — o critério do Paradas #104, aceito em 29/10. **O botão nunca some** (28/10, AJ4): sem itens, o menu abre com o aviso, um `menuitem` com `aria-disabled`, focável, sem ação. O segundo passo (os valores do campo, com "Voltar") e os chips são do app.

```js
import { menuDoFiltro } from 'onevessel-ui/js/filtro-nucleo.js'

const { itens, aviso } = menuDoFiltro(['tipo', 'empresa', 'turno'], Object.keys(filtros), (campo) => valoresNaLista(campo))
// itens: ['empresa']   aviso: null
// sem itens: aviso "Todos os filtros em uso" ou "Nada para filtrar nesta lista"
```

- **Por que a v3.20.0 é minor:** só arquivos novos em `js/` (seis `.js` com os seus `.d.ts`, todos em `exports`). Os CSS, o `tokens.json` e os `js/` de antes ficam com os bytes da v3.19.0 (o teste da versão cobra pelo sha256).
- **O que muda na tela dos apps ao adotar:** nada, até o app trocar o código dele pelo núcleo. Ao trocar: datas e horas que hoje saem no fuso do aparelho (o `formatDiaHora` e o `formatDataHora` do Paradas) passam ao de Brasília; o "(s)" sai; o milhar ganha o ponto; as abas do `PainelDaTt` ganham Home e End; o "+ Filtro" da Bordo deixa de sumir e deixa de oferecer campo de uma opção só.

### Tabela de registros e duração (v3.21.0)

O que Pessoas (Bordo), Templates e o Histórico (Paradas) precisam da direção visual de 30/10 e do livro v4: coluna ordenável, célula de duas linhas, cursor de mão na linha que abre e os cantos do painel no modo foco; e a `duracao` em `js/datas.js`. As regras de uso estão no `componentes.md` (Tabela, Painel lateral, Estado), no `onevessel-docs`.

```html
<thead><tr>
  <th aria-sort="ascending"><button class="ov-ordenar" type="button">Nome<svg …arrow-up…/></button></th>
  <th aria-sort="none"><button class="ov-ordenar" type="button">Empresa<svg …arrow-up…/></button></th>
  <th>Situação</th>
  <th class="num" aria-sort="none"><button class="ov-ordenar" type="button">Dias a bordo<svg …arrow-up…/></button></th>
</tr></thead>
<tbody>
  <tr>
    <td class="nome"><button type="button" data-abre-linha>Ana Souza</button><span class="ov-celula-sub">Tripulante · Cozinheira</span></td>
    <td>BRAM<span class="ov-celula-sub">12 x 12</span></td>
    <td><span class="ov-tag" data-tom="info">A bordo</span></td>
    <td class="num">14</td>
  </tr>
</tbody>
```

- **Coluna ordenável** (`telas.css`): o `th` leva `aria-sort` (`"ascending"`, `"descending"` ou `"none"`) e dentro um `button.ov-ordenar` que ocupa o `th` todo (o `th` perde o padding; o botão tem os 12px), sem borda nem fundo, com a fonte e a cor do cabeçalho, e a seta à direita do texto: um `svg` do app, o **`arrow-up`** do Lucide, a 14px, em `ov-texto-terciario`. **Sem ordem** (`"none"` ou sem `aria-sort`), a seta fica **fraca** (`opacity: .5`) e volta inteira no hover e no foco do botão — escolhida em vez de sumir, para a coluna ordenável se ver também no toque, onde não há hover. **Na coluna ordenada**, texto e seta em `ov-texto`; crescente, a seta para cima; decrescente, virada para baixo (`scaleY(-1)`). A `.num` alinha o botão à direita. Foco com o anel do livro (2px `ov-foco`, por dentro do `th`); 48 no toque. Um clique ordena, outro inverte, a ordem não vai à URL: isso é do app, que troca o `aria-sort` e as linhas.
- **Segunda linha da célula** (`.ov-celula-sub`): bloco embaixo do texto principal, em `legenda` (13/18, peso 400) e `ov-texto-terciario`, cortado em reticências — Nome com tipo e função, Empresa com turno, Documentos empilhados. A linha de 44px cabe as duas (20 + 18). Na lista do celular (abaixo de 768) continua visível, embaixo do principal.
- **Cursor da linha que abre**: a linha com `[data-abre-linha]` fica com `cursor: pointer`, e tudo dentro dela por herança; a própria ação também, porque um `button` volta à seta (o preflight do Tailwind 4, na Bordo). Campo, checkbox e outro botão da linha ficam com o cursor deles: o pacote os põe em `cursor: auto` por um seletor em `:where()`, sem força, e a classe do controle (o `pointer` do `.ov-btn`) vence. **Contrato:** um cursor próprio num controle da linha vem de classe do pacote ou de regra fora de camada; um utilitário do Tailwind 4 (em `@layer utilities`) perde para o pacote, que não tem camada. Linha sem `[data-abre-linha]` não muda.
- **Painel no modo foco** (`janelas.css`): cantos `ov-raio-lg` nos quatro lados, a 8px do topo, da direita e do pé da área para o raio se ver (o `sticky` desce 8 e a altura perde 16). A largura segue a mesma conta (o que sobra, mínimo 520), agora ao lado da margem de 8: a 1440, a lista continua com 360 e o painel fica 8px mais estreito; a 1024 com a lateral aberta, o painel mantém 520 e a lista cede mais 8. A borda `ov-borda-forte` passa a dar a volta toda (só à esquerda, ela afinaria nas curvas), e o `.ov-painel-corpo` arredonda o pé para a barra de rolagem não passar por cima do canto. Abaixo de 1024 nada muda (Folha móvel).
- **Duração** (`datas.js`): `duracao(ms)` é o tempo sem o "há", nas mesmas faixas e no mesmo formato do `decorrido`; negativo ou o que não é número, `""`. O `decorrido` passa a ser "agora" (menos de 1 min, ou negativo) ou "há " e a `duracao`, com as mesmas saídas de antes.

```js
import { decorrido, duracao } from 'onevessel-ui/js/datas.js'

duracao(30 * 1000)               // "menos de 1 min"
duracao(45 * 60 * 1000)          // "45 min"
duracao(fim - Date.now())        // "3h" · "2h05" · "1 dia" · "2 dias"; negativo, ""
`Parada ${decorrido(Date.now() - inicio)}`  // "Parada há 2h05"
`Jornada: faltam ${duracao(fim - Date.now())}`  // "Jornada: faltam 2h05" (o "falta/faltam" é do app)
```

- **Alteradas pelo nome** (o teste da versão cobra; o resto das fixtures da v3.20.0 fica igual regra a regra): no `janelas.css`, `[data-painel="foco"]:has(> .ov-painel) > .ov-painel` (o `top`, a `height`, a `margin`, a borda em volta e o `border-radius`). No `telas.css` nenhuma regra muda: só nascem.
- **Por que a v3.21.0 é minor:** classes, regras e uma função novas (`.ov-ordenar`, `.ov-celula-sub`, o cursor da linha, o pé arredondado do corpo no modo foco e a `duracao`), e a única regra que muda de valor está na lista acima.
- **O que muda na tela dos apps ao adotar:** o painel no modo foco ganha os cantos e a margem de 8 (e fica 8px mais estreito); toda linha que já tem `[data-abre-linha]` passa a mostrar a mão em qualquer ponto, o nome inclusive. O resto só aparece onde o app puser a classe ou o `aria-sort`.

### "Atenção" na nota e item de menu desabilitado (v3.22.0)

A U5 e o pendente do Menu, decididos em 02/11: no indicador em alerta, o "Atenção" vai para a linha da nota; e o item de menu desabilitado por regra momentânea, que a Bordo tinha com estilo local. As regras de uso estão no `componentes.md` (Indicador, Menu), no `onevessel-docs`.

```html
<!-- Com nota: o alerta dentro dela, no fim. -->
<a class="ov-cartao ov-indicador" href="…" data-filete="neutro" data-alerta="true">
  <div class="ov-indicador-rotulo">Aguardando chegada</div>
  <div class="ov-indicador-valor">3</div>
  <div class="ov-indicador-nota"><span>3 atividades</span><span class="ov-indicador-alerta">Atenção</span></div>
</a>
<!-- Sem nota: no rótulo, como antes. -->
<a class="ov-cartao ov-indicador" href="…" data-alerta="true">
  <div class="ov-indicador-rotulo">Embarcados sem leito<span class="ov-indicador-alerta">Atenção</span></div>
  <div class="ov-indicador-valor">2</div>
</a>
```

- **"Atenção" na linha da nota** (`telas.css`): com o `.ov-indicador-alerta` dentro da `.ov-indicador-nota`, a nota vira flex: o texto (num `span`) quebra à esquerda, e o "Atenção" fica à direita (o `margin-left: auto` de sempre, sem encolher), alinhado à **última linha** da nota (`align-items: last baseline`; quem não tem, `flex-end`), com 8px de folga. Cartão sem nota: o "Atenção" continua no rótulo, pela regra de antes. Cartão sem alerta não muda.
- **Cor do "Atenção":** `ov-destaque-texto` (claro `#9a4508`, escuro `#fb923c`), 12px. Sobre o `.ov-cartao` (`ov-superficie`), medido no navegador: **6,50:1 no claro** e **7,75:1 no escuro** (mínimo 4,5:1). A borda e o filete do alerta continuam em `ov-destaque`.

```html
<div class="ov-menu" role="menu" aria-label="Ações de Ana Souza">
  <button class="ov-menu-item" role="menuitem" type="button"><svg …pencil…/>Editar</button>
  <div class="ov-menu-sep" role="separator"></div>
  <button class="ov-menu-item" role="menuitem" type="button" data-tom="perigo" aria-disabled="true" aria-describedby="motivo-excluir" title="Tem embarques ou alocações no histórico."><svg …trash-2…/>Excluir…</button>
  <p class="ov-motivo" id="motivo-excluir">Tem embarques ou alocações no histórico.</p>
</div>
```

- **Item de menu desabilitado** (`casca.css`): `.ov-menu-item[aria-disabled="true"]` com texto e ícone em `ov-texto-terciario`, **sem opacidade** (U7, 02/11), inclusive com `data-tom="perigo"`: o vermelho sai no desabilitado. `cursor: not-allowed` e sem o realce do hover; o `:focus-visible` mantém o fundo e o anel inteiros. O **anel** (2px `ov-foco`, por dentro do item) medido no navegador sobre o fundo do menu (`ov-superficie-elevada`): **7,20:1 no claro e 8,74:1 no escuro**; sobre o fundo do item em foco, 6,46:1 e 7,79:1 (mínimo 3:1). A 0,6 de opacidade, a primeira proposta, o anel ficava a 2,92:1 no claro. **Contrato:** `aria-disabled="true"`, nunca o atributo `disabled` (que tira o item do foco: as setas do menu têm de passar por ele, e o leitor de tela o lê com o motivo); o app não liga a ação ao item e não fecha o menu no clique nem no Enter dele (o `menu-nucleo.js` não executa item nenhum: Enter e Espaço são do próprio item). O motivo vai num `.ov-motivo` logo depois do item, dentro do menu, com `id` próprio apontado pelo `aria-describedby` do item, e o mesmo texto no `title` (o computador mostra no mouse). Escrito só no toque (`pointer: coarse`), em 12/16 `ov-texto-terciario`, com o recuo do texto do item (36px: 10 de padding, 16 do ícone, 10 de espaço).
- **Alteradas pelo nome** (o teste da versão cobra; o resto das fixtures da v3.21.0 fica igual regra a regra): no `telas.css`, `.ov-indicador-alerta` (a cor, de `ov-destaque` para `ov-destaque-texto`). No `casca.css` nenhuma regra muda: só nascem.
- **Por que a v3.22.0 é minor:** regras novas (a nota com o alerta, o item desabilitado e o motivo dele), e a única regra que muda de valor está na lista acima. Nenhum `js/` muda.
- **O que muda na tela dos apps ao adotar:** o "Atenção" que já está no rótulo fica um pouco mais escuro no claro (`#b45309` → `#9a4508`; no escuro o valor é o mesmo). Ir para a nota e o item desabilitado só aparecem onde o app mudar o HTML; a Bordo tira o `opacity-60` e o `cursor` local do Excluir (o `px-2.5` do motivo também: o pacote recua 36), e o Excluir desabilitado deixa de ser vermelho.

### Lateral com o painel no modo foco (v3.23.0)

O AJ8, opção (a), decidido em 03/11: entre 1024 e 1279px de janela, abrir o painel no modo foco recolhe a barra lateral sozinha, e a lista ganha uns 184px. As regras de uso estão no `componentes.md` (Painel lateral, Modo foco), no `onevessel-docs`.

- **A regra:** com o painel de um `[data-painel="foco"]` aberto e a janela entre 1024 e 1279px, a lateral se recolhe; ao fechar o painel, volta ao estado de antes. Se a pessoa alternar a lateral com o painel aberto, vale a escolha dela até fechar o painel: trocar de registro (as setas, outra linha) não recolhe de novo. Abaixo de 1024 (o painel é a Folha) e a partir de 1280, o painel não mexe na lateral.
- **A escolha guardada não muda:** `lateralNoFoco` só diz o que mostrar; não lê nem grava o `ov-lateral`. Quem grava continua sendo o clique, pelo `alternarLateral`, e o clique é escolha da pessoa: com o painel aberto ele também grava (reabrir grava `"aberta"`, o mesmo que já estava; recolher de novo grava `"recolhida"`, que vale depois de fechar).
- **Por que JS e não só CSS:** um bloco `@media (min-width: 1024px) and (max-width: 1279px)` com `.ov-casca:has([data-painel="foco"] > .ov-painel)` recolheria sem tocar no armazenamento, mas não deixaria a pessoa reabrir (o CSS venceria o clique) e o botão mostraria "Recolher" com a lateral recolhida. A função é a menor peça que cumpre as duas coisas, e o `data-lateral` continua sendo o único estado que o CSS lê.

```js
import { lerLateral, alternarLateral, aplicarLateral, botaoDaLateral, ouvirLateral, lateralNoFoco } from 'onevessel-ui/js/lateral-nucleo.js'

// O app guarda a escolha da pessoa e se ela mexeu com o painel aberto.
let lateralDaPessoa = lerLateral(localStorage)
let mexeuComPainelAberto = false

const mostrar = () => {
  const estado = lateralNoFoco({ largura: window.innerWidth, painelAberto, lateralDaPessoa, mexeuComPainelAberto })
  aplicarLateral(casca, estado)
  const { icone, texto, rotulo, expandido } = botaoDaLateral(estado)  // o botão segue a tela
}
// Clique no botão: alterna a partir do que está na tela.
lateralDaPessoa = alternarLateral(localStorage, casca.dataset.lateral)
if (painelAberto) mexeuComPainelAberto = true
// Fechar o painel: mexeuComPainelAberto = false. Trocar de registro: nada.
// Também chamam mostrar(): abrir e fechar o painel, o resize da janela e o ouvirLateral.
```

- **O contrato** (`js/lateral-nucleo.js`): `lateralNoFoco({ largura, painelAberto, lateralDaPessoa, mexeuComPainelAberto })` devolve `"recolhida"` só com `FOCO_DE <= largura < FOCO_ATE` (1024 e 1280, exportadas), o painel aberto e `mexeuComPainelAberto` falso; senão, a `lateralDaPessoa` (inválida vale `"aberta"`, como no `lerLateral`). `largura` é a da janela, `innerWidth`, a mesma das `@media`; com zoom, 1279,5 ainda está na faixa. `mexeuComPainelAberto` é opcional (falso).
- **No primeiro desenho:** o script de antes da pintura continua pondo a escolha guardada; quem abre a tela com o painel já aberto (um registro na URL) chama a função ao montar, e a lateral se recolhe nesse momento.
- **Por que a v3.23.0 é minor:** uma função e duas constantes novas, acrescentadas no fim do `lateral-nucleo.js` (o que já estava fica com os bytes da v3.22.0, que o teste da versão cobra pela fixture). Nenhum CSS nem token muda; nenhum `exports` novo.
- **O que muda na tela dos apps ao adotar:** nada até o app chamar `lateralNoFoco` na casca. Com ela, em toda tela com modo foco (o Histórico do Paradas; Pessoas, Convites e Templates da Bordo), de 1024 a 1279px, a lateral fica com 56px enquanto o painel está aberto.

### Data sem vírgula, botão na linha de campos e Salvando esmaecido (v3.24.0)

O CV6 e o TP4, decididos pelo Salim em 04/11: a data curta perde a vírgula; o botão ao lado de um campo ganha a altura do campo (revê a regra de 03/11, que só centralizava e mantinha 36px); e o "Salvando…" fica esmaecido sem `disabled` (revê a C13 nesse ponto). As regras de uso estão no `livro-da-marca.md` (Tom e escrita, Data e hora) e no `componentes.md` (Botão), no `onevessel-docs`.

**Data curta sem vírgula** (`js/datas.js`): `dataHoraCurta` devolve `"27/10 20:00"` no ano corrente (era `"27/10, 20:00"`), a mesma forma da `dataHora` sem o ano; de outro ano, continua a `dataHora` (`"27/10/2025 20:00"`). O "às" fica só na frase, montado pelo app ("até 05/11 às 14:05"). Nenhuma outra função do `js/` produz ou espera a vírgula (o teste da versão confere).

```js
dataHoraCurta('2026-10-27T23:00:00Z')  // "27/10 20:00" (em 2026); "27/10/2026 20:00" de outro ano
```

**Botão na linha de campos** (`controles.css`): o `.ov-campo-com-botao` é a linha com o campo e o botão, dentro do `.ov-campo-grupo`, entre o rótulo e a ajuda ou o erro.

```html
<div class="ov-campo-grupo">
  <label class="ov-label" for="nome-template">Nome do template</label>
  <div class="ov-campo-com-botao">
    <input class="ov-campo" id="nome-template" aria-invalid="true" aria-describedby="nome-template-erro">
    <button class="ov-btn ov-btn-primario" type="button">Salvar</button>
  </div>
  <span class="ov-erro-campo" id="nome-template-erro"><svg aria-hidden="true">…CircleAlert…</svg>Informe um nome para o template.</span>
</div>

<!-- Botão só de ícone: quadrado da altura do campo (44×44) -->
<div class="ov-campo-com-botao">
  <select class="ov-campo" id="parada">…</select>
  <button class="ov-btn ov-btn-secundario ov-btn-icone" type="button" aria-label="Ajuda" title="Ajuda"><svg …circle-help…/></button>
</div>

<!-- Campo de linha (dentro da tabela): 36px -->
<td><div class="ov-campo-com-botao"><input class="ov-campo" data-densidade="linha" aria-label="Camarote de João Pereira"><button class="ov-btn ov-btn-secundario" type="button">Trocar</button></div></td>
```

- **Altura:** o `.ov-btn` filho direto do contêiner tem a altura do campo — **44px** ao lado do `.ov-campo`, **36px** ao lado do `.ov-campo[data-densidade="linha"]`, **48px no toque** (`pointer: coarse`) nos dois. O `.ov-btn-icone` vira quadrado da mesma altura (44×44, 36×36, 48×48). O `.ov-btn-sm` também sobe à altura do campo. Fora do contêiner, o `.ov-btn` não muda (36px no computador).
- **Alinhamento:** topo com topo (`align-items: flex-start`) e a altura do botão é a do campo, então topo e base ficam juntos com o `input` e o `select`; **ao lado do `textarea`** (mais de uma linha), o botão fica no topo do campo, na altura da primeira linha. 8px entre o campo e o botão (o das ações do Diálogo). O campo ocupa o resto (`flex: 1`, `min-width: 0`).
- **Por que resiste ao rótulo de duas linhas, ao erro e ao textarea:** o contêiner só tem o campo e o botão. O rótulo fica acima dele, no `.ov-campo-grupo`: se quebra em duas linhas, a linha inteira desce junto, e o botão continua ao lado do campo, nunca do rótulo. A ajuda e o erro ficam abaixo dele: quando o erro aparece, o grupo cresce para baixo e a linha não se move (o botão não está centrado na altura do grupo, nem alinhado pela base). Nenhuma margem presa à altura do rótulo: o botão nunca sabe se há rótulo. No `textarea`, o botão não estica (a altura é a do campo, não a da linha), e por isso fica no topo.
- **Contrato do app:** o campo e o botão (ou os botões) são **filhos diretos** do `.ov-campo-com-botao`; o rótulo antes do contêiner e a ajuda e o erro depois dele, no `.ov-campo-grupo`. O `.ov-motivo` de um botão desabilitado não vai dentro do contêiner (o TP4 não desabilita o botão de salvar template). O 36px ao lado do campo de linha usa `:has()`, o mesmo das camadas do `janelas.css`.

**Salvando esmaecido** (`controles.css`; o perigo no `janelas.css`): com `aria-busy="true"`, o botão fica com a aparência do desabilitado a 0,6, **sem `disabled`**: continua focável, o foco fica nele, e o app continua ignorando clique e Enter até a resposta (o contrato da v3.19.0). As `.ov-reticencias` continuam como estavam (acendem em sequência; paradas com movimento reduzido), e o `cursor: progress` também.

- **A técnica:** `opacity: .6` no próprio botão esmaeceria também o anel do `:focus-visible` (o outline é do botão): no claro ele cairia a 2,77:1 sobre `ov-fundo` (2,92:1 sobre `ov-superficie-elevada`, a U7). Em vez disso, **só o fundo e a borda da variante esmaecem**: vão a um `::before` a .6, atrás do conteúdo (`isolation: isolate` no botão), e o botão fica sem fundo e sem borda próprios. **O rótulo, o ícone e as reticências ficam inteiros**, e o anel continua do botão, inteiro. Sem `color-mix`, que tablet antigo não tem. Sob o mouse, nada muda (como no desabilitado). Primário, secundário e fantasma no `controles.css`; o perigo no `janelas.css`.
- **Medido no navegador** (Chromium, sobre `ov-fundo`, o fundo do exemplo; o anel por pixel, o texto sobre o fundo esmaecido, que sai igual ao do desabilitado pixel a pixel):

  | | Anel (`:focus-visible`) | Texto do Salvando | Texto do desabilitado (referência) |
  |---|---|---|---|
  | Primário, escuro | **10,99:1** (a .6 no botão: 4,44:1) | 9,33:1 | 3,45:1 |
  | Primário, claro | **6,40:1** (a .6 no botão: 2,77:1) | 2,70:1 | 2,58:1 |
  | Secundário, escuro | **10,99:1** | 14,90:1 | 5,61:1 |
  | Secundário, claro | **6,40:1** | 15,98:1 | 4,60:1 |

  Com o texto inteiro, o que diz "ocupado" é o fundo esmaecido, o gerúndio e as reticências. No secundário o fundo dele é quase a superfície, e o esmaecido quase não aparece; no fantasma (sem fundo) não aparece. A WCAG isenta o controle inativo, como no desabilitado.
- **Contrato do app:** `disabled` e `aria-busy` juntos (o "Carregando…" do seletor de Parada) ficam só com o .6 do `disabled`, sem esmaecer de novo.

- **Alterada pelo nome** (o teste da versão cobra; o resto das fixtures da v3.23.0 fica igual): no `js/datas.js`, `dataHoraCurta` (`"27/10, 20:00"` → `"27/10 20:00"`). No `controles.css` e no `janelas.css` nenhuma regra muda: só nascem (o `.ov-btn[aria-busy="true"]` de antes fica com o `cursor: progress`).
- **Por que a v3.24.0 é minor:** classe nova (`.ov-campo-com-botao`) e regras novas (o esmaecido do `aria-busy`); a única mudança de valor, a da `dataHoraCurta`, está na lista acima. Nenhum token muda; nenhum `exports` novo.
- **O que muda na tela dos apps ao adotar:** sem mudar código, (1) toda data curta perde a vírgula (no Paradas, a chegada e o desembarque da equipe no card: "03/11 09:40"; o `naFrase` dele já aceita sem vírgula); (2) todo `.ov-btn` com `aria-busy="true"` e sem `disabled` fica esmaecido (no Paradas, o "Enviando…" do relatório no card; na plataforma e na Bordo, onde houver). A altura do botão ao lado do campo só muda onde o app puser o `.ov-campo-com-botao` (Paradas: o "+ Criar" e a ajuda da Administração; Bordo: Templates e os outros casos).

### Painel do modo foco alinhado ao topo da lista (v3.24.1)

Achado do Salim nas capturas da Bordo, decidido em 04/11: no modo foco, com a página parada, o painel começava 8px abaixo do topo da lista, pela margem de cima da v3.21.0. A folga de cima só serve quando o painel gruda sob a barra ao rolar, e essa o `top: calc(var(--ov-barra-superior) + 8px)` do `sticky` já dá. A regra está no `componentes.md` (Painel lateral, Modo foco), no `onevessel-docs`.

- **Alterada pelo nome** (o teste da versão cobra; o resto da fixture da v3.24.0 fica igual): no `janelas.css`, `[data-painel="foco"]:has(> .ov-painel) > .ov-painel` (no `@media (min-width: 1024px)`), `margin: 8px 8px 8px 0` → `margin: 0 8px 8px 0`. O `top` e a altura (`calc(100dvh - var(--ov-barra-superior) - 16px)`) não mudam: grudado, o painel fica a 8px da barra e acaba a 8px do pé da janela.
- **Medido no exemplo** (1024 e 1440, nos dois temas, com a lista alongada para o painel grudar): parado, topo do painel − topo da lista = 0 (era 8); rolado, painel − barra superior = 8 (igual).
- **Por que a v3.24.1 é patch:** correção de valor numa regra que já existia, sem seletor novo; nenhum token, JS nem `exports` muda.
- **O que muda na tela dos apps ao adotar:** em todo modo foco — Pessoas, Convites e Templates da Bordo, Histórico do Paradas —, o painel parado alinha ao topo da lista. Rolando, nada muda.

### Botão secundário com a borda dos campos (v3.24.2)

Achado do Salim na barra de Pessoas da Bordo, decidido em 05/11: o "Convidar" (secundário) parecia menor que o "Nova pessoa" (primário) ao lado, com a mesma altura (36px os dois, medido em produção). A borda era a `ov-borda-forte`, decorativa, e o contorno sumia. Passa a `ov-borda-controle`, a dos campos. A regra está no `livro-da-marca.md` (Cor) e no `componentes.md` (Botão), no `onevessel-docs`.

- **Alteradas pelo nome** (o teste da versão cobra; o resto da fixture da v3.24.1 fica igual): no `controles.css`, `.ov-btn-secundario` e `.ov-btn-secundario[aria-busy="true"]:not(:disabled)::before` (o Salvando), `border-color: var(--ov-borda-forte)` → `border-color: var(--ov-borda-controle)`. Fundo, texto, hover, altura e as outras variantes não mudam.
- **Medido no exemplo** (contraste da borda): sobre `ov-fundo`, de 1,17:1 a 3,69:1 no claro e de 1,50:1 a 3,87:1 no escuro; sobre `ov-superficie-elevada`, de 1,32:1 a 4,15:1 no claro e de 1,20:1 a 3,08:1 no escuro.
- **Por que a v3.24.2 é patch:** correção de valor em regras que já existiam, sem seletor novo; nenhum token, JS nem `exports` muda.
- **O que muda na tela dos apps ao adotar:** todo botão secundário da suíte ganha o contorno dos campos — Cancelar, Recarregar, Convidar, a ajuda dos Vínculos e os outros, também o de ícone e o pequeno. O resto fica igual.

### Folga de 4px em cima da folha cheia (v3.24.3)

D6, decidido pelo Salim em 06/11: abaixo de 768px, a folha cheia começa no topo da janela, e o botão de 48px do cabeçalho encosta nele; o anel do foco (2px de `outline` + 2px de recuo) saía uns 4px acima da tela e aparecia cortado em cima no toque. A folha cheia ganha 4px acima do cabeçalho, somados à área segura. O painel cheio (abaixo de 1024px) ganha 5px: o `.ov-painel-cab` tem 48px contando a borda de baixo, e o botão de 48px passava meio pixel acima dele (com 4px, o anel ficava em −0,5). O cabeçalho continua com 48px e o anel é o do livro, sem recuo negativo nem exceção.

- **Alteradas pelo nome** (o teste da versão cobra; o resto da fixture da v3.24.2 fica igual): no `janelas.css`, `.ov-folha[data-altura="cheia"]`, `padding-top: env(safe-area-inset-top, 0px)` → `padding-top: calc(env(safe-area-inset-top, 0px) + 4px)`; e `.ov-painel[data-altura="cheia"]` (no `@media (max-width: 1023px)`), o mesmo `padding-top` → `padding-top: calc(env(safe-area-inset-top, 0px) + 5px)`. A folha de 90%, o painel de 90% e o painel do computador não mudam.
- **Medido numa página de teste** (375px, toque, foco pelo teclado, nos dois temas): topo do anel na folha cheia, de −4 a 0; no painel cheio, de −4,5 a +0,5. Botão com 48px; cabeçalho do painel com 48px e o da folha com 52px (os 4px de baixo do `.ov-folha-topo`, que já existiam).
- **Por que a v3.24.3 é patch:** correção de valor em regras que já existiam, sem seletor novo; nenhum token, JS nem `exports` muda.
- **O que muda na tela dos apps ao adotar:** toda folha cheia e todo painel cheio — Pessoas, convite, Templates e camarote na Bordo, e o Paradas — descem o conteúdo 4px (a folha) ou 5px (o painel), e o anel do foco do botão do cabeçalho aparece inteiro no toque.

### Aviso em bloco, painel em coluna e papel colorido (v3.25.0)

Quatro pendências da suíte, decididas pelo Salim em 08/11 (`implementacao.md`, "Pacote v3.25.0"). O indicador em alerta continua em `ov-destaque` (D2: o C2 fecha sem mudança).

- **Papel colorido** (`relatorio.css` e `impressao.css`): ver "Relatório", abaixo. Os relatórios internos imprimem como a tela; o `@media print` fica só com a paginação.
- **Aviso em bloco** (`telas.css`): `.ov-aviso`, `.ov-aviso[data-tom="atencao"]`, `.ov-aviso[data-tom="erro"]`, `.ov-aviso > svg`, `.ov-aviso-texto`, `.ov-aviso-texto > p`, `.ov-aviso-titulo`. Ver "Telas".
- **Painel dentro de uma coluna** (`janelas.css`): `.ov-painel[data-coluna]`, a partir de 1024px. Ver "Janelas".
- **`ov-borda-forte`** (`tokens.json`): a descrição deixa de dizer "borda de botão secundário" (desde a v3.24.2 o secundário usa `ov-borda-controle`) e passa a dizer onde o token está: o contorno do que flutua (menu, paleta, diálogo, barra de ações em massa, link de pular), o painel no modo foco, o segmentado, os chips de filtro e as teclas de atalho. Valor e `tokens.css` não mudam.
- **Alteradas pelo nome** (o teste da versão cobra; o resto das fixtures da v3.24.3 fica igual): no `relatorio.css`, `.rel-pagina` ganha `-webkit-print-color-adjust: exact; print-color-adjust: exact`. No `@media print` do `impressao.css`, `.rel-pagina` perde `background: none` e `.rel-timbre img` perde `filter: grayscale(1)`; saem as regras `.rel-timbre` (`border-bottom-color: #000`), `.rel-titulo, .rel-secao, .rel-resumo b` (`color: #000`) e `.rel-resumo` (`background: none; border: .5px solid #999`). No `tokens.json`, o `usage` do `ov-borda-forte`.
- **Por que a v3.25.0 é minor:** classes e regras novas (`.ov-aviso*`, `.ov-painel[data-coluna]`) e a página `exemplo/relatorio.html`; nenhum token muda de valor, nenhum JS nem `exports` muda.
- **O que muda na tela dos apps ao adotar:** na tela, nada sozinho; as classes novas só aparecem onde o app as puser. No papel, todo relatório interno sai colorido: logo, filete laranja, títulos de seção e números do resumo em azul, faixa de resumo tingida.
- **Adoção:** a **Bordo** troca a `.aviso-do-convite` local (convite e revisão do convite) pela `.ov-aviso`, com `data-tom="perigo"` → `"erro"`; tira os utilitários com `!` da ficha dos Conveses (`lg:!w-full lg:!rounded-lg lg:!border …`) por `data-coluna`; o `print-color-adjust` local da ocupação e da planta fica sobrando, sem dano. O **Paradas** troca o `AVISO_DE_ATENCAO` da Administração (suspensão e backup atrasado) pela `.ov-aviso`; o PDF do pdfmake já é colorido e não muda. A **plataforma** só sobe a tag.

### Tema, cookie do navio e barra inferior em js/ (v3.26.0)

Três núcleos que a Bordo e o Paradas tinham iguais e o Materiais seria a terceira cópia (MC17, decidido pelo Salim em 21/11; `implementacao.md`, "[Materiais F3] Levantamento da F3 respondido"). Só lógica, sem React e sem DOM: o `localStorage` e o texto do cookie vêm de quem chama. Conferidos com `diff` depois de tirar tipos, ponto e vírgula e aspas, e rodados lado a lado com o código dos dois apps.

- **`js/tema-nucleo.js`**: o `src/lib/tema.js` do Paradas e o `src/lib/tema.ts` da Bordo. A migração da chave antiga recebe a chave, o mapa e quais valores migram:

  ```js
  // Paradas (a CHAVE_TEMA_ANTIGA do src/lib/espaco.js dele)
  lerPreferenciaTema(localStorage, { chave: CHAVE_TEMA_ANTIGA, mapa: { light: 'claro', dark: 'escuro' } })
  // Bordo
  lerPreferenciaTema(localStorage, { chave: 'tema', mapa: { claro: 'claro', escuro: 'escuro' } })
  // Materiais (MC6): só o claro migra; o escuro gravado pode ser só o padrão
  lerPreferenciaTema(localStorage, { chave: 'bp-tema', mapa: { claro: 'claro', escuro: 'escuro' }, migram: ['claro'] })
  temaEfetivo(preferencia, matchMedia('(prefers-color-scheme: dark)').matches)
  ```

  Só grava o `ov-tema` se ele não tiver tema válido (o da suíte vence); a chave antiga é apagada sempre que existe, migrando ou não; armazenamento bloqueado dá `null` (segue o sistema). O script inline que a Bordo põe no layout para não piscar (`SCRIPT_TEMA`) e o `aplicarTema` (os atributos `data-tema` e `data-theme`) ficam no app.
- **`js/embarcacao-nucleo.js`**: o `ov-embarcacao` é cookie de preferência (só o id, sem `HttpOnly`). `lerIdDeEmbarcacao` é o dos dois apps; `embarcacaoDoCookie(document.cookie)` acha o id no texto, ainda sem validar. A gravação tem os mesmos atributos nos dois apps (`Path=/`, `Max-Age` de um ano, `Secure`, `SameSite=Lax`): no cliente, `document.cookie = cookieDeEmbarcacao(id)` (devolve `null` para id malformado, e aí não se grava); no Next, `cookies().set(NOME_COOKIE_EMBARCACAO, String(id), OPCOES_DO_COOKIE_EMBARCACAO)`. `idsNoEscopo(escopo, idsDaOrganizacao)` e `idNoEscopo(id, escopo, idsDaOrganizacao)`: frota, todas as da organização; senão, as listadas que existem na organização, na ordem dela; sem escopo, nenhuma. **A regra D4** (um navio só abre e corrige o cookie; vários pedem a escolha) **fica em cada app**: as entradas são de formato diferente.
- **`js/barra-nucleo.js`**: `destinosDaBarra(secoes, { foraDoTurno, naBarra })`, com o que era constante de cada app como parâmetro (`foraDoTurno`: `['admin']` no Paradas, `['tabela-mestra', 'despacho', 'templates']` na Bordo; `naBarra`: 3, o padrão). Até 3 seções do turno na barra; o resto e as fora do turno no "Mais"; com uma seção ou nenhuma, sem barra. O "Buscar" e o "Mais" o app desenha.
- **Por que a v3.26.0 é minor:** três arquivos novos em `js/`, cada um com o `.d.ts` e a entrada em `exports`; nenhum CSS, token nem `js/` de antes muda (o teste da versão confere os bytes).
- **O que muda na tela dos apps ao adotar:** nada. É a mesma lógica que já roda neles.
- **Adoção:** o **Materiais** importa na F3-1. A **Bordo** e o **Paradas** trocam a cópia pelo import nos PRs de ícones de cada um.

### Gaveta e o ícone do botão que não encolhe (v3.27.0)

A Gaveta do pacote (ML7) e o RP3, decididos em 23/11 (`implementacao.md`, "RP4 e o escopo do ML7" e "ML7, a Gaveta: levantamento respondido (GV1–GV12)"; a regra de uso em `componentes.md`, Gaveta).

- **Gaveta** (`janelas.css`): `.ov-gaveta`, `.ov-gaveta > .ov-folha-alca`, `.ov-gaveta-rodape`, `@keyframes ovEntraDaDireita` e, abaixo de 768px, `.ov-gaveta[data-altura="detalhe"]`, a alça dela e os botões do rodapé. O `.ov-gaveta` entra na lista do `:where(...)` de `box-sizing` e no movimento reduzido. Ver "Janelas".
- **`--ov-gaveta`** (`tokens.json` e `tokens.css`): 520px, no grupo de layout, ao lado do `ov-dialogo`. A descrição do `ov-z-dialogo` passa a incluir a gaveta. O 520 do modo foco continua escrito à mão.
- **Ícone do `.ov-btn`** (`controles.css`): `.ov-btn > svg { flex: none; }`. Ver "Controles".
- **Alteradas pelo nome:** nenhuma regra muda de valor. O seletor `:where(...)` de `box-sizing` do `janelas.css` ganha o `.ov-gaveta` (as classes de antes continuam nele, com a mesma declaração); no `tokens.json`, o `usage` do `ov-z-dialogo`.
- **Por que a v3.27.0 é minor:** classes, regras, keyframe e token novos; nenhum valor de antes muda, nenhum JS nem `exports` muda.
- **O que muda na tela dos apps ao adotar:** a Gaveta só aparece onde o app a puser. O ícone de todo `.ov-btn` com texto deixa de encolher: onde a fileira é estreita (no Paradas, os três botões do card da atividade em `grid-cols-3`), o ícone volta, e abaixo de ~450px de fileira o rótulo mais longo passa a vazar da borda do botão em vez de o ícone sumir.
- **Adoção:** o **Materiais** usa a Gaveta na F4, que decide quais das janelas dele viram Gaveta e quais viram Diálogo. O **Paradas** mede os cards reais (painel aberto a 1024, tablet) no PR de adoção e decide a fileira de três botões (GV12). A **Bordo** e a **plataforma** só sobem a tag.

### Larguras móveis das colunas (v3.43.0)

Decisão do Salim de 21/12 (`implementacao.md`, "[Suíte] Larguras móveis decididas, LM1 a LM15, e o esboço aprovado"). A pessoa arrasta a borda de uma coluna para ver o texto inteiro, sobretudo no tablet, onde o `title` não aparece. O pacote entrega o CSS, um núcleo puro e um ligador de DOM da divisa; o app desenha o `th` e a divisa, mede a tabela e aplica as larguras.

```html
<table class="ov-tabela" data-larguras>
  <thead><tr>
    <th aria-sort="ascending"><button class="ov-ordenar" type="button"><span>Item</span> <svg aria-hidden="true">…</svg></button><span class="ov-divisa"></span></th>
    <th aria-sort="none" style="--ov-largura-coluna: 160px"><button class="ov-ordenar" type="button"><span>Categoria</span> <svg aria-hidden="true">…</svg></button><span class="ov-divisa"></span></th>
    <th class="num" aria-sort="none" style="--ov-largura-coluna: 96px">…</th>
  </tr></thead>
```

- **O CSS** (`telas.css`, logo depois do `.ov-ordenar` no toque; nascem): `.ov-divisa` (escondida fora da tabela que liga); `.ov-tabela[data-larguras] th { position: relative }`; dentro de `@media screen and (min-width: 768px)`: o `table-layout: fixed`, a `width: var(--ov-largura-coluna)` do `th`, o `td` cortando em reticências, o `.nome` sem o teto de 320px, o rótulo do `.ov-ordenar` num `span` cortando em reticências, e a divisa (8px, a linha só no hover e no foco, 2px em `ov-acao` com `data-arrastando`, o anel `ov-foco` para dentro); e em `@media screen and (min-width: 768px) and (pointer: coarse)`, a divisa de 24px com a linha sempre à vista. No **modo foco** (`janelas.css`, no bloco dele) a tabela volta a `auto`, o `th` a `width: auto` e a divisa sai.
- **Por que a largura vai numa variável:** o CSS decide quando ela vale. Abaixo de 768px (a lista do celular), no papel e no modo foco, a `--ov-largura-coluna` fica no `style` e não faz nada.
- **O núcleo** (`js/larguras-nucleo.js`):
  - o **modelo**: cada coluna com `id` estável (como uma chave de função; nunca o rótulo nem a posição), a padrão em px e a mínima com **piso de 64px** (a do app vale se for maior, como numa coluna com campo); **uma elástica**, sem largura; a caixa e as ações como `fixa`, na padrão e sem divisa;
  - o **encaixe** (`encaixar`): a soma nunca passa a largura da tabela (**travar**, sem rolagem lateral). Na janela estreita, a elástica vai à mínima e as outras encolhem na proporção até as mínimas, **sem gravar**. A coluna escondida (`data-some-no-tablet`, outra visão, sem permissão) não conta, e a guardada dela fica;
  - a **máxima** (respondido pelo Salim em 21/12): a do momento, que o arrasto, o End e o `aria-valuemax` usam, é a tabela menos as larguras atuais das outras e a mínima da elástica. Uma coluna comum só cresce até a elástica chegar à mínima; para passar, estreita-se outra antes. O teto absoluto, o da leitura, é a tabela menos as mínimas das outras;
  - a **elástica** também tem divisa: alargá-la tira das colunas à direita, a mais próxima primeiro, até a mínima de cada uma; estreitá-la devolve a sobra à vizinha da direita;
  - **o que se grava** (`largurasDoGesto`): ao soltar, as colunas que o gesto mudou; a elástica e as fixas nunca, e a largura igual à padrão sai. Com a janela estreita, grava as larguras que estão na tela de todas as colunas à vista, para nada pular ao soltar (respondido pelo Salim em 21/12);
  - a **volta à padrão** (`voltarAPadrao`): a da coluna apaga a entrada dela; a da elástica volta a tabela inteira. `largurasMudaram` diz quando mostrar o botão "Larguras padrão"; `retratoDasLarguras` guarda o de antes para o Desfazer;
  - as **teclas** (`acaoDaTecla`): ← → 16px, Shift 64px, Home à mínima, End à máxima, Enter à padrão;
  - a **memória**: a chave `ov-larguras:<app>:<tabela>` (uma por tabela; as visões do mesmo assunto compartilham pelo id da coluna, e tabelas diferentes ganham nome próprio), o valor `{"v":1,"colunas":{"<id>":<px>}}`, por aparelho. Armazenamento injetado e `try/catch` em toda leitura e escrita, no molde do `lateral-nucleo.js`: bloqueado, vale só na página. A leitura é filtrada: id desconhecido ignorado, valor preso entre a mínima e a máxima, JSON inválido ou outra `v` = sem larguras. `ouvirLarguras` avisa pelo evento `storage` quando outra aba muda.
- **O ligador** (`js/larguras-divisa.js`, no precedente do `foco-preso.js` e do `toast-acao.js`): `ligarDivisa(divisa, { id, rotulo, modelo, medir, usuario, aplicar, gravar, padrao })`.
  - O ponteiro: o botão principal (ou o dedo) captura o ponteiro; o arrasto começa depois de 4px, chama `aplicar` a cada movimento e **grava só ao soltar**. `pointercancel` desfaz o arrasto.
  - Arrastar e clicar na divisa não ordenam: o `click` dela não sobe.
  - Dois toques ou cliques sem arrasto em até 500ms voltam à padrão. Não depende do `dblclick`, que o toque não dá sempre.
  - O teclado grava a cada tecla.
  - O ARIA: `role="separator"`, `aria-orientation="vertical"`, `tabindex="0"` (cada divisa é uma parada de Tab logo depois do botão de ordenar), `aria-label` "Largura da coluna <rótulo>", `aria-valuenow/min/max` e `aria-valuetext` "<n> pixels". Sem região viva.
  - O app chama `atualizar()` quando a tabela muda de largura (um `ResizeObserver`) e `desligar()` ao desmontar.
- **No app, ao adotar** (um PR por app, na ordem decidida: Certificados, Materiais e Estoque, Bordo, Paradas):
  - declara as colunas e põe `data-larguras` na tabela; tira o CSS de largura por faixa de janela ou contêiner (as colunas que somem continuam sumindo);
  - lê com `lerLarguras` e aplica o `encaixar` na `--ov-largura-coluna` de cada `th` comum;
  - põe a divisa nos `th` que `temDivisa` aponta e liga cada uma;
  - mostra **"Larguras padrão"** (botão de texto) na linha da contagem, ao lado do "Selecionar todos", só quando `largurasMudaram`; ao clicar, grava `{}` e mostra o Toast **"Larguras padrão."** com Desfazer, que grava o retrato;
  - deixa cada tabela adotada com no máximo duas linhas de texto (o resto corta, com `title`).
- **Alteradas pelo nome:** nenhuma regra de antes muda. No `janelas.css` nascem só as três regras do modo foco; no `telas.css`, só as da tabela que liga. As fixtures `telas-v3.42.0.css` e `janelas-v3.42.0.css` são os bytes da tag, e o teste cobra cada regra delas igual.
- **Por que a v3.43.0 é minor:** classe, atributo, regras e dois arquivos novos em `js/`, com `.d.ts` e entrada em `exports`.
- **No exemplo:** a seção "Larguras móveis das colunas (v3.43.0)": uma tabela de registros com dados fictícios nos dois temas (a elástica primeiro, uma `.num`, a ordenação), as duas instâncias na mesma chave, a linha da contagem com "Larguras padrão" e o Toast com Desfazer.
- **O que muda na tela dos apps:** nada, até a adoção. Na tabela adotada: `fixed` com as padrões do app, a divisa em cada coluna (no tablet, a linha à vista em todo `th`), e o texto cortado em reticências na largura da coluna.

### Sem conexão dos módulos (v3.42.0)

Decisão do Salim de 19/12 (`implementacao.md`, "[Suíte] A 'Sem conexão' como peça do pacote: levantamento respondido, SC1 a SC11"; `plataforma-e-pwa.md`, "Conexão ruim a bordo"). Até aqui, cada módulo tinha a sua página "Sem conexão" escrita à mão, com texto, botões, tema e cores diferentes. Agora o pacote gera uma por módulo, de um molde só, e o app copia a dele.

- **O que é:** a página que o service worker do módulo responde, do cache, quando uma navegação não chega à rede. Por isso ela é **autossuficiente**: CSS, script e o ícone do app (o `icons/<app>/icone.svg`, embutido, com `aria-hidden`) vão dentro do HTML. Nenhum `src=`, nenhum `url(`; o único `href` é o `/` do "Abrir OneVessel".
- **As três páginas:** `paginas/sem-conexao/bordo.html`, `materiais.html` e `estoque.html`, commitadas como o `css/tokens.css`. Exportadas por `"./paginas/*"`.
- **O que mostram, igual em todas:**
  - `<title>Sem conexão · <Nome></title>`, `lang="pt-BR"`, `robots` `noindex`, `viewport-fit=cover`, `theme-color` `#040a12`;
  - o ícone do app (48 px), o `h1` **"Sem conexão"** (sem ponto) e a frase **"<A/O> <Nome> precisa de internet para abrir e salvar."** ("A Bordo", "O Materiais", "O Estoque");
  - **"Tentar novamente"** (botão primário, `location.reload()`, foco inicial) e **"Abrir OneVessel"** (link para `/` com o visual do secundário);
  - centrada, até 380 px, com a área segura nos quatro lados e `100dvh`.
- **Cores:** as `--ov-*` que a página usa, com os valores do `tokens.json` nos dois temas, escritas pelo gerador. Nunca copiadas à mão.
- **Tema:** sem script, a página segue o sistema (`@media (prefers-color-scheme: light)` com `:root:not([data-theme="escuro"])`, e `[data-theme="claro"]` explícito). O script só lê `ov-tema` (a chave antiga `bp-tema` não), grava o `data-theme` só quando há escolha e põe no `theme-color` o `#040a12` ou o `#eef2f6` do tema que vale, com a regra do `js/tema-nucleo.js`: a escolha; senão, o sistema; sem preferência nenhuma, o escuro.
- **Botões:** o visual do `.ov-btn` (peso 500, borda de 1 px, primário em `ov-acao` com o hover do primário, secundário em `ov-superficie-elevada` com a borda `ov-borda-controle` e hover `ov-linha-hover`, foco de 2 px `ov-foco` em `:focus-visible`), com **48 px sempre**. Fonte: a `--font-sans`.
- **O gerador:** `scripts/gerar-sem-conexao.mjs`, chamado pelo `npm run build` depois do `gerar-tokens`. A tabela dos módulos (pasta, artigo, nome) mora nele; tudo o que vem dela passa por escape de HTML. Módulo novo ou frase nova é versão nova do pacote.
- **Como cada app adota** (um PR por app, depois do merge e da tag; nada muda no build nem no service worker):
  - copiar `node_modules/onevessel-ui/paginas/sem-conexao/<app>.html` para o caminho que o worker já guarda, **sem editar**, e trocar o teste da página por um teste de bytes contra o arquivo do pacote instalado;
  - **Bordo:** `public/sem-conexao.html` ← `bordo.html`;
  - **Materiais:** `public/sem-conexao.html` ← `materiais.html` e `public/estoque/sem-conexao.html` ← `estoque.html`;
  - **Plataforma:** **não adota** (SC1). A dela lista os módulos que abrem sem internet;
  - **Paradas** e **Certificados:** não têm página. O Paradas abre do shell guardado (SC8); o Certificados não tem service worker até o C17.
- **Alteradas pelo nome:** nenhuma. Nenhum CSS, token, `js/` ou ícone muda; o `css/tokens.css` é o da v3.41.1 byte a byte. Os `exports` de antes continuam, e entra o `"./paginas/*"`.
- **Por que a v3.42.0 é minor:** pasta e arquivos novos.
- **No exemplo:** a seção "Sem conexão (v3.42.0)", com as três páginas em `iframe` nos dois temas.
- **O que muda na tela dos apps:** nada, até a adoção. Depois dela, a página de cada módulo muda de texto, de botões e de visual como está acima.

### Textos sem o nome do navio (v3.41.1)

Decisão do Salim de 19/12 (`implementacao.md`, "[Suíte] A 'Sem conexão' como peça do pacote: levantamento respondido, SC1 a SC11", SC10, opção b, e SC11). O pacote é público: a origem da paleta e do timbre deixa de ser dita pelo nome de uma embarcação. Só texto; nenhum valor muda.

- **`tokens/tokens.json`, `usage` do `ov-acao`:** termina em "O petrol da interface, o mesmo nos dois temas.".
- **`tokens/tokens.json`, `meta.source`:** a frase dos relatórios passa a "Relatórios internos e marca seguem o timbre da BRAM Offshore: rel-* e IBM Plex."; o resto do texto fica.
- **Este README, "Cor e tipografia, em uma linha":** "paleta petrol/ciano sobre o navy `#040a12`".
- **Fica:** a embarcação de exemplo do seletor, no README e no `exemplo/`, e os testes que a contam.
- **Fixture:** `test/fixtures/tokens-v3.41.0.json`, com os bytes da tag. O teste da v3.40.1 passa a ler o `tokens.json` por ela, e a versão e a tag passam do teste da v3.41.0 para o desta versão.
- **Alteradas pelo nome:** o `usage` do `ov-acao` e o `meta.source` do `tokens.json`. O `css/tokens.css` gerado é o da v3.41.0 byte a byte; nenhum `exports` muda.
- **Por que a v3.41.1 é patch:** só texto, sem seletor, classe, token ou valor novo.
- **O que muda na tela dos apps:** nada. O `usage` e o `meta.source` não vão para o CSS, e os apps que leem o `tokens.json` usam só `name` e `value`.

### Ícone do Estoque (v3.41.0)

O Estoque sai do Materiais e vira app próprio na suíte (`implementacao.md`, "[Materiais] Divisão do Estoque em app próprio — levantamento respondido, EA1 a EA15", EA10, 16/12). Este é o P1 da divisão: só o ícone.

- **Arquivo novo:** `icons/estoque/icone.svg`, Estoque, "Recebimento e estoque de materiais". Não instalável, como os outros módulos: só o `icone.svg`, sem manifesto nem PNG. Gerado com `node scripts/gerar-icones.mjs estoque`, sem regerar os outros.
- **Glifo:** o `shelving-unit` do Lucide (`lucide-react` 1.74.0, a versão dos apps), no mesmo quadrado com a faixa. A outra candidata, a estante com caixas, saiu pela prova de tamanho: a 16 px as caixas ficavam a 0 pixel uma da outra e do poste. Um glifo só para todos os tamanhos. A Operação passa a usar este ícone quando o Estoque tiver a página dele.
- **O gerador:** exporta o `APPS` e o `svg()`, e só gera quando é executado (importado, não abre o Chromium). O teste da versão confere que o `icone.svg` de **todo** app é o que o gerador produz.
- **Teste da v3.14.0:** "exatamente os 9 arquivos" de `manifestos/` e `icons/` passa a aceitar os nascidos depois, pelo nome e pela versão (`icons/estoque/icone.svg`, v3.41.0). Os 9 continuam com os bytes da v3.13.0.
- **Alteradas pelo nome:** nenhuma. Nenhum CSS, token, `js/` ou ícone existente muda; nenhum `exports` muda.
- **Por que a v3.41.0 é minor:** arquivo novo.
- **No exemplo:** o ícone do Estoque na seção "Ícones de PWA", ao lado dos outros módulos.
- **O que muda na tela dos apps:** nada, até a adoção. O ícone vai para a plataforma (escolha do módulo) e para a página `/estoque/` nos PRs da divisão (C2 e M2 em diante), cada um no seu repositório.

### O cartão e o indicador que são link não sublinham, e o menu fica acima do Toast (v3.40.1)

São duas correções na mesma versão. As adoções levam as duas.

#### 1. O cartão e o indicador que são link não sublinham

Achado no C6 do Certificados (Painel), em 13/12. O `telas.css` é importável sozinho, sem o `onevessel.css`, e era o `a { text-decoration: none }` da base que tirava o sublinhado do cartão e do indicador que são link. O Certificados importa o `telas.css` sem a base, e o texto do indicador aparecia sublinhado. É o mesmo defeito que o `a.ov-btn` tinha no `controles.css` até a v3.33.0, e a correção segue o mesmo molde.

- **Duas regras novas no `telas.css`:**
  - `a.ov-cartao, a.ov-cartao:hover, a.ov-cartao:focus-visible { text-decoration: none }`, logo depois do hover do cartão clicável;
  - `a.ov-indicador, a.ov-indicador:hover, a.ov-indicador:focus-visible { text-decoration: none }`, logo depois do `a.ov-indicador:hover`. Ela vale com ou sem o `.ov-cartao` no indicador.

  Cor, borda, fundo do hover, filete, alerta e anel de foco não mudam.
- **Os outros links do `telas.css`** já tiravam o próprio sublinhado e ficam como estão: `a.ov-visao`, `.ov-pendencias a.ov-pendencia`, `.ov-pendencias-ver-tudo` e `.ov-tabela td [data-abre-linha]`. O teste da versão confere todo seletor do arquivo que mira um `<a>`.
- **Medido no navegador** numa página só com `tokens.css` e `telas.css`: `text-decoration-line: none` em repouso, no hover e no foco pelo teclado, nos dois casos e nos links que já estavam certos. Um link solto na mesma página sublinha, o que prova que a base não está ali. Com a fixture da v3.40.0 no lugar do `telas.css`, o cartão e o indicador sublinham: é o defeito.
- **O exemplo** carrega o `onevessel.css` e por isso nunca mostrou este defeito; a prova é a página do teste.

#### 2. O menu aberto fica acima do Toast

Decisão do Salim de 13/12 (`implementacao.md`, "[Suíte] O menu acima do Toast, junto da v3.40.1"). Em 11/12, no Materiais, o "Desfeito." cobriu a opção "Convés" do menu da barra de massa. O menu (`--ov-z-menu: 40`) ficava abaixo do Toast (`--ov-z-toast: 60`). O menu só existe enquanto a mão está nele e fecha no toque seguinte, e o Toast continua legível depois.

- **`--ov-z-menu` passa de 40 para 70** (`tokens.json` e `tokens.css`, pelo `npm run build`). As outras camadas não mudam:

  | Camada | Token | Valor |
  |---|---|---|
  | botão flutuante, barra de massa | `--ov-z-flutuante` | 20 |
  | barras | `--ov-z-barra` | 30 |
  | véu, Diálogo, Gaveta, Folha, Paleta | `--ov-z-dialogo` | 50 |
  | Toast | `--ov-z-toast` | 60 |
  | **menu aberto** | **`--ov-z-menu`** | **70** |

  O preset do Tailwind usa `var(--ov-z-menu)`, então o `z-menu` acompanha sem mudança no preset.
- **O "Pular para o conteúdo"** (`.ov-pular`, `calc(var(--ov-z-toast) + 1)` = 61, no `casca.css`, sem mudança) fica abaixo do menu. Os dois não aparecem juntos: o link só aparece com o foco nele, e o menu aberto leva o foco para dentro.
- **O que muda em cada app** (levantamento só de leitura, `relatorios/onevessel-ui-v3-40-1-menu-toast-levantamento.md`):
  - **Bordo:** menu e combobox inline. Fora de janela, ficam acima do Toast. Dentro do Diálogo ou da Paleta, nada muda: o z-index vale dentro da janela.
  - **Paradas e Certificados:** menu num portal no `body`. Fica acima do Toast e de toda camada aberta depois dele.
  - **Plataforma:** menu inline. Fica acima do Toast; a Plataforma não tem paleta.
  - **Materiais:** menu no `body` ou, com `dentro=`, no painel do registro. O caso de 11/12 se resolve. Com `dentro=`, nada muda.
- **O caso que pede a mudança no Menu dos apps:** em nenhum app o Menu fecha quando o foco sai dele. Com um menu aberto pelo teclado, Ctrl K / ⌘K abre a Paleta e o menu continua aberto. A 40, ele ficava escondido atrás do véu; a 70, ficaria por cima da Paleta. O mesmo vale para todo Diálogo que abre sem clique. Por isso a adoção da v3.40.1 leva a mudança abaixo no Menu, junto com a tag.
- **Fixtures:** `test/fixtures/tokens-v3.40.0.css` e `test/fixtures/tokens-v3.40.0.json`, com os bytes da tag. Os testes da v3.38.0, v3.39.0 e v3.40.0 passam a ler os tokens por elas.
- **No exemplo:** um menu aberto sobre o Toast "Desfeito.", nos dois temas, na seção "Menu acima do Toast (v3.40.1)".

#### Da versão

- **Fixture do item 1:** `test/fixtures/telas-v3.40.0.css`, com os bytes da tag. O teste da v3.40.0 passa a ler o `telas.css` por ela, e a versão e a tag passam para o teste desta versão.
- **Alteradas pelo nome:** nenhuma regra de CSS de antes muda de valor nem de seletor.
  - Muda o valor do token `--ov-z-menu` (40 → 70): `value` e `usage` do `ov-z-menu` no `tokens.json`.
  - Muda o `usage` do `ov-z-toast`: era "sempre acima de tudo"; passa a dizer que só o menu aberto fica acima dele.

  Nenhum `exports` muda.
- **Por que a v3.40.1 é patch:** não há classe nova. O token muda de valor e nenhuma regra de antes muda. As duas regras novas só tiram o sublinhado que a base já tirava, como a do `[data-abre-linha]` na v3.18.2.
- **O que muda na tela dos apps:**
  - Quem importa o `telas.css` sem a base deixa de ver sublinhado no cartão e no indicador que são link.
  - Em todos os apps, o menu aberto passa a ficar por cima do Toast.
- **Adoção** (um PR por app, depois do merge e da tag; o pacote não muda código de app). Cada app sobe a tag e, **no mesmo PR, muda o Menu dele**:
  - **O que muda no Menu.** Ele fecha quando o foco sai dele: um `focusout` cujo `relatedTarget` está fora da lista do menu e fora do botão que o abriu.
    - Não fecha quando o foco anda entre os itens do próprio menu (setas, Home, End, letra).
    - Não fecha quando o foco volta ao botão que o abriu (Escape e a escolha de item já devolvem o foco a ele, como hoje).
    - Quando o foco sai para fora, fecha **sem** devolver o foco ao botão: o foco fica onde foi parar (a Paleta, um Diálogo, o campo seguinte).
    - Com `relatedTarget` nulo (o foco saiu da janela ou foi para o `body`), fecha.
    - O que já fecha hoje continua igual: clique fora, Escape, rolagem, redimensionamento e escolha de item.
  - **O teste, em cada app.** Um teste do Menu cobre cinco casos:
    1. Aberto, o foco andando pelas setas entre os itens: o menu continua aberto.
    2. Aberto, o foco voltando ao botão que o abriu: o menu continua aberto.
    3. Aberto, o foco indo para um elemento de fora (um campo da página): o menu fecha e o foco fica nesse elemento.
    4. Aberto pelo teclado, Ctrl K / ⌘K: a Paleta abre e o menu fecha. Este caso só nos apps que têm paleta (Bordo, Paradas, Materiais, Certificados).
    5. Aberto, um Diálogo que toma o foco: o menu fecha.
  - **Apps com Menu próprio** (todos os cinco):
    - **Bordo:** `src/components/casca/menu.tsx`. O combobox (`src/components/combobox/combobox.tsx`) também usa `--ov-z-menu`, mas já fecha no `blur` do campo e não muda.
    - **Paradas:** `src/components/casca/Menu.jsx`.
    - **Plataforma:** `src/Menu.jsx`. Não tem paleta; vale o resto.
    - **Materiais:** `src/casca/Menu.jsx`. Com `dentro=`, a lista fica no painel e o `focusout` vale igual. A `.mat-busca-lista` (`estoque/BuscaDeLocais.jsx`) também usa `--ov-z-menu`, mas já fecha no `blur` do campo e não muda.
    - **Certificados:** `src/components/casca/Menu.jsx`. Ele adota junto com o C6 (o Painel deixa de sublinhar os indicadores).

### Filete atencao-alta no indicador e título de grupo (v3.40.0)

Decisão do Salim de 13/12 (`implementacao.md`, "[Certificados] C6 Painel decidido", item 4, e "[Certificados] Levantamento do C6 respondido", J1 e J9; `componentes.md`, "Indicador (`Indicador`)"). O Painel do Certificados mostra quatro indicadores de vencimento por faixa sob o título "Vencimentos", com o filete no tom da tag da lista; o laranja existia na tag e no ponto, não no indicador. O título de grupo, que o Paradas tem como `.rotulo-grupo` local ("Pessoas" e "Atividades"), entra no pacote.

```html
<h2 class="ov-titulo-grupo" id="vencimentos">Vencimentos</h2>
<ul class="ov-indicadores" aria-labelledby="vencimentos">
  <li><a class="ov-cartao ov-indicador" href="…" data-filete="erro">…Vencidos…</a></li>
  <li><a class="ov-cartao ov-indicador" href="…" data-filete="atencao-alta">…Até 30 dias…</a></li>
  <li><a class="ov-cartao ov-indicador" href="…" data-filete="atencao">…31 a 60 dias…</a></li>
  <li><a class="ov-cartao ov-indicador" href="…" data-filete="info">…61 a 90 dias…</a></li>
</ul>
```

- **Filete novo** (`telas.css`, logo depois do de `atencao`): `.ov-indicador[data-filete="atencao-alta"] { box-shadow: inset 3px 0 0 var(--ov-atencao-alta) }`, o token de ponto da v3.38.0 (escuro `#fb923c`, claro `#ea580c`). **O alerta continua vencendo:** `.ov-indicador[data-alerta="true"]` tem a mesma força (0,2,0) e vem depois de todos os filetes; com os dois atributos, borda e filete vão a `ov-destaque` (o teste cobra a ordem e mede no navegador).
- **Contraste do filete** (não é texto; mínimo 3:1), sobre o cartão (`ov-superficie`): **7,75:1 no escuro** e **3,56:1 no claro**; sobre o `ov-fundo`, 8,78:1 e 3,16:1. No escuro o `ov-atencao-alta` tem o mesmo valor do `ov-destaque`: o filete laranja e o filete de alerta são a mesma cor, e quem separa o alerta é a borda. Os dois lado a lado se decidem no C9 (J1); o exemplo mostra.
- **Classe nova `.ov-titulo-grupo`** (`telas.css`, logo depois da grade): o título pequeno acima de uma grade de indicadores. `margin: 0 0 var(--ov-esp-2); font: var(--ov-fonte-legenda); font-weight: 500; color: var(--ov-texto-secundario)` — 13/18px, peso 500, sem caixa alta, os valores do `.rotulo-grupo` do Paradas. Vale para `h2`, `h3`, `p` ou `div` (texto da tela, não cabeçalho acima do `h1`); a distância de cima é do app. Importável sem o `onevessel.css`, como o resto do `telas.css`.
- **Contraste do título** (texto; mínimo 4,5:1): sobre o `ov-fundo`, **8,28:1 no escuro** e **6,47:1 no claro**; sobre o `ov-superficie`, **7,31:1** e **7,28:1**.
- **Não confundir com o `.ov-titulo-secao`** (`janelas.css`, v3.30.0): é o título de seção dentro da Gaveta e da Folha, em 12px (`rotulo`). O de grupo fica na tela, em 13px.
- **Fixture:** `test/fixtures/telas-v3.39.0.css` (os bytes da tag). O teste da v3.39.0 passa a ler o `telas.css` por ela.
- **Alteradas pelo nome:** nenhuma regra muda de valor nem de seletor; nenhum token muda. Nenhum `exports` muda.
- **Por que a v3.40.0 é minor:** regra e classe novas (`CLAUDE.md`, "Versão").
- **O que muda na tela dos apps:** nada, até cada app adotar.
- **Adoção** (um PR por app, depois do merge e da tag; o pacote não muda código de app):
  - **Certificados:** sobe a tag no PR de adoção (PR 3 do plano do C6); o Painel (PR 4) usa o filete e o título.
  - **Paradas:** troca o `.rotulo-grupo` dos grupos "Pessoas" e "Atividades" pelo `.ov-titulo-grupo` (os outros usos do `.rotulo-grupo` — contexto do Diálogo, passo, subtítulo — ficam).
  - **Bordo, Materiais e plataforma:** só sobem a tag.

### Painel de filtros (v3.39.0)

Decisão do Salim de 12/12 (`implementacao.md`, "[Suíte] Painel de filtros como componente do `onevessel-ui`", PF1 a PF3, e "[Suíte] Painel de filtros: API do núcleo e cinco condutas"; `componentes.md`, "Painel de filtros (`PainelDeFiltros`)"). O painel das Requisições do Materiais, que o Certificados copiou como código local no L1, vira componente do pacote: **CSS + núcleo sem framework**, como a Paleta e o Toast. Cada app mantém o JSX.

```html
<div class="ov-painel-filtros">
  <div class="ov-painel-filtros-linha">
    <label class="ov-painel-filtros-busca"><svg aria-hidden="true">…</svg><input class="ov-campo" type="search" placeholder="Buscar por nome do item…" aria-label="Buscar nos itens"></label>
    <button class="ov-btn ov-btn-secundario" type="button" aria-expanded="true" aria-controls="campos">
      <svg aria-hidden="true">…</svg>Filtros<span class="ov-painel-filtros-n">2</span><svg class="ov-painel-filtros-expandir" aria-hidden="true">…</svg>
    </button>
    <button class="ov-btn ov-btn-fantasma" type="button"><svg aria-hidden="true">…</svg>Limpar</button>
  </div>
  <div class="ov-painel-filtros-campos" id="campos">
    <div class="ov-campo-grupo"><label class="ov-label" for="local">Local</label><select class="ov-campo" id="local">…</select></div>
    <div class="ov-campo-grupo"><label class="ov-label" for="fab">Fabricante</label><select class="ov-campo" id="fab" disabled>…</select></div>
  </div>
  <div class="ov-painel-filtros-etiquetas">
    <span class="ov-chip-filtro"><span><span class="campo">Local é</span> Convés</span><button type="button" aria-label="Tirar o filtro Local">…</button></span>
    <span class="ov-painel-filtros-contagem" aria-live="polite">3 de 8 itens</span>
  </div>
</div>
```

- **Classes novas** (`telas.css`, logo depois do `.ov-chip-filtro` no toque): `.ov-painel-filtros` (a caixa, sem padding: vai dentro do cartão da lista), `-linha`, `-busca` (a lupa dentro do campo), `-n` (a pílula do N), `-expandir` (a seta, girada pelo `aria-expanded="true"` do botão, sem transição), `-campos` (grade de **3 colunas, 2 de 768 a 1023px e 1 abaixo de 768px**), `-data` (o campo de data abaixo de um select), `-etiquetas`, `-contagem` (abaixo de 768px, na linha de baixo) e `-folha` (o corpo da Folha, uma coluna). O campo desabilitado fica no lugar, com o `.6` do botão desabilitado. Dentro, só classes que já existiam: `.ov-campo-grupo`, `.ov-label`, `.ov-campo`, `.ov-chip-filtro`, `.ov-btn`. 48px no toque pelas regras que elas já têm.
- **No celular** (abaixo de 768px), o mesmo botão "Filtros" abre a Folha que já existe, `.ov-folha[data-altura="cheia"]`, com o corpo `.ov-folha-corpo.ov-painel-filtros-folha` e "Limpar" e "Ver N itens" no `.ov-folha-rodape`. O app põe o `.ov-veu` e prende o foco (`foco-preso.js`).
- **O núcleo** (`js/painel-filtros-nucleo.js`, com `.d.ts`), que não toca o DOM nem a URL:

```ts
camposDoPainel(campos, linhas, filtros): CampoContado[]   // opções contadas, valor, desabilitado
textoDaOpcao(opcao): string                               // "Convés (1.234)"
etiquetasDosFiltros(campos, filtros): Etiqueta[]          // { chave, campo: "Local é", valor: "Convés" }
resumoDoPainel(campos, filtros, busca?): { etiquetas, n, podeLimpar }
semOFiltro(filtros, chave, junto?): Record<string, string>
criarMarcaDaFolha(): { filtrou(folhaAberta), fechou(): boolean }
```

- **As condutas, uma só na suíte:**
  - **A contagem é sobre a visão aberta, sem os outros filtros nem a busca** (o app passa essas linhas). Toda opção tem contagem; a que nenhum item usa some, salvo a ligada, que fica com 0. Não há campo "fixo" sem número.
  - **Campo com uma opção só, ou nenhuma, fica desabilitado**, salvo com filtro ligado nele (PF2). O campo de data (`tipo: "data"`) nunca. Os campos nunca somem nem mudam de ordem.
  - **Um valor por campo.** O N do "Filtros" é o número de etiquetas; sem nada, só "Filtros".
  - **"Limpar" aparece com filtro ou busca e tira os dois**; a palavra é "Limpar" na linha e no rodapé da Folha.
  - **Fechar a Folha depois de mudar algo regrava os filtros de agora na URL** (D102 do Certificados): com a Folha aberta, o `replaceState` cai na entrada do histórico dela, e voltar à lista devolveria a URL de antes. O app chama `marca.filtrou(folhaAberta)` a cada filtro e, ao fechar por qualquer caminho, regrava se `marca.fechou()` der `true`.
  - **O foco volta ao botão "Filtros"** depois de tirar uma etiqueta, de "Limpar" ou de fechar a Folha. É do app; o exemplo mostra.
- **Fixture:** `test/fixtures/telas-v3.38.0.css` (os bytes da tag). Os testes da v3.36.0, v3.37.0 e v3.38.0 passam a ler o `telas.css` por ela, e os de antes deixam o `painel-filtros-nucleo` fora da conta de `js/` e de `exports`.
- **Alteradas pelo nome:** nenhuma regra muda de valor nem de seletor; nenhum token muda.
- **Por que a v3.39.0 é minor:** classes, regras, arquivo e `exports` novos (`./js/painel-filtros-nucleo.js`, depois do `paginacao-nucleo`).
- **O que muda na tela dos apps:** nada, até cada app adotar. Na adoção, o painel passa a ser o do pacote.
- **Adoção** (um PR por app, depois do merge e da tag; o pacote não muda código de app; ordem do `implementacao.md`):
  - **Certificados:** troca a lógica local do `PainelDeFiltros.jsx` e o CSS `painel-filtros-*` pelo núcleo e pelas classes. Fica para o levantamento da adoção: hoje o "Até a data…" do "Vence em" não tem contagem, e a conduta nova pede contagem em toda opção.
  - **Materiais:** primeiro a correção da Folha (D102, PR próprio); depois a adoção: PO, Urgência, Etapa e Recorte passam a contar e a perder as opções vazias, o campo de uma opção desabilita, a contagem passa a ser sobre a aba aberta, "Limpar filtros" vira "Limpar" e o foco volta ao "Filtros".
  - **Bordo, Paradas e plataforma:** só sobem a tag.

### Ponto de estado atencao-alta, o token ov-atencao-alta e a tag laranja abaixo do erro (v3.38.0)

Decisão do Salim de 12/12, opção A do levantamento da adoção da v3.37.0 no Certificados (a ficha mostra as exigências com ponto, `.ov-estado`, e não com tag). Até a v3.37.0 o laranja existia só na `.ov-tag` e no `.ov-tag-ponto`; com `data-tom="atencao-alta"` o ponto de estado caía no neutro. Agora o `.ov-estado` também tem o tom:

```html
<span class="ov-estado" data-tom="atencao-alta">Vence em 12 dias</span>
```

- **Token novo de ponto, `ov-atencao-alta`** (no `tokens.json` e no `tokens.css`, logo depois do `ov-atencao`), como a atenção tem o `ov-atencao`: escuro `#fb923c`, claro `#ea580c`. Só ponto, **nunca texto**. No escuro tem o mesmo valor do `ov-destaque`, mas é outro token.
- **O ponto de estado e o ponto da tag usam o token:** `.ov-estado[data-tom="atencao-alta"] { --estado-cor: var(--ov-atencao-alta) }` (nasce, logo depois da regra da atenção) e `.ov-tag[data-tom="atencao-alta"] .ov-tag-ponto { background: var(--ov-atencao-alta) }`.
- **Correção do ponto da tag, que vinha da v3.37.0:** lá o `.ov-tag-ponto` laranja usava a cor do texto da tag (`ov-tag-atencao-alta-texto`), que no claro (`#7c2d12`) sai marrom-escuro, não laranja. O fundo e o texto da tag também mudam (item abaixo).
- **A tag laranja não pode pesar mais que o erro** (decisão do Salim de 12/12, no mesmo PR). Na v3.37.0, no claro, o fundo laranja (`#fed7aa`, luminância 0,726) era mais escuro que o do erro (`#fee2e2`, 0,810): a tag de prazo curto chamava mais atenção que a de vencido. A hierarquia passa a ser atenção < atenção alta < erro:

| | Fundo (`ov-tag-atencao-alta-fundo`) | Texto (`ov-tag-atencao-alta-texto`) | Contraste do texto (pior superfície) |
|---|---|---|---|
| Escuro | `rgba(249,115,22,.20)` → `rgba(249,115,22,.17)` | `#fdba74` (não muda) | 7,56:1 (superfície elevada) |
| Claro | `#fed7aa` → `#ffedd5` | `#7c2d12` → `#9a3412` | 6,38:1 (fundo opaco) |

  - **Claro:** a luminância do fundo, cobrada no teste, fica entre a da atenção e a do erro: 0,893 > 0,866 > 0,810.
  - **Escuro:** a opacidade do fundo (`.17`) fica entre a da atenção (`.16`) e a do erro (`.18`). Com `.16`, o fundo ficaria a 9,6 do fundo do erro na superfície elevada, abaixo de 10.
  - **Distância de cor** (CIE76, medida no teste): fundos a 10 ou mais da atenção e do erro em toda superfície (pior caso: escuro 11,9 e 10,1; claro 10,4 e 12,9). Textos a 20 ou mais no escuro (23,6 e 38,1) e a 12 ou mais no claro: lá os três textos são escuros e quem separa é o fundo (o texto laranja fica a 22,1 da atenção e a 12,5 do erro).
- **Contraste do ponto** (calculado no teste, WCAG 2.x, contra `ov-fundo`, `ov-superficie`, `ov-superficie-elevada` e `ov-superficie-recuada`; ícone/ponto pede 3:1): 6,98:1 ou mais no escuro (a pior, na superfície elevada) e 3,16:1 ou mais no claro (a pior, no fundo). Por isso nunca texto.
- **Distância de cor** (CIE76, medida no teste; 20 ou mais): no escuro, 40,9 da atenção e 39,7 do erro; no claro, 36,9 da atenção e 23,3 do erro (o marrom da v3.37.0 ficava a 29,7 da atenção).
- **Alteradas pelo nome:** `.ov-tag[data-tom="atencao-alta"] .ov-tag-ponto` (de `var(--ov-tag-atencao-alta-texto)` para `var(--ov-atencao-alta)`); os tokens `ov-tag-atencao-alta-fundo` e `ov-tag-atencao-alta-texto` (valores acima). Nenhum outro token muda. Nenhum `exports` muda.
- **Por que a v3.38.0 é minor:** token e regra novos (`CLAUDE.md`, "Versão").
- **O que muda na tela dos apps:** onde o app já usa o tom laranja, a tag fica mais clara no claro (abaixo do erro) e um pouco mais transparente no escuro; o ponto da tag com contagem fica laranja de verdade (no claro, de `#7c2d12` para `#ea580c`; no escuro, de `#fdba74` para `#fb923c`). O ponto de estado laranja passa a existir.
- **Adoção** (um PR por app, depois do merge e da tag; o pacote não muda código de app):
  - **Certificados:** tira a troca provisória do ponto (`atencao-alta` → `atencao`) e passa o tom da escala direto ao ponto das exigências.
  - **Bordo, Paradas, Materiais e plataforma:** só a tag.

### Tom atencao-alta da tag (v3.37.0)

Decisão do Salim de 11/12 (`implementacao.md`, "[Suíte] Tom novo de tag pastel: `atencao-alta`"). A `.ov-tag` ganha um sexto tom, **laranja**, entre a atenção (amarela, que não muda) e o erro: **atenção com prazo curto, precisa de alguém logo**. Nasceu para a escala de prazo do Certificados; qualquer app pode usar com esse sentido.

```html
<span class="ov-tag" data-tom="atencao-alta">Vence em 12 dias</span>
<span class="ov-tag" data-tom="atencao-alta"><span class="ov-tag-ponto"></span>Vence em até 30 dias <span class="ov-tnum">3</span></span>
```

| | Fundo (`ov-tag-atencao-alta-fundo`) | Texto (`ov-tag-atencao-alta-texto`) | Contraste |
|---|---|---|---|
| Escuro | `rgba(249,115,22,.20)` | `#fdba74` | 7,15:1 na superfície elevada (a pior), 9,18:1 no fundo |
| Claro | `#fed7aa` | `#7c2d12` | 6,92:1 (fundo opaco) |

- **Contraste calculado no teste** (WCAG 2.x, com o fundo translúcido do escuro composto sobre `ov-fundo`, `ov-superficie`, `ov-superficie-elevada` e `ov-superficie-recuada`): 4,5:1 ou mais em toda superfície, e 6,1:1 ou mais, como as outras tags.
- **Distinto da atenção e do erro**: o teste mede a distância de cor (CIE76) — fundos 10 ou mais em toda superfície dos dois temas; textos 20 ou mais no escuro (23,6 da atenção, 38,1 do erro) e 15 ou mais no claro, onde os três textos são escuros e quem separa é o fundo (13,7 da atenção, 24,2 do erro).
- **O ponto** (`.ov-tag-ponto`, só no cabeçalho com contagem) usa a cor do texto do tom: não há token de ponto laranja de estado, e o `ov-destaque` é a borda do indicador em alerta, não tom de estado.
- **O CSS** (`casca.css`; nascem, cada uma logo depois da da atenção): `.ov-tag[data-tom="atencao-alta"] { background: var(--ov-tag-atencao-alta-fundo); color: var(--ov-tag-atencao-alta-texto) }` e `.ov-tag[data-tom="atencao-alta"] .ov-tag-ponto { background: var(--ov-tag-atencao-alta-texto) }`. Os dois tokens nascem no `tokens.json` (e no `tokens.css`) logo depois do `ov-tag-atencao-texto`.
- **Alteradas pelo nome:** nenhuma regra muda de valor nem de seletor; nenhum token velho muda (a `atencao` continua a mesma em toda a suíte). Nenhum `exports` muda.
- **Por que a v3.37.0 é minor:** tokens e regras novos (`CLAUDE.md`, "Versão").
- **O que muda na tela dos apps:** nada até o app usar `data-tom="atencao-alta"`; quem não usa só troca a tag.
- **Adoção** (um PR por app, depois do merge e da tag; o pacote não muda código de app):
  - **Certificados:** passa "Vence em até 30 dias" e "Pendente de certificação" de `atencao` para `atencao-alta` (escala: `erro` vencido e reprovado; `atencao-alta` até 30 dias e pendente; `atencao` 31 a 60, sem certificado anexado e validade a confirmar; `info` 61 a 90; `sucesso` válido; neutro sob demanda).
  - **Bordo, Paradas, Materiais e plataforma:** só a tag.

### Barra de ações em massa no celular (v3.36.0)

Decisão do Salim de 11/12, opção A (`componentes.md`, "Barra de ações em massa (`AcoesMassa`)"; `implementacao.md`, "[Suíte] Barra de ações em massa no celular (v3.36.0)"). Até a v3.35.0, abaixo de 768px a `.ov-acoes-massa[data-flutuante]` era uma linha só (`white-space: nowrap`, `max-width: calc(100vw - 32px)`): com rótulo longo ou mais de uma ação, a ação passava da borda da tela e era cortada. Agora, abaixo de 768px:

- **Largura da tela menos 32px**, em **duas linhas**: a contagem à esquerda e o ✕ à direita em cima; a ação embaixo, na largura toda. Com mais de uma ação, **uma por linha**, na ordem do HTML.
- **O rótulo da ação quebra** em vez de ser cortado (centrado; o ícone fica à esquerda dele).
- **Toque de 44px ou mais** no ✕ e nas ações: 44 com mouse (numa janela estreita no computador, onde o `.ov-btn-sm` tinha 28 e o `.ov-btn-icone`, 36) e **48 em `pointer: coarse`**, como todo controle no toque (livro da marca; o celular de verdade é sempre o 48).
- **A posição e a entrada não mudam**: centrada, 24px acima do pé da tela e da área segura, ou da `.ov-barra-inferior`; sobe 12px em 180ms (só aparece com movimento reduzido).
- **A partir de 768px nada muda** (as capturas de 1280 do exemplo são idênticas byte a byte às da v3.35.0).

**A marcação continua a mesma** (o app não muda o HTML). O CSS reconhece as partes pelos **filhos diretos** da barra:

```html
<div class="ov-acoes-massa" data-flutuante role="toolbar" aria-label="3 selecionadas">
  <span>3 selecionadas</span>                                                  <!-- o primeiro filho: a contagem -->
  <button class="ov-btn ov-btn-primario ov-btn-sm" type="button">Embarcar</button>  <!-- os outros filhos: as ações -->
  <button class="ov-btn ov-btn-fantasma ov-btn-icone" type="button" aria-label="Limpar seleção" title="Limpar seleção (Esc)"><svg aria-hidden="true">…</svg></button>  <!-- .ov-btn-icone: o ✕ -->
</div>
```

- **A contagem é o primeiro filho** (`> :first-child`), seja qual for a tag (o `span` dos três usos de hoje).
- **O ✕ é o filho com `.ov-btn-icone`** (`> .ov-btn-icone`). Vai para o fim da primeira linha pela ordem visual (`order: 1`); no HTML e no Tab ele continua onde o app o pôs (hoje, depois das ações).
- **As ações são todos os outros filhos** (`> :not(:first-child, .ov-btn-icone)`): um `.ov-btn`, ou o gatilho de um menu (o "Definir área" do Recebimento do Materiais é o botão filho direto; o menu abre num portal, fora da barra). Cada uma ocupa uma linha.
- Conferido no código de hoje: a **Bordo** (`src/app/(protegido)/embarque/embarque-painel.tsx`, o Embarcar: `span` com a frase da seleção, o botão "Embarcar" ou "Desembarcar" e o ✕ com `ov-btn-icone`) e o **Materiais** (`src/estoque/Inventario.jsx`: `span.mat-inv-massa-n`, "Ver o que a aprovação faria" e o ✕ `ov-btn-icone`; `src/estoque/Recebimento.jsx`: `span.mat-inv-massa-n`, o gatilho "Definir área" e o mesmo ✕) seguem essa ordem. O Paradas não tem ação em massa.

**A medida da barra de duas linhas**, para o espaço que o app reserva embaixo da lista (medida no exemplo, borda incluída):

| Abaixo de 768px | 1 ação | 2 ações | 3 ações | por linha a mais no rótulo |
|---|---|---|---|---|
| No toque (`pointer: coarse`, o celular) | 114px | 166px | 218px | +2px (o botão com rótulo de duas linhas tem 50, não 48) |
| Com mouse (janela estreita) | 106px | 154px | 202px | +6px (o botão com rótulo de duas linhas tem 50, não 44) |

A barra fica 24px acima do pé (ou da barra inferior); a lista reserva **a altura da barra + 40px** (24 até a barra e 16 de folga), a mesma conta dos 88px do computador (48 + 40). No celular, com uma ação: **154px**. O Materiais usa hoje `padding-bottom: 136px` (`.mat-inv-com-barra`, no `src/conteudo/tabelas.css`): com a barra de 114, a última linha da lista ficava 2px por baixo dela; na adoção, 154.

- **O CSS** (`telas.css`, dentro do `@media (max-width: 767px)` que já existia, logo depois da regra da barra acima da `.ov-barra-inferior`; nascem): `.ov-acoes-massa[data-flutuante] { box-sizing: border-box; flex-wrap: wrap; width: calc(100vw - 32px); height: auto; padding: 4px 4px 8px 8px; row-gap: 4px; white-space: normal }`; `> :first-child { flex: 1 1 0; min-width: 0; padding-left: 8px }` (o texto da contagem fica a 16px da borda, como antes); `> .ov-btn-icone { order: 1; min-width: 44px; min-height: 44px }`; `> :not(:first-child, .ov-btn-icone) { order: 2; flex: 1 1 100%; box-sizing: border-box; height: auto; min-height: 44px; margin-right: 4px; padding-top: 4px; padding-bottom: 4px; white-space: normal; text-align: center }` (8px de cada lado dentro da barra). E um bloco novo, `@media (max-width: 767px) and (pointer: coarse)`, com `min-height: var(--ov-altura-toque)` na ação: o `height: auto` tiraria os 48 que o `controles.css` dá ao `.ov-btn` no toque. O ✕ não precisa: o `min-*` de 44 só sobe, e no toque ele fica nos 48 do `.ov-btn-icone`.
- **Alteradas pelo nome:** nenhuma regra muda de valor nem de seletor; nenhum token muda. A regra `.ov-acoes-massa[data-flutuante]` de fora do `@media` fica igual; as novas, só abaixo de 768px, ganham dela pela ordem e pelo `@media`. Nenhum `exports` muda.
- **Por que a v3.36.0 é minor:** regras novas no `telas.css` (`CLAUDE.md`, "Versão").
- **O que muda na tela dos apps:** abaixo de 768px, a barra de ações em massa deixa de cortar a ação: fica com a largura da tela menos 32px, a contagem e o ✕ em cima, a ação embaixo na largura toda (o Embarcar e o Desembarcar da Bordo; o "Ver o que a aprovação faria" e o "Definir área" do Materiais). A barra fica mais alta (114px no celular, eram 50). A partir de 768px, nada muda.
- **Adoção** (um PR por app, depois do merge e da tag; o pacote não muda código de app):
  - **Materiais:** tira a correção local do `src/conteudo/tabelas.css` (o bloco do `@media (max-width: 767px)` com `.ov-acoes-massa[data-flutuante]:has(.mat-inv-massa-ver)`, `.ov-acoes-massa .mat-inv-massa-n`, `.ov-acoes-massa .mat-inv-massa-limpar` e `.ov-acoes-massa .mat-inv-massa-ver`) e passa o `.mat-inv-com-barra` do celular de 136 para 154px. O Recebimento (que não tinha a correção, por não ter o `.mat-inv-massa-ver`) passa a ter as duas linhas sem mudança no JSX, e a lista dele já usa a mesma `.mat-inv-com-barra`; confere a 375.
  - **Bordo:** só a tag; confere o Embarcar a 375 no toque (a contagem e o ✕ em cima, o "Embarcar"/"Desembarcar" embaixo) e o espaço embaixo da lista com a barra na tela (154px com uma ação).
  - **Paradas e plataforma:** só a tag (não têm ação em massa).

### Paginação (v3.35.0)

A regra da suíte decidida pelo Salim em 09/12, opção B (`componentes.md`, Tabela, "Paginação"; os ícones e a exceção do `chevron-right` em `icones.md`; o esboço em `relatorios/paginacao-opcoes.html`): colada embaixo da lista, dentro do cartão dela, com a linha de cima; à esquerda a faixa à vista, à direita os botões de ícone com o "Página N de M" no meio.

```html
<div class="ov-cartao">
  <table class="ov-tabela">…</table>
  <nav class="ov-paginacao" aria-label="Paginação">
    <span class="ov-paginacao-faixa">1–25 de 2.847<span class="ov-paginacao-palavra"> itens</span></span>
    <span class="ov-paginacao-botoes">
      <button class="ov-paginacao-botao ov-paginacao-extremo" type="button" aria-label="Primeira página" title="Primeira página" disabled><svg aria-hidden="true">…</svg></button>  <!-- chevron-first -->
      <button class="ov-paginacao-botao" type="button" aria-label="Página anterior" title="Página anterior" disabled><svg aria-hidden="true">…</svg></button>                         <!-- chevron-left -->
      <span class="ov-paginacao-pagina"><span class="ov-paginacao-palavra">Página </span>1 de 114</span>
      <button class="ov-paginacao-botao" type="button" aria-label="Próxima página" title="Próxima página"><svg aria-hidden="true">…</svg></button>                                   <!-- chevron-right -->
      <button class="ov-paginacao-botao ov-paginacao-extremo" type="button" aria-label="Última página" title="Última página"><svg aria-hidden="true">…</svg></button>             <!-- chevron-last -->
    </span>
  </nav>
</div>
```

- **As regras** (do `componentes.md`, que manda): só aparece com **mais de uma página** (com uma, o app não põe a `nav`); **25 por página, sem seletor**, salvo motivo da tela; **a página não vai à URL** (filtro e busca recomeçam da primeira); trocar de página **leva ao topo da lista**. Botão sem destino é `disabled`: fica fora do Tab. Cada botão com `aria-label` e `title` iguais.
- **O CSS** (`telas.css`, classes novas): `.ov-paginacao` (flex, `padding: 10px 16px`, a linha de cima em `ov-borda`, `legenda` em `ov-texto-secundario`; `margin-top: -1px`, para a linha de cima cobrir a de baixo da última linha da tabela: uma linha só); `.ov-paginacao-faixa` e `.ov-paginacao-pagina` com `tabular-nums`; `.ov-paginacao-botoes` à direita (`margin-left: auto`, `gap: 6px`); `.ov-paginacao-botao`, quadrado de 32px (48 no toque), contorno `ov-borda-controle` (o do `.ov-btn-secundario`, que se vê nos dois temas), raio `ov-raio-sm`, hover `ov-linha-hover`, anel de foco de 2px, `disabled` a .6 como o `.ov-btn`, ícone de 16px. Abaixo de 768px, `.ov-paginacao-extremo` (primeira e última) e `.ov-paginacao-palavra` ("Página" e o nome do item, como no esboço da opção B) saem da vista: "1–25 de 2.847" à esquerda e "‹ 1 de 114 ›" à direita.
- **Os ícones** vêm do app, como em todo o pacote (o Lucide 1.74.0 fixo dos apps, `ChevronFirst`, `ChevronLeft`, `ChevronRight`, `ChevronLast`, de 16px e `aria-hidden`): o pacote não publica glifo de interface, só os ícones de PWA em `icons/`.
- **Onde não cabe numa linha:** a 375 no toque, o cartão de 343px deixa 309 para a faixa e os botões. "1–25 de 2.847" (89px) e "‹ 1 de 114 ›" (175) cabem; "2.826–2.847 de 2.847" (137) e "‹ 114 de 114 ›" (191) não, e os botões descem para uma segunda linha, à direita (a `nav` vai de 69 a 95px). Medido no exemplo.
- **`js/paginacao-nucleo.js`** (módulo novo, opcional): a conta que cada app faria a seu modo. `paginacao({ total, pagina = 1, porPagina = 25, nome = ["item", "itens"] })` devolve `pagina` (a pedida, trazida para dentro do intervalo: o total encolheu, a última que existe), `paginas`, `inicio`, `fim`, `visivel` (mais de uma página), `primeira`, `anterior`, `proxima` e `ultima` (o número da página, ou `null` para desativar), `faixa` ("1–25 de 2.847 itens"; "26 de 26 itens" com um item na página; "0 itens"), `faixaCurta` ("1–25 de 2.847"), `nomeDoItem` ("itens" ou "item"), `rotulo` ("Página 1 de 114") e `rotuloCurto` ("1 de 114"); números em pt-BR. `levarAoTopoDaLista(lista)`, chamado com a página nova já na tela: põe o foco na lista (com `tabindex="-1"` se ela não tiver) e, se o topo dela ficou acima da vista, sobe a janela até ele, abaixo da barra superior (`--ov-barra-superior`) com 16px de folga, sem animação. **Por que vale o JS:** os três apps repetiriam a mesma conta (o travessão, o milhar, o plural, o "N de M" curto, a página fora do intervalo, quais botões desativam), e o Materiais já tem a dele; e o "leva ao topo" com o foco é o que se esquece. Quem não quiser, escreve à mão a mesma marcação.

**Como cada app chama.** No React:

```jsx
import { useEffect, useRef, useState } from "react";
import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight } from "lucide-react";
import { paginacao, levarAoTopoDaLista, POR_PAGINA } from "onevessel-ui/js/paginacao-nucleo.js";

function Paginacao({ total, pagina, aoIr, nome }) {
  const p = paginacao({ total, pagina, nome });
  if (!p.visivel) return null;
  const botao = (destino, rotulo, Icone, extremo) => (
    <button type="button" className={`ov-paginacao-botao${extremo ? " ov-paginacao-extremo" : ""}`}
      aria-label={rotulo} title={rotulo} disabled={destino === null} onClick={() => aoIr(destino)}>
      <Icone size={16} aria-hidden="true" />
    </button>
  );
  return (
    <nav className="ov-paginacao" aria-label="Paginação">
      <span className="ov-paginacao-faixa">{p.faixaCurta}<span className="ov-paginacao-palavra"> {p.nomeDoItem}</span></span>
      <span className="ov-paginacao-botoes">
        {botao(p.primeira, "Primeira página", ChevronFirst, true)}
        {botao(p.anterior, "Página anterior", ChevronLeft)}
        <span className="ov-paginacao-pagina"><span className="ov-paginacao-palavra">Página </span>{p.rotuloCurto}</span>
        {botao(p.proxima, "Próxima página", ChevronRight)}
        {botao(p.ultima, "Última página", ChevronLast, true)}
      </span>
    </nav>
  );
}

// Na tela: a página no estado (nunca na URL), de volta a 1 quando o filtro ou
// a busca mudam; depois de trocar, com a lista nova desenhada, o topo e o foco.
const [pagina, setPagina] = useState(1);
const lista = useRef(null);
const trocou = useRef(false);
useEffect(() => { setPagina(1); }, [filtro, busca]);
useEffect(() => { if (trocou.current) { trocou.current = false; levarAoTopoDaLista(lista.current); } }, [linhasDaPagina]);
const irPara = (n) => { trocou.current = true; setPagina(n); };
// <div className="ov-cartao" ref={lista}> <table className="ov-tabela">…</table> <Paginacao total={total} pagina={pagina} aoIr={irPara} /> </div>
```

Com a página buscada no servidor, a dependência do efeito é o resultado que chegou (não a página pedida), para o topo e o foco irem depois do desenho. A lista que recebe o foco é o cartão (ou a tabela); o anel do `:focus-visible` dele aparece só quando se trocou de página pelo teclado.

- **Alteradas pelo nome:** nenhuma regra muda de valor nem de seletor; nenhum token muda. Nascem, no `telas.css`, logo depois da `.ov-rolagem`: `.ov-paginacao`, `.ov-paginacao-faixa`, `.ov-paginacao-botoes`, `.ov-paginacao-pagina`, `.ov-paginacao-botao` (e o `:hover:not(:disabled)`, o `:focus-visible`, o `:disabled` e o `svg` dele), o `.ov-paginacao-botao` no toque e, abaixo de 768px, `.ov-paginacao-extremo` e `.ov-paginacao-palavra`. Nasce o `js/paginacao-nucleo.js` (com `.d.ts`), com entrada nova em `exports`, depois do `toast-acao.js`.
- **Por que a v3.35.0 é minor:** classes, regras e módulo novos; nada de antes muda (`CLAUDE.md`, "Versão").
- **O que muda na tela dos apps:** nada, até o app pôr a `nav`. Onde puser: a paginação da suíte embaixo da lista, igual nos apps.
- **Adoção** (um PR por app, depois do merge e da tag; o pacote não muda código de app). Lido no código de hoje:
  - **Materiais:** já tem a paginação B local, `src/conteudo/Paginacao.jsx` com `.mat-paginacao*` no `src/conteudo/tabelas.css` (marcada "LOCAL até o PR do pacote"), usada na Atividade da Administração (paginada no servidor, `plural="registros"`). Na adoção: as classes passam a `ov-paginacao*` (os botões deixam o `ov-btn ov-btn-secundario ov-btn-icone` e o tamanho de 32 que a regra local forçava, e levam `ov-paginacao-botao`); a faixa ganha o `ov-paginacao-palavra` em volta de "registros"; o "Página " deixa o `mat-paginacao-extremo` e leva `ov-paginacao-palavra`; a conta passa a `paginacao({ …, nome: ["registro", "registros"] })` (o botão sem destino fica `disabled`, como já era); o `irPara` troca o `scrollIntoView` do topo por `levarAoTopoDaLista` depois que os dados chegam; sai o bloco local do `tabelas.css`. O Catálogo (`App.jsx`, seletor de 50 e botões `bp-icobtn`) passa às 25 fixas com a paginação da suíte no F5-7d, como decidido (D2), e as Requisições no ajuste seguinte.
  - **Paradas, Bordo, plataforma e Certificados:** nenhuma lista pagina hoje (lido no código); só trocam a tag. Quando uma lista passar a paginar, é esta.

### Correções do celular (v3.34.0)

Quatro defeitos vistos nos apps a 375px em 07 e 08/12 (`implementacao.md`, "[Suíte] v3.33.0 adotada no Paradas, na Bordo e na plataforma — 07/12", "[Materiais F5] F5-4" e "F5-6"). Tudo abaixo de 768px, fora o `.ov-pular`; a partir de 768px a tela não muda (as capturas de 1280 do exemplo são idênticas byte a byte, fora a mancha da sombra do item 4).

- **Título do item do "Precisa de você"** (`telas.css`, `@media (max-width: 767px)`) (nascem; **variante A**, decidida pelo Salim em 09/12): o `.ov-pendencia-titulo` deixa o `nowrap` e as reticências da primeira linha e quebra em até duas (`display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; white-space: normal`; reticências só no fim da segunda); o `.ov-pendencia-estado` vira só o ponto, numa coluna de 8px (`flex: 0 0 8px; gap: 0; overflow: hidden`). A palavra ("Urgente", "Atenção") continua no HTML, cortada pelo `overflow`, e o leitor de tela a lê. **Exceção registrada à regra "estado nunca só por cor"** (livro da marca e `componentes.md`, Pendências), só no item desta caixa e só no celular. **Motivo:** a 375px a coluna de 88px da palavra deixava ao título menos da metade da linha, e ele cortava já na primeira; dentro da caixa, a legenda das cores são as tags do cabeçalho ("Urgente 2", "Atenção 3"), e o ponto e o filete do item repetem a cor delas. Itens de 56 a 73px de altura no exemplo (a variante B, com a palavra embaixo do título, ia a 91).
- **Cabeçalho do "Precisa de você"** (`telas.css`, `@media (max-width: 767px)`, nascem): `.ov-pendencias-cab { flex-wrap: wrap; row-gap: 8px }`; o título (o primeiro filho, do app) com `order: -2; flex: 1 1 auto; min-width: 0`; o `.ov-pendencias-ver-tudo` com `order: -1`; e uma quebra de linha (`.ov-pendencias-cab:has(> :nth-child(2):not(.ov-pendencias-ver-tudo))::after`, `flex: 0 0 100%`) que só existe quando há tag depois do título. Fica: o título e o "Ver tudo" na primeira linha, as tags na segunda. Antes os três dividiam a linha e "Precisa de você" quebrava em três (100px de cabeçalho; agora 88). Só a ordem visual muda: no HTML e no Tab as tags continuam antes do "Ver tudo".
- **O "·" da lista do celular** (`telas.css`): sai o `::before` da célula seguinte (`td:not(.nome, :empty, :has(.ov-check)) ~ td:not(…)::before`) e nasce o `::after` da anterior, `.ov-tabela:has(td.nome) td:not(.nome, :empty, :has(.ov-check)):has(~ td:not(.nome, :empty, .ov-fora-do-celular))::after`, com as mesmas declarações (`content: "·" / ""; padding: 0 6px`). Sem espaço entre o texto da célula e o `::after`, o navegador não quebra entre os dois: o "·" pode fechar uma linha, nunca abri-la. A célula `.ov-fora-do-celular` não conta como "próxima" (senão o último valor ganharia um "·" sobrando). Limite: o `:has()` não aceita outro `:has()` dentro, então a célula da caixa de seleção conta como "próxima" se vier depois de um valor; nas tabelas de hoje ela vem antes do nome.
- **"Pular para o conteúdo" sobre a Gaveta** (`casca.css`, alteradas): a causa não era foco. Medido a 375 com a Gaveta aberta: o foco está no cabeçalho dela e o `.ov-pular` não casa `:focus-visible`. O que aparecia era a **sombra** do link escondido: a caixa acaba 8px acima da janela e a `--ov-sombra-1` (`0 8px 24px`) descia ~24px sobre o topo da tela, com o `z-index` mais alto da casca, por cima da Gaveta e da Folha (é o mesmo "vazamento" que o Certificados viu no tema claro, 08/12). A sombra passa do `.ov-pular` para o `.ov-pular:focus-visible`; o resto não muda, e com Tab ele aparece igual a antes.
- **Alteradas pelo nome:** `.ov-pular` (sem `box-shadow`) e `.ov-pular:focus-visible` (com `box-shadow: var(--ov-sombra-1)`), no `casca.css`. No `telas.css`, sai o seletor do `::before` do "·" e nascem o do `::after` e as regras do celular do `.ov-pendencias-cab`, do `.ov-pendencia-estado` e do `.ov-pendencia-titulo`. Nenhum `exports` muda.
- **Por que é minor:** regra nova no `telas.css` (`CLAUDE.md`, "Versão").
- **O que muda na tela dos apps:** abaixo de 768px, o título de cada item do "Precisa de você" deixa de cortar com reticências e vai a até duas linhas, e a palavra do estado ("Urgente", "Atenção") sai da vista, ficando o ponto (o leitor de tela continua a ler a palavra); o cabeçalho da caixa passa de três linhas a duas, com o "Ver tudo" ao lado do título e as tags embaixo; na lista do celular das tabelas (Requisições no Materiais, Pessoas na plataforma, as listas da Bordo e do Paradas) o "·" fica no fim da linha que quebra, nunca no começo. Em toda largura, a mancha de sombra no topo da tela (sobre a Gaveta, a Folha e o tema claro) some; o "Pular para o conteúdo" com Tab não muda. Acima de 768px, nada mais.
- **Adoção:** o **Paradas**, a **plataforma**, o **Materiais** e o **Certificados** só trocam a tag. A **Bordo** troca, no PR de adoção, as três regras do `globals.css` que apagam o "·" pelo `::before` (o ⋮ de Convites, `td[data-menu-da-linha]`; a reserva de leito, `.celula-linha-propria`; o "Abrir cadastro" do Embarcar, `.celula-abrir`). Com o "·" no `::after` da célula anterior, essas regras não acham mais nada e sobraria um "·" no fim da linha, antes de cada uma dessas células. A troca é apagar o `::after` da célula que vem logo antes, com especificidade acima da do pacote:
  ```css
  .ov-tabela[data-realce="so-a-que-abre"]:has(td.nome) tbody tr td:not(.nome):has(+ td[data-menu-da-linha])::after { content: none; }
  .ov-tabela:has(td.nome) td:not(.nome):has(+ td.celula-linha-propria.celula-linha-propria)::after { content: none; }
  .ov-tabela:has(td.nome) td:not(.nome):has(+ td.celula-abrir.celula-abrir)::after { content: none; }
  ```
  O `+` pede que a célula esteja logo depois de um valor; a Bordo confere isso nas telas reais e mede a 375 no PR de adoção. O pacote não ganha atributo novo para isso (decidido pelo Salim em 09/12).

### Tipografia sem monoespaçada (v3.33.0)

A decisão do Salim para a suíte inteira (`implementacao.md`, "[Suíte] Tipografia e ordenação em toda a suíte — 07/12"; livro da marca, "Tipografia", 07/12): **nenhuma monoespaçada**, nem na tela nem no papel, nem em código ou identificador; **só a escala do livro**; o título de seção no rótulo; o link com cara de botão sem sublinhado.

- **O que sai do pacote, e o que usar no lugar:**

  | Sai | Use no lugar |
  |---|---|
  | `--font-mono` (`tokens.css`) | `--font-sans` com `font-variant-numeric: tabular-nums` |
  | `--font-rel-mono` (`tokens.css`) | `--font-rel-sans`, já com `tabular-nums` nas `.rel-*` que mostram número |
  | `--ov-fonte-codigo` (`tokens.css`; era `400 13px/20px var(--font-mono)`) | `var(--ov-fonte-legenda)` (13/18) ou `var(--ov-fonte-corpo)` (14/20), o tamanho do lugar, com `tabular-nums` |
  | `.ov-codigo` (`onevessel.css`) | `.ov-tnum` no elemento, com a classe de tamanho do lugar (`.ov-legenda`, ou nenhuma para o corpo) |
  | `"mono"` e `"rel-mono"` em `type.families` e o grupo `"Código"` (estilo `codigo`) do `tokens/tokens.json` | nada: as famílias são `sans` e `rel-sans` |
  | no preset do Tailwind 3, `font-mono` e `font-rel-mono` do pacote e o `text-codigo` | `font-sans` + `tabular-nums`, e `text-xs` ou `text-sm`. Sem a família do pacote, o `font-mono` volta ao padrão do Tailwind, que **também é mono**: o app tira o uso, não só o nome |
  | `fonts/ibm-plex-mono-latin-400-normal.woff2`, `fonts/ibm-plex-mono-latin-500-normal.woff2` e as duas `@font-face` da IBM Plex Mono no `fontes.css` | nada: o papel é só IBM Plex Sans |

  Quem ainda escrever `var(--font-mono)` ou `var(--ov-fonte-codigo)` depois de adotar fica com uma declaração inválida, que o navegador descarta: o texto herda a fonte de fora (a do sistema), sem erro. O app limpa no PR de adoção.
- **`.ov-pendencia-id`** (`telas.css`): `margin-right: 8px; font: var(--ov-fonte-rotulo); font-weight: 400; font-variant-numeric: tabular-nums; color: var(--ov-texto-terciario)`. Era `font-weight: 400; font-size: 12px; line-height: 16px; font-family: var(--font-mono)`: o tamanho, a altura de linha, o peso 400 (é metadado, não leva o 500 do rótulo), a cor e a margem ficam; só a família passa à do sistema.
- **`.ov-tecla`** (`casca.css`, o `⌘K`/`Ctrl K` da busca e os atalhos da paleta e do menu): `font: var(--ov-fonte-rotulo); font-variant-numeric: tabular-nums`, no lugar de `font: 500 12px/1 var(--font-mono)`. A caixa não muda de altura (20px, o texto centrado); a largura acompanha o texto. Medido no Chromium do macOS: "Ctrl K" passa de 55,4 a 44,6px, "⌘K" de 26,5 a 31,2px (o ⌘ da fonte do sistema é mais largo) e a tecla de uma letra fica nos 20px do mínimo.
- **`.ov-titulo-secao`** (`janelas.css`): `margin: 0 0 var(--ov-esp-2); font: var(--ov-fonte-rotulo); color: var(--ov-texto-secundario)`. Saem o `700 11px/16px`, o `letter-spacing: .12em` e o `text-transform: uppercase`: os 11px ficavam abaixo do mínimo do livro. A cor fica a secundária, como era.
- **`a.ov-btn`** (`controles.css`, nasce): `a.ov-btn, a.ov-btn:hover, a.ov-btn:focus-visible { text-decoration: none; }`, logo depois do `.ov-btn`. Vence o `a { text-decoration: underline }` e o `a:hover { … }` da base de um app (força 0,1,1 e 0,2,1); o link de texto continua com o que o app decidir.
- **O teste da escala** (`test/v3.33.0.test.mjs`): em `css/`, `tokens/`, `tailwind/` e `js/` (fora `test/fixtures`), nenhum tamanho de fonte fora de 12, 13, 14, 16, 20, 24 e 32px, nada abaixo de 12, e nenhum `monospace`, `--font-mono`, `IBM Plex Mono`, `--ov-fonte-codigo` nem `.ov-codigo`. **Exceções, uma a uma, todas do papel** (`relatorio.css` e `impressao.css`), que segue a régua do `relatorios-e-logos.md` (A4, mínimo de 8,5pt no texto, rodapé de 8pt) e não a da tela: o corpo da folha (`.rel-pagina`, 13,3px = 10pt), o número do resumo (`.rel-resumo b`, 26px), o título de seção da folha (`.rel-secao`, 15px), o cabeçalho da tabela (`.rel-tabela th`, 8,5pt), o rodapé da folha na tela (`.rel-rodape`, 11px ≈ 8,25pt) e as quatro caixas de margem do `@page` (8pt). O papel fica na régua do `relatorios-e-logos.md` (decidido pelo Salim na revisão do PR #39, 07/12).
- **Alteradas pelo nome:** `.ov-codigo` (`onevessel.css`, sai); `.ov-tecla` (`casca.css`); `.ov-titulo-secao` (`janelas.css`); `.ov-pendencia-id` (`telas.css`). Nascem `a.ov-btn`, `a.ov-btn:hover` e `a.ov-btn:focus-visible` (`controles.css`). No `tokens.css`, saem `--font-mono`, `--font-rel-mono` e `--ov-fonte-codigo`; nenhuma outra variável muda. No `tokens.json`, saem as duas famílias e o grupo "Código". No `fontes.css`, saem as duas `@font-face` da Mono; as três da Sans ficam iguais. Saem os dois `.woff2` da Mono. Nenhum `exports` muda (`./fonts/*` continua, com os arquivos que ficam).
- **Por que a v3.33.0 é minor:** a regra de versão do pacote (`CLAUDE.md`, "Versão"): regra nova (`a.ov-btn`) é minor, e o que some ou muda de valor vai pelo nome na lista acima e no teste. Pela semântica de versão estrita seria major (v4.0.0); o Salim confirmou a v3.33.0 na revisão do PR #39.
- **O que muda na tela dos apps ao adotar:** o identificador do "Precisa de você" e as teclas de atalho saem da mono para a fonte do sistema (o identificador no mesmo peso 400); o título de seção da Gaveta e da Folha deixa de estar em maiúsculas espaçadas e passa a 12px peso 500; o link com `.ov-btn` deixa de sublinhar onde a base do app sublinhava (o Materiais tira o provisório dele). Onde o app usava a mono por conta própria, nada muda até ele limpar.
- **Adoção** (um PR por app, depois do merge e da tag; o pacote não muda código de app). Lido no código de hoje:
  - **Paradas:** 20 `font-mono` (o número da task, quase todos) a trocar por `font-sans tabular-nums`; `.ov-pendencia-id`, `.ov-tecla` e `.ov-titulo-secao` mudam sozinhos.
  - **Bordo:** o `--font-mono` do `@theme` sai, e os 6 `font-mono` (a planta e a Tabela Mestra incluídas) a trocar; `.ov-pendencia-id`, `.ov-tecla` e `.ov-titulo-secao` mudam sozinhos.
  - **Plataforma:** 3 `.ov-codigo` (Pessoas) a trocar por `.ov-tnum`.
  - **Materiais:** sai o provisório `a.ov-btn{text-decoration:none;}` do `App.jsx`; `.ov-tecla` e os 8 `.ov-titulo-secao` mudam sozinhos.
  - **Certificados:** 1 `var(--ov-fonte-codigo)` a trocar por `var(--ov-fonte-legenda)` ou `var(--ov-fonte-corpo)` com `tabular-nums`.

### Tema escuro sem preferência do sistema e o menu no toque (v3.32.0)

A lista da v3.32 (`implementacao.md`, "[Plataforma] Dívidas da v3.31.0 … achado do pacote" e "[Materiais] ML3-1 (#50, PWA único) mergeado e provado …", 30/11): o tema cai no escuro quando o sistema não diz nada, como o livro manda ("tema escuro por padrão"); a gravação do tema diz se gravou; o item de todo menu com 48px no toque; e o ✓ da opção marcada na ponta do item.

- **`temaDoSistema(janela)`** (`js/tema-nucleo.js`, novo): lê as duas consultas e devolve `"escuro"`, `"claro"` ou `null` quando o sistema não diz (navegador sem `matchMedia`, sem suporte a `prefers-color-scheme`, ou `no-preference`). Recebe a janela (`window`), não o `matchMedia` solto: o do navegador lança se for chamado fora dela. `matchMedia` que lança dá `null`. Exporta também `CONSULTA_ESCURO` e `CONSULTA_CLARO`.
- **`temaEfetivo(preferencia, sistema)`**: o escolhido; senão, o do sistema; **sem nenhum dos dois, o escuro**. O segundo argumento passa a aceitar o que o `temaDoSistema` devolve. **O que os apps chamam hoje continua igual:** com o booleano de antes (`matchMedia('(prefers-color-scheme: dark)').matches`), `true` é escuro e `false` é claro, e por isso o "sem preferência" continua caindo no claro até o app trocar para o `temaDoSistema`. Sem o segundo argumento, escuro. Uma preferência ou um sistema que não é `"claro"` nem `"escuro"` não passa adiante (antes, uma preferência inválida voltava como veio; nenhum app chama assim, o `lerPreferenciaTema` só devolve tema válido ou `null`).
- **`gravarPreferenciaTema(storage, preferencia)`** devolve `true` se gravou (ou apagou, com `null`) e `false` com o armazenamento ausente ou bloqueado (aba anônima, cota, política); nunca lança. Quem ignora o retorno, como todos os apps hoje, não muda nada.

  ```js
  import { lerPreferenciaTema, gravarPreferenciaTema, temaEfetivo, temaDoSistema } from 'onevessel-ui/js/tema-nucleo.js'

  const tema = temaEfetivo(preferencia, temaDoSistema(window))   // sem preferência nenhuma: 'escuro'
  const gravou = gravarPreferenciaTema(localStorage, 'claro')     // false no modo privativo
  ```

  **O script do `<head>`** (antes do CSS, para não piscar) não importa módulo: escreve a mesma regra perguntando pelo **claro**, e o resto é escuro. É o que a plataforma já faz:

  ```js
  var t = v(n) ? n : (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'claro' : 'escuro')
  ```

  Perguntar pelo escuro (`… '(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'`) é o que cai no claro sem preferência. **Acompanhar a troca com a página aberta:** continue ouvindo o `change` de uma das consultas (a troca entre claro e escuro avisa nas duas) e, no aviso, recalcule com `temaDoSistema(window)` em vez de ler o `e.matches`.

- **Item de menu no toque** (`casca.css`): `.ov-menu-item { height: var(--ov-altura-toque); }` no bloco `@media (pointer: coarse)` da casca, em todo menu; antes, só dentro da `.ov-folha-menu` (que continua com a regra dela, em qualquer ponteiro). No computador, 36.
- **O ✓ na ponta** (`casca.css`): `.ov-menu-item:is([aria-checked="true"], [aria-pressed="true"]) > svg:last-child:not(:first-child) { margin-left: auto; }`, como o atalho (`.ov-tecla`). **A marcação dos apps não muda:** o ✓ é o último `svg` do item, depois do texto, e só existe no marcado (`{marcado && <Check …/>}` na Bordo, no Paradas, na plataforma e no Materiais). Vale com o texto num `span` ou solto, com ou sem ícone na frente; o ícone sozinho (um `svg` só) não se mexe; item sem a marca não muda. Na folha (botões com `aria-pressed`, a Bordo), o mesmo.

  ```html
  <button class="ov-menu-item" role="menuitemradio" aria-checked="true" type="button">
    <svg …moon…/><span>Tema escuro</span><svg …check…/>   <!-- o ✓ vai para a ponta -->
  </button>
  ```

- **Medido no Chromium** (390px, `pointer: coarse` emulado e não): o ✓ a 10px da borda direita do item (o recuo dele) nos marcados, com o texto em `span`, solto e sem ícone, e na folha; o ícone da frente no mesmo lugar; o `svg` depois do texto de um item sem a marca, junto do texto; o item com 48px no toque e 36 no computador, e o da folha com 48 nos dois. Sem a marca e fora do toque, a mesma geometria do `casca.css` da v3.31.0.
- **Alteradas pelo nome:** nenhuma regra do CSS muda de valor nem de seletor; nenhum token muda. Nascem `.ov-menu-item:is([aria-checked="true"], [aria-pressed="true"]) > svg:last-child:not(:first-child)`, logo depois do `.ov-menu-item[aria-current="page"] svg`, e, no `@media (pointer: coarse)` da casca, `.ov-menu-item`, logo depois do `.ov-pular`. No `js/tema-nucleo.js`: `gravarPreferenciaTema` passa a devolver um booleano (antes, `undefined`); `temaEfetivo` aceita `"claro"`, `"escuro"`, `null` e nada como segundo argumento (o booleano dá o mesmo de antes); nascem `temaDoSistema`, `CONSULTA_ESCURO` e `CONSULTA_CLARO`. No `.d.ts`, o retorno da gravação, o segundo argumento do `temaEfetivo` e a interface `JanelaDoTema`.
- **Por que a v3.32.0 é minor:** regras e funções novas; nenhum valor de antes muda (o booleano do `temaEfetivo` dá o mesmo); nenhum `exports` muda.
- **O que muda na tela dos apps ao adotar:** no toque, todo menu (o ⋮, o seletor de embarcação, o menu da conta) fica com itens de 48px; o ✓ do tema e do navio vai para a ponta onde estava colado ao texto (a Operação do Materiais; nos outros, o `flex-1` do texto já o empurrava, e nada muda). O tema só muda em navegador sem preferência do sistema, e só depois de o app trocar o booleano pelo `temaDoSistema` e o script do `<head>`: passa de claro a escuro.
- **Adoção** (um PR por app, depois do merge e da tag; o pacote não muda código de app). O que cada um precisa, lido no código de hoje:
  - **Bordo** (`src/lib/tema.ts`, `src/components/providers/tema-botao.tsx`): no `SCRIPT_TEMA`, trocar `window.matchMedia("${CONSULTA_ESCURO}").matches?"escuro":"claro"` por `window.matchMedia("(prefers-color-scheme: light)").matches?"claro":"escuro"` (ou `CONSULTA_CLARO`, importada do pacote); no `tema-botao.tsx`, o `sistemaEscuro()` do `aplicarAgora` vira `temaDoSistema(window)`; o `SeguirTemaDoSistema` continua ouvindo a mesma consulta. O `test/tema.test.mjs` dela, que executa o script e o compara com as funções, ganha o caso "sem preferência" (as duas consultas `false` → escuro). O `CONSULTA_ESCURO` local pode dar lugar ao do pacote.
  - **Paradas** (`src/hooks/useTheme.js`; `src/lib/tema.js` só repassa o pacote): o estado `sistemaEscuro` vira `sistema`, com `useState(() => temaDoSistema(window))` e, no `change`, `setSistema(temaDoSistema(window))`; o `temaEfetivo(preferencia, sistema)` fica como está. Ele não tem script no `<head>` (o tema entra no primeiro efeito); nada a trocar ali.
  - **Materiais, Portal** (`index.html`, `src/casca/tema.js`): no script do `<head>`, `…matchMedia("(prefers-color-scheme: dark)").matches?"escuro":"claro"` vira `…matchMedia("(prefers-color-scheme: light)").matches?"claro":"escuro"` (o `bp-tema` claro continua antes do sistema); no `tema.js`, o `sistemaEscuro()` do `temaInicial` e o estado `escuro` do `useTema` viram `temaDoSistema(window)`, como no Paradas. O ✓ do menu já está na ponta pela `.mat-menu-texto` (`flex: 1`); pode largar essa parte da classe local, se quiser.
  - **Materiais, Operação** (`operacao.html`, `src/operacao/tema.js`): o mesmo do Portal, sem o `bp-tema`. O ✓ do tema, hoje colado ao texto, vai para a ponta só com a tag nova.
  - **Plataforma** (`src/lib/tema.js`, `index.html`, `sem-conexao.html`): já cai no escuro (pergunta pelo claro no script e no `criarTema`) e o `gravarPreferencia` dela já devolve se gravou, com a mesma regra. A adoção é trocar a cópia pelo pacote (decidido em 30/11: "depois a plataforma adota o `tema-nucleo`"): `lerPreferencia` → `lerPreferenciaTema`, `gravarPreferencia` → `gravarPreferenciaTema`, o `temaEfetivo` local → o do pacote, com `temaDoSistema(janela)` no lugar do `Boolean(consulta?.matches)` (o `sistemaClaro` dela tem o sentido trocado do booleano do pacote: não passe o `matches` do claro ao `temaEfetivo`). Os scripts do `<head>` ficam.
  - **Todos**: a regra local de 36px no item de menu no toque, se houver, sai (o #50 do Materiais ficou sem regra local, de propósito).

### Toast com a ação embaixo (v3.31.0)

A regra de 26/11 (`janelas-e-avisos.md`, regra 6, "Toast com ação, onde fica a ação"; registro em `implementacao.md`, "#41 (F4-5.4) em revisão … Toast com ação em tela estreita decidido"): **a ação fica ao lado do texto quando o texto cabe em até duas linhas com a ação ao lado; passou de duas, a ação desce para baixo do texto, alinhada à direita.** A 320px, o "Pedido gerado: Pedido_…xlsx (5 itens)." com "Tirar do carrinho" ficava em 5 linhas numa coluna estreita.

```html
<div class="ov-toast-linha" data-acao="embaixo">        <!-- a marca é da medida, não do app -->
  <svg …/>                                               <!-- o ícone, primeiro -->
  <span class="ov-toast-texto">Pedido gerado: …xlsx (5 itens).</span>
  <button type="button" class="ov-toast-acao">Tirar do carrinho</button>   <!-- desce -->
  <button type="button" class="ov-toast-acao" data-dispensar aria-label="Dispensar"><svg …/></button>  <!-- o X fica no alto -->
</div>
```

- **`.ov-toast-texto`** (`janelas.css`, classe nova): `min-width: 0; overflow-wrap: anywhere`. Hoje nenhum app tem classe do pacote no texto: o Materiais usa `mat-toast-texto`, a Bordo e o Paradas `min-w-0 flex-1` e a plataforma um `span` sem classe. Todos precisam dela (ver a adoção).
- **`data-acao="embaixo"`** na `.ov-toast-linha`: a linha dobra (`flex-wrap: wrap`, `row-gap: 0`, `justify-content: flex-end`; o `::before` com `flex-basis: 100%` é a quebra), o texto cresce até a borda (`flex: 1 1 0`, `padding: 6px 0`) e as `.ov-toast-acao` que não são o X descem (`order: 2`, `margin-left: 0`), juntas, à direita. O X (`data-dispensar`) fica no alto, à direita do texto, e não conta como ação: um erro só com o X nunca dobra.
- **`js/toast-acao.js`** (módulo novo, com DOM; o `toast-nucleo.js` continua puro e não muda): `medirAcaoDoToast(linha)` liga a medida numa `.ov-toast-linha` e devolve a limpeza. Mede o `.ov-toast-texto` **sem a marca**, na largura que ele tem com a ação ao lado, mesmo com a ação já embaixo (tira a marca, lê a altura e repõe na mesma tarefa, antes de a pessoa ver): medir na largura de cada estado faria o Toast oscilar. Mais de duas linhas (`line-height` computado × 2, com 1px de folga; `passaDeDuasLinhas`) põe a marca. Mede de novo quando a largura da linha muda (`ResizeObserver`; a altura que a própria marca muda não conta), quando o texto ou os filhos da linha mudam (`MutationObserver`; ação que some tira a marca) e quando as fontes chegam. Sem `.ov-toast-acao` (fora o X) ou sem `.ov-toast-texto` na hora da chamada, não faz nada. A limpeza desliga os observadores e deixa a marca como está. Também exporta `MARCA` (`"data-acao"`) e `EMBAIXO` (`"embaixo"`); tipos em `toast-acao.d.ts`.
- **A conta desconta o recuo e a borda do texto**: com movimento reduzido, o `onevessel.css` dá `transition-duration: .01ms` a tudo, e, tirada a marca, o recuo de 6px do texto ainda está saindo (transição) na hora da leitura. Os testes rodam nos dois modos de movimento.
- **Medido no Chromium** (Toast de 288 a 320px de tela, 383 a 415, 440 no computador): "Item removido do carrinho." + "Desfazer" fica ao lado em todas. "Pedido gerado: Pedido_BRAM_POWER_2026-11-26.xlsx (5 itens)." + "Tirar do carrinho" desce a 320 e **continua embaixo no computador**: no Toast de 440, com a ação ao lado, o texto tem 220px e ocupa 3 linhas (242px e também 3 linhas sem o ícone do botão). "Não consegui gerar o arquivo do pedido." + "Tentar novamente" + X desce a 320 e volta para o lado a 1280 (2 linhas). De 320 a 1280 e de volta, de 4 em 4px, a marca troca no máximo uma vez em cada sentido.

**Como cada app chama.** No React, num `useLayoutEffect` (roda antes da pintura), com a limpeza, no componente de cada Toast, com a presença da ação nas dependências (a função não faz nada sem ação na hora da chamada):

```jsx
import { useLayoutEffect, useRef } from "react";
import { medirAcaoDoToast } from 'onevessel-ui/js/toast-acao.js'

function LinhaDoToast({ icone, texto, acao, erro, aoExecutar, aoDispensar }) {
  const linha = useRef(null);
  useLayoutEffect(() => medirAcaoDoToast(linha.current), [Boolean(acao)]);
  return (
    <div className="ov-toast-linha" ref={linha}>
      {icone}
      <span className="ov-toast-texto">{texto}</span>
      {acao && <button type="button" className="ov-toast-acao" onClick={aoExecutar}>{acao.rotulo}</button>}
      {erro && <button type="button" className="ov-toast-acao" data-dispensar aria-label="Dispensar" title="Dispensar" onClick={aoDispensar}>…</button>}
    </div>
  );
}
```

O texto que muda depois (o mesmo Toast com outra frase) é medido de novo sozinho. Num `.map` de toasts, a linha vira um componente próprio (o gancho não vai dentro do laço). Fora do React: `const limpar = medirAcaoDoToast(linha)` depois de pôr a linha no DOM, e `limpar()` ao tirá-la.

- **Alteradas pelo nome:** nenhuma regra muda de valor nem de seletor; nenhum token muda. Nascem `.ov-toast-texto`, `.ov-toast-linha[data-acao="embaixo"]`, o `::before` dela, `… > .ov-toast-texto` e `… > .ov-toast-acao:not([data-dispensar])`, logo depois do `.ov-toast-acao:focus-visible`.
- **Por que a v3.31.0 é minor:** classe, regras e módulo novos (`js/toast-acao.js`, com entrada nova em `exports`); nenhum valor de antes muda; o `toast-nucleo.js` não muda.
- **O que muda na tela dos apps ao adotar:** nada, até o app pôr o `.ov-toast-texto` e chamar a medida. Depois, o Toast cujo texto passa de duas linhas com a ação ao lado mostra a ação embaixo, à direita, inclusive no computador (o "Pedido gerado" do Materiais); o nome de arquivo longo quebra em vez de vazar; o X do erro fica no alto.
- **Adoção** (um PR por app, depois do merge e da tag; o pacote não muda código de app). O que cada um precisa, lido no código de hoje:
  - **Materiais** (`src/janelas/Toast.jsx`, com a 5.5): trocar `mat-toast-texto` por `ov-toast-texto` (e tirar a regra própria dela, se houver); `data-dispensar` no botão "Dispensar"; tirar a linha do `.map` para um componente com `useRef` e o `useLayoutEffect`. O rótulo do "Tirar do carrinho" (com o ícone de 16px) não muda.
  - **Bordo** (`src/components/janelas/toast.tsx`): `ov-toast-texto` no lugar de `min-w-0 flex-1` no `span` do texto; `data-dispensar` no X; a linha num componente com o gancho. A ação e o "Recarregar" (`BotaoRecarregar`) são duas `.ov-toast-acao` e descem juntas; a dependência do efeito é a presença de qualquer uma (`comAcao || recarregar`).
  - **Paradas** (`src/components/janelas/Toast.jsx`): o mesmo da Bordo (`min-w-0 flex-1` → `ov-toast-texto`, `data-dispensar` no X, componente com o gancho; a ação e o "Recarregar" descem juntos).
  - **Plataforma** (`src/Toasts.jsx`): `className="ov-toast-texto"` no `span` sem classe; `data-dispensar` no X, e o `style={{ marginLeft: 0 }}` dele pode ficar (só vale sem a marca); a linha num componente com o gancho.

### Título de seção da Gaveta e da Folha (v3.30.0)

A exceção nova do livro da marca (26/11, seção de texto): caixa alta só em siglas e no título de seção de Gaveta ou Folha (`implementacao.md`, "[Materiais F4] Ajustes do item da requisição (5.2.1), título de seção da suíte…"). Só o `janelas.css`, ao lado da Gaveta e da Folha, que são as duas janelas onde ele vale.

- **`.ov-titulo-secao`** (`janelas.css`): `margin: 0 0 var(--ov-esp-2); font: 700 11px/16px var(--font-sans); letter-spacing: .12em; text-transform: uppercase; color: var(--ov-texto-secundario)`. Não há token de 11px nem de espaçamento de letra: o 11/16 e o `.12em` vão escritos. Ver "Janelas".
- **Contraste** (WCAG, `--ov-texto-secundario` sobre o fundo da Gaveta e da Folha, `--ov-superficie-elevada`): 6,58:1 no escuro, 7,28:1 no claro (mínimo 4,5:1).
- **Alteradas pelo nome:** nenhuma regra muda de valor nem de seletor; nenhum token muda.
- **Por que a v3.30.0 é minor:** classe nova; nenhum valor de antes muda, nenhum JS nem `exports` muda.
- **O que muda na tela dos apps ao adotar:** nada, até o app pôr a classe. Quem a usar escreve o título em caixa normal no HTML.
- **Adoção:** o **Materiais** adota na 5.2.1 (item da requisição). **Bordo** e **Paradas** adotam quando passarem pelas Gavetas e Folhas deles (fila de adoção).

### Interruptor revisto (v3.29.0)

O interruptor revisto pelo T3, o T7 e o T8 de 26/11 (`implementacao.md`, "[Materiais F4] F4-5: T7–T10 decididos…"; a regra de uso em `componentes.md`, Interruptor). Só o `controles.css`; botões e Diálogo ficam como estão.

- **Palavra antes do trilho** (T8): a ordem vem do HTML (`.ov-interruptor-palavra` primeiro), não de `order` no CSS: a ordem de leitura e a de foco ficam iguais à da tela. A palavra alinha à direita dentro da reserva de "Inativo". A folga do botão do lado do trilho (4px) volta numa margem negativa igual, e o trilho termina na borda direita do conteúdo (medido: 0px a 1280 e a 375, ligado e desligado, na dd e na td).
- **Apagado por `aria-disabled="true"`** (T3 revisto, só para o interruptor): trilho e palavra a .6, `cursor: not-allowed`, sem hover. O .6 vai nos filhos, não no botão, para o anel do foco não esmaecer (o botão agora recebe foco). O `:disabled` continua com a regra de antes.
- **Motivo sob comando do app**: `.ov-interruptor + .ov-motivo[data-visivel="true"]` aparece em qualquer ponteiro; no toque, o `.ov-motivo` continua sempre visível. Mostrado, fica até a regra deixar de valer (a tela recarrega) ou a pessoa sair da tela; o pacote não esconde.
- **Motivo sob o controle**: `.ov-interruptor + .ov-motivo` alinhado à direita, com `white-space: normal` (a td da `.ov-tabela` é `nowrap`).
- **Alteradas pelo nome:** `.ov-interruptor` (`margin: 0` → `margin: 0 -4px 0 0`; `padding: 0 6px 0 4px` → `padding: 0 4px 0 6px`); o hover, `.ov-interruptor:hover:not(:disabled):not([aria-busy="true"])` → `…:not([aria-disabled="true"])` (mesma declaração); `.ov-interruptor-palavra` (ganha `text-align: end`). Nascem `.ov-interruptor[aria-disabled="true"]`, `.ov-interruptor[aria-disabled="true"] > *`, `.ov-interruptor + .ov-motivo` e `.ov-interruptor + .ov-motivo[data-visivel="true"]`.
- **Por que a v3.29.0 é minor:** regras novas (as quatro acima); as que mudam de valor ou de seletor estão na lista; nenhum JS nem `exports` muda.
- **O que muda na tela dos apps ao adotar:** nada em quem não usa o interruptor (nenhum app usa ainda). Quem adotar escreve a palavra antes do trilho, o contêiner alinhado à direita, o `aria-disabled` no apagado e o `data-visivel` no motivo ao clicar.
- **Adoção:** o **Materiais** estreia na F4-5 (endereço e setores). Bordo, Paradas e plataforma, um caso por vez, depois.

### Interruptor, o pé do Diálogo que quebra e "Tentar novamente" (v3.28.0)

O interruptor (MJ18) e a quebra do pé do Diálogo (MJ22), decididos em 26/11 (`implementacao.md`, "[Suíte] Interruptor do pacote (MJ18): levantamento e decisões T1–T6"; a regra de uso em `componentes.md`, Interruptor e Diálogo), e o "Tentar novamente" de 25/11 (`janelas-e-avisos.md`).

- **Interruptor** (`controles.css`): `.ov-interruptor`, o hover, o `:focus-visible`, o `[aria-checked="true"]`, o `[aria-busy="true"]` e o `:disabled`; `.ov-interruptor-trilho` e o `::before` (a bolinha); `.ov-interruptor-palavra` e o `::after` (a largura de "Inativo"); o bloco do toque e a bolinha no movimento reduzido. Ver "Controles".
- **Pé do Diálogo** (`janelas.css`): `.ov-dialogo:not([data-tamanho="formulario"]) .ov-dialogo-acoes` e os filhos dele. Ver "Janelas".
- **"Tentar novamente"** no lugar de "Tentar de novo" neste README e no `exemplo/index.html` (e "Tente novamente." no aviso em bloco do exemplo).
- **Alteradas pelo nome:** nenhuma regra muda de valor nem de seletor.
- **Por que a v3.28.0 é minor:** classes e regras novas; nenhum valor de antes muda, nenhum JS nem `exports` muda.
- **O que muda na tela dos apps ao adotar:** o interruptor só aparece onde o app o puser. O pé de todo Diálogo de confirmação cujos dois botões não cabem lado a lado deixa de vazar ou de espremer: a ação vai para cima e o Cancelar embaixo, os dois com a largura toda. Com os rótulos de hoje, a 320px de tela quebram o "Tentar novamente" do Materiais (que já reserva essa largura no botão da ação), o "Continuar editando" + "Descartar" (Bordo, Paradas, plataforma) e o "Gerar nova credencial" da plataforma; a 360 e a 375, só o "Voltar para Aguardando PTW" do Paradas. Onde cabem, o pé fica como era.
- **Adoção:** o **Materiais** já usa "Tentar novamente" desde a F4-3 (o #34 dele) e estreia o interruptor na F4-5 (endereço e setores). **Bordo**, **Paradas** e **plataforma** trocam "Tentar de novo" por "Tentar novamente" no PR de adoção da v3.28.0 (decisão de 25/11, 18h20); o interruptor entra nelas um caso por vez, depois.

### Relatório (papel e impressão)

Desde a v3.10.0 (D1 da F7). As `.rel-*` que moravam no `onevessel.css` estão no `relatorio.css`, com os mesmos valores, fora três regras: a `.rel-pagina` ganhou `page: relatorio`, o `.rel-tabela th` subiu de 11px para 8,5pt e a `.rel-barra` virou interface (fonte do sistema, `--ov-*`, sem o `max-width: 210mm`). O `impressao.css` foi reescrito sem seletor global. As regras do documento (Timbre, resumo, estados, nome do arquivo) estão em `relatorios-e-logos.md`, no `onevessel-docs`.

**Onde importar.** O app importa o `relatorio.css` e o `impressao.css` **só nas rotas dos relatórios internos**, nunca no CSS global. Nenhum dos dois chega a um formulário oficial (NORMAM, ANVISA): nem o CSS, nem uma classe `.rel-*`, nem o logo. No Materiais o `relatorio.css` vem pelo `onevessel.css` global, sem dano (só classes `.rel-*`); o `impressao.css`, que tem o `@page`, entra só nas rotas de relatório em todo app.

```js
// Rota de relatório interno (Bordo, Paradas): o layout dela, não o globals.css
import 'onevessel-ui/css/fontes.css'
import 'onevessel-ui/css/relatorio.css'   // já traz o previa.css
import 'onevessel-ui/css/impressao.css'
```

```js
// Prévia de um formulário oficial: só a barra e a área, nada da folha nem @page
import 'onevessel-ui/css/previa.css'
```

```html
<html style='--rel-rodape: "OneVessel · Bordo · Ocupação do convés"'>
…
<div class="rel-area">
  <div class="rel-barra">
    <button>Voltar</button>                    <!-- os botões são do app -->
    <h1 class="rel-barra-titulo">Ocupação do convés A</h1>
    <button>Imprimir ou salvar PDF</button>
  </div>
  <article class="rel-pagina">                <!-- data-orientacao="paisagem" para A4 deitado -->
    <header class="rel-timbre">
      <img src="/marca/bram-offshore-horizontal.png" alt="BRAM Offshore">
      <div><h2 class="rel-titulo">Ocupação do convés</h2><div class="rel-sub">&lt;navio&gt; · Convés A</div></div>
      <div class="rel-meta">20/10/2026<br>Emitido por &lt;pessoa&gt;</div>
    </header>
    <div class="rel-resumo"><div><b>22 / 49</b><span>leitos ocupados</span></div>…</div>
    <h3 class="rel-secao">Camarotes</h3>
    <table class="rel-tabela">
      <thead><tr><th>Camarote</th><th>Estado</th><th class="rel-num">Leitos</th></tr></thead>
      <tbody><tr>
        <td>A-101</td>
        <td><span class="rel-estado"><span aria-hidden="true">●</span> Concluído</span></td>
        <td class="rel-num">4</td>
      </tr></tbody>
    </table>
    <footer class="rel-rodape">…</footer>     <!-- só na tela; no papel, as caixas de margem -->
  </article>
</div>
```

- **Páginas com nome.** A `.rel-pagina` pede `page: relatorio` (`@page relatorio`: A4 em pé, margem de 16mm); com `data-orientacao="paisagem"`, `page: relatorio-paisagem` (A4 deitado, 16mm), e na tela a folha tem 297mm e a proporção do A4 deitado (`aspect-ratio: 297 / 210`). Não há `@page` sem nome: o do formulário oficial fica intacto. Duas consequências:
  - `page: relatorio` sem o `impressao.css` (o Materiais, que recebe a `.rel-pagina` pelo `onevessel.css`) não muda tamanho nem margem, mas força uma quebra de página antes e depois da folha, como toda troca de página com nome.
  - **Na rota do relatório, nenhum `@page` sem nome pode vir depois do `impressao.css`.** No Chromium 156 (medido em 20/10, no PDF), um `@page { size; margin }` sem nome que venha depois ganha do `@page relatorio` no tamanho e na margem: o Chromium decide pela ordem, não pelo nome. Antes dele, não atrapalha.
- **Rodapé.** Sai inteiro pelas caixas de margem das duas páginas, em IBM Plex Sans 8pt, `rel-mudo`: à esquerda (`@bottom-left`) o texto de `--rel-rodape`; à direita (`@bottom-right`) "pág. n/N", dos contadores `page` e `pages`. **O app escreve `--rel-rodape` no `<html>` (`:root`) da prévia, com o texto entre aspas** (`--rel-rodape: "OneVessel · Bordo · Ocupação do convés"`, pelo atributo `style` do `<html>` ou por um `:root { }` da rota). Definida no `body` ou na `.rel-pagina`, a caixa sai vazia (medido no Chromium 156: a caixa de margem herda da raiz, não da folha); sem a variável, a esquerda sai vazia e a numeração continua. Só o Chrome e o Edge 131+ desenham caixas de margem: fora deles, o documento sai sem rodapé. A `.rel-rodape` da folha some no papel, para o texto não sair duas vezes; na tela ela continua. No diálogo do Chrome, desmarcar "Cabeçalhos e rodapés", senão o navegador soma os dele.
- **Papel colorido como a tela** (v3.25.0, decidido pelo Salim em 08/11; até a v3.24.3 o `@media print` convertia para preto e branco): a `.rel-pagina` leva `print-color-adjust: exact` (e o `-webkit-`), que herda para tudo o que está nela — logo, títulos, filete laranja, faixa de resumo e fundos saem como na tela, também em quem imprime sem o `impressao.css`. Quem quiser preto e branco escolhe escala de cinza na impressora. O `@media print` fica só com a paginação: a folha sem largura, margem nem recuo (o `@page` dá a margem), o logo com 10mm de altura (40px na tela), a `.rel-rodape` some; a `.rel-barra` some e a `.rel-area`, que é interface, perde o fundo (pelo `previa.css`). Linha de tabela não quebra entre páginas (`.rel-tabela tr`), e o cabeçalho (`.rel-tabela thead`) se repete em cada página.
- **Tamanhos**: todo texto da folha com 8,5pt ou mais (o `th` subiu para 8,5pt); o rodapé, 8pt.
- **Coluna numérica**: `.rel-num` no `th` e no `td` da coluna: à direita, `tabular-nums`.
- **Estado e prioridade**: `.rel-estado` é símbolo e palavra, sem fundo e sem cor de estado (herda a cor do texto). O app escreve o símbolo num `span` com `aria-hidden` (● ○ ▲ × △, a tabela está em `relatorios-e-logos.md`); a Plex não tem esses glifos, e eles caem na fonte do sistema.
- **Barra** (`.rel-barra`): interface, não papel — fonte do sistema e `--ov-*`. Voltar à esquerda, o título (`.rel-barra-titulo`, `titulo-3`: 16px, 600, com elipse) ocupa o resto, e a ação fica à direita. Ocupa a largura da `.rel-area`, para alinhar com a folha em pé e deitada. Os botões são do app. Desde a v3.11.0 (BV-8) a barra e a área moram no `previa.css`, com os mesmos valores: o `relatorio.css` o importa, e a prévia de um formulário oficial importa só ele.
- **Fora daqui**: o JSX da barra e do Timbre, o conteúdo de cada relatório, o `<title>` e o nome do arquivo são do app; o PDF por código do Paradas (pdfmake) segue as mesmas medidas, com o tema próprio conferido contra os tokens.

### App com CSS próprio (Materiais)

```js
// main.jsx, antes do CSS do app
import 'onevessel-ui/css/fontes.css'
import 'onevessel-ui/css/tokens.css'
import 'onevessel-ui/css/onevessel.css'
import './estilos-do-app.css'
```

Na fase F1, aponte as variáveis antigas para as novas em vez de trocar tudo de uma vez:

```css
:root {
  --bp-fundo: var(--ov-fundo);
  --bp-texto: var(--ov-texto);
  --bp-acento: var(--ov-acao);
}
```

Assim a tela inteira muda de aparência sem tocar em componente nenhum, e as variáveis antigas vão sendo apagadas aos poucos.

### App com Tailwind 3 (Paradas)

```js
// tailwind.config.js
module.exports = {
  presets: [require('onevessel-ui/tailwind/preset.js')],
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
}
```

```js
// main.jsx
import 'onevessel-ui/css/fontes.css'
import 'onevessel-ui/css/tokens.css'
import 'onevessel-ui/css/casca.css'
import 'onevessel-ui/css/janelas.css'
import 'onevessel-ui/css/telas.css'
import 'onevessel-ui/css/controles.css'
import './index.css' // onde ficam as diretivas do Tailwind
```

Depois disso, `bg-fundo`, `text-texto`, `bg-acao`, `rounded-lg`, `shadow-1`, `h-campo` e `text-titulo-1` já saem com os valores da OneVessel.

**O preset não declara `spacing` nem `darkMode`** (decidido em 12/10, v3.3.0):

- `spacing`: a escala padrão do Tailwind (`p-4` = `1rem`) já coincide com `--ov-esp-*` com raiz de 16px, e em `rem` ela cresce quando a pessoa aumenta a fonte do navegador. Use `p-4`, `gap-2` etc. normalmente; `--ov-esp-*` continua valendo no CSS escrito à mão.
- `darkMode`: os tokens trocam de tema sozinhos, por variável, com `data-theme` no `<html>`; `bg-fundo` já está certo nos dois temas. Se o app ainda usa `dark:`, ele declara o próprio `darkMode` no `tailwind.config.js` e mantém a classe em sincronia com `data-theme`.

### App com Tailwind 4 (Bordo)

O Tailwind 4 não usa preset. Importe os tokens e repasse as variáveis no `@theme`:

```css
@import 'tailwindcss';
@import 'onevessel-ui/css/fontes.css';
@import 'onevessel-ui/css/tokens.css';
@import 'onevessel-ui/css/casca.css';
@import 'onevessel-ui/css/janelas.css';
@import 'onevessel-ui/css/telas.css';
@import 'onevessel-ui/css/controles.css';

@theme {
  --color-fundo: var(--ov-fundo);
  --color-superficie: var(--ov-superficie);
  --color-borda: var(--ov-borda);
  --color-texto: var(--ov-texto);
  --color-texto-secundario: var(--ov-texto-secundario);
  --color-acao: var(--ov-acao);
  --color-sucesso: var(--ov-sucesso);
  --color-atencao: var(--ov-atencao);
  --color-erro: var(--ov-erro);
  --radius-md: var(--ov-raio-md);
  --radius-lg: var(--ov-raio-lg);
  --color-foco: var(--ov-foco);
  /* sem var(--font-sans) aqui: o nome seria igual ao da variável e viraria um laço */
  --font-sans: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
}
```

Os utilitários próprios do app (`bg-painel`, `text-texto`) continuam funcionando enquanto você troca um por um.

## js/

Comportamento sem framework que a Bordo e o Paradas tinham igual, linha a linha (D1; desde a v3.4.0). ESM puro, sem DOM (fora o `toast-acao.js`, desde a v3.31.0, que mede o Toast na tela, e o `levarAoTopoDaLista` do `paginacao-nucleo.js`, desde a v3.35.0, que recebe a lista) e sem importar pacote nenhum; os tipos vêm junto, para TypeScript strict.

| Arquivo | O que é |
| --- | --- |
| `js/paleta-nucleo.js` | O núcleo da paleta de comandos: filtro (sem acento e sem caixa), ordem dos grupos, seleção, teclado (↑↓, Enter, Esc), atalho Ctrl K / ⌘K, atributos ARIA e o anúncio do `aria-live`. Reexporta `focoQueGira` |
| `js/foco-preso.js` | `focoQueGira` e `FOCAVEIS`: o foco preso da folha do "Mais" e da paleta |
| `js/toast-nucleo.js` | O núcleo do Toast (v3.6.0): fila de 3, prazo de 8s com pausa por ponteiro e foco, erro sem prazo, filtro do Ctrl Z |
| `js/teclas-do-painel.js` | O teclado do Painel lateral (v3.6.0): ↑↓ trocam de registro, Esc fecha, e onde está o foco |
| `js/camada.js` | A pilha de camadas modais (v3.6.0): quem está no topo e a trava de rolagem do `<html>` |
| `js/alteracoes-nucleo.js` | "Há alterações nesta tela" (v3.6.0): o registro em árvore e o texto único do "Descartar alterações?" |
| `js/teclas-da-tabela.js` | O teclado da linha da `.ov-tabela` (v3.8.0): ↑↓ só movem o foco entre linhas, Enter abre, X marca onde há seleção; o destino sem dar a volta e a linha que recebe o Tab |
| `js/lateral-nucleo.js` | A lateral recolhida por escolha (v3.15.0): `CHAVE_LATERAL` (`ov-lateral`), `lerLateral`, `gravarLateral`, `alternarLateral`, `aplicarLateral` (o `data-lateral` da casca), `botaoDaLateral` (ícone, texto, rótulo e `aria-expanded`) e `ouvirLateral` (o evento `storage` de outra aba); armazenamento bloqueado não derruba nada (ver Casca); `lateralNoFoco` desde a v3.23.0 (a lateral com o painel aberto no modo foco) |
| `js/texto.js` | Plural (v3.20.0, C8): `plural(n, um, varios)` ("3 pessoas", "1.234 pessoas") e `palavra(n, um, varios)` (só a palavra); nunca "(s)" |
| `js/datas.js` | Data e hora no fuso de Brasília (v3.20.0, C18): `data`, `dataHora`, `dataHoraCurta`, `decorrido`, `diaRelativo`, `title` e `FUSO_DE_BRASILIA`; `duracao` desde a v3.21.0 |
| `js/teclas-das-abas.js` | O teclado das visões e das abas internas (v3.20.0, C19): `abaDeDestino` (←→ com volta, Home, End) |
| `js/teclas-da-lista.js` | O teclado da Lista de cards (v3.20.0, C10): `acaoDaTeclaNaLista` (↑↓ sem volta, Home, End, Enter, Esc de dentro do card) e `cardDoTab` |
| `js/menu-nucleo.js` | O teclado do Menu (v3.20.0, bloco D): `acaoDaTeclaNoMenu` (↑↓ com volta, Home, End, Esc devolve ao gatilho, Tab fecha sem prender) |
| `js/filtro-nucleo.js` | O "+ Filtro" (v3.20.0, bloco D): `menuDoFiltro` (os campos a oferecer, ou o aviso), `TODOS_EM_USO` e `NADA_PARA_FILTRAR` |
| `js/tema-nucleo.js` | O tema da suíte (v3.26.0, MC17): `CHAVE_TEMA` (`ov-tema`), `lerPreferenciaTema`, `gravarPreferenciaTema` (devolve se gravou, desde a v3.32.0), `temaEfetivo`, `ehTema` e `migrarTemaAntigo` (a chave antiga, o mapa e quais valores migram, do app); desde a v3.32.0, `temaDoSistema` (`"claro"`, `"escuro"` ou `null`; sem preferência nenhuma, o tema é o escuro), `CONSULTA_ESCURO` e `CONSULTA_CLARO` |
| `js/embarcacao-nucleo.js` | O cookie do navio (v3.26.0, MC17): `lerIdDeEmbarcacao`, `embarcacaoDoCookie` (o id num texto de cookies), `cookieDeEmbarcacao` (o texto do `document.cookie`), `OPCOES_DO_COOKIE_EMBARCACAO` (as do `cookies().set` do Next), `idsNoEscopo` e `idNoEscopo`. A regra D4 (qual navio abrir) fica no app |
| `js/barra-nucleo.js` | A barra inferior do celular (v3.26.0, MC17): `destinosDaBarra(secoes, { foraDoTurno, naBarra })`, `DESTINOS_NA_BARRA` (4) e `SECOES_NA_BARRA` (3) |
| `js/toast-acao.js` | Onde fica a ação do Toast (v3.31.0): `medirAcaoDoToast(linha)` põe ou tira `data-acao="embaixo"` na `.ov-toast-linha` e devolve a limpeza; `passaDeDuasLinhas`, `MARCA` e `EMBAIXO`. Com DOM (recebe o elemento); ver "Toast com a ação embaixo (v3.31.0)" |
| `js/paginacao-nucleo.js` | A paginação da suíte (v3.35.0): `paginacao({ total, pagina, porPagina, nome })` devolve a página dentro do intervalo, a faixa ("1–25 de 2.847 itens" e a curta, sem o nome), o "Página N de M" e o "N de M", o destino de cada botão (`null` desativa) e se aparece; `POR_PAGINA` (25); `levarAoTopoDaLista(lista)`, o foco na lista e a janela no topo dela. Ver "Paginação (v3.35.0)" |
| `js/larguras-nucleo.js` | As larguras móveis das colunas (v3.43.0), sem DOM: `modeloDasLarguras`, `encaixar` (a soma nunca passa a tabela; janela estreita encolhe sem gravar), `limitesDaColuna`, `maximaAbsoluta`, `redimensionar` (a regra da elástica), `largurasDoGesto`, `voltarAPadrao`, `largurasMudaram`, `retratoDasLarguras`, `temDivisa`, `acaoDaTecla` e a memória (`chaveDasLarguras`, `filtrarLarguras`, `lerLarguras`, `gravarLarguras`, `ouvirLarguras`). Ver "Larguras móveis das colunas (v3.43.0)" |
| `js/larguras-divisa.js` | O ligador da divisa (v3.43.0): `ligarDivisa(elemento, opções)` trata o ponteiro (captura, grava ao soltar), o duplo clique ou duplo toque, o teclado e o ARIA, e chama o app de volta com as larguras. Com DOM (recebe o elemento) |
| `js/painel-filtros-nucleo.js` | O Painel de filtros (v3.39.0): `camposDoPainel(campos, linhas, filtros)` conta as opções sobre as linhas da visão (a vazia some, a ligada fica com 0) e desabilita o campo com uma opção só ou nenhuma, salvo com filtro ligado; `textoDaOpcao`, `etiquetasDosFiltros`, `resumoDoPainel` (as etiquetas, o N do "Filtros" e o `podeLimpar`), `semOFiltro` e `criarMarcaDaFolha` (fechar a Folha depois de mudar algo pede regravar a URL). Não toca o DOM nem a URL |

```js
import { abrir, digitar, teclar, anuncio } from 'onevessel-ui/js/paleta-nucleo.js'
import { FOCAVEIS, focoQueGira } from 'onevessel-ui/js/foco-preso.js'
import { filaVazia, acrescentar, pausar, retomar, vencer, toastDoCtrlZ } from 'onevessel-ui/js/toast-nucleo.js'
import { acaoDaTecla, ondeEstaOFoco, vizinho } from 'onevessel-ui/js/teclas-do-painel.js'
import { abrirCamada, camadasAbertas } from 'onevessel-ui/js/camada.js'
import { criarRegistroDeAlteracoes, DESCARTAR } from 'onevessel-ui/js/alteracoes-nucleo.js'
import { acaoDaTeclaNaLinha, linhaDeDestino, linhaDoTab } from 'onevessel-ui/js/teclas-da-tabela.js'
import { lerLateral, alternarLateral, aplicarLateral, botaoDaLateral, ouvirLateral, lateralNoFoco } from 'onevessel-ui/js/lateral-nucleo.js'
import { plural, palavra } from 'onevessel-ui/js/texto.js'
import { data, dataHora, dataHoraCurta, decorrido, diaRelativo, title } from 'onevessel-ui/js/datas.js'
import { abaDeDestino } from 'onevessel-ui/js/teclas-das-abas.js'
import { acaoDaTeclaNaLista, cardDoTab } from 'onevessel-ui/js/teclas-da-lista.js'
import { acaoDaTeclaNoMenu } from 'onevessel-ui/js/menu-nucleo.js'
import { menuDoFiltro, TODOS_EM_USO, NADA_PARA_FILTRAR } from 'onevessel-ui/js/filtro-nucleo.js'
import { lerPreferenciaTema, gravarPreferenciaTema, temaEfetivo, temaDoSistema } from 'onevessel-ui/js/tema-nucleo.js'
import { embarcacaoDoCookie, cookieDeEmbarcacao, idNoEscopo } from 'onevessel-ui/js/embarcacao-nucleo.js'
import { destinosDaBarra } from 'onevessel-ui/js/barra-nucleo.js'
import { medirAcaoDoToast } from 'onevessel-ui/js/toast-acao.js'
import { paginacao, levarAoTopoDaLista } from 'onevessel-ui/js/paginacao-nucleo.js'
```

Desde a v3.20.0, os seis da rodada de UX (plural, datas e os quatro de teclado); o contrato e um exemplo de cada estão em **Texto, datas e teclado (v3.20.0)**.

`js/package.json` só tem `{"type": "module"}`: o pacote é CommonJS (o preset do Tailwind usa `module.exports`), e assim o Node carrega `js/` como ESM sem aviso.

O app fornece as fontes (os grupos, já montados por função) e desenha o componente; o núcleo só filtra, ordena e anda pela seleção. Os tipos (`GrupoDaPaleta`, `ItemDaPaleta`, `EstadoDaPaleta`…) saem do mesmo caminho.

Os quatro da v3.6.0 importam a Bordo e o Paradas (a adoção sai num PR por app). O que é de cada um fica no app:

- **`toast-nucleo.js`**: funções puras sobre a fila e um relógio que o app passa (`agora`, em ms). O app desenha a `.ov-toasts`, liga `mouseenter`/`mouseleave` e `focusin`/`focusout` a `pausar`/`retomar`, agenda o próximo `vencer` com `proximoVencimento` e chama `toastDoCtrlZ` no `keydown`, passando `camadasAbertas() > 0`.
- **`teclas-do-painel.js`**: o componente descreve a tecla e a situação (`ondeEstaOFoco` com o `document.activeElement` e o `body`), e `acaoDaTecla` diz `"anterior"`, `"proximo"`, `"fechar"` ou `null`. A troca de registro (`vizinho` na lista do app) e a pergunta antes de fechar com dado digitado são do componente.
- **`camada.js`**: `abrirCamada()` devolve quem fecha (a própria função, ou `fechar()`) e `estaNoTopo()`; a primeira camada trava a rolagem do `<html>` e a última devolve, e sem `document` (servidor, teste) só conta. **O gancho do React fica no app** (`useCamadaModal` na Bordo, `useCamada` no Paradas), como invólucro fino: abre no `useEffect` e fecha na limpeza.
- **`alteracoes-nucleo.js`**: `criarRegistroDeAlteracoes(pai?)` com `marcar(chave, sujo)`, `remover(chave)`, `ha()` e `filho()`; o filho conta no pai como uma chave só. `DESCARTAR` (congelado) tem `titulo`, `frase`, `continuar` e `descartar` do Diálogo. **Quem diz se houve digitação fica no app**: `retratoDosCampos` na Bordo (entradas de `FormData`), `retrato`, `mudou` e `reportSujo` no Paradas (estado do React).

Desde a v3.8.0, o `teclas-da-tabela.js` (V10 da v3.8.0; era `src/lib/teclas-da-tabela.ts` na Bordo e `src/lib/teclas-da-tabela.js` no Paradas, iguais linha a linha). A adoção sai no PR de cada app, com o resto da v3.8.0:

- **`teclas-da-tabela.js`**: a tabela descreve a tecla e onde está o foco dentro da linha (`'campo'`, `'linha'` ou `'outro-controle'`), e `acaoDaTeclaNaLinha` diz `"anterior"`, `"proximo"`, `"abrir"`, `"marcar"` (só com `comSelecao`) ou `null`; `linhaDeDestino` e `linhaDoTab` andam numa lista de ids que o app passa. **Quem classifica o foco (`alvoNaLinha`) fica no app**, porque muda de tabela para tabela (o checkbox do Embarcar da Bordo é "outro-controle"); os quatro de hoje usam o `ehCampo` do `teclas-do-painel.js`.

## Temas

O tema escuro é o padrão e vale sem nenhum atributo. Para o claro, ponha `data-theme="claro"` no `<html>`:

```js
document.documentElement.dataset.theme = 'claro'
```

Guarde a escolha da pessoa e aplique antes da primeira pintura, para a tela não piscar. Sem escolha, siga o sistema; **sem preferência do sistema, o escuro** (`temaDoSistema` e `temaEfetivo` do `js/tema-nucleo.js`, desde a v3.32.0; no script do `<head>`, pergunte pelo claro).

O `tokens.css` declara o `color-scheme` junto do tema (v3.10.1): `dark` na raiz e no `[data-theme="escuro"]`, `light` no `[data-theme="claro"]`. É o que faz o navegador pintar os controles nativos (o ícone do calendário e do relógio dos campos de data e hora, a barra de rolagem) para o tema certo. Os apps não repetem isso no CSS deles.

## Ícones de PWA

Um PWA só, o da OneVessel; módulos não instaláveis (v3.14.0). A plataforma é o único instalável e copia o manifesto e os ícones dela:

```
public/icones/              ← icons/plataforma/*
public/manifest.webmanifest ← manifestos/plataforma.webmanifest
```

Os módulos (Bordo, Paradas, Materiais, Estoque) não têm manifesto nem PNG: copiam só o `icons/<app>/icone.svg`, como favicon, e apontam para o manifesto da OneVessel. A plataforma também copia o `icone.svg` de cada módulo para a escolha do módulo. Toda cópia tem teste de sha256 contra o pacote, como o logo dos relatórios.

Os ícones de app, todos gerados pelo `scripts/gerar-icones.mjs` (quadrado `ov-marca-azul`, glifo branco, faixa `ov-marca-laranja`):

| Pasta | App | Glifo |
| --- | --- | --- |
| `plataforma/` | OneVessel | âncora |
| `materiais/` | Materiais | caixa (`box`) |
| `paradas/` | Paradas | semáforo próprio |
| `bordo/` | Bordo | navio (`ship`) |
| `estoque/` | Estoque — Recebimento e estoque de materiais | estante (`shelving-unit`), desde a v3.41.0 |

**Por que a v3.14.0 é minor:** saíram os manifestos dos três módulos e os PNGs deles (192, 512, maskable, apple-touch-icon), que nenhum app usa desde que os módulos deixaram de ser instaláveis. Os 9 arquivos que ficam têm os mesmos bytes da v3.13.0, e nenhum CSS mudou: nenhum app perde arquivo que usa.

## Logo dos relatórios

`marca/bram-offshore-horizontal.png` (v3.10.0): o logo horizontal da BRAM Offshore, 2425×1073, fundo transparente, 33.494 bytes, sha256 `86070cbcbbc1bb3d70c699b1eb049dc62d5ac295f421f35aecee3457811e7a95`. Vai no `.rel-timbre` de todo relatório interno, com 10mm de altura no papel e 40px na tela, sempre sobre branco; nunca num formulário oficial.

**O app copia o arquivo, com teste de bytes**, como os ícones: copia para dentro de si (por exemplo, `public/marca/`) e tem um teste que compara o sha256 da cópia com o do pacote (`onevessel-ui/marca/bram-offshore-horizontal.png`, em `exports` como `./marca/*`). Ao subir de versão, o teste acusa se o logo mudou.

```
public/marca/bram-offshore-horizontal.png ← marca/bram-offshore-horizontal.png
```

## Mudar a design system

1. Altere `tokens/tokens.json`, `css/casca.css`, `css/janelas.css`, `css/telas.css`, `css/controles.css`, `css/relatorio.css`, `css/previa.css`, `css/onevessel.css` ou `css/impressao.css`. Classe de estrutura vai na casca, camada sobre a tela (Diálogo, Toast, Painel, folha) vai nas janelas, o que vai dentro da tela (tabela, indicadores, pendências, visões) vai nas telas, botões e campo vão nos controles; nenhum seletor fica em dois arquivos.
2. `npm run build` (regenera `css/tokens.css`).
3. `npm run conferir` e `npm run testar`.
4. Abra `exemplo/index.html` e confira nos dois temas, com a janela larga, entre 768 e 1023px e abaixo de 768px.
5. `npm run icones` só quando mudar cor da marca ou glifo (precisa do Playwright). `npm run icones -- paradas bordo` gera só essas pastas. Gera os PNGs só para a plataforma, o único instalável; os módulos ficam só com o `icone.svg` (v3.14.0).
6. Suba uma tag nova (`v3.12.1`) e avise os apps.

Decisão de design não nasce aqui: ela vem da conversa da design system, e este repositório só a publica.

## Regras que não mudam

- Nada de valor solto no código do app: cor, espaçamento e raio saem sempre de uma variável.
- Nada de `confirm()` nem `alert()`: use as classes `ov-dialogo` e `ov-toast` (em `janelas.css`).
- Este repositório é público e guarda só estilo. As diretrizes de uso, de permissão e de documento ficam no repositório privado `onevessel-docs`.
