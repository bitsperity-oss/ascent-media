import { live } from "../../shared/math/stage/live.js";
import { channel,current } from "../../shared/math/view/current.js";
import { bank } from "../../shared/math/material/bank.js";
import { label,box,line,dot } from "../../shared/math/view/draw.js";
import { sprout } from "../../shared/math/view/garden.js";
import { distribute } from "../../shared/math/models/flow.js";
import { Fraction } from "../../shared/math/core/numbers.js";

const rows=[75,219,362];
const head=channel([[-40,194],[52,207],[161,227]]);
const water=rows.map(y=>channel([[161,227],[279,y],[382,y],[467,y+6],[562,y]]));
const beds=rows.map(y=>channel([[562,y],[690,y-6],[782,y]]));
const returnWays=rows.map(y=>channel([[562,y],[674,y],[771,219]]));
const river=channel([[771,219],[839,233],[918,195]]);
const paths=returnWays.concat(river);
const base=new Map();
const gates=v=>[v.a,v.b,v.c];
const total=v=>v.a+v.b+v.c;
const read=(v,n)=>total(v)?String(new Fraction(12*n,total(v))):"0";
function view({ctx,m,model:v}){
  if(!base.has(v.join))base.set(v.join,bank(880,440,[head,...water,...(v.join?paths:beds)],{bed:67}));
  ctx.drawImage(base.get(v.join),0,0,880,440);
  const t=m.t;
  const openings=gates(v),flow=distribute(12,openings);
  if(total(v)){
    current(ctx,head,{t,width:59});
    if(v.join)current(ctx,river,{t,width:59});
  }
  for(const [i,y] of rows.entries()){
    const k=openings[i],a=4.9*flow[i];
    current(ctx,water[i],{t,width:a});
    current(ctx,v.join?returnWays[i]:beds[i],{t,width:a});
    const x=339;
    for(const dir of [-1,1]){
      const h=46-10*k;
      box(ctx,x-14,dir===-1?y-46:y+46-h,28,h,"#9f5128",4,"#5b331c");
      line(ctx,[[x-9,y+dir*43],[x-9,y+dir*(47-h)]],"#ffce87",3);
      dot(ctx,x,y+dir*41,7,"#efd799","#6f411d");
    }
    box(ctx,415,y-28,122,56,"#fdf8def2",24);
    label(ctx,"ABC"[i]+"  "+read(v,k),476,y,{size:31,color:"#153835",face:"Fraunces",max:109});
    if(!v.join) {
      box(ctx,714,y-58,148,116,"#59391f",10);
      box(ctx,720,y-52,136,104,k?"#764224":"#ba8255",7);
      for(let j=0;j<12;j++)sprout(ctx,739+33*(j%4),y-32+32*Math.floor(j/4),k?22:9,j*53+i);
    }
  }
  for(const [x,y,text] of [[91,130,total(v)?"12 l/min":"zu"],...(v.join?[[803,134,(total(v)?12:0)+" l/min"]]:[])]){
    box(ctx,x-69,y-25,138,50,"#173f32eb",23);
    label(ctx,text,x,y,{size:27,color:"#fff5d5"});
  }
}
function valve(key){
  return {name:"Wehr "+key.toUpperCase(),change:v=>({...v,[key]:(v[key]+1)%4}),
    label:v=>["geschlossen","1 Kerbe","2 Kerben","3 Kerben"][v[key]]};
}
live({lead:"Verstelle die Wehre. Jede offene Kerbe erhält den gleichen Anteil der 12 Liter pro Minute.",
  state:{a:1,b:2,c:3,join:false},controls:[valve("a"),valve("b"),valve("c"),
    {name:"Auslauf",label:v=>v.join?"Gemeinsamer Bach":"Drei Beete",change:v=>({...v,join:!v.join})}],
  paint:view,paper:"meadow",
  describe:v=>total(v)?"Pro Minute fließen "+gates(v).map((k,i)=>read(v,k)+" l durch "+"ABC"[i]).join(", ")+". "+
    (v.join?"Im Bach kommen wieder 12 l pro Minute zusammen.":"Schalte den Auslauf um und vereinige die Ströme."):
    "Alle Wehre sind zu. Im Modell stoppt auch der Zulauf."});
