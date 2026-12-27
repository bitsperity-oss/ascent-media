import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({assert,frame,snap,bounds}){
  const cell=frame.getByLabel("Formel in B3",{exact:true});
  async function copy(s){
    await cell.fill(s);
    await frame.getByRole("button",{name:"Nach unten ausfüllen"}).click();
  }
  async function mark(i){await frame.locator(".copy td button").nth(i).click();}
  await copy("=B$2+16");
  assert.match(await frame.locator(".copy-note").innerText(),/Zeilennummer/);
  await copy("=B2+16");await mark(4);
  await attempt(frame,{origin:"second"});
  assert.match(await frame.locator(".issue").innerText(),/erste Jahr passt/);
  await copy("=(B2+10)*1,03");await mark(3);
  await attempt(frame,{});
  assert.match(await frame.locator(".issue").innerText(),/Gutschrift/);
  await copy("=B2+B2*3%+10");
  assert.equal(await frame.locator(".copy .marked").count(),0);
  await mark(3);await attempt(frame,{});
  assert.match(await frame.locator(".issue").innerText(),/wirklich größer/);
  await mark(4);await bounds();await snap("kopie");
  assert.match(await frame.locator(".copy-value").innerText(),/B5\+B5/);
  await attempt(frame,{});await proceed(frame);
  await attempt(frame,{interest:"6,97",third:"249,45"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{interest:"232,48*3/100",third:"249,4544"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("beleg");
}
