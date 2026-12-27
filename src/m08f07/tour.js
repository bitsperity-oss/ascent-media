import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({assert,bounds,frame,snap,size}){
  await attempt(frame,{mate:"2,33",next:"2,67"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{mate:"7/3",next:"(3+7/3)/2"});await proceed(frame);
  const formula=frame.getByLabel("Formel in B3",{exact:true});
  async function fill(s){
    await formula.fill(s);
    await frame.getByRole("button",{name:"Nach unten ausfüllen"}).click();
  }
  const mark=i=>frame.locator(".copy td button").nth(i).click();
  await fill("=B2-1/3");await mark(2);await attempt(frame,{enough:"yes"});
  assert.match(await frame.locator(".issue").innerText(),/erste Wert stimmt/);
  await fill(size==="phone"?"=(B2+7/B2)/2":"=(B2^2+7)/(2*B2)");
  await mark(3);await attempt(frame,{enough:"no"});
  assert.match(await frame.locator(".issue").innerText(),/vorige/);
  await mark(2);await attempt(frame,{});
  assert.match(await frame.locator(".copy-value").innerText(),/B3/);
  await frame.locator(".copy").scrollIntoViewIfNeeded();
  await snap("blatt");await bounds();await proceed(frame);
  await attempt(frame,{lo:"2,6454",lo2:7,hi:"2,6456",hi2:7,answer:"2,645"});
  assert.equal(await frame.locator("[data-check=retry]").count(),5);
  await attempt(frame,size==="phone"?{lo:"2,6457",lo2:"6,99972849",hi:"2,6458",hi2:"7,00025764",answer:"2,646"}:
    {lo:"2,6456",lo2:"2,6456^2",hi:"2,6459",hi2:"2,6459^2",answer:"2,646"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await frame.locator("canvas").scrollIntoViewIfNeeded();
  await snap("genau");await bounds();
}
