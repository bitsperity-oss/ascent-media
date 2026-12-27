import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { expression } from "../../shared/math/tasks/formula.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { radical } from "../../shared/math/tasks/radical.js";
import { line,polygon,label,dot,box } from "../../shared/math/view/draw.js";
import { rightMark } from "../../shared/math/view/angles.js";
import { measure } from "../../shared/math/view/construction.js";
import { decimal } from "../../shared/math/view/plot.js";

const at=(x,y)=>[132+x*41,340-y*41];
const A=at(0,0),B=at(12,0);
const read=({x=3,y=4})=>[x*x+y*y,(x-12)**2+y*y];
const info=v=>read(v).map((sq,i)=>(i?"BC":"AC")+" ≈ "+decimal(Math.sqrt(sq),2)+" m").join("  ·  ");
const fence=handles({
  controls:[{key:"x",label:"Seitlich ab A",min:-2,max:14,start:3,format:v=>v+" m"},
    {key:"y",label:"Abstand zu AB",min:1,max:7,start:4,format:v=>v+" m"}],
  points:({x,y})=>[{at:at(x,y),pick:(u,v)=>({x:(u-132)/41,y:(340-v)/41})}],
  paper:"meadow",alt:"A liegt unten links, B zwölf Meter rechts davon. Verschiebe C in Metern im Raster.",describe:info,
  paint({ctx,p,model}){
    for(let i=-2;i<=14;i++)line(ctx,[at(i,0),at(i,7)],p.grid,1.8);
    for(let i=0;i<=7;i++)line(ctx,[at(-2,i),at(14,i)],p.grid,1.8);
    const C=at(model.positions.x,model.positions.y);
    polygon(ctx,[A,B,C],p.soft+"99","#6d361d",5);
    line(ctx,[A,C,B],"#f5c379",2);
    for(const [i,[x,y]] of [A,B,C].entries()){
      dot(ctx,x,y,i===2?15:10,"#95552c","#f4d293",3);
      dot(ctx,x,y,4,"#ffe7c0");
      label(ctx,"ABC"[i],x+(i===2?(x>675?-28:28):0),y+(i===2?0:30),{color:p.ink,size:25,weight:600});
    }
    label(ctx,"12 m",378,370,{color:p.ink,size:26});
    box(ctx,124,3,515,37,p.paper,12);
    label(ctx,info(model.positions),382,22,{color:p.ink,size:25});
    if(model.done)rightMark(ctx,p,B,A,C,{size:26});
  }});
const names=["b","a","c"],lengths=[5,12,13];
const symbols=["a","b","c"];
function missing(i){
  const key=names[i],plus=i===2;
  const formula=["c²-a²","c²-b²","a²+b²"][i];
  return {tag:"Suche "+key,title:"Welche Länge fehlt?",question:"Die Katheten heißen a und b, die Hypotenuse c. Ergänze zuerst mit den beiden anderen Buchstaben das Quadrat der gesuchten Länge und berechne dann die Länge in Metern.",
    paper:i===0?"tide":"linen",alt:names.map((name,j)=>name+" = "+(i===j?"gesucht":lengths[j]+" m")).join(". "),
    paint({ctx,p,model}){
      const U=[164,302],V=[656,302],W=[164,97];
      polygon(ctx,[U,V,W],p.soft);
      rightMark(ctx,p,V,U,W,{size:24});
      for(const [j,[a,b]] of [[U,W],[U,V],[V,W]].entries()){
        const text=names[j]+" = "+(i===j&&!model.done?"?":lengths[j]+" m");
        measure(ctx,p,a,b,text,{ink:i===j?p.mark:p.ink,offset:j===0?-63:j===1?35:36,size:25});
      }
    },
    fields:[expression("squared","Term mit Buchstaben",formula,{symbols,prefix:key+"² =",
      wrong:plus?"Die längste Seite liegt gegenüber dem rechten Winkel. Addiere die beiden Kathetenquadrate.":"Löse a² + b² = c² nach dem gesuchten Quadrat auf. Vom größten Quadrat wird das andere Kathetenquadrat abgezogen."}),
      radical("length","Gesuchte Länge",lengths[i],1,{unit:"m",wrong:"Werte den Term aus und ziehe aus dem Ergebnis die positive Quadratwurzel."})],
    hint:"Die Lage des rechten Winkels entscheidet, welche Seite c heißt. Nur für c² stehen die beiden anderen Quadrate als Summe da.",
    solution:["b² = c² − a² = 169 − 144 = 25. Die Länge ist b = 5 m.","a² = c² − b² = 169 − 25 = 144. Die Länge ist a = 12 m.","c² = a² + b² = 144 + 25 = 169. Die Länge ist c = 13 m."][i]};
}
exercise({decoration:false,lead:"Die Zaunpfähle A und B stehen 12 m auseinander. Ein gespannter Faden von A zu C soll 5 m messen, der von B zu C genau 13 m.",
 steps:[{tag:"Zaun",title:"Setze Pflock C",question:"Ziehe C auf ein Gitterkreuz oder nutze die Regler. Prüfe für die gewünschten Längen, ob ein rechter Winkel entsteht. Die Messwerte oben sind auf zwei Stellen gerundet.",
   widget:fence,validate:v=>{
     const [a,b]=read(v);
     if(a!==25)return "Der Faden von A zu C soll genau 5 m lang sein. Jeder Rastersprung misst einen Meter.";
     if(b!==169)return "Der Faden von A passt. Prüfe jetzt auch den Abstand zu B. Wo ist er genau 13 m?";
   },
   fields:[number("sum","Summe der beiden kleineren Quadrate",169,{unit:"m²",wrong:"Berechne zuerst 5² und 12² getrennt."}),
     number("largest","Quadrat der längsten Seite",169,{unit:"m²"}),
     choice("proof","Was folgt?",{right:"Bei A liegt nach der Umkehrung des Satzes von Pythagoras ein rechter Winkel.",wrong:"Bei C liegt der rechte Winkel, weil C verschiebbar ist.",measure:"Die Anzeige sieht passend aus. Das reicht als Beweis."},"right",
       {wrong:"Vergleiche die Quadrate exakt. Der rechte Winkel liegt der längsten Seite gegenüber."})],
   hint:"Der Kreis um A hat Radius 5 m. Suche auf diesem Kreis den Punkt mit dem richtigen Abstand zu B. Nutze dann den Vergleich der Quadrate.",
   solution:"C steht 5 m senkrecht über A. Wegen 5² + 12² = 25 + 144 = 169 = 13² ist der Winkel gegenüber BC ein rechter Winkel. Er liegt bei A."},
   missing(2),missing(0),missing(1)],
 ending:"Die Umkehrung prüft die Rechtwinkligkeit aus drei Seiten. Steht der rechte Winkel fest, erhältst du aus zwei Seiten die dritte."});
