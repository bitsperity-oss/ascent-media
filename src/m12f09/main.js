import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,GROUND,board,road,spot,mate,path,wheel,firefly,steel,group,line,polygon,dot,box,label,glow } from "./wheel.js";

const cream="#fff3cf",gold="#ffd36b",sea="#7fd3cc",lime="#e6ff9a",TAU=Math.PI*2;
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#10231f",haloWidth:7,...o});
function rolling({ctx,m}){
  ctx.drawImage(road,0,0,W,H);const r=60,x0=46,t=m.range(1.5,9.2,q=>q)*2*TAU,fill=m.range(12,13.5);
  if(fill>0)group(ctx,{opacity:fill*.45},()=>polygon(ctx,path(spot,x0,GROUND,r,0,TAU),gold));
  if(t>0)line(ctx,path(spot,x0,GROUND,r,0,t),lime,5);
  wheel(ctx,x0+r*t,GROUND-r,r,t);
  if(fill>0)group(ctx,{opacity:fill},()=>text(ctx,"?",x0+r*Math.PI,GROUND-52,{size:92,face:"Fraunces"}));
}
function weigh({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const drop=[2.6,4.6,6.6].map(t=>m.range(t,t+.7,q=>q*q)),load=drop.reduce((s,v)=>s+(v>=1?1:0),0),since=m.t-7.3;
  const settle=[1,.72,.42][load]??0,swing=load===3&&since>0&&!m.reduced?.09*Math.exp(-since*.8)*Math.cos(since*3.4):0;
  const a=-.2*settle-swing,P=[440,86],arm=236,L=[P[0]-arm*Math.cos(a),P[1]-arm*Math.sin(a)],R=[P[0]+arm*Math.cos(a),P[1]+arm*Math.sin(a)],r=42;
  box(ctx,300,430,280,16,"#7a5334",8);line(ctx,[[440,432],P],"#a97b4d",13);line(ctx,[L,R],"#d7a86c",11);dot(ctx,...P,13,"#f1d3a2","#7a5334",3);
  for(const [x,y] of [L,R]){line(ctx,[[x,y],[x-138,y+236]],"#d7c6a477",2.5);line(ctx,[[x,y],[x+138,y+236]],"#d7c6a477",2.5);box(ctx,x-150,y+236,300,12,"#d7a86c",6);}
  const y=L[1]+234;polygon(ctx,path(spot,L[0]-Math.PI*r,y,r,0,TAU),steel(ctx,y-2*r,y),"#f8fbfc",3);
  const Y=R[1]+234;[[-r-2,-r],[r+2,-r],[0,-r-r*1.77]].forEach(([dx,dy],i)=>{if(drop[i]>0){const h=(1-drop[i])*-300;dot(ctx,R[0]+dx,Y+dy+h,r,steel(ctx,Y+dy+h-r,Y+dy+h+r),"#f8fbfc",3);dot(ctx,R[0]+dx,Y+dy+h,5,"#5c6a72");}});
}
const X=34,Y=404,R=94,WX=X+TAU*R+138,WY=Y-R;
const under=(ctx,o)=>group(ctx,{opacity:o},()=>polygon(ctx,path(mate,X,Y,R,0,TAU),"#ffd36bc0"));
const base=ctx=>line(ctx,[[X-14,Y],[W-14,Y]],cream,3);
function second({ctx,m}){
  ctx.drawImage(board,0,0,W,H);base(ctx);
  const t=m.range(1.5,9,q=>q)*TAU,h=[X+R*t,Y-R],p=spot(X,Y,R,t),q=mate(X,Y,R,t),rect=m.range(11.5,13),fill=m.range(14.5,16);
  if(rect>0)group(ctx,{opacity:rect},()=>{ctx.fillStyle="#ffffff12";ctx.fillRect(X,Y-2*R,TAU*R,2*R);polygon(ctx,[[X,Y],[X+TAU*R,Y],[X+TAU*R,Y-2*R],[X,Y-2*R]],null,cream,3);text(ctx,"4 Räder",X+Math.PI*R,Y-2*R-40,{size:46});});
  if(fill>0){under(ctx,fill);group(ctx,{opacity:fill},()=>text(ctx,"2 Räder",X+Math.PI*R,Y-62,{size:52,color:"#fff8e2"}));}
  line(ctx,path(spot,X,Y,R,0,TAU),"#e6ff9a88",3);if(t>0)line(ctx,path(mate,X,Y,R,0,t),gold,6);
  const o=1-m.range(9.5,10.5);if(o>0)group(ctx,{opacity:o},()=>{wheel(ctx,...h,R,t);line(ctx,[[h[0],Y],[h[0],Y-2*R-24]],cream,3,[8,9]);line(ctx,[p,q],"#ffffff",4);dot(ctx,...q,9,gold,"#ffffff",3);});
}
const N=16; // Horizontal slices between both curves, left and right, slide over into the wheel.
function slices({ctx,m}){
  ctx.drawImage(board,0,0,W,H);base(ctx);under(ctx,.38);
  const cut=m.range(1.5,3.5);dot(ctx,WX,WY,R,null,"#c9d3da",4);
  for(let i=0;i<N;i++){
    const go=m.range(8.5+i*.42,10.4+i*.42),gap=.035*cut;
    for(const side of [0,1]){
      const pts=[],K=6,flip=x=>side?2*(X+Math.PI*R)-x:x,ts=Array.from({length:K+1},(_,k)=>Math.acos(1-2*mix(i+gap*2,i+1-gap*2,k/K)/N));
      for(const t of ts)pts.push([t,0]);for(const t of [...ts].reverse())pts.push([t,1]);
      // In the wheel the inner end of each slice lies on the vertical axis.
      const place=([t,inner])=>{const y=Y-R*(1-Math.cos(t)),from=flip(X+R*(inner?t:t-Math.sin(t))),half=R*Math.sin(t),to=WX+(inner?0:side?half:-half);return [mix(from,to,go),y-Math.sin(Math.PI*go)*26];};
      polygon(ctx,pts.map(place),i%2?"#7fd3cc":"#5bb9b4");
    }
  }
  line(ctx,path(spot,X,Y,R,0,TAU),"#e6ff9acc",4);line(ctx,path(mate,X,Y,R,0,TAU),gold,4);
  const o=m.range(17.5,18.5);if(o>0)group(ctx,{opacity:o},()=>text(ctx,"1 Rad",WX,WY-R-40,{size:46,color:sea}));
}
function three({ctx,m}){
  ctx.drawImage(board,0,0,W,H);base(ctx);under(ctx,1);const all=path(spot,X,Y,R,0,TAU),low=path(mate,X,Y,R,0,TAU);
  for(const s of [0,1]){const a=path(spot,X,Y,R,s*Math.PI,(s+1)*Math.PI),b=path(mate,X,Y,R,s*Math.PI,(s+1)*Math.PI);polygon(ctx,[...a,...b.reverse()],sea);}
  line(ctx,all,"#f4ffd0",6);
  [0,1,2].forEach(i=>{const u=m.range(1+i*1.2,2+i*1.2);if(u>0)group(ctx,{opacity:u,x:104+i*178,y:98,sx:.7+.3*u},()=>{dot(ctx,0,0,58,i<2?"#ffd36bd8":"#7fd3ccd8","#ffffff",4);dot(ctx,0,0,6,"#ffffff");if(i<2)text(ctx,"+",89,0,{size:54});});});
  wheel(ctx,WX,WY,R,0,0);const o=m.range(4.5,5.5);if(o>0)group(ctx,{opacity:o},()=>text(ctx,"= 3 Räder",706,98,{size:58,color:gold,face:"Fraunces"}));
  if(m.t>5)firefly(ctx,...spot(X,Y,R,m.reduced?2:Math.min(TAU,(m.t-5)*.7)));
}

sequence([
  {paint:rolling,paper:"night",width:W,height:H,lines:[
    [0,"Nacht. Ein Rad rollt, und an seinem Rand sitzt ein Glühwürmchen. Welche Spur zeichnet es?"],
    [10,"Bogen für Bogen, mit scharfen Spitzen am Boden. Wie groß ist die Fläche unter so einem Bogen?"]]},
  {paint:weigh,paper:"night",width:W,height:H,lines:[
    [20.5,"Galilei soll es gewogen haben: Bogen und Räder aus Blech geschnitten und auf die Waage gelegt."],
    [29.5,"Ungefähr drei Räder. Aber ungefähr ist noch kein Beweis."]]},
  {paint:second,paper:"night",width:W,height:H,lines:[
    [37.5,"Zeichne eine zweite Kurve dazu. Sie steigt und sinkt mit dem Glühwürmchen, bleibt aber immer genau über oder unter der Nabe."],
    [48.5,"Sie halbiert das Rechteck um den Bogen. Es ist so groß wie vier Räder, also liegen unter ihr zwei.","2πr · 2r = 4 · πr²"]]},
  {paint:slices,paper:"night",width:W,height:H,lines:[
    [59.5,"Bleibt das Stück zwischen den Kurven. Schneide es waagerecht in dünne Streifen."],
    [67.5,"Links und rechts zusammen sind sie auf jeder Höhe genau so breit wie das Rad. Schieb sie hinüber, und das Rad ist voll."]]},
  {paint:three,paper:"night",width:W,height:H,lines:[
    [79,"Zwei Räder und noch eins. Unter dem Bogen liegen genau drei.","A = 3πr²"],
    [87,"Die Waage lag richtig. Jetzt weißt du auch, warum."]]}
],{cover:7});
