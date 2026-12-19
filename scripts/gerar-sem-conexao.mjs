#!/usr/bin/env node
// Gera a página "Sem conexão" de cada módulo (v3.42.0; plataforma-e-pwa.md,
// "Conexão ruim a bordo"; implementacao.md, "[Suíte] A 'Sem conexão' como
// peça do pacote", SC1 a SC11). Sem dependências; roda no npm run build,
// depois do gerar-tokens:
//
//   node scripts/gerar-sem-conexao.mjs
//
// Saída: paginas/sem-conexao/<app>.html, uma por linha de APPS. É a página
// que o service worker do app responde quando uma navegação não chega à
// rede, servida do cache: por isso é autossuficiente. CSS, script e o ícone
// do app (o icons/<app>/icone.svg, embutido) vão dentro do HTML; nada de
// src=, url( nem arquivo à parte. O único href é o "/" do "Abrir OneVessel".
//
// Cada app copia a sua para public/ e testa os bytes contra o pacote, como o
// favicon. A plataforma não adota (SC1): a dela lista os módulos que abrem
// sem internet. Paradas e Certificados não têm página (SC8; C17).
//
// As cores saem do tokens/tokens.json nos dois temas (nunca copiadas à mão);
// a fonte, o raio, a altura e o texto dos botões, também. O visual dos
// botões é o do .ov-btn do controles.css (peso 500, borda de 1px, primário
// em ov-acao, secundário em ov-superficie-elevada, hover ov-linha-hover,
// foco de 2px), com 48 px sempre (SC6).
//
// O tema (SC5, o molde da Bordo): sem script, o CSS segue o sistema; o
// script só aplica a escolha ov-tema (sem a chave antiga bp-tema) e acerta o
// theme-color pelo tema que vale, com a regra do js/tema-nucleo.js: a
// escolha; senão o sistema; sem preferência nenhuma, o escuro.
//
// Importado (o teste), não grava nada: exporta APPS e pagina().
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..')

// A tabela dos módulos com página: a pasta do ícone e do arquivo de saída,
// o artigo e o nome. Ordem fixa: a da saída.
export const APPS = Object.freeze([
  Object.freeze({ app: 'bordo', artigo: 'A', nome: 'Bordo' }),
  Object.freeze({ app: 'materiais', artigo: 'O', nome: 'Materiais' }),
  Object.freeze({ app: 'estoque', artigo: 'O', nome: 'Estoque' }),
])

// As variáveis de cor que a página usa, na ordem em que saem no CSS.
export const CORES = Object.freeze([
  'ov-fundo',
  'ov-superficie-elevada',
  'ov-borda-controle',
  'ov-linha-hover',
  'ov-texto',
  'ov-texto-secundario',
  'ov-acao',
  'ov-acao-hover',
  'ov-sobre-acao',
  'ov-foco',
])

