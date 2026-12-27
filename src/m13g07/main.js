import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { binomialLaw,patterns } from "../../shared/math/models/bernoulli.js";
import { decision } from "../../shared/math/models/binomial-test.js";
import { rejectionPlot,percent } from "../../shared/math/view/rejection.js";
import { seedTray } from "../../shared/math/material/seed-tray.js";
import { group,dot,box,label,line } from "../../shared/math/view/draw.js";

const law=binomialLaw(10,.5),test=decision(10,{right:9}),risk=test.exact(law).reject;
const views=patterns(10).filter(row=>test.rejects(row.k));
const tray=seedTray(10),plot=rejectionPlot(law,{max:.265,step:.05,dx:1});
const one=reveal({duration:3.7,paper:"meadow",alt:"Eine Folge mit neun Treffern. Der einzige Fehlschlag ist ganz rechts.",
  explain:"Zehn Zeilen mit einer Lücke, eine für jede Position. In einer elften Zeile sind alle Plätze besetzt.",
  paint({ctx,p,m,model}){
    if(!model.show){
      label(ctx,"Ein möglicher Verlauf",380,72,{size:35,color:p.ink,face:"Fraunces"});
      tray(ctx,380,183,645,views[9].bits);
      label(ctx,"„Eine Folge, also Risiko 1/1024.“",380,300,{size:32,color:p.mark});
      return;
    }
    for(const [i,row] of views.entries())group(ctx,{opacity:m.stagger(i,.25,0,.7)},()=>{
      const y=38+32*i,ink=i===10?p.mark:p.other;
      for(const [j,v] of row.bits.entries()){
        const x=75+j*33;
        if(v)dot(ctx,x,y,10.8,ink);
        else box(ctx,x-9,y-9,18,18,p.paper,3,p.ink);
      }
    });
    label(ctx,"9 Treffer",556,93,{size:31,color:p.other,weight:600});
    label(ctx,"eine Lücke",556,148,{size:26,color:p.ink});
    label(ctx,"10 mögliche Orte",556,201,{size:25,color:p.ink});
    group(ctx,{opacity:m.range(2.4,3.3)},()=>{
      line(ctx,[[45,342],[700,342]],p.grid,2.1);
      label(ctx,"10 Treffer",556,362,{size:26,color:p.mark,weight:600});
    });
  }});
const sum=reveal({paper:"linen",duration:2.5,alt:"Binomialverteilung für zehn Versuche mit p = 0,5.",
  explain:"Die beiden Säulen bei neun und zehn werden addiert.",
  paint({ctx,p,m,model}){
    const rule=model.show?test:decision(10);
    plot.paint(ctx,p,rule,{header:"Unter H₀    ·    p = 0,5",display:false});
    if(!model.show)label(ctx,"P(X ≥ 9) = ?",380,324,{size:36,color:p.ink});
    else for(const [i,msg] of ["P(X = 9) = 10/1024","P(X = 10) = 1/1024","P(X ≥ 9) = 11/1024"].entries())
      group(ctx,{opacity:m.stagger(i,.73,0,.8)},()=>label(ctx,msg,380,271+i*47,{size:27,color:i===2?p.mark:p.ink,weight:600}));
  }});
