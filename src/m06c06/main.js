import { sequence } from "../../shared/math/stage/sequence.js";
import { sharedUnit } from "../../shared/math/models/shared-unit.js";
import { equalParts } from "../../shared/math/models/equal-parts.js";
import { nurseryOrder } from "../../shared/math/scenes/nursery-order.js";
import { notation,frac,tint } from "../../shared/math/view/notation.js";
import { box } from "../../shared/math/view/draw.js";

const {n,counts:[stock,take]}=sharedUnit([[13,6],[3,4]]);
const left=equalParts(stock-take,n);
const show=nurseryOrder(),green="#145046",rust="#933818";
function order({ctx,p,m}){
  const t=m.t;
  const move=i=>m.stagger(i,.95,50.9,.85)-m.stagger(8-i,.93,92.4,.78);
  const shipped=t>=59.4&&t<92.4;
  const shifting=(t>50.9&&t<59.4)||(t>=92.4&&t<100.7);
  const titles=t<15?["voll","voll","1/6","Lieferung"]:
    shifting?["12","", "","für Eva"]:
    shipped?["12","5","0","9 für Eva"]:["12","12","2",t<101?"Ziel  9":"leer"];
  show(ctx,p,{count:stock,take,move,highlight:t>=32&&t<60,titles});
  const f=(a,b=n)=>frac(a,b),order=tint(f(9),rust);
  const result=tint([left.full,"+",f(left.left)],green);
  const initial=[2,"+",f(1,6)];
  const row=t<8?initial:t<16?["1 Kiste","=",12,"Töpfe"]:
    t<24?[f(1,6),"=",f(2)]:t<32?[f(3,4),"=",order]:
    t<41?[1,"=",f(12)]:t<50?[2,"+",f(2),"=",1,"+",f(14)]:
    t<60?[f(14),"−",order,"=",f("?",12)]:
    t<68?[f(14),"−",order,"=",f(5)]:
    t<76?[result,"=",f(17)]:t<84?[initial,"=",f(stock)]:
    t<92?[f(stock),"−",order,"=",f(17)]:[f(17),"+",order,"=",f(stock)];
  box(ctx,86,15,588,105,"#fff4d8",15,p.ink);
  notation(ctx,p,row,380,67,{size:41,width:542,height:91});
}
sequence([{paint:order,paper:"linen",lines:[
  [0,"Zwei volle Kisten und ein Sechstel einer weiteren stehen bereit. Rechts wartet die leere Lieferbox für Eva."],
  [8,"Eine volle Kiste fasst zwölf Töpfe. Jeder Topf zählt als ein Zwölftel. Damit können wir die beiden Brüche vergleichen."],
  [16,"Ein Sechstel sind zwei Zwölftel. In der dritten Kiste stehen genau zwei Töpfe."],
  [24,"Eva bestellt drei Viertel einer vollen Kiste. Ein Viertel sind drei Töpfe. Sie braucht also neun. Dafür reichen die zwei nicht."],
  [32,"Die erste Kiste bleibt voll. Wir lösen eine andere volle Kiste in zwölf Zwölftel auf. An der Zahl der Pflanzen ändert sich nichts."],
  [41,"Jetzt haben wir neben der ersten Kiste zwölf und zwei einzelne Töpfe. Zusammen vierzehn Zwölftel.","2 + 2/12 = 1 + 14/12"],
  [50,"Zuerst gehen die zwei aus der angebrochenen Kiste in die Box. Wie viele müssen wir noch aus der mittleren nehmen? Zähle mit."],
  [60,"Es waren noch sieben. Von den vierzehn Töpfen bleiben fünf übrig. Die neun in der Box gehören Eva.","14/12 − 9/12 = 5/12"],
  [68,"Links steht immer noch die erste volle Kiste. Zusammen sind das ein Ganzes und fünf Zwölftel. Genauso viel wie siebzehn Zwölftel."],
  [76,"Es geht auch ohne Ausleihen. Zähle von Anfang an alle Zwölftel. Zwei volle Kisten und zwei Töpfe sind sechsundzwanzig Töpfe."],
  [84,"Nimm davon neun weg. Es bleiben siebzehn. Die passen wieder in eine volle Kiste und fünf einzelne Plätze.","26/12 − 9/12 = 17/12"],
  [92,"Zur Probe packen wir die neun Töpfe wieder zurück. Beobachte, wie die mittlere Kiste zuerst voll wird."],
  [101,"Die letzten beiden Töpfe stehen wieder rechts daneben. Wir haben die Anfangsmenge zurück, zwei Ganze und ein Sechstel.","17/12 + 9/12 = 26/12"]
]}],{cover:46});
