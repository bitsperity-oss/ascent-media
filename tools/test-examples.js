// The quantities in the narration, independent of the framing and the renderer.
// No network or browser. The tours additionally check when these changes appear.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { GRAIN_CM, PALM_RADIUS } from "../src/number/heap.js";
import { DRAWN, lettering, widthOf } from "../src/sand/letters.js";
import { SPOKEN as sand } from "../src/sand/spoken.js";
import { createSquare, EVENING, GOODS, nextHand, PEOPLE, SWAPS } from "../src/trade/model.js";
import { buys, foods, inBasket, letters, missingCents, oven, perLoaf, postage, prices, until } from "../src/hold/figures.js";
import { ALL, dayOf, issued, LAST, PERIOD, share, subsidy } from "../src/drop/clock.js";
import { converted, quoted, tag } from "../src/drop/price.js";
import { annual, books, periods } from "../src/drop/figures.js";
import { cashbook, change, days as breadDays, position, vault, workshops } from "../src/breaks/figures.js";
import { bakery, capacity, LOAF } from "../src/flash/loaf.js";
import { envelope, newBag, stamper } from "../src/hers/mint.js";
import { baskets, bitcoin, crossing, decade, dialMinutes, euros, purchase, saved, tools } from "../src/morning/measure.js";

// These scenes share a module that reads the motion preference at import.
// No drawing function is called here.
globalThis.matchMedia = () => ({ matches: false });
globalThis.location = { hash: "" };
const { permissions } = await import("../src/moonstone/permission.js");
const { ledgerExample } = await import("../src/seabed/currents.js");
const { paths } = await import("../src/rewrite/canopy.js");
const { flight } = await import("../src/hers/pieces.js");
const { cuttingPlan } = await import("../src/pencil/boards.js");
const { letteringAt, dissolve } = await import("../shared/together/dissolve.js");
const { submissions } = await import("../src/gravity/check.js");
const { posting, terms } = await import("../src/gravity/folio.js");
const { formation } = await import("../src/dont-read/neighbours.js");

const sum = list => list.reduce((a, b) => a + b, 0);
const tenth = n => Number(n.toFixed(1));

test("02 · the grains rest on a shallow palm through the change of scale", async () => {
  // hand.bin records the visible surface in thousandths of a centimetre.
  // heap.bin and the contact model both use one grain as the unit of length.
  const read = file => readFile(new URL(`../src/number/public/${file}.bin`, import.meta.url));
  const [hand, grains] = await Promise.all([read("hand"), read("heap")]);
  const floor = (x, z) => (x * x + z * z) / (2 * PALM_RADIUS);
  let samples = 0;
  for (let i = 0; i < hand.readUInt32LE(0); i++) {
    const start = 8 + 16 * i;
    const cm = offset => hand.readInt16LE(start + offset) / 1000;
    const x = cm(0), y = cm(2), z = cm(4);
    if (hand.readInt8(start + 7) <= 0 || Math.hypot(x, z) > 1.7) continue;
    assert(Math.abs(y) < 0.1, "the middle of the palm should rise by less than a millimetre");
    assert(Math.abs(y - GRAIN_CM * floor(x / GRAIN_CM, z / GRAIN_CM)) < 0.02, "skin and contact surface differ");
    samples++;
  }
  assert(samples > 0);
  assert.equal(grains.length, 4600 * 6);
  let lowest = Infinity;
  for (let i = 0; i < grains.length; i += 6) {
    const unit = offset => grains.readInt16LE(i + offset) / 512;
    lowest = Math.min(lowest, unit(2) - floor(unit(0), unit(4)));
  }
  assert(lowest > 0.3 && lowest < 0.6, "the bottom grains should touch the palm");
});

