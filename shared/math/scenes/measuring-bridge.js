import { plankway } from "../material/plankway.js";
import { readRegion } from "../view/reading.js";
import { box,line,group,dot,label,polygon } from "../view/draw.js";
import { decimal } from "../view/plot.js";
import { mix } from "../core/numbers.js";
import { rational } from "../models/triple.js";

// Local scale across the planks, global scale above. A subinterval
// remains full-size for comfortable selection, even after many splits.
export const bridgeChoices=[
  {id:"left",x:250,y:270,w:316,h:154,name:"Linke Hälfte"},
  {id:"right",x:570,y:270,w:316,h:154,name:"Rechte Hälfte"},
  {id:"hit",x:410,y:467,w:277,h:104,name:"Mitte ist Nullstelle"}
];
const ink="#0c352e",cream="#fff7d5",amber="#ffdc81";
const sign=q=>q.n<0n?"<":q.n>0n?">":"=";
export function bridgeValue(q){
  const n=q.number();
  return Number.isFinite(n)&&Math.abs(n)<1e8&&(!n||Math.abs(n)>=1e-5)&&rational(Number(n.toFixed(5))).equals(q)?
    decimal(n,5):String(q).replace("-","−");
}
function plate(ctx,x,y,w,text,{color=cream,fill="#0b302ff5",size=29,h=53,edge="#ffe3a066"}={}){
  box(ctx,x-w/2,y-h/2,w,h,fill,13,edge);
  label(ctx,text,x,y+1,{color,size,max:w-13,weight:600});
}
export function measuringBridge(initial,seed){
  if(!initial.width.n)throw RangeError("Anfangsintervall ohne Breite");
  const deck=plankway(seed);
  const overall=x=>202+416*x.sub(initial.a.x).div(initial.width).number();
  return function(ctx,step,{time=0,selected="",known=false,controls=false,reveal=0,focus=1}={}){
    const {before:{a,b},test}=step;
    const A=overall(a.x),B=overall(b.x);
    deck(ctx,time);
    box(ctx,134,17,552,65,"#082625e8",25,"#fff4c647");
    for(const [x,q] of [[169,initial.a],[651,initial.b]])label(ctx,bridgeValue(q.x),x,49,{size:27,color:cream,max:60});
    line(ctx,[[202,49],[618,49]],"#6e9a86",7);
    line(ctx,[[A,49],[B,49]],amber,10);
    for(const [x,u] of [[A,90],[B,730]]){
      line(ctx,[[x,58],[u,188]],"#ffedb4bf",2.5,[6,6]);
      dot(ctx,x,49,7,cream,ink,2.1);
    }
    const half=selected==="left"?[90,410]:selected==="right"?[410,730]:null;
    if(half){
      const [x,y]=half;
      box(ctx,x,195,y-x,150,"#00473259",5);
      box(ctx,x+5,200,y-x-10,140,null,7,cream);
      line(ctx,[[x,326],[mix(x,y,focus),326]],cream,5.5);
    }
    for(const [i,x] of [90,410,730].entries()){
      const color=i===1?"#ac3a16":ink;
      line(ctx,[[x,188],[x,349]],"#ffeecb",8);
      line(ctx,[[x,188],[x,349]],color,4);
      polygon(ctx,[[x-14,189],[x,209],[x+14,189]],color,cream,1.8);
      if(i!==1){
        const q=i?b:a,key=i?"b":"a",pos=i?702:118;
        plate(ctx,pos,131,175,key+" = "+bridgeValue(q.x));
        plate(ctx,pos,411,177,"f("+key+") "+sign(q.y)+" 0");
      }
    }
    plate(ctx,410,131,200,"m = "+(known?bridgeValue(test.x):"?"),{color:amber});
    readRegion(ctx,298,94,224,384);
    if(controls){
      for(const {id,x,y,name} of bridgeChoices){
        const lit=selected===id;
        plate(ctx,x,y,id==="hit"?273:238,name,{h:id==="hit"?84:74,size:id==="hit"?26:29,
          fill:lit?amber:"#0c2e2cf5",color:lit?ink:cream,edge:lit?ink:"#ffe6aaa0"});
        if(lit&&id==="hit")dot(ctx,x,269,15,amber,ink,4);
      }
    }else if(known){
      group(ctx,{opacity:reveal},()=>{
        plate(ctx,410,438,216,"f(m) "+sign(test.y)+" 0",{color:amber,size:33,h:66});
      });
    }
  };
}
