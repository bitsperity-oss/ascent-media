// The faces of a fold pattern use real side lengths. Its perspective view
// uses half depth (30° for the pyramid, otherwise 45°). Edges behind a face are shown as dashes.
import { ink,leaf,clay,mist,svg,seg,path,group,dot,rect,mark,round,many } from "./art.js";

const fold=[leaf,.24,"none","1 .82"], hidden=[ink,.26,"none","1 .8"];
const line=[ink,.37],face=[ink,.37,"#e3eee5"],front=[ink,.37,"#fff9e7"];
export function boxPattern(w,d,h){
  const u=w+d,b=2*u;
  return path(`M0 0H${w}V${-d}H${u}V0H${b}V${h}H${u}V${h+d}H${w}V${h}H0Z`,...line)+
    [w,u,u+w].map(x=>seg(x,0,x,h,...fold)).join("")+seg(w,0,u,0,...fold)+seg(w,h,u,h,...fold);
}
export function cutSheet(w,d,h){
  return svg(2*(w+d)+2,h+2*d+2,
    `Mantel aus vier Rechtecken, ${h} mm hoch. Die Breiten wechseln zwischen ${w} und ${d} mm. An der zweiten Fläche sitzen oben und unten die beiden Deckflächen.`,
    group(1,1+d,boxPattern(w,d,h)));
}
function box(w,d,h){
  const q=round(d/Math.sqrt(8));
  return path(`M0 0L${q} ${-q}h${w}L${w} 0Z`,...face)+
    path(`M${w} 0l${q} ${-q}v${h}l${-q} ${q}Z`,ink,.37,"#c0d8c8")+
    rect(0,0,w,h,...front)+path(`M0 ${h}l${q} ${-q}v${-h}m0 ${h}h${w}`,...hidden);
}
function prismPattern(){
  return path("M0 0H6V-6L14 0H24V12H14L6 18V12H0Z",...line)+
    path("M6 0H14V12H6Z",...fold);
}
function prism(){
  const q=round(12/Math.sqrt(8));
  return path(`M0 0l${q} ${-q}l8 6L8 6Z`,...face)+path("M0 0L8 6H0Z",...front)+
    path(`M0 6l${q} ${-q}v-6m0 6h8`,...hidden);
}
function pyramidPattern(){
  return path("M0 0L5-8L10 0L18 5L10 10L5 18L0 10L-8 5Z",...line)+path("M0 0H10V10H0Z",...fold);
}
function pyramid(){
  const u=2.5*Math.sqrt(3),v=2.5,x=5+u/2,y=-Math.sqrt(8**2-5**2)-v/2;
  return path(`M10 0l${u} ${-v}L${x} ${y}Z`,...face)+path(`M0 0H10L${x} ${y}Z`,...front)+
    path(`M0 0l${u} ${-v}h10m-10 0L${x} ${y}`,...hidden);
}
function cylinderPattern(){
  return rect(0,0,8*Math.PI,10,...line)+dot(7,-4,4)+dot(17,14,4);
}
function cylinder(){
  return path("M-4 0V10A4 1.48 0 0 0 4 10V0Z",...front)+
    path("M-4 0A4 1.48 0 1 1 4 0A4 1.48 0 1 1-4 0Z",...face)+
    path("M-4 10A4 1.48 0 0 1 4 10",...hidden);
}
function conePattern(){
  // Arc length of the semicircle is 10π, exactly the base circumference.
  return path("M-10 0A10 10 0 0 1 10 0Z",...line)+dot(0,-15,5);
}
function cone(){
  const h=Math.sqrt(75),y=-(1.85**2)/h,x=5*Math.sqrt(1-(1.85/h)**2);
  return path(`M${-x} ${y}L0 ${-h}L${x} ${y}A5 1.85 0 1 1 ${-x} ${y}`,...front)+
    path(`M${-x} ${y}A5 1.85 0 0 1 ${x} ${y}`,...hidden);
}
// Dictionaries ensure that answer pairs stay aligned even if we reorder the drawings.
const objects={
  cube:["Würfel",()=>box(8,8,8),[0,-2.83,10.83,10.83],()=>boxPattern(7,7,7),[0,-7,28,21],
    "Acht Ecken, zwölf gleich lange Kanten.","Sechs gleiche Quadrate."],
  box:["Quader",()=>box(10,6,4),[0,-2.12,12.12,6.12],()=>boxPattern(10,6,4),[0,-6,32,16],
    "Acht Ecken, drei verschiedene Kantenlängen und nur rechte Winkel an den Flächen.","Sechs Rechtecke in drei verschiedenen Größen."],
  pyramid:["Pyramide",pyramid,[0,-7.5,14.33,7.5],pyramidPattern,[-8,-8,26,26],
    "Über vier Ecken einer ebenen Grundfläche liegt eine einzelne Spitze.","Ein Quadrat mit vier gleichen Dreiecken am Rand."],
  prism:["Dreiecksprisma",prism,[0,-4.24,12.24,10.24],prismPattern,[0,-6,24,24],
    "Zwei gleiche, parallele, rechtwinklige Dreiecke, verbunden durch drei Kanten.","Ein Band aus drei Rechtecken mit zwei gleichen Dreiecken."],
  cylinder:["Zylinder",cylinder,[-4,-1.48,8,12.96],cylinderPattern,[0,-8,8*Math.PI,26],
    "Zwei gleiche Kreisflächen mit einer runden Wand.","Ein Rechteck und zwei Kreise."],
  cone:["Kegel",cone,[-5,-8.66,10,10.51],conePattern,[-10,-20,20,20],
    "Ein runder Boden und eine einzelne Spitze.","Eine Halbkreisscheibe und eine kleinere Kreisscheibe."]
};
const solids=["prism","cone","cube","cylinder","pyramid","box"];
const nets=["cylinder","box","pyramid","cube","prism","cone"];
const letter=i=>"ABCDEF"[i];
export const pairs=solids.map((key,i)=>`${letter(i)} · ${objects[key][0]} · ${nets.indexOf(key)+1}`);
export function matchSheet(isNet=false){
  const order=isNet?nets:solids;
  const desc=[],row=isNet?36:31;
  const drawings=order.map((key,i)=>{
    const shape=objects[key],label=isNet?i+1:letter(i);
    const [x,y,w,h]=shape[isNet?4:2],scale=round(Math.min(37/w,(row-9)/h,isNet?1.24:2.33));
    desc.push(`${label}. ${shape[isNet?6:5]}`);
    const glyph=group(24-(x+w/2)*scale,row/2-2-(y+h/2)*scale,shape[isNet?3:1](),`scale(${scale})`);
    return group(i%3*53+1,Math.floor(i/3)*row+1,glyph+mark(24,row-1,label,isNet?clay:leaf,4.2));
  }).join("");
  return svg(156,row*2+2,desc.join(" "),drawings);
}
export function strip(count=2){
  return svg(150,14*count,"Gleich lange leere Streifen. Wähle die Einteilung selbst.",
    many(count,i=>rect(5,14*i+2,140,10,leaf,.35)));
}
export function packBoard(){
  const columns=["Kartons","lose Tüten","einzelne Bohnen"];
  return svg(154,35,"Ein freier Platz für Kartons, einer für lose Tüten und einer für einzelne Bohnen.",
    columns.map((s,i)=>rect(2+51*i,1,48,33,mist,.33,"none",1.3)+mark(26+51*i,7,s,leaf,3.8)).join(""));
}
export function stones(){
  return svg(156,31,"Ein freier Platz für deine Zeichnung der Lieferung.",rect(2,1,152,29,mist,.33,"none",1.3));
}
export function ticks(count=20){
  const pos=i=>8+140*i/count;
  return svg(155,30,"Leere Skala mit "+count+" gleich langen Abschnitten. Wähle eine Null und eine Schrittweite.",
    seg(8,16,148,16)+many(count+1,i=>seg(pos(i),14,pos(i),18,ink,.36)));
}
export function bars(){
  return svg(155,21,"Sechs freie Felder für die sechs Buchstaben.",
    many(6,i=>rect(1+26*i,1,22,19,mist,.31,"none",1.3)+mark(12+26*i,7.5,letter(i),leaf,3.8)));
}
