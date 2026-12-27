// Color roles survive a scene change. A second visual channel (dash, glyph or label) is still required.
export const editions = {
  linen:   { paper:"#faf6e9", ink:"#153e33", mark:"#a54d23", other:"#245881", soft:"#d7e2cd", grid:"#143d351f", glow:"#f8d795" },
  tide:    { paper:"#e0f0eb", ink:"#143f46", mark:"#944125", other:"#135c7c", soft:"#bcdcd9", grid:"#1b605727", glow:"#f4ca83" },
  dusk:    { paper:"#193d3b", ink:"#fff5d8", mark:"#ffba73", other:"#89e1ee", soft:"#355750", grid:"#e9fcf62b", glow:"#c38c46" },
  clay:    { paper:"#f2dbc6", ink:"#482819", mark:"#84301d", other:"#214e5b", soft:"#e2b492", grid:"#7b3b1b2c", glow:"#f6c587" },
  night:   { paper:"#12283d", ink:"#fff8dd", mark:"#ffd080", other:"#94e7cf", soft:"#254461", grid:"#ecfffb25", glow:"#c59154" },
  meadow:  { paper:"#ebefd8", ink:"#173f2d", mark:"#8d3d1f", other:"#23597b", soft:"#cad9ae", grid:"#213c191f", glow:"#edd079" },
};
export function palette(name) {
  if(!Object.hasOwn(editions,name)) throw new RangeError("Unbekannte Szenerie "+name);
  return editions[name];
}
