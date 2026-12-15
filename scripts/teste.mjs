#!/usr/bin/env node
// Testes do verificador: roda nas fixtures e confere o que ele acusa (e o que não acusa).
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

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

const inexistente = spawnSync(process.execPath, [script, join(aqui, "nao-existe")], { encoding: "utf8" });
ok(inexistente.status === 2, "pasta inexistente sai com código 2");

process.exit(falhas ? 1 : 0);
