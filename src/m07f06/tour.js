import {attempt,proceed,selfCheck} from "../../tools/math/worksheet.js";
export default async function({frame,size,snap,assert}){
  await attempt(frame,{case:"signs"});
  await attempt(frame,{case:"shown"});
  await proceed(frame);
  const submit=()=>frame.locator(".workpad:visible [type=submit]").click();
  if(size==="phone"){
    await frame.getByText("Eigenen Beweis schreiben").click();
    await frame.locator(".proof textarea").fill("Für k ganz ist k+(k+1)+(k+2)=3(k+1). Also durch drei teilbar.");
    await submit();
    await selfCheck(frame);
    assert.equal(await frame.locator("li").last().getAttribute("data-done"),"self");
    return;
  }
  const pick=async id=>frame.locator('[data-card="'+id+'"]').click();
  await pick("sample"); await submit();
  assert.match(await frame.locator(".result:visible").innerText(),/73/);
  await pick("sample");
  for (const id of ["start","cancel","neighbours","end"]) await pick(id);
  await submit();
  assert.match(await frame.locator(".result:visible").innerText(),/Schritt/);
  await frame.locator(".chain .up").nth(2).click();
  await submit();
  await snap("kette");
  assert.equal(await frame.locator(".path li").last().getAttribute("data-done"),"assisted");
}
