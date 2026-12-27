import { observe } from "../../shared/math/stage/observe.js";
import { button,el } from "../../shared/math/stage/dom.js";
import { spotMap } from "../../shared/math/tasks/spot-map.js";
import { lilyPond } from "../../shared/math/material/jetty.js";
import { woodland,token } from "../../shared/math/material/trail.js";
import { rings } from "../../shared/math/material/ripple.js";
import { trace,dot,line,label,box,group } from "../../shared/math/view/draw.js";
import { pairs } from "../../shared/math/models/outcomes.js";
import "./shore.css";

const pond=lilyPond(88);
const colors=["#ffba47","#85ffdc","#ff967a"],names=["A · Honig","B · Minze","C · Koralle"];
const paths=[],pos=[];
const options=[0,1,2],routes=pairs(options);
for(let j=0;j<2;j++)for(const i of options){
  const x=139+228*j,y=76+124*i;
  const path=Array.from({length:45},(_,k)=>{
    const u=k/44;
    return [x+228*(u-.5),200+(y-200)*Math.sin(Math.PI*u)**1.37];
  });
  paths.push(path);pos.push([x,y]);
}
const shore=woodland(paths,{shore:464,bed:24});
const code=(a,b)=>"ABC"[a]+"ABC"[b];
const point=(a,b)=>[521+b*94,81+a*117];
function widget({container,record,update,ui}){
  let a=0,b=1,hits=new Set(),began;
  const spot=pos.map(([x,y],i)=>({x,y,w:114,h:114,name:(i<3?"Erster":"Zweiter")+" Kiesel "+names[i%3],
    pressed:()=>i%3===(i<3?a:b)}));
  const map=spotMap(container,{label:"Zwei Weggabelungen",spots:spot,
    select:i=>{if(i<3)a=i;else b=i-3;visit();},
    frame:t=>{
      const elapsed=(t-(began??=t))/1000;
      const calm=ui.calm.matches;
      return {paint,t:calm?4.8:elapsed,playing:!calm&&elapsed<5,reduced:calm};
    }});
  function paint({ctx,m}){
    pond(ctx,m.t);
    shore(ctx);
    const target=point(a,b);
    for(const [j,id] of [a,3+b].entries()){
      const path=paths[id],k=m.range(.62*j,.62*(j+1));
      line(ctx,path,"#233f38",16);
      line(ctx,trace(path,k),colors[id%3],10);
    }
    const last=paths[3+b].at(-1);
    line(ctx,trace([last,[498,200],target],m.range(1.24,1.96)),"#fff5b4",3,[6,6]);
    for(const [i,[x,y]] of pos.entries())token(ctx,x,y,35,i%3,{selected:spot[i].pressed()});
    for(const [j,x] of [32,254].entries()){
      dot(ctx,x,200,23,"#133d34","#fff9d8",2);
      label(ctx,j+1,x,200,{size:26,color:"#fff9df"});
    }
    for(const [i,j] of routes){
      const xy=point(i,j),seen=hits.has(code(i,j)),current=a===i&&b===j;
      if(!seen){dot(ctx,...xy,7,"#fffece80");continue;}
      group(ctx,{opacity:current?1:.8},()=>{
        const [x,y]=xy;
        box(ctx,x-38,y-25,76,50,"#0a2b31ea",23,current?"#fff0ae":"#89bc9b");
        for(const [z,k] of [i,j].entries())label(ctx,"ABC"[k],x+(z?15:-15),y,{size:27,color:colors[k]});
      });
      if(current)rings(ctx,...xy,65,m.t-1.6,{duration:2,aspect:.96,color:colors[j]});
    }
  }
  function visit(){
    hits.add(code(a,b));
    began=undefined;
    update("path",{a,b,n:hits.size});map.request();
  }
  container.append(el("div",{class:"by-water"},
    button("Farben tauschen",()=>{[a,b]=[b,a];visit();},"redo"),
    button("Wasser glätten",()=>{hits=new Set();visit();})));
  ui.calm.addEventListener("change",map.request);visit();
  return {destroy(){map.destroy();ui.calm.removeEventListener("change",map.request);}};
}
observe({lead:"Tippe bei 1 und 2 jeweils auf einen Kiesel. Auf dem See bleibt die Spur deiner beiden Farben. Tausche sie oder gehe mit derselben Farbe zweimal.",widget,
  comment:({path})=>path?code(path.a,path.b)+"   ·   "+(path.n===1?"eine Spur":path.n+" Spuren")+" im Wasser. "+(path.a===path.b?"Was passiert beim Tauschen gleicher Farben?":"Was wandert beim Tauschen an eine andere Stelle?"):""});
