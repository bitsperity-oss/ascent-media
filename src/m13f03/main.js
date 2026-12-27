import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { letterDesk } from "../../shared/math/material/letter.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";
import { binomialLaw } from "../../shared/math/models/bernoulli.js";
import { unitBins } from "../../shared/math/models/histogram.js";
import { histScale,histogram } from "../../shared/math/view/histogram.js";
import { label,group } from "../../shared/math/view/draw.js";

const desk=letterDesk(),tray=seedTray(10);
const law=binomialLaw(50,.8),g=histScale(50,{max:.155,view:[85,51,619,217]});
const bins=unitBins(law.groups.map(row=>row.mass));
const missing=[3,6,12,23,26,32,35,38,41,49];
const samples=Array.from({length:5},(_,i)=>Array.from({length:10},(_,j)=>Number(!missing.includes(10*i+j))));
const task={predict:"Prognose",estimate:"Schätzung",certain:"Eindeutige Berechnung eines sicheren Ergebnisses"};
const first=reveal({paper:"linen",duration:2.7,alt:"Brief A. Keimchance 0,8 im Modell. Wie viele von den nächsten 50 Samen werden keimen?",
  explain:"Viele Trefferzahlen sind möglich. Der Erwartungswert ist 40.",
  paint({ctx,p,m,model}){
    if(!model.show){
      desk(ctx,{title:"Gärtnerei am Hang",code:"Brief A",lines:["Im Modell keimt jeder Samen","mit der Chance p = 0,8.","Wie viele keimen beim nächsten Mal?"],foot:"Nächste Aussaat   ·   50 Samen"});
      return;
    }
    histogram(ctx,p,g,bins,{dx:5,step:.05,focus:b=>b.i===40,phase:b=>m.stagger(b.i,.029,0,.92)});
    group(ctx,{opacity:m.range(1.7,2.4)},()=>label(ctx,"Erwartungswert 40    ·    andere Anzahlen möglich",380,357,{size:26,color:p.mark,max:677}));
  }});
const second=reveal({paper:"meadow",duration:2.3,alt:"Brief B. Von 50 Samen keimten 40. Wie groß ist die unbekannte Keimchance?",
  explain:"Ein möglicher Befund mit 40 Keimlingen und 10 Samen ohne Keimung. Die Häufigkeit schätzt p.",
  paint({ctx,p,m,model}){
    if(!model.show){
      desk(ctx,{title:"Gärtnerei am Hang",code:"Brief B",angle:.024,lines:["In unserer Versuchsreihe sind","40 der 50 Samen gekeimt.","Wie groß ist die Keimchance p?"],foot:"Vorige Aussaat   ·   50 Samen"});
      return;
    }
    for(const [i,row] of samples.entries())tray(ctx,380,46+66*i,468,row.map((b,j)=>b*m.stagger(i*10+j,.031,0,.53)));
    label(ctx,"Ein möglicher Befund    ·    40 von 50",380,365,{size:26,color:p.ink});
  }});
