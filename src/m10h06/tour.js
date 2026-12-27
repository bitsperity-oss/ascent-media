import { attempt } from "../../tools/math/worksheet.js";
export default async function({assert,frame,size,snap,bounds}){
  const cells=frame.locator(".ledger input");
  const row=async(j,values)=>{for(const [i,x] of values.entries())await cells.nth(3*j+i).fill(String(x));};
  const text=()=>frame.locator(".result").innerText();
  await row(0,["-1/4","3/4","1/2"]);await row(1,[0,1,0]);
  await attempt(frame,{vA:0,vB:0,more:"B"});assert.match(await text(),/zwischen/);
  await row(0,[0,0,0]);await attempt(frame,{});assert.match(await text(),/Summe/);
  await row(0,[1,0,0]);await attempt(frame,{});assert.match(await text(),/Mittelwert/);
  await row(0,[0,1,0]);await attempt(frame,{});assert.match(await text(),/gleich/);
  const phone=size==="phone";
  await row(phone?1:0,["1/3","1/3","1/3"]);
  await attempt(frame,{vA:0,vB:0});assert.ok(await frame.locator("[data-check=retry]").count());
  await attempt(frame,{vA:phone?0:"2/3",vB:phone?"2/3":0,more:phone?"B":"A"});
  assert.match(await frame.locator(".result").innerText(),/gezeigt/);
  await snap("beleg");await bounds();
}
