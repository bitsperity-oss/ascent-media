import { cashbook, days, vault, workshops } from "../src/breaks/figures.js";

// The audience never has to press a button to move the story along.
export default async function ({ page, work, snap: take, size }) {
  const only = new RegExp(process.env.ONLY ?? "");
  const snap = (name, options) => (only.test(name) ? take(name, options) : undefined);
  await work.waitForFunction(() => globalThis.film?.to, null, { timeout: 60000 });
  const ask = (code) => work.evaluate(code);
  // Between the pictures the film stands still, however slowly this machine draws.
  await ask("{ const real = requestAnimationFrame, now = performance.now(); globalThis.requestAnimationFrame = draw => real(() => draw(now)); }");
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    if (!what || !only.test(what)) return;
    await page.waitForTimeout(700);
    // On a busy machine the words need longer to appear than the clock says.
    await work.waitForFunction(() => [...document.querySelectorAll(".name.shown, #together-line.shown")].every((one) => getComputedStyle(one).opacity > 0.98) && ![...document.querySelectorAll(".name:not(.shown)")].some((one) => getComputedStyle(one).opacity < 0.01), null, { timeout: 5000 }).catch(() => {});
    await snap(what);
  };
  const when = async (test, most = 60) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`${size}: this never came: ${test}. Act: ${await ask("film.act")}, line: ${await ask("film.line")}`);
  };
  const must = (isSo, what) => {
    if (!isSo) throw new Error(`${size}: ${what}`);
  };
  const act = (name, most) => when(`film.act === '${name}'`, most);
  const name = (text) => when(`[...document.querySelectorAll('.name')].some((one) => one.textContent.includes(film.words.of('${text}')))`);
  await ask(`film.sharpen(${size === "sharp" ? 2 : 1.4})`);
  if (size === "sharp") {
    // The picture for the preview: everybody flies, and the notes with them.
    await act("stepOne", 200);
    await when("film.eye.name === 'fly' && film.eye.k >= 1 && film.ride.speed > 0.8");
    await run(0.6);
    await ask("film.labels.clear()");
    return take("preview", { style: "#together-line, #together-steps, #together-sound { visibility: hidden !important }" });
  }
  const study = async (label, moment, picture, delay = 0.21) => {
    await act(label);
    await when("film.detail." + moment + " >= 0.995");
    await run(delay, picture);
  };
  await name("oldPrice");
  await run(0.58, "01a-before");
  await name("price");
  await run(1.05, "01b-eight");
  await study("yesterday", "sales", "02a-yesterday");
  await study("oven", "stove", "02b-oven");
  await study("oven", "flour", "02bb-more-flour", 0.08);
  await study("sold", "sales", "02c-unchanged-sales");
  await when("film.detail.purse > 0.26");
  await run(0.13, "02ca-to-the-basket");
  await study("sold", "fifth", "02d-five");
  // The old price is still present in the first few frames of the replay.
  await act("shock");
  await when("film.detail.demand > 0.99 && film.detail.purse < 0.01");
  await study("shock", "price", "02e-demand", 0.08);
  await study("turn", "sales", "02f-lower-sales");
  must(days.output.basket === days.demand.basket && days.output.sales === days.yesterday.sales, "Compare the same basket");
  await when("document.querySelector('[data-print=till]')?.style.opacity > 0.4");
  await run(0.05, "03-into-the-book");
  await study("cost", "due", "03a-due");
  await study("short", "first", "03b-first");
  await study("short", "short", "03c-short");
  must(cashbook(days.demand).missing * 2 === cashbook(days.demand).due, "Exactly half a payment is missing");
  await act("cancel");
  await name("missing");
  await run(0.94, "04-orders");
  await act("how");
  await run(1.4, "05-dark");
  await act("idea");
  await name("loan");
  await run(0.7, "06-a-loan");
  await name("claim");
  await name("balance");
  await run(1.81, "07-both-sides");
  const height = "film.ride.seats.reduce((sum, { at }) => sum + at.y / 12, 0)";
  await act("stepOne");
  await name("saw");
  await run(0.7, "08-mill");
  await name("sales");
  await run(0.65, "08a-customers");
  await when("film.eye.name === 'wide'");
  await run(1.9, "09-it-turns");
  await act("stepTwo");
  const flown = await ask(height);
  must(flown > 2.2, `the seats only fly at ${flown.toFixed(2)} m`);
  await when("film.flow.repay > 0");
  await name("balance");
  await run(1.6, "10-first-repayments");
  await name("claim");
  await when("film.ride.money < 12");
  await run(0.2, "11-repaid");
  await act("default");
  await name("bad");
  await run(0.65, "12-bank-loss");
  await act("crunch");
  must((await ask("film.ride.money")) <= 4, "there is still money in the wheel");
  await when("film.ride.speed < 0.01");
  must((await ask(height)) < flown - 0.6, "the seats have not come down");
  await run(1.4, "15-silence");
  await when("film.eye.name === 'hands' && film.eye.k >= 1");
  await run(0.3, "16-every-hand");
  await name("crunchName");
  await run(0.9, "17-crunch");
  await when("film.eye.name === 'shop' && film.eye.k >= 0.9");
  await run(0, "18-bread-nobody-buys");
  await name("closed");
  await run(0.6, "19-closed");
  await name("spiralName");
  await run(0.58, "19b-debt-deflation");
  await act("push");
  await name("newMoney");
  await run(0.92, "20-funds-and-debt");
  await name("loaves");
  must((await ask("film.show.loaves")) === 5, "Lending has changed the number of loaves");
  await run(0.45, "21-five");
  for (const i of [0, 1]) {
    const shops = workshops(i);
    must(shops[i].getsLathe && shops[1 - i].short === 25 && shops.every((a) => a.budget === 100), "Order of receipt in the village");
    must(workshops(i, true).every((a) => a.getsLathe), "Supply must matter");
  }
  await study("early", "friday", "23a-equal-pay");
  await study("late", "rise", "23b-a");
  await when("film.detail.flip > 0.3");
  await run(0.17, "23ba-trade-places");
  must(await ask("film.detail.flip > 0.3 && film.detail.flip < 0.75"), "Check the header while the receipts change hands");
  await study("result", "rise", "23c-b");
  must((await ask("film.detail.flip")) === 1, "The receipts did not move");
  await study("cantillon", "cantillon", "23d-effect");
  await study("reply", "available", "23g-supply");
  await when("document.querySelector('[data-print=beam]')?.style.opacity > 0.4");
  await run(0.05, "24-into-the-plans");
  await study("rate", "right", "24a-design");
  await study("beam", "trace", "24b-one-beam");
  must(await ask("film.detail.place === 0"), "The choice came before the shortage");
  await study("save", "place", "24c-if-the-shed-can-wait");
  must(await ask("film.detail.delay === 1"), "A second beam appeared without postponing the shed");
  await act("stone");
  await when("film.stone.uniforms.knock.value.w > 0.4");
  await run(0.1, "25-knock-full");
  await name("gold");
  await run(0.8, "26-gold");
  await when("film.eye.name === 'behind' && film.ride.money < 14");
  await run(0.2, "27-still-there");
  await act("stepThree");
  await name("whole");
  await run(0.8, "28-full-inside");
  await name("real");
  await run(0.72, "29-gold");
  await when("film.stone.uniforms.hollow.value > 0.86");
  await run(0.35, "30-many");
  must(await ask("film.coins.silver.slice(0, 70).every(n => n === 2)"), "The new gold must have the same appearance as the first coin");
  await when("film.stone.uniforms.open.value < 0.01");
  await run(0.1, "32-same-outside");
  await act("trust");
  await name("hollow");
  await run(0.3, "33-knock-hollow");
  await when("film.stone.uniforms.crack.value > 0.2");
  await run(0.4, "34-let-go");
  await when("film.stone.isBroken");
  await run(0.45, "35-breaks");
  await run(2, "36-empty");
  await study("vault", "ten", "36a-matched");
  await study("print", "extra", "36b-twice");
  await when("film.detail.exchange > 0.34");
  await run(0.04, "36ba-one-by-one");
  await study("eleven", "exchange", "36c-redeemed");
  await study("eleven", "eleventh", "36d-eleventh");
  must(vault(20, 10).left === 0 && vault(20, 11).refused === 1, "The eleventh note is the first unredeemed claim");
  must(await ask("!film.detail.seal && !film.detail.empty"), "Wait for the answer");
  await study("promise", "seal", "36da-seal");
  await study("promise", "empty", "36db-empty");
  await study("promise", "unpaid", "36dc-returned");
  must(vault(20, 11).open === 10, "The unpaid note still counts");
  await act("fault");
  await name("faultLabel");
  await run(1.07, "36e-suppose");
  await act("bitcoin");
  await name("million");
  await run(0.9, "37-one-rule");
  await name("checks");
  await run(1, "38-many-check");
  await name("oneMore");
  await run(0.4, "39-one-more");
  await name("refused");
  await run(0.5, "40-refused");
  await study("productivity", "distant", "40a-sharing");
  await study("share", "fifth", "41-five-at-the-end");
  await act("take");
  await name("tooLittle");
  await run(0.9, "42-first");
  await name("tooMuch");
  await run(1.4, "43-take-home");
  await act("next");
  await name("minutes");
  await run(0.9, "44-ten-minutes");
  await when("document.querySelector('#together-end')", 40);
  console.log(`${size}: the film took ${Math.round(await ask("film.time"))} s`);
  await run(1.5, "45-end");
  await work.locator("#together-ask").click();
  await run(0.4, "46-truth");
  // The film waits for the dialog's close event. Fast-forwarding the
  // clock before the browser delivers it can leave the end card waiting.
  await work.evaluate(async () => {
    const page = document.querySelector("#together-truth");
    if (!page.open) throw new Error("The notes did not open");
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("The notes did not close")), 5000);
      page.addEventListener("close", () => {
        clearTimeout(timer);
        resolve();
      }, { once: true });
      document.querySelector("#together-back").click();
    });
  });
  await when("film.words.isOver", 40);
}
