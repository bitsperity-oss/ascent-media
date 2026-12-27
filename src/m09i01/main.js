import { sequence } from "../../shared/math/stage/sequence.js";
import { treeRings } from "../../shared/math/material/tree-rings.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { progression,geometric } from "../../shared/math/models/series.js";
import { Fraction } from "../../shared/math/core/numbers.js";
import { track } from "../../shared/math/core/motion.js";
import { label,line,box,dot,group } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const table=forestTable(),gold="#fff3b6",white="#fff8e6",deep="#102823";
const radii=[progression(20,5),geometric(20,new Fraction(5,4))].map(f=>Array.from({length:9},(_,i)=>f.term(i).number()));
const section=radii.map((r,i)=>treeRings(r,371+113*i));
const years=[0,7,14,18,22,26,30,34,38];
function growth({ctx,m}){
  const n=years.findLastIndex(t=>t<=m.t);
  const k=m.at(track([0,5.05],[8,5.05],[13,3.65],[17,3.12],[21,2.55],[25,2.03],[29,1.64],[33,1.33],[37,1.07]));
  table(ctx);
  box(ctx,0,0,760,400,"#0e201dad");
  const t=m.after(years[n]);
  label(ctx,"Jahr "+n,380,34,{size:31,color:white,face:"Fraunces"});
  for(const [i,x] of [184,576].entries()){
    const r=radii[i][n],last=radii[i][Math.max(n-1,0)],v=r*k;
    section[i](ctx,x,191,n,k,{light:true,highlight:1-t.range(.2,2.3)});
    const end=[x+v,191];
    line(ctx,[[x,191],end],deep,4.1);
    dot(ctx,x,191,4.5,deep);
    if(n>0){
      const a=[x+last*k,191];
      line(ctx,[a,end],"#fff4c4",5);
      for(const u of [a[0],end[0]])line(ctx,[[u,184],[u,198]],deep,2);
    }
    const approx=r!==Number(r.toFixed(2));
    label(ctx,"r "+(approx?"≈ ":"= ")+decimal(r,2)+" mm",x,347,{color:white,size:26});
    group(ctx,{opacity:m.range(10,12)},()=>{
      label(ctx,i?"+ 25 % des letzten Radius":"+ 5 mm",x,381,{color:gold,size:21});
    });
  }
  for(const x of [380-5*k,380+5*k])line(ctx,[[x,188],[x,204]],white,2.4);
  line(ctx,[[380-5*k,196],[380+5*k,196]],white,2.4);
  label(ctx,"10 mm",380,226,{size:21,color:white});
}
sequence([{paint:growth,paper:"night",lines:[
  [0,"Auf dem Tisch liegen zwei gedachte Stammquerschnitte. Der Radius beider Bäume misst heute 20 Millimeter. Das ist unser Jahr null."],
  [7,"Ein Jahr verstreicht. Der neue Ring ist hier wie dort fünf Millimeter breit. Beide Bäume stehen bei 25."],
  [14,"Im zweiten Jahr zeigt sich ein Abstand. Rechts ist der neue Ring ein Viertel von 25 Millimetern breit.","25 : 4 = 6,25"],
  [22,"Der helle Abschnitt am Rand zeigt den Zuwachs. Die Kamera geht zurück. Der Maßstab in der Mitte gilt für beide Stämme."],
  [30,"Links kommen jedes Jahr fünf Millimeter hinzu. Rechts wächst mit dem Radius auch der nächste Ring."],
  [38,"Acht Jahresschritte. Rechts ist der Radius jetzt fast doppelt so groß wie links.","60 mm   und   rund 119 mm"],
  [46,"Das sind Modelle. Ein echter Baum muss sich an keine der beiden Regeln halten."],
  [53,"Welches Muster erkennst du an einem festen Unterschied, welches an einem festen Verhältnis?"]]}],{cover:42});
