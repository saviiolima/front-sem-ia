#!/usr/bin/env node
// Testes do verificador: roda nas fixtures e confere o que ele acusa (e o que não acusa).
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";

const aqui = dirname(fileURLToPath(import.meta.url));
const script = join(aqui, "checar-estilo.mjs");
const rodar = (pasta) =>
  spawnSync(process.execPath, [script, join(aqui, "fixtures", pasta), "--json"], { encoding: "utf8" });

let falhas = 0;
const ok = (cond, msg) => {
  if (cond) console.log(`ok: ${msg}`);
  else {
    console.error(`FALHOU: ${msg}`);
    falhas++;
  }
};

const ruim = rodar("ruim");
ok(ruim.status === 1, "fixture ruim sai com código 1");
const rel = JSON.parse(ruim.stdout);
const codigos = new Set(rel.achados.map((a) => a.regra));
for (const c of [
  "espaco-arbitrario", "raio-arbitrario", "fonte-pequena", "hex-solto", "transition-all",
  "z-index", "select-nativo", "data-nativo", "div-clicavel", "img-sem-alt", "dark-espalhado",
  "espaco-fora-da-escala", "raio-fora-da-escala", "foco-removido", "zoom-bloqueado",
  "sem-reduced-motion",
]) ok(codigos.has(c), `detecta "${c}"`);

// casos que já passaram sem aviso: confere cada um pelo trecho acusado
for (const [regra, trecho] of [
  ["espaco-fora-da-escala", "p-3 "],
  ["espaco-fora-da-escala", "gap-5"],
  ["espaco-fora-da-escala", "py-3.5"],
  ["espaco-fora-da-escala", "var(--space-2) 13px"],
  ["fonte-fora-da-escala", "0.78rem"],
  ["raio-fora-da-escala", "1.25rem"],
]) ok(rel.achados.some((a) => a.regra === regra && a.msg.includes(trecho)), `${regra}: ${trecho.trim()}`);
ok(rel.achados.some((a) => a.regra === "div-clicavel" && a.arquivo === "pagina.html"), "div-clicavel: onclick em HTML puro");

const bom = rodar("bom");
ok(bom.status === 0, "fixture boa sai com código 0");
const rb = JSON.parse(bom.stdout);
ok(rb.achados.length === 0, `fixture boa sem achados (achou ${rb.achados.length})`);

// casos que já enganaram o verificador
const arm = JSON.parse(rodar("armadilhas").stdout).achados;
const tem = (regra, linha) => arm.some((a) => a.regra === regra && a.linha === linha && a.arquivo.endsWith(".tsx"));
ok(tem("select-nativo", 3), 'a palavra "exceção" solta não silencia o achado');
ok(tem("div-clicavel", 4), "div clicável com arrow function antes do onClick");
ok(arm.length === 2, `nada além disso: img com arrow e "exceção: motivo" (achou ${arm.length})`);

// --- bastidores ---
// Os arquivos de teste são montados aqui, em pasta temporária, com os "segredos" fabricados
// em pedaços. Assim o repositório nunca contém um texto com cara de chave de verdade.
const tmp = mkdtempSync(join(tmpdir(), "sem-cara-de-ia-"));
const grava = (caminho, conteudo) => {
  mkdirSync(dirname(join(tmp, caminho)), { recursive: true });
  writeFileSync(join(tmp, caminho), conteudo);
};
const rodarEm = (sub) =>
  JSON.parse(spawnSync(process.execPath, [script, join(tmp, sub), "--json"], { encoding: "utf8" }).stdout).achados;

grava("ruim/.env", "A=1\n");
grava("ruim/servidor.js", [
  `const aws = "${"AKIA" + "ABCDEFGHIJKLMNOP"}";`,
  `const stripe = "${"sk_" + "live_" + "A1b2C3d4E5f6G7h8I9j0"}";`,
  `const gh = "${"ghp_" + "a1B2c3D4e5F6g7H8i9J0k1L2m3N4o5P6q7R8"}";`,
  `const chave = "-----BEGIN ${"RSA PRIVATE"} KEY-----";`,
  `const dbPassword = "Hunter2-prod-pass";`,
  `const NEXT = "NEXT_PUBLIC_STRIPE_SECRET_KEY";`,
  `res.setHeader("Access-Control-Allow-Origin", "*");`,
  `res.status(500).json({ erro: err.stack });`,
  `res.json(error);`,
  "db.query(`SELECT * FROM users WHERE id = ${req.params.id}`);",
  `res.cookie("sid", token);`,
  `jwt.sign(dados, "meu-segredo-fixo");`,
].join("\n"));
const r = rodarEm("ruim");
const regrasBack = new Set(r.map((a) => a.regra));
for (const c of [
  "env-no-repositorio", "segredo-no-codigo", "senha-no-codigo", "segredo-exposto-no-navegador",
  "cors-aberto", "erro-vaza-detalhe", "sql-montado-com-texto", "cookie-sem-protecao", "jwt-segredo-escrito",
]) ok(regrasBack.has(c), `bastidores detecta "${c}"`);
ok(r.filter((a) => a.regra === "segredo-no-codigo").length === 4, "quatro segredos de formato conhecido (AWS, Stripe, GitHub, chave privada)");
ok(!JSON.stringify(r).includes("ABCDEFGHIJKLMNOP") && !JSON.stringify(r).includes("Hunter2-prod-pass"), "nenhum segredo aparece por inteiro no relatório");
ok(r.some((a) => a.regra === "env-no-repositorio" && a.arquivo === ".env"), "env-no-repositorio acusa o nome do arquivo");

grava("bom/.gitignore", ".env*\n");
grava("bom/.env", "A=1\n");
grava("bom/.env.example", "A=\n");
grava("bom/servidor.js", [
  `const chave = process.env.API_KEY;`,
  `const apiKey = "your-api-key-here";`,
  `const tokenType = "refresh_token";`,
  `const senha = "";`,
  `res.setHeader("Access-Control-Allow-Origin", "https://meusite.com.br");`,
  `res.status(500).json({ erro: "Algo deu errado." });`,
  `db.query("SELECT * FROM users WHERE id = $1", [id]);`,
  `res.cookie("sid", valor, { httpOnly: true, secure: true, sameSite: "lax" });`,
  `const exemplo = "Hunter2-prod-pass"; // exceção: valor de exemplo na documentação`,
].join("\n"));
const rb2 = rodarEm("bom");
ok(rb2.length === 0, `bastidores: pasta boa sem achados (achou ${rb2.length}: ${rb2.map((a) => a.regra).join(", ")})`);
rmSync(tmp, { recursive: true, force: true });

const inexistente = spawnSync(process.execPath, [script, join(aqui, "nao-existe")], { encoding: "utf8" });
ok(inexistente.status === 2, "pasta inexistente sai com código 2");

process.exit(falhas ? 1 : 0);
