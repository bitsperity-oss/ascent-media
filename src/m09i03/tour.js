import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  const entry=(id,i)=>frame.getByLabel(id+" in Saison "+i,{exact:true});
  for(const [j,values] of [[12,16,20,24,28],[12,18,27,"40,5","60"]].entries()){
    for(const [i,s] of values.entries())await entry(j?"B":"A",i+1).fill(String(s));
  }
  await attempt(frame,{first:1,gap:0});
  assert.match(await frame.locator(".ledger-note").innerText(),/B in Saison 5/);
  await bounds();await snap("fehler");
  await entry("B",5).fill("8*(3/2)^5");await attempt(frame,{first:2,gap:2});
  await frame.locator(".result .continue").waitFor();
  await snap("modell");
  await entry("B",5).fill("60,75");
  assert.equal(await frame.locator(".result .continue").count(),0);
  await attempt(frame,{});await proceed(frame);
  await worksheet(ctx,[{mistake:{formula:"4+8n",rule:"c",x:24,y:"40,5"},answer:{formula:"4n+8",rule:"a",x:"8+5*4",y:"8*1,5^5"}}]);
}
