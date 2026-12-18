document.getElementById("year").textContent = new Date().getFullYear();

const theme = document.getElementById("theme");
const root = document.documentElement;
theme.hidden = false;
theme.setAttribute("aria-pressed", root.dataset.theme === "dark");
theme.addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  root.dataset.theme = dark ? "dark" : "light";
  theme.setAttribute("aria-pressed", dark);
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {
    // The switch also works when storage is unavailable.
  }
});
