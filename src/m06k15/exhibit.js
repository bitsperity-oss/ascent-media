import {herbarium,measurements,leafTicket,pressed,word,cream,spruce,flame} from "../../shared/math/scenes/herbarium.js";
import {group,line,dot,arrow} from "../../shared/math/view/draw.js";
import {boxDiagram,scale} from "../../shared/math/view/boxplot.js";
import {mix} from "../../shared/math/core/numbers.js";
import {leaves,times,pairValues,values} from "./cards.js";

const page=herbarium();
const x=i=>100+80*i;
export const positions=measurements.map((_,i)=>({x:x(i),y:193,w:79,h:134}));
export const spots=values.map((v,i)=>({point:[x(i),151],id:"ABCDEFGH"[i],size:79,name:v+" Millimeter"}));
export function shuffling({ctx,model}){
  page(ctx);
  word(ctx,"Blattlängen in mm",380,68,spruce,34);
  line(ctx,[[96,194],[664,194]],"#bf9450",3);
  model.order.forEach((v,i)=>{
    const [u,y]=model.positions[i];
    leafTicket(ctx,u,y,v,{selected:i===model.selected});
  });
  arrow(ctx,[126,292],[634,292],spruce,3,14);
  word(ctx,"kurz",124,328,spruce,30);
  word(ctx,"lang",635,328,spruce,30);
}
export function ordered({ctx,m}){
  page(ctx);
  word(ctx,"Von 32 bis 68 mm",380,67,spruce,35);
  values.forEach((n,i)=>{
    const u=x(i),len=1.42*n;
    pressed(ctx,u,207,len,{angle:-1.45,red:n===50});
    const pick=n>=60&&m.stagger(i-6,.58,1.3,.55)===1;
    leafTicket(ctx,u,256,n,{selected:pick});
  });
  group(ctx,{opacity:m.range(2.56,3.8)},()=>word(ctx,"Zwei Blätter ab 60 mm",380,327,spruce,33));
}
export function center({ctx,model,m}){
  page(ctx);
  const show=model.show;
  word(ctx,"Acht Messwerte in mm",380,65,spruce,34);
  for(const [i,n] of values.entries()){
    const pick=show?leaves.marks[2].slots.includes(i):model.values.pins?.includes(spots[i].id);
    const hide=show&&!pick?m.stagger(Math.min(i,7-i),.65,.3,.45):0;
    word(ctx,spots[i].id,x(i),105,spruce,29);
    leafTicket(ctx,x(i),151+70*hide,n,{selected:pick,accent:!!pick});
  }
  if(show){
    const t=m.range(2.5,3.78);
    for(const i of leaves.marks[2].slots)
      line(ctx,[[x(i),185],[mix(x(i),380,t),mix(185,237,t)]],flame,3.4);
    group(ctx,{opacity:m.range(3.47,4.32)},()=>word(ctx,"(50 + 52) : 2 = 51 mm",380,301,flame,40));
  }else{
    for(const f of [0,1])arrow(ctx,[106+548*f,258],[353+54*f,258],spruce,3.6,14);
    word(ctx,"Median",380,322,spruce,34);
  }
}
export function halves({ctx,model,m}){
  page(ctx);
  word(ctx,"Die vier kleineren",216,73,spruce,33,303);
  word(ctx,"Die vier größeren",544,73,spruce,33,303);
  line(ctx,[[380,53],[380,347]],"#7d4d29",3,[7,6]);
  values.forEach((v,i)=>{
    const upper=i>=4;
    const mark=leaves.marks[upper?3:1];
    const pick=model.show&&mark.slots.includes(i)&&m.t>=(upper?2.45:.5);
    leafTicket(ctx,x(i),146,v,{selected:pick,accent:upper});
  });
  for(const [j,mark] of [leaves.marks[1],leaves.marks[3]].entries()){
    const u=220+320*j,c=j?flame:spruce;
    if(!model.show){
      word(ctx,j?"Oberes Quartil":"Unteres Quartil",u,239,c,31,297);
      word(ctx,"?",u,307,c,38);
    }else{
      const k=m.range(.45+2*j,1.45+2*j);
      for(const i of mark.slots)line(ctx,[[x(i),179],[mix(x(i),u,k),mix(179,219,k)]],c,3);
      group(ctx,{opacity:m.range(1.16+j*2,2.1+j*2)},()=>{
        word(ctx,"("+mark.slots.map(i=>values[i]).join(" + ")+") : 2",u,261,c,34,297);
        word(ctx,mark.value+" mm",u,319,c,39);
      });
    }
  }
}

