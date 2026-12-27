import { exercise } from "../../shared/math/tasks/exercise.js";
import { calculation } from "../../shared/math/tasks/calculation.js";
import { ledger } from "../../shared/math/tasks/ledger.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { compoundYear,yearDigits } from "../../shared/math/models/compound.js";
import { treeRings } from "../../shared/math/material/tree-rings.js";
import { dot,line,label,box } from "../../shared/math/view/draw.js";
import { notation,parens,frac,pow } from "../../shared/math/view/notation.js";

const count=[10,100,10000],radii=count.map(n=>compoundYear(n).final);
const tree=treeRings([1,...radii]);
const table=ledger({caption:"Höhe nach einem Modelljahr",columns:["n","Faktor je Schritt","Höhe"],
  rows:count.map(n=>[n,number("step"+n,"Schrittfaktor für "+n,1+1/n,{wrong:"Addiere 1/n zu eins. So bleibt der alte Bestand erhalten."}),
    number("h"+n,"Höhe für "+n,yearDigits(n).rounded,{wrong:"Potenziere den vollständigen Faktor mit n. Runde erst das Ergebnis auf genau vier Stellen nach dem Komma."})]),
  visual:{paper:"meadow",height:234,alt:"Formel für die Höhe und Querschnitt mit Modellradien. Die zwei äußeren Ringe liegen fast übereinander.",
    paint({ctx,p}){
      tree(ctx,144,111,3,33,{light:true});
      notation(ctx,p,["aₙ","=",pow(parens(["1 +",frac(1,"n")]),"n")],503,88,{size:50,width:398,height:117});
      label(ctx,"Startwert 1  ·  n Schritte",503,183,{color:p.ink,size:25});
    }}});
const bounds=yearDigits(10000,6);
exercise({decoration:false,
  lead:"Jeder äußere Jahresring steht hier für einen neuen Versuch mit derselben Starthöhe 1. Mit n Abschnitten wächst die aktuelle Höhe pro Schritt um den Bruchteil 1/n.",
  steps:[{tag:"Auswerten",title:"Drei Teilungen",question:"Gib für 10, 100 und 10 000 Abschnitte den exakten Faktor und die Endhöhe auf vier Nachkommastellen an. Du kannst im Rechenfeld eine Potenz wie (1+1/4)^4 auswerten. Übernimm das gerundete Ergebnis selbst.",
    ...table,widget:calculation(table.widget),fields:[],
    hint:"Bei zehn Abschnitten ist ein Schritt eine Multiplikation mit 1,1. Gib (1+1/10)^10 ein. Die fünfte Nachkommastelle entscheidet, ob du aufrundest.",
    solution:"1,1¹⁰ ≈ 2,5937. 1,01¹⁰⁰ ≈ 2,7048. 1,0001¹⁰⁰⁰⁰ ≈ 2,7181. Mit jeder feineren Teilung steigt die Höhe. Die letzten beiden Radien liegen so nah, dass der Unterschied am Stamm kaum zu erkennen ist."},
    {tag:"Absichern",title:"Die letzte verlässliche Stelle",question:"Für n = 10 000 gilt aₙ < e < aₙ · (1 + 1/n). Nach außen gerundet liegt e damit zwischen "+bounds.lower+" und "+bounds.upper+". Auf wie viele Nachkommastellen lässt sich e allein aus diesem Intervall höchstens sicher runden? Gib auch die gerundete Zahl an.",
      paper:"tide",alt:"Ausschnitt von 2,7180 bis 2,7185. Die beiden Schranken liegen im selben Tausendstelbereich, aber auf verschiedenen Seiten von 2,7183.",
      paint({ctx,p}){
        const x=v=>66+630*(v-2.718)/.0005;
        const lo=x(+bounds.lower.replace(",",".")),hi=x(+bounds.upper.replace(",","."));
        label(ctx,"Lupe für n = 10 000",380,47,{size:32,color:p.ink,face:"Fraunces"});
        box(ctx,lo,170,hi-lo,57,p.other+"44",6);
        line(ctx,[[66,221],[696,221]],p.ink,3);
        for(let i=0;i<6;i++){
          const u=66+126*i;
          line(ctx,[[u,211],[u,231]],p.ink,2.4);
          label(ctx,"2,718"+i,u,264,{size:24,color:p.ink});
        }
        for(const [u,s] of [[lo,bounds.lower],[hi,bounds.upper]]){
          line(ctx,[[u,143],[u,220]],p.mark,3);
          dot(ctx,u,221,7,p.paper,p.mark,3);
          label(ctx,s,u,117,{size:27,color:p.mark});
        }
        label(ctx,"Wo würde sich die Rundung ändern?",380,348,{size:27,color:p.ink});
      },
      fields:[number("places","Nachkommastellen",3,{wrong:"Vergleiche, was aus den beiden Randzahlen beim Runden auf drei und auf vier Stellen wird."}),
        number("rounded","Gerundeter Grenzwert","2,718",{wrong:"Prüfe, ob beide Intervallenden zur selben gerundeten Zahl führen."}),
        choice("why","Reicht aₙ allein?",{yes:"Ja, die letzten sichtbaren Stellen bleiben immer gleich.",no:"Nein. Der Abstand zum Grenzwert braucht eine obere Schranke."},"no",{wrong:"Eine einzelne Teilung liefert einen unteren Wert. Wie weit könnte die Grenze darüber liegen?"})],
      hint:"Die Rundungsgrenze zwischen 2,718 und 2,719 liegt bei 2,7185. Vergleiche damit das ganze Intervall.",
      solution:"Alle Werte im Intervall runden auf drei Stellen zu 2,718. Auf vier Stellen liefern etwa 2,71815 und 2,71840 verschiedene Ergebnisse, obwohl beide im Intervall liegen. Die vierte Stelle von aₙ lässt sich deshalb nicht als vierte Stelle von e übernehmen. Eine feinere Schranke könnte mehr zeigen."}
  ]});
