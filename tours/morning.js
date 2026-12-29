/**
 * Plays the last film. Nobody has to touch anything in it, so MOMENT=idle sees the same.
 * It throws when a line, a picture or a label never came.
 */
export default async function ({ page, work, snap, size }) {
  await work.waitForFunction(() => globalThis.stage, null, { timeout: 90000 });
  const must = (is, what) => {
    if (!is) throw new Error(`${size}: ${what}`);
  };
  const only = new RegExp(process.env.ONLY ?? "");
  // Freeze the wall clock while each camera position is examined.
  await work.evaluate("{ const real = requestAnimationFrame, now = performance.now(); globalThis.requestAnimationFrame = draw => real(() => draw(now)); }");
  const run = (seconds) => work.evaluate((s) => film.run(s, 1 / 20), seconds);
  const when = async (test, most, what) => {
    const ready = typeof test === "string" ? test : "(" + test + ")()";
    if (await work.evaluate(`(async () => {
      film.isBlind = true;
      try {
        for (let t = 0; t < ${most}; t += 0.1) {
          if (${ready}) return true;
          await film.run(0.1, 0.05);
        }
      } finally {
        film.isBlind = false;
      }
    })()`)) return;
    throw new Error(`${size}: this never came: ${what}. ${await work.evaluate(() => `${stage.state.act}, ${stage.state.beat}, line: ${document.querySelector("#together-line").textContent}`)}`);
  };
  const beat = (act, name) => `stage.state.act === "${act}" && stage.state.beat === "${name}"`;
  const act = (name) => `stage.state.act === "${name}"`;
  const shoot = async (name, after = 0) => {
    await run(after || 0.02);
    if (!only.test(name)) return;
    // What is written fades in by the clock on the wall, and that takes as long as the machine needs.
    await work.waitForFunction(() => [...document.querySelectorAll(".label:not(.gone), #sum:not(.gone), #sum:not(.gone) p.shown")].every((one) => getComputedStyle(one).opacity === "1"), null, { polling: 60, timeout: 9000 });
    await page.waitForTimeout(500);
    await snap(name);
  };
  must((await work.evaluate(() => stage.missing.length)) === 0, `the valley has changed, the daylight does not fit into it any more: ${await work.evaluate(() => stage.missing.join())}`);
  await work.evaluate((ratio) => film.sharpen(ratio), size === "sharp" ? 2 : 1);

  await when("film.bench?.hand === 300 && !film.bench.moving", 23, "five hours");
  await shoot("01-plane", 0.21);
  await when("film.bench.wage", 21, "twenty euros per hour");
  await shoot("02-price", 0.4);
  await when("film.bench.hand === 375 && !film.bench.moving", 21, "the higher price");
  await shoot("03-dearer", 0.45);
  await when("film.bench.case === 'raise' && film.bench.moving", 24, "return to five hours");
  await shoot("04-rewind", 0.51);
  await when("film.bench.hand === 300 && !film.bench.moving", 14, "new wage");
  await shoot("05-raise", 0.33);
  await when("film.bench.case === 'past'", 17, "old savings");
  await shoot("06-past", 0.62);
  await when(act("savings"), 26, "equal starting conditions");
  await shoot("06a-open-the-pair", 0.55);
  await shoot("07-two-clocks", 1.45);
  await when("film.clocks.short === 1", 23, "euros");
  await shoot("08-short", 0.15);
  await when("film.clocks.work === 1", 15, "extra work");
  await shoot("09-extra", 0.35);
  await when("film.clocks.drop > .16", 24, "the limited inflow");
  await shoot("10-drop", 0.39);
  await when("film.clocks.proceeds", 24, "after costs");
  await shoot("11-proceeds", 0.51);
  await when("film.clocks.covered === 1", 17, "nothing more to earn");
  await shoot("12-paid", 0.07);
  await when("film.clocks.reserve === 1", 14, "the reserve");
  await shoot("13-spare", 0.37);
  await when("film.clocks.delta === 1", 18, "seventy-five minutes");
  await shoot("14-choice", 0.65);
  must(await work.evaluate(() => {
    const { euros, bitcoin, saved } = film.clocks;
    return saved === 75 && bitcoin.left === 25 && bitcoin.minutes === 0 && euros.short === 25 &&
      [euros, bitcoin].every(p => p.wage === 20 && p.price === 125 && p.initial === 100);
  }), "the clocks must compare identical work, wages and prices");
  await when(act("gift"), 18, "a choice");
  await shoot("14a-return-to-the-bench", 0.65);
  await shoot("15-gift", 1.42);
  await when(act("plans"), 21, "the valley");
  await shoot("16-dawn", 3);
  await when(act("work"), 18, "the table");
  await shoot("17-plan", 5.84);
  await when("film.survey?.match > .7", 25, "the summer photograph");
  await shoot("18-mark", 0.11);
  await when("film.survey?.space === 1", 19, "room below the beams");
  must(await work.evaluate(() => film.survey.draw === 1), "the gap needs a flood level");
  await shoot("19-drawing", 0.4);
  await when(act("sunbreak"), 24, "the sun");
  await shoot("20-sun", 1.2);
  await shoot("21-all", 2.4);
  await when(act("bridge"), 24, "the bridge");
  await shoot("22-bridge", 1.6);
  await when(beat("bridge", "stands"), 24, "there it stands");
  await shoot("23-stands", 1);
  await when(beat("bridge", "people"), 24, "the lights were people");
  await shoot("24-people", 3.2);
  await when(act("nobody"), 24, "those who planned it");
  await shoot("25-two", 1.1);
  await when(beat("nobody", "brought"), 24, "those who came");
  await shoot("26-brought", 2.2);
  await when("film.walks?.earlier", 25, "one minute");
  await shoot("28a-crossing", 0.77);
  await when("film.walks?.trips === 1", 15, "ten journeys");
  await shoot("28b-count", 0.61);
  await when("film.walks.all === 1", 14, "maintenance");
  await shoot("28c-both-sides", 0.17);
  must(await work.evaluate(() => film.walks.ten.saved === 390 && film.walks.one.saved === 39 && film.walks.spot.walk === 1), "Nora’s minutes");
  await when(act("take"), 24, "Nora");
  await shoot("29-nora", 2.6);
  await when(beat("take", "seen"), 24, "she looks at you");
  await shoot("30-yours", 0.94);
  await when(act("returning"), 16, "the fork");
  await shoot("30a-fork", 3.09);
  await when("film.choice.turn === 1", 12, "she turns");
  await shoot("30b-long-way", 3.23);

  await when("stage.state.isOver", 24, "the last picture");
  await when(() => document.querySelector("#together-end"), 24, "the last page");
  // The reveal is queued on a real display frame, outside the film's simulated clock.
  await work.waitForFunction(() => document.querySelector("#together-end.shown"), null, { timeout: 9000 });
  await shoot("31-end", 3);
  const sun = await work.evaluate(() => ({ ...stage.sunAt(), W: innerWidth, H: innerHeight, night: getComputedStyle(document.querySelector("#together-night")).display }));
  must(Math.abs(sun.x / sun.W - 0.5) < 0.02 && Math.abs(sun.y / sun.H - 0.42) < 0.03, `the sun stands at ${(sun.x / sun.W).toFixed(3)}, ${(sun.y / sun.H).toFixed(3)} and not where the star stood`);
  must(sun.night === "none", "it gets dark at the end");
  must(await work.evaluate(() => document.querySelectorAll(".label").length === 0), "a label is left over");
  await when(() => /Once|Noch/.test([...document.querySelectorAll("#together-end button")].filter((one) => !one.hidden).map((one) => one.textContent).join()), 24, "once more");
  const long = await work.evaluate(() => film.time);
  must(long > 190 && long < 430, `it takes ${long.toFixed(0)} seconds`);
  console.log(`${size}: ${long.toFixed(0)} seconds`);
  await work.evaluate(() => document.querySelector("#together-ask").click());
  await page.waitForTimeout(300);
  must(await work.evaluate(() => document.querySelector("#together-truth").open), "the last page does not open");
  await shoot("32-truth");
}
