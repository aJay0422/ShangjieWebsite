const snapshot = document.querySelector(".snapshot");
const motion = matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
snapshot.addEventListener("pointermove", (event) => {
  if (!motion.matches || event.pointerType === "touch") return;
  const box = snapshot.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - .5;
  const y = (event.clientY - box.top) / box.height - .5;
  snapshot.style.setProperty("--rx", `${-y * 9}deg`);
  snapshot.style.setProperty("--ry", `${x * 9}deg`);
});
snapshot.addEventListener("pointerleave", () => {
  snapshot.style.removeProperty("--rx");
  snapshot.style.removeProperty("--ry");
});

const dialog = document.querySelector("dialog");
document.getElementById("wechat").addEventListener("click", (event) => {
  if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  dialog.showModal();
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

// Keep the current chapter marked even when the last section is short.
const links = [...document.querySelectorAll("nav a")];
const sections = links.map(link => document.querySelector(link.hash));
const header = document.querySelector("header");
let active;
function markChapter() {
  const line = header.offsetHeight + 48;
  const atEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
  const index = atEnd ? sections.length - 1 : sections.findLastIndex(section => section.getBoundingClientRect().top <= line);
  if (active === links[index]) return;
  active?.removeAttribute("aria-current");
  active = links[index];
  active?.setAttribute("aria-current", "location");
}
window.addEventListener("scroll", markChapter, { passive: true });
window.addEventListener("resize", markChapter);
window.addEventListener("load", markChapter);
markChapter();
