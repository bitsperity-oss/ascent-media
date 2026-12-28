import { worksheet,proceed,attempt,selfCheck } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  await worksheet(ctx,[
    {mistake:{gap:"6/10"},answer:{gap:size==="phone"?"13/20":"7/10"}},
    {mistake:{lo:"8/12",hi:"9/12",mid:"18/24"},answer:{lo:"16/24",hi:"18/24",mid:"17/24"}}
  ]);
  await proceed(frame);
  if(size==="phone"){
    await frame.getByText("Eigenen Beweis schreiben").click();
    await frame.locator(".proof textarea").fill("Auf das Produkt der Nenner erweitern. Noch einmal mit 2. Die Zähler sind gerade und verschieden. Der kleinste größere ungerade Zähler passt dazwischen. Links davon wiederholen.");
    await attempt(frame,{});
    await selfCheck(frame);
    assert.equal(await frame.locator(".path li").last().getAttribute("data-done"),"self");
  }else{
    const pick=id=>frame.locator('[data-card="'+id+'"]').click();
    await pick("stop");await attempt(frame,{});
    assert.match(await frame.locator(".result:visible").innerText(),/Bildpunkte/);
    await pick("stop");
    for(const id of ["pair","next","twice","inner","repeat"])await pick(id);
    await attempt(frame,{});
    assert.match(await frame.locator(".result:visible").innerText(),/Schritt/);
    await frame.locator(".chain .up").nth(2).click();
    await attempt(frame,{});
    assert.equal(await frame.locator(".path li").last().getAttribute("data-done"),"assisted");
  }
  await bounds();await snap("beweis");
}
