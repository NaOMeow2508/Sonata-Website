import { htmlToDOM } from "html-react-parser"
import writingPage from "../content/writing.html?raw"
import { Header } from "./Header"

import { Annotate } from "@/components/ui/annotate"
import { BookmarkRibbon } from "@/components/ui/bookmark"
import { Highlight } from "@/components/ui/highlight"
import { IndexCard } from "@/components/ui/index-card"
import { Notebook, NotebookPage, NotebookTitle } from "@/components/ui/notebook"
import { Paper } from "@/components/ui/paper"
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid"
import { Tape } from "@/components/ui/tape"

// Copy mirrors content/index.html; `npm run check` fails when they differ.
const projects = [
  {
    "href": "projekt-sonata.html",
    "number": "01",
    "verb": "Gestalten",
    "title": "Kleine Welten",
    "text": "Eine interaktive Lern-App, die Spracherwerb, Geschichten und gemeinsames Lernen für zugewanderte Mütter und ihre Kinder verbindet.",
    "status": "Online-Demo verfügbar",
    "cta": "Projekt entdecken",
    "demo": "https://app.sonalume.org/"
  },
  {
    "href": "projekt-bildungsmobilitaet.html",
    "number": "02",
    "verb": "Erforschen",
    "title": "Digitale Lernökologien",
    "text": "Wie digitale Technologien, soziale Beziehungen und alltägliche Lernräume zusammenwirken und Bildungswege mitgestalten.",
    "status": "Forschungsvorhaben",
    "cta": "Zum Forschungsvorhaben"
  },
  {
    "href": "projekt-schule.html",
    "number": "03",
    "verb": "Hinterfragen",
    "title": "Bildung und Gesellschaft",
    "text": "Über soziale Ungleichheit, gesellschaftliche Teilhabe und die Frage, wie Bildung bestehende Verhältnisse reproduziert oder verändern kann.",
    "status": "Bildungssoziologische Perspektiven",
    "cta": "Themen entdecken"
  }
]

// The preview is read from the Writing page, so an article is described in one place:
// mark its entry there with data-featured and it shows up here (at most three).
type Dom = ReturnType<typeof htmlToDOM>[number]
const kids = (n: Dom): Dom[] => ("children" in n ? (n.children as Dom[]) : [])
const all = (nodes: Dom[]): Dom[] => nodes.flatMap((n) => [n, ...all(kids(n))])
const text = (n?: Dom): string => (!n ? "" : n.type === "text" ? (n as { data: string }).data : kids(n).map(text).join(""))
const attr = (n: Dom) => ("attribs" in n ? (n.attribs as Record<string, string>) : {})

const featured = all(htmlToDOM(writingPage))
  .filter((n) => "data-featured" in attr(n))
  .slice(0, 3)
  .map((n) => {
    const part = (tag: string) => text(all(kids(n)).find((c) => "name" in c && c.name === tag)).replace(/\s+/g, " ").trim()
    const entry = { kind: attr(n)["data-kind"], href: attr(n).href, title: part("h3"), summary: part("p") }
    if (!Object.values(entry).every(Boolean)) throw new Error("incomplete data-featured entry in content/writing.html")
    return entry
  })