test("04 · the grant follows the client and the kind until Nora revokes it", () => {
  const post = { app: "chat", kind: 1, content: "Good morning, Ida." };
  const sale = { ...post, content: "I’m selling my workshop." };
  const client = permissions(post);
  const greeting = client.allows(post);
  assert(greeting);
  assert(client.allows(sale));
  assert(!client.allows({ ...post, app: "photos" }));
  assert(!client.allows({ ...post, kind: 7 }));
  client.revoke();
  assert(!client.allows(sale));
  assert(!client.allows(post));
  assert(greeting);
});

test("06 · both inscriptions and the final landscape use drawable strokes", () => {
  for (const { first_ } of Object.values(sand)) {
    assert(widthOf(first_) > 0);
    for (const lines of [lettering(first_, 0, 0, 1), DRAWN.photo(0, 0, 1)]) {
      assert(lines.length && lines.every(stroke => stroke.length >= 2 && stroke.flat().every(Number.isFinite)));
    }
  }
});

test("07 · one shell can buy bread, shoes and a fiddle in three successive trades", () => {
  const market = createSquare(EVENING);
  const total = market.grams();
  for (const [a, b] of SWAPS) assert(market.swap(a, b));
  assert(!market.fits(PEOPLE.indexOf("nora"), PEOPLE.indexOf("cobbler")));
  const chain = [];
  for (let n = 0; n < 5; n++) {
    const { from, to } = nextHand(market);
    chain.push([PEOPLE[from], PEOPLE[to], GOODS[market.holds[to]]]);
    assert(market.swap(from, to));
    assert.equal(market.grams(), total);
  }
  assert.deepEqual(chain, [
    ["child", "farmer", "hen"],
    ["farmer", "beekeeper", "honey"],
    ["beekeeper", "nora", "bread"],
    ["nora", "cobbler", "boots"],
    ["cobbler", "amara", "fiddle"],
  ]);
});

test("08 · a price increase and a loss in what the note buys have different denominators", () => {
  assert.deepEqual([letters(postage.first), letters(postage.later)], [19, 16]);
  assert.equal(missingCents, 285);
  assert.equal(postage.cents + missingCents, letters(postage.first) * postage.later);
  assert.equal(2002 + until, 2025);
  assert.equal(buys(0), 100);
  assert.equal(buys(until).toFixed(2), "64.07");
  assert.equal(tenth(100 * (prices.at(-1) / prices[2021 - 2002] - 1)), 18.2);
  assert.equal(tenth(100 * (foods[1] / foods[0] - 1)), 32.1);
  assert.deepEqual([oven.initial, oven.improved].map(n => [perLoaf(n), inBasket(n)]), [[10, 4], [8, 5]]);
});

test("09 · spending consumes the output, keeps the history and accounts for the fee", () => {
  const page = ledgerExample();
  const amount = page.balance;
  assert.equal(amount, 10000);
  assert(page.spend());
  assert.deepEqual([page.balance, page.fee], [6800, 200]);
  assert.equal(page.available.get("B:0"), 3000);
  assert.equal(sum([...page.available.values()]) + page.fee, amount);
  assert(!page.available.has("A:0"));
  assert(!page.spend());
  assert.deepEqual(page.history.map(row => row.outpoint), ["A:0", "B:0", "B:1"]);
});

test("10 · the payment can lose and regain a confirmation", () => {
  const branch = { select: 0, again: 0 };
  const views = paths(branch);
  assert.deepEqual([views.left, views.right], [1, 0]);
  branch.select = 1;
  assert.deepEqual([views.left, views.right], [0, 0]);
  branch.again = 1;
  assert.deepEqual([views.left, views.right], [1, 1]);
});

