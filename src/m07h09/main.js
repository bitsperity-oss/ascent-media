import { sequence } from "../../shared/math/stage/sequence.js";
import { group,line,dot,label,polygon } from "../../shared/math/view/draw.js";
import { bee } from "../../shared/math/material/bee.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,regular,around,cell,hive,board } from "./comb.js";

const cream="#fff3cf",gold="#ffd36b",red="#ff9d7a";
const serif={face:"Fraunces",color:cream};
const walkers=[[150,120,.3,34],[330,330,-2.5,30],[610,130,2.7,36],[730,320,-.6,31],[470,215,.9,40]];
function crowd(ctx,m,amount=1){
  for(const [i,[x,y,a,r]] of walkers.entries()){
    const s=m.reduced?0:Math.sin(m.t*.5+i*2);
    group(ctx,{opacity:amount},()=>bee(ctx,x+Math.cos(a)*s*26,y+Math.sin(a)*s*26,r,{angle:a+.12*s}));
  }
}
function dark({ctx,m}){
  hive(ctx,{x:550+8*m.t*.6,y:310,z:mix(1.9,1.06,m.range(0,14))});
  crowd(ctx,m,m.range(6,9));
}

// One corner after another is laid around the same point.
const C=[300,222];
function corner(ctx,m,{n,side,count,start,step=1.15,turn=-Math.PI/2,kind=0,bad=false}){
  const angle=Math.PI-2*Math.PI/n;
  let placed=0;
  for(let k=0;k<count;k++){
    const u=m.arrive(start+k*step,.95);if(u<=0)continue;
    if(m.t>start+k*step+.4)placed=k+1;
    const from=turn+k*angle,mid=from+angle/2,far=(1-u)*230;
    group(ctx,{opacity:Math.min(1,u*2.5)*(bad&&k===count-1?.72:1)},()=>{
      cell(ctx,regular(n,side,[C[0]+far*Math.cos(mid),C[1]+far*Math.sin(mid)],from),(kind+k)%3,{wall:6});
    });
  }
  const sweep=Math.min(placed*angle,2*Math.PI);
  if(placed){
    ctx.beginPath();ctx.moveTo(...C);ctx.arc(...C,40,turn,turn+sweep);ctx.closePath();ctx.fillStyle="#3b1a0ab8";ctx.fill();
    for(let k=0;k<placed;k++){
      ctx.beginPath();ctx.arc(...C,40,turn+k*angle+.06,Math.min(turn+(k+1)*angle,turn+k*angle+2*Math.PI)-.06);ctx.lineWidth=6;ctx.strokeStyle=cream;ctx.stroke();
    }
  }
  dot(ctx,...C,7,cream,"#3b1a0a",2.5);
  return placed;
}
function column(ctx,m,{name,degrees,count,placed,total,note,from,ok}){
  group(ctx,{opacity:m.range(from,from+.7)},()=>label(ctx,name,672,92,{...serif,size:42}));
  group(ctx,{opacity:m.range(from+.4,from+1.1)},()=>label(ctx,degrees+"°",672,172,{...serif,size:78,color:gold}));
  if(placed>0)label(ctx,placed+" · "+degrees+"° = "+placed*degrees+"°",672,262,{size:36,color:cream,weight:600});
  const done=placed===count?m.range(total,total+.8):0;
  group(ctx,{opacity:done},()=>label(ctx,note,672,336,{...serif,size:40,color:ok?gold:red}));
}
const shapes=[
  {at:9,name:"Dreieck",n:3,side:142,degrees:60,count:6,note:"passt",ok:true},
  {at:20,name:"Quadrat",n:4,side:132,degrees:90,count:4,note:"passt",ok:true},
  {at:30,name:"Fünfeck",n:5,side:104,degrees:108,count:3,note:"36° Lücke",ok:false},
  {at:43,name:"Sechseck",n:6,side:92,degrees:120,count:3,note:"passt",ok:true},
  {at:53,name:"Achteck",n:8,side:70,degrees:135,count:3,note:"zu viel",ok:false}];
