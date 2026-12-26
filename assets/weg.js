const contents = document.querySelector('.contents');
const wide = matchMedia('(min-width: 961px)');
function setContentsLayout() {
  contents.open = wide.matches;
}
setContentsLayout();
wide.addEventListener('change', setContentsLayout);

const line = document.querySelector('.reading-line');
const chapters = [...document.querySelectorAll('article h2')];
const entries = contents.querySelectorAll('a');
let current;
function updateReadingPosition() {
  const range = document.documentElement.scrollHeight - innerHeight;
  const fraction = Math.min(1, Math.max(0, scrollY / range));
  line.style.transform = 'scaleX(' + fraction + ')';
  const index = chapters.findLastIndex(heading => heading.getBoundingClientRect().top <= innerHeight / 3);
  const next = entries[Math.max(0, index)];
  if (next !== current) {
    current?.removeAttribute('aria-current');
    next.setAttribute('aria-current', 'location');
    current = next;
  }
}
addEventListener('scroll', updateReadingPosition, { passive: true });
addEventListener('resize', updateReadingPosition);
contents.addEventListener('toggle', updateReadingPosition);
updateReadingPosition();
