import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({assert,frame,bounds,snap}){
  const assign=(i,k)=>frame.locator('[data-value="'+i+'"][data-slot="'+k+'"]').click();
  for(let i=1;i<=6;i++)await assign(i,i<5?"e":"g");
  const values={p:"5/6",q:"1/6"};
  await attempt(frame,values);
  assert.match(await frame.locator(".result:visible").innerText(),/schließt/);
  await assign(5,"e");
  await attempt(frame,{p:"4/6",q:"2/6"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,values);await bounds();await snap("aufteilung");await proceed(frame);
  await attempt(frame,{hits:"9",share:"3/12"});await snap("zwolf");await proceed(frame);
  await attempt(frame,{forecast:"catch"});
  await attempt(frame,{forecast:"varies"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("schwankung");
}
