import { sequence } from "../../shared/math/stage/sequence.js";
import { woodRound } from "../../shared/math/material/wood-round.js";
import { bench,shadow } from "../../shared/math/material/bench.js";
import { rollCircle } from "../../shared/math/models/roll-circle.js";
import { arc } from "../../shared/math/view/geometry.js";
import { decimal } from "../../shared/math/view/plot.js";
import { group,dot,box,label,line } from "../../shared/math/view/draw.js";

const table=bench("autumn",181,{foreground:false}),wheel=woodRound();
const dark="#112f2b",cream="#fff8d8",gold="#ffd876",mint="#9bf8ee",red="#d63a26";
function text(ctx,s,x,y,color=cream,max=620,size=32){
  label(ctx,s,x,y,{color,max,size,halo:dark,haloWidth:7});
}
function card(ctx,s,y=355){
  box(ctx,80,y-27,600,54,dark,14,cream);
  text(ctx,s,380,y,gold,569);
}
function bar(ctx,x,end,y,color){
  line(ctx,[[x,y],[end,y]],dark,11);
  line(ctx,[[x,y],[end,y]],color,5.6);
  for(const a of [x,end]){
    line(ctx,[[a,y-9],[a,y+9]],dark,9);
    line(ctx,[[a,y-9],[a,y+9]],color,4);
  }
}
function marker(ctx,x,y){
  dot(ctx,x,y,13,dark);
  dot(ctx,x,y,9.5,red,cream,3.8);
}
function inspect({ctx,m,index}){
  table(ctx,()=>{
    shadow(ctx,380,302,129,14);
    wheel(ctx,380,164,136);
    group(ctx,{opacity:m.range(1.7,3.25)},()=>{
      bar(ctx,244,516,164,mint);
      dot(ctx,380,164,7,dark,cream,2);
      text(ctx,"d",380,130,mint);
    });
    group(ctx,{opacity:m.range(8,9.2)},()=>marker(ctx,380,300));
    card(ctx,index?"Start und Ziel der roten Marke":"Durchmesser d · durch die Mitte");
  });
}
const r=80,x0=380-r*Math.PI;
function roll({ctx,m,index}){
  const u=m.reduced?(m.range(.6,3.2)+m.range(5.2,8.2))/2:m.range(.8,8.1);
  const {x,y,length,alpha,mark}=rollCircle(r,u,x0,300);
  table(ctx,()=>{
    shadow(ctx,x,302,94,10);
    wheel(ctx,x,y,r,alpha);
    const v=m.range(16,18.3);
    group(ctx,{x,y,angle:alpha},()=>{
      bar(ctx,-r,r,0,mint);
      dot(ctx,0,0,6,dark,cream,2);
    });
    if(length>0){
      arc(ctx,[x,y],r,Math.PI/2,Math.PI/2+alpha,dark,10);
      arc(ctx,[x,y],r,Math.PI/2,Math.PI/2+alpha,gold,5.5);
      bar(ctx,x0,x,300,gold);
    }
    marker(ctx,...mark);
    if(u===1)text(ctx,"d",x,190,mint);
    if(index<2)card(ctx,index===0?"Ohne Rutschen":"Eine Radumdrehung · ein Umfang U");
    else{
      for(let j=0;j<3;j++){
        const a=x0+j*2*r,t=m.stagger(j,1.47,17.35,1.26);
        if(t===0)continue;
        bar(ctx,a,a+2*r*t,338,mint);
        if(t===1)text(ctx,"d",a+r,371,mint);
      }
      group(ctx,{opacity:m.range(22.5,24)},()=>{
        bar(ctx,x0+6*r,x0+2*r*Math.PI,338,gold);
        text(ctx,"Rest",668,371,gold,120,28);
      });
    }
    if(v>0)group(ctx,{opacity:v},()=>text(ctx,index===2?"Wie oft passt d in U?":"U ist etwas länger als 3 · d",380,60));
  });
}
function measure({ctx,m,index}){
  table(ctx,()=>{
    box(ctx,0,0,760,400,"#082121b8");
    [4,8,12].forEach((d,i)=>{
      const x=[121,359,611][i],r=d*8,u=Math.round(Math.PI*d*10)/10;
      group(ctx,{opacity:i===0?1:m.stagger(i,.56,0,.47)},()=>{
        shadow(ctx,x,153+r,1.08*r,r*.18);
        wheel(ctx,x,150,r);
        bar(ctx,x-r,x+r,150,mint);
        text(ctx,"d = "+d+" cm",x,39,mint,207,30);
        if(index>0){
          arc(ctx,[x,150],r,-Math.PI/2,-Math.PI/2+Math.PI*2*m.range(9,12.5),gold,4.2);
          text(ctx,"U ≈ "+decimal(u)+" cm",x,281,gold,217,30);
        }
        if(index>=2)text(ctx,decimal(u)+" : "+d+(i===2?" ≈ ":" = ")+decimal(u/d,i===1?4:2),x,351,cream,226,29);
      });
    });
    if(index<2)card(ctx,index?"Umfänge auf Millimeter gerundet":"Drei Deckel · ein Maßstab");
  });
}
function ratio({ctx,m,index}){
  table(ctx,()=>{
    box(ctx,0,0,760,400,"#052a28a8");
    const a=85+44*m.range(.35,6.6);
    shadow(ctx,182,162+a,140,11);
    wheel(ctx,182,160,a);
    arc(ctx,[182,160],a,0,Math.PI*2,gold,6);
    bar(ctx,182-a,182+a,160,mint);
    marker(ctx,182,160);
    if(index<2)text(ctx,"d",182,125,mint);
    else for(const sign of [-1,1])text(ctx,"r",182+sign*a/2,127,mint);
    text(ctx,["U : d","π = U : d","d = 2 · r","r = 3 cm"][index],530,94,gold,364,42);
    text(ctx,["immer gleich","π ≈ 3,14","U = π · d","d = 6 cm"][index],530,172,cream,367,41);
    if(index>0)text(ctx,["","3,14159…","U = 2 · π · r","U ≈ 18,85 cm"][index],530,250,mint,370,38);
    card(ctx,["Alle Kreise haben dieselbe Form.","π liest du als Pi.","Zwei Radien bilden den Durchmesser.","Eine Umdrehung · 6π cm"][index]);
  });
}
sequence([
  {paint:inspect,paper:"night",lines:[
    [0,"Wie weit rollt dieses Rad in einer Runde? Durch die Mitte von Rand zu Rand messen wir den Durchmesser d."],
    [8,"Wir markieren die Stelle, die jetzt unten ist. Wo berührt die rote Marke zum nächsten Mal den Tisch?"]
  ]},
  {paint:roll,paper:"night",lines:[
    [17,"Das Rad rollt, ohne zu rutschen. Der goldene Bogen ist genau so lang wie die Spur auf dem Tisch."],
    [26,"Die Marke ist wieder unten. Genau eine Runde liegt vor uns auf dem Holz. Ihre Länge heißt Umfang U."],
    [34,"Lege den Durchmesser mehrmals auf die Spur. Einmal, zweimal, dreimal. Dann bleibt noch ein kleines Stück übrig."],
    [43,"Der Umfang ist etwas länger als drei Durchmesser. Ist das bei einer kleineren Scheibe genauso?"]
  ]},
  {paint:measure,paper:"night",lines:[
    [51,"Drei Holzdeckel haben Durchmesser von vier, acht und zwölf Zentimetern. Jeder soll einmal abrollen."],
    [60,"So könnten unsere Messwerte aussehen. Die Länge jeder Spur ist auf einen Millimeter gerundet."],
    [68,"Wir teilen die Spurlänge durch den Durchmesser. Beide messen wir in Zentimetern. Die Einheit kürzt sich heraus."],
    [76,"Alle drei Ergebnisse liegen nahe bei 3,14. Schon das Runden erklärt die kleinen Unterschiede zwischen ihnen."]
  ]},
  {paint:ratio,paper:"night",lines:[
    [85,"Jeder Kreis lässt sich auf die Größe eines anderen bringen. Alle Längen wachsen dabei im selben Verhältnis, auch Umfang und Durchmesser."],
    [94,"Der genaue Quotient heißt Pi. Sein Zeichen ist π. Die Zahl 3,14 ist nur eine Näherung. Messen allein liefert nie alle Stellen.","π = U : d"],
    [104,"Von der Mitte zum Rand misst du den Radius r. Zwei Radien sind ein Durchmesser. Multipliziere ihn mit π für den Umfang.","U = π · d = 2 · π · r"],
    [114,"Bei drei Zentimetern Radius rollt das Rad sechs mal π Zentimeter weit. Erst ganz am Ende runden wir auf 18,85 Zentimeter.","U = 6π cm ≈ 18,85 cm"]
  ]}
],{cover:23});
