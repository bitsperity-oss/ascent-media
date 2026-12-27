import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { contingency } from "../../shared/math/models/contingency.js";
import { fourFields } from "../../shared/math/view/contingency.js";
import { twins } from "../../shared/math/scenes/germination.js";
import { frostStroke } from "../../shared/math/material/frost.js";
import { layer } from "../../shared/math/view/surface.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";
import { label,box,line,group } from "../../shared/math/view/draw.js";

const table=contingency(2,1,1,1),pots=twins(),tray=seedTray(2);
const ice=layer(760,400,ctx=>{
  box(ctx,0,0,760,400,"#28427191");
  for(let i=0;i<7;i++){
    const x=41+i*110;
    frostStroke(ctx,[[x+37,3],[x,58],[x+10,96],[x-24,172]],i+123);
  }
  for(const x of [126,738])
    frostStroke(ctx,[[x,407],[x-48,371],[x-101,255],[x-48,187]],x);
},1.6);
function fork({ctx,m,p}){
  for(const [i,t] of ["Frost","Mild"].entries()){
    const x=190+380*i,k=m.range(0,3.8);
    label(ctx,t,x,49,{size:35,color:p.ink,face:"Fraunces"});
    group(ctx,{x:x-183,y:88,sx:366/760},()=>{
      pots(ctx,i*k,i*k,{});
      if(!i)ctx.drawImage(ice,0,0,760,400);
    });
    label(ctx,"1/2",x,328,{size:33,color:p.ink});
  }
}
function law({ctx,p,model}){
  for(const [k,s] of ["0","1","2"].entries()){
    const x=146+234*k;
    label(ctx,"X = "+s,x,53,{color:p.ink,size:30});
    if(k===1){
      for(const [i,b] of [[1,0],[0,1]].entries())tray(ctx,x,135+105*i,150,b);
      if(model.done)for(const y of [135,240])line(ctx,[[x-77,y+35],[x+77,y-35]],p.mark,5);
    }else tray(ctx,x,184,158,k?[1,1]:[0,0]);
    label(ctx,model.done?k===1?"0":"1/2":"?",x,331,{color:p.mark,size:35});
  }
}
const both=table.p(0,0),left=table.p(0,2),right=table.p(2,0);
exercise({decoration:false,
  lead:"Im Modell gibt es für ein Beet genau zwei Wetterlagen. Mit Wahrscheinlichkeit 1/2 zerstört Frost beide Keime. Sonst wachsen beide. L bedeutet „links wächst ein Keimling“, R entsprechend rechts.",
  steps:[{tag:"Vermutung",title:"Zwei Plätze, eine Nacht",question:"Mira sagt, bei jedem Samen sei die Chance ein Halb, also wüchsen mit Wahrscheinlichkeit ein Viertel beide. Welche Zahl ergibt sich aus dem Wettermodell? Prüfe Miras Rechnung.",
    widget:reveal({paper:"linen",paint:fork,duration:4,alt:"Ein gemeinsames Beet in zwei gleich wahrscheinlichen Wetterlagen.",
      explain:"Im milden Fall wachsen beide Pflanzen gemeinsam. Im Frostfall bleibt das Beet ganz leer."}),
    fields:[number("p","P(L ∩ R) im Modell",String(both),{wrong:"In wie vielen der beiden gleich wahrscheinlichen Wetterlagen wachsen beide?"}),
      number("q","Produkt P(L) · P(R)",String(left.mul(right)),{wrong:"Jede Einzelchance ist 1/2. Bilde zunächst nur das Produkt."}),
      choice("test","Miras Fehler",{same:"Gleiche Chancen sichern Unabhängigkeit.",dependent:"Sie multipliziert die Einzelchancen ohne Unabhängigkeit. Beide hängen am selben Frost.",bad:"Sie hätte die beiden Chancen addieren müssen."},"dependent",{wrong:"Prüfe, ob das Produkt der Einzelchancen mit der Chance für gemeinsames Wachstum übereinstimmt."})],
    hint:"Mildes Wetter ist genau das Ereignis „beide wachsen“. Gib seine Wahrscheinlichkeit an, bevor du mit dem Produkt vergleichst.",
    solution:"P(L ∩ R) = 1/2. Das Produkt P(L)·P(R) ist 1/4. Die verschiedenen Werte widerlegen Unabhängigkeit. Das Modell hat genau eine gemeinsame Zufallsentscheidung."},
    {tag:"Bedingung",title:"Links ist schon grün",question:"Wie groß ist die Chance auf einen rechten Keimling, wenn links schon einer wächst? Wie groß ist sie, wenn links keiner wächst?",
      paper:"meadow",paint({ctx,p,model}){
        fourFields(ctx,p,table,{rows:["L","kein L"],columns:["R","kein R"],unit:"P",amount:(i,j)=>String(table.p(i,j)),
          row:model.done?0:undefined,numerator:model.done?[0,0]:undefined});
      },alt:"Vierfeldertafel. Beide wachsen mit Wahrscheinlichkeit ein Halb, beide fehlen mit Wahrscheinlichkeit ein Halb. Die anderen beiden Felder sind null.",
      fields:[number("yes","P(R | L)",String(table.givenRow(0,0)),{wrong:"In der ersten Zeile ist links ein Keimling zu sehen. Teile die gemeinsame Chance durch die Zeilensumme."}),
        number("no","P(R | kein L)",String(table.givenRow(1,0)),{wrong:"Wähle die zweite Zeile. Kann im Frostfall allein rechts etwas wachsen?"})],
      hint:"Die Bedingung bestimmt die Wetterlage. Betrachte nur die entsprechende Zeile der Tafel.",
      solution:"P(R | L) = (1/2)/(1/2) = 1, während P(R | kein L) = 0/(1/2) = 0. Die Information über links verändert also die Vorhersage rechts von 1/2 auf 1 oder 0."},
    {tag:"Keimzahl",title:"Kann der Mittelwert unmöglich sein?",question:"X zählt die Keimlinge. Berechne die Chance auf genau einen und den Erwartungswert. Gilt hier X ∼ B(2, 1/2)?",
      paper:"tide",paint:law,alt:"Es gibt vier denkbare Muster mit null, einem oder zwei Keimlingen. Entscheide, welche im Frostmodell tatsächlich vorkommen.",
      fields:[number("single","P(X = 1)",0,{wrong:"Bei welcher Wetterlage würde nur ein Samen keimen?"}),
        number("mean","Erwartungswert E(X)",1,{wrong:"Gewichte die Keimzahlen null und zwei mit je 1/2."}),
        choice("model","Binomialverteilung?",{yes:"Ja, zwei Plätze mit p = 1/2 genügen.",no:"Nein. Bei zwei unabhängigen Plätzen mit p = 1/2 hätte X = 1 die Chance 1/2."},"no",{wrong:"Das binomiale Modell erlaubt die beiden gemischten Muster. Was liefert das gemeinsame Wetter?"})],
      hint:"Ein Erwartungswert beschreibt einen langfristigen Durchschnitt. Er muss kein beobachtbarer Einzelwert sein.",
      solution:"X = 1 hat Wahrscheinlichkeit null. Trotzdem ist E(X) = 0·1/2 + 2·1/2 = 1. Im unabhängigen Modell B(2, 1/2) hätten genau die zwei gemischten Muster zusammen 1/2. Die Mittelwerte stimmen überein, die Verteilungen unterscheiden sich."}
  ]});
