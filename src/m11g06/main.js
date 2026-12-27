import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,term } from "../../shared/math/tasks/answer.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { graph } from "../../shared/math/tasks/graph.js";
import { pathInterval } from "../../shared/math/tasks/path-interval.js";
import { mirrorWater } from "../../shared/math/material/mirror.js";
import { landscape } from "../../shared/math/material/valley.js";
import { tern } from "../../shared/math/material/tern.js";
import { plane } from "../../shared/math/models/plane.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { spaceLine } from "../../shared/math/models/space-line.js";
import { axialReflection } from "../../shared/math/models/axial-reflection.js";
import { float3 } from "../../shared/math/models/triple.js";
import { planeGrid } from "../../shared/math/view/space.js";
import { label,box,line,dot } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const g=spaceLine([0,2,5],[1,0,-1]),image=axialReflection(2).line(g),hit=g.trace(2);
const lake=mirrorWater({bank:200}),sky=landscape();
const c=spaceFrame({target:[2.5,2,0],center:[380,200],pitch:0,yaw:0,unit:31});
function flight({ctx,m,model}){
  const t=2*m.range(0,3.8),q=[t,2,5-t];
  lake(ctx,(air,w,h)=>{
    sky(air,w,h,"dawn",55);
    line(air,[c.project([0,2,5]),c.project(q)],"#203235",3,[6,4]);
    tern(air,c,q,[1,0,-1],{phase:8*t,span:3.3,dark:true});
  },{time:t,wave:1.2-.98*m.range(0,3.7),opacity:.86});
  const [x,y]=c.project(q);
  line(ctx,[[x,y],[x,400-y]],"#fff2ce",2.3,[5,6]);
  dot(ctx,x,200,6,"#fff8df");
  for(const [i,s] of ["t = "+decimal(t,1)+" s","z = 0",model.show&&t===2?"−3 m":"?"].entries()){
    const X=555,Y=[71,200,329][i];
    box(ctx,X-79,Y-23,158,46,"#0e2939e6",17);
    label(ctx,s,X,Y,{size:26,color:"#fff2d6"});
  }
}
const grid=plane([0,7],[-6,6],[81,52,577,273]);
const mark=graph({grid,axes:{dx:1,dy:2,xTitle:"x in m",yTitle:"Höhe z in m"},paper:"linen",
  alt:"Seitenansicht bei y = 2. Die blaue Bahn reicht vom Start bis zur dritten Sekunde. Verschiebe die Spiegelpunkte bei x = 0 und 2 sowie den Treffpunkt an der Wasserlinie.",
  connect:false,points:[[0,"a"],[2,"b"],["contact",0]],
  controls:[{key:"a",label:"Spiegelhöhe bei x = 0",min:-6,max:6,start:-1},
    {key:"b",label:"Spiegelhöhe bei x = 2",min:-6,max:6,start:-2},
    {key:"contact",label:"Kontakt bei x",min:0,max:7,start:4}],
  underlay({ctx,p,model},positions){
    box(ctx,grid.x(0),grid.y(0),7*grid.sx,6*grid.sy,"#2b8a9920");
    line(ctx,[grid.point(0,0),grid.point(7,0)],p.ink,3.1);
    line(ctx,[grid.point(0,5),grid.point(model.done?5:3,model.done?0:2)],p.other,5);
    line(ctx,positions.map(q=>grid.point(...q)),p.mark,4.7,[11,6]);
    for(const t of [0,2])dot(ctx,...grid.point(t,5-t),6,p.other);
  },
  check(points){
    if(points[0][1]!==-5)return "Das Bild des Startpunkts liegt so weit unter dem Wasser wie der Start darüber.";
    if(points[1][1]!==-3)return "Setze zwei in deinen Term für die Spiegelhöhe ein.";
    if(points[2][0]!==5)return "Am Treffpunkt sind beide Höhen null. Welche x-Koordinate hat der Vogel dann?";
  }});
