// A deliberately small school algebra grammar. No dynamic code and no sampling for equivalence.
// Coefficients from the constant term up, with trailing zeros removed. One variable at a time.
import { Fraction } from "./numbers.js";
const ZERO = new Fraction(0), ONE = new Fraction(1);
const superscript = "⁰¹²³⁴⁵⁶⁷⁸⁹";

export class OutsideGrammar extends Error {}
function limit(p) {
  while (p.length > 1 && p.at(-1).equals(0)) p.pop();
  if (p.length > 13 || p.some(x => x.n.toString().length > 150 || x.d.toString().length > 150)) {
    throw new OutsideGrammar("Dieser Term ist zu groß für die automatische Prüfung.");
  }
  return p;
}
function add(a, b) {
  return limit(Array.from({ length: Math.max(a.length, b.length) },
    (_, i) => (a[i] ?? ZERO).add(b[i] ?? ZERO)));
}
function multiply(a, b) {
  const product = Array(a.length + b.length - 1).fill(ZERO);
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) product[i+j] = product[i+j].add(a[i].mul(b[j]));
  }
  return limit(product);
}

export function polynomial(raw, variable = "") {
  const text = raw.trim();
  if (text.length > 160) throw new OutsideGrammar("Bitte kürze die Eingabe.");
  const tokens = text.replaceAll("−", "-").replace(/[·⋅×]/g, "*").replace(/[÷:]/g, "/")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, n => "^" + [...n].map(c => superscript.indexOf(c)).join(""))
    .match(/\d+(?:[.,]\d+)?|[.,]\d+|[^\s]/gu) ?? [];
  if (!tokens.length) throw new SyntaxError("Das Feld ist noch leer.");
  let i = 0;
  const at = token => tokens[i] === token;
  const take = token => at(token) && (++i > 0);
  function atom() {
    if (take("(")) {
      const result = sum();
      if (!take(")")) throw new SyntaxError("Eine schließende Klammer fehlt.");
      return result;
    }
    if (variable && take(variable)) return [ZERO, ONE];
    if (/^[0-9.,]/.test(tokens[i])) return [Fraction.decimal(tokens[i++])];
    if (tokens[i] && /[\p{Letter}√π]/u.test(tokens[i])) {
      throw new OutsideGrammar(variable ? "Verwende hier nur die Variable " + variable + "." : "Bitte eine Zahl eingeben.");
    }
    throw new SyntaxError("Prüfe Zahlen, Klammern und Rechenzeichen.");
  }
  function factor() {
    if (take("-")) return factor().map(c => c.mul(-1));
    if (take("+")) return factor();
    const base = atom();
    if (!take("^")) return base;
    if (!/^\d+$/.test(tokens[i]) || Number(tokens[i]) > 12) throw new OutsideGrammar("Dieser Exponent braucht eine eigene Prüfung.");
    const power = Number(tokens[i++]);
    if (power === 0 && (base.length !== 1 || base[0].equals(0))) throw new OutsideGrammar("Prüfe den Definitionsbereich der nullten Potenz.");
    let result = [ONE];
    for (let k = 0; k < power; k++) result = multiply(result, base);
    return result;
  }
  function product() {
    let a = factor();
    while (i < tokens.length) {
      if (take("/")) {
        const d = factor();
        if (d.length !== 1) throw new OutsideGrammar("Eine Variable im Nenner erfordert eine Prüfung des Definitionsbereichs.");
        if (d[0].equals(0)) throw new RangeError("Division durch null ist nicht definiert.");
        if (at("(") || at(variable)) throw new SyntaxError("Setze Klammern oder einen Malpunkt nach dem Bruch.");
        a = limit(a.map(x => x.div(d[0])));
      } else if (take("*") || at("(") || at(variable)) a = multiply(a, factor());
      else break;
    }
    return a;
  }
  function sum() {
    let a = product();
    while (at("+") || at("-")) {
      const sign = tokens[i++] === "+" ? 1 : -1;
      a = add(a, product().map(c => c.mul(sign)));
    }
    return a;
  }
  const p = sum();
  if (i !== tokens.length) throw new SyntaxError("Bitte nur den gesuchten Ausdruck eintragen.");
  return p;
}

export function valueOfTerm(p, x) {
  return p.reduceRight((y, c) => y.mul(x).add(c), ZERO);
}

export function equivalent(raw, expected, variable) {
  const a = polynomial(raw, variable), b = polynomial(expected, variable);
  return a.length === b.length && a.every((x, i) => x.equals(b[i]));
}