const s=scale(30,70,{left:88,right:672});
function axis(ctx,p){
  for(let n=30;n<=70;n++){
    const u=s.x(n);
    const major=n%10===0,mid=n%5===0;
    line(ctx,[[u,305],[u,mid?276:290]],p.ink,major?3.7:mid?2.8:1.75);
    if(major)word(ctx,n,u,333,spruce,30);
  }
  line(ctx,[[s.left,304],[s.right,304]],spruce,2);
}
export function geometry({ctx,p,m}){
  page(ctx);
  word(ctx,"Fünf Marken in mm",380,66,spruce,33);
  axis(ctx,p);
  for(const [i,n] of leaves.summary.marks.entries()){
    const k=m.stagger(i,.41,.13,1.34);
    const u=s.x(n),y=mix(301,184,k);
    if(k>0)line(ctx,[[u,y],[u,304]],i===2?flame:spruce,2.1,[7,6]);
    if(k===1)word(ctx,n,u,106,i===2?flame:spruce,30);
    dot(ctx,u,y,6,i===2?flame:spruce);
  }
  if(m.t>3)boxDiagram(ctx,p,s,leaves.summary.marks,183,{h:81,ink:spruce,core:m.range(3,4.12),center:m.range(4.12,4.9),ends:m.range(4.9,5.77)});
}
export function changePair({ctx,p,m,model}){
  page(ctx);
  const target=leaves.summary.marks;
  const [a,b]=pairValues(model.values);
  const key=model.show&&a!==null&&b!==null&&a+b===116&&a>=57&&a<=58?[a,b]:[57,59];
  const changed=model.show&&m.t>=1.45;
  for(const [i,n] of values.entries()){
    const change=i===5||i===6;
    const value=change?model.show?changed?key[i-5]:n:[a,b][i-5]??"?":n;
    leafTicket(ctx,x(i),74,value,{selected:change,accent:change});
  }
  const fade=model.show?m.range(2.84,3.8):0;
  if(fade===0)word(ctx,"Oberes Quartil   58 mm",380,135,flame,32);
  else group(ctx,{opacity:fade},()=>{
    word(ctx,"("+key[0]+" + "+key[1]+") : 2 = 58 mm",380,135,flame,33);
  });
  boxDiagram(ctx,p,s,target,215,{h:65,ink:spruce});
  axis(ctx,p);
  if(model.show)group(ctx,{opacity:m.range(1.7,2.75)},()=>{
    const [a,b]=key.map(s.x);
    for(const [i,u] of [a,b].entries()){
      const y=215+(i?1:-1)*10;
      dot(ctx,u,y,7,flame,cream,2);
    }
  });
}
export function journey({ctx,p,m,model}){
  page(ctx);
  const {sorted,marks,q1,q3}=times.summary;
  const r=scale(6,18,{left:94,right:666});
  word(ctx,"Schulwege in Minuten",380,64,spruce,32);
  const show=model.show;
  sorted.forEach((v,i)=>{
    const pick=show&&v>=q1&&v<=q3&&m.stagger(i-1,.37,.31,.38)===1;
    leafTicket(ctx,x(i),121,v,{accent:false,selected:pick});
  });
  if(show){
    boxDiagram(ctx,p,r,marks,238,{h:57,ink:spruce});
    for(const [i,n] of marks.entries())word(ctx,n,r.x(n),i%2?184:294,i===2?flame:spruce,29);
    group(ctx,{opacity:m.range(2.42,3.51)},()=>word(ctx,"Fünf Werte von 8 bis 12",380,337,spruce,31));
  }else{
    word(ctx,"Wie viele liegen in der Box?",380,197,spruce,36);
    line(ctx,[[180,300],[580,300]],spruce,3);
    for(const u of [180,580]){
      line(ctx,[[u,274],[u,326]],spruce,3);
      word(ctx,"?",u,249,flame,29);
    }
  }
}
