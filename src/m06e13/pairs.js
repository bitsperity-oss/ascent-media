import {group,box,line} from "../../shared/math/view/draw.js";
import {frac,notation} from "../../shared/math/view/notation.js";
import {tenPairs} from "../../shared/math/models/ten-pairs.js";
import {brassDesk,key,lot,twins,text,white,pine,gold,brick,ink} from "../../shared/math/scenes/decimal-pairs.js";

const page=brassDesk();
const old=[tenPairs(3,12),tenPairs(5,12)];
const cases=[tenPairs(7,40),tenPairs(3,25)];
const rules=[10,100,1000].map(n=>tenPairs(1,n));
function tag(ctx,x,y,str,w=264,c=white){
  box(ctx,x-w/2,y-31,w,62,ink,12);
  text(ctx,str,x,y+1,c,33,w-15);
}
export function scales({ctx,m,p}){
  page(ctx);
  const split=m.range(10.71,11.27),decimal=1-m.range(10.11,10.68);
  for(const [i,a] of rules.entries()){
    const v=96+102*i,t=m.stagger(i,3.33,.44,1.4);
    group(ctx,{opacity:t},()=>{
      group(ctx,{opacity:decimal},()=>{
        text(ctx,a.end.text,254,v,white,43,173);
        text(ctx,"=",380,v,white,36);
        notation(ctx,p,frac(1,a.d),506,v,{size:41,ink:gold,width:150,height:88});
      });
      group(ctx,{opacity:split},()=>{
        text(ctx,a.d,128,v,gold,42,133);
        text(ctx,"=",224,v,white,36);
        lot(ctx,a.rows.flatMap(()=>[2,5]),475,v,{pitch:71,r:25});
        for(let j=0;j<=i;j++){
          const x=475+(2*j-i)*71;
          group(ctx,{opacity:m.stagger(i,2.87,10.43,1.22)},()=>{
            box(ctx,x-66,v-33,132,66,null,16,"#ffdf95");
          });
        }
      });
    });
  }
}
export function cut({ctx,p,m}){
  page(ctx);
  const one=m.t>=10.34,both=m.t>=12.34;
  notation(ctx,p,frac(25,100),132,179,{size:56,ink:white,width:139});
  text(ctx,"=",236,180);
  line(ctx,[[295,177],[676,177]],white,3.6);
  const fade=m.range(.71,2.4);
  group(ctx,{opacity:1-m.range(.36,.7)},()=>text(ctx,"25",490,109));
  group(ctx,{opacity:fade},()=>{
    lot(ctx,[one?1:5,both?1:5],490,109,{pitch:180,focus:m.t>=7.14&&!both?[one?1:0]:[]});
  });
  const below=m.range(2.6,4.28);
  group(ctx,{opacity:1-m.range(2.07,2.59)},()=>text(ctx,"100",490,244));
  group(ctx,{opacity:below},()=>{
    lot(ctx,[2,one?1:5,2,both?1:5],445,244,{pitch:90,focus:m.t>=7.14&&!both?[one?3:1]:[]});
  });
  group(ctx,{opacity:m.range(6.23,7.2)-m.range(13,14)},()=>{
    text(ctx,"oben und unten durch 5",380,324,gold,32);
  });
  group(ctx,{opacity:m.range(14.36,15.21)},()=>{
    tag(ctx,380,324,"1 / (2 · 2)   =   1/4",390,pine);
  });
}
export function compare({ctx,m}){
  page(ctx);
  line(ctx,[[380,53],[380,347]],"#ffdf955a",2.3);
  const after=m.t>=8.17;
  for(const [i,q] of old.entries()){
    const x=211+338*i,held=i===0&&after,prime=held?1:3;
    const ready=m.stagger(i,2.32,1.7,1.5);
    text(ctx,q.n+"/"+q.d+" m",x,69,i?pine:gold,35);
    const focus=i?m.t>10.9:m.t>6&&!after;
    key(ctx,held?1:q.n,x,135,{focus:!i&&focus});
    line(ctx,[[x-127,185],[x+127,185]],white,3.1);
    group(ctx,{opacity:1-m.stagger(i,2.32,1.27,.42)},()=>text(ctx,12,x,235,white,39));
    group(ctx,{opacity:ready},()=>{
      lot(ctx,[2,2,prime],x,235,{pitch:86,r:28,focus:focus?[2]:[]});
    });
    group(ctx,{opacity:i?m.range(13.71,15.48):m.range(8.17,9.12)},()=>{
      tag(ctx,x,315,i?"3 bleibt":"1/4 = 0,25",232,i?brick:pine);
    });
  }
}
function supply(ctx,m,q,short){
  const end=q.end,offset=short?0:10;
  const show=m.range(offset+(short?1.8:6.44),offset+(short?3.11:7.52));
  const finished=m.range(short?5:21,short?5.83:22);
  group(ctx,{opacity:1-m.range(short?1.31:15.91,short?1.79:16.43)},()=>text(ctx,q.d+" = "+q.parts.join(" · "),380,83,white,41));
  group(ctx,{opacity:show},()=>text(ctx,q.d+" · "+end.multiplier+" = "+end.base,380,83,gold,40));
  twins(ctx,q.rows,{y:178,highlight:true,
    appear:i=>short?1:m.stagger(i,2.06,1.33,1.17),
    fill:i=>short?m.stagger(i,.64,.31,.89):m.stagger(i-1,2.59,10.16,1.34),
    totals:show*(1-finished)});
  group(ctx,{opacity:finished},()=>{
    const s=q.n+" · "+end.multiplier+" = "+end.numerator;
    const next=m.range(short?6.4:24.73,short?7.34:25.89);
    group(ctx,{opacity:1-m.range(short?5.93:24.11,short?6.39:24.72)},()=>tag(ctx,380,301,s,388,pine));
    group(ctx,{opacity:next},()=>tag(ctx,380,301,q.q+" = "+end.numerator+"/"+end.base+" = "+end.text,575,pine));
  });
}
export function build({ctx,m}){
  page(ctx);
  supply(ctx,m,cases[0],false);
}
export function reason({ctx,m}){
  page(ctx);
  if(m.t<10)return supply(ctx,m,cases[1],true);
  text(ctx,"Vollständig kürzen",380,78,gold,38);
  for(const [i,q] of [...old,tenPairs(12,12)].entries()){
    const x=174+206*i;
    group(ctx,{opacity:m.stagger(i,2.53,10.25,.84)},()=>{
      text(ctx,q.n+"/"+q.d,x,143);
      line(ctx,[[x,175],[x,204]],white,3);
      line(ctx,[[x-8,195],[x,205],[x+8,195]],white,3);
      text(ctx,String(q.q),x,242,white,37);
      tag(ctx,x,314,q.end?.text??"Periode",190,q.finite?pine:brick);
    });
  }
}
