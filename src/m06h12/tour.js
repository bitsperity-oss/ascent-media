import { drag } from "../../tools/math/drag.js";
import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,size,bounds,assert,snap}=ctx;
  async function check(values,expect){
    await attempt(frame,values);
    assert.match(await frame.locator(".result:visible").innerText(),expect);
  }
  await check({shape:"disc"},/Radius/);
  await drag(ctx,[440,195],[530,195]);
  await check({shape:"edge"},/gezeigt/);
  await bounds();await snap("kreis");await proceed(frame);
  await drag(ctx,[170,267],[260,267]);
  await drag(ctx,[590,303],[260,303]);
  await check({gap:0},/selben Platz/);
  if(size==="phone"){
    const a=frame.getByRole("slider",{name:"Platz A"});
    for(let i=0;i<8;i++)await a.press("ArrowRight");
  }else await drag(ctx,[260,303],[500,303]);
  await check({gap:8},/gezeigt/);
  await bounds();await snap("orte");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{n2:2,n3:2,n4:1},answer:{n2:0,n3:1,n4:2}},
    {answer:{rule:"Der Platz liegt auf dem Kreis und auf der Geraden. Ist der Radius zu klein, trifft er den Weg gar nicht. Beim Lotabstand reicht er genau bis F. Darüber geht es in beide Richtungen. Auf einem kurzen Weg zählt nur, was zwischen die Endpunkte fällt."},self:true}
  ]);
}
