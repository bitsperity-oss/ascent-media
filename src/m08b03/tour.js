import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({assert,frame,size,bounds,snap}){
  const area=id=>frame.locator('[data-patch="'+id+'"]');
  await area("ab").click();
  await attempt(frame,{cut:"48",back:"0",rest:"96"});
  assert.match(await frame.locator(".issue").innerText(),/zugleich/);
  await area("ab").click();
  if(size==="phone")await area("bb").tap();else await area("bb").press("Space");
  await attempt(frame,{cut:"2*24",back:"2^2",rest:"144-48+4"});
  await snap("ecke");await proceed(frame);
  await attempt(frame,{corner:"-b²",why:"extra"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{corner:"(-b)*(-b)",why:"twice"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("beleg");
}
