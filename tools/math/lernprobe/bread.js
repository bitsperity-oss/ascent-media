import { loaf,breadBoard } from "../../../shared/math/material/loaf.js";
import { pondRope } from "../../../shared/math/scenes/pond-rope.js";
import { palette } from "../../../shared/math/material/editions.js";
import { box,line,label,dot,group } from "../../../shared/math/view/draw.js";
import { arc } from "../../../shared/math/view/geometry.js";
import { unfold } from "../../../shared/math/scenes/unfold.js";
import { number,choice } from "../../../shared/math/tasks/answer.js";
import { clamp } from "../../../shared/math/core/numbers.js";

export function bread(index){
  if(index===2)return {alt:"Drei Pfähle mit den Nummern 0, 1 und 2. Die Entfernung von 0 bis 1 ist eine Einheit.",
    paint:ctx=>pondRope(4,2).show(ctx,palette("tide"),{pos:0,notches:0,text:"Sieben Viertelschritte"})};
  if(index===1)return {alt:"Ein sechs Zentimeter langes Brotstück. Wie lang war das ganze Brot?",
    paint(ctx){
      breadBoard()(ctx);
      loaf()(ctx,308,125,576,109,{to:.25});
      line(ctx,[[308,274],[452,274]],"#195341",4);
      for(const x of [308,452])line(ctx,[[x,264],[x,284]],"#195341",4);
      label(ctx,"6 cm",380,318,{size:36});
      label(ctx,"ein Viertel",380,74,{size:42});
    }};
  return {alt:"Zwei gleich breite Brote beginnen an derselben Stelle. Das obere ist 24 cm, das untere 10 cm lang.",
    paint(ctx){
      breadBoard()(ctx);
      for(const [i,n] of [24,10].entries()){
        const y=81+164*i;
        loaf({rye:i===1})(ctx,92,y,24*n,85);
        label(ctx,n+" cm",92+12*n,y-30,{size:34});
      }
    }};
}

export function walkAround(){
  const center=[182,171],r=121;
  const angle=t=>-Math.PI/2+2*Math.PI*t;
  const point=t=>[center[0]+r*Math.cos(angle(t)),center[1]+r*Math.sin(angle(t))];
  return {goal:"Einmal um den Teich",
    fields:[
      number("length","Länge von drei Siebteln",21,{unit:"m",wrong:"Teile das gemessene Stück zunächst in zwei gleich lange Schritte. Wie lang wären drei solche Schritte?"}),
      choice("loop","Bei der Marke 50 m",{one:"Ich bin noch auf der ersten Runde.",exact:"Hier endet die erste Runde.",two:"Die zweite Runde hat schon begonnen."},"two",
        {wrong:"Wie weit kommst du in sieben Schritten von je einem Siebtel?"})
    ],
    transfer:"Zeichne den Weg als gerade Strecke und markiere 50 m und 100 m. Landest du nach 100 m auf dem Rundweg wieder am selben Ort wie nach 50 m?",
    sample:"Nach 49 m kommst du zum ersten Mal wieder am Start an, nach 98 m zum zweiten Mal. Bei 100 m bist du schon zwei Meter in Runde drei. Der Punkt liegt auf dem Rundweg einen Meter weiter als die 50-m-Marke.",
    picture:unfold({paper:"meadow",body:342,develop:3.7,rest:2,
      alt:"Eine Runde mit sieben gleich langen Abschnitten. Zwei davon bilden das gemessene Stück von 14 m.",
      explain:"Drei Abschnitte reichen bis 21 m. Die Runde endet bei 49 m. Nach einem weiteren Meter ist die Markierung schon wieder am Anfang des ersten Abschnitts.",
      start:"2/7 der Runde sind 14 m",finish:"50 m = 49 m + 1 m",
      draw({ctx,p,progress:t}){
        const full=clamp((t-.3)/.55);
        dot(ctx,...center,r-14,"#85c2bc");
        dot(ctx,...center,r-28,"#a4d5cc");
        arc(ctx,center,r,angle(0),angle(1),"#c9b181",23);
        arc(ctx,center,r,angle(0),angle(2/7),p.mark,19);
        if(t>0)arc(ctx,center,r,angle(2/7),angle((2+clamp(t/.3)+4*full)/7),p.other,18);
        for(let i=0;i<7;i++)dot(ctx,...point(i/7),7,p.paper,p.ink,3);
        label(ctx,"Start",center[0],91,{size:29,color:p.ink});
        const turn=2/7+clamp(t/.3)/7+4*full/7+clamp((t-.85)/.15)/49;
        dot(ctx,...point(turn),11,"#efab33",p.ink,3);
        const row=(i,s,v,f=1)=>group(ctx,{opacity:f},()=>{
          box(ctx,367,32+92*i,361,72,p.soft,12);
          label(ctx,s,385,68+92*i,{size:30,color:p.ink,align:"left"});
          label(ctx,v,704,68+92*i,{size:35,color:p.ink,align:"right"});
        });
        row(0,"2 Schritte","14 m");
        row(1,"3 Schritte","21 m",clamp((t-.25)*9));
        row(2,"7 Schritte","49 m",clamp((t-.78)*9));
      }})
  };
}
