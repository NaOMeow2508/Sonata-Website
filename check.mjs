// Self-check after `npm run build`: same text and same links as content/, no broken local links.
import { existsSync, readFileSync, readdirSync } from "node:fs"
import path from "node:path"
import { htmlToDOM } from "html-react-parser"
import { expand } from "./content/expand.mjs"

const documents = JSON.parse(readFileSync("content/documents.json", "utf8"))

const kids = (n) => n.children ?? []
const all = (nodes) => nodes.flatMap((n) => [n, ...all(kids(n))])
const inner = (n) => (!n ? "" : n.type === "text" ? n.data : kids(n).map(inner).join(""))
const clean = (n) => inner(n).replace(/\s+/g, " ").trim()
const find = (n, test) => all(kids(n)).find(test)
const tag = (name) => (c) => c.name === name

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;/g, "'")
const text = (s) =>
  decode(s.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, "")).replace(/\s+/g, "")
const links = (s) => [...s.matchAll(/<a\b[^>]*?href="([^"]+)"/g)].map((m) => decode(m[1])).sort()
const body = (s, start) => s.slice(s.indexOf(start), s.indexOf("</body>"))

let failed = 0
const pages = readdirSync("content", { recursive: true }).filter((f) => f.endsWith(".html"))
for (const page of pages) {
  const from = body(expand(readFileSync(path.join("content", page), "utf8"), documents), '<a class="skip"')
  let to = body(readFileSync(path.join("dist", page), "utf8"), '<div id="root">')
  const problems = []
  // The Home writing list is generated from writing.html: check it against that page, then drop it.
  if (page === "index.html") {
    const list = to.match(/<ul class="toc">[\s\S]*?<\/ul>/)?.[0] ?? ""
    const writing = readFileSync(path.join("content", "writing.html"), "utf8")
    const want = all(htmlToDOM(writing))
      .filter((n) => n.attribs && "data-featured" in n.attribs)
      .slice(0, 3)
      .map((n) => [n.attribs["data-kind"], clean(find(n, tag("h3"))), clean(find(n, tag("p"))), n.attribs.href])
    const got = all(htmlToDOM(list))
      .filter((n) => n.name === "li")
      .map((n) => [clean(find(n, (c) => c.attribs?.class === "kind")), clean(find(n, tag("h3"))), clean(find(n, tag("p"))), find(n, tag("a"))?.attribs.href])
    if (JSON.stringify(got) !== JSON.stringify(want)) problems.push(`featured writing list differs from writing.html: ${JSON.stringify(got)}`)
    for (const [, , , href] of want) if (!existsSync(path.join("dist", href ?? "missing"))) problems.push(`broken ${href}`)
    to = to.replace(list, "")
  }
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
  // Every page ends with one footer after <main>, linking to these three.
  const full = readFileSync(path.join("dist", page), "utf8")
  const footers = full.slice(full.indexOf("</main>")).match(/<footer[\s\S]*?<\/footer>/g) ?? []
  const dir = path.dirname(page).replaceAll("\\", "/")
  const targets = links(footers.join("")).map((h) => path.posix.join(dir, h)).sort().join()
  if (!full.includes("</main>") || footers.length !== 1 || targets !== "datenschutz.html,impressum.html,mein-weg/")
    problems.push("footer missing or wrong")
  // Home and Projekte describe the same three projects: titles must match.
  if (page === "projekte.html") {
    const titles = (file, tag) => [...readFileSync(path.join("content", file), "utf8").matchAll(new RegExp(`<${tag}>([^<]+)</${tag}>`, "g"))].map((m) => m[1])
    const home = titles("index.html", "h3")
    if (titles("projekte.html", "h2").join() !== home.join()) problems.push("project titles differ from Home")
  }
  if (problems.length) failed++
  console.log(page, problems.length ? problems.join("; ") : "ok")
}
process.exit(failed ? 1 : 0)
