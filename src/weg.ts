// Port of website/assets/weg.js, run after React has mounted.
export function initWeg() {
  const contents = document.querySelector<HTMLDetailsElement>(".contents")!
  const line = document.querySelector<HTMLElement>(".reading-line")!
  const chapters = [...document.querySelectorAll("article h2")]
  const entries = contents.querySelectorAll("a")
  const wide = matchMedia("(min-width: 961px)")
  let current: Element | undefined

  const setLayout = () => {
    contents.open = wide.matches
  }
  const update = () => {
    const range = document.documentElement.scrollHeight - innerHeight
    line.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / range))})`
    const index = chapters.findLastIndex((h) => h.getBoundingClientRect().top <= innerHeight / 3)
    const next = entries[Math.max(0, index)]
    if (next !== current) {
      current?.removeAttribute("aria-current")
      next.setAttribute("aria-current", "location")
      current = next
    }
  }

  setLayout()
  wide.addEventListener("change", setLayout)
  addEventListener("scroll", update, { passive: true })
  addEventListener("resize", update)
  contents.addEventListener("toggle", update)
  update()
  return () => {
    wide.removeEventListener("change", setLayout)
    removeEventListener("scroll", update)
    removeEventListener("resize", update)
    contents.removeEventListener("toggle", update)
  }
}
