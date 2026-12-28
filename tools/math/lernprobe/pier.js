import { measuringPier } from "../../../shared/math/material/measuring-pier.js";
import { leafBeetle } from "../../../shared/math/material/leaf-beetle.js";
import { box,line,label,dot,group,arrow } from "../../../shared/math/view/draw.js";
import { gradient } from "../../../shared/math/view/surface.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { number,choice } from "../../../shared/math/tasks/answer.js";
import { mix,clamp } from "../../../shared/math/core/numbers.js";

const blue="#0c4e60",red="#8b301a",cream="#fff4d8",ink="#0c302e";
function tag(ctx,x,y,s,w=140){
  box(ctx,x-w/2,y-26,w,52,ink,10);
  label(ctx,s,x,y,{size:31,color:cream,max:w-13});
}
export function pier(index){
  if(index===1)return {
    alt:"Ein gleich langes oberes und unteres Band. Das obere ist in Viertel geteilt, das untere in Sechstel.",
    paint(ctx){
      const {x,draw,length}=measuringPier();
      draw(ctx,0,{},()=>{
        for(const [n,y,col] of [[4,142,red],[6,207,blue]]){
          box(ctx,x(0),y,length,51,col,6);
          for(let i=1;i<n;i++)line(ctx,[[x(i/n),y],[x(i/n),y+51]],cream,4);
        }
      });
      tag(ctx,380,77,"Viertel");tag(ctx,380,332,"Sechstel");
    }};
  return {alt:"Beide Käfer sind an der linken Kante losgelaufen. Der obere legt ein Drittel zurück, der untere ein Viertel.",
    paint(ctx){
      const {draw,x,kerf}=measuringPier();
      draw(ctx,0,{},()=>{
        for(const [n,y,c] of [[3,166,red],[4,234,blue]]){
          const u=1/n;
          kerf(ctx,u,{upper:n===3,ink:c,depth:19,width:8});
          line(ctx,[[x(0),y],[x(u),y]],c,index===2?18:4,index===2?[]:[4,7]);
          leafBeetle(ctx,x(u),y,19,{blue:n===4,feel:0,path:x(u)-x(0)});
        }
      });
      tag(ctx,x(1/3),79,"1/3");tag(ctx,x(1/4),332,"1/4");
    }};
}
function shell(ctx,u){
  group(ctx,{x:u,y:186},()=>{
    box(ctx,-12,-12,84,21,"#614e30",10);
    for(const s of [-1,1]){
      const end=[s*9,-34];
      line(ctx,[[0,-5],end],"#413b23",3);
      dot(ctx,...end,4,"#332410",cream,1);
    }
    dot(ctx,0,-13,11,"#836c40","#423322");
    dot(ctx,39,-24,27,gradient(ctx.createLinearGradient(19,-40,72,5),"#fff0ad","#cb7130","#6f3618"),"#432619",2);
    const spiral=Array.from({length:84},(_,i)=>{
      const r=24-i*.26,a=i*.205;
      return [39+r*Math.cos(a),-24+r*Math.sin(a)];
    });
    line(ctx,spiral,"#813716",3);
    dot(ctx,0,10,6,cream,ink,2.4);
  });
}
export function snail(){
  let board;
  return {goal:"Das letzte Stück zurück",
    fields:[
      number("place","Abstand vom Start als Bruch","11/24",{unit:"m",placeholder:"… / …",wrong:"Wähle gleich lange Schritte, die zu Sechsteln und Achteln passen. Der zweite Weg führt zurück."}),
      choice("half","Vergleich mit einem halben Meter",{less:"Kürzer",equal:"Genau gleich lang",more:"Länger"},"less",
        {wrong:"Schreibe auch den halben Meter mit demselben Nenner wie deinen Abstand."})
    ],
    transfer:"Die Schnecke rutscht noch einmal 3/8 m zurück. Von welcher Stelle aus müsste sie diesmal losrutschen, um genau in der Mitte der Meterleiste zu landen?",
    sample:"Gehe vom Ziel aus rückwärts durch die Geschichte. Die Mitte liegt bei 4/8 m. Bevor die Schnecke zurückrutscht, muss sie 3/8 m weiter vorn sein, also bei 7/8 m. Zur Probe rechne 7/8 − 3/8 = 4/8.",
    picture:unfold({paper:"tide",body:400,develop:3.8,rest:2.1,
      alt:"Der Punkt am Kopf der Schnecke markiert fünf Sechstel des ganzen Meterbretts.",
      explain:"Die Schnecke gleitet vom zwanzigsten Strich neun kleine Schritte zurück. Der Punkt landet einen Schritt vor der Mitte beim elften von 24.",
      start:"5/6 m − 3/8 m",finish:"20/24 m − 9/24 m = 11/24 m",
      draw({ctx,progress:t}){
        board??=measuringPier();
        const {draw,x}=board,at=i=>x(i/24);
        const steps=clamp(t/.3),slip=clamp((t-.3)/.7);
        const u=mix(at(20),at(11),slip);
        draw(ctx,0,{},()=>{
          line(ctx,[[at(0),216],[at(24),216]],ink,4);
          group(ctx,{opacity:steps},()=>{
            for(let i=1;i<24;i++)line(ctx,[[at(i),207],[at(i),232]],ink,3);
            line(ctx,[[at(12),135],[at(12),266]],blue,4,[6,6]);
            if(slip>.09)arrow(ctx,[at(20),248],[u,248],red,6,15);
          });
          line(ctx,[[u,196],[u,216]],ink,3);
          shell(ctx,u);
        });
        tag(ctx,at(20),72,"5/6 m");tag(ctx,at(0)+26,331,"0 m",90);tag(ctx,at(24)-25,331,"1 m",90);
        group(ctx,{opacity:steps},()=>tag(ctx,at(12),331,"1/2 m"));
      }})
  };
}
