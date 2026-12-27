import { sequence } from "../../shared/math/stage/sequence.js";
import { cylinder } from "../../shared/math/models/nets.js";
import { coneNet } from "../../shared/math/models/cone-net.js";
import { revolution } from "../../shared/math/models/revolution.js";
import { vesselNet,stripLegend } from "../../shared/math/view/nets.js";
import { openCone } from "../../shared/math/view/cone-net.js";
import { turned,clay } from "../../shared/math/view/turned.js";
import { meshLayer } from "../../shared/math/view/mesh-buffer.js";
import { orbit } from "../../shared/math/view/solid.js";
import { group,dot,line,label,polygon,trace } from "../../shared/math/view/draw.js";
import { notation,pow,frac,root,tint } from "../../shared/math/view/notation.js";
import { rightMark } from "../../shared/math/view/angles.js";
import { slice } from "../../shared/math/view/sector.js";

const render=meshLayer([6,8,744,384],1.45);
function forms({ctx,p,m}){
  const shift=m.range(4,8);
  const c=orbit({target:[0,0,2],center:[380,201],scale:37,yaw:0,pitch:.39});
  render(ctx,c,mesh=>{
    for(const [i,t] of ["cylinder","cone"].entries()){
      turned(mesh,revolution(t,3,4),{origin:[(2*i-1)*(4.1+shift),0,0],
        material:clay(i?[238,159,79]:[116,181,163])});
    }
  });
  for(const d of [-1,1]){
    const x=(4.1+shift)*d;
    const points=Array.from({length:61},(_,i)=>c.project([x-3*Math.cos(i*Math.PI/60),-3*Math.sin(i*Math.PI/60),0]));
    line(ctx,trace(points,m.range(3,8)),p.mark,5);
    label(ctx,"r = 3 cm",380+x*37,365,{size:28,color:p.ink});
  }
}
function roll({ctx,p,index,m}){
  const t=1-m.range(6,19);
  const net=cylinder(3,4,t,60);
  const c=vesselNet(ctx,net,t,{omit:["base","lid"],x:57,y:42,w:612,h:242});
  if(t===0)stripLegend(ctx,p,c,net,{width:"2πr",height:"h",caps:false,progress:m.range(19,24)});
  notation(ctx,p,index<2?["U","=","2πr"]:index===2?["M","=","2πr","·","h"]:["M","=","6π","·",4,"=","24π cm²"],380,335,{size:39});
}
function triangle({ctx,p,m,index}){
  const a=[225,311],b=[417,311],o=[225,55],d=[33,311];
  polygon(ctx,[d,o,b],p.mark+"19",p.mark,3);
  polygon(ctx,[o,a,b],p.other+"32");
  line(ctx,[o,a,b],p.ink,3.8);
  line(ctx,[o,b],p.other,5);
  rightMark(ctx,p,b,a,o);
  dot(ctx,...a,5,p.ink);
  for(const [text,x,y,ink] of [["r",320,344,p.ink],["h",202,191,p.ink],["s",348,163,p.other]])
    label(ctx,text,x,y,{size:33,color:ink,face:"Fraunces"});
  notation(ctx,p,["s²","=","r² + h²"],587,101,{size:35,width:284});
  group(ctx,{opacity:m.range(8,10)},()=>notation(ctx,p,["s","=",root("3² + 4²")],587,199,{size:35,width:273}));
  if(index>1)notation(ctx,p,["s","=","5 cm"],587,289,{size:41,ink:p.other});
}
function unwrap({ctx,p,m,index}){
  const t=m.range(5,22),net=coneNet(3,4,t);
  const {tip,rim}=openCone(ctx,p,render,net,t,{x:34,y:36,w:374,h:309,progress:m.range(23,30),strips:index>3});
  if(t===1){
    const R=rim.at(-1);
    label(ctx,"s",(R[0]+tip[0])/2+7,(R[1]+tip[1])/2+27,{size:31,color:p.ink});
    label(ctx,"2πr",tip[0],rim[64][1]+34,{size:27,color:p.mark});
  }
  label(ctx,"Mantellinie",592,87,{size:27,color:p.ink});
  notation(ctx,p,["s","=","5 cm"],592,141,{size:38});
  label(ctx,index<2?"Rand unten":"Äußerer Bogen",592,242,{size:27,color:p.mark});
  notation(ctx,p,["b","=","6π cm"],592,296,{size:38,ink:p.mark});
}
function sectorArea({ctx,p,index,m}){
  const t=m.range(0,7);
  const alpha=2*Math.PI*(1-.4*t);
  const c=[186,201],r=147;
  const piece=slice(ctx,p,c,r,alpha,{start:Math.PI/2+alpha/2,ink:p.mark,opacity:.27});
  if(t===1){
    const end=piece.point(c);
    label(ctx,"s",(end[0]+c[0])/2,(end[1]+c[1])/2+24,{size:27,color:p.ink});
  }
  label(ctx,index<2?"Bogenanteil":"Sektorfläche",550,58,{size:30,color:p.other});
  const ratio=frac("2πr","2πs");
  if(index<2){
    notation(ctx,p,[ratio,"=",frac("r","s")],548,171,{size:47});
    notation(ctx,p,[frac(3,5),"·","360°","=","216°"],548,300,{size:38,width:342});
  }else{
    notation(ctx,p,["M","=",frac("r","s"),"·","π",pow("s",2)],550,159,{size:44,width:335});
    if(index>=3)notation(ctx,p,["M","=","π","r",tint("s",p.mark)],550,287,{size:49});
  }
}
function summary({ctx,p}){
  const tube=cylinder(3,4,0);
  const c=vesselNet(ctx,tube,0,{omit:["base","lid"],x:35,y:93,w:292,h:115});
  stripLegend(ctx,p,c,tube,{width:"6π",height:"4",caps:false});
  openCone(ctx,p,render,coneNet(3,4,1),1,{x:405,y:37,w:314,h:186,strips:true});
  for(const [i,x] of [193,566].entries()){
    label(ctx,i?"Kegel":"Zylinder",x,263,{size:26,color:p.ink});
    notation(ctx,p,i?"15π cm²":"24π cm²",x,327,{size:38,ink:i?p.mark:p.other});
  }
}
sequence([
 {paint:forms,paper:"linen",lines:[
  [0,"Ein Zylinder und ein Kegel. Beide sind vier Zentimeter hoch, beide haben unten drei Zentimeter Radius."],
  [8,"Wir nehmen Boden und Deckel weg, wo es sie gibt. Nur die seitliche Haut bleibt. Wie viel Papier brauchen wir dafür?","Der Rand unten ist bei beiden 6π cm lang."]]},
 {paint:roll,paper:"meadow",lines:[
  [16,"Beginnen wir beim Zylinder. Schneide den Mantel längs einer senkrechten Linie auf."],
  [24,"Rolle ihn flach aus, ohne das Papier zu dehnen. Die runden Ränder strecken sich zu zwei geraden Kanten."],
  [35,"Die lange Seite war der Umfang der Grundfläche. Die andere Seite bleibt die Höhe h. Das Netz des Mantels ist ein Rechteck.","M = 2πr · h"],
  [44,"Für unseren Zylinder sind die Seiten 6π und 4 Zentimeter lang. Das ergibt 24π Quadratzentimeter.","M = 24π cm²"]]},
 {paint:triangle,paper:"clay",lines:[
  [53,"Schneide den geraden Kegel in Gedanken durch die Achse. Die Höhe h steht senkrecht auf der Grundfläche."],
  [61,"Die Strecke von der Spitze zum Rand ist länger als h. Diese Mantellinie s ist die Hypotenuse eines rechtwinkligen Dreiecks.","s² = r² + h²"],
  [70,"Der Satz des Pythagoras liefert fünf Zentimeter. So weit ist jeder Punkt des unteren Randes von der Spitze entfernt.","3² + 4² = 5²"]]},
 {paint:unwrap,paper:"linen",lines:[
  [79,"Schneide jetzt an einer Mantellinie entlang. Ihre Länge bleibt beim Öffnen erhalten."],
  [87,"Die Spitze bleibt ein einziger Punkt. Alle Linien von dort bis zum Rand behalten ihre Länge s."],
  [96,"Daher laufen die Randpunkte im flachen Netz auf einem Kreis mit Radius s. Der Mantel ist ein Kreisausschnitt."],
  [105,"Der gezeichnete Bogen ist genau der alte Grundkreisrand. Auch diese Länge hat sich nicht geändert.","b = 2πr"],
  [114,"Verwechsle die beiden Radien nicht. Der kleine Grundkreis hat Radius drei. Der große Hilfskreis im Netz hat Radius fünf.","r = 3 cm     s = 5 cm"]]},
 {paint:sectorArea,paper:"tide",lines:[
  [123,"Wie viel vom ganzen Hilfskreis bleibt? Vergleiche den Bogen 2πr mit dem vollen Umfang 2πs."],
  [132,"Der Anteil ist r durch s. Mit drei und fünf sind das drei Fünftel. Unser Sektor ist größer als ein Halbkreis.","α = 216°"],
  [141,"Nimm denselben Anteil an der gesamten Fläche des Hilfskreises. Dessen Radius ist s.","M = (r/s) · πs²"],
  [150,"Ein s kürzt sich heraus. Für den Kegelmantel bleiben π mal Grundradius mal Mantellinie.","M = πrs"],
  [160,"Zur zweiten Probe nutze die Fläche eines Sektors als halbe Bogenlänge mal Sektorradius. Du erhältst wieder dieselbe Formel.","M = ½ · 2πr · s = πrs"],
  [170,"Für drei Zentimeter Radius und fünf Zentimeter Mantellinie sind es 15π Quadratzentimeter.","M = 15π cm²"]]},
 {paint:summary,paper:"linen",lines:[
  [179,"Die beiden Ränder sind gleich lang. Am Zylinder steckt dahinter ein Rechteck. Am Kegel laufen die Mantellinien an der Spitze zusammen."],
  [190,"Darum ist der Mantel dieses Kegels kleiner, obwohl die Strecke über die Schräge länger ist als die Zylinderhöhe.","15π cm² < 24π cm²"],
  [200,"Für die gesamte Oberfläche fehlen dem geschlossenen Zylinder noch zwei Kreise, dem Kegel einer. Prüfe bei jedem Modell, welche Flächen tatsächlich außen liegen."]]}
],{cover:110});
