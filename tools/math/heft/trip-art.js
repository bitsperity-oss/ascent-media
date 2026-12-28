import {svg,group,round,seg,rect,path,dot,mark,many,ink,leaf,clay,mist,glow} from "./art.js";
import {measurements} from "../../../shared/math/scenes/herbarium.js";
import {boxSources} from "../../../shared/math/models/box-sources.js";
import {sharedUnit} from "../../../shared/math/models/shared-unit.js";

export const rail=144,plans=[[5,12],[7,18]],other=[[5,8],[7,12]];
export const place=(count,den)=>rail*count/den;
const jewel=(x,y,j)=>j===0?dot(x,y,1.3,clay,glow,.48):
  path("M"+x+" "+round(y-1.6)+"l1.6 1.6-1.6 1.6-1.6-1.6Z",leaf,.45,"#e4f2dc");

export function cutRails(){
  const {n}=sharedUnit(plans);
  return svg(172,77,"Drei gleich lange Maßstreifen mit zwölf, achtzehn und sechsunddreißig Abschnitten. Oben sitzen Kreise, in der Mitte Rauten. Der unterste Streifen hat nur Striche.",
    [plans[0][1],plans[1][1],n].map((den,j)=>{
      const notes=many(den,i=>{
        const x=place(i+1,den);
        return (j<2?jewel(x,6,j):"")+seg(x,j<2?8.6:6.5,x,15,ink,.28);
      });
      return group(14,2+j*25,
        path("M-3 0H147V23H-3Z","#789485",.3,"none","1.3 1.4")+
        seg(0,15,rail,15,ink,.42)+seg(0,3,0,15,ink,.44)+
        mark(0,20.6,"0",ink,3.8)+notes+mark(rail,20.6,den,ink,3.8));
    }).join(""));
}
export function blankBands(){
  return svg(172,46,"Zwei Messstreifen zu acht und zwölf Abschnitten. Darunter ein gleich langer Streifen zum eigenen Einteilen.",
    [...other.map(([,d])=>d),0].map((den,j)=>group(14,3+j*15,
      rect(0,0,rail,9,leaf,.42)+many(Math.max(0,den-1),i=>seg(place(i+1,den),0,place(i+1,den),9,ink,.28))+
      mark(-5,6.1,"0",ink,4.2)+mark(rail+5,6.1,"1",clay,4.2)
    )).join(""));
}

export function ends(){
  const {n,counts:[a,b]}=sharedUnit(plans);
  const stride=plans.map(([,d])=>n/d);
  const x=i=>place(i,n);
  const span=(stop,j)=>rect(0,0,x(stop),7,j?leaf:clay,.32,j?"#dcebd4":glow)+
    many(n+1,i=>seg(x(i),0,x(i),7,i%stride[j]?mist:ink,i%stride[j]?.2:.54))+
    seg(0,7,rail,7,ink,.41)+seg(0,0,rail,0,ink,.41)+
    jewel(x(stop),3.5,j)+mark(-9,5.1,plans[j].join("/"),ink,4.1);
  return svg(171,39,"Fünf Zwölftel reichen genau einen der 36 Abschnitte weiter als sieben Achtzehntel.",
    group(19,1,span(a,0)+group(0,18,span(b,1))+
      seg(x(b),8,x(b),17,leaf,.52)+seg(x(a),8,x(a),17,clay,.52)+
      seg(x(b),12.5,x(a),12.5,ink,.39)+mark(x(a)+4,14,"ein Abschnitt",clay,4.1,"start")+
      [0,6,12,18,24,30,36].map(i=>mark(x(i),33,i)).join("")));
}

