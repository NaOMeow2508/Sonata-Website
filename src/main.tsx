import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"

import { App } from "./App"
import "./index.css"
import "./notebook.css"

const path = location.pathname
// The host serves /kontakt as well as /kontakt.html.
const name = path.split("/").pop()!.replace(/\.html$/, "")
const page = /\/mein-weg(\/|$)/.test(path) ? "mein-weg/index.html" : `${name || "index"}.html`
const root = document.getElementById("root")!
const app = (
  <StrictMode>
    <App page={page} />
  </StrictMode>
)

// Built pages are prerendered; the dev server starts empty.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
