import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { working } from "../../shared/math/scenes/working.js";
import { frac as f } from "../../shared/math/view/notation.js";
import { timberFence } from "../../shared/math/material/timber-fence.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";
import { recoverWhole } from "../../shared/math/models/equal-parts.js";
import { measureCups } from "../../shared/math/models/cup-measure.js";

const surface=recoverWhole(9,3,5),coat=recoverWhole(new Q(3,4),3,5);
const used=coat.at(3),need=coat.unit.sub(used),opened=new Q(1,8);
const lack=need.sub(opened);
const cans=measureCups([Number(lack.n),Number(lack.d)],[1,4]);
const count=cans.full+Number(cans.leftover.n>0n);
const extra=cans.unit.mul(count).sub(lack);
const board=timberFence(5),unit=coat.piece+" l";
function view(phase){
  const messages=[
    ["9 m² und 3/4 l für drei Felder","drei gleiche Flächen","3 m² und 1/4 l pro Feld","ein Feld ist ein Drittel der grünen Fläche"],
    ["drei von fünf geschafft","Wie viel für den ganzen Anstrich?","15 m² und 5/4 l für alle fünf","noch zwei Felder · 1/2 l"],
    ["1/8 l offen und zwei volle Dosen","Reicht das auch für raues Holz?","5/8 l aufgebraucht","1/2 l geplant und 1/8 l zusätzlich"]
  ];
  const [header,caption,after,result]=messages[phase];
  return reveal({duration:4.7,requireAnswer:true,
    alt:"Fünf gleich große rechteckige Zaunfelder. Die drei linken sind grün gestrichen, die zwei rechten blank. "+header+".",
    explain:after+". "+result+".",
    paint({ctx,m,model}){
      const u=model.show?m.range(.45,3.2):0;
      const painted=phase===0?3:3+2*u;
      const labels=Array.from({length:5},(_,i)=>u===1&&i<painted&&phase!==2?unit:"");
      board(ctx,{painted,labels,header:u===1?after:header,caption:u===1?result:caption});
    }});
}
const litres=(id,label,q,wrong)=>number(id,label,q.toString(),{unit:"l",wrong});
exercise({decoration:false,steps:[
  {title:"Vom Probestück zu einem Feld",tag:"Pro Feld",
    question:"Streiche nur die Vorderseite der fünf gleichen Holzfelder, ohne Pfosten. Drei Felder haben zusammen 9 m² Fläche. Dafür hast du 3/4 Liter verbraucht. Auf gleicher Fläche brauchst du gleich viel Farbe. Wie groß ist ein Feld und wie viel Farbe braucht es?",
    widget:view(0),
    fields:[number("one","Fläche eines Felds",surface.piece.toString(),{unit:"m²",wrong:"Die 9 m² verteilen sich auf die drei grünen Felder."}),
      litres("coat","Farbe für ein Feld",coat.piece,"Verteile drei Viertelliter auf drei Felder. Wie viele Viertelliter sind es pro Feld?")],
    hint:"Die bekannten Angaben gehören nur zu den drei grünen Feldern. Teile beide durch dieselbe Zahl.",
    solution:"Drei Felder ergeben 9 m². Ein Feld hat also 9 m² : 3 = 3 m². Für eines brauchen wir 3/4 l : 3 = 1/4 l. Das passt auch zur Probe 3 · 1/4 l = 3/4 l."},
  {title:"Der ganze Anstrich und der Rest",tag:"Anstrich",
    question:"Ein Feld misst 3 m² und braucht 1/4 Liter. Welche Fläche und welche Farbmenge gehören zu allen fünf Feldern? Wie viel Farbe musst du für die zwei blanken Felder noch einplanen?",
    widget:view(1),
    fields:[number("area","Fläche aller Felder",surface.unit.toString(),{unit:"m²",wrong:"Für die ganze Vorderseite zählen auch die drei grünen Felder."}),
      litres("all","Farbe für den ganzen Anstrich",coat.unit,"Ein Viertelliter ist ein Fünftel der gesuchten Menge."),
      litres("need","Farbe für den Rest",need,"Die 3/4 Liter auf den grünen Feldern sind schon verbraucht.")],
    hint:"Berechne zuerst fünf Fünftel. Ziehe dann drei Fünftel ab oder rechne direkt mit den fehlenden zwei Fünfteln.",
    solution:"5 · 3 m² = 15 m² und 5 · 1/4 l = 5/4 l. Du kannst auch direkt teilen. 3/4 l : 3/5 = 5/4 l. Zwei Felder sind noch blank, sie brauchen 2/5 · 5/4 l = 1/2 l."},
  {title:"Nur ganze Dosen im Regal",tag:"Einkauf",
    question:"Für die beiden blanken Felder brauchst du noch 1/2 Liter. In der offenen Dose sind 1/8 Liter. Neue Dosen enthalten je 1/4 Liter. Wie viel fehlt, wie viele neue Dosen kaufst du mindestens und wie viel bleibt danach übrig?",
    widget:reveal({...working([
      [[f(1,2),"−",f(1,8),"=","?"],"fehlt noch"],
      [[f(3,8),":",f(1,4),"=",f(3,2)],"Doseninhalte"],
      [[2,"·",f(1,4),"−",f(3,8),"=",f(1,8)],"Rest in Litern"]
    ],{alt:"Ein halber Liter Bedarf, davon ein Achtelliter schon da.",explain:"Drei Achtelliter fehlen. Zwei neue Dosen liefern vier Achtelliter. Ein Achtelliter bleibt übrig."}),requireAnswer:true}),
    fields:[litres("lack","Fehlende Farbe",lack,"Rechne in Achtellitern. Die offene Dose hilft schon mit."),
      number("buy","Neue Dosen",count,{wrong:v=>+v===1?"Mit einer Dose hättest du 1/8 l + 2/8 l. Reicht das für 4/8 l?":"Der Händler verkauft nur ganze Dosen. Kaufe gerade so viele, dass es reicht."}),
      litres("extra","Übrig nach dem Streichen",extra,"Zähle die Farbe in den neuen Dosen und in der angebrochenen zusammen. Ziehe nur den Bedarf für die blanken Felder ab.")],
    hint:"Ein Viertelliter sind zwei Achtelliter. Probiere, wie weit du mit einer neuen Dose kommst.",
    solution:"1/2 l − 1/8 l = 3/8 l. Der fehlende Inhalt entspricht 3/8 : 1/4 = 3/2 Dosen. Du kaufst zwei ganze. 1/8 l + 4/8 l − 4/8 l = 1/8 l Reserve."},
  {title:"Das letzte Feld ist rauer",tag:"Prüfen",
    question:"Im Garten merkst du, dass das letzte Feld 1/8 Liter mehr als geplant aufnimmt. Reichen die zwei gekauften Dosen und die angebrochene? Begründe mit Bedarf und Vorrat. Welche Annahme aus deiner Rechnung hat sich geändert?",
    widget:view(2),
    fields:[choice("decision","Die Farbe reicht …",{exact:"genau bis zum Tor.",less:"nur für einen Teil des letzten Felds.",more:"bis zum Tor und noch für 1/8 Liter Reserve."},"exact",
      {wrong:"Vergleiche den Mehrverbrauch mit dem vorher berechneten Rest."}),
      writing("why","Meine Rechnung und meine Annahme")],
    hint:"Rechne die beiden gekauften Dosen, die angebrochene Dose und den neuen Bedarf in Achtellitern.",
    criteria:["Ich habe die angebrochene Dose und beide neuen Dosen berücksichtigt.",
      "Ich habe den Mehrverbrauch genau einmal zum Restbedarf addiert und mit dem Vorrat verglichen.",
      "Ich habe benannt, weshalb gleich große Flächen hier verschieden viel Farbe brauchen."],
    solution:"Vorrat 1/8 l + 2 · 1/4 l = 5/8 l. Neuer Bedarf 1/2 l + 1/8 l = 5/8 l. Unsere Reserve reicht genau. Wir hatten gleichen Verbrauch pro Quadratmeter angenommen. Das rauere Holz nimmt mehr Farbe auf. Für weitere Verluste bleibt nichts übrig."}
],ending:"Eine Rechnung hilft bei der Entscheidung, wenn die Annahmen zum Holz passen. Und die kleinste passende Zahl an Dosen ist erst nach Abzug der vorhandenen Farbe klar."});
