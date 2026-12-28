import {box,dot,line,arrow} from "../../shared/math/view/draw.js";
import {mix} from "../../shared/math/core/numbers.js";
import {pow,frac,notation} from "../../shared/math/view/notation.js";
import {normalized} from "../../shared/math/models/decades.js";
import {integerPower} from "../../shared/math/models/powers.js";
import {slip,text,dark,milk,gold,aqua} from "../../shared/math/scenes/book-tools.js";
import {table,stack,fade} from "./press.js";

function card(ctx,x,y,w,h){
  box(ctx,x-w/2+4,y-h/2+6,w,h,"#1b140b7a",15);
  box(ctx,x-w/2,y-h/2,w,h,dark,15,"#efcc7e");
}
const exponent=k=>pow(10,String(k).replace("-","−"));
export function down({ctx,p,m}){
  table.desk(ctx);
  const x=i=>119+i*174;
  const start=[-1.1,7.44,12.45,22.62];
  for(let i=0;i<4;i++){
    const a=2-i,t=m.range(start[i],start[i]+1.07);
    if(i>0)fade(ctx,m.range(start[i]-1.9,start[i]-.16),()=>{
      const u=x(i)-87;
      slip(ctx,": 10",u,34,96,milk,28,42);
      arrow(ctx,[u-65,65],[u+65,65],gold,4,12);
    });
    fade(ctx,t,()=>{
      const u=x(i);
      card(ctx,u,177,154,177);
      notation(ctx,p,exponent(a),u,135,{ink:a<0?gold:milk,size:46,width:121});
      line(ctx,[[u-51,174],[u+51,174]],"#98d0b1",1.9);
      notation(ctx,p,a<0?frac(1,10):String(integerPower(10,a)),u,217,{ink:a<0?gold:aqua,size:41,width:106,height:74});
    });
  }
  fade(ctx,m.range(14.03,15.42)*(1-m.range(20.34,21.02)),()=>slip(ctx,"10 : 10  =  1",380,323,353,aqua,39));
  fade(ctx,m.range(23.59,24.5)*(1-m.range(28.19,29.03)),()=>slip(ctx,"1 : 10  =  1/10",380,323,387,gold,39));
  fade(ctx,m.range(29.43,30.77),()=>slip(ctx,"10 · 1/10  =  1",380,323,381,aqua,39));
}

const times=[5.62,14.74,24.1,33.36];
const units=["1 m","1 dm","1 cm","1 mm","0,1 mm"];
const observed=["100 Blätter","100 Blätter","10 · 10 Blätter","10 Blätter","1 Blatt"];
export function enlarge({ctx,p,m}){
  table.desk(ctx);
  let zoom=0;
  for(const time of times)zoom+=m.range(time,time+2.25);
  const {x,y,w,h,step,span}=table.loupe(ctx,stack,zoom);
  const k=span.level;
  const pos=zoom-k;
  const still=Math.max(0,1-pos*8);
  const enter=k?m.range(times[k-1]+2.25,times[k-1]+2.9):1;
  const a=still*enter;
  const opening=k<4?m.range(times[k]-3.2,times[k]-1.64):0;
  if(k<4)fade(ctx,opening*(1-pos),()=>{
    const size=h/10*10**pos;
    box(ctx,x-2,y-size,w+4,size,"#cd5e2430",2,"#f2ab4b");
    line(ctx,[[x-3,y-size],[x+w+2,y-size]],"#602614",6.1);
    line(ctx,[[x-3,y-size],[x+w+2,y-size]],gold,3.3);
    dot(ctx,x+w+3,y-size,6,gold,dark,2);
  });
  card(ctx,550,197,311,314);
  fade(ctx,2*a-1,()=>{
    text(ctx,units[k],550,85,gold,40,265);
    notation(ctx,p,[exponent(-k)," m"],550,161,{ink:milk,size:54,width:248,height:82});
    text(ctx,normalized("1").plain(-k)+" m",550,232,aqua,39,267);
    line(ctx,[[430,269],[670,269]],"#dcad62",2);
    text(ctx,observed[k],550,310,milk,32,275);
  });
  fade(ctx,1-2*a,()=>{
    text(ctx,"Ausschnitt",550,126,milk,36,260);
    text(ctx,"zehnfach",550,195,gold,40,269);
    text(ctx,"vergrößert",550,261,milk,36,260);
  });
  fade(ctx,a,()=>{
    if(k<2){
      line(ctx,[[142,252],[142,y-step*100-4]],dark,7);
      arrow(ctx,[142,252],[142,y-step*100-4],milk,3.8,12);
    }
    text(ctx,units[k],209,61,milk,26,181);
  });
}

export function reciprocal({ctx,p,m}){
  table.desk(ctx);
  card(ctx,380,199,675,326);
  const y=114;
  notation(ctx,p,exponent(-4),133,y,{ink:gold,size:55,width:129});
  text(ctx,"=",224,y,milk,41);
  const next=m.range(1.81,2.92);
  fade(ctx,next,()=>{
    notation(ctx,p,frac(1,exponent(4)),312,y,{ink:milk,size:45,width:148,height:126});
    text(ctx,"=",406,y,milk,41);
  });
  fade(ctx,m.range(5.62,6.91),()=>{
    notation(ctx,p,frac(1,"10 000"),544,y,{ink:aqua,size:46,width:222,height:122});
  });
  line(ctx,[[82,192],[681,192]],"#d8ac64",2);
  fade(ctx,m.range(8.43,9.37),()=>{
    text(ctx,"10 000 Blätter im Modell",380,240,milk,37);
    const t=m.range(10.24,12.06);
    line(ctx,[[110,316],[650,316]],"#5b8c75",5.5);
    line(ctx,[[110,316],[mix(110,650,t),316]],gold,6.2);
    for(let i=0;i<=10;i++)line(ctx,[[110+54*i,305],[110+54*i,328]],gold,2.3);
    fade(ctx,m.range(12.32,13.43),()=>slip(ctx,"1 m",380,313,151,aqua,36));
  });
}
