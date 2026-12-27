import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  async function apply(type,to,from,k){
    await frame.getByLabel("Umformung",{exact:true}).selectOption(type);
    await frame.getByLabel("Zielzeile",{exact:true}).selectOption(String(to));
    if(type!=="scale")await frame.getByLabel("Quellzeile",{exact:true}).selectOption(String(from));
    if(type!=="swap")await frame.getByLabel("Faktor",{exact:true}).fill(String(k));
    await frame.getByRole("button",{name:"Anwenden"}).click();
  }
  await apply("scale",0,0,0);
  assert.match(await frame.locator(".row-lab .issue").innerText(),/null/);
  await apply("add",0,0,-1);
  assert.match(await frame.locator(".row-lab .issue").innerText(),/verschiedene/);
  await apply("add",1,0,-1);
  await attempt(frame,{reason:"right"});
  assert.match(await frame.locator(".result:visible").innerText(),/rechts/);
  if(size==="phone"){
    await apply("swap",2,1);await apply("add",2,1,2);
  }else await apply("add",2,1,"1/2");
  await frame.getByRole("button",{name:"Letzten Schritt zurück"}).click();
  await frame.getByRole("button",{name:"Schritt wiederholen"}).click();
  await frame.locator(".row-lab summary").click();
  assert.equal(await frame.locator(".row-lab li").count(),size==="phone"?3:2);
  await attempt(frame,{reason:"right"});
  await bounds();await snap("protokoll");await proceed(frame);
  await worksheet(ctx,[{mistake:{z:1,y:3,x:2},answer:{z:2,y:2,x:2}},
    {mistake:{a:6,b:0,c:4,unique:"test"},answer:{a:6,b:0,c:4,unique:"steps"}}]);
}
