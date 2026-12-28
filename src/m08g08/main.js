import { sequence } from "../../shared/math/stage/sequence.js";
import { group,line,dot,polygon } from "../../shared/math/view/draw.js";
import { track } from "../../shared/math/core/motion.js";
import { mix } from "../../shared/math/core/numbers.js";
import { polar } from "./place.js";
import { W,H,table,nail,sheet,pencil,mark,plate,balance } from "./table.js";

const C=[440,236],R=172,A=polar(C,R,180),B=polar(C,R,0);
const gold="#ffd36b";
// The corner always sees both nails under a right angle, so its place is a point of the circle.
const turn=track([10,64],[16.5,64],[19,98],[21,98],[23,134],[25,134],[27,163],[27.8,163],[33.4,13]);
const placed=[[64,12],[98,19.9],[134,23.9],[163,27.3]],swept=[150,142,124,114,106,89,81,72,56,47,38,30,21,13];
const below=[-165,-150,-137,-124,-110,-97,-84,-70,-57,-44,-30,-16];
function draw({ctx,m}){
  ctx.drawImage(table,0,0,W,H);
  const d=m.at(turn),p=polar(C,R,d);
  const inn=m.range(7,10),away=m.range(34,35.6);
  if(inn>0&&away<1)group(ctx,{y:(1-inn+away)*430},()=>sheet(ctx,p,A,B));
  for(const [k,t] of placed)mark(ctx,polar(C,R,k),m.range(t,t+.25));
  for(const k of swept)if(m.t>27.8&&d<=k+.01)mark(ctx,polar(C,R,k));
  for(const [i,k] of below.entries())mark(ctx,polar(C,R,k),m.range(34.6+i*.12,34.9+i*.12));
  const round=m.range(36.5,40);
  if(round>0){
    const q=Array.from({length:Math.ceil(120*round)+1},(_,i)=>polar(C,R,180-Math.min(360*round,i*3)));
    line(ctx,q,"#ffd36b40",16);line(ctx,q,gold,4.5);
  }
  const across=m.range(45,47);
  if(across>0){line(ctx,[A,[mix(A[0],B[0],across),A[1]]],"#ff9d7a",4);if(across===1)mark(ctx,C,m.range(47,48),8,"#ff9d7a");}
  nail(ctx,A);nail(ctx,B);
  const writes=[[10.6,12.6,64],[19.2,20.6,98],[23.2,24.7,134]].find(([a,b])=>m.t>=a&&m.t<b);
  if(writes)pencil(ctx,polar(C,R,writes[2]),m.range(writes[0],writes[0]+.4));
}
const P=[440,231],Q=178;
// Corner angle, one crossing, and when the sheet arrives, marks and leaves.
const tries=[{corner:112,cross:24,at:7.5,mark:12,off:16.5,line:18},{corner:-28,cross:78,at:25,mark:27.5,off:29.5,line:31}];
function middle({ctx,m}){
  ctx.drawImage(table,0,0,W,H);plate(ctx,P,Q);
  for(const s of tries){
    const u=polar(P,Q,s.cross),v=polar(P,Q,s.cross+180),c=polar(P,Q,s.corner),l=m.range(s.line,s.line+1.8);
    if(l>0){line(ctx,[u,[mix(u[0],v[0],l),mix(u[1],v[1],l)]],"#fffaf0",8);line(ctx,[u,[mix(u[0],v[0],l),mix(u[1],v[1],l)]],"#b8432e",4);}
    const inn=m.range(s.at,s.at+2),off=m.range(s.off,s.off+1.4),far=1-inn+off;
    if(inn>0&&off<1){
      const dx=(P[0]-c[0])/Q,dy=(P[1]-c[1])/Q;
      group(ctx,{x:dx*far*620,y:dy*far*620},()=>sheet(ctx,c,u,v,{opacity:.94}));
    }
    for(const q of [u,v])mark(ctx,q,m.range(s.mark,s.mark+.5),9,gold);
  }
  const o=m.range(35,36);
  if(o>0){dot(ctx,...P,34*o,"#ffd36b59");mark(ctx,P,o,10,gold);}
}
function spin({ctx,m}){balance(ctx,{t:m.t,calm:m.reduced});}
function why({ctx,m}){
  ctx.drawImage(table,0,0,W,H);
  const d=m.reduced?64:64+34*Math.sin(Math.max(0,m.t-1)*.42),p=polar(C,R,d);
  const o=m.range(9,10.4);
  if(o>0)group(ctx,{opacity:o},()=>{polygon(ctx,[A,p,C],"#5cc0c88c");polygon(ctx,[B,p,C],"#ff9d7a8c");});
  line(ctx,Array.from({length:121},(_,i)=>polar(C,R,i*3)),"#ffd36b8c",3);
  line(ctx,[A,p,B],"#fff3cf",4);line(ctx,[A,B],"#fff3cf",3);
  const u=m.range(4,6);
  if(u>0)line(ctx,[p,[mix(p[0],C[0],u),mix(p[1],C[1],u)]],gold,6);
  // Equal sides carry the same small stroke.
  if(o>0)group(ctx,{opacity:o},()=>{for(const [a,b] of [[A,C],[p,C],[B,C]]){const x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*12,(b[0]-a[0])/l*12];line(ctx,[[x-n[0],y-n[1]],[x+n[0],y+n[1]]],"#2b170b",9);line(ctx,[[x-n[0],y-n[1]],[x+n[0],y+n[1]]],gold,5);}});
  const [e,f]=[A,B].map(q=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[0]-p[0])/l*26,(q[1]-p[1])/l*26];});
  line(ctx,[[p[0]+e[0],p[1]+e[1]],[p[0]+e[0]+f[0],p[1]+e[1]+f[1]],[p[0]+f[0],p[1]+f[1]]],"#fff3cf",3);
  mark(ctx,p,1,9);mark(ctx,C,1,8,"#ff9d7a");nail(ctx,A);nail(ctx,B);
}

