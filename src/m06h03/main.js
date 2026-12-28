import { exercise } from "../../shared/math/tasks/exercise.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { afterAnswer } from "../../shared/math/tasks/after-answer.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { deg } from "../../shared/math/models/geometry.js";
import { setSquare,onScale,rayTick,readScales } from "../../shared/math/material/set-square.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { arrow,box,line,label,dot,group } from "../../shared/math/view/draw.js";
import { arc } from "../../shared/math/view/geometry.js";

const table=forestTable(),S=[380,321],ink="#103e38",cream="#fff7d1",gold="#ffc45c";
const pin=(x,y)=>[380+x*9,y];
const text=d=>{const s=readScales(d);return s.outer+"° / "+s.inner+"°";};
function board(ctx,{shift=0,tilt=0,left=false,d=60,align=false,draw=false,done=0}){
  table(ctx);
  box(ctx,13,9,734,382,ink,11,"#efcc83");
  const a=left?180:0,center=pin(shift,S[1]);
  const end=onScale(S,280,d),base=onScale(S,339,a);
  const ray=(p,color,w)=>arrow(ctx,S,p,color,w,21);
  ray(base,gold,9);
  ray(end,cream,7);
  setSquare(ctx,{center,tilt,focus:done===1?(left?"inner":"outer"):null,
    underPrint:()=>line(ctx,[S,end],"#1b504a",5)});
  ray(base,"#aa3a0c",5);
  arrow(ctx,onScale(S,312,a),base,gold,5,21);
  line(ctx,[onScale(S,187,d),end],"#a94b17",5);
  line(ctx,[onScale(S,214,d),end],cream,4);
  if(align)line(ctx,[S,onScale(S,40,d)],"#14413c",4.4);
  if(align){
    dot(ctx,...onScale(center,261,tilt),13,"#af4015",cream,3);
    dot(ctx,...center,14,null,gold,5);
  }
  if(draw)dot(ctx,...onScale(S,225,d),13,"#bc4014",cream,4);
  dot(ctx,...S,7,ink,cream,2.4);
  label(ctx,"S",380,359,{size:31,color:cream});
  group(ctx,{opacity:done},()=>{
    arc(ctx,S,62,-a*Math.PI/180,-(a+(d-a)*done)*Math.PI/180,"#a1380d",7);
    const x=left?633:127;
    box(ctx,x-88,41,176,77,"#fff4cd",7);
    label(ctx,Math.abs(a-d)+"°",x,80,{size:45,color:ink});
  });
}
const describe=({shift,tilt})=>"Ring "+offset(shift)+", Kante "+angle(tilt)+".";
const offset=v=>v?Math.abs(v)+(v<0?" links":" rechts"):"auf S";
const angle=v=>v*2+"°";
function build(left){
  const n=left?120:60,side=left?"links":"rechts",start=left?29:22;
  const describeTick=i=>text(i*5);
  return {title:"Zeichne "+n+"°",tag:left?"Von links":"Von rechts",
    question:"Der erste Schenkel zeigt nach "+side+". Schätze zuerst, ob du an der 90 vorbeikommst. Ziehe dann den Punkt am Bogen zu "+n+"°. Der Regler zeigt außen / innen in 5°-Schritten.",
    widget:afterAnswer(handles,{duration:1.55,
      alt:"Geodreieck mit Grundstrahl nach "+side+". Außen beginnt die Skala rechts, innen links.",
      controls:[{key:"tick",label:"Außen / innen",min:1,max:35,start,format:describeTick}],
      points:({tick})=>[{at:onScale(S,225,tick*5),pick:(x,y)=>({tick:rayTick(S,x,y)})}],
      describe:({tick})=>"Zweiter Strahl außen / innen "+describeTick(tick)+".",
      paint({ctx,m,model}){board(ctx,{d:5*model.positions.tick,left,draw:true,done:m.range(0,1.3)});}}),
    fields:[choice("estimate","Von der gewählten Null aus",{under:"Vor 90°",over:"Hinter 90°"},left?"over":"under",{wrong:"Vergleiche "+n+" mit 90."})],
    validate:({tick=start})=>tick===12?null:tick===24?"Du hast am anderen Ende der Grundkante bei null begonnen. Folge dem ersten Schenkel nach "+side+".":
      "Suche die Null "+side+". Verfolge diesen Zahlenkranz bis "+n+".",
    hint:"Die Markierungen zwischen zwei beschrifteten Zahlen zählen in einzelnen Grad. Große Striche zeigen je zehn Grad.",
    solution:left?"Die innere Reihe startet links bei 0. Du gehst über 90 hinaus bis 120. Der neue Schenkel liegt am selben Strich wie eben, der erste zeigt jetzt in die Gegenrichtung.":
      "Die äußere Reihe beginnt rechts bei 0. Die 60 liegt noch vor der 90. Auf Papier setzt du hier eine kleine Marke, nimmst das Dreieck weg und ziehst durch S und diese Marke den zweiten Strahl."};
}
exercise({decoration:false,steps:[
  {title:"Lege die Kante an",tag:"Anlegen",
    question:"Schiebe den Ring in der Mitte der langen Kante auf den Scheitel S. Drehe mit dem roten Griff rechts die Kante auf den waagerechten Startstrahl. An welchem Ende der Kante beginnt deine Skala bei null?",
    widget:afterAnswer(handles,{duration:1.6,alt:"Der Startstrahl weist von S nach rechts. Der zweite Schenkel nach links oben.",describe,
      controls:[{key:"shift",label:"Ring",min:-5,max:5,start:-5,format:offset},
        {key:"tilt",label:"Neigung",min:-5,max:5,start:5,format:angle}],
      points:({shift,tilt})=>{
        const c=pin(shift,S[1]);
        return [{at:c,pick:x=>({shift:(x-380)/9})},
          {at:onScale(c,261,2*tilt),pick:(x,y)=>({tilt:deg(Math.atan2(c[1]-y,x-c[0]))/2})}];
      },paint({ctx,m,model}){board(ctx,{...model.positions,tilt:2*model.positions.tilt,d:150,align:true,done:m.range(0,1.4)});}}),
    fields:[choice("zero","Start bei 0°",{left:"Links",right:"Rechts"},"right",{wrong:"Fahre von S aus auf dem waagerechten Pfeil bis zu seiner Spitze."})],
    validate:({shift=-5,tilt=5})=>shift?"Schiebe die Mitte des Dreiecks genau auf S.":tilt?"Lege die lange Kante ohne Neigung auf den waagerechten Strahl.":null,
    hint:"Nutze für die letzten Schritte die Plus- und Minustasten. Der Ring und das Ende mit der Null haben verschiedene Aufgaben.",
    solution:"Der Ring markiert den Scheitel. Vom rechten Ende der Grundkante aus wächst die äußere Skala. Sie zeigt hier 150°. Die innere 30 gehört zum Start von links."},
  build(false),build(true),
  {title:"Lies das Dach ab",tag:"Kontrolle",
    question:"Jetzt zeigt der erste Schenkel nach links. Der zweite trifft außen die 30 und innen die 150. Wie groß ist der Winkel? Welche Beobachtung sichert deine Wahl?",
    paint({ctx}){board(ctx,{d:30,left:true});},alt:"Ein Schenkel zeigt nach links, der andere flach nach rechts oben.",
    fields:[number("measure","Öffnung",150,{unit:"°",wrong:"Lies von der Null auf dem linken Schenkel aus."}),
      choice("test","Vergleich mit der Senkrechten",{near:"Die Öffnung ist spitz.",far:"Die Öffnung ist stumpf."},"far",{wrong:"Überschreitest du die Senkrechte durch S?"})],
    hint:"Starte links und fahre in Gedanken über den Bogen zum zweiten Schenkel.",
    solution:"Von links aus kommst du an der 90 vorbei. Die Öffnung ist stumpf, 30° wäre spitz. Zusammen ergänzen sich die beiden abgelesenen Winkel zu 180°."}
],ending:"Mitte auf den Scheitel, Grundkante auf den ersten Schenkel, bei seiner Null starten. Die Schätzung an 90° schützt dich vor dem falschen Zahlenkranz."});
