import { sequence } from "../../shared/math/stage/sequence.js";
import { regrowth } from "../../shared/math/models/regrowth.js";
import { treeLine } from "../../shared/math/material/regrowth.js";
import { clearing } from "../../shared/math/material/clearing.js";
import { decimal } from "../../shared/math/view/plot.js";
import { box,line,label,group,dot } from "../../shared/math/view/draw.js";
import { track } from "../../shared/math/core/motion.js";
import { mix } from "../../shared/math/core/numbers.js";

const grove=treeLine(),air=clearing(77),area=80;
const model=regrowth(),rows=Array.from({length:5},(_,i)=>model.term(i).map(q=>q.number()));
const time=track([0,0],[14,0],[19,1],[27,1],[33,2],[42,2],[49,3],[64,3]);
const title=["+ 10 m²","× 1,5","+ 1/6 des Rests"];
function paint({ctx,p,m}){
  const t=m.at(time),i=Math.floor(t),u=t-i,light=m.reduced?0:m.t;
  air(ctx,light);box(ctx,0,0,760,400,"#0a2822a9");
  const spread=m.range(4.5,10);
  const indicator=Number.isInteger(t)?"Jahr "+i:"Im "+(i+1)+". Jahr";
  box(ctx,248,13,264,47,"#0f2726dd",17,"#fbdc9266");
  label(ctx,indicator,380,36,{size:27,color:p.ink,face:"Fraunces"});
  for(const j of [0,2,1]){
    const x=380+245*(j-1)*spread,volume=mix(rows[i][j],rows[i+1][j],u);
    const r=133-28*spread;
    const token=m.t<22?String.fromCharCode(65+j):title[j];
    group(ctx,{opacity:j===1?1:spread},()=>{
      grove(ctx,x,194,r,volume,area,light,{prior:t>0&&m.t<55?rows[Math.ceil(t)-1][j]:undefined});
      group(ctx,{opacity:m.range(9,10.5)},()=>{
        box(ctx,x-103,315,206,74,"#0b2925ec",17);
        label(ctx,token,x,335,{size:23,color:p.other,weight:600});
        const text=(u||volume!==+volume.toFixed(2)?"≈ ":"")+decimal(volume,2)+" m²";
        label(ctx,text,x,366,{size:26,color:p.ink,face:"Fraunces"});
      });
    });
  }
  group(ctx,{opacity:1-m.range(4.5,6)},()=>{
    box(ctx,134,340,492,48,"#0c2524ea",15);
    label(ctx,"20 von 80 m² bewachsen",380,364,{size:26,color:p.ink});
  });
  group(ctx,{opacity:m.range(52,56)},()=>{
    for(const j of [0,1,2]){
      const x=380+245*(j-1);
      const points=rows.slice(0,4).map((r,h)=>[x-81+h*54,242-r[j]*1.62]);
      box(ctx,x-96,113,192,159,"#071923e3",15,"#f8eab766");
      for(const h of [0,40,80])line(ctx,[[x-81,242-h*1.62],[x+81,242-h*1.62]],"#f6eedc52",1.3,[5,6]);
      const ink=[p.other,p.mark,p.ink][j];
      for(const [k,q] of points.entries()){
        group(ctx,{opacity:m.stagger(k,1.3,55,1)},()=>{
          if(k)line(ctx,[points[k-1],q],ink,2.4,[4,6]);
          dot(ctx,...q,5.2,ink,p.paper,1.8);
        });
      }
      for(const [k,[u]] of points.entries())label(ctx,String(k),u,255,{size:18,color:p.ink});
    }
  });
}
function limit({ctx,p,m}){
  air(ctx,m.reduced?0:m.t);box(ctx,0,0,760,400,"#08292193");
  grove(ctx,195,198,154,rows[3][1],area,0);
  box(ctx,381,60,359,280,"#0e2425ed",23,"#fbe7b794");
  label(ctx,"Modell B   ·   Jahr 3",560,106,{size:27,color:p.ink});
  label(ctx,"67,5 m²",560,166,{size:40,color:p.ink,face:"Fraunces"});
  group(ctx,{opacity:m.range(2,5)},()=>{
    label(ctx,"× 1,5",560,216,{size:27,color:p.other});
    label(ctx,decimal(rows[4][1])+" m² > 80 m²",560,277,{size:30,color:p.mark});
  });
}
sequence([
  {paint,paper:"night",lines:[
    [0,"Blick von oben. Ein Wald wächst vom Rand in eine kreisrunde Fläche hinein. Auf zwanzig von achtzig Quadratmetern stehen bereits Bäume."],
    [8,"Drei Karten derselben Fläche. Drei mögliche Geschichten. Gold umrandet die freie Mitte. Der dunkle Ring außen zählt als bewachsen."],
    [15,"Nach einem Jahr sind auf allen Karten dreißig Quadratmeter bewachsen. Die gestrichelte Linie erinnert an den vorigen Rand."],
    [22,"Links kommen jedes Jahr zehn Quadratmeter hinzu. In der Mitte wächst der Bestand um die Hälfte. Rechts schließt sich ein Sechstel der noch offenen Fläche."],
    [29,"Im zweiten Jahr trennen sich die Wege. Von links nach rechts kommen zehn, fünfzehn und rund acht Quadratmeter hinzu."],
    [38,"Achte auf den Abstand zwischen der alten und der neuen Grenze. Wir vergleichen Flächen. Auch der Umfang des freien Kreises verändert sich."],
    [46,"Nach drei Jahren ist in der Mitte kaum noch Licht. Wo der Zuwachs vom freien Raum abhängt, wächst der Wald immer langsamer."],
    [54,"Jetzt erscheinen die vier Jahresstände im gleichen Maßstab von null bis achtzig. Nur die Punkte sind Modellwerte. Die Striche verbinden die Beobachtungen."]
  ]},
  {paint:limit,paper:"night",lines:[
    [64,"Was verspricht der feste Faktor für das vierte Jahr? Rechne weiter, obwohl die freie Mitte fast verschwunden ist."],
    [71,"Mehr als achtzig Quadratmeter gibt es hier nicht. An der Lichtung scheitert die Regel, obwohl der Anfang so gut passte."]
  ]}
],{cover:50});
