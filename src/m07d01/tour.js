import { pauseAmbient } from "../../tools/math/pause.js";
export default async function({assert,frame,snap,bounds}){
  const button=name=>frame.getByRole("button",{name:new RegExp("^"+name)});
  const flow=frame.locator(".readings");
  assert.match(await flow.innerText(),/2 l durch A, 4 l durch B, 6 l durch C/);
  await pauseAmbient(frame);
  await button("Auslauf").click();
  await snap("zusammen");
  await button("Wehr C").click();
  assert.match(await flow.innerText(),/4 l durch A, 8 l durch B, 0 l durch C/);
  for(let i=0;i<2;i++)await button("Wehr B").click();
  for(let i=0;i<3;i++)await button("Wehr A").click();
  assert.match(await flow.innerText(),/Alle Wehre/);
  await snap("trocken");
  await button("Zurücksetzen").click();
  await button("Wehr A").click();
  assert.match(await flow.innerText(),/24\/7 l/);
  await bounds();
}
