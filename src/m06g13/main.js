import { sequence } from "../../shared/math/stage/sequence.js";
import { mix,clamp } from "../../shared/math/core/numbers.js";
import { W,H,HOME,KM,GROUND,km,ground,storm,front,board,glow,group,line,dot,box,label } from "./storm.js";

const gold="#ffd36b",cream="#fff3cf",sea="#9fe0dc";
const number=(ctx,text,x=214,y=104,size=124)=>label(ctx,text,x,y,{face:"Fraunces",size,color:gold,halo:"#141d33",haloWidth:6});
const flash=(m,t)=>m.reduced?+(m.t>=t&&m.t<t+1.2):clamp((m.t-t)/.08)*(1-m.range(t+.25,t+1.3));
// Two strokes of lightning, counted in real time.
const strokes=[{at:9,k:3,n:9},{at:35,k:2,n:6}];
function count({ctx,m}){
  const near=m.range(31,34.5),k=mix(3,2,near);
  ground(ctx,{scale:m.range(19,20.5)});
  const f=Math.max(...strokes.map(s=>flash(m,s.at)));
  storm(ctx,k,{flash:f,t:m.t,calm:m.reduced});
  for(const s of strokes){
    const dt=m.t-s.at;
    if(dt>0&&dt<s.n+.7)front(ctx,s.k,dt,1-clamp((dt-s.n)/.7));
    if(dt>=1&&dt<s.n+(s.at===9?9.6:14))number(ctx,String(Math.min(s.n,Math.floor(dt))));
    if(dt>=s.n&&dt<s.n+1.4)glow(ctx,HOME,GROUND-34,110+70*(dt-s.n),1-clamp((dt-s.n)/1.4));
  }
  if(m.t>=18.5&&m.t<31||m.t>=42)for(let i=1;i<=(m.t<31?3:2);i++){
    const base=m.t<31?21:42.6,o=m.range(base+i*.9,base+i*.9+.6)*(m.t<31?1-m.range(30,31):1);
    group(ctx,{opacity:o},()=>{line(ctx,[[km(i-1)+6,370],[km(i)-6,370]],gold,6);label(ctx,"3 s",km(i-.5),338,{size:36,color:gold,weight:700,halo:"#26364a",haloWidth:5});});
  }
  if(m.t>=28&&m.t<31)group(ctx,{opacity:m.range(28,28.8)*(1-m.range(30.2,31))},()=>label(ctx,"3 km",400,104,{face:"Fraunces",size:92,color:sea,halo:"#141d33",haloWidth:6}));
  if(m.t>=42)group(ctx,{opacity:m.range(45,45.8)},()=>label(ctx,"2 km",214,204,{face:"Fraunces",size:78,color:sea,halo:"#141d33",haloWidth:6}));
}
function graph({ctx,m}){
  ctx.drawImage(board,0,0,W,H);
  const far=m.range(17.5,19.5),sx=mix(46,20,far),sy=mix(70,20*280/210,far);
  const p=(s,k)=>[130+s*sx,372-k*sy];
  line(ctx,[[130,40],[130,372],[800,372]],cream,3);
  label(ctx,"km",92,40,{size:34,color:cream,weight:600});label(ctx,"Sekunden",860,445,{size:34,color:cream,weight:600,align:"right"});
  const u=m.range(4,6.5),end=mix(mix(9,12,m.range(10,11.5)),30,far);
  line(ctx,[p(0,0),p(end*u,end*u/3)],sea,5);
  const show=[[3,1,1],[6,2,1.8],[9,3,2.6],[12,4,11.5],[30,10,19.6]];
  for(const [s,k,t] of show){
    const o=m.range(t,t+.6);if(o<=0)continue;
    const crowd=far>0&&(s===3||s===6||s===9||s===12)?1-far:1;
    group(ctx,{opacity:o},()=>{
      const [x,y]=p(s,k);line(ctx,[[130,y],[x,y],[x,372]],"#fff3cf59",2.4,[7,7]);dot(ctx,x,y,s>9?13:10,s>9?gold:sea,"#0c1524",2);
      group(ctx,{opacity:crowd},()=>{label(ctx,String(s),x,402,{size:36,color:s>9?gold:cream,weight:700});label(ctx,String(k),106,y,{size:36,color:s>9?gold:cream,weight:700,align:"right"});});
    });
  }
}
function shelter({ctx,m}){
  const away=m.range(9,14);
  ground(ctx,{scale:0});storm(ctx,mix(1.7,4.1,away),{flash:Math.max(flash(m,1.2),flash(m,10)*.7),t:m.t,calm:m.reduced,opacity:1-.4*away});
  glow(ctx,HOME,GROUND-24,170+10*Math.sin(m.reduced?0:m.t));
  if(m.t<8.8)group(ctx,{opacity:m.range(2,3)*(1-m.range(8,8.8))},()=>{number(ctx,"Sofort ins Haus",430,300,64);});
  if(away>0)group(ctx,{opacity:away},()=>{for(let i=0;i<34;i++)dot(ctx,(i*173)%560+10,(i*71)%190+12,1+(i%3)*.6,"#fff6d8");});
}

sequence([
  {paint:count,paper:"night",width:W,height:H,lines:[
    [0,"Wir sind im Haus. Draußen zieht ein Gewitter auf. Wie weit sind die beiden Blitze im Film entfernt?"],
    [8.5,"Ein Blitz! Den siehst du sofort. Der Donner braucht länger. Zähl mit, bis er da ist."],
    [18.5,"Neun Sekunden. In drei Sekunden schafft der Donner etwa einen Kilometer."],
    [28,"Dreimal drei Sekunden, also drei Kilometer.","9 : 3 = 3"],
    [34.5,"Der nächste Blitz. Zähl wieder mit."],
    [42,"Sechs Sekunden. Wie weit ist es jetzt? Zwei Kilometer. Das Gewitter kommt näher."]]},
  {paint:graph,paper:"night",width:W,height:H,lines:[
    [50,"Doppelt so viele Sekunden, doppelt so weit. Die Punkte liegen auf einer Geraden durch null."],
    [59,"Und bei zwölf Sekunden? Geh auf der Geraden weiter. Vier Kilometer."],
    [67,"30 Sekunden entsprechen etwa zehn Kilometern. Auch dann kann es gefährlich sein."]]},
  {paint:shelter,paper:"night",width:W,height:H,lines:[
    [75,"Hörst du draußen Donner, geh sofort in ein festes Gebäude. Warte nicht erst aufs Zählen."],
    [84,"Die Zeit verrät ungefähr, wie weit der Blitz weg war. Sie sagt dir nicht, ob es draußen sicher ist."]]}
],{cover:39});
