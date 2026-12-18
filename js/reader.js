// The original Notion block IDs also work as permanent chapter links.
const headings = [...document.querySelectorAll(".page-body h2[id]")];
const contents = document.getElementById("contents");
const details = contents.closest("details");
const compact = window.matchMedia("(max-width: 900px)");
const entries = headings.map(heading => {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = "#" + heading.id;

  // Keep typeset math in the two Flow Matching titles.
  const copy = heading.cloneNode(true);
  const number = copy.firstChild.textContent.match(/^([\d.]+)\.\s+/);
  if (number) {
    copy.firstChild.textContent = copy.firstChild.textContent.slice(number[0].length);
    link.dataset.number = number[1];
  }
  link.append(...copy.childNodes);
  item.append(link);
  contents.append(item);
  return link;
});

function setLayout() {
  details.open = !compact.matches;
}
setLayout();
compact.addEventListener("change", setLayout);
details.parentElement.hidden = !entries.length;
document.addEventListener("click", event => {
  if (compact.matches && !event.target.closest("summary")) details.open = false;
});
details.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    details.open = false;
    details.querySelector("summary").focus();
  }
});

const progress = document.getElementById("progress");
let current;
function updatePosition() {
  const distance = document.documentElement.scrollHeight - innerHeight;
  const fraction = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
  progress.style.transform = `scaleX(${fraction})`;
  const line = details.parentElement.getBoundingClientRect().top + 80;
  const index = fraction >= .999 ? headings.length - 1 :
    headings.findLastIndex(heading => heading.getBoundingClientRect().top <= line);
  if (current === entries[index]) return;
  current?.removeAttribute("aria-current");
  current = entries[index];
  if (!current) return;
  current.setAttribute("aria-current", "location");
  if (compact.matches || !details.open) return;
  const box = contents.getBoundingClientRect();
  const row = current.getBoundingClientRect();
  if (row.bottom > box.bottom || row.top < box.top) {
    contents.scrollTop += row.top - box.top - box.height / 3;
  }
}
window.addEventListener("scroll", updatePosition, { passive: true });
window.addEventListener("resize", updatePosition);
window.addEventListener("load", updatePosition);
updatePosition();

const position = STUDY_NOTES.findIndex(note =>
  new URL("../" + note.file, location.href).pathname === location.pathname
);
const pager = document.querySelector(".pager");
function addLink(note, rel, label) {
  if (!note) return;
  const link = document.createElement("a");
  link.href = "../" + note.file;
  link.rel = rel;
  const direction = document.createElement("span");
  direction.textContent = label;
  link.append(direction, note.title);
  pager.append(link);
}
if (position !== -1) {
  addLink(STUDY_NOTES[position - 1], "prev", "← Previous note");
  addLink(STUDY_NOTES[position + 1], "next", "Next note →");
}
