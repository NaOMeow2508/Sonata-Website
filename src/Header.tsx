import { useEffect, useRef, useState } from "react"

const nav = [
  ["index.html", "Startseite"],
  ["ueber-mich.html", "Über mich"],
  ["mein-weg/", "Mein Weg"],
  ["projekte.html", "Projekte"],
  ["writing.html", "Writing"],
  ["kontakt.html", "Kontakt"],
]

export function Header({ base = "", current }: { base?: string; current?: string }) {
  // Keep the static links usable until React can handle the menu button.
  const [open, setOpen] = useState<boolean | null>(null)
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    setOpen(document.querySelector("#navigation:focus-within") !== null)
  }, [])
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false)
        button.current?.focus()
      }
    }
    addEventListener("keydown", close)
    return () => removeEventListener("keydown", close)
  }, [open])
  return (
    <header className="header">
      <a className="brand" href={`${base}index.html`}>
        <img src={`${base}assets/sonata-logo.png`} alt="" width="56" height="56" />
        <span>
          Surprise from Sonata<small>Bildung · Gesellschaft · Neugier</small>
        </span>
      </a>
      <button ref={button} className="menu" type="button" hidden={open === null}
        aria-controls="navigation" aria-expanded={open ?? undefined} onClick={() => setOpen(!open)}>
        {open ? "Schließen" : "Menü"}
      </button>
      <nav className="nav" id="navigation" aria-label="Hauptnavigation">
        {nav.map(([href, label]) => (
          <a key={href} href={base + href} aria-current={label === current ? "page" : undefined}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}
