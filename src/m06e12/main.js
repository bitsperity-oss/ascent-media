import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,ONE,LINE,meadow,firefly,goal,place,axis,group,line,label,box } from "./meadow.js";

const gold="#ffd36b",sea="#9cebe0",cream="#fff3cf";
const big=(ctx,text,y=88,opacity=1,size=92,color=gold)=>group(ctx,{opacity},()=>label(ctx,text,440,y,{face:"Fraunces",size,color,halo:"#0a1630",haloWidth:5}));
// Each flight covers nine tenths of the rest. Between two flights the lens opens.
const flights=[2.5,13.5,23,28,34],lens=[9.5,20,25.3,31];
function flight({ctx,m}){
  ctx.drawImage(meadow,0,0,W,H);
  let rest=0,zoom=0,done=0;
  for(const [i,t] of flights.entries()){const u=m.range(t,t+1.8);rest+=u;if(u>=1)done=i+1;}
  for(const t of lens)zoom+=m.range(t,t+2);
  axis(ctx,zoom);goal(ctx);
  // In the picture the flight runs evenly, so the distance is mixed, not its exponent.
  const n=Math.floor(rest),u=rest-n,left=mix(10**-n,10**-(n+1),u),x=Math.max(-60,place(left,zoom));
  firefly(ctx,x,LINE-34-46*Math.sin(Math.PI*u)+(m.reduced?0:3*Math.sin(m.t*3)),m.t,m.reduced);
  if(done){
    big(ctx,"0,"+"9".repeat(done));
    const a=place(10**-done,zoom);
    if(a>0&&ONE-a>40&&u===0)group(ctx,{opacity:m.range(flights[done-1]+1.8,flights[done-1]+2.4)},()=>{
      line(ctx,[[a,LINE+30],[a,LINE+38],[ONE,LINE+38],[ONE,LINE+30]],sea,3);
      label(ctx,"Rest 0,"+"0".repeat(done-1)+"1",Math.min(640,(a+ONE)/2),LINE+(ONE-a>300?68:76),{size:38,color:sea,weight:600});});
  }
}
function gap({ctx,m}){
  ctx.drawImage(meadow,0,0,W,H);
  big(ctx,"0,999999 …",88,m.range(.3,1.4));
  const second=m.range(19.5,21.5),show=m.range(9.5,10.5);
  axis(ctx,3-.4+second*2);goal(ctx);
  if(show>0){
    const width=place(0,0)-place(.001,2.6),near=second<.5;
    const o=show*(1-m.range(18.5,19.3))+(second>=1?m.range(21.6,22.4)*(1-m.range(25,26)):0);
    const a=ONE-width;
    group(ctx,{opacity:o},()=>{box(ctx,a,LINE-20,width,40,"#ff9e8a45",5,"#ffb3a2");label(ctx,near?"Lücke 0,001?":"Lücke 0,00001?",a+width/2-14,LINE+56,{size:38,color:"#ffb9a8",weight:600,align:"center"});});
    const f=near?m.range(12.5,14):m.range(22.6,24);
    if(f>0){const x=mix(a-150,ONE-width*.1,f);firefly(ctx,x,LINE-36-40*Math.sin(Math.PI*f),m.t,m.reduced);
      if(f===1)label(ctx,near?"0,9999":"0,999999",x-78,LINE-96,{size:42,color:cream,weight:700,align:"right"});}
  }
}
function thirds({ctx,m}){
  ctx.drawImage(meadow,0,0,W,H);
  const end=m.range(17.5,19),rows=[["1/3",0],["1/3",8.3],["1/3",9]];
  group(ctx,{opacity:1-end},()=>{
    for(const [i,[,t]] of rows.entries()){
      const y=66+i*82;
      group(ctx,{opacity:m.range(t+(i?0:1),t+(i?.7:2))},()=>{
        const s={face:"Fraunces",size:36,color:cream};
        label(ctx,"1",190,y-22,s);line(ctx,[[170,y],[210,y]],cream,3);label(ctx,"3",190,y+25,s);
        label(ctx,"=",288,y,{size:46,color:cream});label(ctx,"0,333333 …",350,y,{face:"Fraunces",size:62,color:cream,align:"left"});});
    }
    const o=m.range(11,12);
    group(ctx,{opacity:o},()=>{line(ctx,[[140,272],[740,272]],gold,4);label(ctx,"1",190,328,{face:"Fraunces",size:70,color:gold});label(ctx,"=",288,328,{size:46,color:gold});label(ctx,"0,999999 …",350,328,{face:"Fraunces",size:62,color:gold,align:"left"});});
  });
  if(end>0)group(ctx,{opacity:end},()=>{axis(ctx,0);goal(ctx);firefly(ctx,ONE,LINE-118,m.t,m.reduced);for(const [text,x,style] of [["0,999 …",340,{face:"Fraunces",size:104}],["=",566,{size:76,weight:600}],["1",650,{face:"Fraunces",size:104}]])label(ctx,text,x,110,{...style,color:gold});});
}

sequence([
  {paint:flight,paper:"night",width:W,height:H,lines:[
    [0,"Ein Glühwürmchen will zur Eins. Es fliegt neun Zehntel des Weges."],
    [8,"Ein Zehntel fehlt noch. Schau mit der Lupe hin. Von diesem Rest fliegt es wieder neun Zehntel."],
    [18.5,"Und noch einmal. Fällt dir auf, dass unter der Lupe jedes Mal dasselbe Bild erscheint?"],
    [30,"Nach jedem Flug kommt eine Neun dazu. Und jedes Mal bleibt ein kleiner Rest."]]},
  {paint:gap,paper:"night",width:W,height:H,lines:[
    [38,"Jetzt stell dir unendlich viele Neunen vor. Liegt diese Zahl immer noch knapp vor der Eins?"],
    [47,"Dann müsste dazwischen eine Lücke sein. Ein Tausendstel vielleicht? Da passt 0,9999 schon hinein."],
    [57,"Eine kleinere Lücke? Nimm einfach mehr Neunen. Jede Lücke, die du nennst, ist zu groß."]]},
  {paint:thirds,paper:"night",width:W,height:H,lines:[
    [66,"Es geht auch mit Dritteln. Ein Drittel ist 0,333 und immer so weiter."],
    [74,"Drei Drittel sind ein Ganzes. Und dreimal 0,333 … ergibt 0,999 …"],
    [83,"Also ist es genau die Eins. Eine Zahl, zwei Schreibweisen."]]}
],{cover:88});
