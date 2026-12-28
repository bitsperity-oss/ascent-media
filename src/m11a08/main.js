import { sequence } from "../../shared/math/stage/sequence.js";
import { mix } from "../../shared/math/core/numbers.js";
import { W,H,EDGE,TOP,board,sky,cliff,brick,reach,group,line,polygon,dot,box,label,glow } from "./stack.js";

const cream="#fff3cf",gold="#ffd36b",sea="#9fe0dc",rose="#ff9a7d";
const text=(ctx,s,x,y,o={})=>label(ctx,s,x,y,{size:38,color:cream,weight:600,halo:"#0d1733",haloWidth:7,...o});
const L=250,T=44;
function one({ctx,m}){
  ctx.drawImage(cliff,0,0,W,H);
  const go=m.range(2,6),half=m.range(6.5,7.5),far=m.range(11,12.5),fall=m.range(12.5,14.5,t=>t*t);
  const x=EDGE+L*(.5*go+.1*far);
  if(fall>0)group(ctx,{x:EDGE,y:TOP},()=>group(ctx,{angle:Math.min(1.5,fall*2.4),y:fall*fall*360,x:fall*60},()=>brick(ctx,.6*L,0,L,T,0)));
  else brick(ctx,x,TOP,L,T,0);
  if(half>0&&far<.2)group(ctx,{opacity:half*(1-far*5)},()=>{line(ctx,[[EDGE,TOP-70],[EDGE+L/2,TOP-70]],gold,5);for(const q of [EDGE,EDGE+L/2])line(ctx,[[q,TOP-82],[q,TOP-58]],gold,5);text(ctx,"1/2",EDGE+L/4,TOP-108,{color:gold,size:46});});
}
// Each new block goes under the others, then all of them move out together.
function stack(ctx,n,slide){
  for(let k=1;k<=n;k++)brick(ctx,EDGE+L*(reach(k,n-1)+(k===n?.0:0)+slide*.5/n),TOP-(n-k)*T,L,T,k-1);
}
const steps=[2,12.5,16.5];
function build({ctx,m}){
  ctx.drawImage(cliff,0,0,W,H);
  let n=1;for(const t of steps)if(m.t>t)n++;
  const t0=n>1?steps[n-2]:-9,lift=m.range(t0,t0+1),slide=n>1?m.range(t0+1.2,t0+2.8):1;
  if(lift<1){for(let k=1;k<n;k++)brick(ctx,EDGE+L*reach(k,n-1),TOP-(n-1-k+lift)*T,L,T,k-1);group(ctx,{opacity:lift},()=>brick(ctx,EDGE,TOP,L,T,n-1));}
  else stack(ctx,n,slide);
  const over=n>1?reach(1,n-1)+slide*.5/n:.5,x=EDGE+L*over,o=m.range(4,5);
  if(slide>=1&&o>0)group(ctx,{opacity:Math.min(o,m.range(t0+2.8,t0+3.5))},()=>{line(ctx,[[EDGE,TOP-n*T-30],[EDGE,TOP+6]],"#fff3cfaa",3,[9,8]);glow(ctx,EDGE,TOP-n*T/2,34);dot(ctx,EDGE,TOP-n*T/2,9,"#ffffff","#10231f",3);if(n===2)text(ctx,"Schwerpunkt",EDGE-22,TOP-n*T/2,{align:"right",size:36});});
  const label1=["","1/2","1/4","1/6","1/8"][n];if(n>1&&slide>0)group(ctx,{opacity:m.range(t0+1.4,t0+2.2)},()=>text(ctx,"+ "+label1,EDGE+L*.5/n+30,TOP+34,{color:gold,size:44,align:"left"}));
  const end=m.range(20,21.2);if(end>0)group(ctx,{opacity:end},()=>{line(ctx,[[EDGE,TOP-4*T-14],[EDGE,TOP-4*T-60]],gold,4);line(ctx,[[x-L,TOP-4*T-14],[x-L,TOP-4*T-60]],gold,4);text(ctx,"ganz draußen",x-L/2+20,TOP-4*T-52,{color:gold,size:42});});
}
const X=70,U=246,Y1=150,Y2=330;
function track(ctx,y,shown,step,color){
  let x=0;for(let i=0;i<Math.min(900,Math.ceil(shown));i++){const d=step(i+1)*Math.min(1,shown-i),a=X+x*U,b=X+(x+d)*U;if(a>W)break;ctx.beginPath();ctx.ellipse((a+b)/2,y,(b-a)/2,Math.min(56,(b-a)*.5),0,Math.PI,0);ctx.lineWidth=i<9?4:1.6;ctx.strokeStyle=color;ctx.stroke();x+=d;}
  glow(ctx,X+x*U,y,30);dot(ctx,X+x*U,y,8,"#ffffff");
}
function compare({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const first=m.range(8,17,t=>t),second=m.range(1.5,7,t=>t)*4+(m.t>19.5?m.range(19.5,27.5,t=>t**4)*500:0);
  for(const [y,o] of [[Y2,1],[Y1,m.range(7.5,8.5)]])if(o>0)group(ctx,{opacity:o},()=>{line(ctx,[[X,y],[W,y]],cream,3);for(const v of [0,1,2,3]){line(ctx,[[X+v*U,y-9],[X+v*U,y+9]],cream,3);text(ctx,String(v),X+v*U,y+38,{size:36,halo:"#10231f"});}});
  track(ctx,Y2,second,i=>.5/i,gold);
  if(first>0)track(ctx,Y1,first*14,i=>2**-i,sea);
  const wall=m.range(12,13.5);if(wall>0)group(ctx,{opacity:wall},()=>{line(ctx,[[X+U,Y1-88],[X+U,Y1+14]],rose,6);text(ctx,"Schluss bei 1",X+U+24,Y1-62,{align:"left",size:40,color:rose,halo:"#10231f"});});
}
const marks=[[31,2],[227,3],[1674,4]];
function tall({ctx,m}){
  const far=m.range(10.5,12);ctx.drawImage(sky,0,0,W,H);
  if(far<1)group(ctx,{opacity:1-far},()=>{
    const n=Math.round(4*Math.exp(m.range(.5,2.5)*Math.log(31/4)+m.range(4,5.5)*Math.log(227/31)+m.range(7,8.5)*Math.log(1674/227))),u=132,h=Math.min(22,356/n),base=416,e=250;
    box(ctx,0,base,e,60,"#6d5f51");line(ctx,[[0,base],[e,base]],"#e2cfa9",4);
    if(h>3)for(let k=n;k>=1;k--)brick(ctx,e+u*reach(k,n),base-(n-k)*h,u,h,k);
    else{const right=[];let s=0;for(let k=n;k>=1;k--){s+=.5/k;right.push([e+u*s,base-(n-k)*h],[e+u*s,base-(n-k+1)*h]);}polygon(ctx,[...right,...right.map(([x,y])=>[x-u,y]).reverse()],"#e3a864","#ffe0a6",2);}
    for(let v=1;v<=4;v++){const on=reach(1,n)>=v;line(ctx,[[e+u*v,base-3],[e+u*v,base+12]],on?gold:cream,4);text(ctx,String(v),e+u*v,base+30,{size:34,color:on?gold:cream});}
    text(ctx,n.toLocaleString("de-DE")+" Steine",26,54,{align:"left",size:52,face:"Fraunces"});
  });
  if(far>0)group(ctx,{opacity:far},()=>{
    const y=250,a=[120,y],b=[742,y],u=m.range(12,16.5,t=>t);
    glow(ctx,...b,190,.9,"255,214,120");dot(ctx,...b,58,"#ffe08a");dot(ctx,...a,17,"#5aa9d8","#cfeaff",2);
    const way=u*2,x=way<1?mix(a[0],b[0],way):mix(b[0],a[0],way-1);
    line(ctx,[[a[0],y-26],[way<1?x:b[0],y-26]],"#e8b26a",9);if(way>1)line(ctx,[[b[0],y+26],[x,y+26]],"#e8b26a",9);
    group(ctx,{opacity:m.range(13,14)},()=>text(ctx,"15 Längen",430,y-84,{color:gold,size:48}));text(ctx,"Erde",a[0],y+82);text(ctx,"Sonne",b[0],y+104);
  });
}

sequence([
  {paint:one,paper:"night",width:W,height:H,lines:[
    [0,"Stapel Steine über die Kante, ganz ohne Kleber. Wie weit kommt der oberste hinaus?"],
    [9.5,"Einer allein schafft eine halbe Länge. Ein bisschen mehr, und er kippt."]]},
  {paint:build,paper:"night",width:W,height:H,lines:[
    [18.5,"Schieb einen zweiten darunter. Zusammen dürfen sie noch ein Viertel weiter, dann liegt ihr Schwerpunkt genau über der Kante.","1/2 + 1/4"],
    [30,"Der dritte bringt ein Sechstel, der vierte ein Achtel. Jetzt schwebt der oberste Stein ganz über dem Abgrund.","1/2 + 1/4 + 1/6 + 1/8 ≈ 1,04"]]},
  {paint:compare,paper:"night",width:W,height:H,lines:[
    [42.5,"Die Schritte werden immer kleiner. Dann muss doch irgendwo Schluss sein?"],
    [50.5,"Wenn sich jeder Schritt halbiert, ja: Dann kommst du nie über die Eins hinaus.","1/2 + 1/4 + 1/8 + 1/16 + … → 1"],
    [61.5,"Beim Turm schrumpfen die Schritte langsamer. Und er wandert über jede Marke."]]},
  {paint:tall,paper:"night",width:W,height:H,lines:[
    [71,"Mit 31 Steinen ragt er zwei Längen hinaus, mit 227 drei, mit 1674 vier."],
    [81,"Für 15 Längen würden flache Ziegel, gestapelt, bis zur Sonne reichen und wieder zurück."],
    [90,"Immer kleinere Schritte, und trotzdem kein Ende."]]}
],{cover:40});
