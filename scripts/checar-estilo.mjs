#!/usr/bin/env node
/*
 * sem-cara-de-ia · verificador de estilo e de bastidores (sem dependências)
 *
 * Uso:
 *   node scripts/checar-estilo.mjs <pasta> [--json] [--ignorar=pasta1,pasta2]
 *
 * Só LÊ arquivos: não escreve nada e não usa rede.
 * Bastidores: procura, só pelo texto, segredos escritos no código e alguns descuidos
 * comuns de servidor. Nunca imprime o valor de um segredo. Não é revisão de segurança.
 * Sai com código 1 se houver ERRO (serve para CI). AVISO não falha, mas pede
 * conserto ou um comentário "exceção: motivo" na mesma linha ou na linha de cima.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, extname, basename, dirname, resolve } from "node:path";

const args = process.argv.slice(2);
const json = args.includes("--json");
const pasta = args.find((a) => !a.startsWith("--")) ?? ".";
const ignorarExtra = (args.find((a) => a.startsWith("--ignorar=")) ?? "")
  .replace("--ignorar=", "")
  .split(",")
  .filter(Boolean);

const IGNORAR = new Set([
  "node_modules", ".git", "dist", "build", ".next", ".nuxt", ".svelte-kit",
  ".astro", ".vercel", ".turbo", "out", "coverage", ...ignorarExtra,
]);
const EXT = new Set([".css", ".scss", ".html", ".htm", ".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte", ".astro", ".mdx"]);
const EXT_MARCACAO = new Set([".html", ".htm", ".jsx", ".tsx", ".vue", ".svelte", ".astro", ".mdx"]);
const ARQ_TOKENS = /(tokens?|theme|variables|globals?|colors?|estilo-base|tailwind\.config)\.[a-z]+$/i;
const TAMANHO_MAX = 1_500_000;

// Bastidores: arquivos em que se procuram segredos e descuidos de servidor
const EXT_SERVIDOR = new Set([
  ".js", ".mjs", ".cjs", ".jsx", ".ts", ".tsx", ".vue", ".svelte", ".astro",
  ".py", ".php", ".rb", ".go", ".java", ".cs", ".json", ".yml", ".yaml", ".toml",
]);
const ARQ_TRAVA = /(?:^|[-.])lock\.json$|^yarn\.lock$|^pnpm-lock/i;
const ARQ_ENV = /^\.env(?:\..+)?$/i;
const ARQ_ENV_MODELO = /\.(?:example|sample|template|dist|exemplo)$/i;

// Escalas permitidas (px)
const ESPACO = new Set([0, 4, 8, 16, 24, 32, 48, 64, 96]);
const RAIO = new Set([0, 4, 8, 12, 16, 999, 9999]);
const TIPO = new Set([12, 14, 16, 20, 24, 32, 40]);
const Z_MAX = 200;

const achados = [];
const flags = { animacao: false, reduzida: false };

// só vale "exceção: motivo"; a palavra solta num comentário qualquer não silencia nada
function ignorada(linhas, linha) {
  const re = /exce[cç][aã]o\s*:\s*[^\s*\/}-]/i;
  return re.test(linhas[linha - 1] ?? "") || re.test(linhas[linha - 2] ?? "");
}

function add(nivel, regra, arquivo, linha, msg, dica, linhas) {
  if (linhas && ignorada(linhas, linha)) return;
  achados.push({ nivel, regra, arquivo, linha, msg, dica: dica ?? "" });
}

function indiceDeLinhas(texto) {
  const inicios = [0];
  for (let i = 0; i < texto.length; i++) if (texto[i] === "\n") inicios.push(i + 1);
  return inicios;
}

function linhaDe(inicios, pos) {
  let lo = 0;
  let hi = inicios.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (inicios[mid] <= pos) lo = mid;
    else hi = mid - 1;
  }
  return lo + 1;
}

// "13px" | "0.5rem" -> valor em px (absoluto); null se não der para ler
function paraPx(valor) {
  const m = /^(-?\d*\.?\d+)(px|rem)$/.exec(valor.trim());
  if (!m) return null;
  const n = parseFloat(m[1]);
  return Math.abs(m[2] === "rem" ? n * 16 : n);
}

// A tag inteira que começa em "inicio". Um ">" dentro de aspas ou de {} (ex.: "=>") não a encerra.
// "atributos" é a mesma tag sem o conteúdo das {}, para não confundir com o que está dentro delas.
function lerTag(texto, inicio) {
  let chaves = 0;
  let aspas = "";
  let atributos = "";
  const fim = Math.min(texto.length, inicio + 5000);
  for (let i = inicio; i < fim; i++) {
    const c = texto[i];
    if (aspas) {
      if (c === "\\") i++;
      else if (c === aspas) aspas = "";
      if (!chaves) atributos += c;
      continue;
    }
    if (chaves && c === "/" && texto[i + 1] === "*") {
      const f = texto.indexOf("*/", i + 2);
      i = f < 0 ? fim : f + 1;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") aspas = c;
    else if (c === "{") chaves++;
    else if (c === "}") chaves = Math.max(0, chaves - 1);
    if (!chaves) atributos += c;
    if (!chaves && c === ">") return atributos;
  }
  return null;
}

