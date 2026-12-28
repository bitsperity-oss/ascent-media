import { sequence } from "../../shared/math/stage/sequence.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { seedbed } from "../../shared/math/material/seedbed.js";
import { bloom } from "../../shared/math/material/flower.js";
import { sprout } from "../../shared/math/view/garden.js";
import { group,label,line,box } from "../../shared/math/view/draw.js";
import { layer } from "../../shared/math/view/surface.js";
import { shareLine } from "../../shared/math/view/share-line.js";
import { mix } from "../../shared/math/core/numbers.js";

const surface=forestTable(),s=34,bed=seedbed(10,10,()=>"empty",{side:s,seed:764});
const ink="#103832",cream="#fff4cc",gold="#ffcb64";
const plants=Array.from({length:10},(_,i)=>layer(140,140,c=>{
  sprout(c,70,70,69,32+i);
  bloom(c,70,70,55,{n:i%5<2?7:13,color:i%5<2?"poppy":"pearl",rotation:i*.67});
},1.6));
function planting({ctx,m}){
  surface(ctx);
  const t=m.t,z=m.range(30.7,34.9);
  const pitch=mix(123,s,z),x=mix(134,49,z),y=mix(143,47,z);
  if(z!==1){
    const l=x-pitch/2;
    box(ctx,l-10,y-pitch/2-9,5*pitch+20,pitch+18,"#4c2b17",9,cream);
    for(let i=0;i<5;i++)box(ctx,l+i*pitch+2,y-pitch/2+2,pitch-4,pitch-4,"#854e2a",4);
  }
  group(ctx,{opacity:m.range(34.85,35.6),x:32,y:30},()=>bed.draw(ctx));
  for(let i=0;i<100;i++){
    // A long stagger would still flicker with reduced motion, even
    // with an instantaneous cut for each individual flower.
    const calmAt=i<2?2.65:i<5?4.62:i<10?36.2:i<30?45.5:i<60?48.9:53.4;
    const a=m.reduced?Number(t>=calmAt):i<5?m.stagger(i,.86,2.1,1.3):i<10?m.stagger(i-5,.38,36.2,1.1):
      m.stagger(i-10,.095,45.4,1.1);
    if(!(a>0))continue;
    const px=x+i%10*pitch,py=y+Math.floor(i/10)*pitch;
    const r=pitch*a;
    ctx.drawImage(plants[i%10],px-r/2,py-r/2,r,r);
  }
  group(ctx,{opacity:1-m.range(29.3,30.7)},()=>{
    const split=t<16;
    if(split)line(ctx,[[318.5,72],[318.5,211]],cream,4,[6,5]);
    box(ctx,85,261,590,92,ink,13);
    label(ctx,split?"2 rot    zu    3 hell":"2 rot    von    5 insgesamt",380,308,
      {size:41,color:cream,max:560});
  });
  group(ctx,{opacity:m.range(35,36)},()=>{
    const all=t>=55,joined=t>=64;
    const text=t<41?"2 Gruppen":!all?"10 Reihen":!joined?"20 Gruppen":"100 Felder";
    const sub=!all?"4 rote je Reihe":!joined?"10 · 4 = 40":t<112?"40 von 100":"60 von 100";
    const low=t<55?"2 von 5":t<71?"2/5 = 40/100":t<81?"40 Prozent":t<91?"40 % = 0,40":t<112?"0,40 = 0,4":"60 % hell";
    box(ctx,398,33,338,333,ink,14);
    label(ctx,text,567,81,{size:35,color:cream});
    label(ctx,sub,567,145,{size:39,color:gold});
    shareLine(ctx,{x:433,y:193,w:268,h:35,total:5,part:2,light:"#fff4cf"});
    label(ctx,low,567,293,{size:41,color:cream,max:306});
    if(t<45||t>=56&&t<64){
      const rows=t<45?1:10;
      for(let j=0;j<rows;j++)for(let k=0;k<2;k++)
        box(ctx,33+170*k,31+34*j,168,32,null,4,cream);
    }
    if(t>=71&&t<91){
      for(const col of [0,5])box(ctx,32+34*col,29,68,342,null,6,gold);
    }
    if(t>=112)for(const col of [2,7])box(ctx,32+34*col,29,102,342,null,6,cream);
  });
}
sequence([{paint:planting,paper:"night",lines:[
  [0,"Fürs Beet haben wir zwei rote und drei helle Blüten ausgewählt. Wiederhole später genau dieses Muster."],
  [8,"Vergleiche Rot mit Hell. Auf zwei rote kommen drei helle. Das ist das Verhältnis zwei zu drei.","rot : hell = 2 : 3"],
  [16,"Jetzt frage ich anders. Welcher Anteil aller Blüten ist rot? Zeige erst, was du als Ganzes zählen musst.","2 + 3 = 5"],
  [24,"Zum Ganzen gehören beide Farben. Zwei von fünf sind rot. Das ist der Bruch zwei Fünftel.","2/5"],
  [31,"Wir setzen zwei Gruppen nebeneinander. In einer vollständigen Reihe sitzen dann zehn Pflanzen."],
  [39,"Von den zehn Plätzen sind vier rot. Was geschieht mit dem Anteil, wenn wir alle zehn Reihen genau so bepflanzen?","2/5 = 4/10"],
  [48,"Jede Reihe hat vier rote Plätze. Zehn Reihen machen zusammen vierzig rote Plätze bei hundert Feldern."],
  [56,"Oder zähle die Gruppen. Zwei Gruppen pro Reihe, zehn Reihen. Wir haben die Fünfergruppe zwanzigmal gelegt.","(2 · 20)/(5 · 20) = 40/100"],
  [64,"Vierzig von hundert sind rot. Wir haben Zähler und Nenner mit derselben Zahl erweitert. Der Anteil bleibt gleich.","2/5 = 40/100"],
  [72,"„Prozent“ bedeutet „von hundert“. Vierzig von hundert schreiben wir als vierzig Prozent. Sieh die vier roten Spalten an.","40/100 = 40 %"],
  [81,"Vierzig Hundertstel als Dezimalzahl sind null Komma vier null. Die Endnull ändert den Wert nicht.","40/100 = 0,40 = 0,4"],
  [91,"Musst du immer hundert Blüten pflanzen? Auch die ersten zwei roten unter fünf Blüten waren schon vierzig Prozent.","2/5 = 0,4 = 40 %"],
  [101,"Die Zahl der roten Blüten ist zwei Drittel der Zahl der hellen. Beim Anteil am ganzen Beet zählen alle fünf Blüten der Gruppe.","2 : 3   und   2/5"],
  [112,"Nun sind die hellen Blüten gesucht. Sechs ganze Spalten von zehn sind hell. Das sind sechzig Prozent.","3/5 = 0,6 = 60 %"],
  [120,"Zusammen füllen beide Farben das ganze Beet.","40 % + 60 % = 100 %"]
]}],{cover:12});
