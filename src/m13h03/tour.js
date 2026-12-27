import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { drag } from "../../tools/math/drag.js";
import { dial } from "../../tools/math/scale.js";

export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  const screen=([x,y])=>[380+x*164/3.5,200-y*164/3.5];
  const canvas=frame.locator(".illustration canvas");
  for(const [i,[start,wrong,right,reason]] of [
    [[-1,2],[1,2],[2,1],/vertauscht/],
    [[0,0],[1,3],[3,2],/Produkt/],
    [[0,0],[3,2],[1,3],/Summe/]
  ].entries()){
    const fields=i===2?{count:2}:{};
    await drag(ctx,screen(start),screen(wrong));
    await attempt(frame,fields);
    assert.match(await frame.locator(".workpad:visible .result").innerText(),reason);
    if(i===1){
      await dial(frame,"Realteil",right[0]);
      await dial(frame,"Imaginärteil",right[1]);
    }else await drag(ctx,screen(wrong),screen(right));
    await attempt(frame,fields);
    assert.match(await frame.locator(".workpad:visible .result").innerText(),/gezeigt/);
    await canvas.scrollIntoViewIfNeeded();
    await bounds();await snap("bild"+i);
    await proceed(frame);
  }
  await worksheet(ctx,[{mistake:{turn:"cw",angle:90,scale:"2"},answer:{turn:"ccw",angle:45,scale:"sqrt(10/5)"}}]);
}
