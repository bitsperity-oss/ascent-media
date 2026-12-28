import { sequence } from "../../shared/math/stage/sequence.js";
import { seedDraw } from "../../shared/math/scenes/seed-draw.js";
import { series } from "../../shared/math/models/outcomes.js";
import { urn } from "../../shared/math/models/urn.js";
import { group,box,line } from "../../shared/math/view/draw.js";
import { frac,notation } from "../../shared/math/view/notation.js";
import { shareLine } from "../../shared/math/view/share-line.js";
import { ease,clamp } from "../../shared/math/core/numbers.js";

const {stage,seed,bag,record,note,word}=seedDraw();
const ink="#133c35",cream="#fff7d4",mint="#aaf3e4",gold="#ffcb64";
const four=[0,1,2,3],always=urn({R:3,H:1},1,{replace:true});
const without=urn({R:2,H:1},1);
const [red]=always.root.branches,[next]=without.root.branches;
const run=series({space:four,seed:4,n:8,test:x=>x<3});
const draws=run.samples.map(s=>s.draw);
function colours({ctx,index,m}){
  stage(ctx);
  bag(ctx,{shake:m.range(7.23,11.67)*2*Math.PI});
  word(ctx,"Zwei Farben",550,68,gold,37,342);
  for(const [i,s] of ["Rot","Hell"].entries()){
    const x=464+172*i;
    seed(ctx,i?3:2,x,171,68);
    word(ctx,s,x,272,cream,38);
  }
  note(ctx,index?"Jeder einzelne Samen hat dieselbe Chance.":"Sind beide Farben gleich wahrscheinlich?");
}
function tickets({ctx,index,m}){
  stage(ctx);
  word(ctx,"Vier gleich wahrscheinliche Möglichkeiten",380,47,gold,34,711);
  for(const i of four){
    const x=131+i*166;
    box(ctx,x-69,93,138,182,i===3?"#35413af2":ink,11,i===3?mint:cream);
    seed(ctx,i,x,155,57);
    word(ctx,i<3?"Rot "+(i+1):"Hell",x,238,cream,33,125);
  }
  const cover=m.range(7.39,11.43);
  line(ctx,[[62,289],[62,305],[62+470*cover,305]],gold,5.4);
  if(cover===1)line(ctx,[[532,305],[532,289]],gold,5.4);
  note(ctx,["Nummern helfen beim Unterscheiden.","Drei Wege zu Rot   ·   ein Weg zu Hell",
    "Rot   3 von 4      ·      Hell   1 von 4","Blind ziehen, zurücklegen, neu mischen"][index]);
}
function draw({ctx,m,index}){
  stage(ctx);
  const u=Math.min(8,m.t/4.48),j=Math.floor(u),t=u-j;
  const lift=m.reduced?Number(t>=.38&&t<.77):
    ease(clamp((t-.18)/.28))-ease(clamp((t-.64)/.31));
  const shake=m.reduced?0:Math.PI*2*ease(clamp(t/.18));
  bag(ctx,{take:draws[j],lift,shake});
  record(ctx,draws,Math.min(8,j+Number(t>=.5)));
  note(ctx,["R steht für rot   ·   H steht für hell","Eine Karte bleibt, der Samen geht zurück.",
    "Hell war möglich und wurde gezogen.","Nach jedem Zug liegen wieder vier im Beutel."][index]);
}
function observations({ctx,p,index,beat}){
  stage(ctx);
  box(ctx,27,19,706,301,ink,13,cream);
  for(const [i,[k,total,title]] of [[run.hits,run.count,"Beobachtet"],[...red.ratio,"Modell"]].entries()){
    const y=95+137*i;
    const t=i===0||index?1:beat.range(4.01,6.45);
    group(ctx,{opacity:t},()=>{
      word(ctx,title,248,y-38,i?mint:cream,32);
      shareLine(ctx,{part:k,total,x:79,y:y-3,w:438,h:45});
      notation(ctx,p,frac(k,total),630,y+3,{size:41,width:99,height:106,ink:cream});
    });
  }
  note(ctx,index?"Das Modell bleibt bei drei Vierteln.":"Sieben rote Karten bei acht Ziehungen");
}
function again({ctx,m,index}){
  stage(ctx);
  const out=m.range(7.93,11.34);
  bag(ctx,{take:0,lift:out,shake:Math.PI*2*m.range(.68,4.07)});
  const changed=index>0&&out===1;
  const odds=changed?next.ratio:red.ratio;
  word(ctx,index===0?"Wie geht es weiter?":"Ohne Zurücklegen",554,82,gold,33,343);
  if(index===0||changed){
    word(ctx,"Rot",555,158,cream,36);
    word(ctx,odds[0]+" von "+odds[1],555,227,mint,50);
  }
  note(ctx,["Gleicher Inhalt, gleiche Chancen.","Ein roter Samen bleibt jetzt draußen.",
    "Zwei rote und ein heller bleiben im Beutel.","Der Beutel und die Regel entscheiden."][index]);
}
sequence([
  {paint:colours,paper:"night",lines:[
    [0,"Im Beutel liegen drei rote Bohnensamen und ein heller. Wir ziehen blind. Ist das wie bei einem fairen Münzwurf?"],
    [7,"Die Samen fühlen sich gleich an. Wir mischen gut. Für unser Modell nehmen wir an, dass jeder einzelne gleich wahrscheinlich ist."]
  ]},
  {paint:tickets,paper:"night",lines:[
    [15,"Wir denken uns Nummern für die roten Samen. Nun sehen wir vier einzelne Möglichkeiten, jede mit derselben Chance."],
    [22,"Drei verschiedene Samen führen zur Farbe Rot. Nur ein Samen führt zu Hell. Die beiden Farben sind also verschieden wahrscheinlich."],
    [30,"Die Wahrscheinlichkeit für Rot ist drei Viertel, für Hell ein Viertel. Zusammen decken beide Farben alle Möglichkeiten ab."],
    [37,"Wir legen jeden Samen zurück und mischen neu. So bleibt der Inhalt vor jeder Ziehung gleich."]
  ]},
  {paint:draw,paper:"night",lines:[
    [44,"Schau dir eine mögliche Folge an. R bedeutet rot, H bedeutet hell. Nach jedem Zug notieren wir die Farbe."],
    [53,"Auch derselbe einzelne Samen könnte noch einmal vorkommen. Schließlich kommt er nach jedem Zug zurück."],
    [62,"Im vierten Zug kam der helle Samen. Hätte er gleich danach noch einmal kommen können? Ja, er lag wieder im Beutel."],
    [71,"Zähle die roten Karten. Das Ergebnis dieser acht Ziehungen kann anders aussehen als das einer zweiten Gruppe."]
  ]},
  {paint:observations,paper:"night",lines:[
    [80,"Sieben von acht Karten sind rot. Sieben Achtel sind die beobachtete relative Häufigkeit in diesem einen Versuch."],
    [88,"Im Modell bleiben es drei Viertel. Das entspricht sechs Achteln. Acht Züge können sechs rote Karten ergeben. Garantiert ist das nicht."]
  ]},
  {paint:again,paper:"night",lines:[
    [97,"Muss jetzt Hell kommen? Vor dem nächsten Zug liegen wieder alle vier Samen im Beutel. Rot hat weiter drei von vier Chancen."],
    [105,"Ändern wir die Regel. Wir ziehen einen roten Samen und behalten ihn. Was liegt jetzt im Beutel?"],
    [112,"Drei Samen sind übrig, zwei davon rot. Ohne Zurücklegen ist nach diesem roten Zug die Chance für Rot nur noch zwei Drittel."],
    [120,"Die Karten zeigen die Vergangenheit. Der Inhalt und die Regel bestimmen die nächste Chance."]
  ]}
],{cover:67});