exercise({decoration:false,lead:"Zehn Samen keimen unabhängig mit fester Chance p. Wir testen H₀ mit p = 0,5 gegen p > 0,5. Bei X ≥ 9 Keimlingen verwerfen wir H₀.",
  steps:[{tag:"Vermutung",title:"Reicht ein einziger Weg?",
    question:"Im Protokoll keimen die ersten neun Samen, der letzte bleibt aus. Jemand begründet das Risiko erster Art allein mit dieser Folge. Wie viele gleich wahrscheinliche Folgen gibt es unter H₀ insgesamt? Welche weiteren Fälle fehlen?",
    widget:one,fields:[
      number("paths","Alle möglichen Folgen",1024,{wrong:"Jeder der zehn Plätze kann zwei Zustände haben. Multipliziere die Anzahlen der Möglichkeiten."}),
      choice("missing","Übersehen wurde",{all:"Es fehlen die neun anderen Positionen für den Fehlschlag und der Fall mit zehn Treffern.",
        fewer:"Nur die Folge mit zehn Treffern fehlt. Die Reihenfolge bei neun Treffern ist egal.",
        paths:"Es fehlen nur die neun anderen Positionen. Zehn liegt über der Grenze und zählt deshalb nicht."},"all",
        {wrong:"Wie viele Positionen kann die einzige Lücke haben? Bedeutet „ab neun“ genau neun?"})],
    hint:"Versetze die Lücke an jede andere Stelle. Prüfe dann, was die Verwerfungsregel für eine Folge ganz ohne Lücke tut.",
    solution:"Unter H₀ hat jede vollständige Folge Wahrscheinlichkeit (1/2)¹⁰ = 1/1024. Für genau neun Treffer kann die Lücke an jedem der zehn Plätze liegen. Dazu kommt eine Folge mit zehn Treffern."},
  {tag:"Risiko",title:"Von den Folgen zur Regel",
    question:"Gib die beiden Einzelwahrscheinlichkeiten und ihre Summe als exakte Brüche an. Unter welcher Voraussetzung ist diese Summe das Risiko erster Art?",
    widget:sum,fields:[
      number("nine","P₀(X = 9)",String(law.groups[9].mass),{wrong:"Jede der zehn möglichen Lücken liefert genau eine Folge."}),
      number("ten","P₀(X = 10)",String(law.groups[10].mass),{wrong:"Nur eine Folge enthält zehn Erfolge."}),
      number("both","P₀(X ≥ 9)",String(risk),{wrong:"Die beiden Ereignisse können nicht gleichzeitig eintreten. Addiere die Brüche."}),
      choice("truth","Wahre Situation",{high:"Die Alternative gilt, p ist größer als 0,5.",null:"H₀ gilt, p ist genau 0,5."},"null",
        {wrong:"Bei welcher wahren Situation ist gerade das Verwerfen der Fehler?"})],
    hint:"Die Entscheidung wird in beiden Fällen dieselbe sein. Prüfe, welches Modell die gleichen Gewichte aller Folgen rechtfertigt.",
    solution:"10/1024 + 1/1024 = 11/1024 ≈ 1,0742 %. Das ist die Wahrscheinlichkeit des Verwerfens bei p = 0,5, also der Fehler erster Art. Bei p > 0,5 spräche dieselbe Entscheidung für die wahre Alternative."},
  {tag:"Grenzwechsel",title:"Fünf Prozent oder nur eines?",
    question:"Die Gärtnerei plant einen neuen Versuch. Beurteile die bisherige Regel für ein Niveau von 5 % und eines von 1 %. Welche kleinste Grenze erfüllt die strengere Vorgabe?",
    paper:"night",alt:"Risiko bei der Grenze 9 etwa 1,0742 Prozent. Bei der Grenze 10 beträgt es 1/1024.",
    paint({ctx,p}){
      label(ctx,"Neuer Versuch   ·   Risiko unter H₀",380,58,{size:32,color:p.ink,face:"Fraunces"});
      for(const [i,q] of [risk,law.groups[10].mass].entries()){
        const y=132+121*i;
        label(ctx,"ab "+(9+i),62,y,{size:28,color:p.ink,align:"left"});
        box(ctx,178,y-17,491,34,p.grid,5);
        box(ctx,178,y-17,491*q.number()/.015,34,p.other,4);
        label(ctx,percent(q,4),177,y+49,{size:25,color:p.ink,align:"left"});
      }
      const x=178+491/1.5;
      line(ctx,[[x,96],[x,308]],p.mark,3.5,[6,6]);
      label(ctx,"1 %",x,346,{size:28,color:p.mark,weight:600});
    },
    fields:[choice("level","Regel ab neun",{both:"Sie erfüllt beide Niveaus.",one:"Sie erfüllt 5 %, überschreitet aber 1 %.",none:"Sie überschreitet beide Grenzen."},"one",
      {wrong:"Vergleiche ohne Runden auf ganze Prozent."}),
      number("limit","Kleinste Grenze bei 1 %",10,{wrong:"Wie viel bleibt übrig, wenn du die Säule bei neun weglässt?"})],
    hint:"Vergleiche 11/1024 einmal mit 1/20 und einmal mit 1/100. Prüfe danach 1/1024.",
    solution:"11/1024 ist kleiner als 0,05, aber größer als 0,01. Jede kleinere Grenze als neun vergrößert den Rand weiter. Erst die Grenze zehn genügt mit 1/1024 ≈ 0,098 %. Eine strengere Regel kann eine tatsächlich höhere Keimchance häufiger übersehen."}
  ]});
