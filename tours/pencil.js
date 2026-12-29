/**
 * Follow the market automatically, verify the cutting plans and visit both riverbanks.
 * ONLY=05,12 takes just those pictures.
 */
export default async function ({ page, work, snap, size }) {
  const only = process.env.ONLY?.split(",");
  const ask = (code) => work.evaluate(code);
  await work.waitForFunction(() => globalThis.film, undefined, { timeout: 30_000 });
  // From here on only the tour moves the film: its own beat asks for the time, all others do not.
  await ask("{ const real = requestAnimationFrame, now = performance.now(); globalThis.requestAnimationFrame = draw => real(() => draw(now)); }");
  await work.waitForFunction(() => film.isReady(), undefined, { timeout: 90_000, polling: 200 });
  await ask("film.tier(0)");
  await ask(`film.sharpen(${size === "sharp" ? 2 : size === "desktop" ? 1.25 : 1.5})`);
  const run = async (seconds, what) => {
    if (!(await ask(`film.to(() => false, ${seconds})`)) && (!what || (only && !only.includes(what.slice(0, 2))))) return;
    await ask("film.run(0.03)");
    await page.waitForTimeout(700);
    await snap(what);
  };
  const when = async (test, most = 60) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`${size}: this never came: ${test}. Act: ${await ask("film.act")}, line: ${await ask("film.line")}`);
  };
  const tags = (text) => `[...document.querySelectorAll('p.tag')].some((one) => one.textContent.includes(${text}))`;
  const word = (path) => ask(`JSON.stringify(film.words.of("${path}"))`);

  await when("film.act === 'pencil'");
  await run(3.2, "01-pencil");
  await when("document.querySelector('.tag.village.shown canvas')");
  const place = await work.locator(".tag.village.shown span").boundingBox();
  const view = page.viewportSize();
  if (!place || place.x < 0 || place.x + place.width > view.width || place.y + place.height > view.height * .8) {
    throw new Error("The village has to stay in shot, clear of the captions. " + JSON.stringify(place));
  }
  await run(2.6, "01-village");
  await when("film.pencil.pull > 0.98");
  await run(0.5, "02-in-it");
  await when("film.act === 'apart'");
  await run(1.9, "03-five-parts");
  await when(tags(await word("feller")));
  await run(1.1, "04-lumberjack");
  await when(tags(await word("miner")));
  await run(1.1, "05-miner");
  await when(tags(await word("gluemaker")));
  await run(1.1, "06-glue");
  await when(tags(await word("coffee")));
  await run(1.4, "07-coffee");
  await when("film.act === 'grow' && film.nodes.every((one) => one.goal === 1)");
  await run(1.2, "08-thousands");
  await when(tags(await word("boss")));
  await run(1.6, "09-the-boss");
  await when(tags(await word("noBoss")));
  await run(0.9, "10-nobody");
  await when("film.act === 'piece' && film.cast.pencilmaker.p > 0.95");
  await run(2, "11-one-piece");
  await when(tags(await word("mine")));
  await run(0.66, "12-supply");
  await when("film.act === 'scarce' && film.shop.isClosed");
  await run(1.6, "13-closed");
  await when("film.shop.price > 1.7");
  await run(0.9, "14-dearer");
  await when("film.cast.hers.share < 1");
  await run(1.2, "15-uses-less");
  await when(tags(`${await word("other")}[1]`));
  await run(1.1, "16-another-mine");
  await when("film.act === 'falls' && film.shop.way < 0");
  await run(1.2, "17-falls-again");
  await when("film.shop.price < 1.42");
  await run(0.3, "18-all-three");
  await when("film.act === 'message'");
  await run(1.2, "19-message");
  await when("film.act === 'rise'");
  await run(1.7, "20-goes-out");
  await when("film.act === 'globe'");
  await run(1, "21-globe");
  await when("film.act === 'fall'");
  await run(6.2, "22-falls-together");
  await when("film.mill?.output === 1");
  await run(0.22, "22a-thousand");
  await when("film.mill.recut === 1");
  await run(0.41, "22b-same-output");
  await when("film.act === 'cost' && film.mill.gain === 1");
  await run(0.1, "22c-before");
  await when("film.act === 'storm' && film.mill.ask === 1");
  await run(0.22, "22d-storm");
  await when("film.act === 'yield' && film.mill.saving > 0.25");
  await run(0.13, "22da-make-room");
  await when("film.mill.percent > 0.25");
  await run(0.13, "22db-two-answers");
  await when("film.act === 'yield' && film.mill.percent === 1");
  if (!(await ask(`(() => {
    const { before, after } = film.mill;
    return before.count === 1000 && before.count === after.count && before.after === 8 &&
      before.net === -4 && after.net === 12 && after.saved === 36 && after.percent === 20;
  })()`))) throw new Error("Changing the cut must preserve output and save two boards");
  await run(0.21, "22e-after");
  await when("film.mill.receipt === 1 && film.mill.plume === 1");
  await run(0.18, "22f-downstream");
  await when("film.mill.post === 1");
  await run(0.33, "22g-village");
  await when("film.mill.link === 1");
  await run(0.28, "22h-reference");
  await when("film.mill.reply === 1");
  if (!(await ask("film.mill.clean === 0 && film.mill.filter === 0"))) throw new Error("A promise cannot purify water");
  await run(0.29, "22i-promise");
  await when("film.mill.clean === 1");
  if (!(await ask("film.mill.possible === 1 && film.mill.status === 0"))) throw new Error("A possible outcome must be labelled");
  await run(0.49, "22j-simulation");
  await when("film.mill.status === 1");
  if (!(await ask("film.mill.clean === 0 && film.mill.filter === 0 && film.mill.plume === 1 && film.mill.possible === 0"))) throw new Error("No measurements have arrived yet");
  await run(0.9, "22k-pending");
  await when("film.act === 'take'");
  await run(3, "23-take-home");
  await when("film.act === 'draw'");
  await run(4.6, "24-idea");
  await when("film.act === 'end'");
  await run(1.8, "25-bridge");
  await when("film.isOver", 40);
  await run(0.2, "26-end");
  await work.click("#together-ask");
  await run(0.3, "27-truth");
  console.log(size, "the film takes", Math.round(await ask("film.time")), "seconds");
}
