// In one sitting, hands free. Count neighbours before and after the birds spread out.
export default async function ({ page, work, snap, size }) {
  const ask = (code) => work.evaluate(code);
  await work.waitForFunction(() => globalThis.film, undefined, { timeout: 60000 });
  page.setDefaultTimeout(60000);
  await ask("{ const real = requestAnimationFrame, now = performance.now(); globalThis.requestAnimationFrame = draw => real(() => draw(now)); }");
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    if (!what) return;
    await page.waitForTimeout(435);
    await snap(what);
  };
  const until = async (what, test, most = 40) => {
    for (let t = 0; t < most; t += 0.75) {
      if (await work.evaluate(test)) return;
      await run(0.75);
    }
    throw new Error(`${size}: this never came: ${what}. Act: ${await work.evaluate(() => film.state.act)}, line: ${await work.evaluate(() => document.getElementById("together-line").textContent)}`);
  };
  const line = (key) => 'document.querySelector("#together-line.shown")?.dataset.key === "' + key + '"';

  await until("the page", () => film.state.isReady);
  await run(1.5, "01-page");
  await until("a second line", line("share"));
  await run(1.5, "02-share");
  await until("the starlings", () => film.tears[2].open > 0.95);
  await run(3, "03-starlings");
  await until("the same observers", line("reach"));
  await run(2.1, "04-reach");
  await until("the fixed radius", () => film.birds.zone > 0.95);
  if (!(await ask(() => film.birds.sample.fixed.length === 7))) throw new Error("Seven neighbours within reach at first");
  await run(0.36, "05-radius");
  if (!(await ask(() => film.birds.sample.count === 7))) throw new Error("Initial seven missing in the frame");
  await until("the flock stretches", () => film.birds.stretch === 1);
  if (!(await ask(() => film.birds.sample.fixed.length === 2 && film.birds.sample.count === 2))) throw new Error("Two neighbours stay in range");
  await run(0.21, "06-two");
  await until("seven neighbours", () => film.birds.reach === 1);
  if (!(await ask(() => film.birds.sample.nearest.length === 7 && film.birds.sample.count === 7))) throw new Error("Seven neighbours in a bigger circle");
  await run(0.65, "07-seven");
  await until("the rule", line("better"));
  await run(0.85, "08-neighbours");
  if (!(await ask(() => film.birds.sample.nearest.slice().sort().join() === "0,1,2,3,4,5,6" && film.birds.sample.count === 7))) throw new Error("Hold the same seven");
  await until("the turn", line("turn"));
  // Verify the live flock in the camera, not just its simulated position.
  // Leave room for the subtitles at the foot of the image.
  for (let frame = 0; frame < 10; frame++) {
    await run(0.55, [1, 5, 9].includes(frame) ? "09-turn-" + frame : undefined);
    const visible = await ask(() => {
      const birds = film.worlds[2].parts[1];
      if (!birds.visible) return 0;
      const p = birds.geometry.attributes.place;
      let seen = 0;
      for (let i = 0; i < p.count; i++) {
        const { x, y } = film.onScreen(p.getX(i), p.getY(i), p.getZ(i));
        if (x > 0 && x < film.W && y > 0 && y < film.H * 0.83) seen++;
      }
      return seen / p.count;
    });
    console.log("in frame", frame, visible.toFixed(2));
    if (visible < 0.4) throw new Error("Lost sight of the flock during the turn");
  }
  await until("the rings", () => film.state.focus === 3);
  await run(1.7, "10-rings");
  await run(1.63, "10b-orbits");
  await until("the others", () => film.tears[4].open > 0.6);
  await run(0.5, "11-others");
  await until("the seed", () => film.tears[5].open > 0.9);
  await run(1.87, "12-all-open");
  await until("the turn of the page", () => film.state.isTurned);
  await run(2.26, "12b-passage");
  await run(1.73, "12c-margin");
  const edge = await ask(() => {
    const grid = film.sheet.geometry.attributes.position;
    return film.onScreen(0, grid.getY(grid.count - 1), 0).y / film.H;
  });
  if (edge < 1.03) throw new Error("The unprinted sheet ends inside the frame");
  await until("the question", () => film.state.act === "ask" && film.state.typed > 7);
  await run(0.85, "13-writing");
  await until("the wish", () => film.state.isWritten);
  if (!(await ask(() => film.state.answer === film.words.of("ask") && /Falke|falcon/.test(film.state.answer)))) throw new Error("Falcon question differs from the voice");
  await run(0.35, "14-wish");
  await until("the lines", line("line"));
  await run(2.5, "15-lines");
  await until("the mountain", () => film.mountain.rise.value > 0.6);
  await run(1, "16-rise");
  // The window must already be in front of us when its line is heard.
  for (const [i, key] of ["falcon", "canoe", "heartbeat", "aurora", null, "lighthouse"].entries()) {
    await until(key || "bottle", key ? line(key) : () => film.trip.climb > 4.77);
    const at = await ask(() => film.trip.climb);
    if (Math.abs(at - i - 1) > 0.31) throw new Error(key + " while looking at " + at);
    await run(1.13, (i + 17) + "-" + (key || "bottle"));
    if (!i) {
      await until("the link", line("link"));
      await run(1.75, "17-link");
    }
  }
  await until("the dark place", () => film.state.act === "dark");
  await run(0.64, "23-dark");
  await until("your question", line("yours"));
  await run(1.15, "24-yours");
  await until("the new light", () => film.mountain.star.value === 1);
  await run(2.64, "24b-what-if");
  await until("the end", () => film.state.isOver || film.words.isOver, 40);
  await run(1, "25-end");
  console.log(size + " in " + Math.round(await ask(() => film.time)) + " seconds");
  await work.click("#together-ask");
  await page.waitForTimeout(470);
  await snap("26-truth");
}