exercise({decoration:false,lead:"Zwei getrennte Versuche. Für jeden einzelnen nehmen wir unabhängiges Keimen mit einer gemeinsamen Chance p an. Lies jeden Brief für sich.",
  steps:[{tag:"Brief A",title:"Vor der Aussaat",
    question:"Die Gärtnerei setzt p = 0,8 voraus. Wie viele der nächsten 50 Samen werden keimen? Ordne die Frage ein, gib den Erwartungswert an und begründe, was ungewiss ist.",
    widget:first,fields:[choice("kind","Aufgabe",task,"predict",{wrong:"Ist die Chance im Modell vorgegeben oder wird sie aus Daten gesucht?"}),
      number("mean","Erwartete Keimzahl",40,{wrong:"Multipliziere die Anzahl der Samen mit ihrer Keimchance."}),
      choice("unknown","Unbekannte Größe",{p:"Die Keimchance ist gesucht. 50 ist eine gemessene Trefferzahl.",
        x:"Die künftige Trefferzahl X ist zufällig. Ihr Erwartungswert legt die nächste Aussaat nicht fest.",
        all:"Sobald p bekannt ist, ist jede künftige Trefferzahl gleich ihrem Erwartungswert."},"x",
        {wrong:"Auch bei gleicher Chance kann ein einzelner Samen keimen oder ausbleiben."})],
    hint:"Welche Angabe steht vor dem Versuch fest? Berechne E(X) für X aus einem Binomialmodell.",
    solution:"Das ist eine Prognose. Für X mit n = 50 und p = 0,8 gilt E(X) = 40. Beispielsweise sind auch 39 und 41 Treffer möglich. Für eine Bereichsprognose müsste man noch angeben, welche Wahrscheinlichkeit der Bereich abdecken soll."},
  {tag:"Brief B",title:"Nach der Aussaat",
    question:"Hier ist p unbekannt. Von 50 Samen sind 40 gekeimt. Ordne die Frage ein, gib die relative Häufigkeit h als Zahl zwischen null und eins an und entscheide, ob sie p festlegt.",
    widget:second,fields:[choice("kind","Aufgabe",task,"estimate",{wrong:"Die Reihe liegt schon vor. Welcher Wert im Modell fehlt?"}),
      number("h","Relative Häufigkeit h","4/5",{wrong:"Teile die Zahl der Keimlinge durch die Gesamtzahl der Samen."}),
      choice("unknown","Unbekannte Größe",{x:"Die Trefferzahl ist noch unbekannt, da der Versuch zufällig war.",
        fix:"Die feste Keimchance p ist unbekannt. Auch andere Chancen können bei 50 Samen zu 40 Treffern führen.",
        exact:"Die feste Chance beträgt zwingend 0,8. Ein größerer Versuch würde denselben Anteil liefern."},"fix",
        {wrong:"Wäre bei p = 0,75 eine ganz bestimmte Reihenfolge mit 40 Treffern und 10 Fehlschlägen unmöglich?"})],
    hint:"Unterscheide das Modell von einem bereits beobachteten Ergebnis. Welche der beiden Zahlen ließe sich bei erneutem Abzählen sicher bestätigen?",
    solution:"Die Aufgabe ist eine Schätzung. Beobachtet ist X = 40. Die Punktschätzung ist h = 40/50 = 0,8. Auch bei p = 0,75 hat jede feste Folge mit 40 Treffern und 10 Fehlschlägen eine positive Wahrscheinlichkeit."},
  {tag:"Antwort",title:"Zwei Sätze für die Gärtnerei",
    question:"Im Entwurf steht, bei A würden sicher 40 Samen keimen und B beweise eine Chance von genau 80 %. Antworte in zwei Sätzen. Verwende die Zahlen und erkläre die Unsicherheit jeweils an der richtigen Größe.",
    paper:"linen",alt:"Entwurf. A garantiert 40 Keimlinge. B beweist eine Chance von genau 80 Prozent.",
    paint({ctx}){desk(ctx,{title:"Antwortentwurf",code:"A + B",lines:["A garantiert 40 Keimlinge.","B beweist eine Chance von genau 80 %."],foot:"Zur fachlichen Prüfung"});},
    fields:[writing("reply","Deine Antwort")],criteria:[
      "Bei A nenne ich 40 als Erwartungswert für die künftige Zahl und begründe, warum eine andere Anzahl möglich bleibt.",
      "Bei B beschreibe ich 0,8 als beobachteten Anteil und Schätzung einer unbekannten Chance.",
      "Ich verwende die Angabe aus Brief A nicht als Voraussetzung für Brief B."],
    hint:"Beginne einmal mit „Für die nächsten 50 …“ und einmal mit „Aus den beobachteten 40 …“.",
    solution:"Bei A erwarten wir für die nächsten 50 Samen im Mittel 40 Keimlinge, die zufällige Anzahl kann höher oder niedriger ausfallen. Bei B schätzen wir aus 40 von 50 die unbekannte Chance auf 0,8, wobei auch eine andere Chance diese Beobachtung erklären kann."}
  ]});
