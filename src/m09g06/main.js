import { sequence } from "../../shared/math/stage/sequence.js";
import { meshLayer } from "../../shared/math/view/mesh-buffer.js";
import { solids } from "../../shared/math/view/cavity.js";
import { turned,clay } from "../../shared/math/view/turned.js";
import { orbit } from "../../shared/math/view/solid.js";
import { revolution } from "../../shared/math/models/revolution.js";
import { hemisphereComparison } from "../../shared/math/models/cavity.js";
import { arc } from "../../shared/math/view/geometry.js";
import { rightMark } from "../../shared/math/view/angles.js";
import { dot,box,polygon,line,label,group } from "../../shared/math/view/draw.js";
import { notation,pow,frac,parens } from "../../shared/math/view/notation.js";
import { track } from "../../shared/math/core/motion.js";
import { decimal } from "../../shared/math/view/plot.js";

const render=meshLayer([22,22,716,356],1.4),body=hemisphereComparison(1);
function compare({ctx,p,m}){
  const gap=m.at(track([0,0],[4,0],[9,1.8],[23,1.8],[28,0],[42,0]));
  const z=1-.43*m.range(26,35);
  solids(ctx,p,render,z,{opening:gap});
  label(ctx,z===1?"r = h":"Schnitthöhe z",380,50,{color:p.other,size:31});
}
function side({ctx,p,m,index}){
  const z=m.at(track([0,.57],[8,.83],[16,.56],[40,.56],[48,.76]));
  const r=150,y=238,h=z*r,rho=body.slice(z).sphere.r*r;
  const A=[194,y],B=[194,y-h],C=[194+rho,y-h];
  arc(ctx,A,r,Math.PI,2*Math.PI,p.mark,4);
  line(ctx,[[44,y],[344,y]],p.mark,3);
  polygon(ctx,[A,B,C],p.mark+"22",p.ink,3.1);
  rightMark(ctx,p,A,B,C);
  label(ctx,"z",168,y-h/2,{size:27,color:p.ink});
  label(ctx,"ρ",194+rho/2,y-h+22,{size:30,color:p.mark});
  label(ctx,"r",217+rho/2,y-h/2+13,{size:28,color:p.ink});
  line(ctx,[[44,y-h],[716,y-h]],p.other,1.8,[5,6]);
  box(ctx,416,y-r,300,r,p.other+"3a",0,p.other);
  polygon(ctx,[[416,y-r],[716,y-r],[566,y]],p.paper,p.ink,2.7);
  for(const d of [-1,1])line(ctx,[[566+d*r,y-h],[566+d*h,y-h]],p.other,6.8);
  line(ctx,[[566,y],[566,y-h],[566+h,y-h]],p.ink,3);
  label(ctx,"z",546,y-h*.46,{size:26,color:p.ink});
  label(ctx,index>=2?"z":"?",566+h/2,y-h+22,{size:27,color:p.other});
  label(ctx,"r",641,49,{size:25,color:p.ink});
  line(ctx,[[566,69],[716,69]],p.ink,2);
  if(index>0)notation(ctx,p,["ρ²","=","r² − z²"],194,319,{size:37,ink:p.mark});
  if(index>=2)notation(ctx,p,["Innenradius","=","z"],570,319,{size:29,ink:p.other,width:323});
}
function slices({ctx,p,m}){
  const z=Math.round(100*m.at(track([0,.75],[12,.75],[18,0],[22,0],[27,1],[30,1],[35,.5])))/100;
  const {sphere,inner}=body.slice(z);
  const a=[190,177],b=[570,177],r=122;
  for(const center of [a,b])dot(ctx,...center,r,null,p.grid,2.1);
  dot(ctx,...a,r*sphere.r,p.glow,p.mark,2.6);
  if(z===1)dot(ctx,...a,3.8,p.mark);
  dot(ctx,...b,r,p.glow,p.other,2.6);
  dot(ctx,...b,r*inner,p.paper,p.other,2.6);
  label(ctx,z===1?"z = r":z===0?"z = 0":"z = "+decimal(z,2)+" r",380,44,{size:28,color:p.ink});
  notation(ctx,p,["π",parens("r² − z²")],190,350,{size:34,ink:p.mark});
  notation(ctx,p,["πr²","−","πz²"],570,350,{size:34,ink:p.other});
  label(ctx,"=",380,174,{size:42,color:p.ink});
}
function grow({ctx,p,m}){
  const z=.03+.97*m.range(.1,19);
  solids(ctx,p,render,z,{pitch:.64,cy:243});
  label(ctx,"Gleicher Inhalt in jeder Höhe",380,44,{size:30,color:p.ink});
}
function subtract({ctx,p,m}){
  const c=orbit({yaw:0,pitch:.42,center:[380,201],scale:76,target:[0,0,.5]});
  const material=clay([94,173,153]);
  render(ctx,c,mesh=>{
    turned(mesh,body.cylinder,{origin:[-2.78,0,0],material});
    turned(mesh,body.cone,{material:clay([224,167,80])});
    turned(mesh,body.half,{origin:[2.78,0,0],material:clay([218,130,86])});
  });
  for(const [x,s] of [[274,"−"],[486,"="]])label(ctx,s,x,203,{size:40,color:p.ink});
  group(ctx,{opacity:m.range(1,3)},()=>notation(ctx,p,["π",pow("r",3)],166,328,{size:37}));
  group(ctx,{opacity:m.range(8,10)},()=>notation(ctx,p,[frac(1,3),"π",pow("r",3)],380,328,{size:37}));
  group(ctx,{opacity:m.range(17,19)},()=>notation(ctx,p,[frac(2,3),"π",pow("r",3)],595,328,{size:37,ink:p.mark}));
  label(ctx,"Volumenvergleich",380,55,{size:30,color:p.ink});
}
function join({ctx,p,m,index}){
  const c=orbit({yaw:.22,pitch:.28,center:[189,200],scale:115,target:[0,0,0]});
  const gap=.47*(1-m.range(0,7));
  render(ctx,c,mesh=>{
    if(!gap)turned(mesh,revolution("sphere",1),{origin:[0,0,-1]});
    else{
      turned(mesh,body.half,{origin:[0,0,gap]});
      const flipped={...mesh,vertex:([x,y,z],rgb)=>mesh.vertex([x,y,-z-gap],rgb)};
      const base=clay();
      turned(flipped,body.half,{material:(q,[x,y,z],part,eye)=>base(q,[x,y,-z],part,eye)});
    }
  });
  notation(ctx,p,["2","·",frac(2,3),"πr³"],545,109,{size:45});
  if(index>0)notation(ctx,p,["V","=",frac(4,3),"πr³"],545,252,{size:52,ink:p.mark,width:348});
}
sequence([
 {paint:compare,paper:"linen",lines:[
  [0,"Eine Halbkugel hat den Radius r. Daneben steht ein Zylinder mit demselben Radius. Auch seine Höhe ist r."],
  [9,"Wir öffnen die Wand zur Ansicht. Im Zylinder fehlt ein Kegel. Seine Spitze liegt unten im Mittelpunkt. Seine Grundfläche füllt den ganzen Deckel."],
  [19,"Setze die Wand wieder ein und schneide beide Körper waagerecht. Die Schnitthöhe z messen wir von unten."],
  [29,"Links ist die Schnittfläche eine Scheibe. Rechts ist es ein Ring. Wie können diese beiden Flächen gleich groß sein?"]]},
 {paint:side,paper:"meadow",lines:[
  [39,"Gehe durch die Mittelachse. Links bildet der Kugelradius r mit der Höhe z und dem Scheibenradius ρ ein rechtwinkliges Dreieck."],
  [48,"Die Hypotenuse bleibt r. Daher muss ρ² genau um z² kleiner sein als r².","ρ² + z² = r²"],
  [58,"Beim Innenkegel sind Grundradius und Höhe gleich. In Höhe z ist sein Radius deshalb ebenfalls z.","Innenradius / z = r / r = 1   für z > 0"],
  [68,"Das gilt durch Ähnlichkeit der kleinen und der großen Dreiecke. Am Boden geht der Innenradius auf null zurück."],
  [77,"Wenn z wächst, wird links der Scheibenradius kleiner. Rechts wächst das Loch. Der Außenradius bleibt r."]]},
 {paint:slices,paper:"tide",lines:[
  [87,"Von oben sehen wir die goldenen Flächen. Links steht π mal ρ². Rechts ziehen wir die Lochfläche vom großen Kreis ab."],
  [96,"Klammern wir rechts π aus, entsteht genau der Term von links. Gleicher Inhalt bedeutet hier keineswegs gleiche Form.","πr² − πz² = π(r² − z²)"],
  [105,"Bei z = 0 sind die Schnittflächen gleich große Kreisscheiben. Der einzelne Spitzenpunkt hat keine Fläche."],
  [114,"Ganz oben schrumpft die Scheibe zum Punkt und der Ring zur Kreislinie. Beide Flächeninhalte sind null."],
  [122,"Auf halber Höhe bleiben drei Viertel der Grundfläche übrig. Die Rechnung erfasst auch alle Zwischenhöhen."]]},
 {paint:grow,paper:"linen",lines:[
  [130,"Lass beide Körper von unten her anwachsen. Auf jeder Ebene kommt derselbe Flächeninhalt hinzu."],
  [140,"Nach Cavalieri haben die Halbkugel und der ganze Restkörper deshalb dasselbe Volumen."]]},
 {paint:subtract,paper:"meadow",lines:[
  [150,"Das Zylindervolumen ist Grundfläche mal Höhe. Hier ist beides durch r bestimmt.","V Zylinder = πr² · r"],
  [158,"Der herausgenommene Kegel fasst ein Drittel des Zylindervolumens. Seine Orientierung ändert den Inhalt nicht.","V Kegel = πr³/3"],
  [167,"Also bleiben zwei Drittel. Genau so viel fasst die Halbkugel.","V Halbkugel = 2πr³/3"]]},
 {paint:join,paper:"linen",lines:[
  [176,"Lege zwei gleiche Hälften mit den ebenen Seiten aneinander. Der gemeinsame Kreis hat keine Dicke."],
  [184,"Das Volumen verdoppelt sich. So entsteht die Formel für die ganze Kugel.","V = 4πr³/3"],
  [192,"Verdoppeln wir den Radius, wächst der Inhalt auf das Achtfache. Die dritte Potenz passt zum Raum."]]}
],{cover:36});