test("11 · a smaller inflow still fills the lake up to the final one-sat subsidy", () => {
  assert.equal(PERIOD, 210_000);
  assert.equal(LAST, 33);
  assert.equal(issued(0), 0n);
  assert.equal(subsidy(0), 5_000_000_000n);
  assert.equal(subsidy(4), 312_500_000n);
  for (let era = 1; era <= LAST; era++) {
    const height = era * PERIOD;
    const before = subsidy(era - 1);
    assert.equal(subsidy(era), before / 2n);
    assert.equal(issued(height) - issued(height - 1), before);
    assert.equal(issued(height + 1) - issued(height), subsidy(era));
    assert(share(era) > share(era - 1));
  }
  assert.equal(subsidy(LAST - 1), 1n);
  assert.equal(subsidy(LAST), 0n);
  assert.equal(ALL, 2_099_999_997_690_000n);
  assert.equal(issued(64 * PERIOD), ALL);
  assert(ALL <= BigInt(Number.MAX_SAFE_INTEGER));
  assert(share(LAST - 1 / PERIOD) < 1);
  assert.equal(share(LAST), 1);
  assert.equal(dayOf(LAST).getUTCFullYear(), 2140);
});

test("11 · the price tag changes its unit of account while the payment stays the same", () => {
  assert.deepEqual(tag, { euros: 3, satsPerEuro: 1000, flour: 500, labour: 1700, other: 800 });
  assert.equal(quoted, 3000);
  assert.equal(converted, quoted);
});

test("data appendix · same size sale, last price and average execution price", () => {
  assert.deepEqual(books.map(bids => bids.length), [3, 3]);
  assert.deepEqual(books.map(bids => bids.at(-1)), [98, 81]);
  assert.deepEqual(books.map(bids => tenth(sum(bids) / bids.length)), [99, 91.7]);
});

test("data appendix · a falling median is compatible with several rises", async () => {
  const csv = await readFile(new URL("../vision/Schwankungen.csv", import.meta.url), "utf8");
  const years = csv.trim().split(/\r?\n/).slice(1).map(row => row.split(",").map(Number));
  assert.deepEqual(years.map(row => row[2]), annual);
  assert.deepEqual(years.map(([year]) => year), Array.from({ length: 14 }, (_, i) => 2012 + i));
  assert.equal(sum(years.map(row => row[1])), 5114);
  const mid = start => annual.slice(start, start + 7).sort((a, b) => a - b)[3];
  assert.deepEqual([mid(0), mid(7)], [84.62, 64.63]);
  assert.deepEqual(annual.flatMap((v, i) => v > annual[i - 1] ? [2012 + i] : []), [2013, 2017, 2020, 2021, 2024]);
});

test("data appendix · annual figures and both seven-year samples agree with the 5,114 published daily returns", async () => {
  const csv = await readFile(new URL("../vision/Tagesbewegungen.csv", import.meta.url), "utf8");
  const daily = csv.trim().split(/\r?\n/).slice(1).map((row, i) => {
    const [day, rate, empty, prior] = row.split(",");
    assert.equal(day, new Date(Date.UTC(2012, 0, i + 1)).toISOString().slice(0, 10));
    assert.match(empty + prior, /^[01]{2}$/);
    const r = Number(rate);
    return { day, year: +day.slice(0, 4), r, active: empty + prior === "00", size: Math.abs(Math.expm1(r)) };
  });
  assert.equal(daily.length, 5114);
  const stdev = rows => {
    const mean = sum(rows.map(d => d.r)) / rows.length;
    return +(100 * Math.sqrt(365 * sum(rows.map(d => (d.r - mean) ** 2)) / (rows.length - 1))).toFixed(2);
  };
  annual.forEach((v, i) => assert.equal(stdev(daily.filter(d => d.year === 2012 + i)), v));
  const affected = daily.filter(d => !d.active);
  assert.deepEqual(affected.map(d => d.day), [6, 7, 8, 9].map(n => "2015-01-0" + n));
  assert.equal(stdev(daily.filter(d => d.year === 2015 && d.active)), 71.27);
  for (const [i, period] of periods.entries()) {
    const data = daily.filter(d => d.year >= period.year && d.year < period.year + 7);
    const moves = data.map(d => d.size);
    for (const [j, move] of moves.entries()) {
      // Only ties at the half basis point can be affected by float rounding.
      assert(Math.abs(period.days[j].size - move * 10000) <= .500000001, data[j].day);
    }
    const above = threshold => data.filter(d => d.size > threshold + 1e-12);
    assert.deepEqual([.05, .1, .15, .2].map(n => above(n).length), [[437,126,45,17], [269,43,6,1]][i]);
    assert.equal(above(.1).filter(d => d.active).length, period.jumps);
    assert.equal(+(100 * moves.sort((a, b) => a - b)[period.centre]).toFixed(2), period.median);
  }
});

