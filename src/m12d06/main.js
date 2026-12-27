import { exercise } from "../../shared/math/tasks/exercise.js";
import { sealed } from "../../shared/math/tasks/sealed.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { stripHeights } from "../../shared/math/tasks/strip-heights.js";
import { plane } from "../../shared/math/models/plane.js";
import { stream,currents } from "../../shared/math/models/streams.js";
import { currentPanels } from "../../shared/math/view/current-panels.js";
import { integralLine,integral } from "../../shared/math/view/integral.js";
import { label } from "../../shared/math/view/draw.js";

const f=stream([0,1,2],[1,4]),g=stream([0,.5,2],[3,1]),result=currents([f,2],[g,-1]);
const grid=plane([0,2],[-2,8],[83,57,571,260]);
const build=stripHeights({grid,edges:result.net.edges.map(q=>q.number()),axes:{dy:2,dx:.5,xTitle:"Zeit in min",yTitle:"Nettorate in l/min"},
  alt:"Drei Zeitstreifen mit Breiten 0,5 und 0,5 und 1 Minute. Stelle die Rate 2f − g ein.",initial:[2,2,2],labels:["A","B","C"]});
const I=s=>integral(0,2,s,"t");
exercise({lead:"Zwei gleiche Leitungen mit Rate f führen je 5 Liter in einen Teich. Eine dritte mit Rate g führt 3 Liter hinaus. Alle Mengen gelten für dieselben zwei Minuten. f und g sind nichtnegative, integrierbare Raten in l/min. Sonst fließt kein Wasser.",
  decoration:false,steps:[{tag:"Vorhersage",title:"Reichen die beiden Mengen?",
    question:"Sage die Bilanz für 2f − g voraus. Jemand behauptet, eine positive Bilanz beweise, dass der Wasserstand die ganze Zeit steigt. Entscheide, was aus den Daten folgt.",
    ...sealed({alt:"Die Integrale von f und g sind 5 und 3. Gesucht ist das Integral von 2f minus g.",
      explain:"Eine mögliche Aufteilung hat die Nettoraten −1, 1 und 7. Der erste halbe Minutenstreifen liegt unter der Achse.",
      paper:"linen",paint({ctx,p,m,model}){
        if(!model.open){
          integralLine(ctx,p,[I("f(t)"),"= 5", "    ",I("g(t)"),"= 3"],380,105,{size:41,height:169});
          integralLine(ctx,p,[I("(2f(t) − g(t))"),"= ?"],380,293,{size:44,height:172});
          return;
        }
        currentPanels(ctx,p,[{s:f,title:"f"},{s:g,title:"g"},{s:result.net,title:"2f − g",ink:p.ink,opacity:m.range(.1,2)}],{range:[-2,8]});
        label(ctx,"Ein möglicher Verlauf    ·    l/min über Minuten",380,370,{size:24,color:p.ink});
      }}),
    fields:[number("net","Änderung des Teichinhalts",String(result.net.signed),{unit:"l",
      wrong:"Nur der Zufluss wird verdoppelt. Der Abfluss wirkt einmal und in Gegenrichtung."}),
      choice("test","Welche Aussage ist begründet?",{all:"Jeder Streifen muss positiv sein, wenn die Gesamtsumme positiv ist.",none:"Ohne den genauen Verlauf lässt sich auch die Bilanz nicht finden.",linear:"Die Bilanz folgt aus der Linearität. Einzelne Streifen können dennoch negativ sein."},"linear",
        {wrong:"Unterscheide die Summe über die ganze Zeit von der Höhe in nur einem Abschnitt."})],
    hint:"Teile beide Raten in dieselben Zeitstreifen. Die Beiträge addieren sich mit ihren Vorzeichen. Könnte der Abfluss zeitweise größer als beide Zuflüsse zusammen sein?",
    solution:"Das Integral von 2f − g ist zweimal das Integral von f minus das Integral von g. Damit ist die Bilanz 2 · 5 − 3 = 7 l. Wie sich diese Summe über die Zeit verteilt, ist noch offen."},
  {tag:"Gegenbeispiel",title:"Baue die drei Beiträge",
    question:"In A, B, C gelten nacheinander f = 1, 1, 4 und g = 3, 1, 1 in l/min. Zieh die goldenen Punkte für 2f − g oder nutze die Regler. Die ersten beiden Streifen dauern je ½ Minute, der letzte eine Minute. Welche Menge verliert der Teich im ersten Abschnitt?",
    widget:build.widget,validate:v=>{
      const i=build.read(v).findIndex((h,j)=>!result.net.cells[j].height.equals(h));
      if(i<0)return null;
      return "Prüfe Streifen "+["A","B","C"][i]+". Rechne dort 2 · "+result.parts[0].cells[i].height.div(2)+" − "+result.parts[1].cells[i].height.mul(-1)+". Die Höhe ist eine Rate.";
    },
    fields:[number("loss","Verlust als positiver Betrag","1/2",{unit:"l",wrong:"Eine Rate von −1 l/min wirkt nur eine halbe Minute. Gesucht ist der Betrag."}),
      number("positive","Zunahme in B und C zusammen","15/2",{unit:"l",wrong:"Multipliziere in B mit einer halben Minute, in C mit einer ganzen."})],
    hint:"Achte auf den Unterschied zwischen einer Streifenhöhe und einer Streifenfläche. Nur im letzten Streifen stimmen ihre Zahlenwerte überein.",
    solution:"Die Höhen sind −1, 1 und 7. Die Beiträge sind −0,5 l, +0,5 l und +7 l. Also gehen zuerst 0,5 l verloren, danach kommen 7,5 l dazu. Die Bilanz ist wie vorausgesagt +7 l, obwohl der Wasserstand anfangs sinkt."}]});
