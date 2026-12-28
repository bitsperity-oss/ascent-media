import {clay,dot,glow,group,ink,leaf,mark,many,mist,path,rect,seg,svg} from "./art.js";
import {equalDistance} from "../../../shared/math/models/equal-distance.js";
import {polar,rad} from "../../../shared/math/models/geometry.js";

// Units on the work surface are millimetres. Neither fold is parallel
// to the same edge on both sheets. The first is off the centre of A4.
export const trees=[[40,46],[120,46]],seat=[40,16];
export const origin=[24,75],bearings=[-62,8];
export const ray=(j,r)=>polar(origin,r,rad(bearings[j]));
const circlePoint=([x,y],id,dx,dy)=>dot(x,y,.72,ink,ink)+mark(x+dx,y+dy,id,ink,4.6);
const border=(w,h)=>rect(.7,.7,w-1.4,h-1.4,mist,.26,"none",2);

export function clearing(){
  const [a,b]=trees;
  return svg(172,92,"Zwei Punkte A und B mit acht Zentimetern Abstand und ein weiterer Platz X senkrecht drei Zentimeter oberhalb von A.",
    border(172,92)+circlePoint(a,"A",-5,5)+circlePoint(b,"B",5,5)+circlePoint(seat,"X",-5,-3));
}
export function fork(){
  return svg(172,101,"Die beiden geraden Wege beginnen bei S und laufen unterschiedlich steil nach rechts. Einer steigt, einer fällt.",
    border(172,101)+seg(...origin,...ray(0,77),leaf,.63)+seg(...origin,...ray(1,133),leaf,.63)+circlePoint(origin,"S",-5,4));
}
export function twoProofs(){
  const [a,b]=trees;
  const [p,q]=equalDistance(a,b).cuts(50).sort((a,b)=>a[1]-b[1]);
  const z=[(seat[0]+b[0])/2,(seat[1]+b[1])/2];
  const straight=seg(...seat,...a,leaf,.92);
  const longer=seg(...seat,...b,clay,.68)+seg(...z,...a,clay,.68,"1.7 1");
  const fold=seg(p[0],6,q[0],86,ink,.5,"1.1 1");
  const marks=[[a,"A",-6,5],[b,"B",6,5],[p,"P",6,-2],[q,"Q",6,4],[seat,"X",-6,-3],[z,"Z",6,-3]];
  const field=seg(...a,...b,mist,.38)+seg(...a,...p,mist,.4)+seg(...p,...b,mist,.4)+
    seg(...a,...q,mist,.4)+seg(...q,...b,mist,.4)+fold+longer+straight+
    marks.map(m=>circlePoint(...m)).join("");
  const c=ray(0,50),e=ray(1,50);
  const d=equalDistance(c,e).cuts(50).find(p=>p[0]>origin[0]+1);
  const w=polar(origin,116,rad(-27));
  const corner=seg(...origin,...ray(0,77),leaf,.63)+seg(...origin,...ray(1,133),leaf,.63)+
    seg(...c,...d,mist,.52)+seg(...e,...d,mist,.52)+seg(...origin,...w,clay,.68,"1.7 1")+
    [[origin,"S",-6,6],[c,"C",-6,-2],[e,"E",4,7],[d,"P",6,4]].map(m=>circlePoint(...m)).join("")+
    mark(64,49,"35°",clay,5.3)+mark(76,70,"35°",clay,5.3);
  return svg(172,61,"Links liegt Z auf der Falte. XB ist so lang wie der Weg von X über Z nach A. Rechts teilt SP die Weggabelung in zwei Winkel zu je 35 Grad.",
    group(-13,2,field,"scale(.625)")+seg(78,3,78,58,mist,.28)+group(78,1,corner,"scale(.58)"));
}

export function jars(){
  const bottom=62;
  const vessel=i=>group(33+30*i,0,
    mark(0,6,"T"+(i+1),ink,4.3)+path("M-9 10V62H9V10",leaf,.45)+
    many(11,j=>seg(9-(j%5===0?5:2.5),bottom-j*5,9,bottom-j*5,ink,.3))+
    seg(-12,73,12,73,leaf,.25));
  return svg(172,76,"Fünf gleich breite Gläser mit je zehn gleichen Abschnitten. Links steht die Null. Oben und auf halber Höhe ist Platz für deine Skala in Millimetern.",
    mark(9,6,"mm",ink,3.8)+mark(10,63.4,"0",ink,4.2)+seg(1,13,16,13,leaf,.28)+seg(1,38,16,38,leaf,.28)+
    many(11,i=>seg(19,bottom-5*i,167,bottom-5*i,mist,.24,"1 1"))+many(5,vessel));
}
export function strips(){
  const numbers=["1","3","7","9","0","5","10"];
  const cut=(x,y,n)=>rect(x,y,24,17,leaf,.27,n?"#fffaf0":"none")+
    (n?mark(x+12,y+11,n,ink,6):seg(x+3,y+12,x+21,y+12,mist,.24));
  return svg(172,38,"Sieben Zahlenkarten 1, 3, 7, 9, 0, 5 und 10 sowie sieben leere Karten zum Beschriften und Ausschneiden.",
    many(7,i=>cut(2+24*i,2,numbers[i])+cut(2+24*i,19)));
}
export function ranks(){
  return svg(170,36,"Die fünf Zahlen in den drei Versuchen. Auf dem dritten Platz liegen 3, 5 und 7 mm.",
    [[0,1,3,7,9],[1,3,5,7,9],[1,3,7,9,10]].map((values,j)=>
      group(1,1+12*j,mark(9,6.6,["A","B","C"][j],clay,4.6)+
        values.map((n,i)=>rect(22+19*i,.2,16,9,i===2?clay:mist,i===2?.52:.28,i===2?glow:"none",1.3)+
          mark(30+19*i,6.3,n,i===2?clay:ink,4.4)).join("")+
        mark(128,6.3,[20,25,30][j]+" : 5 = "+(4+j)+" mm",ink,4.3,"start"))
    ).join(""));
}
