import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { oakTank,supplyPipe } from "../../shared/math/material/oak-tank.js";
import { bench } from "../../shared/math/material/bench.js";
import { affineStep,orbitOfRule } from "../../shared/math/models/iteration.js";
import { box,label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { chart,series } from "../../shared/math/view/chart.js";
import { plane } from "../../shared/math/models/plane.js";

const law=affineStep(.5,6),values=orbitOfRule(law.next,0,4);
const table=bench("dawn"),tank=oakTank(109,214);
const other=affineStep(-.5,15),points=orbitOfRule(other.next,6,6).map((v,i)=>[i,v]);
shortTest({decoration:false,
 lead:"Ein Speicher mit Platz für 16 Liter startet leer. Jeden Tag bleibt zuerst die Hälfte des bisherigen Bestands übrig. Dann kommen sechs Liter hinzu.",
 steps:[{title:"Welchem Stand nähert sich das Wasser?",
  question:"Gib die Füllstände jeweils nach dem Zufluss an. Bestimme den Fixpunkt und begründe, ob die Folge tatsächlich darauf zuläuft.",
  widget:reveal({paper:"night",duration:8,alt:"Leerer Holzspeicher am Fenster. Erst halbieren, dann sechs Liter hinzufügen.",
    explain:"Nach vier Tagen stehen 11,25 Liter im Speicher. Zur Zwölf fehlen noch 0,75 Liter.",
    paint({ctx,p,m,model}){
      const i=Math.min(3,Math.floor(m.t/2)),t=m.after(i*2);
      const drain=t.range(0,.6),fill=t.range(.72,1.52);
      const B=values[i]*(1-.5*drain)+6*fill;
      table(ctx,()=>{
        supplyPipe(ctx,[[0,38],[184,38],[184,82]]);
        tank(ctx,{x:209,y:336,fill:B/16,stream:Math.sin(Math.PI*fill),time:m.t,ticks:[[0,"0"],[107,"8"],[214,"16"]]});
        box(ctx,364,71,336,212,"#0c3339f2",16);
        const fixed=fill===1||drain===0&&i!==0;
        label(ctx,model.show&&fixed?"Tag "+(i+Number(fill===1)):"Am Quellhaus",532,117,{size:31,color:p.ink,face:"Fraunces"});
        label(ctx,model.show?(fixed?decimal(B,2)+" l":"≈ "+decimal(B,2)+" l"):"zuerst  ·  ½",532,179,{size:33,color:p.other});
        const text=!model.show?"dann  +  6 l":fixed?"Lücke   "+decimal(12-B)+" l":drain<1?"Hälfte abgeben":"6 l dazu";
        label(ctx,text,532,239,{size:29,color:p.mark});
      });
    }}),
  fields:[
    ...values.slice(1).map((v,i)=>number("d"+i,"Tag "+(i+1),v,{unit:"l",wrong:"Teile den Wert von gestern durch zwei. Addiere erst danach die sechs Liter."})),
    number("fixed","Fester Bestand",12,{unit:"l",wrong:"Wenn der Bestand gleich bleibt, ersetzt der Zufluss genau die entnommene Hälfte."}),
    choice("why","Welches Argument belegt die Annäherung?",{
      fix:"Die Gleichung F = F/2 + 6 hat eine Lösung.",
      gap:"Der Abstand zum festen Bestand wird bei jedem Schritt halbiert.",
      add:"Der Speicher wird täglich um sechs Liter voller."
    },"gap",{wrong:"Ein Fixpunkt kann auch abstoßend sein. Vereinfache F − (B/2 + 6) mit F = F/2 + 6."})],
  hint:"Beginne mit 0/2 + 6. Für den festen Stand gilt F/2 = 6. Vergleiche den Abstand jedes Tages zu F.",
  solution:"Die vier Stände sind 6 l, 9 l, 10,5 l und 11,25 l. Bei 12 l gleichen sich Entnahme und Zulauf aus. Es gilt 12 − (B/2 + 6) = (12 − B)/2. Nach n Tagen beträgt die Lücke 12 · (1/2)ⁿ Liter. Sie nähert sich null."}]},
 {title:"Eine Folge wechselt die Seite",question:"Ein anderer Prozess startet bei 6 und folgt xₙ₊₁ = 15 − 0,5xₙ. Finde den ersten und zweiten Folgewert sowie den Fixpunkt. Beschreibe den weiteren Verlauf.",
  paper:"linen",alt:"Ausschnitt einer Folgenachse mit dem Start bei sechs. Nach dem Lösen erscheinen die Folgenglieder.",
  paint({ctx,p,model}){
    const g=plane([0,6],[4,14],[62,55,621,272]);
    chart(ctx,p,g,{yTitle:"Wert",xTitle:"Schritt",dy:2});
    const shown=model.done?points:points.slice(0,1);
    if(model.done)series(ctx,p,g,[[0,10],[6,10]],{dash:[7,6],ink:p.ink,r:0,width:2.5});
    series(ctx,p,g,shown);
  },
  fields:[number("first","x₁",12,{wrong:"Rechne 15 minus die Hälfte von sechs."}),number("second","x₂",9,{wrong:"Setze jetzt den neuen Wert ein."}),
    number("limit","Fixpunkt",10,{wrong:"Aus F = 15 − 0,5F folgt 1,5F = 15."}),
    choice("case","Verlauf",{away:"Die Vorzeichen der Abweichungen wechseln. Deshalb wächst der Abstand.",alternate:"Die Abweichung wird mit −0,5 multipliziert. Die Seiten wechseln und der Abstand halbiert sich.",stop:"Nach zwei Schritten ist der feste Stand erreicht."},"alternate",{wrong:"Setze x = F + d ein und ziehe F vom Ergebnis ab."})],
  hint:"Ein negatives Vorzeichen dreht die Richtung um. Für die Größe der Abweichung zählt der Betrag des Faktors.",
  solution:"Von 6 geht es über 12 nach 9. Der feste Wert ist 10. Die Regel schickt 10 + d auf 10 − 0,5d. Die Folge nähert sich dem Fixpunkt im Wechsel von oben und unten."});
