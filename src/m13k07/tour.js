import { attempt,worksheet,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,snap,assert,bounds}=ctx;
  await worksheet(ctx,[
    {mistake:{low:"1,975",high:"2,025",err:"yes"},answer:{low:"2-1/20",high:"41/20",err:"no"}},
    {mistake:{time:2,reason:"late"},answer:{time:1,reason:"mid"}},
    {mistake:{u:"2,3",gap:"10",path:"c"},answer:{u:"2+1/20+3/10",gap:"240-235",path:"b"}}
  ]);
  await proceed(frame);
  await dial(frame,"Schranke v in m/h",36);
  await attempt(frame,{critical:".36",strict:"le"});
  assert.match(await frame.locator(".result:visible").innerText(),/über der Marke/);
  await dial(frame,"Schranke v in m/h",35);
  await attempt(frame,{critical:"7/20",strict:"le"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{critical:"7/20",strict:"lt"});
  await bounds();await snap("beruehrung");await proceed(frame);
  await worksheet(ctx,[{answer:{report:"Von 8 bis 10 Uhr 5 cm im Modell, aber ein Sprung beim Öffnen des Wehrs könnte die Rate verletzen. Um neun die längste Lücke halbieren. Bei gleichem Wert ist 2,05+0,3/2=2,20 m die neue Grenze, also 20 cm Abstand."},self:true}]);
}
