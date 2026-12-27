import documents from "../content/documents.json"
import { expand } from "../content/expand.mjs"
import { Home } from "./Home"
import { Page } from "./Page"

const files = import.meta.glob<string>("../content/**/*.html", { query: "?raw", import: "default", eager: true })

export const pages: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([file, html]) => [file.replace("../content/", ""), expand(html, documents)]),
)

export function App({ page }: { page: string }) {
  if (page === "index.html" || !pages[page]) return <Home />
  return <Page html={pages[page]} base={page.includes("/") ? "../" : ""} />
}
