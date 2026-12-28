import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { spaceLine,relative3 } from "../../shared/math/models/space-line.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { pair3 } from "../../shared/math/view/line-pair.js";
import { label,line,group } from "../../shared/math/view/draw.js";

const g=spaceLine([0,0,0],[1,0,0]);
const h=[spaceLine([1,0,0],[0,1,0]),spaceLine([1,0,2],[0,1,0]),spaceLine([0,2,0],[1,0,0])];
const answers=h.map(k=>relative3(g,k)),target=answers[1].result.witness;
const equations=["(1 | s | 0)","(1 | s | 2)","(s | 2 | 0)"];
function view(i,paper,explain){
  return reveal({paper,duration:4.3,alt:"Draufsicht. Die durchgezogene x-Achse und die gestrichelte Gerade h(s) = "+equations[i]+(i===2?" laufen nebeneinander.":" scheinen sich zu schneiden."),
    explain,paint({ctx,p,m}){
      const k=m.range(0,3.8);
      const c=spaceFrame({box:[[-3,3],[-3,3],[0,3]],view:[17,27,408,335],yaw:.48*k,pitch:Math.PI/2-1.19*k});
      pair3(ctx,p,c,g,h[i],{pins:k?[1,i===2?1:0]:[],gap:k,shadows:i===1?k*.65:0});
      for(const [j,s] of ["(t | 0 | 0)",equations[i]].entries()){
        const y=95+101*j,ink=j?p.other:p.mark;
        line(ctx,[[434,y],[487,y]],ink,5,j?[9,5]:[]);
        label(ctx,s,607,y,{color:ink,size:33,face:"Fraunces"});
      }
      group(ctx,{opacity:k},()=>label(ctx,["0 = 0","0 ≠ 2","0 ≠ 2"][i],583,316,{size:35,color:p.ink}));
    }});
}
const options={parallel:"echt parallel",same:"identisch",skew:"windschief",point:"schneidend"};
const kind=i=>choice("position","Lage zu g",options,answers[i].kind,{wrong:i===2?
  "Die Richtungen sind gleich. Liegt der Stützpunkt von h auf g?":"Die Richtungen sind unabhängig. Gibt es ein Paar, das alle drei Zeilen erfüllt?"});
const lifted=spaceLine([0,2,4],[1,0,0]);
const counter=reveal({paper:"linen",duration:4.3,alt:"Draufsicht. Zwei Geraden laufen nebeneinander, eine in Höhe 0, die andere in Höhe 4.",
  explain:({done})=>done?"Verschiedene Höhen, dieselbe Richtung. Der Satz ist widerlegt.":"Wohin zeigen beide Geraden, und in welcher Höhe liegen sie?",
  paint({ctx,p,m,model}){
    const k=m.range(0,3.8);
    const c=spaceFrame({box:[[-3,3],[-3,3],[0,4]],view:[17,27,408,335],yaw:.48*k,pitch:Math.PI/2-1.19*k});
    pair3(ctx,p,c,g,lifted,{pins:[],gap:0,shadows:0});
    for(const [j,s] of ["(t | 0 | 0)","(s | 2 | 4)"].entries()){
      const y=95+101*j,ink=j?p.other:p.mark;
      line(ctx,[[434,y],[487,y]],ink,5,j?[9,5]:[]);
      label(ctx,s,607,y,{color:ink,size:33,face:"Fraunces"});
    }
    if(model.done)label(ctx,"echt parallel",583,316,{size:35,color:p.ink});
  }});
