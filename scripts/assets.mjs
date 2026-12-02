// Las imágenes, fuentes y el video se guardan en assets/ como texto base64.
// Este script los convierte de vuelta a archivos en public/ antes de cada build.
// El video va partido en varios archivos .b64part que se unen en orden.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync } from "node:fs";
import { join, dirname, basename } from "node:path";

const destino = "public";

function escribir(salida, base64) {
  mkdirSync(dirname(salida), { recursive: true });
  writeFileSync(salida, Buffer.from(base64, "base64"));
}

function recorrer(dir, rel = "") {
  const partes = {};
  for (const nombre of readdirSync(dir).sort()) {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) {
      recorrer(ruta, nombre === "video" ? rel : join(rel, nombre));
    } else if (nombre.endsWith(".b64")) {
      escribir(join(destino, rel, nombre.slice(0, -4)), readFileSync(ruta, "utf8"));
    } else if (nombre.endsWith(".b64part")) {
      const archivo = nombre.replace(/\.\d+\.b64part$/, "");
      (partes[archivo] ??= []).push(readFileSync(ruta, "utf8"));
    }
  }
  for (const [archivo, trozos] of Object.entries(partes)) {
    escribir(join(destino, rel, basename(archivo)), trozos.join(""));
  }
}
recorrer("assets");