const section=spaceFrame({box:[[-1,6],[0,4],[-6,6]],view:[66,15,623,246],yaw:.29,pitch:.42});
const high=g.trace(2,"3/2");
exercise({decoration:false,
  lead:"Im Modell verfolgen wir einen Punkt am Vogel. Ab t = 0 bewegt er sich nach P(t) = (t | 2 | 5 − t). Die Zeit zählt in Sekunden, die Orte in Metern. Die ruhige Wasserfläche liegt zunächst bei z = 0.",
  steps:[{tag:"Spiegelung",title:"Gleich weit unter dem Wasser",question:"Gib die Spiegelhöhe als Term in t und den gesamten Spiegelpunkt bei t = 2 an. Was ist der Schritt des Spiegelbilds in einer Sekunde?",
    widget:reveal({paper:"tide",duration:4,paint:flight,alt:"Seitenansicht von Vogel und Spiegelbild. Beide liegen auf derselben Senkrechten zur Wasseroberfläche.",
      explain:"Nach zwei Sekunden fliegt der Vogel drei Meter über der Wasserlinie. Sein Spiegelbild liegt drei Meter unter ihr."}),
    fields:[term("height","Spiegelhöhe z′(t)","t","t-5",{wrong:"Nimm das Negative der ganzen Höhe. Schreibe −(5 − t) und löse die Klammern auf."}),
      tripleField("image","Spiegelpunkt nach 2 s",image.point(2),{wrong:"Beim Spiegeln an z = 0 bleiben x und y gleich. Die Höhe wechselt ihr Vorzeichen."}),
      tripleField("dir","Schritt des Bildes in 1 s",image.u,{wrong:"x nimmt in einer Sekunde um 1 zu. Während der Vogel sinkt, steigt sein Bild."})],
    hint:"Der Mittelpunkt von Original und Bild liegt auf dem Wasser. Die Summe der beiden Höhen ist deshalb null.",
    solution:"Das Spiegelbild ist P′(t) = (t | 2 | t − 5). Nach zwei Sekunden liegt es bei (2 | 2 | −3). Pro Sekunde verändert es seine Position um (1 | 0 | 1). Die Spiegelung macht aus dem Abstieg einen Anstieg."},
    {tag:"Skizze",title:"Zwei Wege in einer Seitenansicht",question:"Die Ebene y = 2 ist parallel zur xz-Ebene. In der Seitenansicht verwenden wir x und z. Die blaue Linie zeigt den Flug bis t = 3. Zeichne die Spiegelbahn über ihre Höhen bei x = 0 und x = 2 und den Kontakt mit der Wasserlinie. Bestimme den gemeinsamen Ort im Raum.",
      ...mark,fields:[tripleField("touch","Gemeinsamer Ort",hit.point,{wrong:"Setze 5 − t gleich null und trage t, den festen y-Wert und die Höhe ein."})],
      hint:"Die Spiegelhöhe ist t − 5. Für einen gemeinsamen Ort müssen 5 − t und t − 5 übereinstimmen. Addiere t und dann fünf.",
      solution:"Die Skizze verbindet (0 | −5), (2 | −3) und (5 | 0) im xz-Bild. Aus 5 − t = t − 5 folgt 2t = 10. Der Kontakt ist nach fünf Sekunden in (5 | 2 | 0)."},
    {tag:"Modellgrenze",title:"Wie lange gilt der Flug?",question:"Markiere auf der Fluggeraden den Zeitraum vom Start bis einschließlich des ersten Wasserkontakts. Warum endet die Beschreibung genau dort?",
      widget:pathInterval({frame:section,g,min:-1,max:6,unit:" s",paper:"tide",
        alt:"Wasserfläche z = 0. Die Fluggerade schneidet die Ebene. Unter dem Bild erlaubt eine Skala auch eine Zeit vor dem Start und eine nach dem Kontakt.",
        before({ctx,p}){
          planeGrid(ctx,p,section,2,{fill:p.other+"30",edge:p.other});
          label(ctx,"z = 0",139,158,{color:p.other,size:31});
        }}),
      validate:({start=-1,stop=6})=>start!==0?"Der Flug ist erst ab t = 0 gegeben.":stop!==5?"Der letzte zulässige Zeitpunkt ist der erste mit Höhe null.":null,
      fields:[choice("limit","Was wäre bei t = 6?",{none:"Die Formel lässt sich dann nicht mehr auswerten.",inside:"Die Formel liefert z = −1. Damit beschreibt sie keinen Flug über Wasser mehr.",keep:"Die Spiegelhöhe ist positiv. Also liegt auch der Vogel weiter oben."},"inside",{wrong:"Trenne die Auswertbarkeit der Geradengleichung vom betrachteten Vorgang."})],
      hint:"Der Start verlangt t ≥ 0. Die zweite Bedingung ist 5 − t ≥ 0. Löse sie und nimm die gemeinsamen Zeiten.",
      solution:"Beide Bedingungen zusammen ergeben 0 ≤ t ≤ 5. Die Gerade selbst reicht in beide Richtungen weiter. Was der Vogel nach dem Kontakt tut, ist im Modell offen."},
    {tag:"Hochwasser",title:"Ein neues Spiegelniveau",question:"Die Wasserfläche liegt nun bei z = 1,5 m. Die Flugbahn bleibt gleich. Finde den Term für die neue Spiegelhöhe, die Kontaktzeit und den Kontaktpunkt. Nutze Kommas für Dezimalzahlen und | als Trenner.",
      paper:"linen",alt:"Querschnitt mit Beginn des Flugs bei Höhe fünf. Die Spiegelhöhe liegt genauso weit unter 1,5 wie fünf darüber.",
      paint({ctx,p,model}){
        const y=z=>215-37*(z-1.5);
        box(ctx,52,y(1.5),656,151,p.other+"22");
        line(ctx,[[52,y(1.5)],[708,y(1.5)]],p.other,4);
        line(ctx,[[76,y(0)],[680,y(0)]],p.ink,1.8,[7,6]);
        for(const [z,s] of [[5,"5 m"],[1.5,"1,5 m"],[0,"0 m"],[-2,model.done?"−2 m":"?"]])
          label(ctx,s,579,y(z)-18,{size:26,color:p.ink});
        line(ctx,[[323,y(5)],[323,y(-2)]],p.ink,3.8);
        for(const z of [-2,5])dot(ctx,323,y(z),10,p.mark);
        for(const z of [-.25,3.25])line(ctx,[[311,y(z)+4],[335,y(z)-4]],p.ink,3.6);
        label(ctx,"t = 0",155,56,{color:p.ink,size:30});
      },
      fields:[term("high","Neue Spiegelhöhe","t","t-2",{wrong:"Der Mittelwert von Originalhöhe und Bildhöhe muss jetzt 1,5 sein. Ihre Summe ist also 3."}),
        number("time","Kontakt nach",String(high.t),{unit:"s",wrong:"Löse 5 − t = 1,5."}),
        tripleField("new","Neuer Kontakt",high.point,{wrong:"Denke an y = 2 und die angehobene Höhe beim Kontakt."})],
      hint:"Spiegle einen Punkt mit Höhe z an der Ebene z = h. Dann gilt (z + z′)/2 = h. Löse diese Gleichung nach z′ auf.",
      solution:"z′ = 2h − z = 3 − (5 − t) = t − 2. Die Spiegelhöhe ist bei gleicher Zeit um 3 m gestiegen, also um das Doppelte des Pegelanstiegs. Der Schritt bleibt (1 | 0 | 1). Der Kontakt liegt bei t = 3,5 s in (3,5 | 2 | 1,5)."}
  ]});