/** Escape de HTML para texto e atributo. */
export function escapar(texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function token(grupo, nome) {
  const t = grupo.tokens.find((x) => x.name === nome)
  if (!t) throw new Error(`token ${nome} fora do tokens.json`)
  return t.value
}

function estilo(tokens, nome) {
  for (const g of tokens.type.groups) {
    const e = g.styles.find((s) => s.name === nome)
    if (e) return e
  }
  throw new Error(`estilo ${nome} fora do tokens.json`)
}

function variaveis(tokens, tema) {
  return CORES.map((nome) => {
    const v = token(tokens.color, nome)
    const valor = typeof v === 'string' ? v : v[tema]
    if (!valor || valor.includes('{')) throw new Error(`${nome} sem valor literal no tema ${tema}`)
    return `--${nome}:${valor}`
  }).join(';')
}

/** O ícone do app, embutido: o icone.svg do pacote com aria-hidden. */
export function iconeEmbutido(svg) {
  const limpo = svg.trim()
  if (!limpo.startsWith('<svg ')) throw new Error('icone.svg não começa por <svg')
  return `<svg class="icone" aria-hidden="true" focusable="false" ${limpo.slice('<svg '.length)}`
}

/**
 * O HTML da página de um app. `tokens` é o tokens.json lido; `svg`, o texto
 * do icons/<app>/icone.svg. Mesma entrada, mesmos bytes.
 */
export function pagina({ artigo, nome }, tokens, svg) {
  const sans = tokens.type.families.sans
  const fundo = token(tokens.color, 'ov-fundo')
  const titulo = estilo(tokens, 'titulo-2')
  const corpo = estilo(tokens, 'corpo')
  const botao = estilo(tokens, 'corpo-forte')
  const raio = token(tokens.radius, 'ov-raio-md')
  const altura = token(tokens.tamanho, 'ov-altura-toque')
  const escuro = variaveis(tokens, 'escuro')
  const claro = variaveis(tokens, 'claro')
  const n = escapar(nome)

  return `<!doctype html>
<!--
  Sem conexão · ${n}. Gerada por scripts/gerar-sem-conexao.mjs do onevessel-ui,
  a partir do tokens.json e do icons/ do pacote: não edite à mão. O service
  worker do app a responde quando uma navegação não chega à rede. Tudo o que
  ela usa está aqui dentro.
-->
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="theme-color" content="${fundo.escuro}">
<title>Sem conexão · ${n}</title>
<script>
(function () {
  var fundo = { escuro: "${fundo.escuro}", claro: "${fundo.claro}" };
  var tema = null;
  try { tema = localStorage.getItem("ov-tema"); } catch (e) {}
  if (tema === "claro" || tema === "escuro") {
    document.documentElement.setAttribute("data-theme", tema);
  } else {
    tema = "escuro";
    try {
      if (window.matchMedia && !window.matchMedia("(prefers-color-scheme: dark)").matches && window.matchMedia("(prefers-color-scheme: light)").matches) tema = "claro";
    } catch (e) {}
  }
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", fundo[tema]);
})();
</script>
<style>
:root{color-scheme:dark;${escuro}}
@media (prefers-color-scheme: light){:root:not([data-theme="escuro"]){color-scheme:light;${claro}}}
:root[data-theme="claro"]{color-scheme:light;${claro}}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;min-height:100dvh;display:grid;place-items:center;padding:calc(24px + env(safe-area-inset-top, 0px)) calc(16px + env(safe-area-inset-right, 0px)) calc(24px + env(safe-area-inset-bottom, 0px)) calc(16px + env(safe-area-inset-left, 0px));background:var(--ov-fundo);color:var(--ov-texto);font-family:${sans};-webkit-font-smoothing:antialiased}
main{width:100%;max-width:380px;text-align:center}
.icone{display:block;width:48px;height:48px;margin:0 auto 16px}
h1{margin:0 0 8px;font-size:${titulo.fontSize};line-height:${titulo.lineHeight};font-weight:${titulo.fontWeight}}
p{margin:0 0 24px;font-size:${corpo.fontSize};line-height:${corpo.lineHeight};color:var(--ov-texto-secundario)}
.botoes{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.botao{display:inline-flex;align-items:center;justify-content:center;height:${altura};padding:0 14px;border:1px solid transparent;border-radius:${raio};font-family:inherit;font-size:${botao.fontSize};line-height:${botao.lineHeight};font-weight:${botao.fontWeight};white-space:nowrap;text-decoration:none;cursor:pointer;transition:background-color .12s,color .12s,border-color .12s}
.primario{background:var(--ov-acao);color:var(--ov-sobre-acao)}
.primario:hover{background:var(--ov-acao-hover);color:var(--ov-fundo)}
.secundario{background:var(--ov-superficie-elevada);border-color:var(--ov-borda-controle);color:var(--ov-texto)}
.secundario:hover{background:var(--ov-linha-hover)}
.botao:focus-visible{outline:2px solid var(--ov-foco);outline-offset:2px}
@media (prefers-reduced-motion: reduce){.botao{transition:none}}
</style>
</head>
<body>
<main>
${iconeEmbutido(svg)}
<h1>Sem conexão</h1>
<p>${escapar(artigo)} ${n} precisa de internet para abrir e salvar.</p>
<div class="botoes">
<button type="button" class="botao primario" id="tentar" autofocus>Tentar novamente</button>
<a class="botao secundario" href="/">Abrir OneVessel</a>
</div>
</main>
<script>
// O service worker responde esta página no endereço que foi pedido:
// recarregar é tentar aquele endereço de novo.
var tentar = document.getElementById("tentar");
tentar.addEventListener("click", function () { location.reload(); });
tentar.focus();
</script>
</body>
</html>
`
}

/** Lê o tokens.json e os ícones do pacote e devolve { caminho: html }. */
export function gerar(dir = raiz) {
  const tokens = JSON.parse(readFileSync(resolve(dir, 'tokens/tokens.json'), 'utf8'))
  const saida = {}
  for (const app of APPS) {
    const svg = readFileSync(resolve(dir, `icons/${app.app}/icone.svg`), 'utf8')
    saida[`paginas/sem-conexao/${app.app}.html`] = pagina(app, tokens, svg)
  }
  return saida
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  mkdirSync(resolve(raiz, 'paginas/sem-conexao'), { recursive: true })
  for (const [caminho, html] of Object.entries(gerar())) {
    writeFileSync(resolve(raiz, caminho), html)
    console.log(`${caminho} gerado: ${Buffer.byteLength(html)} bytes`)
  }
}
