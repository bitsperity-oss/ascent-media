import { exercise } from "../../shared/math/tasks/exercise.js";
import { board } from "../../shared/math/tasks/board.js";
import { choice,multi } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { regular } from "../../shared/math/models/polygon.js";
import { features } from "../../shared/math/models/shape-features.js";
import { rotate,rad } from "../../shared/math/models/geometry.js";
import { tiles } from "../../shared/math/material/tiles.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { box,line,group,label } from "../../shared/math/view/draw.js";
import { wedge } from "../../shared/math/view/angles.js";

const tile=tiles(),table=forestTable();
function sorting(equal){
  const pts=equal?regular([212,212],155,3):[[212,57],[361,206],[212,355]];
  const q=features(pts);
  const names={isosceles:"Gleichschenklig",equilateral:"Gleichseitig",right:"Rechtwinklig",acute:"Spitzwinklig",obtuse:"Stumpfwinklig"};
  const answers=Object.keys(names).filter(k=>k===q.kind||k==="isosceles"&&q.isosceles||k==="equilateral"&&q.equilateral);
  const drawing=reveal({duration:3.1,requireAnswer:true,
    alt:equal?"Drei gleiche Seiten, jeder Winkel hat 60 Grad.":"Zwei gleich lange Seiten treffen sich rechts unter 90 Grad. Die dritte Seite ist länger.",
    explain:equal?"Alle drei Winkel sind spitz. Drei gleiche Seiten enthalten auch zwei gleich lange Seiten.":"Die beiden markierten Seiten bleiben gleich lang. Ihr Winkel bleibt ein rechter.",
    paint({ctx,p,m,model}){
      table(ctx);
      const u=model.show?m.range(0,1.9):0;
      box(ctx,19,15,722,370,"#103931",8,"#ffecbb");
      const spin=rotate([212,208],rad((equal?90:45)*u));
      tile(ctx,p,pts.map(spin),{angles:equal?1:0});
      const labels=equal?["3 gleiche Seiten","3 Winkel zu 60°"]:["2 gleiche Seiten","1 rechter Winkel"];
      for(const [i,t] of labels.entries())label(ctx,t,571,106+i*60,{size:31,max:302,color:"#fff5d4"});
      line(ctx,[[425,210],[714,210]],"#fce696",2.5);
      if(!model.show)label(ctx,"Welche Namen?",571,274,{size:33,max:295,color:"#ffcd75"});
      group(ctx,{opacity:m.range(1.9,2.4)*Number(model.show)},()=>{
        for(const [i,k] of answers.entries())label(ctx,names[k],571,244+i*47,{size:30,max:300,color:"#ffcd75"});
      });
    }});
  return {widget:drawing,fields:[multi("names","Alle passenden Namen",names,answers,
    {wrong:"Prüfe getrennt, wie viele Seiten gleich lang sind und wie groß der größte Winkel ist."})]};
}
function height(outside){
  const base=outside?{A:[154,310],B:[435,310],C:[590,88]}:{A:[181,227],B:[541,317],C:[370,62]};
  const f=features(Object.values(base)),angle=f.kind;
  return {title:outside?"Der Fuß im Freien":"Wie schräg ist eine Höhe?",tag:outside?"Außen":"Schräg",
    question:outside?"Drei verschieden lange Seiten und bei B mehr als 90°. Sage voraus, wo die Höhe von C zur Seite AB endet. Nutze anschließend das Werkzeug Lot. Zu welcher Winkelart gehört dieses Dreieck?":
      "AB liegt schief. Muss eine Höhe im Bild immer gerade nach unten laufen? Eine Höhe ist das Lot von einer Ecke auf die Gerade durch die Gegenseite. Wähle im Werkzeug Lot den Start C und die passende Seite. Drücke auf Zeichnen.",
    widget:board({base,operations:["foot"],paper:"linen",alt:outside?
      "AB verläuft von links nach rechts. C liegt höher und rechts von B. Der Winkel bei B ist stumpf.":
      "AB fällt von links nach rechts ab. C liegt über der Mitte der Strecke.",
      offsets:{A:[-30,10],B:[22,27],C:[0,-30]},
      overlay({ctx,p,data}){
        if(outside){
          const {A,B,C}=base;
          wedge(ctx,p,A,B,C,{r:42});
          for(const d of data.items)if(d.op==="foot"&&d.y==="AB")line(ctx,[B,d.b],p.ink,3,[9,8]);
        }
      }}),
    fields:outside?[choice("where","Lage des Fußpunkts",{on:"Zwischen A und B",left:"Vor A",right:"Über B hinaus"},"right",
      {wrong:"Verlängere AB in beide Richtungen. Von wo aus führt die Senkrechte nach oben zu C?"}),
      choice("kind","Nach den Winkeln",{acute:"Spitzwinklig",right:"Rechtwinklig",obtuse:"Stumpfwinklig"},angle,
        {wrong:"Vergleiche den markierten Innenwinkel bei B mit 90°."})]:
      [choice("why","Was bestimmt die Richtung?",{page:"Der untere Bildrand",line:"Der rechte Winkel zu AB",center:"Die Mitte der Seite AB"},"line",
        {wrong:"Erinnere dich an die kürzeste Brücke. Sie trifft das Ufer unter 90°."})],
    validate:({steps=[]})=>steps.some(([key,x,y])=>key==="foot"&&x==="C"&&y==="AB")?null:
      steps.length?"Das ist ein anderes Lot. Beginne bei der Spitze gegenüber der gewählten Seite AB.":"Zeichne die Höhe mit dem Werkzeug Lot ein.",
    hint:outside?"Der Lotfuß darf außerhalb der Seite liegen. Die Zeichnung verlängert die Seite beim Einzeichnen automatisch.":"Von der Ecke C aus bleibt als Gegenseite nur die Seite ohne C im Namen.",
    solution:outside?"Der Winkel bei B ist stumpf. Die Höhe von C trifft erst die Verlängerung über B hinaus. Diese Höhe liegt außerhalb. Das Dreieck ist zugleich ungleichseitig und stumpfwinklig.":
      "Weil AB schräg liegt, läuft auch das Lot schräg durch das Bild. Es trifft die Seite im rechten Winkel. Eine Verbindung zur Seitenmitte wäre eine andere Konstruktion."};
}
exercise({decoration:false,steps:[
  {title:"Zwei Fächer im Regal",tag:"Sortieren",
    question:"Gleiche Striche markieren gleich lange Seiten. Mindestens zwei davon bedeuten gleichschenklig, alle drei gleichseitig. Für den zweiten Namen zählt der größte Winkel. Unter 90° heißt spitzwinklig, genau 90° rechtwinklig, über 90° stumpfwinklig. Wohin passt die Platte?",
    ...sorting(false),
    hint:"Die kleine Ecke zeigt 90°. Die beiden kurzen Seiten tragen dieselbe Kerbe.",
    solution:"Beide haben recht. Die Platte ist gleichschenklig und rechtwinklig. Das eine Wort beschreibt die Seiten, das andere die Winkel. Beim Drehen ändert sich beides nicht."},
  {title:"Sind drei auch mindestens zwei?",tag:"Sonderfall",
    question:"Drei gleiche Seiten und drei Winkel von je 60°. Jona will nur einen Namen für die Seiten zulassen. Prüfe jedes Wort mit der Regel von eben.",
    ...sorting(true),hint:"Wähle zwei der drei Seiten aus. Haben sie dieselbe Länge? Vergleiche dann 60° mit 90°.",
    solution:"Das gleichseitige Dreieck ist auch gleichschenklig, denn mindestens zwei Seiten sind gleich lang. Alle Winkel sind kleiner als 90°. Deshalb ist es spitzwinklig."},
  height(false),height(true)
],ending:"Seiten und Winkel beantworten verschiedene Fragen. Zur Höhe gehört immer eine gewählte Seite. Auf ihrer Geraden suchst du den rechten Winkel, auch außerhalb der Figur."});
