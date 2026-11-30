#!/usr/bin/env node
// Validador de Promptoteca. Sin dependencias: requiere Node 18+.
// Uso:  node scripts/validar.mjs            → valida todo
//       node scripts/validar.mjs --indice   → valida y regenera biblioteca/INDICE.md

import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from "node:fs";
import { join, basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const BIBLIOTECA = join(RAIZ, "biblioteca");
const SKILLS = join(RAIZ, "skills");
const TIPOS = { estilos: "estilo", planos: "plano", iluminacion: "iluminacion" };
const CAMPOS = ["nombre", "tipo", "descripcion", "etiquetas", "probado_en", "autor"];
const SECCIONES = ["## Cuándo usarlo", "## Fragmento de prompt", "## Evita"];
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*\.md$/;
const MAX_IMG = 300 * 1024;

const errores = [];
const avisos = [];
const entradas = [];

function leerFrontmatter(texto) {
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const datos = {};
  for (const linea of m[1].split(/\r?\n/)) {
    const kv = linea.match(/^([a-z_]+):\s*(.*)$/);
    if (!kv) continue;
    let valor = kv[2].trim();
    if (valor.startsWith("[") && valor.endsWith("]")) {
      valor = valor.slice(1, -1).split(",").map((v) => v.trim()).filter(Boolean);
    } else {
      valor = valor.replace(/^["']|["']$/g, "");
    }
    datos[kv[1]] = valor;
  }
  return { datos, cuerpo: texto.slice(m[0].length) };
}

function validarEntrada(carpeta, archivo) {
  const ruta = `biblioteca/${carpeta}/${archivo}`;
  const err = (msg) => errores.push(`${ruta}: ${msg}`);

  if (!KEBAB.test(archivo)) err("el nombre del archivo debe ir en minúsculas con guiones (ej. luz-de-ventana.md)");

  const texto = readFileSync(join(BIBLIOTECA, carpeta, archivo), "utf8");
  const fm = leerFrontmatter(texto);
  if (!fm) return err("falta el bloque de datos inicial entre líneas ---");
  const { datos, cuerpo } = fm;

  for (const campo of CAMPOS) {
    const v = datos[campo];
    if (v === undefined || (Array.isArray(v) ? v.length === 0 : v === "")) err(`falta el campo "${campo}"`);
  }
  if (datos.tipo && datos.tipo !== TIPOS[carpeta]) {
    err(`"tipo: ${datos.tipo}" no coincide con la carpeta (debería ser "${TIPOS[carpeta]}")`);
  }
  if (Array.isArray(datos.probado_en) && datos.probado_en.some((p) => p.toLowerCase() === "pendiente")) {
    avisos.push(`${ruta}: aún no indica en qué motor se probó (probado_en: pendiente)`);
  }
  if (cuerpo.includes("<!--")) err("borra el comentario de la plantilla (<!-- ... -->)");

  for (const s of SECCIONES) if (!cuerpo.includes(s)) err(`falta la sección "${s}"`);

  const frag = cuerpo.match(/## Fragmento de prompt\s*\r?\n```[a-z]*\r?\n([\s\S]*?)```/);
  if (!frag) {
    err("el fragmento de prompt debe ir dentro de un bloque ``` ```");
  } else {
    const palabras = frag[1].trim().split(/\s+/).filter(Boolean).length;
    if (palabras < 15 || palabras > 60) err(`el fragmento tiene ${palabras} palabras (debe tener entre 15 y 60)`);
    if (/in the style of|style of [A-Z]/i.test(frag[1])) {
      err('no uses "in the style of ...": describe la técnica en lugar de nombrar artistas');
    }
  }

  for (const ref of cuerpo.matchAll(/`((?:estilos|planos|iluminacion)\/[a-z0-9-]+)`/g)) {
    if (!existsSync(join(BIBLIOTECA, `${ref[1]}.md`))) avisos.push(`${ruta}: "${ref[1]}" aún no existe en la biblioteca`);
  }

  entradas.push({ carpeta, archivo, ...datos });
}

function validarImagenes(carpeta) {
  const dirImg = join(BIBLIOTECA, carpeta, "img");
  if (!existsSync(dirImg)) return;
  for (const img of readdirSync(dirImg)) {
    const ruta = `biblioteca/${carpeta}/img/${img}`;
    if (!/\.(webp|jpe?g)$/i.test(img)) errores.push(`${ruta}: usa formato .webp o .jpg`);
    if (statSync(join(dirImg, img)).size > MAX_IMG) errores.push(`${ruta}: pesa más de 300 KB`);
  }
}

function validarSkills() {
  if (!existsSync(SKILLS)) return;
  for (const dir of readdirSync(SKILLS)) {
    if (!statSync(join(SKILLS, dir)).isDirectory()) continue;
    const ruta = `skills/${dir}/SKILL.md`;
    const archivo = join(SKILLS, dir, "SKILL.md");
    if (!existsSync(archivo)) { errores.push(`${ruta}: no existe`); continue; }
    const fm = leerFrontmatter(readFileSync(archivo, "utf8"));
    if (!fm) { errores.push(`${ruta}: falta el bloque --- name / description ---`); continue; }
    const { name, description } = fm.datos;
    if (!name) errores.push(`${ruta}: falta "name"`);
    else if (name !== dir) errores.push(`${ruta}: "name: ${name}" debe ser igual a la carpeta "${dir}"`);
    if (!description) errores.push(`${ruta}: falta "description"`);
    else if (description.length > 1024) errores.push(`${ruta}: "description" supera 1024 caracteres`);
  }
}

function generarIndice() {
  const titulos = { estilos: "🎨 Estilos", planos: "🎥 Planos y ángulos", iluminacion: "💡 Iluminación" };
  let md = "# Índice de la biblioteca\n\n> Archivo generado con `node scripts/validar.mjs --indice`. No lo edites a mano.\n\n";
  md += `**${entradas.length} entradas** · `;
  md += Object.keys(TIPOS).map((c) => `${entradas.filter((e) => e.carpeta === c).length} ${c}`).join(" · ") + "\n";
  for (const carpeta of Object.keys(TIPOS)) {
    const lista = entradas.filter((e) => e.carpeta === carpeta).sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    md += `\n## ${titulos[carpeta]}\n\n| Entrada | Qué logra | Etiquetas | Probado en |\n|---|---|---|---|\n`;
    for (const e of lista) {
      const probado = (e.probado_en || []).join(", ");
      md += `| [${e.nombre}](${carpeta}/${e.archivo}) | ${e.descripcion} | ${(e.etiquetas || []).join(", ")} | ${probado} |\n`;
    }
    if (!lista.length) md += "| _¡Sé la primera persona en aportar aquí!_ | | | |\n";
  }
  writeFileSync(join(BIBLIOTECA, "INDICE.md"), md);
}

for (const carpeta of Object.keys(TIPOS)) {
  const dir = join(BIBLIOTECA, carpeta);
  if (!existsSync(dir)) continue;
  for (const archivo of readdirSync(dir)) {
    if (statSync(join(dir, archivo)).isDirectory()) continue;
    if (archivo.endsWith(".md")) validarEntrada(carpeta, archivo);
  }
  validarImagenes(carpeta);
}
validarSkills();

const nombres = new Map();
for (const e of entradas) {
  const clave = (e.nombre || "").toLowerCase();
  if (nombres.has(clave)) errores.push(`biblioteca/${e.carpeta}/${e.archivo}: ya existe una entrada llamada "${e.nombre}" (${nombres.get(clave)})`);
  else nombres.set(clave, `${e.carpeta}/${e.archivo}`);
}

if (process.argv.includes("--indice") && !errores.length) generarIndice();

for (const a of avisos) console.log(`⚠️  ${a}`);
if (errores.length) {
  console.log(`\n❌ ${errores.length} error(es) que debes corregir:\n`);
  for (const e of errores) console.log(`   • ${e}`);
  process.exit(1);
}
console.log(`\n✅ Todo en orden: ${entradas.length} entradas de biblioteca y skills válidas.`);
