import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,at,bench,wooden,string,bridge,fraction,group,line,box,label } from "./string.js";

const gold="#ffd36b",sea="#8fe0da",cream="#fff3cf";
const measure=(ctx,cm,y,color,opacity=1)=>group(ctx,{opacity},()=>{
  line(ctx,[[at(0),y],[at(cm),y]],color,3);for(const x of [at(0),at(cm)])line(ctx,[[x,y-10],[x,y+10]],color,3);
  label(ctx,cm+" cm",at(cm/2),y+30,{size:36,color,weight:600});});
const cuts=(ctx,n,y,o)=>group(ctx,{opacity:o},()=>{for(let i=1;i<n;i++)line(ctx,[[at(90*i/n),y-52],[at(90*i/n),y+52]],"#fff6d8b8",2.4,[7,7]);});
const Y=200;
function one({ctx,m}){
  ctx.drawImage(bench,0,0,W,H);wooden(ctx,Y);
  const steps=[[0,90],[8,45],[23,53],[30,60]],[since,cm]=steps.findLast(([t])=>m.t>=t);
  const both=[16.5,19.4,27.2,36.6,40.5,43].some(t=>m.t>=t&&m.t<t+(t===16.5?1.1:t===40.5?.8:2.6));
  cuts(ctx,3,Y,m.range(30.5,31.5)*(1-m.range(45.5,46.5)));
  // The whole string and the held part take turns; together they are shown one above the other.
  if(both&&cm<90)string(ctx,Y-24,90,m.t,{calm:m.reduced,color:"#ffe9b0",size:.6});
  const third=m.t>=42&&m.t<45;
  if(third)string(ctx,Y+24,45,m.t,{calm:m.reduced,color:"#ffb98a",size:.6});
  string(ctx,Y,cm,m.t,{calm:m.reduced,color:cm===90?"#ffe9b0":"#a9f0e8"});
  if(cm<90)bridge(ctx,cm,Y,m.range(since+.3,since+1));
  const o=m.range(since+(cm===90?1:.8),since+(cm===90?1.8:1.6));
  measure(ctx,cm,306,cm===90?gold:cm===53?"#ffa58c":sea,o);
  if(cm===45||cm===60)group(ctx,{opacity:o},()=>fraction(ctx,cm===45?"1":"2",cm===45?"2":"3",at(cm/2),74,sea));
}
function nested({ctx,m,start}){
  ctx.drawImage(bench,0,0,W,H);wooden(ctx,Y);
  const t=m.t+47,cm=t<56?60:t<68?40:80;
  const nine=m.range(9,10);
  // Light on the parts that swing.
  box(ctx,at(0),Y-50,mix(480,cm*8,cm===60?0:cm===40?m.range(9,10.4):1),100,"#8fe0da30",6);
  if(cm===40&&m.t<14)box(ctx,at(40),Y-50,160,100,"#ffd36b1c",6);
  cuts(ctx,3,Y,(1-nine)*m.range(.2,.9));cuts(ctx,9,Y,nine);
  string(ctx,Y,cm,t,{calm:m.reduced,color:"#a9f0e8"});bridge(ctx,cm,Y);
  if(cm===60){measure(ctx,60,306,sea);group(ctx,{opacity:m.range(3,4)},()=>{for(const k of [20,40])line(ctx,[[at(k),Y-60],[at(k),Y+60]],gold,4);label(ctx,"davon zwei Drittel",at(30),74,{size:42,color:gold,weight:600});});}
  if(cm===40){measure(ctx,40,306,sea,m.range(10,11));group(ctx,{opacity:m.range(11.5,12.5)},()=>fraction(ctx,"4","9",at(20),74,sea));
    group(ctx,{opacity:m.range(11.5,12.5)},()=>{fraction(ctx,"2","3",540,398,cream,42);label(ctx,"·",588,398,{size:46,color:cream});fraction(ctx,"2","3",636,398,cream,42);label(ctx,"=",694,398,{size:42,color:cream});fraction(ctx,"4","9",752,398,gold,42);});}
  if(cm===80){measure(ctx,80,306,sea,m.range(21.2,22));group(ctx,{opacity:m.range(21.4,22.2)},()=>fraction(ctx,"8","9",at(40),74,sea));}
}
const four=[[90,"1","","#ffe9b0"],[80,"8","9","#ffcf8a"],[60,"2","3","#a9f0e8"],[45,"1","2","#c9b6ff"]];
function harp({ctx,m}){
  ctx.drawImage(bench,0,0,W,H);
  for(const [i,[cm,a,b,color]] of four.entries()){
    const y=66+i*104,o=m.range(.2+i*.5,.9+i*.5);
    group(ctx,{opacity:o},()=>{
      box(ctx,at(0)-14,y-30,at(90)-at(0)+28,60,gradientless(i),14,"#8a5a30");
      string(ctx,y,cm,m.t+75,{calm:m.reduced,color,dim:.16,size:.95});
      for(const x of [at(0),at(cm)])box(ctx,x-5,y-21,10,42,"#f3e2bd",4,"#6b4a2a");
      if(b)fraction(ctx,a,b,38,y,color,31);else label(ctx,a,38,y,{face:"Fraunces",size:44,color});
    });
  }
}
const gradientless=i=>["#5d3a22","#573620","#51321e","#4b2e1b"][i];

sequence([
  {paint:one,paper:"night",width:W,height:H,lines:[
    [0,"Eine Saite, 90 Zentimeter lang. Zupf sie an. So klingt sie."],
    [8,"Halte sie in der Mitte fest. Jetzt schwingt nur noch die Hälfte."],
    [15,"Fast derselbe Ton, nur höher. Und beide klingen gut zusammen."],
    [23,"Halte sie irgendwo anders fest. Zusammen klingt das schief."],
    [30,"Probier genau zwei Drittel der Saite. Das sind 60 Zentimeter."],
    [38.5,"Wieder passt es. Einfache Brüche machen schöne Klänge."]]},
  {paint:nested,paper:"night",width:W,height:H,lines:[
    [47,"Nimm von den 60 Zentimetern noch einmal zwei Drittel. Welcher Teil der ganzen Saite ist das?"],
    [56,"Teile die ganze Saite in neun gleiche Stücke. Vier davon schwingen jetzt."],
    [65,"Der Ton ist sehr hoch. Mach das Stück doppelt so lang, dann klingt er tiefer."]]},
  {paint:harp,paper:"night",width:W,height:H,lines:[
    [75,"Vier Saiten, vier Brüche. Und schon hast du eine kleine Melodie."],
    [87,"Hör selbst nach, an einer Gitarre. Am zwölften Bund ist die Saite halb so lang."]]}
],{cover:79.3});