export function volumes(){
  const readings=[110,145,110];
  return svg(171,62,"Drei Messgefäße. Die Skala reicht von 0 bis 200 Milliliter. Je ein kurzer Strich steht zwischen zwei Zehnern.",
    readings.map((v,j)=>group(29+56*j,8,
      mark(5,-3,["Vorher","Mit Stein","Danach"][j],ink,4.4)+
      rect(-6,48-v*.24,26,v*.24,"none",0,"#c0e0df")+
      (j===1?path("M0 42Q-3 40 1 32Q8 25 14 33Q17 39 13 43Q9 46 0 42Z",ink,.3,"#82a099"):"")+
      path("M-6 0V48H20V0",ink,.49)+
      many(41,k=>seg(-6-(k%10===0?5:k%2===0?3.1:1.55),48-k*1.2,-6,48-k*1.2,ink,k%2?.2:.31))+
      many(5,k=>mark(-13,49.4-k*12,k*50,ink,3.7,"end"))+
      seg(-6,48-v*.24,20,48-v*.24,leaf,.61)
    )).join(""));
}

const tones=["#d9e8c1","#f1e4b7","#edd3ac","#dfe9d6"];
// The midrib is measured between its two rings. Their distance in the
// printed drawing matches the observation in 6K14, even on a grey copy.
export function blade(length,i){
  const n=length;
  const red=i%4===2||i%4===1,tint=red?clay:leaf;
  const half=t=>n*.165*Math.sin(Math.PI*t)**.77*(1.15-.3*t);
  let edge="",veins="";
  for(const d of [-1,1]){
    for(let k=0;k<=32;k++){
      const t=d<0?k/32:1-k/32;
      edge+=(edge?"L":"M")+round(n*t)+" "+round(d*half(t));
    }
    for(let j=1;j<=7;j++){
      const t=j/8,x=n*t,z=d*half(t)*.91;
      veins+=path("M"+round(x-n*.114)+" 0Q"+round(x-n*.058)+" "+round(z*.24)+" "+round(x)+" "+round(z),tint,.21);
    }
  }
  return path("M-6 1Q-1 0 1 0","#755535",.62)+path(edge+"Z",tint,.32,tones[i%4])+veins+
    seg(0,0,n,0,tint,.37)+dot(0,0,.75,ink,"white",.35)+dot(n,0,.75,ink,"white",.35);
}
export function leaves(){
  const cut=(...ends)=>seg(...ends,"#789485",.3,"none","1.3 1.4");
  return svg(172,134,"Acht Blattkarten von A bis H. Die zwei Kreise auf der Mittelrippe geben den Anfang und das Ende der Messstrecke an.",
    many(3,i=>cut(1+85*i,1,1+85*i,133))+many(5,i=>cut(1,1+33*i,171,1+33*i))+
    measurements.map((n,i)=>group(1+85*(i%2),1+33*Math.floor(i/2),
      mark(5,6.6,String.fromCharCode(i+65),ink,4.7)+
      group(11,14,blade(n,i))+
      seg(56,30,71,30,leaf,.25)+mark(77,30,"mm",ink,3.8))).join(""));
}
export function plot(solution=false){
  const u=n=>6+4*(n-30);
  const {summary:{marks}}=boxSources(measurements);
  const [a,b,c,d,e]=marks.map(u);
  const hint=solution?
    seg(a,19,e,19,ink,.53)+rect(b,13,d-b,12,leaf,.49,"#dcebd4")+
      [a,c,e].map(x=>seg(x,13,x,25,x===c?clay:ink,.65)).join("")+
      marks.map(n=>mark(u(n),9,n,n===51?clay:ink,4.3)).join(""):"";
  return svg(172,44,solution?
    "Die Box reicht von 45 bis 58, die Mitte liegt bei 51. Die beiden Enden liegen bei 32 und 68 mm.":
    "Ein Millimeter pro Schritt. Zeichne einen Boxplot über der Skala von 30 bis 70 Millimetern.",
    many(41,k=>seg(u(k+30),2,u(k+30),k%5?33:34,mist,k%5?.15:.27))+
    seg(u(30),31,u(70),31,ink,.49)+
    many(41,k=>seg(u(k+30),31,u(k+30),k%5?33:35,ink,k%5?.26:.48))+
    many(9,k=>mark(u(30+5*k),40,30+5*k,ink,4.2))+hint);
}
