// Model a quick drag with no intermediate move delivered to the work.
// Use real pointer capture, mobile touches and the public slider values.
import { chromium } from "playwright";
import { player } from "./server.js";
import { dial } from "./scale.js";
import { attempt,proceed } from "./worksheet.js";
import assert from "node:assert/strict";

const {address,server}=await player();
const browser=await chromium.launch();
const problems=[];
async function tour(width,height,calm){
  const mobile=width<600,key=width+" "+(calm?"ruhig":"normal");
  const page=await browser.newPage({viewport:{width,height},hasTouch:mobile,locale:calm?"en":"de",
    reducedMotion:calm?"reduce":"no-preference"});
  const touch=mobile?await page.context().newCDPSession(page):null;
  page.setDefaultTimeout(9500);
  page.on("pageerror",err=>problems.push(key+" "+String(err)));
  async function open(id){
    await page.goto(address+"?single&language="+(calm?"en":"de")+"&drag="+id+"#"+id);
    const frame=await (await page.waitForSelector("iframe")).contentFrame();
    await frame.locator("main h1").waitFor();
    await frame.evaluate(async()=>{
      await document.fonts.ready;
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      // Simulate event coalescing without interfering with down, up or capture.
      addEventListener("pointermove",e=>{if(e.buttons)e.stopImmediatePropagation();},true);
    });
    return frame;
  }
  async function swipe(element,from,to,cancel=false){
    await element.scrollIntoViewIfNeeded();
    const r=await element.boundingBox();
    const at=([u,v])=>({x:r.x+r.width*u,y:r.y+r.height*v});
    const a=at(from),b=at(to);
    if(touch){
      const send=(type,point)=>touch.send("Input.dispatchTouchEvent",{type,touchPoints:point?[point]:[]});
      await send("touchStart",a);await send("touchMove",b);await send(cancel?"touchCancel":"touchEnd");
    }else{
      await page.mouse.move(a.x,a.y);await page.mouse.down();
      await page.mouse.move(b.x,b.y);await page.mouse.up();
    }
    await element.evaluate(()=>new Promise(resolve=>requestAnimationFrame(resolve)));
  }
  function check(name,got,want){
    if(got!==want)problems.push([key,name,got,"statt",want].join(" "));
  }
  try{
    for(const [id,control,from,to,goal] of [
      ["m12a01","Schritt",[.66,.82],[.66,.1],"12"],
      ["m07c01","Tiefe der Nullmarke in Metern",[.5,.1],[.5,.93],"5"],
      ["m07j01","Messort",[.07,.5],[.94,.5],"60"],
      ["m09e01","Pegel c",[.53,.85],[.53,.06],"40"]]){
      const frame=await open(id);
      if(id==="m12a01"){
        await frame.getByRole("button",{name:"Schatten",exact:true}).click();
        await dial(frame,"Teilung",5);
      }
      if(id==="m09e01"){
        await attempt(frame,{low:0,at:1,high:2});
        await proceed(frame);
      }
      const art=frame.locator(".illustration canvas:visible").first();
      const slider=frame.getByRole("slider",{name:control,exact:true});
      const pane=frame.locator(".content"),prior=await pane.evaluate(n=>n.style.minHeight);
      await swipe(art,from,to);
      check(id,await slider.inputValue(),goal);
      check(id+" Höhe",await pane.evaluate(n=>n.style.minHeight),prior);
      if(mobile){
        await swipe(art,to,from,true);
        check(id+" Abbruch",await slider.inputValue(),goal);
        check(id+" Freigabe",await pane.evaluate(n=>n.style.minHeight),prior);
      }
      await slider.press("ArrowLeft");
      check(id+" Tastatur",await slider.inputValue(),String(Number(goal)-1));
    }
    const grid=await open("m08a01"),board=grid.locator(".tiles");
    const cells=()=>board.locator("button").evaluateAll(nodes=>nodes.slice(0,5).map(n=>Number(n.getAttribute("aria-pressed")==="true")).join(""));
    await swipe(board,[.1,.10],[.9,.10]);check("Licht an",await cells(),"11111");
    await swipe(board,[.9,.10],[.1,.10]);check("Licht aus",await cells(),"00000");
    const pen=await open("m11f01"),canvas=pen.locator(".content canvas"),info=pen.locator(".pad-reading");
    const clear=pen.getByRole("button",{name:"Leeren",exact:true});
    await clear.click();
    await swipe(canvas,[.65,.58],[.65,.58]);const target=await info.innerText();
    await clear.click();
    await swipe(canvas,[.42,.51],[.65,.58]);check("Stift",await info.innerText(),target);
    console.log("Letzter Punkt · "+key);
  }finally{await touch?.detach();await page.close();}
}
try{
  for(const [w,h] of [[1280,800],[390,844]])for(const calm of [false,true])await tour(w,h,calm);
  assert.deepEqual(problems,[]);
}finally{await browser.close();server.close();}
