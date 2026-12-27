import { observe } from "../../shared/math/stage/observe.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { plane } from "../../shared/math/models/plane.js";
import { islands } from "../../shared/math/models/islands.js";
import { riverIslands } from "../../shared/math/scenes/river-islands.js";
import { decimal } from "../../shared/math/view/plot.js";

const g=plane([-3,3],[-3,3],[42,26,676,300]),render=riverIslands(g);
const read=({a=-18,b=18})=>islands(a/20,b/20);
function grips(w){
  return [-1,1].map((x,i)=>({
    at:g.point(x,(i?w.g:w.f)(x)),
    pick:(_,v)=>({[i?"b":"a"]:w.read(x,i?-1:1,g.model(0,v)[1])*20})
  }));
}
const value=v=>decimal(v/20,2);
function description(v){
  const w=read(v);
  return w.parts.map(q=>(q.top>0?"A":"B")+" oben, Fläche etwa "+decimal(q.area,2)).join(". ")+
    ". Bilanz etwa "+decimal(w.balance,2)+", Fläche etwa "+decimal(w.area,2)+".";
}
observe({lead:"Zieh A oder B auf und ab. Die Zahlen an den Reglern verschieben die Mitte des jeweiligen Ufers. A ist die goldene Linie, B die gestrichelte. Bei der Bilanz zählt A über B positiv, B über A negativ. Alle Flächen sind in Flächeneinheiten angegeben.",
  widget:handles({paper:"tide",axes:"y",points:v=>grips(read(v)),
    alt:"Eine Flusskarte von links nach rechts. Helle Punkte zeigen, wo sich beide Ufer treffen.",describe:description,
    controls:[{key:"a",label:"Ufer A",min:-45,max:30,start:-18,format:value},
      {key:"b",label:"Ufer B",min:-30,max:45,start:18,format:value}],
    paint({ctx,model}){
      const w=read(model.positions);
      render(ctx,w,{marks:grips(w)});
    }}),
  comment(v){
    const w=read(v);
    if(w.d<0)return "Eine einzige Insel. A bleibt überall im Inneren oben. Deshalb stimmen Fläche und Bilanz überein. Senke A bis zur ersten Berührung.";
    if(w.d===0)return "Zwei Inseln, eine Berührung in der Mitte. A bleibt auf beiden Seiten oben. Ein einziger Schritt nach unten trennt die Berührung in zwei Kreuzungen.";
    if(Math.abs(w.balance)<1e-8)return "Drei Inseln. Die Mitte ist genauso groß wie die beiden äußeren zusammen. Die Bilanz ist null. Was geschieht mit der Fläche, wenn du A anhebst?";
    if(w.balance<0)return "Die große mittlere Insel hat B oben. Ihr Beitrag macht die Bilanz negativ. Kannst du die Bilanz genau auf null bringen, ohne eine Insel zu verlieren?";
    return "An beiden Kreuzungen wechseln die Striche ihre Richtung. Jetzt überwiegen die äußeren Inseln. Hebe A weiter an, bis die mittlere ganz verschwindet.";
  }});
