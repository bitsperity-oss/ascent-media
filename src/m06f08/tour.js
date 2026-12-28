import { worksheet,proceed,attempt,selfCheck } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  await worksheet(ctx,[
    {mistake:{base:-2,write:"double",value:4},answer:{base:2,write:"minus",value:-4}},
    {mistake:{base:2,write:"minus",value:-4},answer:{base:-2,write:"double",value:4}},
    {mistake:{left:8,right:8,zero:"opposite"},answer:{left:-8,right:-8,zero:"same"}}
  ]);
  await proceed(frame);
  if(size==="phone"){
    await frame.getByText("Eigenen Beweis schreiben").click();
    await frame.locator(".proof textarea").fill("Die Hochzahl zählt gleiche Faktoren. Je zwei negative Faktoren ergeben ein positives Produkt. Bei gerader Anzahl geht alles in Paaren auf und bleibt positiv. Bei ungerader Anzahl bleibt ein negativer Faktor. Mit 101 gibt es 50 Paare und einen Rest. Das Produkt ist negativ.");
    await attempt(frame,{});
    await selfCheck(frame);
    assert.equal(await frame.locator(".path li").last().getAttribute("data-done"),"self");
  }else{
    const pick=id=>frame.locator('[data-card="'+id+'"]').click();
    await pick("only");await attempt(frame,{});
    assert.match(await frame.locator(".result:visible").innerText(),/zeigt/);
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
