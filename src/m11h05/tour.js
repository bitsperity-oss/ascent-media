import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,size,snap,assert,bounds}=ctx;
  await worksheet(ctx,[{mistake:{weight:"1/4",one:"1/4",equal:"equal"},answer:{weight:"1/8",one:"3/8",equal:"pair"}}]);
  await proceed(frame);
  for(let i=0;i<4;i++)await dial(frame,"X = "+i,2);
  await attempt(frame,{unit:"width"});
  assert.match(await frame.locator(".result:visible").innerText(),/Gesamtfläche passt/);
  const canvas=frame.locator(".illustration canvas");
  await canvas.scrollIntoViewIfNeeded();
  const r=await canvas.boundingBox();
  for(const [i,a] of [1,3,3,1].entries()){
    const opts={position:{x:r.width*(92+617*(i+.5)/4)/760,y:r.height*(333-a*265/8)/400}};
    if(size==="phone")await canvas.tap(opts);else await canvas.click(opts);
  }
  await attempt(frame,{unit:"width"});await bounds();await snap("verteilung");await proceed(frame);
  await worksheet(ctx,[{mistake:{mass:"7/8",height:"7/8"},answer:{mass:"7/8",height:"7/24"}}]);
}
