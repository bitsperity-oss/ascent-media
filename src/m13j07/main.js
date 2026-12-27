import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { signBracket } from "../../shared/math/tasks/sign-bracket.js";
import { schoolPolynomial } from "../../shared/math/models/polynomial.js";
import { safeguarded } from "../../shared/math/models/safeguarded.js";
import { newton } from "../../shared/math/models/newton.js";
import { plane } from "../../shared/math/models/plane.js";
import { zeroWindow } from "../../shared/math/view/zero-window.js";
import { newtonTrace } from "../../shared/math/view/newton.js";
import { label,box,line,dot,group,arrow } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { mathLines } from "../../shared/math/view/math-lines.js";
import { sub } from "../../shared/math/view/notation.js";

const f=schoolPolynomial("x³−2x+2"),step=newton(f),first=step(0),second=step(first.next);
const z=zeroWindow(f.value,[-.45,1.41],[-.65,3],{axes:{dx:.25,dy:1,yTitle:"f(x) = x³ − 2x + 2"}});
const g=plane([-2.23,2.23],[-3.4,6.83],[68,47,621,251]);
const choose=signBracket({f,g,min:-2,max:2,denominator:1,axes:{dx:1,dy:2}});
const one=safeguarded(f,-2,-1,-1),two=safeguarded(f,-2,one.test.x,one.test.x);

