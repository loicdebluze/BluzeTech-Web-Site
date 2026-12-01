// Pré-rendu de l'accueil : insère le HTML de l'application React dans docs/index.html
// pour que Google et les robots IA (qui n'exécutent pas le JavaScript) lisent le contenu.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ssrDir = path.join(root, "dist-ssr");
const indexPath = path.join(root, "docs", "index.html");

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const appHtml = render();

const html = fs.readFileSync(indexPath, "utf8");
const placeholder = '<div id="root"></div>';
if (!html.includes(placeholder)) {
  throw new Error(`Pré-rendu : ${placeholder} introuvable dans docs/index.html`);
}
fs.writeFileSync(indexPath, html.replace(placeholder, `<div id="root">${appHtml}</div>`));
fs.rmSync(ssrDir, { recursive: true, force: true });

const text = appHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
console.log(`Accueil pré-rendu dans docs/index.html (${text.length} caractères de texte)`);
