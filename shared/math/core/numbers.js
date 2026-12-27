// Rationals stay exact in measurements, labels and answer checks. Pixels are floats.
function integer(value) {
  if (typeof value === "bigint") return value;
  if (Number.isSafeInteger(value)) return BigInt(value);
  throw new TypeError("Ganze Zahl erwartet");
}

export function gcd(a, b) {
  a = integer(a);
  b = integer(b);
  while (b) [a, b] = [b, a % b];
  return a < 0n ? -a : a;
}

export class Fraction {
  constructor(numerator, denominator = 1) {
    const n = integer(numerator), d = integer(denominator);
    if (!d) throw new RangeError("Division durch null");
    const factor = gcd(n, d) * (d < 0n ? -1n : 1n);
    this.n = n / factor;
    this.d = d / factor;
    Object.freeze(this);
  }
  static from(x) {
    return x instanceof Fraction ? x : new Fraction(x);
  }
  static decimal(input) {
    const value = String(input).trim().replace("−", "-").replace(",", ".");
    if (value.length > 80 || !/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value)) {
      throw new TypeError("Zahl erwartet");
    }
    const digits = value.includes(".") ? value.length - value.indexOf(".") - 1 : 0;
    return new Fraction(BigInt(value.replace(".", "")), 10n ** BigInt(digits));
  }
  add(x) {
    const { n, d } = Fraction.from(x);
    return new Fraction(this.n * d + n * this.d, this.d * d);
  }
  sub(x) { return this.add(Fraction.from(x).mul(-1)); }
  mul(x) {
    const { n, d } = Fraction.from(x);
    return new Fraction(this.n * n, this.d * d);
  }
  div(x) {
    const { n, d } = Fraction.from(x);
    return new Fraction(this.n * d, this.d * n);
  }
  equals(x) {
    const { n, d } = Fraction.from(x);
    return this.n === n && this.d === d;
  }
  number() { return Number(this.n) / Number(this.d); }
  toString() { return String(this.n) + (this.d === 1n ? "" : "/" + this.d); }
}
export const clamp = (x, min = 0, max = 1) => Math.min(max, Math.max(min, x));
export const mix = (a, b, t) => a + (b - a) * t;
export function ease(t) {
  t = clamp(t);
  return t * t * (3 - 2 * t);
}
export function random(seed) {
  // A reproducible stream for textures and examples, independent of the frame rate.
  let s = seed >>> 0;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}
