import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert}=ctx;
  for(const [i,values] of [[100,144,236,300],[0,17,50,82]].entries()){
    const step=n=>dial(frame,"Uferposition",n),measure=()=>frame.getByRole("button",{name:"Messung notieren"}).click();
    const rows=frame.locator(".observation-list li");
    await step(values[0]);await measure();assert.equal(await rows.count(),0);
    await step(values[1]);await measure();await measure();assert.equal(await rows.count(),1);
    await step(values[2]);await measure();await attempt(frame,i?{angle:50,arc:100,end:"zero"}:{angle:100,arc:260});
    assert.match(await frame.locator(".workpad:visible .result").innerText(),/drei verschiedene/);
    await step(values[3]);await measure();assert.equal(await rows.filter({hasText:i?"130°":"50°"}).count(),3);
    await viewDrawing(ctx,i?"klein":"gross");
    await attempt(frame,i?{angle:130,arc:260,end:"lost"}:{angle:50,arc:100});await proceed(frame);
  }
  await worksheet(ctx,[{mistake:{large:76,small:284,sum:360,proof:"full"},answer:{large:38,small:142,sum:180,proof:"open"}}]);
}
