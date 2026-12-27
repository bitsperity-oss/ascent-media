import { exercise } from "../../shared/math/tasks/exercise.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { label,box,dot } from "../../shared/math/view/draw.js";
import { scaleBars,barAxes,column } from "../../shared/math/view/bars.js";
import { drop } from "../../shared/math/material/ripple.js";
import { strip } from "../../shared/math/view/amount.js";

const days=[[1,0,1,1,0],[0,1,1,0,0,1,0,1,1,0]];
function calendar({ctx,p,m}){
  days.forEach((row,i)=>{
    const y=43+i*175;
    label(ctx,"Beet "+"AB"[i],41,y,{color:p.ink,size:30,face:"Fraunces",align:"left"});
    row.forEach((rain,j)=>{
      const x=175+j*56;
      box(ctx,x-25,y-24,50,56,rain?p.soft:p.paper,7,p.grid);
      if(rain)drop(ctx,x,y+11,16);
      else dot(ctx,x,y+4,10,p.glow,p.ink);
    });
    const wet=row.reduce((a,b)=>a+b,0);
    strip(ctx,p,{x:148,y:y+63,unit:560,parts:row.length,fine:10,amount:wet/row.length*m.range(.2,2),height:45,reveal:m.range(1.7,3),paint:p.other});
    label(ctx,wet+" / "+row.length,80,y+85,{size:31,color:p.mark});
  });
}
const control=(key,label,start)=>({key,label,min:1,max:10,start,format:n=>n+" mm"});
const rain=adjust({paper:"tide",controls:[control("a","A je Regentag",6),control("b","B je Regentag",2)],
  alt:"Säulen für die Niederschlagssummen über alle beobachteten Tage. Trockene Tage bringen null Millimeter.",
  describe:({a,b})=>"Summe A "+3*a+" mm. Summe B "+5*b+" mm.",
  paint({ctx,p,model}){
    const s=scaleBars({count:2,max:50,step:10});
    barAxes(ctx,p,s,{unit:"mm"});
    const {a,b}=model.positions;
    [3*a,5*b].forEach((v,i)=>column(ctx,p,s,i,v,{name:i?"B · 5 Regentage":"A · 3 Regentage",text:v+" mm",ink:i?p.other:p.mark,offset:41}));
  }});
exercise({decoration:false,lead:"Ein Tropfen im Kalender bedeutet Regen, eine Sonne einen trockenen Tag. A hat fünf Einträge, B zehn. An allen Tagen gilt dieselbe Regel für Regen.",
 steps:[{tag:"Kalender",title:"Der größere Anteil",question:"A meldet 3 Regentage von 5, B meldet 5 von 10. Wie viel Prozent der jeweils beobachteten Tage sind Regentage?",
   widget:reveal({paint:calendar,paper:"linen",alt:"A hat drei Tropfen in fünf Feldern, B fünf in zehn Feldern.",
    explain:"Auf gleich langen Streifen füllen die Regentage bei A sechs Zehntel und bei B fünf Zehntel."}),
   fields:[number("a","Anteil A",60,{unit:"%",wrong:"Erweitere 3/5 auf Zehntel oder Hundertstel."}),
    number("b","Anteil B",50,{unit:"%",wrong:"Fünf der zehn Tage sind die Hälfte."}),
    choice("claim","Was ist durch die Einträge belegt?",{
      b:"In B fiel mehr Wasser, denn dort gab es mehr Regentage.",
      a:"In A ist der Anteil der Regentage höher.",
      same:"A und B hatten gleich viele Regentage."},"a",{wrong:"Der Kalender zählt Tage. Welche Information gibt ein Tropfen über die Menge?"})],
   hint:"Der Nenner ist jeweils die Zahl aller beobachteten Tage am selben Ort.",
   solution:"3/5 = 60 % und 5/10 = 50 %. Der Anteil bei A ist um zehn Prozentpunkte größer, obwohl B zwei Regentage mehr meldet."},
  {tag:"Gegenbeispiel",title:"Mehr Wasser trotz kleinerem Anteil",widget:rain,
   question:"An jedem Regentag desselben Beets falle gleich viel Regen. Verstelle die Höhen, bis B in seinem Zeitraum insgesamt mehr Millimeter sammelt als A in seinem. Gib deine neue Summe für B an.",
   fields:[number("amount","Niederschlagssumme B",0,{unit:"mm",
     check:(text,{b=2})=>polynomial(text)[0].equals(5*b)||"Multipliziere die Höhe an einem Regentag in B mit fünf."}),
    choice("why","Was fehlt im ursprünglichen Kalender?",{
     time:"Nur der Name des ersten Wochentags.",
     height:"Wie viele Millimeter an den einzelnen Regentagen gefallen sind.",
     days:"Die Anzahl der Tage mit Regen."},"height",{wrong:"Ein kurzer Schauer und ein langer Wolkenbruch bekommen dasselbe Symbol."})],
   validate:({a=6,b=2})=>5*b<=3*a?"In deinem Beispiel soll 5 · b größer sein als 3 · a. Ändere einen oder beide Regler.":undefined,
   hint:"Wenn jeder Regentag auf beiden Beeten 2 mm bringt, welches Beet sammelt dann mehr?",
   solution:"Dein Beispiel erfüllt 5 · b > 3 · a bei unveränderten Anteilen. Bei 2 mm je Regentag wären es 6 mm für A und 10 mm für B."}],
 ending:"Auch die Zeiträume unterscheiden sich. Für einen fairen Vergleich der Orte brauchst du Messmengen aus demselben Zeitraum."});
