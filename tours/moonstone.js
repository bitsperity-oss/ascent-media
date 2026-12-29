// No choice is required. Verify both scopes with the actual signed posts.
export default async function ({ page, work, snap, size }) {
  await work.waitForFunction(() => globalThis.film, null, { timeout: 20000 });
  const ask = (code) => work.evaluate(code);
  const run = async (seconds, what) => {
    await work.evaluate((seconds) => film.run(seconds), seconds);
    await page.waitForTimeout(260);
    if (what) await snap(what);
  };
  const when = async (test, most = 60) => {
    if (!(await ask(`film.to(() => ${test}, ${most})`))) throw new Error(`This never came: ${test}. Act: ${await ask("film.act")}, line: ${await ask("film.line")}`);
    await page.waitForTimeout(260);
  };
  await ask("film.paused = true");
  await work.waitForFunction(() => film.S.isSigned, null, { timeout: 95000 });
  const says = (key) => 'document.querySelector("#together-line.shown")?.dataset.key === "' + key + '"';
  await ask(`film.sharpen(${size === "sharp" ? 2 : 1.4})`);
  await when("film.act === 'greeting' && document.querySelector('.account:not(.bad)')");
  // Measure the lit contour on the canvas itself. The two words are
  // a separate HTML layer, so a screenshot of that layer alone can pass
  // while a fingertip still runs through the letters.
  const room = async () => {
    const { gap, legroom } = await work.evaluate(() => {
      const title = document.querySelector(".ask.account").getBoundingClientRect();
      const line = document.querySelector("#together-line").getBoundingClientRect();
      const gl = document.querySelector("canvas").getContext("webgl2");
      film.stage.draw();
      const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
      const pixels = new Uint8Array(4 * w * h);
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
      let bottom = 0;
      for (let i = 0; i < pixels.length; i += 4) {
        if (Math.max(pixels[i], pixels[i + 1], pixels[i + 2]) > 40) {
          bottom = (h - Math.floor(i / (4 * w))) * innerHeight / h;
          break;
        }
      }
      if (!bottom) throw new Error("Missing hand at the opening");
      return { gap: title.top - bottom, legroom: line.top - title.bottom };
    });
    if (gap < 6 || legroom < 6) throw new Error("Allow space above and below the app name");
  };
  await run(0.55, "01-hello");
  await room();
  await when("document.querySelector('.ask.bad')");
  await run(1.2, "02-key-request");
  await room();
  await when("film.act === 'key'");
  await run(4, "03-stone");
  await when("document.querySelector('.ask.key')");
  await run(2.5, "04-your-key");
  await when("film.act === 'everybody' && film.S.others.length > 1 && film.S.others.every((one) => one.out < 0.02)");
  await run(1.5, "05-everybody");
  await when("film.act === 'steps' && film.asks !== 'hello' && document.querySelector('.sheet').style.opacity > 0.9");
  await run(0.3, "06-step-one");
  await when("film.asks === 'hello'");
  await run(1.2, "07-step-two");
  await when("document.querySelector('.sheet.signed') && film.S.chargeTo === 0 && +document.querySelector('.sheet').style.opacity > 0.98");
  await run(0.7, "08-step-three");
  await when(says("second"));
  // The app sends its second draft. Leave time to read it before the second seal.
  await run(1, "08-another-request");
  await when('document.querySelector("#together-line.shown[data-key=second] > span:nth-child(2):not([hidden])")');
  await run(0.65, "08-sale");
  await when(says("scope"));
  await run(4.5, "08-broad");
  await when(says("rewind"));
  await run(2.4, "09-rewind");
  if (!(await ask("film.decisions[0].join() === 'true,true' && film.decisions[1].length === 1"))) throw new Error("Early revocation");
  await when("film.act === 'box' && film.S.slab.sweep >= 1");
  await run(0.4, "10-app");
  await when("film.S.slab.changed >= 1");
  await run(0.5, "11-app-revoked");
  await when(says("denied"));
  await run(2.1, "12-same-request");
  if (!(await ask("film.decisions.flat().join() === 'true,true,true,false'"))) throw new Error("Wrong scope");
  if (!(await ask("Promise.all(film.events.slice(0, 2).map(film.keys.check)).then(v => v.every(Boolean))"))) throw new Error("Wrong signature");
  if (!(await ask("film.S.refused"))) throw new Error("Plumb signed a kind outside its permission");
  await when("film.act === 'crowd' && film.S.crowd.lit[7] > 0.9");
  await run(2, "13-hundred");
  await when(says("hundred"));
  await run(2, "14-signatures");
  await when("film.act === 'home'");
  await run(2.5, "15-take-home");
  await when("film.act === 'over' || film.words.isOver", 40);
  await run(0.5, "16-end");
}
