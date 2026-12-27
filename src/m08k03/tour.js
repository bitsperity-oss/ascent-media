import { attempt,proceed } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,size,assert}=ctx;
  for(const [i,[end,answer]] of [["5|3",{loss:6}],["5|0",{one:25,two:9,sum:34}],["0|3",{one:24,two:10,sum:34}]].entries()){
    const wrong=i===0?"3|2":i===1?"5|5":"8|3";
    await attempt(frame,{end:wrong,...answer});
    assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),1);
    const c=frame.locator(".illustration:visible canvas");
    await c.scrollIntoViewIfNeeded();
    const [x,y]=end.split("|").map(Number),b=await c.boundingBox();
    const opts={position:{x:b.width*(140+60*x)/760,y:b.height*(350-60*y)/400}};
    if(size==="phone")await c.tap(opts);else await c.click(opts);
    await attempt(frame,{});
    assert.match(await frame.locator(".workpad:visible .result").innerText(),/gezeigt/);
    await viewDrawing(ctx,["kerbe","senkrecht","waagerecht"][i]);
    if(i<2)await proceed(frame);
  }
}
