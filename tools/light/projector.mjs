// The studio is a single, offline origin. Route every request to the
// already built work. There is no server, microphone or user profile.
import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import { films } from "../../shared/light/catalogue.js";

export async function machine(){
  const gl=process.env.ANGLE||"gl-egl";
  return chromium.launch({channel:"chromium",headless:true,args:[
    "--disable-dev-shm-usage","--ignore-gpu-blocklist","--enable-gpu","--use-gl=angle","--use-angle="+gl,
    "--autoplay-policy=no-user-gesture-required",
    ...(gl==="vulkan"?["--enable-features=Vulkan","--disable-vulkan-surface","--enable-unsafe-webgpu"]:[]),
  ]});
}

export async function projector(browser,name,width=1280,height=720,playback=false){
  if(!films.some(f=>f.name===name))throw Error("Unknown film "+name);
  const local="works/"+name+"/";
  const page=await browser.newPage({viewport:{width,height},locale:"en-US"});
  const errors=[];
  page.on("pageerror",err=>{errors.push(err.message);console.error(err.message)});
  page.on("console",msg=>{
    if(msg.type()==="error"||msg.text().includes("Context Lost")){
      errors.push(msg.text());console.error(msg.text().slice(-1350));
    }
  });
  const types={html:"text/html; charset=utf-8",css:"text/css",js:"application/javascript",mp3:"audio/mpeg",
    png:"image/png",webp:"image/webp",woff2:"font/woff2",json:"application/json"};
  await page.route("**/*",route=>{
    const loc=new URL(route.request().url());
    const rel=loc.pathname.slice(1)||"index.html";
    if(loc.host!=="first.local"||! /^(fonts\/)?[a-zA-Z0-9-]+\.[a-z0-9]+$/.test(rel))return route.abort();
    return route.fulfill({path:local+rel,contentType:types[rel.split(".").at(-1)]});
  });
  if(!playback)await page.addInitScript(()=>{globalThis.firstLightPrint=true});
  await page.goto("https://first.local/",{timeout:100000});
  await page.waitForFunction(()=>!!globalThis.film?.score,undefined,{timeout:100000});
  const data=await page.evaluate(()=>{
    const canvas=document.querySelector("#picture"),gl=canvas.getContext("webgl2");
    const dbg=gl.getExtension("WEBGL_debug_renderer_info");
    const ink=document.querySelector("#ink");
    const print=document.createElement("canvas");
    const c=print.getContext("2d",{alpha:false});
    globalThis.measure=(w,h)=>{film.fit(w,h,true);print.width=w;print.height=h};
    globalThis.photograph=(t,cc=true,calm=false,format="image/jpeg",quality=.969)=>{
      const report=film.still(t,cc,calm);
      if(report.lost)throw new Error("Lost WebGL at "+t);
      if(format){
        c.drawImage(canvas,0,0);c.drawImage(ink,0,0);
        const image=print.toDataURL(format,quality).split(",")[1];
        return {...report,image};
      }
      return report;
    };
    return {duration:film.score.duration,audio:film.audio,renderer:dbg?gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL):"unknown"};
  });
  if(Math.abs(data.audio.duration-data.duration)>.04||!data.audio.duration)throw Error("Audio mismatch "+name);
  const check=()=>{if(errors.length)throw Error(errors.join("\n"))};
  check();
  return {page,check,...data};
}
