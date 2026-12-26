// Writes one static HTML file per original URL, so text stays readable without JavaScript.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { StrictMode } from "react"
import { renderToString } from "react-dom/server"

import { App, pages } from "./App"

const template = readFileSync("dist/index.html", "utf8")

for (const [page, source] of Object.entries(pages)) {
  const title = source.match(/<title>[^<]*<\/title>/)![0]
  const description = source.match(/<meta name="description"[^>]*>/)?.[0] ?? ""
  const body = renderToString(
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  )
  let html = template
    .replace(/<title>[^<]*<\/title>/, () => title)
    .replace(/<meta name="description"[^>]*>/, () => description)
    // email_off: Cloudflare must not rewrite the address inside markup React will hydrate.
    .replace('<div id="root"></div>', () => `<!--email_off--><div id="root">${body}</div><!--/email_off-->`)
  // Template URLs are "./x"; one level down they need "../x".
  if (page.includes("/")) html = html.replace(/(src|href)="\.\//g, '$1="../')
  mkdirSync(path.dirname(path.join("dist", page)), { recursive: true })
  writeFileSync(path.join("dist", page), html)
  console.log("prerendered", page)
}
