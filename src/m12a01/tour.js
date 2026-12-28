import { dial } from "../../tools/math/scale.js";
export default async function({assert,frame,page,snap,bounds,size}){
  const c=frame.locator(".specimen-view"),note=frame.locator(".remark");
  const save=frame.getByRole("button",{name:"Schatten",exact:true});
  const end=frame.getByRole("button",{name:"Jahresende",exact:true});
  const time=frame.getByRole("slider",{name:"Schritt",exact:true});
  assert.match(await note.innerText(),/2,25/);
  await save.click();
  assert.ok(await save.isDisabled());
  await dial(frame,"Teilung",5);
  await c.scrollIntoViewIfNeeded();
  await c.evaluate(el=>{
    const top=el.getBoundingClientRect().top;
    el.dataset.drift="0";
    const note=event=>{
      if(event.type==="pointermove"&&!event.buttons)return;
      const diff=Math.abs(el.getBoundingClientRect().top-top);
      el.dataset.drift=String(Math.max(Number(el.dataset.drift),diff));
    };
    for(const type of ["pointerdown","pointermove","pointerup"])el.addEventListener(type,note,true);
  });
  const box=await c.boundingBox(),x=box.x+box.width*.66;
  const y=k=>box.y+box.height*k;
  if(size==="phone"){
    const touch=await page.context().newCDPSession(page);
    const move=(type,pos)=>touch.send("Input.dispatchTouchEvent",{type,touchPoints:pos?[{x,y:y(pos)}]:[]});
    await move("touchStart",.82);
    for(let i=1;i<=7;i++)await move("touchMove",.82-i*.1);
    await move("touchEnd");await touch.detach();
  }else{
    await page.mouse.move(x,y(.82));await page.mouse.down();
    await page.mouse.move(x,y(.1),{steps:10});await page.mouse.up();
  }
  assert.ok(+await c.getAttribute("data-drift")<1,"Zeilenumbruch unter dem Farn verschiebt den Maßstab");
  assert.equal(await time.inputValue(),"12");
  assert.match(await note.innerText(),/2,613/);
  await page.waitForTimeout(430);await snap("monat");await bounds();
  await save.click();await dial(frame,"Teilung",10);await end.click();
  assert.match(await c.getAttribute("aria-label"),/2,7181/);
  await time.press("ArrowLeft");assert.ok(await save.isDisabled());
  await end.click();await page.waitForTimeout(440);await snap("fein");await bounds();
  await frame.getByRole("button",{name:"Zurücksetzen"}).click();
  assert.equal(await time.inputValue(),"2");assert.equal(await c.count(),1);
}
