// Self-check after `npm run build`: same text and same links as content/, no broken local links.
import { existsSync, readFileSync, readdirSync } from "node:fs"
import path from "node:path"

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;/g, "'")
const text = (s) =>
  decode(s.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, "")).replace(/\s+/g, "")
const links = (s) => [...s.matchAll(/<a\b[^>]*?href="([^"]+)"/g)].map((m) => decode(m[1])).sort()
const body = (s, start) => s.slice(s.indexOf(start), s.indexOf("</body>"))

let failed = 0
const pages = readdirSync("content", { recursive: true }).filter((f) => f.endsWith(".html"))
for (const page of pages) {
  const from = body(readFileSync(path.join("content", page), "utf8"), '<a class="skip"')
  const to = body(readFileSync(path.join("dist", page), "utf8"), '<div id="root">')
  const problems = []
  const a = text(from)
  const b = text(to)
  if (a !== b) {
    let i = 0
    while (a[i] === b[i]) i++
    problems.push(`text differs at ${i}: "${a.slice(i - 20, i + 40)}" vs "${b.slice(i - 20, i + 40)}"`)
  }
  if (links(from).join() !== links(to).join()) problems.push("links differ")
  for (const href of links(to)) {
    if (href.startsWith("#")) {
      if (!to.includes(`id="${href.slice(1)}"`)) problems.push(`missing anchor ${href}`)
      continue
    }
    if (/^(https?:|mailto:)/.test(href)) continue
    let target = path.join("dist", path.dirname(page), href.split("#")[0])
    if (href.endsWith("/")) target = path.join(target, "index.html")
    if (!existsSync(target)) problems.push(`broken ${href}`)
  }
  if (problems.length) failed++
  console.log(page, problems.length ? problems.join("; ") : "ok")
}
process.exit(failed ? 1 : 0)
