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
  // Projection to binary64 is the last step. Large exact probabilities
  // can have a perfectly ordinary ratio even if both integers overflow.
  number() {
    const n = Number(this.n), d = Number(this.d);
    if (Number.isSafeInteger(n) && Number.isSafeInteger(d)) return n / d;
    const sign = this.n < 0n ? -1 : 1;
    const a = this.n < 0n ? -this.n : this.n, b = this.d;
    let e = a.toString(2).length - b.toString(2).length;
    if (e > 1024) return sign * Infinity;
    if (e < -1075) return sign * 0;
    // The bit lengths determine floor(log2(a/b)) to within one.
    if (e < 0 ? (a << BigInt(-e)) < b : a < (b << BigInt(e))) e--;
    if (e > 1023) return sign * Infinity;
    // Work in multiples of the last representable bit. The quantum stays
    // fixed below the smallest normal number. Round once, ties to even.
    const step = Math.max(-1074, e - 52);
    const top = step < 0 ? a << BigInt(-step) : a;
    const bottom = step > 0 ? b << BigInt(step) : b;
    let units = top / bottom;
    const twice = 2n * (top % bottom);
    if (twice > bottom || (twice === bottom && units % 2n)) units++;
    return sign * Number(units) * 2 ** step;
  }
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
