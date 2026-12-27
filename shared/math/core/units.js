import { Fraction } from "./numbers.js";
// Each scale converts to a base unit. Cubic centimetres, millilitres and litres share L³.
const scales = new Map();
for (const [label, dim, n, d] of [
  ["mm","L",1,1000], ["cm","L",1,100], ["dm","L",1,10], ["m","L",1], ["km","L",1000],
  ["ml","L³",1,1000000], ["cl","L³",1,100000], ["dl","L³",1,10000], ["l","L³",1,1000],
  ["s","T",1], ["min","T",60], ["h","T",3600], ["g","M",1,1000], ["kg","M",1], ["t","M",1000],
  ["ha","L²",10000], ["a","L²",100],
]) {
  const k = new Fraction(n,d);
  scales.set(label, [dim,k]);
  if (dim === "L") {
    scales.set(label+"²", ["L²",k.mul(k)]);
    scales.set(label+"³", ["L³",k.mul(k).mul(k)]);
  }
}
function unit(label) {
  const known = scales.get(label);
  if (!known) throw new RangeError("Unbekannte Einheit");
  return known;
}
export function convert(value, from, to) {
  const [dimension, scale] = unit(from), [target, by] = unit(to);
  if (dimension !== target) throw new RangeError("Verschiedene Größenarten");
  return Fraction.from(value).mul(scale).div(by);
}
