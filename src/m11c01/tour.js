import { dial } from "../../tools/math/scale.js";
export default async function({assert,frame,page,snap,bounds,size}){
  const canvas=frame.locator(".illustration canvas"),note=frame.locator(".remark");
  const x=frame.getByRole("slider",{name:"Position"});
  await canvas.scrollIntoViewIfNeeded();
  const r=await canvas.boundingBox();
  if(size==="phone"){
    const touch=await page.context().newCDPSession(page);
    const move=(type,pos)=>touch.send("Input.dispatchTouchEvent",{type,
      touchPoints:pos?[{x:r.x+pos*r.width/760,y:r.y+r.height*.66}]:[]});
    await move("touchStart",161);
    for(let i=1;i<=6;i++)await move("touchMove",161+20*i);
    await move("touchEnd");await touch.detach();
  }else{
    await page.mouse.move(r.x+161*r.width/760,r.y+r.height/2);
    await page.mouse.down();await page.mouse.move(r.x+281*r.width/760,r.y+r.height/2,{steps:7});await page.mouse.up();
  }
  assert.ok(+await x.inputValue()>140,"Position nach Ziehen "+await x.inputValue());
  await dial(frame,"Lupe",64);
  assert.match(await note.innerText(),/Lineal/);
  await snap("nah");
  await x.press("Home");assert.match(await note.innerText(),/bergauf/);
  await x.press("End");await snap("ende");
  await dial(frame,"Lupe",1);await snap("weit");
  await frame.getByRole("button",{name:"Zurücksetzen"}).click();
  assert.equal(await x.inputValue(),"80");
  assert.ok(await canvas.count()===1);await bounds();
}
