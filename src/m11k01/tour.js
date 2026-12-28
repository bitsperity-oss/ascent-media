export default async function({assert,frame,page,snap,bounds,size}){
  const c=frame.locator(".function-brush canvas"),report=frame.locator(".brush-report");
  const start=await report.innerText();
  await c.scrollIntoViewIfNeeded();
  const r=await c.boundingBox(),at=(x,y)=>({x:r.x+r.width*x/900,y:r.y+r.height*y/500});
  if(size==="phone"){
    const touch=await page.context().newCDPSession(page);
    const send=(type,pt)=>touch.send("Input.dispatchTouchEvent",{type,touchPoints:pt?[pt]:[]});
    await send("touchStart",at(180,152));
    for(let i=1;i<=8;i++)await send("touchMove",at(180+35*i,152+21*i));
    await send("touchEnd");await touch.detach();
  }else{
    const a=at(180,152),b=at(460,320);
    await page.mouse.move(a.x,a.y);await page.mouse.down();await page.mouse.move(b.x,b.y,{steps:10});await page.mouse.up();
  }
  const drawn=await report.innerText();
  assert.notEqual(drawn,start);await snap("gemalt");
  await frame.getByRole("button",{name:"Letzte Änderung zurück"}).click();
  assert.equal(await report.innerText(),start);
  await frame.getByRole("button",{name:"Änderung wiederholen"}).click();
  assert.equal(await report.innerText(),drawn);
  await c.press("ArrowRight");await c.press("ArrowDown");
  const input=frame.getByRole("slider",{name:"Streifenbreite"});
  await input.press("End");await input.press("ArrowLeft");
  assert.match(await report.innerText(),/Letzter/);
  await input.press("Home");
  const numbers=(await report.innerText()).match(/\d+(?:,\d+)?/g);
  assert.equal(numbers[0],numbers[1]);
  await frame.getByRole("button",{name:"Zurücksetzen"}).click();
  await frame.getByRole("button",{name:"Mengen sammeln"}).click();
  if(await frame.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches)){
    assert.equal(await frame.getByRole("button",{name:"Pause"}).count(),0);
    assert.equal(await frame.getByRole("button",{name:"Wiederholen",exact:true}).count(),1);
  }else{
    await page.waitForTimeout(1400);
    await frame.getByRole("button",{name:"Pause"}).click();
    await snap("sammeln");
    await frame.getByRole("button",{name:"Fortsetzen"}).click();
    await page.emulateMedia({reducedMotion:"reduce"});
  }
  await frame.getByRole("button",{name:"Wiederholen",exact:true}).waitFor();
  await c.scrollIntoViewIfNeeded();await snap("voll");await bounds();
  await frame.getByRole("button",{name:"Leeren"}).click();
  assert.match(await report.innerText(),/≈ 0 l/);
  await frame.getByRole("button",{name:"Zurücksetzen"}).click();
  assert.equal(await report.innerText(),start);
}
