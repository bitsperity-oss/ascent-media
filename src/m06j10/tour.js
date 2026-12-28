import { worksheet,proceed,attempt,selfCheck } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  await worksheet(ctx,[
    {mistake:{u:"24",floor:"12"},answer:{u:"20",floor:"24"}},
    {mistake:{v:"24",factor:"4",surface:"8"},answer:{v:"48",factor:"8",surface:"4"}},
    {mistake:{v:"48",o:"44",part:"all"},answer:{v:"12",o:"32",part:"side"}}
  ]);
  await proceed(frame);
  if(size==="phone"){
    await frame.getByText("Eigenen Beweis schreiben").click();
    await frame.locator(".proof textarea").fill("Bei dreifacher Verdopplung haben wir zwei nebeneinander und zwei hintereinander. Vier je Schicht und zwei Schichten geben acht. Auf jede Außenfläche passen vier alte Rechtecke. Wenn nur die Höhe doppelt ist, passen zwei Quader übereinander. Der Boden bleibt und nur die Seiten werden doppelt so groß.");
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