test("data appendix · each day keeps its rank, the median has equal sides and exactly ten percent is excluded", () => {
  assert.deepEqual(periods.map(p => p.jumps), [126, 43]);
  assert.deepEqual(periods.map(p => p.median), [1.59, 1.42]);
  assert.deepEqual(periods.map(p => p.days.filter(d => d.size === 1000).length), [1, 0]);
  for (const { days, year, median, centre, jumps } of periods) {
    assert.equal(days.length, 2557);
    assert.equal(centre, 1278);
    const sorted = [...days].sort((a, b) => a.rank - b.rank);
    sorted.forEach(({ rank, size }, k) => {
      assert.equal(rank, k);
      assert(size >= 0 && (k === 0 || sorted[k - 1].size <= size));
      assert.equal(size > 1000, rank >= days.length - jumps);
    });
    assert.equal(sorted[centre].size / 100, median);
    for (let row = 0; row < 7; row++) {
      const expected = (Date.UTC(year + row + 1, 0) - Date.UTC(year + row, 0)) / 86400000;
      assert.deepEqual(days.filter(d => d.year === row).map(d => d.date), Array.from({ length: expected }, (_, i) => i));
    }
  }
});

test("12 · same price and purchasing power, different revenue and debt service", () => {
  const { yesterday, output, demand } = breadDays;
  assert.deepEqual(yesterday, { count: 100, price: 10, sales: 1000, basket: 4 });
  assert.deepEqual(output, { count: 125, price: 8, sales: 1000, basket: 5 });
  assert.deepEqual(demand, { count: 100, price: 8, sales: 800, basket: 5 });
  const a = cashbook(yesterday), b = cashbook(demand);
  assert.equal(a.fixed, b.fixed);
  assert.equal(a.due, b.due);
  assert.deepEqual([a.available, a.surplus, a.missing], [250, 150, 0]);
  assert.deepEqual([b.available, b.surplus, b.missing], [50, 0, 50]);
  assert.equal(b.due, 2 * b.missing);
  assert.equal(cashbook(demand, { due: 50 }).missing, 0);
});

test("12 · issuing ten more one-gram claims changes no metal", () => {
  assert.deepEqual(vault(10, 10), { notes: 10, grams: 10, paid: 10, left: 0, open: 0, refused: 0 });
  assert.equal(vault(20).left, vault(10).left);
  assert.deepEqual(vault(20, 11), { notes: 20, grams: 10, paid: 10, left: 0, open: 10, refused: 1 });
  for (let i = 0; i <= 20; i++) {
    const v = vault(20, i);
    assert.equal(v.left + v.paid, 10);
    assert.equal(v.open + v.paid, 20);
    assert.equal(v.paid + v.refused, i);
  }
});

test("12 · available cash, equity, M2 and order of payment answer separate questions", () => {
  const bank = position(), loss = position({ loans: 80 });
  assert.deepEqual([bank.short, bank.equity], [10, 10]);
  assert.deepEqual([loss.assets, loss.equity], [100, -10]);
  assert.deepEqual([tenth(change(2019, 2025)), tenth(change(2022, 2023))], [45.4, -2.6]);
  const winners = (...args) => workshops(...args).filter(w => w.getsLathe).map(w => w.id);
  assert.deepEqual(winners(0), [0]);
  assert.deepEqual(winners(1), [1]);
  assert.deepEqual(winners(1, true), [0, 1]);
});

