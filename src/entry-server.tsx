// Rendu côté serveur utilisé seulement au build (scripts/prerender.mjs) pour que
// docs/index.html contienne le texte de l'accueil, lisible sans JavaScript.
import { renderToString } from "react-dom/server";
import App from "./app/App.tsx";

export function render(): string {
  return renderToString(<App />);
}
