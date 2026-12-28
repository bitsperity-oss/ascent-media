import { worksheet,proceed,attempt,selfCheck } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  await worksheet(ctx,[
    {mistake:{join:"s"},answer:{join:"c"}},
    {mistake:{base:"6",height:"6",one:"30"},answer:{base:"10",height:"3",one:"15"}},
    {mistake:{tip:"3",triangle:"8",total:"20"},answer:{tip:"2",triangle:"4",total:"16"}}
  ]);
  await proceed(frame);
  if(size==="phone"){
    await frame.getByText("Eigenen Beweis schreiben").click();
    await frame.locator(".proof textarea").fill("Die Kopie drehe ich um die Mitte eines Schenkels um 180 Grad. Beide parallelen Seiten ergänzen sich zu a + c. Die äußeren Schenkel sind nach der Drehung ebenfalls parallel. Das neue Parallelogramm ist h hoch. Ich teile die Fläche (a + c) mal h durch zwei, weil die Kopien genau gleich sind.");
    await attempt(frame,{});await selfCheck(frame);
    assert.equal(await frame.locator(".path li").last().getAttribute("data-done"),"self");
  }else{
    const pick=id=>frame.locator('[data-card="'+id+'"]').click();
    await pick("trap");await attempt(frame,{});
    assert.match(await frame.locator(".result:visible").innerText(),/nebeneinander/);
    await pick("trap");
    for(const id of ["first","ends","turn","area","finish"])await pick(id);
    await attempt(frame,{});
    assert.match(await frame.locator(".result:visible").innerText(),/Schritt/);
    await frame.locator(".chain .up").nth(2).click();
    await attempt(frame,{});
    assert.equal(await frame.locator(".path li").last().getAttribute("data-done"),"assisted");
  }
  await bounds();await snap("beweis");
}
