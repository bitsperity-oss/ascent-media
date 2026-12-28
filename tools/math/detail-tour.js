// Real Ascent shell, including iframe focus and native scrolling. These
// assertions concern the reader, independent of any particular rendering.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { player } from "./server.js";

const cases=[
  ["m07c02",45.7,390,844,"de",false,2],
  ["m07b02",14.4,390,844,"de"],
  ["m08d04",57.7,320,640,"de"],
  ["m12f04",202,320,640,"de",false,2],
  ["m11i03",129.7,390,844,"en",true,2],
  ["m07f02",108,1280,800,"de"],
  ["m13l01",2,1280,800,"en",true],
  ["m13f04",181,844,390,"en",false,2],
  ["m12j02",120,667,375,"de",true],
  ["m10k02",209,568,272,"de"],
  ["m13j02",124,680,327,"de",true],
  ["m07a08",29,390,844,"de"],
  ["m08a04",42,820,713,"en"],
  ["m08d04",92,390,844,"de",true],
  ["m13b04",52.5,390,844,"en"],
  ["m11i03",129.7,1280,800,"de",true],
  ["m12f04",209,1280,800,"en"]
];
const {address,server}=await player();
const browser=await chromium.launch();
const out=".look/math/detail/";
await mkdir(out,{recursive:true});

