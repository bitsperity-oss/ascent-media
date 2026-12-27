import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,assert,snap,bounds,page}=ctx;
  await worksheet(ctx,[{mistake:{v:3,d:4,mix:"yes"},answer:{v:9,d:-2,mix:"clock"}}]);
  await proceed(frame);
  await dial(frame,"Leerzeit",45);
  await attempt(frame,{part:"9-2t",duration:"7,5"});
  assert.match(await frame.locator(".result.issue").innerText(),/Zeiger/);
  await dial(frame,"Leerzeit",75);
  await attempt(frame,{part:"15-2t",duration:"9/2"});await bounds();await snap("leer");await proceed(frame);
  await page.emulateMedia({reducedMotion:"reduce"});
  for(const [name,wrong,correct] of [
    ["zwei",{join:"kink",left:-2,right:-2,empty:"smooth",later:-3},{join:"smooth",left:-2,right:0,empty:"kink",later:0}],
    ["drei",{f:"9-3t",endT:3,change:"smooth"},{f:"9-3(t-3)",endT:6,change:"kink"}]
  ]){
    await attempt(frame,wrong);assert.match(await frame.locator(".result.issue").innerText(),/verdeckt/);
    await attempt(frame,correct);await bounds();await snap(name);
    assert.match(await frame.locator(".result:visible").innerText(),/Mit Hilfe gezeigt/);
    if(name==="zwei")await proceed(frame);
  }
}
