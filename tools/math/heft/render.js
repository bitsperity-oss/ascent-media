// Static, self-contained files under .look only. No account or running player needed.
import assert from "node:assert/strict";
import { mkdir,readFile,writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { books } from "./books.js";
import { documentOf } from "./layout.js";
import { load } from "../../../vision/mathematik/plan.mjs";

const folder=new URL("../../../.look/math/Klasse6/",import.meta.url);
const file=name=>readFile(new URL(name,import.meta.url));
async function embedded(){
  let css=(await file("book.css")).toString();
  for(const name of ["fraunces","plex-sans"]){
    const font=await file("../../../shared/math/type/"+name+".woff2");
    css=css.replace("/"+name+".woff2","data:font/woff2;base64,"+font.toString("base64"));
  }
  for(const name of ["Fraunces","IBM-Plex"]){
    const license=await file("../../../shared/together/public/fonts/OFL-"+name+".txt");
    css+="\n/* "+license.toString().replaceAll("*/","* /")+" */";
  }
  return `<style>${css}</style>`;
}

// Check the actual printable box after loading the font. A long prompt should
// fail the export instead of pushing its last lines over another exercise.
async function inspect(page,print){
  return page.evaluate(async printing=>{
    await document.fonts.ready;
    const problems=[];
    const note=(id,reason)=>problems.push([id,reason]);
    for(const family of document.fonts) if(family.status!=="loaded")note(family.family,family.status);
    for(const el of document.querySelectorAll(".page")){
      const body=el.querySelector(".content"),id=el.id;
      if(printing&&body.scrollHeight>body.clientHeight+1) note(id,"zu hoch um "+(body.scrollHeight-body.clientHeight)+" px");
      if(el.scrollWidth>el.clientWidth+1||body.scrollWidth>body.clientWidth+1)note(id,"zu breit");
      for(const chart of el.querySelectorAll("svg[role=img]")){
        const a=chart.getBBox(),b=chart.viewBox.baseVal;
        const {width,height}=chart.getBoundingClientRect();
        if(printing&&(Math.abs(width-b.width*96/25.4)>.3||Math.abs(height-b.height*96/25.4)>.3))note(id,"Maßstab stimmt nicht");
        if(a.x<-.8||a.y<-.8||a.x+a.width>b.width+.8||a.y+a.height>b.height+.8)note(id,"Grafik ragt über das Feld · "+chart.getAttribute("aria-label").slice(0,30));
      }
    }
    if(document.documentElement.scrollWidth>innerWidth+1) note("Fenster",innerWidth+" px");
    return problems;
  },print);
}

await mkdir(folder,{recursive:true});
const browser=await chromium.launch();
const problems=[];
try {
  const page=await browser.newPage({locale:"de-DE",offline:true});
  page.on("pageerror",error=>{throw error;});
  const style=await embedded();
  for(const [name,book] of books(load())){
    const html=documentOf(book,style),source=new URL(name+".html",folder);
    await writeFile(source,html);
    await page.goto(source.href);
    const issues=[];
    for(const width of [320,820,1280]){
      const print=width===1280;
      await page.setViewportSize({width,height:1100});
      await page.emulateMedia({media:print?"print":"screen",reducedMotion:print?"no-preference":"reduce"});
      const found=await inspect(page,print);
      for(const [id,message] of found)issues.push([name,width,id,message].join(" · "));
    }
    if(issues.length){problems.push(...issues);continue;}
    const pdf=await page.pdf({preferCSSPageSize:true,printBackground:true,tagged:true,outline:true});
    const pages=pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length;
    assert.equal(pages,book.pages.length,name+" · Seitenzahl");
    await writeFile(new URL(name+".pdf",folder),pdf);
    console.log(name,"·",pages,"Seiten ·",Math.round(pdf.length/1024),"KiB");
  }
} finally {
  await browser.close();
}
if(problems.length){console.error(problems.join("\n"));process.exitCode=1;}
else console.log(fileURLToPath(folder));
