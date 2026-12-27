import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { sumSign,pairedRows } from "../../shared/math/view/sum.js";
import { label,group } from "../../shared/math/view/draw.js";
import { progression } from "../../shared/math/models/series.js";
import { parens } from "../../shared/math/view/notation.js";

const row=progression(3,2,1);
const values=Array.from({length:10},(_,i)=>row.term(i+1).number());
exercise({decoration:false,lead:"S = 3 + 5 + 7 + … + 21. Das große Sigma Σ heißt „addiere“. Unten beginnt der ganzzahlige Zählindex k. Er läuft in Einerschritten bis zur oberen Grenze einschließlich.",
 steps:[{tag:"Summe",title:"Schreibe die zehn Summanden kurz",question:"Beginne mit k = 1. Was steht über dem Sigma? Gib den Term rechts daneben in k an. Für k = 1 soll 3 entstehen und bei jedem Schritt soll 2 hinzukommen.",
  paper:"linen",alt:"Summe mit unterer Grenze k gleich 1. Gesucht sind die obere Grenze und der Summand.",
  paint({ctx,p,model}){
    sumSign(ctx,p,"k = 1",model.done?10:"?",model.done?parens("2k + 1"):"( … )",380,122,{size:56});
    label(ctx,"3 + 5 + 7 + 9 + … + 19 + 21",380,302,{size:36,color:p.ink,face:"Fraunces"});
  },
  fields:[number("n","Obere Grenze",10,{wrong:"Von 3 bis 21 sind es neun Übergänge. Das erste Glied trägt die Nummer 1."}),
   term("piece","Summand mit k","k","2k+1",{wrong:"Bis zur Stelle k machst du k − 1 Schritte der Größe 2. Beginne bei 3."})],
  hint:"Kontrolliere den ersten Wert mit k = 1. Der Index zählt die Stellung im Ausdruck, nicht den Wert des Summanden.",
  solution:"Von k = 1 bis 10 ergibt der Summand 3 + 2(k − 1) = 2k + 1 genau 3, 5, …, 21."},
 {tag:"Doppelreihe",title:"Kopiere die Summe rückwärts",question:"Schreibe dieselben Zahlen in umgekehrter Reihenfolge unter die erste Zeile. Addiere senkrecht. Was ergibt eine Spalte, was ergeben alle zusammen, was eine Zeile?",
   widget:reveal({paper:"tide",duration:5,
    alt:"Obere Zeile von 3 bis 21 in Zweierschritten. Die zweite Zeile wird in Gegenrichtung ergänzt.",
    explain:"Jede der zehn Spalten ergibt 24. Beide Zeilen zusammen enthalten die Summe zweimal.",
    paint({ctx,p,model,m}){
      pairedRows(ctx,p,values,{y:77,offset:81,copy:model.show?m.range(0,1.3):0,totals:i=>model.show?m.stagger(i,.29,1.35,.67):0});
      if(!model.show)label(ctx,"←   dieselben Zahlen rückwärts",380,165,{color:p.other,size:31});
      else group(ctx,{opacity:m.range(4.2,5)},()=>label(ctx,"2S = 10 · 24",380,337,{size:40,color:p.ink}));
    }}),
   fields:[number("pair","Summe je Spalte",24,{wrong:"Paare 3 mit 21 und 5 mit 19."}),
     number("twice","Summe beider Zeilen",240,{wrong:"Du hast zehn vollständige Paare."}),
     number("sum","Gesuchtes S",row.sum(10),{wrong:"Die Doppelreihe enthält die gesuchte Summe zweimal."})],
   hint:"Der Wert der Summe ändert sich durch das Umordnen nicht. Wie oft steht S jetzt vor dir?",
   solution:"3 + 21 = 5 + 19 = … = 24. Also ist 2S = 10 · 24 = 240. S = 120."},
 proof({tag:"Beweis",title:"Warum funktioniert das immer?",question:"Es seien n ≥ 1 Glieder einer arithmetischen Folge mit erstem Glied a, letztem Glied b und Differenz d gegeben. Zeige, dass jede Spalte denselben Wert hat und bestimme die Summe S. Nutze Karten oder einen eigenen Beweis.",
  cards:{
    odd:{text:"Nur bei geradem n lassen sich alle Glieder paaren. Sonst muss man die Mitte weglassen.",error:"In der zweiten Zeile steht eine vollständige Kopie. Auch das mittlere Glied hat dort einen Partner."},
    pair:{text:"Oben steht in Spalte k der Wert a + (k − 1)d, unten b − (k − 1)d.",needs:["reverse"]},
    total:{text:"n Spalten liefern 2S = n(a + b), weil die beiden Zeilen dieselbe Summe S haben.",needs:["invariant"]},
    reverse:{text:"Kopiere alle n Summanden in umgekehrter Reihenfolge unter die erste Zeile. Nummeriere die Spalten von 1 bis n."},
    finish:{text:"Nach Division durch 2 erhalten wir S = n(a + b)/2.",needs:["total"]},
    invariant:{text:"Die beiden Vielfachen von d heben sich in jeder Spalte auf. Immer bleibt a + b.",needs:["pair"]}
  },
  hint:"Der k-te Summand von links liegt k − 1 Schritte vom Anfang entfernt. Sein Partner in der Gegenrichtung liegt so viele Schritte vom Ende entfernt.",
  solution:"In der Doppelreihe steht in jeder Spalte a + (k − 1)d + b − (k − 1)d = a + b. Also 2S = n(a + b). Die Summe ist die Anzahl mal das Mittel aus erstem und letztem Wert.",
  criteria:["Ich betrachte eine arithmetische Folge beliebiger positiver Länge.","Ich begründe die gleiche Spaltensumme für jede Stelle.","Ich erkläre, warum durch zwei geteilt wird."]}),
 {tag:"Reichweite",title:"Und wenn es eine Mitte gibt?",question:"Gib die allgemeine Summenformel mit n, a und b ein. Prüfe sie an 11, 8, 5, 2, −1. Was geschieht mit der 5?",
  paper:"meadow",alt:"Zwei Reihen aus fünf Summanden. Die zweite ist umgekehrt angeordnet.",
  paint({ctx,p,model}){pairedRows(ctx,p,[11,8,5,2,-1],{highlight:2,totals:model.done?1:0,offset:110});},
  fields:[expression("general","S in n, a und b","n*(a+b)/2",{symbols:["n","a","b"],subject:"S",wrong:"Multipliziere die Anzahl mit der halben Summe der beiden Randwerte."}),
    number("value","Summe der fünf Glieder",25,{wrong:"Erstes plus letztes Glied ergibt 10. Berücksichtige alle fünf Paare."}),
    choice("middle","Die mittlere Spalte …",{twice:"enthält zweimal 5, einmal aus jeder Kopie.",out:"fällt weg, weil 5 sich nicht paaren lässt.",one:"enthält als einzige nur einen Eintrag."},"twice",{wrong:"Die Kopie hat genauso viele Einträge wie die Originalzeile."})],
   hint:"Die Mitte wird in der doppelten Summe auch doppelt gezählt.",
   solution:"S = n(a + b)/2 gilt ebenso bei ungeradem n und negativer Differenz. Die mittlere Spalte liefert 5 + 5 = 10. Die Summe ist 5 · 10/2 = 25."}]});
