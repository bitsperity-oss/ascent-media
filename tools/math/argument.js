import { selfCheck } from "./worksheet.js";

// Exercise both ways through a proof. A manual comparison remains distinguishable
// from a chain that satisfied every structural requirement.
export async function argument({frame,size,snap,assert,bounds},{order,bad,reason,free,name="weg"}){
  const panel=frame.locator(".workpad:visible");
  const submit=()=>panel.locator('[type="submit"]').click();
  const pick=id=>frame.locator('[data-card="'+id+'"]').click();
  if(size==="phone"){
    await frame.getByText("Eigenen Beweis schreiben").click();
    await frame.locator(".proof textarea").fill(free);
    await submit();
    await selfCheck(frame);
    assert.match(await panel.locator(".result").innerText(),/Selbst geprüft/);
  } else {
    if(bad){
      await pick(bad);
      await submit();
      assert.match(await panel.locator(".result").innerText(),reason);
      await pick(bad);
    }
    for(const id of order)await pick(id);
    await submit();
    assert.match(await panel.locator(".result").innerText(),bad?/Mit Hilfe gezeigt/:/Selbstständig gezeigt/);
  }
  await bounds();
  await snap(name);
}