test("13 · failed route returns the money, successful route pays two fees", () => {
  const { hands, deal, receipt, channel } = bakery();
  const { lock, steps, word } = deal;
  assert(channel[0] < LOAF);
  assert.deepEqual(steps.map(s => s.until), [120, 80, 40]);
  assert.deepEqual(receipt().amounts, [7, 6, 5]);
  const start = hands.all;
  for (const step of steps) assert(hands.lock(step, lock));
  for (const step of steps.toReversed()) assert(hands.giveBack(step));
  assert.equal(hands.all, start);
  assert.deepEqual(receipt().before, receipt().after);
  for (const step of steps) assert(hands.lock(step, lock));
  for (const step of steps.toReversed()) {
    assert(hands.open(step, word));
    assert(!hands.giveBack(step));
    assert(!hands.open(step, word));
  }
  assert.equal(hands.all, start);
  assert.deepEqual(receipt().delta, [-7, 1, 1, 5]);
  assert.deepEqual(receipt().after.map(sum), steps.map(() => capacity));
});

test("14 · a note crosses between the phones without obscuring either name or the heading", () => {
  // The press normalises the shorter edge to 800. Include near-square
  // views where the paper is widest relative to the space between names.
  for (let ratio = 300; ratio <= 1800; ratio += 10) {
    const w = Math.max(800, ratio), h = Math.max(800, 800 * 800 / ratio);
    const dx = Math.min(w * 0.248, 332), u = Math.min(w / 765, h / 918);
    for (let frame = 0; frame <= 200; frame++) {
      const t = frame / 200;
      const { height, size, angle } = flight(t, dx, u, h);
      const c = Math.cos(angle), s = Math.abs(Math.sin(angle));
      const top = 0.482 * h - height - (91 * c + 144 * s) * size;
      const halfWidth = (144 * c + 91 * s) * size;
      const fromPhone = 2 * dx * Math.min(t, 1 - t);
      assert(top > 0.115 * h + (w < 0.95 * h ? 55 : 44) * 0.63 + 8);
      if (fromPhone < halfWidth + 77 * u) assert(top > 0.482 * h - 129 * u + 5);
    }
  }
});

test("14 · a genuine slip can be spent only once, a fresh slip is usable", () => {
  const mint = stamper();
  const issue = newBag(), receive = newBag();
  const first = envelope(mint.K, issue);
  first.open(mint.press(first.outside));
  const [original] = issue.slips;
  const copy = { ...original };
  const next = envelope(mint.K, receive);
  next.open(mint.swap(original, next.outside));
  assert.equal(receive.size, 1);
  assert(mint.isMine(copy));
  assert(mint.isMine(receive.slips[0]));
  const last = envelope(mint.K, newBag());
  assert.equal(mint.swap(copy, last.outside), undefined);
  assert(mint.swap(receive.slips[0], last.outside));
});

test("12, 15, 18 · the old caption clears before another takes its place", () => {
  assert.deepEqual(letteringAt(0), [1, 0]);
  assert.deepEqual(letteringAt(0.25), [0.5, 0]);
  assert.deepEqual(letteringAt(0.5), [0, 0]);
  assert.deepEqual(letteringAt(0.75), [0, 0.5]);
  assert.deepEqual(letteringAt(1), [0, 1]);
  for (let i = 0; i <= 100; i++) {
    const [old, next] = letteringAt(i / 100);
    assert.ok(old >= 0 && next >= 0 && old * next === 0);
  }
});

test("12, 15, 18 · the cut keeps its duration, including the return to Ida’s clock", () => {
  const under = {}, above = { opacity(value) { this.value = value; } };
  for (const [seconds, reverse, settleFirst] of [[1.1, false, false], [0.59, false, false], [1.21, false, true], [1.42, true, true]]) {
    let count = 0;
    const film = {
      during(duration, paint) {
        assert.equal(duration, seconds);
        const frames = Math.round(duration * 25);
        for (let n = 0; n <= frames; n++) {
          const k = n / frames;
          paint(k);
          const fraction = reverse ? 1 - k : k;
          assert.equal(above.value, settleFirst ? above.ink : fraction * fraction * (3 - 2 * fraction));
          if (settleFirst && under.ink > 0) assert.equal(above.value, 0);
          assert.deepEqual([under.ink, above.ink], letteringAt(fraction));
          count++;
        }
      },
    };
    dissolve(film, under, above, seconds, { reverse, settleFirst });
    assert.equal(count, Math.round(seconds * 25) + 1);
    assert.deepEqual([under.ink, above.ink], reverse ? [1, 0] : [0, 1]);
  }
});

