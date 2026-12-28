import { drag } from "../../tools/math/drag.js";
import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,assert,bounds,snap}=ctx;
  const result=()=>frame.locator(".result:visible").innerText();
  await attempt(frame,{zero:"right"});
  assert.match(await result(),/Mitte/);
  await drag(ctx,[335,321],[380,321]);
  await attempt(frame,{zero:"right"});
  assert.match(await result(),/Neigung/);
  await drag(ctx,[637,276],[641,321]);
  await attempt(frame,{zero:"left"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{zero:"right"});
  assert.match(await result(),/gezeigt/);
  await bounds();await snap("aufgelegt");await proceed(frame);
  await drag(ctx,[303,110],[268,126]);
  await attempt(frame,{estimate:"under"});
  assert.match(await result(),/anderen Ende/);
  await drag(ctx,[268,126],[492,126]);
  await attempt(frame,{estimate:"under"});
  assert.match(await result(),/gezeigt/);
  await bounds();await snap("spitz");await proceed(frame);
  const knob=frame.getByRole("slider",{name:"Außen / innen"});
  await knob.press("Home");
  for(let i=1;i<12;i++)await knob.press("ArrowRight");
  await attempt(frame,{estimate:"over"});
  assert.match(await result(),/gezeigt/);
  await bounds();await snap("stumpf");await proceed(frame);
  await worksheet(ctx,[{mistake:{measure:30,test:"near"},answer:{measure:150,test:"far"}}]);
}