sequence([
  {paint:draw,paper:"night",width:W,height:H,lines:[
    [0,"Zwei Nägel, ein Blatt Papier und ein Stift. Mehr brauchst du nicht."],
    [6.5,"Schieb eine Ecke des Blatts zwischen den Nägeln durch, bis beide Kanten anliegen. Dort kommt ein Punkt hin."],
    [16.5,"Jetzt dreh das Blatt ein wenig. Die Kanten bleiben an den Nägeln, die Ecke wandert."],
    [25,"Punkt für Punkt. Welche Linie entsteht da?"],
    [36.5,"Ein Kreis. Gezeichnet mit einem Blatt, das nur gerade Kanten hat."],
    [44.5,"Die beiden Nägel liegen sich darin genau gegenüber."]]},
  {paint:middle,paper:"night",width:W,height:H,lines:[
    [52,"Das klappt auch rückwärts. Wo ist die Mitte dieses Tellers?"],
    [59,"Leg eine Papierecke genau auf den Rand. Wo die Kanten ihn noch einmal treffen, machst du zwei Punkte."],
    [69,"Verbinde sie. Diese Linie geht durch die Mitte."],
    [76.5,"Noch einmal an einer anderen Stelle."],
    [86,"Wo sich die Linien kreuzen, ist die Mitte. Ganz ohne Zirkel und ohne zu messen."]]},
  {paint:spin,paper:"night",width:W,height:H,lines:[
    [94,"Genau dort balanciert der Teller."]]},
  {paint:why,paper:"night",width:W,height:H,lines:[
    [101,"Warum klappt das bei jeder rechten Ecke? Zieh eine Linie von der Ecke zur Mitte."],
    [110,"Zwei Dreiecke, und jedes hat zwei gleich lange Seiten. Darin steckt der Beweis."]]}
],{cover:42});
