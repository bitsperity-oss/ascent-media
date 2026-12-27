import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,snap,assert,bounds}=ctx;
  const pick=i=>frame.getByRole("button",{name:new RegExp("^Platz "+i+" · Vogel")});
  await pick(1).click();await pick(2).press("Space");
  await attempt(frame,{ways:3});assert.match(await frame.locator(".workpad:visible .result").innerText(),/nebeneinander/);
  await pick(4).click();await pick(2).click();await pick(3).click();await pick(4).click();
  await attempt(frame,{ways:2});await snap("anordnung");await bounds();
  await frame.getByRole("button",{name:"Anordnung zurücksetzen"}).click();
  assert.equal(await frame.locator(".result .continue").count(),0);
  await pick(2).click();await pick(1).click();await pick(2).click();await pick(3).click();await pick(3).click();await pick(4).click();
  await attempt(frame,{ways:2});await proceed(frame);
  await worksheet(ctx,[{mistake:{second:4,third:3,fourth:2,total:24},answer:{second:3,third:2,fourth:1,total:6}},{mistake:{all:256,proof:"power",block:12},answer:{all:"4*3*2*1",proof:"product",block:6}}]);
}
