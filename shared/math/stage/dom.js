export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "class") node.className = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else if (k === "text") node.textContent = v;
    else if (v !== undefined && v !== null) node.setAttribute(k, v);
  }
  node.append(...children);
  return node;
}

const shapes = {
  undo: "M8 4 3 9l5 5 M4 9h10a6 6 0 0 1 0 12h-2",
  redo: "m16 4 5 5-5 5 M20 9H10a6 6 0 0 0 0 12h2",
  reset: "M4 5v6h6 M4.5 10a8 8 0 1 1 1 7",
  sound: "M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6 M19 6q6 6 0 12",
  mute: "M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6",
  next: "M3 12h18 M14 5l7 7-7 7",
  plus: "M5 12h14 M12 5v14",
  minus: "M5 12h14",
  back: "M21 12H3m7-7-7 7 7 7",
  play: "M7 4v16l13-8z",
  pause: "M8 5v14M16 5v14",
  book: "M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14",
  check: "m4 12 5 5L20 6",
  close: "M5 5l14 14M19 5 5 19",
  theatre: "M2 5h20v14H2z M2 8h20 M2 16h20",
  loupe: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6",
  light: "M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z M10 21h4",
};
export function icon(name) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "icon");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", shapes[name]);
  svg.append(path);
  return svg;
}

export function button(text, click, glyph, style = "") {
  const b = el("button", { type: "button", class: style, onclick: click });
  if (glyph) b.append(icon(glyph));
  if (style.split(" ").includes("round")) {
    b.title = text;
    b.setAttribute("aria-label", text);
  } else b.append(text);
  return b;
}

export function announce(node, message) {
  node.textContent = "";
  requestAnimationFrame(() => { node.textContent = message; });
}
