import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";

export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  await worksheet(ctx,[{mistake:{det:2,dot:2,basis:"unequal"},answer:{det:"1*(-1)-1",dot:0,basis:"yes"}}]);
  await proceed(frame);
  await dial(frame,"Faktor a",2);await dial(frame,"Faktor b",3);
  await attempt(frame,{x:"a+b",y:"a+b"});
  assert.match(await frame.locator(".result:visible").innerText(),/erste Koordinate/);
  await dial(frame,"Faktor a",3);await dial(frame,"Faktor b",2);
  await attempt(frame,{x:"a+b",y:"a+b"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),1);
  await attempt(frame,{x:"b+a",y:"-b+a"});
  await frame.locator(".illustration canvas").scrollIntoViewIfNeeded();
  await bounds();await snap("weg");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{q:"1|-2",reason:"miss"},answer:{q:"0,5|−3/2",reason:"odd"}},
    {mistake:{d:4,target:"one",target2:"none"},answer:{d:0,target:"none",target2:"many"}}
  ]);
}