// o valor em "pos" faz parte da definição de uma variável CSS (--nome: ...)?
function ehDefinicaoDeToken(texto, pos) {
  let i = pos - 1;
  while (i >= 0 && !";{}".includes(texto[i])) i--;
  return /^\s*--[\w-]+\s*:/.test(texto.slice(i + 1, pos).replace(/\/\*[\s\S]*?\*\//g, ""));
}

// Tira var(), calc(), clamp()... (inclusive aninhados) e deixa só os valores soltos.
// Assim "var(--space-2) 13px" continua acusando o 13px.
function semFuncoes(valor) {
  let atual = valor;
  let antes;
  do {
    antes = atual;
    atual = atual.replace(/[\w-]*\([^()]*\)/g, " ");
  } while (atual !== antes);
  return atual;
}

// Valor de uma declaração: para em ; } , ou fim de linha, mas aceita vírgula dentro de parênteses
const VALOR_CSS = String.raw`((?:[^;}\n,()]|\((?:[^()\n]|\([^()\n]*\))*\))+)`;

function varrerArquivo(caminho, rel) {
  const texto = readFileSync(caminho, "utf8");
  const linhas = texto.split("\n");
  const inicios = indiceDeLinhas(texto);
  const ext = extname(caminho).toLowerCase();
  const marcacao = EXT_MARCACAO.has(ext);
  const ehTokens = ARQ_TOKENS.test(basename(caminho));

  const achar = (re, fn) => {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(texto))) {
      fn(m, linhaDe(inicios, m.index));
      if (m[0].length === 0) re.lastIndex++;
    }
  };
  const A = (nivel, regra, linha, msg, dica) => add(nivel, regra, rel, linha, msg, dica, linhas);

  // --- Tailwind: valores arbitrários ---
  achar(
    /(?<![\w-])-?(?:p|px|py|pt|pr|pb|pl|ps|pe|m|mx|my|mt|mr|mb|ml|ms|me|gap|gap-x|gap-y|space-x|space-y)-\[([^\]\s]+)\]/g,
    (m, l) => {
      if (/var\(|^--/.test(m[1])) return;
      const px = paraPx(m[1]);
      if (px === null || !ESPACO.has(px)) {
        A("ERRO", "espaco-arbitrario", l, `espaçamento arbitrário ${m[0]}`, "use um degrau da escala (4/8/16/24/32/48/64)");
      } else {
        A("AVISO", "espaco-arbitrario", l, `${m[0]} está na escala, mas como valor arbitrário`, "use a classe do token em vez do colchete");
      }
    },
  );

  achar(
    /(?<![\w-])rounded(?:-(?:t|r|b|l|s|e|tl|tr|br|bl|ss|se|ee|es))?-\[([^\]\s]+)\]/g,
    (m, l) => {
      if (/var\(|^--/.test(m[1])) return;
      const px = paraPx(m[1]);
      if (px === null || !RAIO.has(px)) {
        A("ERRO", "raio-arbitrario", l, `raio arbitrário ${m[0]}`, "use 4/8/12/16/full");
      } else {
        A("AVISO", "raio-arbitrario", l, `${m[0]} está na escala, mas como valor arbitrário`, "use a classe do token");
      }
    },
  );

  achar(/(?<![\w-])text-\[(\d+(?:\.\d+)?)(px|rem)\]/g, (m, l) => {
    const px = m[2] === "rem" ? parseFloat(m[1]) * 16 : parseFloat(m[1]);
    if (px < 12) {
      A("ERRO", "fonte-pequena", l, `fonte de ${px}px (mínimo 12px)`, "use 12px (rótulos), 14px (apoio) ou 16px (texto corrido)");
    } else if (!TIPO.has(px)) {
      A("ERRO", "texto-arbitrario", l, `tamanho de texto fora da escala: ${m[0]}`, "use 12/14/16/20/24/32/40");
    } else {
      A("AVISO", "texto-arbitrario", l, `${m[0]} está na escala, mas como valor arbitrário`, "use o token de tipografia");
    }
  });

  if (!ehTokens) {
    achar(
      /(?<![\w-])(?:bg|text|border|ring|fill|stroke|from|via|to|outline|shadow|decoration|divide|accent|caret)-\[#[0-9a-fA-F]{3,8}\]/g,
      (m, l) => A("ERRO", "hex-solto", l, `cor solta ${m[0]}`, "use um token de cor por papel"),
    );
    achar(/#[0-9a-fA-F]{3,8}\b/g, (m, l) => {
      if (texto[m.index - 1] === "[") return; // já reportado acima
      if (ehDefinicaoDeToken(texto, m.index)) return;
      const linha = linhas[l - 1] ?? "";
      if (/href\s*=|url\(#|to\s*=/.test(linha)) return;
      if (![3, 4, 6, 8].includes(m[0].length - 1)) return;
      A("AVISO", "hex-solto", l, `cor solta ${m[0]} fora dos tokens`, "mova para os tokens de cor");
    });
  }

  achar(/(?<![\w-])transition-all(?![\w-])/g, (m, l) =>
    A("ERRO", "transition-all", l, "transition-all", "anime só as propriedades que mudam (transition-colors, transition-transform)"));
  achar(/(?<![\w-])z-\[(\d+)\]/g, (m, l) => {
    if (parseInt(m[1], 10) > Z_MAX) A("ERRO", "z-index", l, `z-index ${m[1]}`, "use a escala de camadas (40/50/100/200)");
  });

  const usosDark = [...texto.matchAll(/(?<![\w-])dark:[^\s"'`]+/g)];
  if (usosDark.length > 3) {
    A("AVISO", "dark-espalhado", linhaDe(inicios, usosDark[0].index), `"dark:" espalhado (${usosDark.length} usos neste arquivo)`, "redefina os tokens no tema escuro");
  }

  // --- Tailwind: classes da escala padrão que caem fora da base 8 (p-3 = 12px, gap-5 = 20px) ---
  achar(
    /(?<![\w-])-?(?:p|px|py|pt|pr|pb|pl|ps|pe|m|mx|my|mt|mr|mb|ml|ms|me|gap|gap-x|gap-y|space-x|space-y)-(\d+(?:\.\d+)?)(?![\w\/-]|\.\d)/g,
    (m, l) => {
      const px = parseFloat(m[1]) * 4;
      if (!ESPACO.has(px)) {
        A("ERRO", "espaco-fora-da-escala", l, `${m[0]} = ${px}px (fora da escala)`, "use 1, 2, 4, 6, 8, 12 ou 16 (4 a 64px)");
      }
    },
  );

  // --- CSS / estilo ---
  achar(
    new RegExp(String.raw`(?<![\w-])(padding|margin|gap|row-gap|column-gap)(?:-(?:top|right|bottom|left|inline|block)(?:-(?:start|end))?)?\s*:\s*` + VALOR_CSS, "g"),
    (m, l) => {
      for (const n of semFuncoes(m[2]).matchAll(/(-?\d*\.?\d+)(px|rem)/g)) {
        const px = Math.abs(parseFloat(n[1]) * (n[2] === "rem" ? 16 : 1));
        if (!ESPACO.has(px)) {
          A("ERRO", "espaco-fora-da-escala", l, `${m[1]}: ${m[2].trim()} (${px}px fora da escala)`, "use um token (4/8/16/24/32/48/64)");
          break;
        }
      }
    },
  );

  achar(
    new RegExp(String.raw`(?<![\w-])border(?:-(?:top|bottom)-(?:left|right))?-radius\s*:\s*` + VALOR_CSS, "g"),
    (m, l) => {
      for (const n of semFuncoes(m[1]).matchAll(/(-?\d*\.?\d+)(px|rem)/g)) {
        const px = parseFloat(n[1]) * (n[2] === "rem" ? 16 : 1);
        if (!RAIO.has(px)) {
          A("ERRO", "raio-fora-da-escala", l, `border-radius: ${m[1].trim()} (${px}px fora da escala)`, "use 4/8/12/16/full");
          break;
        }
      }
    },
  );

  achar(/(?<![\w-])font-size\s*:\s*(\d*\.?\d+)(px|rem)/g, (m, l) => {
    const px = parseFloat(m[1]) * (m[2] === "rem" ? 16 : 1);
    const lido = m[2] === "rem" ? `${m[1]}rem (${+px.toFixed(2)}px)` : `${px}px`;
    if (px < 12) A("ERRO", "fonte-pequena", l, `font-size ${lido}, mínimo 12px`, "use 12px (rótulos), 14px (apoio) ou 16px (texto corrido)");
    else if (!TIPO.has(px)) A("AVISO", "fonte-fora-da-escala", l, `font-size ${lido} fora da escala`, "use 12/14/16/20/24/32/40");
  });

  achar(/(?<![\w-])transition\s*:\s*all\b|(?<![\w-])transition-property\s*:\s*all\b/g, (m, l) =>
    A("ERRO", "transition-all", l, "transition: all", "liste só as propriedades que mudam"));

  achar(/(?<![\w-])z-index\s*:\s*(\d+)/g, (m, l) => {
    if (parseInt(m[1], 10) > Z_MAX) A("ERRO", "z-index", l, `z-index: ${m[1]}`, "use a escala de camadas (40/50/100/200)");
  });

  if (!/focus-visible|focus:ring|focus-visible:/.test(texto)) {
    achar(/(?<![\w-])outline\s*:\s*(?:none|0)\b/g, (m, l) =>
      A("AVISO", "foco-removido", l, "outline removido sem substituto de foco", "defina um estilo em :focus-visible"));
  }

  if (/@keyframes|(?<![\w-])animation\s*:|animate-(?:spin|pulse|bounce|ping)/.test(texto)) flags.animacao = true;
  if (/prefers-reduced-motion|motion-reduce:|motion-safe:/.test(texto)) flags.reduzida = true;

  // --- Marcação (HTML/JSX/Vue/Svelte/Astro) ---
  if (marcacao) {
    achar(/<select[\s>]/g, (m, l) =>
      A("ERRO", "select-nativo", l, "<select> nativo", "use um componente customizado acessível (Radix, shadcn/ui, Headless UI)"));
    achar(/type\s*=\s*\{?\s*["'`](?:date|time|datetime-local)["'`]/g, (m, l) =>
      A("ERRO", "data-nativo", l, "input de data/hora nativo", "use um seletor customizado (react-day-picker, shadcn/ui Calendar)"));
    achar(/<(?:div|span)\b/g, (m, l) => {
      if (/\son[Cc]lick\s*=/.test(lerTag(texto, m.index) ?? ""))
        A("ERRO", "div-clicavel", l, "elemento não semântico com clique", "use <button> ou <a>");
    });
    achar(/<img\b/gi, (m, l) => {
      const tag = lerTag(texto, m.index);
      if (tag === null) return;
      if (!/\balt\s*=/i.test(tag))
        A("ERRO", "img-sem-alt", l, "<img> sem alt", "descreva a imagem (ou alt=\"\" se for decorativa)");
      else if (!/\bwidth\s*=/i.test(tag))
        A("AVISO", "img-sem-dimensao", l, "<img> sem width", "defina width e height para evitar salto de layout");
    });
    achar(/user-scalable\s*=\s*(?:no|0)|maximum-scale\s*=\s*1(?:\.0)?(?![\d.])/g, (m, l) =>
      A("ERRO", "zoom-bloqueado", l, "zoom da página bloqueado", "remova user-scalable=no e maximum-scale=1"));
  }
}

// Segredos com formato conhecido: [nome, expressão, nível]
const SEGREDOS = [
  ["chave de acesso da AWS", /(?<![A-Z0-9])AKIA[0-9A-Z]{16}(?![A-Z0-9])/g, "ERRO"],
  ["chave secreta do Stripe", /(?<!\w)[sr]k_live_[0-9a-zA-Z]{16,}/g, "ERRO"],
  ["token do GitHub", /(?<!\w)(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{40,})/g, "ERRO"],
  ["token do Slack", /(?<!\w)xox[baprs]-[A-Za-z0-9-]{10,}/g, "ERRO"],
  ["chave de API de IA (sk-...)", /(?<![\w-])sk-(?:ant-|proj-)?[A-Za-z0-9_-]{32,}/g, "ERRO"],
  ["chave privada", /-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY(?: BLOCK)?-----/g, "ERRO"],
  ["chave de API do Google (as de Firebase para web são públicas: confira as restrições)", /(?<![\w-])AIza[0-9A-Za-z_-]{35}(?![\w-])/g, "AVISO"],
];
const NOMES_SEGREDO = "password|passwd|senha|secret|api[_-]?key|apikey|access[_-]?key|auth[_-]?token|private[_-]?key|client[_-]?secret|token";
const RE_ATRIBUICAO = new RegExp(String.raw`[\w-]*(?:${NOMES_SEGREDO})["']?\s*(?:=|:)\s*["'\x60]([^"'\x60\s]{8,})["'\x60]`, "gi");
const RE_PLACEHOLDER = /^(?:x+|\*+|\.+|your[_-]|seu[_-]|<|\$\{|\{\{|\{|%|change[_-]?me|example|exemplo|placeholder|senha|password|secret|token|test|dummy|todo|process\.env|env\.|import\.meta)/i;
const mascarar = (v) => `${v.slice(0, 4)}…`;

// o .gitignore (desta pasta ou das de cima, até a raiz do repositório) cobre este arquivo?
function gitignoreCobre(arquivo) {
  const nome = basename(arquivo);
  let dir = dirname(resolve(arquivo));
  for (let i = 0; i < 6; i++) {
    let conteudo = null;
    try { conteudo = readFileSync(join(dir, ".gitignore"), "utf8"); } catch { /* sem .gitignore aqui */ }
    if (conteudo !== null) {
      for (let linha of conteudo.split(/\r?\n/)) {
        linha = linha.trim().replace(/^\//, "");
        if (!linha || linha.startsWith("#") || linha.startsWith("!") || linha.includes("/")) continue;
        const re = new RegExp("^" + linha.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^/]*").replace(/\?/g, "[^/]") + "$");
        if (re.test(nome)) return true;
      }
    }
    if (existsSync(join(dir, ".git"))) break;
    const pai = dirname(dir);
    if (pai === dir) break;
    dir = pai;
  }
  return false;
}

function varrerServidor(caminho, rel) {
  const texto = readFileSync(caminho, "utf8");
  const linhas = texto.split("\n");
  const inicios = indiceDeLinhas(texto);
  const achar = (re, fn) => {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(texto))) {
      fn(m, linhaDe(inicios, m.index));
      if (m[0].length === 0) re.lastIndex++;
    }
  };
  const A = (nivel, regra, linha, msg, dica) => add(nivel, regra, rel, linha, msg, dica, linhas);

  for (const [nome, re, nivel] of SEGREDOS) {
    achar(re, (m, l) =>
      A(nivel, "segredo-no-codigo", l, `${nome} escrita no código (${mascarar(m[0])})`, "tire do código, guarde em variável de ambiente e, se já foi publicada, troque a chave"));
  }

  achar(RE_ATRIBUICAO, (m, l) => {
    const valor = m[1];
    if (RE_PLACEHOLDER.test(valor) || valor.includes("${")) return;
    if (!/[0-9A-Z]|[^\w-]/.test(valor)) return; // só minúsculas e hífen: parece nome, não senha
    A("AVISO", "senha-no-codigo", l, `possível segredo escrito no código (${mascarar(valor)})`, "leia de variável de ambiente; se for só exemplo, escreva \"exceção: motivo\" na linha");
  });

  achar(/(?<![\w-])(?:NEXT_PUBLIC|NUXT_PUBLIC|GATSBY|VITE|REACT_APP|EXPO_PUBLIC|PUBLIC)_[A-Z0-9_]*(?:SECRET|SERVICE_ROLE|PRIVATE_KEY)[A-Z0-9_]*/g, (m, l) =>
    A("ERRO", "segredo-exposto-no-navegador", l, `${m[0]}: variável com prefixo público é enviada ao navegador`, "segredo só no servidor, sem o prefixo público"));

  achar(/jwt\.(?:sign|verify)\(\s*[^,()\n]+,\s*["'\x60][^"'\x60\n]+["'\x60]/g, (m, l) =>
    A("AVISO", "jwt-segredo-escrito", l, "segredo do token (JWT) escrito no código", "leia o segredo de uma variável de ambiente"));

  achar(/Access-Control-Allow-Origin["']?\s*[:,]\s*["'\x60]\*["'\x60]/gi, (m, l) =>
    A("AVISO", "cors-aberto", l, "CORS aberto para qualquer site (*)", "liste só os endereços do seu site; aberto só vale para API pública e sem login"));
  if (/cors/i.test(texto)) {
    achar(/(?<![\w-])origin\s*:\s*(?:["'\x60]\*["'\x60]|true)(?![\w-])/g, (m, l) =>
      A("AVISO", "cors-aberto", l, "CORS aberto para qualquer site", "liste só os endereços do seu site"));
  }

  achar(/\.(?:send|json|end)\(\s*(?:[^()\n]*[^\w.])?(?:err|error|e|ex)\.stack\b/g, (m, l) =>
    A("AVISO", "erro-vaza-detalhe", l, "envia o rastro do erro (stack) para quem chamou", "mostre uma mensagem simples e guarde o detalhe só no registro do servidor"));
  achar(/\b(?:res|response|reply)\s*\.\s*(?:status\([^)]*\)\s*\.\s*)?(?:send|json)\(\s*(?:err|error|ex)\s*\)/g, (m, l) =>
    A("AVISO", "erro-vaza-detalhe", l, "envia o objeto de erro inteiro para quem chamou", "mostre uma mensagem simples e guarde o detalhe só no registro do servidor"));

  achar(/\b(?:query|execute|exec|raw|queryRawUnsafe|executeRawUnsafe)\s*\(\s*\x60[^\x60]{0,600}?\b(?:select|insert|update|delete)\b[^\x60]{0,600}?\$\{/gi, (m, l) =>
    A("AVISO", "sql-montado-com-texto", l, "consulta SQL montada com texto interpolado", "use parâmetros (?, $1) em vez de colar valores na consulta"));
  achar(/\b(?:query|execute)\s*\(\s*f["'][^"'\n]*\b(?:select|insert|update|delete)\b[^"'\n]*\{/gi, (m, l) =>
    A("AVISO", "sql-montado-com-texto", l, "consulta SQL montada com f-string", "use parâmetros em vez de colar valores na consulta"));
  achar(/\b(?:select|insert into|update|delete from)\b[^;\n"']*["']\s*\+\s*(?:req|request|params|body|input|user|id)\b/gi, (m, l) =>
    A("AVISO", "sql-montado-com-texto", l, "consulta SQL montada somando texto", "use parâmetros em vez de colar valores na consulta"));

  achar(/\b(?:res|response|reply)\.(?:cookie|setCookie)\s*\(/g, (m, l) => {
    if (!/httpOnly/i.test(texto.slice(m.index, m.index + 300)))
      A("AVISO", "cookie-sem-protecao", l, "cookie sem httpOnly", "defina httpOnly, secure e sameSite em cookies de sessão");
  });
}

function andar(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.isSymbolicLink()) continue;
    const caminho = join(dir, e.name);
    if (e.isDirectory()) {
      if (!IGNORAR.has(e.name)) andar(caminho);
    } else if (e.isFile() && ARQ_ENV.test(e.name) && !ARQ_ENV_MODELO.test(e.name)) {
      // só olha o NOME: o conteúdo de um .env nunca é lido nem impresso
      if (!gitignoreCobre(caminho)) {
        achados.push({
          nivel: "ERRO", regra: "env-no-repositorio", arquivo: relative(pasta, caminho) || e.name, linha: 0,
          msg: `${e.name} existe e nenhum .gitignore o cobre (pode ir para o repositório)`,
          dica: "coloque .env* no .gitignore e crie um .env.example só com os nomes das variáveis",
        });
      }
    } else if (e.isFile() && !/\.min\./.test(e.name)) {
      const ext = extname(e.name).toLowerCase();
      const codigo = EXT.has(ext);
      const servidor = EXT_SERVIDOR.has(ext) && !ARQ_TRAVA.test(e.name);
      if (!codigo && !servidor) continue;
      if (statSync(caminho).size > TAMANHO_MAX) continue;
      const rel = relative(pasta, caminho) || e.name;
      if (codigo) varrerArquivo(caminho, rel);
      if (servidor) varrerServidor(caminho, rel);
    }
  }
}

try {
  if (!statSync(pasta).isDirectory()) throw new Error("não é uma pasta");
} catch (e) {
  console.error(`Pasta inválida: ${pasta} (${e.message})`);
  process.exit(2);
}

andar(pasta);

if (flags.animacao && !flags.reduzida) {
  achados.push({ nivel: "AVISO", regra: "sem-reduced-motion", arquivo: ".", linha: 0, msg: "há animações, mas nenhum prefers-reduced-motion no projeto", dica: "desligue animações em prefers-reduced-motion: reduce" });
}

achados.sort((a, b) => a.arquivo.localeCompare(b.arquivo) || a.linha - b.linha);
const erros = achados.filter((a) => a.nivel === "ERRO");
const avisos = achados.filter((a) => a.nivel === "AVISO");

if (json) {
  console.log(JSON.stringify({ erros: erros.length, avisos: avisos.length, achados }, null, 2));
} else {
  for (const a of achados) {
    const onde = a.linha ? `${a.arquivo}:${a.linha}` : a.arquivo;
    console.log(`${a.nivel.padEnd(5)} [${a.regra}] ${onde}  ${a.msg}${a.dica ? `\n        -> ${a.dica}` : ""}`);
  }
  console.log(`\n${erros.length} erro(s), ${avisos.length} aviso(s).`);
  if (!achados.length) console.log("Nada encontrado. Isto não substitui olhar a tela no navegador, nem uma revisão de segurança.");
}

process.exit(erros.length ? 1 : 0);
