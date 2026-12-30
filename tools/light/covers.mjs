import { build } from "esbuild";
import { mkdir, writeFile } from "node:fs/promises";
import { machine } from "./projector.mjs";
import { home, folders, select } from "./programme.mjs";

const request=select();
const path=home+"/"+folders.posters+"/";
await mkdir(path,{recursive:true});
const js=await build({entryPoints:["tools/light/keys.js"],bundle:true,format:"esm",target:"es2022",write:false});
const base="shared/together/public/";
const doc='<meta charset=utf-8><link href="/style.css" rel="stylesheet">'+
  '<canvas id="picture"></canvas><canvas id="ink"></canvas><script src="/plates.js" type="module"></script>';
const browser=await machine();
try{
  const page=await browser.newPage({viewport:{width:1600,height:1000}});
  const problems=[];
  page.on("pageerror",err=>problems.push(err.message));
  page.on("console",msg=>{if(msg.type()==="error")problems.push(msg.text())});
  await page.route("**/*",route=>{
    const loc=new URL(route.request().url()),f=loc.pathname.slice(1);
    if(loc.host!=="first.local")return route.abort();
    if(f==="")return route.fulfill({contentType:"text/html",body:doc});
    if(f==="plates.js")return route.fulfill({contentType:"text/javascript",body:js.outputFiles[0].text});
    if(f==="style.css")return route.fulfill({contentType:"text/css",path:"shared/light/style.css"});
    if(f==="star.webp"||/^fonts\/[a-z-]+\.woff2$/.test(f))return route.fulfill({path:base+f});
    if(/^[a-z]+\.png$/.test(f))return route.fulfill({path:"shared/light/assets/"+f});
    return route.abort();
  });
  await page.goto("https://first.local/");
  await page.waitForFunction(()=>Boolean(globalThis.plate),undefined,{timeout:65000});
  for(const {id,name,file} of request){
    for(const wide of [false,true]){
      const data=await page.evaluate(([i,wide])=>plate(i,wide),[id,wide]);
      if(problems.length)throw Error(problems.join("\n"));
      const target=wide?path+file+".jpg":"src/"+name+"/preview.webp";
      const image=Buffer.from(data,"base64");
      if(image.length<16000)throw Error("Empty artwork "+target);
      await writeFile(target,image);
      console.log(target,image.length);
    }
  }
}finally{await browser.close()}