test("15 · the price of wood changes the incentive but not the physical yield", () => {
  const cheap = cuttingPlan(10), dear = cuttingPlan(18);
  for (const run of [cheap, dear]) {
    assert.equal(run.count / run.perLot, 40);
    assert.deepEqual([run.before, run.after, run.percent], [10, 8, 20]);
  }
  assert.deepEqual([cheap.net, dear.net], [-4, 12]);
});

test("16 · the brief asks about the flood and the agreement adds the terms", () => {
  for (const [language, water, price, deadline] of [
    ["de", "Hochwasser", "84.000 Sats", "21 Tage"],
    ["en", "flood", "84,000 sats", "21 days"],
  ]) {
    const brief = posting(language);
    assert(brief.includes(water));
    assert(!brief.includes(price));
    const agreement = terms(language);
    assert(agreement.startsWith(brief));
    assert(agreement.includes(price) && agreement.includes(deadline));
  }
});

test("16 · approval refers to the reviewed revision with the high-water mark", () => {
  const delivery = submissions();
  const [draft, update] = delivery.versions;
  assert(!delivery.ready(update));
  assert.throws(() => delivery.approve(draft));
  delivery.approve(update);
  assert(delivery.ready(update));
  assert(!delivery.ready(draft));
});

test("17 · a fixed radius loses five birds while the seven nearest remain in view", () => {
  assert.equal(formation(0, 0).count, 7);
  assert.equal(formation(1, 0).count, 2);
  for (let t = 0; t <= 20; t++) {
    const sample = formation(t / 20, 1, t);
    assert.equal(sample.count, 7);
    assert.deepEqual(sample.nearest, [0, 1, 2, 3, 4, 5, 6]);
  }
});

test("18 · hours for a new purchase and the hole in yesterday’s savings", () => {
  assert.deepEqual([tools.first.minutes, tools.dearer.minutes, tools.raise.minutes], [300, 375, 300]);
  assert.equal(purchase(100, tools.raise.wage).minutes, 60);
  assert.deepEqual([euros.short, bitcoin.short], [25, 0]);
  assert.deepEqual([euros.left, bitcoin.left], [0, 25]);
  assert.deepEqual([euros.minutes, bitcoin.minutes], [75, 0]);
  for (const route of [euros, bitcoin]) {
    assert.equal(route.initial, 100);
    assert.equal(route.price, 125);
    assert.equal(route.wage, 20);
    assert.equal(route.savings + route.minutes / 60 * route.wage, route.price + route.left);
    assert(route.minutes < dialMinutes);
  }
  assert.equal(saved, 75);
  assert.equal(purchase(125).minutes, bitcoin.minutes, "do not convert the €25 reserve into a second gain in time");
  assert.deepEqual([crossing(1).saved, crossing(10).saved], [39, 390]);
});

test("18 · real purchasing power uses a separate decade of USD prices", async () => {
  const csv = await readFile(new URL("../vision/Tagesbewegungen.csv", import.meta.url), "utf8");
  const series = csv.trim().split(/\r?\n/).slice(1).map(row => row.split(","))
    .filter(([day]) => day > decade.start.day && day <= decade.end.day);
  assert.equal(series.length, 3653);
  const multiple = Math.exp(series.reduce((a, [, change]) => a + Number(change), 0));
  assert(Math.abs(multiple * decade.start.usd - decade.end.usd) < .01);
  const { dollar, btc } = baskets();
  assert.equal((100 * dollar).toFixed(2), "72.99");
  assert.equal(btc.toFixed(2), "148.21");
});
