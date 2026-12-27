import { el, button } from "../../shared/math/stage/dom.js";
import { scenes } from "../../shared/math/scenes/tasting.js";
import { picture } from "../../shared/math/view/picture.js";
import { paper } from "../../shared/math/material/fibre.js";

paper();
const main=document.querySelector("main");
const calm=matchMedia("(prefers-reduced-motion: reduce)");
let start=performance.now(), elapsed=0, playing=false;
const renderers=[];
const control=button("Szenen bewegen",()=>{
  if(playing) elapsed+=(performance.now()-start)/1000;
  start=performance.now();
  playing=!playing;
  control.textContent=playing?"Anhalten":"Szenen bewegen";
  renderers.forEach(view=>view.request());
},null,"primary");
const range=el("input",{type:"range",min:"0",max:"16",step:"0.02",value:"0","aria-label":"Gemeinsamer Zeitversatz in Sekunden"});
range.oninput=()=>{
  if(playing) control.click();
  elapsed=range.valueAsNumber;
  renderers.forEach(view=>view.request());
};
main.append(el("span",{class:"brand"},"Ascent · Mathematics"),el("h1",{},"Das Atelier"),
  el("div",{class:"tools"},control,range,el("a",{href:"studio.html"},"Kiesel ausprobieren →"),
    el("a",{href:"components.html"},"Bausteine finden →")));
const grid=el("section");
main.append(grid);
scenes.forEach(([title,paper,paint,offset],index)=>{
  const canvas=el("canvas",{"aria-label":title,role:"img"});
  const figure=el("figure",{},canvas,el("figcaption",{},el("small",{},"0"+(index+1)),title));
  grid.append(figure);
  renderers.push(picture(canvas,time=>{
    const t=(elapsed+(playing?(time-start)/1000:0))%16;
    if(index===0) range.value=t;
    return {t:(t+offset)%16,paint,paper,playing,reduced:calm.matches&&!playing};
  }));
});
