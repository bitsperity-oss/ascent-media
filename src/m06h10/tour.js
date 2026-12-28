import { worksheet,proceed,attempt,selfCheck } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  await worksheet(ctx,[
    {mistake:{axes:["v","ac","bd","side"],mate:"a"},answer:{axes:["h","v","ac","bd"],mate:"d"}},
    {mistake:{axes:["v","h","ac","bd"],match:"yes"},answer:{axes:["h","v"],match:"no"}},
    {mistake:{turn:"a",mate:"d"},answer:{turn:"b",mate:"c"}}
  ]);
  await proceed(frame);
  if(size==="phone"){
    await frame.getByText("Eigenen Beweis schreiben").click();
    await frame.locator(".proof textarea").fill("Die Diagonalen sind verschieden lang. Daher fällt jede auf sich selbst. Ihre Enden bleiben fest oder vertauschen sich. Sie liegt also auf der Achse oder senkrecht zu ihr. Dann müssten sich die Diagonalen unter 90 Grad schneiden. Aber es sind nur rund 57 Grad.");
    await attempt(frame,{});await selfCheck(frame);
    assert.equal(await frame.locator(".path li").last().getAttribute("data-done"),"self");
  }else{
    const pick=id=>frame.locator('[data-card="'+id+'"]').click();
    await pick("trap");await attempt(frame,{});
    assert.match(await frame.locator(".result:visible").innerText(),/umgeklappt/);
    await pick("trap");
    for(const id of ["first","ends","keep","cross","finish"])await pick(id);
    await attempt(frame,{});
    assert.match(await frame.locator(".result:visible").innerText(),/Schritt/);
    await frame.locator(".chain .up").nth(2).click();
    await attempt(frame,{});
    assert.equal(await frame.locator(".path li").last().getAttribute("data-done"),"assisted");
  }
  await bounds();await snap("beweis");
}
