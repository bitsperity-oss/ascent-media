import { sequence } from "../../shared/math/stage/sequence.js";
import { track } from "../../shared/math/core/motion.js";
import { duckweed } from "../../shared/math/material/duckweed.js";
import { group,label,box } from "../../shared/math/view/draw.js";
import { geometric } from "../../shared/math/models/series.js";
import { Fraction } from "../../shared/math/core/numbers.js";

const pond=duckweed(),row=geometric(new Fraction(1,32),2);
const days=[0,1,2,3,4,5].map(i=>row.term(i).number());
const view=track([0,[144,204,2.4]],[6,[190,185,1.66]],[13,[380,200,1]],[78,[380,200,1]]);
const progress=track([0,0],[12,0],[14,1],[19,1],[21,2],[26,2],[28,3],[32,3],[34,4],[38,4],[40,5],[50,5],[53,4],[64,4],[67,3],[70,3],[73,4],[75,4],[77,5]);
function film({ctx,m}){
  const n=m.at(progress),i=Math.floor(n),f=days[i]*2**(n-i);
  const [u,v,z]=m.at(view),guide=m.range(52,56)-m.range(62,64);
  group(ctx,{x:Math.min(0,380-z*u),y:200-z*v,sx:z},()=>{
    pond(ctx,f,m.reduced?0:m.t,{guide});
    const dusk=m.reduced?0:Math.sin(n*Math.PI)**2;
    box(ctx,0,0,760,400,"rgba(13,31,56,"+.36*dusk+")");
  });
  const a=Math.round(n);
  box(ctx,12,12,159,47,"#11352df5",15);
  label(ctx,Number.isInteger(n)?"Abend "+(a+1):"…",91,36,{size:27,color:"#fff9df"});
  group(ctx,{opacity:Number(Number.isInteger(n))*m.range(40,43)},()=>{
    const s=a===5?"ganz bedeckt":a===4?"½ bedeckt":"¼ bedeckt";
    box(ctx,533,337,214,50,"#11352df5",15);
    label(ctx,s,640,362,{size:26,color:"#fff5bd"});
  });
  group(ctx,{opacity:guide},()=>{
    for(const [x,s] of [[255,"½ grün"],[495,"½ frei"]]){
      box(ctx,x-59,168,118,48,"#0a281fdb",14);
      label(ctx,s,x,193,{size:28,color:"#fff5ce"});
    }
  });
}
sequence([{paper:"night",paint:film,lines:[
 [0,"Am linken Ufer des Waldteichs schwimmt ein schmaler grüner Saum."],
 [7,"Wir machen jeden Abend ein Bild aus genau derselben Höhe."],
 [14,"Zweiter Abend. Im Modell hat sich die bedeckte Fläche verdoppelt. Noch ist der Teich fast ganz blau."],
 [21,"Dritter Abend. Wieder doppelt so viel Grün. Wir behalten diese Regel bei, solange genug Platz ist."],
 [28,"Die neuen Flecken von heute wachsen morgen selbst mit. Wie lange wird noch Wasser frei bleiben?"],
 [34,"Präge dir die heutige Grenze ein. Hier beginnt der letzte Schritt."],
 [40,"Am sechsten Abend ist die Oberfläche zum ersten Mal ganz bedeckt. Wann war sie halb bedeckt?"],
 [47,"Drehen wir die Zeit um genau einen Tag zurück. Was macht eine Verdopplung rückwärts?"],
 [54,"Am fünften Abend war die Hälfte frei. Die Linie halbiert hier jede waagerechte Wasserstrecke und damit auch die Fläche."],
 [63,"Noch ein Abend zurück. Vom halben Teich bleibt die Hälfte. Das ist ein Viertel."],
 [71,"Zwei Schritte reichen vom Viertel zum Ganzen. Danach ist die Regel am Ende. Ein zweiter Teich entsteht nicht."]
]}],{cover:56});
