import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { adjust } from "../../shared/math/tasks/adjust.js";
import { coefficients,combine } from "../../shared/math/models/combination.js";
import { difference,float3 } from "../../shared/math/models/triple.js";
import { spaceFrame,origin,move3 } from "../../shared/math/models/space-frame.js";
import { planeGrid,axes3,spot3,vector3 } from "../../shared/math/view/space.js";
import { col,arrayMath } from "../../shared/math/view/array-math.js";
import { label,dot,line } from "../../shared/math/view/draw.js";
import { nest } from "../../shared/math/material/nest.js";
import { tint } from "../../shared/math/view/notation.js";

const u=[2,1,0],v=[1,2,1],w=[5,4,1],higher=[5,4,2];
const hit=coefficients(u,v,w),miss=coefficients(u,v,higher).witness;
const basket=nest(83);
const c=spaceFrame({box:[[0,9],[0,9],[0,3]],view:[40,50,451,292],pitch:.45,yaw:3.36});
function trace({ctx,p,model}){
  const {a,b}=model.positions;
  planeGrid(ctx,p,c,2);
  axes3(ctx,p,c,{originName:"",labels:true,numberEvery:3,tickSize:18});
  let q=origin;
  for(const [count,step,ink] of [[a,u,p.mark],[b,v,p.other]])for(let j=0;j<count;j++){
    const r=move3(q,step);
    vector3(ctx,p,c,q,r,{ink,width:5.7,head:15});
    q=r;
  }
  dot(ctx,...c.project(w),13,null,p.ink,2.9);
  dot(ctx,...c.project(q),6.6,p.glow,p.ink,2);
  for(const [i,t] of ["Ziel","Dein Weg"].entries()){
    const y=43+i*181;
    label(ctx,t,624,y,{size:25,color:p.ink});
    arrayMath(ctx,p,[col(i?q:w,{ink:i?p.other:p.ink})],624,y+81,{size:34});
  }
}
function sketch({ctx,p,model}){
  const last=x=>model.done?tint(x,p.mark):x;
  arrayMath(ctx,p,["a ·",col([2,1,last(0)]),"+ b ·",col([1,2,last(1)]),"=",col([5,4,last(1)])],379,139,{size:51,width:679});
  label(ctx,"Schritt u",133,282,{color:p.mark,size:28});
  label(ctx,"Schritt v",377,282,{color:p.other,size:28});
  label(ctx,"Ziel w",618,282,{color:p.ink,size:28});
}
exercise({decoration:false,
  lead:"Ein Modellvogel startet am Ursprung. Zwei Flügelschläge erzeugen die Verschiebungen u = (2 | 1 | 0) und v = (1 | 2 | 1). Wie oft braucht er jeden Schritt, um w = (5 | 4 | 1) zu erreichen? Wir suchen a und b mit a·u + b·v = w.",
  steps:[{tag:"Höhe",title:"Eine Richtung legt eine Anzahl fest",question:"Betrachte nur die dritte Zeile. Wie viele Schritte v brauchst du? Welcher Restvektor bleibt danach für die Schritte u?",
    paper:"linen",paint:sketch,alt:"In der dritten Zeile der Vektorgleichung steht a mal null plus b mal eins gleich eins.",
    fields:[number("b","Anzahl b",String(hit.b),{wrong:"u verändert die Höhe nie. Ein Schritt v bringt genau eine Höheneinheit."}),
      tripleField("rest","Rest w − b·v",difference(w,v),{wrong:"Ziehe jede Komponente des schon verplanten Schritts vom Ziel ab, auch die beiden waagerechten."})],
    hint:"Die dritte Zeile liest sich 0·a + 1·b = 1. Subtrahiere die ganze Spalte b·v.",
    solution:"b muss eins sein. Nach Abzug von (1 | 2 | 1) bleibt (4 | 2 | 0). Diesen Rest muss a·u allein abdecken."},
    {tag:"Weg",title:"Führe die Schritte aus",question:"Stelle zuerst die Anzahl der goldbraunen u-Pfeile und dann die Anzahl der blauen v-Pfeile ein. Der Ring ist das Ziel. Welche Probe liefert die zweite Koordinate?",
      widget:adjust({paper:"tide",controls:[{key:"a",label:"Anzahl a",min:0,max:3,start:1},{key:"b",label:"Anzahl b",min:0,max:3,start:0}],
        alt:"Weg aus Vielfachen von u und v. Der Endpunkt steht als Spalte daneben.",
        describe:({a,b})=>"Endpunkt "+float3(combine(u,v,a,b)).join(" | ")+".",paint:trace}),
      validate:({a=1,b=0})=>{
        if(!hit.b.equals(b))return "Die Höhe des Endpunktes ist "+b+". Prüfe den blauen Schritt.";
        if(!hit.a.equals(a))return "Der Rest (4 | 2 | 0) muss ein Vielfaches von (2 | 1 | 0) sein. Wie oft passt der erste Vektor u hinein?";
      },
      fields:[choice("verify","Zweite Koordinate",{x:"2a + b = 5",y:"a + 2b = 4",z:"b = 1"},"y",{wrong:"Nimm in jeder Spalte nur den mittleren Eintrag."})],
      hint:"Die erste Koordinate erzwingt nach b = 1 die Gleichung 2a + 1 = 5. Prüfe danach, ob auch die mittlere Zeile aufgeht.",
      solution:"a = 2 und b = 1. Die y-Probe lautet 2 + 2·1 = 4. Insgesamt ist 2u + v = (4 | 2 | 0) + (1 | 2 | 1) = (5 | 4 | 1). Das ist eine Linearkombination, eine Summe von Vielfachen der gegebenen Vektoren."},
    {tag:"Neue Höhe",title:"Ein zweites Nest direkt darüber",question:"Nun liegt das Ziel bei (5 | 4 | 2). Lasse sogar reelle Faktoren zu. Welches a und b erzwingen allein die x- und y-Gleichung? Kann der Vogel auch die neue Höhe erreichen und zugleich am richtigen Ort bleiben?",
      paper:"meadow",alt:"Zwei Ziele mit demselben Bodenschatten, aber den Höhen eins und zwei. Die waagerechten Gleichungen bleiben 2a + b = 5 und a + 2b = 4.",
      paint({ctx,p}){
        line(ctx,[[165,68],[165,329]],p.ink,2.3,[7,6]);
        for(const [i,y] of [86,214].entries()){
          basket(ctx,165,y,56);
          label(ctx,"z = "+(2-i),275,y,{color:p.ink,size:25});
        }
        dot(ctx,165,329,7,p.glow,p.ink,2.4);
        label(ctx,"(5 | 4 | 0)",165,367,{color:p.ink,size:27});
        for(const [j,t] of ["2a + b = 5","a + 2b = 4","b = 2"].entries())
          label(ctx,t,541,94+j*100,{color:j===2?p.mark:p.ink,size:35,face:"Fraunces"});
      },
      fields:[number("a","a aus den ersten beiden Zeilen",String(miss.a),{wrong:"Verdopple die erste Gleichung und ziehe die zweite ab. So fällt b weg."}),
        number("b","b aus den ersten beiden Zeilen",String(miss.b),{wrong:"Ziehe 2a von fünf ab."}),
        choice("possible","Erreichbar?",{yes:"Ja, zwei passende Komponenten genügen.",b:"Ja, ändere nur b auf 2. Die Lage am Boden bleibt gleich.",no:"Nein. Die Bodenkoordinaten erzwingen b = 1, die Höhe erzwingt b = 2."},"no",{wrong:"Wenn b wächst, ändern sich auch beide waagerechten Komponenten. Alle drei Gleichungen müssen zugleich stimmen."})],
      hint:"Löse 2a + b = 5 und a + 2b = 4 als lineares System. Kontrolliere das Ergebnis erst danach mit der dritten Gleichung.",
      solution:"Das Doppelte der ersten Gleichung minus die zweite ergibt 3a = 6. Damit a = 2 und b = 1. Der Bodenschatten passt, die Höhe bleibt aber eins. Die dritte Gleichung b = 2 widerspricht der eindeutigen Lösung der ersten beiden. Es gibt auch mit reellen Faktoren keine Lösung."}
  ]});
