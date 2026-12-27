import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { sampleShares } from "../../shared/math/models/sample-shares.js";
import { shareStacks } from "../../shared/math/view/share-stacks.js";
import { sowingBowl } from "../../shared/math/material/sowing-bowl.js";
import { decimal } from "../../shared/math/view/plot.js";
import { label,box,group,polygon } from "../../shared/math/view/draw.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

function report(n,k,other,paper){
  const pot=sowingBowl(n);
  const runs=[k/n,other].map(p=>sampleShares(n,p,200,{keep:true}));
  const row=runs[0].rows.find(r=>r.k===k);
  const text=d=>"p = "+decimal(d.p)+"     "+d.bins[k]+" von 200 mit X = "+k;
  return reveal({paper,duration:3.3,alt:"Eine Schale mit "+k+" Keimlingen bei "+n+" Samen.",
    explain:"Jeweils 200 simulierte Schalen mit konstantem p und "+n+" Samen. "+runs.map(text).join(". ")+".",
    paint({ctx,p,m,model}){
      const show=model.show?m.range(0,.63):0;
      group(ctx,{opacity:1-show},()=>{
        pot(ctx,206,191,163,row.bits);
        box(ctx,413,92,294,212,p.grid,20);
        label(ctx,"X = "+k,560,153,{size:41,color:p.mark});
        label(ctx,"n = "+n,560,239,{size:41,color:p.ink});
      });
      group(ctx,{opacity:show},()=>{
        for(const [i,d] of runs.entries()){
          const y=20+194*i;
          label(ctx,text(d),380,y+10,{size:26,color:p.ink,weight:570});
          const plot=shareStacks(ctx,p,d,{view:[62,y+35,636,99],guide:false,maxStack:30,
            pick:r=>r.k===k,progress:r=>m.stagger(r.i,.008,.38+i*.74,.36)});
          const x=plot.x(k);
          polygon(ctx,[[x-7,y+138],[x+7,y+138],[x,y+128]],p.mark);
        }
      });
    }});
}

shortTest({lead:"Von 100 zufällig ausgewählten Samen keimen 80. Das Modell nimmt unabhängige Versuche mit derselben unbekannten Chance p an.",
  steps:[{title:"Ist die Chance damit bewiesen?",question:"Gib eine Punktschätzung für p als Anteil an. Entscheide, was die Beobachtung belegt. Was wäre bei einer Auswahl nur aus einer besonders gut versorgten Ecke zu bedenken?",
    widget:report(100,80,.75,"meadow"),
    fields:[number("h","Schätzwert für p","4/5",{wrong:"Teile die Zahl der Keimlinge durch die Gesamtzahl. Als Anteil liegt der Wert zwischen null und eins."}),
      choice("claim","Folgerung",{proof:"Hundert Samen ergeben eine exakte Prozentzahl. Damit ist p bewiesen.",estimate:"80 von 100 ist eine Schätzung. Auch bei einer anderen Keimchance können 80 keimen.",none:"Weil p unbekannt ist, lässt sich kein Schätzwert bilden."},"estimate",
        {wrong:"Unterscheide den genauen Anteil in der vorliegenden Schale und die unbekannte Chance für einen Versuch."}),
      choice("bias","Nur aus einer Ecke",{risk:"Eine Auswahl nach Standort kann zusätzlich systematisch verzerren.",safe:"Bei 100 Samen ist eine Verzerrung durch die Auswahl ausgeschlossen."},"risk",
        {wrong:"Welche Bedingungen wären in dieser Auswahl möglicherweise unterrepräsentiert?"})],
    hint:"Simuliere gedanklich viele Gruppen zu je 100 Samen bei demselben p. Müssen alle gleich viele Treffer liefern?",
    solution:"Der beobachtete Anteil 80/100 = 0,8 ist eine Punktschätzung. Bei p = 0,75 ist die Wahrscheinlichkeit von 80 Erfolgen ebenfalls positiv. Selbst eine gute Zufallsauswahl lässt Zufallsschwankungen zu. Eine bevorzugte Ecke kann zusätzlich verzerren."}]},
  {title:"Eine andere Aussaat",question:"Bei 50 unabhängigen Versuchen mit unbekannter gemeinsamer Chance keimen 20 Samen. Schätze p als Anteil. Kann p = 0,36 diese Beobachtung erklären? Welche Aussage gilt für die nächsten 50 unter denselben Bedingungen?",
    widget:report(50,20,.36,"night"),
    fields:[number("h","Punktschätzung","2/5",{wrong:"Der Nenner ist jetzt 50. Berechne die relative Häufigkeit."}),
      choice("possible","p = 0,36",{no:"Unmöglich. Es müssten genau 18 keimen.",yes:"Möglich. Jede Folge mit 20 Treffern und 30 Fehlschlägen hat dabei positive Wahrscheinlichkeit."},"yes",
        {wrong:"Der Erwartungswert gibt keine feste Trefferzahl vor. Betrachte einen konkreten Weg mit 20 Treffern und 30 Fehlschlägen."}),
      choice("next","Nächste Schale",{a:"Ihr Anteil kann zufällig größer, gleich oder kleiner ausfallen.",b:"Die Abweichung muss sich bei der nächsten Schale genau ausgleichen."},"a",
        {wrong:"Unabhängige Versuche haben kein Gedächtnis. Frühere Treffer erzwingen keinen Ausgleich."})],
    hint:"Welche Zahl schätzt p? Prüfe getrennt, ob Treffer und Fehlschläge bei p = 0,36 überhaupt möglich sind.",
    solution:"20/50 = 0,4 schätzt p. Bei p = 0,36 hat bereits ein fester Weg mit 20 Treffern und 30 Fehlschlägen die positive Wahrscheinlichkeit 0,36²⁰ · 0,64³⁰. Die nächste Schale darf mehr, gleich viele oder weniger Keimlinge haben."});
