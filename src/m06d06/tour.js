import { worksheet,proceed,attempt,selfCheck } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  await worksheet(ctx,[
    {mistake:{turn:"2/5"},answer:{turn:"5/2"}},
    {mistake:{part:"2/5",all:"3/10",why:"equal"},answer:{part:1,all:"15/8",why:"both"}},
    {mistake:{zero:"empty"},answer:{zero:"none"}}
  ]);
  await proceed(frame);
  if(size==="phone"){
    await frame.getByText("Eigenen Beweis schreiben").click();
    await frame.locator(".proof textarea").fill("Anzahl mal Bechergröße ist Vorrat. Ich multipliziere beide Seiten mit dem Kehrwert der positiven Bechergröße. Die Bechergröße wird zur Eins. Übrig bleibt die Anzahl, also Vorrat mal Kehrwert.");
    await attempt(frame,{});
    await selfCheck(frame);
    assert.equal(await frame.locator(".path li").last().getAttribute("data-done"),"self");
  }else{
    const pick=id=>frame.locator('[data-card="'+id+'"]').click();
    await pick("only");await attempt(frame,{});
    assert.match(await frame.locator(".result:visible").innerText(),/halbierst/);
    await pick("only");
    for(const id of ["known","same","begin","identity","result"])await pick(id);
    await attempt(frame,{});
    assert.match(await frame.locator(".result:visible").innerText(),/Schritt/);
    await frame.locator(".chain .up").nth(2).click();
    await attempt(frame,{});
    assert.equal(await frame.locator(".path li").last().getAttribute("data-done"),"assisted");
  }
  await bounds();await snap("beweis");
}
