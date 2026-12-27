import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";

export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  await worksheet(ctx,[{mistake:{d:0,x:0,e:-2,y:1,seen:"ok"},answer:{d:-2,x:1,e:1,y:"1-1",seen:"cycle"}}]);
  await proceed(frame);
  await dial(frame,"Linke Grenze",0);await dial(frame,"Rechte Grenze",1);
  await attempt(frame,{aValue:2,bValue:1,why:"theorem"});
  assert.match(await frame.locator(".result:visible").innerText(),/verschiedene Vorzeichen/);
  await dial(frame,"Linke Grenze",-2);
  assert.equal(await frame.locator(".workpad:visible [data-check=ok]").count(),2);
  await dial(frame,"Rechte Grenze",-1);
  assert.equal(await frame.locator(".workpad:visible [data-check=ok]").count(),1);
  await attempt(frame,{aValue:"-8+4+2",bValue:3,why:"theorem"});
  assert.match(await frame.locator(".result:visible").innerText(),/Mit Hilfe gezeigt/);
  await bounds();await snap("klammer");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{raw:"-4",test:"-4",image:"-54",end:"a"},answer:{raw:"-4",test:"-3/2",image:"13/8",end:"b"}},
    {mistake:{slope:1,step:"-15/8",keep:"no",width:"1/4"},answer:{slope:"19/4",step:"-3/2-13/38",keep:"yes",width:"13/38"}},
    {answer:{advice:"Bei einem Treffer höre ich auf. Ist die Steigung null oder liegt der Vorschlag außerhalb der mittleren Hälfte, nehme ich die Mitte. Nach jedem Test ohne Treffer bleibt der Vorzeichenwechsel für das stetige Polynom. Jeder der beiden Teile ist höchstens 3/4 so breit wie die alte Klammer. Also ist die Breite nach n Schritten höchstens (3/4)^n. Damit ist der Zyklus ausgeschlossen. Das kann im Einzelfall schneller sein, aber die allgemeine Schranke ist schwächer als bei Halbierung."},self:true}
  ]);
}
