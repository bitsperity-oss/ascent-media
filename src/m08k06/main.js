import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,term } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { orbit,brick,dimension } from "../../shared/math/view/solid.js";
import { group,label,line } from "../../shared/math/view/draw.js";

function stretch({ctx,p,m}){
  const axes=[3,2,2.4],sizes=axes.map((a,i)=>a*(1+.65*m.stagger(i,1.42,.3,1.25)));
  const c=orbit({target:sizes.map(q=>q/2),center:[233,192],scale:46,yaw:-.58,pitch:.42});
  const get=brick(ctx,c,[0,0,0],sizes,{colors:["#59999f","#92c5bb","#e6bd77"]});
  const o=get([0,0,0]);
  const names=["a","b","c"];
  const offset=[{dx:10,dy:24,tx:8,ty:20},{dx:-12,dy:20,tx:-9,ty:20},{dx:-23,dy:0,tx:-26,ty:0}];
  for(let i=0;i<3;i++){
    const a=names[i],s=sizes[i]>axes[i]?"k"+a:a;
    const A=i===2?get([0,1,0]):o,B=get([[1,0,0],[0,1,0],[0,1,1]][i]);
    dimension(ctx,p,A,B,s,{...offset[i],size:25});
    const y=114+78*i;
    label(ctx,a,520,y,{color:p.ink,size:33});
    line(ctx,[[548,y],[580,y]],p.ink,2.5);
    line(ctx,[[569,y-7],[580,y],[569,y+7]],p.ink,2.5);
    label(ctx,"k"+a,637,y,{color:p.mark,size:34});
    group(ctx,{opacity:m.stagger(i,1.42,.3,1.25)},()=>{
      line(ctx,[[614,y+25],[657,y+25]],p.mark,3);
    });
  }
}
exercise({decoration:false,lead:"Ein Quader hat positive Kantenlängen a, b und c. In jeder der drei Richtungen multiplizieren wir die Länge mit derselben Zahl k > 0.",
 steps:[
  {tag:"Vermutung",title:"Welcher Faktor gehört wohin?",question:"Gib zu jeder Größe den Faktor als Term mit k an. Die Zeichnung zeigt ein Beispiel für k > 1.",
   widget:reveal({paint:stretch,paper:"tide",duration:4.7,alt:"Ein Quader mit Kanten a, b und c. Die neuen Längen heißen ka, kb und kc.",
     explain:"Die Kanten wachsen nacheinander. Jede Rechteckseite hat zwei veränderte Richtungen, der Raum drei."}),
   fields:[term("o","Oberflächenfaktor","k","k²",{prefix:"O′ = O ·",wrong:"Wähle die Fläche ab. Was wird aus (ka) · (kb)?"}),
     term("v","Volumenfaktor","k","k³",{prefix:"V′ = V ·",wrong:"Die neue Grundfläche wird mit der neuen Höhe kc multipliziert."})],
   hint:"Schreibe die neuen Längen in die Produktformeln. Zähle die Faktoren k, die gemeinsam vor jedem Produkt stehen.",
   solution:"Jede Fläche erhält zweimal den Faktor k, das Volumen dreimal. Für die gesamte Oberfläche müssen wir noch begründen, dass der Faktor auch vor der Summe stehen darf."},
  proof({tag:"Beweis",title:"Vom einzelnen Rechteck zur ganzen Hülle",question:"Leite beide Regeln ohne Beispielzahlen her. Ordne die gültigen Schritte oder begründe sie selbst.",
   cards:{
     volume:{text:"Als Rauminhalt ergibt sich (ka)(kb)(kc) = k³abc = k³V.",needs:["start"]},
     six:{text:"Sechs Seitenflächen bedeuten sechs Faktoren. Für die Hülle gilt O′ = k⁶O.",error:"Die sechs Seitenflächen werden addiert. Ein gemeinsamer Faktor wird einmal ausgeklammert."},
     face:{text:"Aus ab wird (ka)(kb) = k²ab. Bei ac und bc geschieht dasselbe.",needs:["start"]},
     start:{text:"Für beliebige a, b, c > 0 und k > 0 hat der neue Quader die Kanten ka, kb und kc."},
     pair:{text:"Gegenüberliegende Flächen sind gleich groß. Also ist O′ = 2(k²ab + k²ac + k²bc).",needs:["face"]},
     factor:{text:"Ausklammern liefert O′ = k² · 2(ab + ac + bc) = k²O.",needs:["pair"]}
   },hint:"Ein Produkt misst eine einzelne Fläche. Die Oberfläche ist eine Summe solcher Produkte.",
   solution:"Alle drei Flächentypen erhalten denselben Faktor k². Somit ist O′ = 2(k²ab + k²ac + k²bc) = k²O. Für den Rauminhalt gilt V′ = (ka)(kb)(kc) = k³V.",
   criteria:["Ich beginne mit drei beliebigen positiven Längen und k > 0.","Ich zeige die zwei Faktoren jeder Fläche und klammere k² aus der Summe aus.","Ich zeige die drei Faktoren im Rauminhalt."]}),
  {tag:"Gegenprobe",title:"Kleiner als das Original",question:"Für k = ½ schrumpft ein Quader mit 88 cm² Oberfläche und 48 cm³ Volumen. Bestimme seine neuen Maße.",
   fields:[number("o","Oberfläche",22,{unit:"cm²",wrong:"Die halbe Länge in zwei Richtungen gibt ein Viertel der Fläche."}),
     number("v","Volumen",6,{unit:"cm³",wrong:"Die halbe Länge tritt im Produkt dreimal auf."})],
   hint:"Rechne erst (½)² und (½)³ aus.",solution:"O′ = 88 · ¼ = 22 cm². V′ = 48 · ⅛ = 6 cm³."}],
 ending:"Die Potenz zählt die unabhängig gemessenen Richtungen. Verändert sich nur eine Kante, musst du für jede Fläche neu prüfen, ob diese Kante im Produkt vorkommt."});