function fit({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  if(m.t<9){
    const u=m.range(1,5);
    ctx.beginPath();ctx.arc(...C,120,-Math.PI/2,-Math.PI/2+2*Math.PI*u);ctx.lineWidth=7;ctx.strokeStyle=gold;ctx.stroke();
    if(u>0&&u<1)line(ctx,[C,[C[0]+120*Math.sin(2*Math.PI*u),C[1]-120*Math.cos(2*Math.PI*u)]],cream,3);
    dot(ctx,...C,9,cream,"#3b1a0a",2.5);
    group(ctx,{opacity:m.range(4,5)},()=>label(ctx,"360°",672,222,{...serif,size:96,color:gold}));
    return;
  }
  const s=shapes.findLast(s=>m.t>=s.at),local=m.after(s.at);
  const placed=corner(ctx,local,{...s,start:1.5});
  if(s.n===5){
    const a=-Math.PI/2+3*Math.PI*.6,o=local.range(6,7);
    if(o>0)group(ctx,{opacity:o},()=>{ctx.beginPath();ctx.moveTo(...C);ctx.arc(...C,118,a,Math.PI*1.5);ctx.closePath();ctx.fillStyle="#ff8a5c8c";ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=red;ctx.stroke();});
  }
  if(s.n===8){
    const o=local.range(5.4,6.4),A=-Math.PI/2;
    if(o>0)group(ctx,{opacity:o},()=>{ctx.beginPath();ctx.moveTo(...C);ctx.arc(...C,96,A,A+Math.PI/4);ctx.closePath();ctx.fillStyle="#ff6d42b3";ctx.fill();ctx.lineWidth=3;ctx.strokeStyle="#ffd2be";ctx.stroke();});
  }
  column(ctx,local,{...s,placed,from:.2,total:1.5+s.count*1.15+.6});
}

// Three cells of one square centimetre. The rim is rolled out at the same scale.
const cm=78,three=[[3,45.6,"45,6 mm"],[4,40,"40 mm"],[6,37.2,"37,2 mm"]];
const radius=n=>cm*Math.sqrt(2/(n*Math.sin(2*Math.PI/n)));
function unroll(points,u,x,y){
  // Fold angles open together, so every edge keeps its length.
  const n=points.length,out=[];let a=0,p=[0,0];
  const side=Math.hypot(points[1][0]-points[0][0],points[1][1]-points[0][1]);
  out.push(p);
  for(let i=0;i<n;i++){p=[p[0]+side*Math.cos(a),p[1]+side*Math.sin(a)];out.push(p);a-=(1-u)*2*Math.PI/n;}
  return out.map(([X,Y])=>[x+X,y+Y]);
}
function rims({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  for(const [i,[n,length,text]] of three.entries()){
    const y=82+i*138,r=radius(n),x=132;
    const pts=around(n,r,x,y+(n===3?14:0),n===4?-Math.PI/4:-Math.PI/2);
    group(ctx,{opacity:m.range(.3+i*.5,1.2+i*.5)},()=>cell(ctx,pts,i,{wall:6}));
    const u=m.range(10+i*2.2,13.4+i*2.2);
    if(m.t>8.6+i*2.2)group(ctx,{opacity:m.range(8.6+i*2.2,9.6+i*2.2)},()=>{
      const p=unroll(pts,u,270,mix(y+44,y,u));
      line(ctx,p,"#3b1a0a",13);line(ctx,p,i===2&&m.t>20?gold:"#f3c266",8);
      for(const q of p)dot(ctx,...q,5,cream);
    });
    group(ctx,{opacity:m.range(13.4+i*2.2,14.4+i*2.2)},()=>label(ctx,text,738,y,{...serif,size:44,color:i===2?gold:cream}));
  }
  if(m.t<10)group(ctx,{opacity:m.range(2,3)*(1-m.range(8,8.8))},()=>label(ctx,"je 1 cm²",470,222,{...serif,size:60,color:gold}));
}
function circles({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const r=62,rows=[[-1,0,1,2],[-1.5,-.5,.5,1.5,2.5],[-1,0,1,2]],pts=[];
  for(const [j,row] of rows.entries())for(const i of row)pts.push([360+i*2*r,220+(j-1)*r*Math.sqrt(3)]);
  const gap=m.range(3,4.6);
  if(gap>0)group(ctx,{opacity:gap},()=>{
    // Gaps between three neighbours, drawn first and covered by the cells.
    for(const [i,a] of pts.entries())for(const [j,b] of pts.entries())for(const [k,c] of pts.entries()){
      if(i<j&&j<k&&[[a,b],[b,c],[a,c]].every(([p,q])=>Math.hypot(p[0]-q[0],p[1]-q[1])<2.1*r))polygon(ctx,[a,b,c],"#ff7f55");
    }
  });
  for(const [i,p] of pts.entries())group(ctx,{opacity:m.range(.1+i*.12,.8+i*.12)},()=>cell(ctx,around(60,r-2,...p),i%3,{wall:5}));
}
function gold1999({ctx,m}){
  const u=m.range(0,9);
  hive(ctx,{x:mix(520,600,u),y:310,z:mix(1.05,1.45,u)});
  crowd(ctx,m,m.range(8,10));
  group(ctx,{opacity:m.range(2,3.2)*(1-m.range(8.4,9.4))},()=>{
    dot(ctx,440,220,150,"#1c0b04a6");label(ctx,"1999",440,222,{...serif,size:104,color:gold});
  });
}

sequence([
  {paint:dark,paper:"night",width:W,height:H,lines:[
    [0,"Im Bienenstock ist es dunkel. Trotzdem bauen die Bienen Tausende Zellen aus Wachs."],
    [8,"Fast jede hat sechs Ecken. Warum gerade sechs?"]]},
  {paint:fit,paper:"night",width:W,height:H,lines:[
    [16,"Die Zellen sollen lückenlos aneinanderliegen. Rund um einen Punkt sind 360 Grad Platz."],
    [25,"Ein gleichseitiges Dreieck hat Winkel von 60 Grad. Sechs davon füllen den Kreis."],
    [36,"Beim Quadrat sind es 90 Grad. Vier passen."],
    [46,"In einem Fünfeck stecken drei Dreiecke. Das sind 540 Grad für fünf gleiche Ecken.","540° : 5 = 108°"],
    [52.5,"Jede Ecke hat 108 Grad. Drei passen hinein, dann bleibt eine Lücke."],
    [59,"Das Sechseck hat Winkel von 120 Grad. Drei füllen den Kreis genau."],
    [69,"Mit noch mehr Ecken wird der Winkel größer als 120 Grad. Dann sind drei schon zu viel."]]},
  {paint:rims,paper:"night",width:W,height:H,lines:[
    [80,"Drei Formen bleiben übrig. Jede dieser Zellen ist einen Quadratzentimeter groß."],
    [88.5,"Wachs macht Arbeit. Rollen wir die Ränder aus: Wer braucht am wenigsten Wand?"],
    [100,"Das Sechseck. Gleich viel Platz, aber der kürzeste Rand von allen dreien."]]},
  {paint:circles,paper:"night",width:W,height:H,lines:[
    [108,"Ein Kreis hätte noch weniger Rand. Aber zwischen Kreisen bleibt immer etwas frei."]]},
  {paint:gold1999,paper:"night",width:W,height:H,lines:[
    [118,"Geht es mit irgendeiner anderen Form sparsamer? Nein. Ganz bewiesen wurde das erst 1999."],
    [128,"Da bauten die Bienen schon seit Millionen Jahren so."]]}
],{cover:67});
