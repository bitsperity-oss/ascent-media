import { listening,orientation } from "./orientation.js";
import { connection } from "./host.js";
import { el, button } from "./dom.js";
import { paper } from "../material/fibre.js";
import { fern } from "../material/botany.js";

export function mount({ lead, layout = "", decoration = true }) {
  const root = document.querySelector("main");
  const { topic, number, total, kind } = root.dataset;
  const host = connection();
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  // All current editions are written in German, including in an English-language host.
  document.documentElement.lang = "de";
  paper();
  root.className = "stage " + layout;
  const brand = el("div", { class: "brand" }, el("span", { class: "summit", "aria-hidden": "true" }), "Ascent",
    el("span", { class: "brand-sub" }, "Mathematik"));
  const type = el("span", { class: "kind" }, kind);
  const position = el("span", { class: "position", "aria-label": "Werk "+number+" von "+total }, number+" / "+total);
  const meta = el("div", { class: "meta" }, el("span", {},topic), type, position);
  const head = el("header", {}, el("div", { class: "mast" }, brand,meta),
    el("h1", {}, document.title));
  const {sound,ear}=listening();
  const aim=orientation(root.dataset.intent);
  const utility=el("div",{class:"utility"},aim.recall,ear);
  head.firstChild.append(utility);
  head.append(aim.intent);
  if (lead) head.append(el("p", { class: "lead" },lead));
  const content = el("div", { class: "content" });
  const tools = el("div", { class: "controls" });
  const forward = button("Weiter", async () => {
    if (forward.disabled) return;
    forward.disabled = true;
    if (await host.finish()) {
      // 'ascent' is also present in the standalone preview, where no playlist takes over.
      forward.replaceChildren("Beendet", document.createTextNode(" ✓"));
    } else {
      forward.disabled = false;
      forward.replaceChildren("Erneut versuchen");
    }
  }, "next", "primary continue");
  const foot = el("footer", {}, tools, forward);
  root.append(head,content,foot);
  if (decoration) document.body.prepend(fern());
  return { root, head, content, tools, forward, foot, host, calm, sound, ear, aim };
}
