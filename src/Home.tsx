import { Header } from "./Header"

import { Annotate } from "@/components/ui/annotate"
import { BookmarkRibbon } from "@/components/ui/bookmark"
import { Highlight } from "@/components/ui/highlight"
import { IndexCard } from "@/components/ui/index-card"
import { Notebook, NotebookPage, NotebookTitle } from "@/components/ui/notebook"
import { Paper } from "@/components/ui/paper"
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid"
import { Tape } from "@/components/ui/tape"

// All copy is taken verbatim from website/index.html.
const projects = [
  {
    href: "projekt-sonata.html",
    number: "01",
    kind: "Kreatives Bildungskonzept",
    title: "Gemeinsam wachsen. Auf zwei Lernwegen.",
    text: "Ein duales Lern-App-Konzept mit einem inzwischen umgesetzten MVP für Mütter mit Migrationserfahrung und ihre Kinder.",
    status: "MVP in Entwicklung",
  },
  {
    href: "projekt-bildungsmobilitaet.html",
    number: "02",
    kind: "BILDUNGSWISSENSCHAFTLICHER SCHWERPUNKT",
    title: "Lernen in digitalen Ökosystemen.",
    text: "Wie digitale Technologien, soziale Beziehungen und alltägliche Lernräume zusammenwirken – und Bildungswege mitgestalten.",
    status: "Forschungsvorhaben",
  },
  {
    href: "projekt-schule.html",
    number: "03",
    kind: "Bildungssoziologische Forschung",
    title: "Schule, Zugehörigkeit und politische Subjekte.",
    text: "Ein Forschungsschwerpunkt zu sozialer Reproduktion und politischer Subjektbildung in der Schule.",
    status: "Forschungsschwerpunkt",
  },
]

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
                Mit einem Hintergrund in Bildungswissenschaft und Soziologie beschäftige ich mich mit Lernen, Migration und gesellschaftlicher Teilhabe – forschend und mit Freude an kreativen Bildungsideen.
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
            {["Bildungswissenschaft", "Soziologie", "Migration & Teilhabe", "Kreative Lernkonzepte"].map((t, i) => (
              <li key={t}>
                <Highlight tone={i % 2 ? "blue" : "yellow"} seed={t}>{t}</Highlight>
              </li>
            ))}
          </ul>

          <section className="section">
            <div className="section-head">
              <div>
                <p className="eyebrow">01 / Ausgewählte Vorhaben</p>
                <h2>Drei Perspektiven auf Bildung.</h2>
              </div>
              <a className="text-link" href="projekte.html">Alle Projekte ansehen ↗︎</a>
            </div>
            <div className="cards">
              {projects.map((p, i) => (
                <a key={p.href} className="card-link" href={p.href}>
                  <IndexCard className="card" seed={p.href} tilt={[-0.8, 0.6, -0.4][i]} flag={(["sky", "lemon", "tangerine"] as const)[i]}>
                    <span className="number">{p.number}</span>
                    <p className="eyebrow">{p.kind}</p>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    <p className="meta">
                      {p.status}
                      <span>Projekt entdecken ↗︎</span>
                    </p>
                  </IndexCard>
                </a>
              ))}
            </div>
          </section>

          <Notebook as="section" className="journal" binding="spiral" rules="none" seed="journal">
            <NotebookPage>
              <div className="split">
                <div>
                  <p className="eyebrow">02 / Was mich antreibt</p>
                  <NotebookTitle>Forschung trifft auf Vorstellungskraft.</NotebookTitle>
                </div>
                <div>
                  <p>Bildung findet nicht nur im Klassenzimmer statt. Sie entsteht im Zusammenspiel von Menschen, sozialen Beziehungen, gesellschaftlichen Strukturen und alltäglichen Erfahrungen.</p>
                  <p>Mich interessiert, wie Lernumgebungen Bildungswege prägen, welche Bedingungen Teilhabe ermöglichen und wo neue Barrieren entstehen.</p>
                  <p>Besonders reizt mich die Frage, wie sich wissenschaftliche Erkenntnisse in kreative, lebensnahe Bildungskonzepte übersetzen lassen.</p>
                  <ul className="tags">
                    <li>Analytische Perspektive</li>
                    <li>Pädagogische Konzeption</li>
                    <li>Interkulturelle Fragestellungen</li>
                  </ul>
                </div>
              </div>
            </NotebookPage>
          </Notebook>

          <Paper as="section" className="letter split" tilt={false} seed="why">
            <BookmarkRibbon className="ribbon" tone="sky" seed="ribbon" />
            <div>
              <p className="eyebrow">03 / Eine kleine Begleiterin</p>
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
