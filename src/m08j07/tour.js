import { attempt } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,size,assert,bounds}=ctx;
  const set=(name,value)=>frame.getByLabel(name,{exact:true}).selectOption(value);
  const draw=()=>frame.getByRole("button",{name:"Auslosen"}).click();
  const status=frame.locator(".commit-pane + .actions [role=status]");
  await set("Fläche","larger");await draw();assert.match(await status.innerText(),/gleich große/);
  await set("Fläche","same");await set("Orte","path");await draw();assert.match(await status.innerText(),/Chance/);
  const n=size==="phone"?12:4;
  await set("Umfang je Wiese",String(n));await set("Orte",n===4?"rows":"all");
  await set("Zählregel","bud");await draw();assert.match(await status.innerText(),/dasselbe/);
  await set("Zählregel","same");await draw();
  const sums=[];
  for(const text of await frame.locator("[data-list]").allTextContents()){
    const values=text.match(/\d+/g).map(Number);
    assert.equal(values.length,n);
    sums.push(values.reduce((a,b)=>a+b));
  }
  assert.equal(sums.length,2);
  const [a,b]=sums;
  await attempt(frame,{a:a,b:b,winner:"a",limit:"always"});
  assert.ok(await frame.locator("[data-check=retry]").count()>=3);
  await attempt(frame,{a:a+"/"+n,b:b+"/"+n,winner:a===b?"same":a>b?"a":"b",limit:"sample"});
  assert.match(await frame.locator(".result").innerText(),/gezeigt/);
  await viewDrawing(ctx,"stichprobe");await bounds();
}
