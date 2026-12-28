import { sequence } from "../../shared/math/stage/sequence.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { shears } from "../../shared/math/material/shears.js";
import { group,dot,line,label,box,arrow } from "../../shared/math/view/draw.js";
import { polar,rad } from "../../shared/math/models/geometry.js";
import { arc } from "../../shared/math/view/geometry.js";
import { angleFace } from "../../shared/math/view/angle-face.js";

const table=forestTable(),ink="#103931",cream="#fff4cc",gold="#ffcb64";
function scissors({ctx,m}){
  table(ctx);
  const c=[236,200],t=m.t,opening=40+20*m.range(3.6,7)+30*m.range(42.2,48.5);
  const len=224-99*m.range(29.35,33.6)+99*m.range(35.3,39.4);
  const point=sign=>polar(c,len,sign*rad(opening/2));
  group(ctx,{opacity:1-m.range(24.6,27.5)},()=>shears(ctx,...c,opening,{length:224}));
  group(ctx,{opacity:m.range(20.3,26)},()=>{
    dot(ctx,...c,176,"#103832de","#e2b363",2.4);
  });
  group(ctx,{opacity:m.range(12.25,14.4)},()=>{
    for(const sign of [-1,1]){
      line(ctx,[c,point(sign)],ink,9.5);
      arrow(ctx,c,point(sign),cream,5.4,19);
    }
    arc(ctx,c,70,-rad(opening/2),rad(opening/2),ink,10);
    arc(ctx,c,70,-rad(opening/2),rad(opening/2),gold,6.1);
  });
  group(ctx,{opacity:m.range(8.8,9.6)},()=>{
    dot(ctx,...c,11,gold,ink,3.8);
    box(ctx,175,223,72,48,ink,8,cream);
    label(ctx,"S",211,248,{size:31,color:cream});
  });
  const title=t<8?"Öffnung":t<12?"Scheitel S":t<20?"Schenkel":t<42?"gleicher Winkel":"neue Öffnung";
  box(ctx,483,121,255,158,ink,13,cream);
  label(ctx,title,611,170,{color:cream,size:31,max:235});
  const text=t<18?"?":opening===60?"60°":opening===90?"90°":"…";
  label(ctx,text,611,234,{color:gold,size:46});
}
const stops=[[0,0,"keine Drehung"],[45,13.4,"über 0°, unter 90°"],[90,21.8,"Vierteldrehung"],
  [130,30.4,"über 90°, unter 180°"],[180,38.3,"halbe Drehung"],[260,47.2,"über 180°, unter 360°"],[360,57.1,"ganze Drehung"]];
function circle({ctx,m}){
  table(ctx);
  const j=stops.findLastIndex(([,start])=>start<=m.t);
  const [target,start,detail]=stops[j];
  const u=j?m.range(start,start+[0,3.1,2.4,3.3,3.9,5,5.2][j]):1;
  const previous=stops[Math.max(0,j-1)][0];
  const d=previous+(target-previous)*u;
  angleFace(ctx,d,{settled:u===1,detail});
}
sequence([
  {paint:scissors,paper:"night",lines:[
    [0,"Wo misst man die Öffnung einer Schere? An den Spitzen oder am Gelenk? Beobachte die Bewegung."],
    [8,"Das Gelenk bleibt stehen. Dort beginnt unser Winkel. Dieser gemeinsame Anfangspunkt heißt Scheitel. Wir nennen ihn S."],
    [16,"Von S aus zeigt je ein Strahl in Richtung einer Spitze. Diese beiden Strahlen heißen Schenkel. Der goldene Bogen markiert die Öffnung."],
    [25,"Denke die Schere weg. Von beiden Strahlen zeichnen wir erst lange, dann kurze Stücke. Pass auf die Öffnung auf."],
    [34,"Die Pfeilspitzen rücken wieder auseinander. Doch die Richtungen bleiben gleich. Der Winkel bleibt bei sechzig Grad.","60°"],
    [42,"Jetzt drehen wir die Schenkel wirklich auseinander. Erst dadurch wird die Öffnung größer."]
  ]},
  {paint:circle,paper:"night",lines:[
    [52,"Eine volle Drehung teilen wir in 360 gleiche Schritte. Jeder Schritt heißt ein Grad. Wir starten rechts und drehen gegen den Uhrzeigersinn."],
    [61,"Noch kein Stück gedreht bedeutet Nullwinkel. Öffnungen größer als null und kleiner als neunzig Grad heißen spitz."],
    [70,"Bei einer Vierteldrehung stehen die beiden Schenkel senkrecht aufeinander. Genau neunzig Grad heißen rechter Winkel."],
    [80,"Mehr als ein rechter Winkel, aber weniger als eine halbe Drehung. Diesen Winkel nennt man stumpf."],
    [88,"Bei einer halben Drehung weisen die Schenkel in entgegengesetzte Richtungen. Der Winkel ist gestreckt."],
    [97,"Folge dem goldenen Bogen weiter. Zwischen einer halben und einer ganzen Drehung ist der Winkel überstumpf."],
    [107,"Nach einer ganzen Runde treffen sich die Schenkel wieder. Der volle Bogen zeigt die ganze Drehung von 360 Grad. Das ist der Vollwinkel."],
    [119,"Null Grad und 360 Grad haben dieselbe Endrichtung. Der durchlaufene Bogen macht den Unterschied. Darum markieren wir, welche Öffnung gemeint ist."]
  ]}
],{cover:16});
