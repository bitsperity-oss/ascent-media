import { drag } from "../../tools/math/drag.js";
import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,assert,bounds,snap}=ctx;
  await drag(ctx,[178,144],[358,84]);
  await attempt(frame,{tiles:10,why:"one"});
  assert.match(await frame.locator(".result:visible").innerText(),/Breite/);
  await drag(ctx,[358,84],[358,354]);
  await attempt(frame,{tiles:10,why:"one"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{tiles:100,why:"both"});
  await bounds();await snap("belegt");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{leaf:15,paper:32},answer:{leaf:150,paper:"3,2"}},
    {mistake:{are:10,hectare:10,large:100},answer:{are:100,hectare:100,large:10000}},
    {mistake:{ha:"0,6",metres:60},answer:{ha:6,metres:60000}}
  ]);
}