export function Home() {
  return (
    <>
      <a className="skip" href="#inhalt">Zum Inhalt</a>
      <div className="wrap">
        <Header current="Startseite" />
        <main id="inhalt">
          <Paper as="section" className="cover" tilt={false} seed="cover">
            <div>
              <p className="eyebrow">Persönliches Portfolio / Bildung &amp; Gesellschaft</p>
              <h1>
                Bildung verstehen.
                <br />
                Teilhabe gestalten.
                <br />
                <Annotate type="underline" color="yellow" animate delay={500} seed="neugier">
                  Neugierig bleiben.
                </Annotate>
              </h1>
              <p className="intro">
                Mit einem Hintergrund in Bildungswissenschaft und Soziologie beschäftige ich mich damit, wie digitale Lernumgebungen, gesellschaftliche Bedingungen und kreative Geschichten das Lernen und die Teilhabe von Menschen prägen.
              </p>
              <div className="actions">
                <a className="button" href="projekte.html">
                  Meine Projekte <span aria-hidden="true">↗︎</span>
                </a>
                <a className="text-link" href="ueber-mich.html">Mehr über mich</a>
              </div>
            </div>
            <Polaroid className="portrait" tilt={2.5} seed="sonata">
              <Tape className="portrait-tape" length={118} height={30} angle={-4} seed="t1" />
              <PolaroidImage>
                <img
                  className="unveil"
                  src="assets/sonata-logo.png"
                  width="1254"
                  height="1254"
                  alt="Sonata: eine blauäugige Katze auf einem offenen Buch, mit dem Schriftzug Sonata"
                />
              </PolaroidImage>
              <PolaroidCaption>Neugier beginnt im Kleinen.</PolaroidCaption>
              <span className="portrait-note">Sonata / Neugier &amp; Lernen</span>
            </Polaroid>
          </Paper>

          <ul className="band">
            {["Digitale Bildung","Bildungssoziologie","Migration & Teilhabe","Kreatives Schreiben"].map((t, i) => (
              <li key={t}>
                <Highlight tone={i % 2 ? "blue" : "yellow"} seed={t}>{t}</Highlight>
              </li>
            ))}
          </ul>

          <section className="section">
            <div className="section-head">
              <div>
                <p className="eyebrow">01 / Ausgewählte Vorhaben</p>
                <h2>Bildung gestalten, erforschen und hinterfragen.</h2>
              </div>
              <a className="text-link" href="projekte.html">Alle Projekte ansehen ↗︎</a>
            </div>
            <div className="cards">
              {projects.map((p, i) => (
                <div key={p.href} className="card-link">
                  <IndexCard as="article" className="card" seed={p.href} tilt={[-0.8, 0.6, -0.4][i]} flag={(["sky", "lemon", "tangerine"] as const)[i]}>
                    <span className="number">{p.number}</span>
                    <p className="eyebrow verb">{p.verb}</p>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    <div className="meta">
                      <p>{p.status}</p>
                      <a className="cta stretch" href={p.href}>{p.cta}&nbsp;↗︎</a>
                      {p.demo && <a className="cta demo" href={p.demo}>Demo ausprobieren ↗︎</a>}
                    </div>
                  </IndexCard>
                </div>
              ))}
            </div>
          </section>

          <Notebook as="section" className="journal" binding="spiral" rules="none" seed="journal">
            <NotebookPage>
              <div className="split">
                <div>
                  <p className="eyebrow">02 / Was mich antreibt</p>
                  <NotebookTitle>Forschung trifft auf Fantasie.</NotebookTitle>
                </div>
                <div>
                  <p>Mich beschäftigt die Frage, wie Bildung Menschen im Alltag erreichen kann – besonders dort, wo Zeit, Sprache oder gesellschaftliche Bedingungen den Zugang zum Lernen erschweren.</p>
                  <p>Aus solchen Fragen entstehen meine Projekte. Ich verbinde bildungswissenschaftliche und soziologische Perspektiven mit digitalen Lernkonzepten und der Freude am Geschichtenerzählen.</p>
                  <p>Mein Weg zur Erziehungswissenschaft war nicht ganz geradlinig. Manche Erfahrungen aus früheren Stationen prägen bis heute die Art, wie ich über Bildung und Geschichten nachdenke.</p>
                  <ul className="tags">
                    <li>Analytisches Denken</li>
                    <li>Pädagogische Konzeption</li>
                    <li>Kreatives Schreiben</li>
                  </ul>
                  <a className="text-link" href="mein-weg/">Meinen Weg entdecken ↗︎</a>
                </div>
              </div>
            </NotebookPage>
          </Notebook>

          <Paper as="section" className="leaf" tilt={false} seed="writing">
            <span className="holes" aria-hidden="true" />
            <Tape className="leaf-tape" length={104} height={26} angle={-3} seed="leaf" />
            <div className="section-head">
              <div>
                <p className="eyebrow">03 / Writing</p>
                <h2>Zwischen Gedanken und Geschichten.</h2>
              </div>
              <a className="text-link" href="writing.html">Alle Texte ansehen ↗︎</a>
            </div>
            <p className="intro">Manche Fragen führen zu einem Essay, andere zu einer Geschichte. Hier sammle ich Texte, in denen ich wissenschaftlichen Gedanken, gesellschaftlichen Beobachtungen und meiner Fantasie Raum gebe.</p>
            <ul className="toc">
              {featured.map((w) => (
                <li key={w.href}>
                  <span className="kind">{w.kind}</span>
                  <div>
                    <h3>{w.title}</h3>
                    <p>{w.summary}</p>
                    <a className="text-link" href={w.href} aria-label={`Weiterlesen: ${w.title}`}>Weiterlesen ↗︎</a>
                  </div>
                </li>
              ))}
            </ul>
          </Paper>

          <Paper as="section" className="letter split" tilt={false} seed="why">
            <BookmarkRibbon className="ribbon" tone="sky" seed="ribbon" />
            <div>
              <p className="eyebrow">04 / Eine kleine Begleiterin</p>
              <h2>Warum Sonata?</h2>
            </div>
            <div>
                  <p>Sonata ist meine Katze – und die namensgebende Begleiterin dieses Portfolios. In meinem Kinderbildungsprojekt wird sie zu einer besonderen magischen Katze, die Kinder auf ihren Entdeckungsreisen begleitet.</p>
                  <p>An ihrer Seite entdecken die Kinder unsichtbare Verbindungen zwischen Dingen, hören Alltagsgegenstände sprechen und lassen ihre Vorstellungen auf magische Weise sichtbar werden.</p>
                  <p>So wird Lernen zu einer gemeinsamen Reise voller Beobachtungen, Fantasie und Austausch. Sonata erinnert uns daran, die Welt immer wieder mit neuen Augen zu betrachten.</p>
                  <p>Neugierig bleiben – genau wie eine Katze.</p>
              <a className="text-link" href="kontakt.html">Lassen Sie uns ins Gespräch kommen ↗︎</a>
            </div>
          </Paper>
        </main>
        <footer className="footer">
          <span>Surprise from Sonata · Mit Neugier auf das Miteinander.</span>
          <div>
            <a href="mein-weg/">Mein Weg</a>
            <a href="impressum.html">Impressum</a>
            <a href="datenschutz.html">Datenschutzerklärung</a>
          </div>
        </footer>
      </div>
    </>
  )
}