async function tour(id,t,width,height,lang,calm=false,dpr=1){
  const key=[id,width,lang,calm?"calm":"run"].join("-");
  const touch=width<1000;
  const page=await browser.newPage({viewport:{width,height},locale:lang,hasTouch:touch,
    reducedMotion:calm?"reduce":"no-preference",deviceScaleFactor:dpr});
  const errors=[];
  page.setDefaultTimeout(10000);
  page.on("pageerror",error=>errors.push(String(error)));
  page.on("console",msg=>{if(msg.type()==="error")errors.push(msg.text());});
  page.on("request",r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(address))errors.push(r.url());});
  try{
    await page.goto(address+"?single&language="+lang+"#"+id);
    const frame=await (await page.waitForSelector("iframe")).contentFrame();
    const at=s=>frame.locator(s);
    const wait=async(n=5)=>frame.evaluate(async n=>{
      await document.fonts.ready;
      while(n-->0)await new Promise(r=>requestAnimationFrame(r));
    },n);
    const snap=label=>page.screenshot({path:out+key+"-"+label+".png"});
    const press=async key=>{await page.keyboard.press(key);await wait(2);};
    const still=at(".still-open"),port=at(".detail-port"),seek=at('[aria-label="Filmzeit"]');
    const plus=at('.detail button[aria-label="Vergrößern"]');
    const leave=at(".detail-leave");
    async function read(){
      await wait();
      const state=await frame.evaluate(()=>{
        const el=s=>document.querySelector(s),port=el(".detail-port"),image=port.querySelector("canvas");
        const thumb=el(".detail-mini canvas"),mark=el(".detail-mini span");
        const cropped=[...document.querySelectorAll(".detail,.detail-tools,.detail button,.detail-well,.detail-notes,.detail-copy")].filter(e=>{
          const r=e.getBoundingClientRect();
          return r.left<-.5||r.top<-.5||r.right>innerWidth+.5||r.bottom>innerHeight+.5||e.scrollWidth>e.clientWidth+1;
        }).map(el=>el.className);
        return {
          cropped,playing:el("main").dataset.playing,aria:el(".film-panel canvas").getAttribute("aria-label")===image.getAttribute("aria-label"),
          caption:el(".caption").textContent===el(".detail-copy p").textContent,
          math:el(".symbol").textContent===(el(".detail-copy strong")?.textContent??""),
          time:el('[aria-label="Filmzeit"]').value,
          opacity:thumb.getContext("2d").getImageData(5,5,1,1).data[3],
          focus:el(".detail").contains(document.activeElement),
          zoom:Number.parseFloat(el(".detail-level output").textContent.replace(",",".")),
          center:[(parseFloat(mark.style.left)+parseFloat(mark.style.width)/2)/100,
            (parseFloat(mark.style.top)+parseFloat(mark.style.height)/2)/100],
          horizontal:parseFloat(mark.style.width)/100,
          left:port.scrollLeft,span:port.scrollWidth-port.clientWidth,
          image:[image.clientWidth,image.clientHeight,image.width,image.height],
          draws:window.sample?.draws,ink:window.sample?.ink
        };
      });
      assert.deepEqual(state.cropped,[],key);
      assert.equal(state.playing,"false",key);
      for(const field of ["aria","caption","math","focus"])assert.ok(state[field],key+" "+field);
      assert.equal(state.opacity,255,key);
      const [w,h,a,b]=state.image;
      assert.ok(Math.max(a,b)<=4096&&a>0&&b>0,key);
      assert.ok(Math.abs(a*h-b*w)<=.51*(w+h),key+" proportions");
      return state;
    }
    await at('.film-nav button[aria-label="Film starten"]').click();
    await at('.film-nav button[aria-label="Pause"]').waitFor();
    await wait();
    await still.click();
    const paused=await read();
    await press("Escape");
    await at("dialog").waitFor({state:"detached"});
    assert.equal(await seek.inputValue(),paused.time);
    assert.ok(await still.evaluate(el=>el===document.activeElement));
    await seek.evaluate((el,t)=>{
      const sample=window.sample={draws:0,ink:[]};
      const proto=CanvasRenderingContext2D.prototype,clear=proto.clearRect,fill=proto.fillText;
      proto.clearRect=function(...args){
        if(this.canvas.closest(".detail-port"))sample.draws++;
        return clear.apply(this,args);
      };
      proto.fillText=function(...args){
        const owner=this.canvas.closest(".detail-port,.film-panel");
        if(owner&&String(args[0])==="+5"){
          const m=this.getTransform();
          const px=Number(this.font.match(/([\d.]+)px/)?.[1])*Math.hypot(m.c,m.d)*this.canvas.clientWidth/this.canvas.width;
          sample.ink.push([owner.classList[0],px]);
        }
        return fill.apply(this,args);
      };
      el.value=t;el.dispatchEvent(new Event("input",{bubbles:true}));
    },t);
    await wait();
    await snap("still");
    await still.click();
    const opened=await read();
    await snap("open");
    assert.equal(Number(opened.time),t);
    if(width<500)assert.ok(opened.zoom>=2);
    if(id==="m07c02"){
      const px=selector=>opened.ink.find(([owner])=>owner===selector)?.[1];
      assert.ok(px("film-panel")<8&&px("detail-port")>14,JSON.stringify(opened.ink));
      console.log("Skala +5 in CSS-Pixeln",px("film-panel").toFixed(2),px("detail-port").toFixed(2));
    }
    if(id==="m07b02")assert.ok(opened.center[0]>.7,"second vessel");
    if(id==="m08d04"&&width===390)assert.ok(opened.center[0]>.66,"second ribbon");
    if(id==="m08d04"&&width===320)assert.ok(opened.center[0]<.27,"proof line");
    if(id==="m12f04"&&width===320)assert.ok(opened.center[0]<.4,"first integral");
    if(id==="m11i03"&&width===390){
      const [x]=opened.center,r=opened.horizontal/2;
      assert.ok(x-r<18/760&&x+r>343/760,"complete table including both labels");
    }
    await plus.click();
    const bigger=await read();
    assert.ok(bigger.zoom>opened.zoom&&bigger.image[2]>opened.image[2]);
    assert.ok(bigger.draws>opened.draws);
    await snap("plus");
    await press("Home");
    const centered=await read();
    assert.ok(centered.center.every(x=>Math.abs(x-.5)<.004));
    await press("ArrowRight");
    const right=await read();
    assert.ok(right.left>centered.left);
    await press("Shift+ArrowLeft");
    const left=await read();
    assert.ok(left.left<centered.left);
    assert.equal(left.draws,bigger.draws,"panning must not redraw");
    await press("0");
    const full=await read();
    assert.equal(full.zoom,1);
    assert.equal(full.span,0);
    await snap("full");
    const target=await at(".detail-mini").boundingBox();
    const args=[target.x+target.width*.9,target.y+target.height*.5];
    if(touch)await page.touchscreen.tap(...args);
    else await page.mouse.click(...args);
    const chosen=await read();
    assert.ok(chosen.zoom>=2&&Math.abs(chosen.center[0]-Math.min(.9,1-chosen.horizontal/2))<.01,key+" overview");
    await port.focus();
    await press("Home");
    const before=await read(),r=await port.boundingBox();
    const x=r.x+r.width*.6,y=r.y+r.height*.5;
    if(touch){
      const session=await page.context().newCDPSession(page);
      const finger=(type,dx)=>session.send("Input.dispatchTouchEvent",{type,touchPoints:dx===null?[]:[{x:x-dx,y}]});
      await finger("touchStart",0);
      for(const dx of [20,45,65,84,86,86]){await finger("touchMove",dx);await wait(1);}
      await finger("touchEnd",null);
      await session.detach();
    }else{
      // The pointer can travel from press to release without a single
      // intermediate move event being delivered to the scroller.
      await port.evaluate(el=>el.addEventListener("pointermove",e=>{
        if(e.buttons)e.stopImmediatePropagation();
      },{capture:true}));
      await page.mouse.move(x,y);await page.mouse.down();
      await page.mouse.move(x-86,y,{steps:5});await page.mouse.up();
    }
    const dragged=await read();
    assert.ok(dragged.left>before.left+26,key+" drag");
    assert.equal(dragged.draws,before.draws);
    await press("-");
    const smaller=await read();
    assert.ok(smaller.zoom<chosen.zoom);
    await press("=");
    assert.equal((await read()).zoom,chosen.zoom);
    if(width===390){
      await page.setViewportSize({width:height,height:width});
      assert.equal((await read()).time,opened.time);
      await snap("rotate");
      await page.setViewportSize({width,height});
      assert.equal((await read()).time,opened.time);
    }
    await leave.click();
    await at("dialog").waitFor({state:"detached"});
    await wait();
    assert.equal(await seek.inputValue(),opened.time);
    const drawing=at(".film-panel canvas");
    await drawing.scrollIntoViewIfNeeded();
    const box=await drawing.boundingBox();
    await drawing.click({position:{x:.69*box.width,y:.5*box.height}});
    assert.ok((await read()).center[0]>.63,key+" selected point");
    await press("Escape");
    await at("dialog").waitFor({state:"detached"});
    await at(".script summary").click();
    await at(".script[open] button").nth(1).click();
    await wait();
    assert.notEqual(await seek.inputValue(),opened.time);
    await still.click();
    await read();
    await press("Escape");
    await at("dialog").waitFor({state:"detached"});
    await at(".script summary").click();
    await at('.film-nav button[aria-label="Start"]').click();
    await at('.film-nav button[aria-label="Pause"]').waitFor();
    assert.deepEqual(errors,[]);
    console.log(key,"· Lupe, Fokus, Bewegung, Schrift und Rückkehr");
  }finally{await page.close();}
}
try{
  const ids=process.argv.slice(2);
  const selected=cases.filter(([id])=>!ids.length||ids.includes(id));
  assert.ok(selected.length);
  for(const settings of selected)await tour(...settings);
}finally{await browser.close();server.close();}
