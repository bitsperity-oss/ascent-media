import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,bounds,assert,snap}=ctx;
  const cells=frame.locator(".ledger input");
  for(const [i,n] of [0,0,1,1,1,1,2,2,1].entries())await cells.nth(i).fill(String(n));
  await attempt(frame,{});assert.match(await frame.locator(".ledger-note").innerText(),/quadrierte/);
  await cells.nth(6).fill("4");await attempt(frame,{});await bounds();await snap("zeilen");await proceed(frame);
  for(const [type,to,from] of [["swap","0","1"],["add","2","0"],["swap","1","2"]]){
    await frame.getByLabel("Umformung",{exact:true}).selectOption(type);
    await frame.getByLabel("Zielzeile",{exact:true}).selectOption(to);
    await frame.getByLabel("Quellzeile",{exact:true}).selectOption(from);
    if(type==="add")await frame.getByLabel("Faktor",{exact:true}).fill("-4");
    await frame.getByRole("button",{name:"Anwenden"}).click();
  }
  await attempt(frame,{a:-1,b:4,c:6});await bounds();await snap("loesung");await proceed(frame);
  await worksheet(ctx,[{mistake:{formula:"6+4t",v:18,status:"forced"},answer:{formula:"10-(t-2)^2",v:9,status:"model"}},
    {mistake:{match:"equal",w:9},answer:{match:"zero",w:6}}]);
}