exercise({decoration:false,
  lead:"Die feste Gerade g(t) = (t | 0 | 0) ist die x-Achse. Vergleiche sie mit drei Geraden h. Entscheide jeweils vor dem Kameraschwenk und belege deine Antwort.",
  steps:[{tag:"Am Boden",title:"h(s) = (1 | s | 0)",question:"Welche Lage haben g und h? Gib den Richtungsvektor von h als Änderung bei s → s + 1 und den gemeinsamen Ort an, falls du in der Draufsicht eine Kreuzung siehst.",
    widget:view(0,"linen","Beide Geraden haben die Höhe null. Die Markierungen überlagern sich bei (1 | 0 | 0)."),
    fields:[kind(0),tripleField("v","Schritt auf h",h[0].u,{wrong:"Ersetze s durch s + 1 und subtrahiere die alte Position."}),
      tripleField("point","Kreuzung auf dem Boden",answers[0].point,{wrong:"Auf der x-Achse gilt y = z = 0, auf h ist x = 1 fest."})],
    hint:"Die Richtungen sind die x- und die y-Richtung. Prüfe t = 1 und s = 0 auch in der dritten Koordinate.",
    solution:"Der Schritt von h ist (0 | 1 | 0). Die Richtungen sind nicht kollinear. g(1) und h(0) sind beide (1 | 0 | 0), einschließlich der Höhe. Die Geraden schneiden sich genau dort."},
    {tag:"Über dem Boden",title:"h(s) = (1 | s | 2)",question:"Das Bild von oben sieht wieder gleich aus. Welche Parameter erzwingen x und y? Beurteile dann die Lage im Raum und wähle den tragfähigen Grund.",
      widget:view(1,"meadow","Eine gestrichelte Strecke trennt die Kandidaten in den Höhen null und zwei. Die gemeinsame senkrechte Projektion ist (1 | 0 | 0)."),
      fields:[number("t","t aus x",String(target.a),{wrong:"Die erste Komponente von h ist konstant eins."}),
        number("s","s aus y",String(target.b),{wrong:"Die y-Koordinate von g ist immer null."}),kind(1),
        choice("reason","Begründung",{no:"Verschiedene Höhen reichen immer aus, um Windschiefe zu beweisen.",yes:"Die Richtungen sind unabhängig, und die Höhen bleiben 0 und 2.",eq:"Sobald x und y passen, gibt es einen Schnitt im Raum."},"yes",{wrong:"Auch parallele Geraden können auf verschiedenen Höhen liegen. Prüfe die Richtungen mit."})],
      hint:"Die Höhen ändern sich entlang der beiden Geraden nie. Die Richtungsvektoren sind dieselben wie im ersten Fall.",
      solution:"t = 1 und s = 0 sind die einzigen Kandidaten. Dann stehen sich (1 | 0 | 0) und (1 | 0 | 2) gegenüber. Es fehlt ein gemeinsamer Ort und die Richtungen sind unabhängig. Das ist windschief."},
    {tag:"Nebeneinander",title:"h(s) = (s | 2 | 0)",question:"Die Höhe stimmt diesmal überall überein. Bestimme den Richtungsvektor von h bei einem Schritt von +1. Welche weitere Koordinate entscheidet, ob h die x-Achse ist?",
      widget:view(2,"tide","Beide Geraden sind in x-Richtung orientiert. Bei gleichem x und z bleiben die y-Koordinaten verschieden."),
      fields:[tripleField("dir","Schritt auf h",h[2].u,{wrong:"Bei s → s + 1 verändert sich hier nur die erste Koordinate."}),kind(2),
        choice("axis","Entscheidende Bedingung",{x:"t und s müssen verschiedene Zahlen sein.",z:"Beide liegen bei z = 0, also sind sie dieselbe Gerade.",y:"Auf g gilt y = 0, auf h gilt y = 2."},"y",{wrong:"Für Identität bei kollinearen Richtungen genügt ein gemeinsamer Ort. Welche Zeile verhindert ihn?"})],
      hint:"Vergleiche die Stützpunkte, nachdem du die Richtungen verglichen hast. Liegt (0 | 2 | 0) auf der x-Achse?",
      solution:"Beide Richtungen sind (1 | 0 | 0). Die y-Werte widersprechen sich für alle Parameter. Damit sind die Geraden echt parallel."},
    {tag:"Gegenbeispiel",title:"Verschiedene Höhen, also windschief?",widget:counter,question:"Widerlege den Satz „Zwei Geraden in verschiedenen festen Höhen sind stets windschief“. Ersetze in der letzten Geraden die Höhe 0 durch 4. Welche Lage hat sie nun zu g und warum?",
      fields:[choice("rule","Für h(s) = (s | 2 | 4)",{tilt:"Windschief, weil die Höhen verschieden sind.",parallel:"Echt parallel, denn die Richtung ist unverändert und die Höhen schließen gemeinsame Punkte aus.",cross:"Schneidend, weil beide x-Werte frei wählbar sind."},"parallel",{wrong:"Die Höhenänderung des gesamten Wegs verschiebt die Gerade. Was geschieht mit der Differenz zweier ihrer Punkte?"})],
      hint:"Subtrahiere h(0) von h(1). Vergleiche dann die Höhe von h mit der von g.",
      solution:"Auch h(s) = (s | 2 | 4) hat die Richtung (1 | 0 | 0). Verschiedene feste Höhen schließen einen Schnitt aus. Erst zusammen mit unabhängigen Richtungen könnte man auf Windschiefe schließen. Ein einziges Gegenbeispiel widerlegt die Allaussage."}
  ]});
