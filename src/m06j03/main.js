import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { towerPlan } from "../../shared/math/tasks/tower-plan.js";
import { silhouettes,fitsProfile } from "../../shared/math/models/silhouettes.js";
import { stackYard } from "../../shared/math/scenes/stack-yard.js";
import { group } from "../../shared/math/view/draw.js";

const yard=stackYard();
const sample=silhouettes(3,[0,3,1,2,1,1]);
const empty=[0,0,0,0,0,0],start=[0,0,2,1,3,0];
const goal=silhouettes(3,start),larger=silhouettes(3,[0,2,2,1,3,0]);
function inspect({levels=empty}){
  const plan=silhouettes(3,levels);
  const x=plan.front.findIndex((v,i)=>v!==goal.front[i]);
  if(x>=0)return "Blick von vorn. In Spalte "+(x+1)+" ist der höchste Stapel "+plan.front[x]+" Würfel hoch. Er soll "+goal.front[x]+" hoch sein.";
  if(plan.right[0]!==3)return "Vorn muss der Dreierstapel stehen. Sonst ist die linke Säule der rechten Ansicht zu niedrig.";
  if(plan.right[1]!==2)return "Prüfe die hintere Reihe A. Der höchste Stapel dort soll genau zwei Würfel hoch sein.";
  if(plan.volume!==6)return "Beide Ansichten passen. Jetzt sind es "+plan.volume+" Würfel. Nimm überzählige Würfel weg, bis nur sechs bleiben.";
  return null;
}
exercise({decoration:false,steps:[
  {title:"Den Plan von oben lesen",tag:"Plan",
    question:"Du schaust von oben. Jede Zahl gibt die Höhe eines Stapels an. Bei 0 bleibt der Boden frei. B liegt vorn, A dahinter. Wie hoch siehst du die zweite Spalte von vorn? Schaue dann von rechts. In welcher Reihe siehst du die größere Höhe?",
    widget:reveal({duration:4.7,alt:"Von oben. Hinten A mit den Höhen 0, 3, 1. Vorn B mit 2, 1, 1. Die Tafeln für die Umrisse sind noch leer.",
      explain:"Die höchste Säule jeder Blicklinie zählt. Von vorn sind die Höhen 2, 3, 1. Von rechts liegen die Reihen B und A in dieser Reihenfolge, mit 2 und 3.",
      paint({ctx,m,model}){
        yard.stage(ctx);
        const t=model.show?m.range(.45,1.3):0;
        group(ctx,{opacity:1-t},()=>yard.map(ctx,sample));
        group(ctx,{opacity:t},()=>yard.model(ctx,sample,{levels:m.range(.45,3.05),selected:1}));
        yard.profiles(ctx,sample,{show:model.show&&m.t>=3.06});
      }}),
    fields:[
      number("front","Höhe in Spalte 2 von vorn",3,{wrong:"Hinter B2 steht A2. Die Stapel stehen hintereinander. Vergleiche ihre Höhen."}),
      choice("right","Von rechts ist höher",{a:"Reihe A",b:"Reihe B",equal:"Beide sind gleich hoch."},"a",
        {wrong:"Vergleiche die größte Zahl in jeder Reihe. Die vordere Reihe B liegt in der rechten Ansicht links."}),
      number("total","Würfel insgesamt",8,{wrong:"Zähle alle Stapel des Plans, auch die teilweise verdeckten."})],
    hint:"Für den Umriss gilt jeweils der höchste Stapel in Blickrichtung. Für die Anzahl brauchst du alle Würfel.",
    solution:"Der Aufriss ist die Ansicht von vorn. In Spalte 2 siehst du den Dreierstapel über den einzelnen Würfel hinweg. Von rechts ist B zwei und A drei Würfel hoch. Der ganze Bau hat 0 + 3 + 1 + 2 + 1 + 1 = 8 Würfel."},
  {title:"Mit sechs Würfeln bauen",tag:"Bauen",
    question:"Baue mit genau sechs Würfeln. Von vorn sollen die Höhen 1, 3, 2 sein. Im Bild von rechts steht B links mit Höhe 3 und A rechts mit Höhe 2. Die goldenen Striche zeigen das Ziel. Tippe auf die Felder. Nach 3 kommt 0. Auch ↑ und ↓ funktionieren.",
    widget:towerPlan(yard,empty,goal),validate:inspect,
    fields:[choice("place","Wo muss der Dreierstapel stehen?",{a:"A2",b:"B2",c:"B3"},"b",
      {wrong:"Vorn muss die 3 in der mittleren Spalte erscheinen. Von rechts darf Reihe A nur zwei hoch sein."})],
    hint:"Die 3 gehört in Spalte 2 und in die vordere Reihe B. Für die hintere Reihe brauchst du noch eine 2. Wo ist von vorn Platz dafür?",
    solution:"B2 hat Höhe 3. Mit sechs Würfeln muss der Zweierstapel bei A3 beide Ansichten zugleich erfüllen. Ein Würfel bleibt für Spalte 1. Er darf auf A1 oder B1 stehen."},
  {title:"Ein Stapel verschwindet",tag:"Versteck",
    question:"Wir nehmen den Plan mit einem Würfel auf B1. Nur A2 lässt sich verändern. Staple dort so hoch wie möglich, ohne einen der beiden Umrisse zu verändern. Welche Ansicht setzt hier die engere Grenze?",
    widget:towerPlan(yard,start,goal,{only:1}),validate:({levels=start})=>{
      const plan=silhouettes(3,levels);
      if(!fitsProfile(plan,goal))return "Von vorn passt der Umriss. Von rechts ist die hintere Reihe jetzt drei statt zwei hoch.";
      if(levels[1]!==2)return "Es passt noch ein Würfel auf A2. Beobachte beide Ansichten gleichzeitig.";
      return null;
    },
    fields:[choice("limit","Die engere Grenze setzt",{v:"die Vorderansicht.",r:"die Ansicht von rechts.",b:"jede Ansicht gleich stark."},"r",
      {wrong:"Auf derselben Blicklinie liegen von vorn drei, von rechts nur zwei Würfel übereinander."})],
    hint:"Vor A2 steht B2. Rechts neben A2 steht A3. Vergleiche die beiden Stapelhöhen.",
    solution:"Vorn verdeckt B2 bis zu drei Würfel. Von rechts verdeckt A3 nur zwei. Also sind auf A2 die Höhen 0, 1 und 2 möglich. Der größte passende Stapel hat Höhe 2."},
  {title:"Zwei Ansichten, eine Stückliste?",tag:"Beweis",
    question:"Ein Kind sagt, aus diesen beiden Umrissen könne es die genaue Würfelzahl ablesen. Widerlege die Behauptung mit zwei Bauplänen. Erkläre, weshalb beide Ansichten gleich bleiben. Was würdest du zusätzlich erfragen?",
    widget:reveal({duration:4.7,alt:"Ausgangsbau mit A2 leer. Hinten 0, 0, 2 und vorn 1, 3, 0. Rechts daneben beide Ansichten.",
      explain:"Auf A2 erscheinen zwei zusätzliche Würfel. Die Höhen von vorn bleiben 1, 3, 2 und von rechts 3, 2.",
      paint({ctx,m,model}){
        yard.stage(ctx);
        const q=model.show&&m.t>=1?larger:goal;
        yard.model(ctx,q,{selected:1,yaw:-.57-(model.show?2.45*m.range(1.2,3.9):0),pitch:.57,unit:65,marked:false});
        yard.profiles(ctx,q,{target:goal});
        yard.word(ctx,q.volume+" Würfel",224,350);
      }}),
    fields:[writing("evidence","Meine beiden Pläne und die fehlende Information")],
    criteria:["Ich habe zwei verschiedene Anzahlen am selben Paar von Ansichten erklärt.",
      "Ich habe für beide Blickrichtungen einen verdeckenden Stapel benannt.",
      "Ich habe nach allen Stapelhöhen gefragt oder eine andere sichere Zählweise angegeben."],
    hint:"Lass A2 einmal frei und stelle dann zwei Würfel dorthin. Ein reiner Umriss von oben würde bei einem und zwei Würfeln ebenfalls gleich aussehen.",
    solution:"Mit A2 leer sind es sechs Würfel, mit zwei weiteren dort acht. B2 verdeckt beide von vorn und A3 von rechts. Die Umrisse unterscheiden sich nicht. Ich brauche zum Beispiel den Plan mit allen Stapelhöhen. Dann addiere ich die Zahlen."}
],ending:"Eine Ansicht zeigt die höchsten Stellen in Blickrichtung. Ein Bauplan mit Zahlen verrät auch, was hinter diesen Stellen steht."});
