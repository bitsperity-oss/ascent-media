// Optional publication export. The player and Ascent packages never need Python.
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {readFile,mkdir} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {chromium} from "playwright";
import {load} from "../../../vision/mathematik/plan.mjs";
import {project} from "./data.js";

const resolve=path=>new URL(path,import.meta.url);
const dir=resolve("../../../.look/math/Studie/");
const markdown=await readFile(resolve("../../../vision/Mathematik.md"),"utf8");
const data=project(load(),markdown);
await mkdir(dir,{recursive:true});
const run=spawnSync("python3",["-B",fileURLToPath(resolve("study.py")),fileURLToPath(dir)],{
  stdio:["pipe","inherit","inherit"],input:JSON.stringify(data)
});
if(run.error)throw run.error;
if(run.status!==0)process.exit(run.status??1);

const browser=await chromium.launch();
try{
  const page=await browser.newPage({viewport:{width:830,height:1150},locale:"de",offline:true});
  await page.emulateMedia({media:"print"});
  const errors=[];
  page.on("pageerror",err=>errors.push(err.message));
  await page.goto(new URL("Mathematik.html",dir).href);
  const sizes=await page.evaluate(async()=>{
    await document.fonts.ready;
    for(const a of document.querySelectorAll("a[href]")){
      const path=a.getAttribute("href");
      if(!path.startsWith("https://")&&!(path.startsWith("#")&&document.getElementById(path.slice(1)))){
        throw Error("Link prüfen "+path);
      }
    }
    return Array.from(document.querySelectorAll("section"),s=>{
      const main=s.querySelector("main"),foot=s.querySelector("footer");
      const gap=()=>foot.getBoundingClientRect().top-main.getBoundingClientRect().bottom;
      let size=178;
      main.style.fontSize=size/10+"px";
      while(gap()<20&&size>120)main.style.fontSize=(--size)/10+"px";
      const overflow=Array.from(main.querySelectorAll("p,td,th,h2,h3,figure"))
        .find(node=>node.scrollWidth>node.clientWidth+1);
      if(gap()<16||main.scrollWidth>main.clientWidth+1||overflow){
        throw Error(s.id+" · Satzspiegel prüfen bei "+(overflow?.textContent.slice(0,95)??"Seitenende")+" · "+gap());
      }
      return size/10;
    });
  });
  assert.deepEqual(errors,[]);
  console.log("Seiten",sizes.length,"· Schriftgrößen in px",sizes.join(" "));
  const pdf=new URL("Mathematik.pdf",dir);
  await page.pdf({path:fileURLToPath(pdf),printBackground:true,preferCSSPageSize:true,outline:true,tagged:true});
  console.log(fileURLToPath(dir));
}finally{await browser.close();}
