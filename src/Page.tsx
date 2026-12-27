// Every page except Home is built from the original HTML in content/, so no text is retyped.
// Elements are swapped for Looseleaf components by their existing class names.
import parse, { attributesToProps, domToReact, type DOMNode, type Element, type HTMLReactParserOptions } from "html-react-parser"
import { useEffect } from "react"

import { BookmarkRibbon } from "@/components/ui/bookmark"
import { IndexCard } from "@/components/ui/index-card"
import { Notebook, NotebookPage } from "@/components/ui/notebook"
import { Paper } from "@/components/ui/paper"
import { Polaroid, PolaroidImage } from "@/components/ui/polaroid"
import { Tape } from "@/components/ui/tape"

import { Header } from "./Header"
import { initWeg } from "./weg"

const flags = ["sky", "lemon", "tangerine"] as const

function options(base: string, current?: string): HTMLReactParserOptions {
  let cards = 0
  let projects = 0
  const self: HTMLReactParserOptions = {
    replace(domNode) {
      if (domNode.type !== "tag") return
      const el = domNode as Element
      const has = (name: string) => (el.attribs.class ?? "").split(/\s+/).includes(name)
      const childHas = (name: string) => el.children.some((c) => c.type === "tag" && (c as Element).attribs.class?.includes(name))
      const kids = () => domToReact(el.children as DOMNode[], self)
      const props = () => attributesToProps(el.attribs) as { className?: string; id?: string }
      const sheet = (extra: string, tape = false) => (
        <Paper {...props()} as={el.name as "div"} className={`${el.attribs.class ?? ""} ${extra}`} tilt={false} tape={tape ? "corner" : false} seed={`${extra}-${cards++}`}>
          {kids()}
        </Paper>
      )

      if (has("header")) return <Header base={base} current={current} />
      if (has("page-hero")) return sheet("cover-page")
      if (has("research")) {
        return (
          <Paper {...props()} className={`${el.attribs.class} slip`} tilt={false} fastener="clip" seed="research">
            {kids()}
          </Paper>
        )
      }
      if (has("contact-card")) return sheet("pinned", true)
      if (has("concept-placeholder")) return sheet("slip", true)
      if (has("note") || has("concept-example")) return sheet("slip")
      if (has("detail-content") || has("prose")) return sheet("manuscript")
      if (has("project-list")) return <div className="cards rows">{kids()}</div>
      if (el.name === "a" && has("project")) {
        const i = projects++
        return (
          <a className="card-link" href={el.attribs.href}>
            <IndexCard className="card" seed={el.attribs.href} tilt={[-0.5, 0.4, -0.3][i % 3]} flag={flags[i % 3]}>
              {kids()}
            </IndexCard>
          </a>
        )
      }
      if (has("learning-card")) {
        return (
          <IndexCard as="article" className="card learning-card" tilt={false} seed={`learn-${cards++}`}>
            {kids()}
          </IndexCard>
        )
      }
      if (childHas("writing-row") || (has("soft") && !has("actions")) || el.name === "article") {
        if (el.name === "article" && el.attribs.class) return
        // Paper also emits a tile element beside itself; the div keeps grid parents to one cell.
        return (
          <div>
            <Notebook as={el.name as "section"} className={`journal ${el.attribs.class ?? ""}`} rules="none" seed={`journal-${cards++}`} tilt={false}>
              {el.name === "article" ? <BookmarkRibbon className="ribbon" tone="sky" seed="weg" /> : null}
              <NotebookPage>{kids()}</NotebookPage>
            </Notebook>
          </div>
        )
      }
      if (has("companion-figure")) {
        const [img, caption] = el.children.filter((c) => c.type === "tag") as Element[]
        return (
          <Polaroid className="companion-figure" tilt={-2} seed="companion">
            <Tape className="companion-tape" length={70} height={22} angle={-5} seed="companion-tape" />
            <PolaroidImage>{domToReact([img] as DOMNode[], self)}</PolaroidImage>
            {caption ? domToReact([caption] as DOMNode[], self) : null}
          </Polaroid>
        )
      }
    },
  }
  return self
}

export function Page({ html, base }: { html: string; base: string }) {
  const current = html.match(/aria-current="page">([^<]+)</)?.[1]
  const wrap = html.slice(html.indexOf('<div class="wrap">') + '<div class="wrap">'.length, html.lastIndexOf("</div>"))
  const weg = html.includes("weg-layout")
  useEffect(() => (weg ? initWeg() : undefined), [weg])
  return (
    <>
      <a className="skip" href="#inhalt">Zum Inhalt</a>
      <div className="wrap">{parse(wrap, options(base, current))}</div>
    </>
  )
}
