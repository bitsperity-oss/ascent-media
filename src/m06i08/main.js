import { sequence } from "../../shared/math/stage/sequence.js";
import { woodSectors } from "../../shared/math/scenes/wood-sectors.js";
import { sectorRow } from "../../shared/math/models/sector-row.js";
import { group,dot,box,line } from "../../shared/math/view/draw.js";
import { arc } from "../../shared/math/view/geometry.js";

const {stage,speak,wheel,lay,rowAt,compare}=woodSectors();
const cream="#fff7d5",amber="#ffcc58",teal="#94f9ec",dark="#102e2a";
const middle=[380,175],from=[184,185],to=[520,185];
function first({ctx,m,index}){
  stage(ctx);
  const a=m.range(8,10.6),r=124;
  wheel(ctx,...middle,r);
  group(ctx,{opacity:m.range(1,3.8)*(1-a)},()=>{
    arc(ctx,middle,r,0,Math.PI*2,amber,5.4);
    line(ctx,[middle,[504,175]],teal,7);
    speak(ctx,"r",443,143,teal);
  });
  group(ctx,{opacity:m.range(10.3,12.5)},()=>lay(ctx,sectorRow(r,8),middle,middle,()=>0));
  speak(ctx,index?"8 gleich große Kreisausschnitte":"Gesucht ist die Fläche des Deckels");
}
const eight=sectorRow(97,8);
function carry({ctx,m,index}){
  stage(ctx);
  dot(ctx,...from,97,"#f7eec216","#fffbd583",1.9);
  dot(ctx,...from,4,cream);
  const when=i=>m.reduced?m.stagger(Math.floor((7-i)/2),4,8.35,1.9):m.stagger(7-i,2,8.3,1.86);
  lay(ctx,eight,from,to,when);
  speak(ctx,["Die Spitzen treffen sich in der Mitte.","Ein Bogen unten, ein Bogen oben","Die Schnittkanten passen genau zusammen."][index]);
}
function edges({ctx,index,m}){
  stage(ctx);
  const row=rowAt(ctx,8),{target:[u,v]}=row.pieces[0];
  const a=[380+u,181+v],b=[380+u-row.w,181-v];
  if(index===0){
    speak(ctx,"4 Bögen · ein halber Umfang",380,61,amber);
    speak(ctx,"4 Bögen · ein halber Umfang",380,304,teal);
    speak(ctx,"U : 2 = π · r",380,345,cream);
  }else if(index===1){
    line(ctx,[a,b],teal,6);
    speak(ctx,"r",a[0]-63,181,teal);
    speak(ctx,"Links und rechts je ein Radius");
  }else{
    group(ctx,{opacity:m.range(18.5,20.2)},()=>compare(ctx,row));
    speak(ctx,"Innen · Parallelogramm",380,61,cream);
    speak(ctx,"Außen · Rechteck",380,331,amber);
  }
}
function closer({ctx,index,m}){
  stage(ctx);
  const n=[16,32,64,128][m.t<5?0:m.t<9?1:m.t<14?2:3];
  const row=rowAt(ctx,n);
  compare(ctx,row);
  speak(ctx,n+" Keile",380,62);
  speak(ctx,index===0?"Die Bögen werden flacher.":index===1?"Innen und außen rücken zusammen.":"Auch hier bleibt noch ein Unterschied.");
}
function limit({ctx,index}){
  stage(ctx);
  const r=125,w=r*Math.PI,x=380-w/2,y=179-r/2;
  if(index===0)rowAt(ctx,128,380,179,r);
  else{
    box(ctx,x,y,w,r,"#b58747",0,cream);
    for(let i=0;i<32;i++){
      const u=x+i*w/32;
      line(ctx,[[u,y],[u,y+r]],"#6c40254c",1);
    }
    line(ctx,[[x,y],[x+w,y]],amber,6);
    line(ctx,[[x,y+r],[x+w,y+r]],teal,6);
  }
  speak(ctx,"U : 2 = π · r",380,70,amber);
  speak(ctx,"r",x-44,179,teal);
  speak(ctx,["Immer näher an der Rechteckform","Das Rechteck im Grenzfall","Fläche = Länge mal Höhe","A = π · r · r = π · r²"][index],380,323);
}
function example({ctx,m}){
  stage(ctx);
  wheel(ctx,208,186,122);
  line(ctx,[[208,186],[330,186]],dark,11);
  line(ctx,[[208,186],[330,186]],teal,6);
  speak(ctx,"3 cm",267,151,teal,112);
  speak(ctx,"Fläche",522,89);
  speak(ctx,"π · 3 cm · 3 cm",520,153,amber,322);
  group(ctx,{opacity:m.range(2,3.5)},()=>speak(ctx,"= 9π cm²",520,215,cream));
  group(ctx,{opacity:m.range(5.3,6.6)},()=>speak(ctx,"≈ 28,27 cm²",520,276,teal,314));
  speak(ctx,"Rand in cm · Fläche in cm²",380,338);
}
sequence([
  {paint:first,paper:"night",lines:[
    [0,"Für den Rand des Deckels kennen wir die Länge. Wie viel Papier brauchen wir, um die ganze Scheibe zu bedecken?"],
    [8,"Zeichne den Deckel auf Papier nach. Zerlege den Kreis durch die Mitte in acht gleiche Keile. Sie heißen Kreissektoren."]
  ]},
  {paint:carry,paper:"night",lines:[
    [17,"Jeder Keil hat außen einen Bogen. Seine beiden geraden Seiten reichen von der Kreismitte zum Rand. Das sind Radien."],
    [25,"Drehe den ersten Keil mit dem Bogen nach unten. Setze den zweiten andersherum daneben. Die Radien passen genau."],
    [34,"Lege so alle acht Teile in eine Reihe. Kein Stück fehlt. Wo steckt jetzt die Kreislinie?"]
  ]},
  {paint:edges,paper:"night",lines:[
    [43,"Oben liegen vier Bögen, unten vier. Auf jeder Seite liegt genau der halbe Umfang. Das ist π mal Radius.","U : 2 = π · r"],
    [52,"Die beiden kurzen Seiten außen sind Radien. Sie stehen noch schräg. Und oben und unten sind die Ränder gewellt."],
    [61,"Verbinde die Enden der Bögen gerade. Innen entsteht ein Parallelogramm. Außen legen wir ein Rechteck um alle Teile."]
  ]},
  {paint:closer,paper:"night",lines:[
    [70,"Teile die gleiche Scheibe feiner. Die Bögen werden kürzer und flacher, die schrägen Seiten richten sich auf."],
    [79,"Die Reihe hat immer genau die Kreisfläche. Sie bedeckt das innere Parallelogramm und passt ins äußere Rechteck."],
    [86,"Schon bei 128 Teilen ist der Unterschied kaum zu sehen. Doch auch diese Reihe hat noch einen welligen Rand."]
  ]},
  {paint:limit,paper:"night",lines:[
    [94,"Die geraden Stücke zusammen nähern sich der Länge der Bögen an. Die Höhe nähert sich dem Radius."],
    [103,"Wir denken uns die Teilung immer feiner. Beide Vergleichsflächen nähern sich derselben Rechteckfläche."],
    [111,"Dazwischen liegt die feste Kreisfläche. Sie muss also genau so groß sein wie jenes Rechteck mit Länge π mal r und Höhe r."],
    [121,"Wir multiplizieren Länge und Höhe. Das kleine Quadratzeichen sagt, dass wir den Radius zweimal als Faktor nehmen.","A = π · r²"]
  ]},
  {paint:example,paper:"night",lines:[
    [131,"Bei drei Zentimetern Radius sind es neun mal π Quadratzentimeter. Jetzt geht es um die Fläche. Achte auf die Einheit.","A = 9π cm² ≈ 28,27 cm²"]
  ]}
],{cover:34});
