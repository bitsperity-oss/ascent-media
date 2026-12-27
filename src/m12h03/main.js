import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { lineFamily,readFamily } from "../../shared/math/tasks/line-family.js";
import { throughPlane,cutPlane } from "../../shared/math/models/space-plane.js";
import { lineWindow } from "../../shared/math/models/line-window.js";
import { float3 } from "../../shared/math/models/triple.js";
import { interceptFrame } from "../../shared/math/view/intercepts.js";
import { line,label } from "../../shared/math/view/draw.js";
import { spot3 } from "../../shared/math/view/space.js";

const page=interceptFrame(),{c}=page,goal=[2,3,6],keys=["x","y","z"],start=[5,5,3];
const E=throughPlane(...goal.map((v,i)=>page.anchor(i,v)));
const axes=["xy","xz","yz"],paths=axes.map((_,i)=>cutPlane(E,2-i).line);
const read=v=>keys.map((k,i)=>v[k]??start[i]);
const handles3=handles({paper:"linen",alt:"A liegt auf der schräg nach links unten laufenden x-Achse. B liegt auf der y-Achse nach rechts. C sitzt auf der z-Achse nach oben.",
  controls:keys.map((key,i)=>({key,label:"ABC"[i]+" auf "+key,min:1,max:6,start:start[i]})),
  describe:v=>read(v).map((x,i)=>"ABC"[i]+" bei "+x).join(". "),
  points:v=>read(v).map((n,i)=>page.grip(i,n,keys[i])),
  paint({ctx,p,model}){
    page.paint(ctx,p,read(model.positions),{grips:true});
    label(ctx,"Schrägbild",72,69,{align:"left",color:p.ink,size:25,weight:600});
    label(ctx,"x bei 45°",72,119,{align:"left",color:p.other,size:23});
    label(ctx,"halbe Länge",72,150,{align:"left",color:p.other,size:23});
  }});
const window3=[[-4,6.6],[-3,7],[-2,7]];
function inkLine(ctx,c,g,color,dash){
  const w=lineWindow(g,window3);
  if(w)line(ctx,[w.low,w.high].map(s=>c.project(float3(g.point(s)))),color,4.7,dash);
}
function traces({ctx,p,model}){
  page.paint(ctx,p,goal,{grid:null,edge:p.grid,after(){
    for(const [i,pair] of axes.entries()){
      const color=[p.mark,p.other,p.ink][i],dash=[[],[10,7],[2,8]][i];
      line(ctx,[[550,86+i*50],[602,86+i*50]],color,4.7,dash);
      label(ctx,pair,642,86+i*50,{size:25,color});
      let g;
      try{g=readFamily(model.values[pair]??"").line;}catch{continue;}
      if(g)inkLine(ctx,c,g,color,dash);
    }
  }});
}
exercise({decoration:false,lead:"Eine Ebene läuft durch A(2 | 0 | 0), B(0 | 3 | 0) und C(0 | 0 | 6). Wo sie eine Koordinatenebene schneidet, entsteht eine Spurgerade.",
  steps:[{tag:"Achsen",title:"Spanne das Dreieck auf",question:"Ziehe die drei Punkte an ihren Achsen auf die angegebenen Stellen. Die Regler zählen volle Einheiten. Woran erkennst du den Abstand auf der schrägen Achse?",
    widget:handles3,validate(v){
      const i=read(v).findIndex((q,j)=>q!==goal[j]);
      return i<0?null:"Prüfe "+("ABC"[i])+" auf der "+keys[i]+"-Achse. Zähle die Teilstriche ab dem Ursprung, auch wenn sie im Bild enger liegen.";
    },fields:[choice("scale","Zwei Einheiten auf x erscheinen so lang wie …",{a:"eine Einheit auf y.",b:"zwei Einheiten auf y.",c:"vier Einheiten auf y."},"a",
      {wrong:"Der Verkürzungsfaktor beträgt ein halb. Wende ihn auf die beiden x-Einheiten an."})],
    hint:"Der einzige von null verschiedene Eintrag gibt die Position auf der jeweiligen Achse an. Zwei Striche auf x sind immer noch zwei Recheneinheiten.",
    solution:"A sitzt beim zweiten, B beim dritten und C beim sechsten Teilstrich. Nur das Bild von OA ist halb so lang gezeichnet. A, B und C bestimmen eine Ebene, weil sie nicht auf einer Geraden liegen."},
  {tag:"Spuren",title:"Zeichne mit dem Parameter t",
    question:"Gib für jede Spurgerade drei Koordinatenterme mit demselben t ein. Jede vollständige Gerade erscheint im Bild. Beispiel für eine andere Gerade durch (1 | 0 | 0) und (0 | 4 | 0) in der xy-Ebene ist 1−t | 4t | 0.",
    paper:"tide",paint:traces,alt:"A, B und C im Schrägbild. Die Eingaben zeichnen die xy-Spur durchgezogen, die xz-Spur gestrichelt und die yz-Spur gepunktet.",
    fields:axes.map((id,i)=>lineFamily(id,id+"-Spur",paths[i],{
      start:"Bei t = 0 muss der Start auf der Spur liegen. Wähle einen der zwei Achsenschnitte mit "+keys[2-i]+" = 0.",
      direction:"Vergleiche deine Schrittweite mit Ziel minus Start. Beide Richtungen und alle von null verschiedenen Vielfachen sind erlaubt."})),
    hint:"Für die xy-Ebene gilt z = 0. Das erfüllen A und B. Rechne A + t · (B − A). Gehe bei den anderen zwei Ebenen genauso vor.",
    solution:"Die xy-Spur ist AB mit (2−2t | 3t | 0), die xz-Spur ist AC mit (2−2t | 0 | 6t), die yz-Spur ist BC mit (0 | 3−3t | 6t). Jeweils liefern t = 0 und t = 1 beide Achsenschnitte. Alle reellen t sind erlaubt."},
  {tag:"Verlängern",title:"Hinter B weitergehen",question:"Gehe von A über B hinaus. Für X = A + t · (B − A) gilt jetzt t = 2. Bestimme X und ordne es ein.",
    paper:"meadow",alt:"Die xy-Spur führt über B hinaus. A und B sind markiert, C liegt oberhalb der Grundebene.",
    paint({ctx,p,model}){
      page.paint(ctx,p,goal,{after(){inkLine(ctx,c,paths[0],p.other,[]);}});
      if(model.done)spot3(ctx,p,c,[-2,6,0],{name:"X",offset:[14,-21]});
    },fields:[tripleField("X","X für t = 2",[-2,6,0],{wrong:"Addiere B − A zweimal zu A. Die x-Koordinate wird negativ."}),
      choice("part","Wo liegt X?",{side:"Auf der Dreiecksseite AB.",out:"Auf der xy-Spur außerhalb des Dreiecks.",away:"Außerhalb der Ebene, weil x negativ ist."},"out",{wrong:"Die Seite endet bei t = 1. Für die Spur ist t nach oben unbegrenzt."})],
    hint:"Von B aus geht es mit demselben Pfeil ein zweites Mal weiter. Prüfe, welche Koordinate unverändert null bleibt.",
    solution:"X = (2 | 0 | 0) + 2 · (−2 | 3 | 0) = (−2 | 6 | 0). X liegt auf der xy-Spur. Im Dreieck kommen ausschließlich nichtnegative Koordinaten vor, also liegt X außerhalb des Dreiecks."}
  ]});
