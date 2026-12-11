const copy = [...document.querySelectorAll("[data-copy]")];
const english = Object.fromEntries(copy.map(node => [node.dataset.copy, node.textContent]));
const langs = [...document.querySelectorAll("[data-lang]")];
const views = [...document.querySelectorAll("[data-view]")];
const nav = [...document.querySelectorAll("nav a")];
let language = new URLSearchParams(location.search).get("lang") === "pt" ? "pt" : "en";
function setLanguage(lang, save=false) {
  language = lang;
  const portuguese = lang === "pt";
  document.documentElement.lang = portuguese ? "pt-BR" : "en";
  for (const node of copy) node.textContent = (portuguese ? Portuguese : english)[node.dataset.copy];
  for (const button of langs) button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  document.querySelector("nav").setAttribute("aria-label", portuguese ? "Navegação principal" : "Main navigation");
  document.querySelector(".lang").setAttribute("aria-label", portuguese ? "Idioma" : "Language");
  if (save) { const url = new URL(location.href); if (portuguese) url.searchParams.set("lang","pt"); else url.searchParams.delete("lang"); history.replaceState(null,"",url); }
}
function showView(moveFocus=false) {
  const candidate = location.hash.substring(1);
  const route = views.some(view => view.dataset.view === candidate) ? candidate : "home";
  for (const section of views) section.hidden = section.dataset.view !== route;
  for (const link of nav) { if (link.hash === "#"+route) link.setAttribute("aria-current","page"); else link.removeAttribute("aria-current"); }
  if (moveFocus && candidate !== "main") { document.querySelector("main").focus({preventScroll:true}); window.scrollTo(0,0); }
}
for (const button of langs) button.addEventListener("click", () => setLanguage(button.dataset.lang,true));
window.addEventListener("hashchange", () => showView(true));
setLanguage(language);
showView();
