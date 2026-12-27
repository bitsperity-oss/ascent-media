// Real pointer events, including capture and release in the host iframe.
export async function drag({page,frame,size},from,to,{canvas=frame.locator(".illustration canvas"),w=760,h=400}={}){
  await canvas.scrollIntoViewIfNeeded();
  const r=await canvas.boundingBox(),s=Math.min(r.width/w,r.height/h);
  const point=([x,y])=>({x:r.x+r.width/2+(x-w/2)*s,y:r.y+r.height/2+(y-h/2)*s});
  const a=point(from),b=point(to);
  if(size==="phone"){
    const touch=await page.context().newCDPSession(page);
    const move=(type,p)=>touch.send("Input.dispatchTouchEvent",{type,touchPoints:p?[p]:[]});
    try{
      await move("touchStart",a);
      for(let i=1;i<=7;i++)await move("touchMove",{x:a.x+(b.x-a.x)*i/7,y:a.y+(b.y-a.y)*i/7});
      await move("touchEnd");
    }finally{await touch.detach();}
  }else{
    await page.mouse.move(a.x,a.y);await page.mouse.down();
    await page.mouse.move(b.x,b.y,{steps:7});await page.mouse.up();
  }
}
