import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert,snap,bounds,page}=ctx;
  const alt=()=>frame.locator(".illustration canvas").getAttribute("aria-label");
  await attempt(frame,{null:"less",other:"equal",side:"later"});
  assert.match(await alt(),/verdeckt/);
  assert.match(await frame.locator(".result.issue").innerText(),/verdeckt/);
  assert.doesNotMatch(await alt(),/27/);
  await page.emulateMedia({reducedMotion:"reduce"});
  await attempt(frame,{null:"all",other:"more",side:"upper"});
  assert.match(await alt(),/27/);
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await bounds();await snap("aufgedeckt");await proceed(frame);
  await worksheet(ctx,[{mistake:{result:"yes",meaning:"rate"},answer:{result:"keep",meaning:"unknown"}}]);
}
