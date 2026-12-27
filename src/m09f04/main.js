import { sequence } from "../../shared/math/stage/sequence.js";
import { wrapRadius,sector } from "../../shared/math/models/sector.js";
import { hemp } from "../../shared/math/material/hemp.js";
import { arc } from "../../shared/math/view/geometry.js";
import { slice } from "../../shared/math/view/sector.js";
import { line,label,dot,group } from "../../shared/math/view/draw.js";
import { notation,pow,frac,tint } from "../../shared/math/view/notation.js";

const C=[207,205],r=148,tau=2*Math.PI;
function cord({ctx,p,m}){
  const at=wrapRadius(C,r,m.range(5,11),m.range(12,18));
  arc(ctx,C,r,0,tau,p.ink,3);
  line(ctx,[C,[C[0]+r,C[1]]],p.ink,2.4,[4,6]);
  group(ctx,{opacity:m.range(18,20)},()=>{
    slice(ctx,p,C,r,1,{outline:null});
    label(ctx,"1",270,171,{size:31,color:p.mark});
  });
  hemp(ctx,at,{count:27,width:12});
  for(const [x,y] of [C,at(0),at(1)])dot(ctx,x,y,7,p.glow,p.ink,2.4);
  label(ctx,"Schnurlänge r",553,91,{size:32,color:p.ink});
  group(ctx,{opacity:m.range(17,19)},()=>{
    notation(ctx,p,["s","=","r"],553,191,{size:46,ink:p.mark});
    notation(ctx,p,["α","=",frac("s","r"),"=",1],553,303,{size:45});
  });
}
function length({ctx,p,m}){
  const end=1+5*m.range(0,12)+ (tau-6)*m.range(15,18);
  const closed=end===tau;
  arc(ctx,C,r,0,tau,p.grid,3);
  for(let i=0;i<end;i++){
    const a=sector(r,Math.min(end-i,1)),color=i===6?p.ink:i%2?p.other:p.mark;
    arc(ctx,C,r,-i,-i-a.alpha,color,10);
    const v=a.point(C,0,-i);
    dot(ctx,...v,6,p.paper,p.ink,2);
    if(i<6&&a.alpha>.79)label(ctx,i+1,...sector(r-32,i+.5).point(C),{color,size:25});
  }
  line(ctx,[sector(r,0).point(C),C,sector(r,end).point(C)],p.ink,2.6);
  dot(ctx,...C,5,p.ink);
  label(ctx,closed?"Ganze Runde":"Eine Runde?",563,74,{color:p.ink,size:30});
  notation(ctx,p,closed?["α","=",frac("2πr","r")]:[Math.floor(end),"·","r","<","U"],559,177,{size:45});
  if(closed)notation(ctx,p,["360°","≙","2π"],558,304,{size:41,ink:p.mark});
}
function ratio({ctx,p,index}){
  const a=[Math.PI,Math.PI/2,Math.PI/3,Math.PI/3][index];
  slice(ctx,p,C,r,a);
  label(ctx,["180°","90°","60°","60°"][index],209,268,{size:32,color:p.mark});
  const amount=[2,4,6,6][index];
  const rad=amount===2?"π":frac("π",amount/2);
  notation(ctx,p,[frac("2π",amount),"=",rad],550,117,{size:56});
  notation(ctx,p,index<3?["α","=",frac("s","r")]:["s","=","r","·",tint("α",p.mark)],550,278,{size:49});
}
function surface({ctx,p,m,index}){
  const a=Math.PI/3+2*Math.PI/3*m.range(1,8)-Math.PI/2*m.range(17,23);
  slice(ctx,p,C,r,a,{weight:7});
  label(ctx,"r",277,232,{size:31,color:p.ink});
  if(index<3){
    notation(ctx,p,["Anteil","=",frac("α","2π")],558,99,{size:39,width:299});
    group(ctx,{opacity:m.range(6,8)},()=>notation(ctx,p,["A","=",frac("α","2π"),"·","π",pow("r",2)],558,206,{size:39,width:338}));
    group(ctx,{opacity:m.range(15,17)},()=>notation(ctx,p,["A","=",frac([pow("r",2),"α"],2)],558,324,{size:40,ink:p.mark}));
  }else{
    label(ctx,"r = 4 cm",204,301,{size:30,color:p.ink});
    notation(ctx,p,["α","=",frac("π",2)],558,75,{size:42});
    notation(ctx,p,["s","=","2π cm"],558,194,{size:40,ink:p.mark});
    group(ctx,{opacity:m.range(30,33)},()=>notation(ctx,p,["A","=","4π cm²"],558,308,{size:40}));
  }
}
function compare({ctx,p}){
  const a=Math.PI/2;
  for(const [i,t] of [1,2].entries()){
    const x=185+380*i;
    const c=[x,183];
    slice(ctx,p,c,74*t,a,{ink:i?p.other:p.mark});
    label(ctx,t===1?"r":"2r",x+37*t,207,{size:27,color:p.ink});
    label(ctx,i?"2s     und     4A":"s     und     A",x,364,{size:29,color:p.ink});
  }
}
sequence([
 {paint:cord,paper:"linen",lines:[
  [0,"Schneide in Gedanken eine Schnur genau so lang wie den Radius. Ein Ende bleibt am Rand festgesteckt."],
  [6,"Drehe die Schnur zuerst an die Tangente. Biege sie dann ohne Dehnen auf den Rand."],
  [13,"Ihre Länge ändert sich dabei nicht. Der Bogen ist jetzt genauso lang wie der Radius.","Bogenlänge s = r"],
  [20,"Verbinde beide Enden mit dem Mittelpunkt. Diesen Winkel nennen wir einen Radiant. Sein Bogenmaß ist eins.","1 rad ≈ 57,3°"]]},
 {paint:length,paper:"tide",lines:[
  [29,"Nimm den Radius als Längeneinheit und trage ihn am Rand weiter ab. Jede volle Schnurlänge zählt einen Radiant."],
  [40,"Sechs Schnurlängen liegen fast einmal um den Kreis. Sieh genau hin. Ein kurzes Stück fehlt.","6r < 2πr"],
  [48,"Die ganze Runde misst Umfang geteilt durch Radius, also 2π Radiant. Der Rest nach sechs ist ungefähr 0,283 Radiant.","360° entsprechen 2π rad"]]},
 {paint:ratio,paper:"meadow",lines:[
  [57,"Halbiere die Runde. Der gestreckte Winkel hat das Bogenmaß π. Beim Rechnen lassen wir die Einheit rad oft weg.","180° entsprechen π rad"],
  [66,"Ein rechter Winkel ist ein Viertel der Runde. Teile deshalb 2π durch vier.","90° entsprechen π/2 rad"],
  [74,"Für 60 Grad sind es sechs gleiche Teile. Der Bogen ist π/3 Mal so lang wie der Radius.","60° entsprechen π/3 rad"],
  [82,"Allgemein ist das Bogenmaß der Quotient s durch r. Multipliziere mit r und du hast die Bogenlänge.","s = r · α    mit α im Bogenmaß"]]},
 {paint:surface,paper:"clay",lines:[
  [91,"Mit dem Bogen wächst der Kreisausschnitt. Sein Flächenanteil ist derselbe wie der Anteil seines Winkels an einer vollen Drehung."],
  [99,"Multipliziere diesen Anteil mit der gesamten Kreisfläche.","A = α/(2π) · πr²"],
  [107,"Kürze π. Die Sektorfläche ist das halbe Radiusquadrat mal Bogenmaß. Sie ist auch der halbe Radius mal Bogenlänge.","A = r²α/2 = rs/2"],
  [115,"Zur Probe ein Viertelkreis mit vier Zentimetern Radius. Der Umfang von 8π Zentimetern teilt sich in vier gleiche Bögen.","s = 4 · π/2 cm = 2π cm"],
  [123,"Die Sektorfläche ist ein Viertel von sechzehn π Quadratzentimetern. Das liefert auch die Formel.","A = 16 · (π/2) / 2 cm² = 4π cm²"]]},
 {paint:compare,paper:"linen",lines:[
  [132,"Jetzt verdopple nur den Radius. Der Winkel bleibt gleich. Die Bogenlänge verdoppelt sich, die Fläche vervierfacht sich."],
  [141,"Die Länge trägt eine Längeneinheit, die Fläche eine quadratische Einheit. Das Bogenmaß selbst ist das Verhältnis zweier Längen."],
  [149,"Prüfe vor jedem Einsetzen, ob der Winkel schon im Bogenmaß steht.","Gradzahl · π/180 = Bogenmaß"]]}
],{cover:23});