function loop({ctx,p,m,model}){
  z.paint(ctx,p);
  if(!model.show){z.mark(ctx,p,0,{name:"Start",offset:[41,-21]});return;}
  for(const [j,s] of [first,second].entries()){
    const k=m.after(j*2.7);
    if(k.t<0)continue;
    newtonTrace(ctx,p,z.g,f,s,{tangent:k.range(0,.64),walk:k.range(.6,1.6),back:k.range(1.7,2.6),ink:j?p.ink:p.mark,guides:false});
  }
  group(ctx,{opacity:m.range(4.9,5.6)},()=>label(ctx,"0 → 1 → 0",380,375,{size:31,color:p.mark}));
}
function guard(q,accepted){
  const [a,b]=[q.before.a.x.number(),q.before.b.x.number()];
  return reveal({paper:accepted?"tide":"clay",alt:"Das mittlere halbe Intervall ist hervorgehoben. Die äußeren Viertel bleiben frei.",
    explain:accepted?"Der Vorschlag liegt im mittleren Bereich. Er ersetzt den linken Rand.":"Der Vorschlag liegt außerhalb. Die Mitte ersetzt den rechten Rand.",
    paint({ctx,p,m,model}){
      const x=u=>85+590*(u-a)/(b-a);
      label(ctx,"Zulässiger Bereich für den Vorschlag",380,48,{color:p.ink,face:"Fraunces",size:32,max:690});
      box(ctx,x(q.lo.number()),138,295,49,p.other+"3c",4);
      line(ctx,[[85,162],[675,162]],p.ink,3.8);
      for(let i=0;i<5;i++){
        const v=a+i*(b-a)/4,u=x(v);
        line(ctx,[[u,147],[u,178]],p.ink,3);
        label(ctx,decimal(v),u,211,{size:26,color:p.ink});
      }
      if(!model.show)return;
      const at=x(q.test.x.number());
      group(ctx,{opacity:m.range(0,1.2)},()=>{
        if(!accepted){
          arrow(ctx,[160,105],[48,105],p.mark,3.7,14);
          label(ctx,"−4",201,105,{color:p.mark,size:29});
        }
        dot(ctx,at,162,9,p.mark,p.paper,2.5);
        label(ctx,accepted?"−35/19":"Mitte",at,105,{color:p.mark,size:31});
      });
      const l=x(q.after.a.x.number()),r=x(q.after.b.x.number()),t=m.range(1.2,2.8);
      group(ctx,{opacity:t},()=>{
        for(const z of [l,r])line(ctx,[[z,232],[z,274]],p.other,2.3,[5,6]);
        line(ctx,[[l,277],[r,277]],p.other,7);
        label(ctx,"Restbreite  "+q.after.width,380,342,{color:p.ink,size:30});
      });
    }});
}
exercise({decoration:false,lead:"Ein Messprogramm sucht eine Nullstelle von f(x) = x³ − 2x + 2. Es startet bei 0. Die Anweisung lautet, bei jeder Steigung ungleich null die Tangente zu verwenden.",
  steps:[
    {tag:"Diagnose",title:"Läuft das Programm zum Ziel?",question:"Bestimme f′(0), den ersten Newton-Vorschlag x₁, dann f′(x₁) und x₂. Beurteile die Folge. Die Zeichnung zeigt nur einen Ausschnitt.",
      widget:reveal({paint:loop,paper:"meadow",duration:5.8,alt:"Der Startpunkt auf dem Graphen hat x = 0 und f(x) = 2.",
        explain:"Die erste Tangente trifft die Achse bei 1. Vom Graphen bei 1 führt die nächste Tangente zur 0 zurück."}),
      fields:[number("d","f′(0)",first.slope,{wrong:"Leite das lineare Glied mit ab. Die Konstante 2 fällt weg."}),
        number("x","x₁",first.next,{wrong:"Subtrahiere f(0)/f′(0) vom Startwert. Der Quotient ist negativ."}),
        number("e","f′(x₁)",second.slope,{wrong:"Setze den neuen x-Wert in 3x² − 2 ein."}),
        number("y","x₂",second.next,{wrong:"Verwechsle die Nullstelle der Tangente nicht mit dem nächsten Funktionswert."}),
        choice("seen","Prognose",{ok:"Beide Steigungen sind ungleich null. Also konvergiert das Verfahren.",hit:"x₂ = 0 ist bereits die gesuchte Nullstelle.",cycle:"Die Werte wiederholen sich, ohne dass f verschwindet. Es entsteht ein Zweierzyklus."},"cycle",
          {wrong:"Vergleiche x₂ mit dem Start und prüfe die Funktionswerte an beiden Stellen."})],
      hint:"Benutze x neu = x − f(x)/f′(x). Ein identischer Ausgangswert liefert beim nächsten Mal denselben Vorschlag.",
      solution:"f′(x) = 3x² − 2. Aus f(0) = 2 und f′(0) = −2 folgt x₁ = 1. Wegen f(1) = 1 und f′(1) = 1 ist x₂ = 0. Dieselben Anweisungen ergeben immer wieder 0, 1, 0, 1, … Beide Funktionswerte sind ungleich null."},
    {tag:"Klammer",title:"Verändere das Suchfenster",question:"Stelle zwei benachbarte ganze Grenzen a < b mit verschiedenem Vorzeichen von f ein. Gib die zugehörigen Funktionswerte an. Was rechtfertigt den Neustart?",
      ...choose,fields:[...choose.fields,
        choice("why","Begründung",{curve:"Der gezeichnete Strich durchquert die Achse. Mehr braucht es nicht.",
          theorem:"Das Polynom ist überall stetig. Die exakten Randwerte haben verschiedene Vorzeichen.",
          prime:"Die Steigung ist an den beiden Rändern positiv. Das genügt."},"theorem",{wrong:"Eine Zeichnung zeigt nur endlich viele Punkte. Welche Eigenschaft gilt für alle Polynome?"})],
      hint:"Suche links vom bisherigen Ausschnitt. Die ungerade dritte Potenz ändert dort das Vorzeichen.",
      solution:"Bei −2 ist f(−2) = −8 + 4 + 2 = −2, bei −1 ist f(−1) = −1 + 2 + 2 = 3. Der Zwischenwertsatz sichert eine Nullstelle. Auf diesem Abschnitt ist f′(x) ≥ 1, also ist sie dort eindeutig."},
    {tag:"Sicherung",title:"Die Tangente schießt hinaus",question:"Starte jetzt am rechten Rand −1 der Klammer von −2 bis −1. Ein Newton-Vorschlag zählt nur in der mittleren Hälfte einschließlich ihrer Ränder. Andernfalls teste die Mitte. Gib Vorschlag, tatsächliche Teststelle und Funktionswert an.",
      widget:guard(one,false),
      fields:[number("raw","Newton-Vorschlag",one.tangent.next,{wrong:"Bei −1 ist die Steigung 1. Ziehe den Funktionswert vom Start ab."}),
        number("test","Tatsächlich zu prüfendes x",one.test.x,{wrong:"Welche Ausweichregel greift, wenn der Vorschlag nicht im markierten Bereich liegt?"}),
        number("image","Funktionswert dort",one.test.y,{wrong:"Klammere das negative Argument beim Potenzieren ein."}),
        choice("end","Welche Grenze ersetzt der Testpunkt?",{a:"Die untere Grenze",b:"Die obere Grenze",zero:"Keine. Der Testpunkt trifft null."},"b",
          {wrong:"Ersetze den Rand mit demselben Vorzeichen im Funktionswert."})],
      hint:"Die mittlere Hälfte reicht von −1,75 bis −1,25. Verwende bei einem abgelehnten Vorschlag die Mitte der ganzen Klammer.",
      solution:"−1 − 3/1 = −4 liegt draußen. Teste stattdessen −3/2. f(−3/2) = −27/8 + 3 + 2 = 13/8 ist positiv. Behalte das Intervall von −2 bis −3/2."},
    {tag:"Übernahme",title:"Ein zulässiger Vorschlag",question:"Verwende nun die Tangente bei −3/2 in der neuen Klammer. Prüfe, ob ihr Achsenschnitt in der erlaubten Zone liegt. f ist am Schnittpunkt negativ. Berechne die verbleibende Breite.",
      widget:guard(two,true),
      fields:[number("slope","Steigung bei −3/2",two.tangent.slope,{wrong:"3 · (9/4) − 2 ergibt welchen Bruch?"}),
        number("step","Neuer Vorschlag",two.tangent.next,{wrong:"Ziehe (13/8) geteilt durch deine Steigung von −3/2 ab."}),
        choice("keep","Verfahren",{yes:"Vorschlag übernehmen, linken Rand ersetzen.",other:"Vorschlag übernehmen, rechten Rand ersetzen.",no:"Vorschlag verwerfen, wieder halbieren."},"yes",
          {wrong:"Vergleiche mit −1,875 und −1,625. Der bisherige linke Rand hatte einen negativen Funktionswert."}),
        number("width","Verbleibende Breite",two.after.width,{wrong:"Subtrahiere die neue Untergrenze von der bestehenden Obergrenze."})],
      hint:"Mit Brüchen sind die Grenzen der mittleren Zone −15/8 und −13/8. Prüfe beide Ungleichungen.",
      solution:"Die Steigung ist 19/4. Der Vorschlag −3/2 − 13/38 = −35/19 liegt zwischen −15/8 und −13/8. Sein Funktionswert ist −3887/6859. Er ersetzt den linken Rand. Die Breite wird 13/38 und ist damit kleiner als 3/8."},
    {tag:"Gutachten",title:"Welche Sicherheit kann man versprechen?",question:"Formuliere der Werkstatt eine verlässliche Vorschrift. Wie behandelst du Treffer und waagerechte Tangenten? Beweise eine obere Grenze für die Breite nach n Entscheidungen und ordne die Geschwindigkeit ein.",
      paint({ctx,p,m}){mathLines(ctx,p,m,[[0,[sub("L",0),"= 1"]],[0,["Testpunkt in der mittleren Hälfte"]],[0,[sub("L","n"),"≤ ?"]]],{size:35})},
      paper:"linen",alt:"Vom Intervall der Länge eins aus wird immer im inneren halben Abschnitt getestet.",
      fields:[writing("advice","Vorschrift und Garantie")],
      hint:"Der Testpunkt hat zu beiden Rändern mindestens ein Viertel der bisherigen Breite Abstand. Was gilt dann für die längere der beiden verbleibenden Strecken?",
      solution:"Bei f(x) = 0 ist die Suche beendet. Sonst nehme ich die Tangente nur bei Steigung ungleich null und Vorschlag in der mittleren Hälfte. Andernfalls teste ich die Mitte. Ohne Treffer behalte ich den Vorzeichenwechsel. Stetigkeit sichert darin eine Nullstelle. Mindestens ein Viertel entfällt, also gilt durch Induktion Lₙ ≤ (3/4)ⁿ. Das garantiert Konvergenz. Reine Halbierung hat sogar die bessere allgemeine Breitenschranke 1/2ⁿ. Newton kann im Einzelfall schneller treffen, aber auch im Zyklus hängen.",
      criteria:["Ich sichere das Verfahren gegen den beobachteten Zyklus ab und beende es bei einem Treffer.","Ich behandle Steigung null und unzulässige Vorschläge und bewahre den Vorzeichenwechsel.","Ich begründe die Schranke mit Viertelabstand und wiederholter Multiplikation.","Ich trenne die Garantie für alle Schritte von einem möglichen Geschwindigkeitsgewinn."]}
  ]});
