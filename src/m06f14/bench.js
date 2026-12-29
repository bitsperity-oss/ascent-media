import {bookTools,slip,dark,milk,gold,aqua,text} from "../../shared/math/scenes/book-tools.js";
import {group,line,dot,box} from "../../shared/math/view/draw.js";
import {gradient} from "../../shared/math/view/surface.js";
import {notation,pow,frac} from "../../shared/math/view/notation.js";
import {integerPower} from "../../shared/math/models/powers.js";
import {mix} from "../../shared/math/core/numbers.js";
import {placeText} from "../../shared/math/models/decimal-lens.js";
import {runs,current} from "./order.js";

const table=bookTools(321);
const card=(ctx,x,y,w,h)=>{
  box(ctx,x-w/2+6,y-h/2+7,w,h,"#21120866",12);
  box(ctx,x-w/2,y-h/2,w,h,dark,12,"#d4a961");
};
const glow=(ctx,amount,f)=>group(ctx,{opacity:amount},f);
export function band({ctx,p,m,model}){
  table.desk(ctx);
  const k=model.show?m.range(.18,.95)+m.range(1.13,1.9)+m.range(2.07,2.84):0;
  const n=Math.floor(k);
  const unit=integerPower(2,-n);
  card(ctx,380,80,503,94);
  notation(ctx,p,[pow(2,"−3")," m"],266,76,{size:50,width:176,ink:milk});
  text(ctx,"=",375,80,milk,42);
  if(model.show&&k>=3)notation(ctx,p,[frac(1,8)," m"],490,81,{size:42,width:142,height:81,ink:aqua});
  else text(ctx,"? m",487,80,gold,41);
  const x=72,w=616,y=183;
  table.paper(ctx,x,y,w,61);
  const span=w*unit.number()*mix(1,.5,k-n);
  box(ctx,x,y,span,61,"#d98132");
  for(let i=0;i<=2**n;i++){
    const u=x+i*w/2**n;
    line(ctx,[[u,y-2],[u,y+62]],dark,3.8);
  }
  for(const d of [8,54])line(ctx,[[x+4,y+d],[x+w-4,y+d]],"#85532e",2.3,[7,6]);
  const end=x+span;
  line(ctx,[[x,y-11],[x,y-23],[end,y-23],[end,y-11]],dark,8);
  line(ctx,[[x,y-11],[x,y-23],[end,y-23],[end,y-11]],gold,3.5);
  slip(ctx,n===0?"1 m":String(unit)+" m",x+span/2,305,175,n===3?aqua:milk,39);
  if(n>0)slip(ctx,n===1?"einmal halbiert":n===2?"zweimal halbiert":"dreimal halbiert",516,305,308,milk,31);
}

export function grain({ctx,p,m,model}){
  table.desk(ctx);
  for(const [i,x] of [206,552].entries()){
    card(ctx,x,201,323,314);
    const color=i?aqua:gold;
    text(ctx,"Sorte "+(i?"B":"A"),x,94,color,36);
    notation(ctx,p,i?[pow(10,"−4")," m"]:["8 · ",pow(10,"−5")," m"],x,172,
      {ink:milk,size:44,width:279,height:75});
    line(ctx,[[x-129,223],[x+129,223]],"#c7ae70",2);
    const t=model.show?m.stagger(i,.82,1.04,.83):0;
    glow(ctx,1-2*t,()=>text(ctx,"? mm",x,289,color,39));
    glow(ctx,2*t-1,()=>text(ctx,i?"0,10 mm":"0,08 mm",x,289,color,43));
  }
}

function brass(ctx,x,y,w,h){
  box(ctx,x+3,y+3,w,h,"#24100957",3);
  box(ctx,x,y,w,h,gradient(ctx.createLinearGradient(x,y,x+w*.25,y+h),
    "#774017","#ffd779","#bb7835","#fed999","#8f5221"),4,dark);
}

// The lower jaw stays fixed. Both gauges use the same physical scale
// at a given bundle count. Only the free space above the paper closes.
function gauge(ctx,x,r,i,scale,t){
  const q=i?r.right:r.left;
  const bottom=269,w=210;
  const height=q.mm.number()*scale;
  const jaw=bottom-height-31*(1-t);
  brass(ctx,x-128,67,22,224);
  brass(ctx,x+106,67,22,224);
  brass(ctx,x-143,bottom,286,23);
  table.edges(ctx,x-w/2,bottom,w,height,scale*q.mm.number()/r.count,r.count);
  brass(ctx,x-142,jaw-16,284,16);
  for(const z of [-117,117]){
    dot(ctx,x+z,279,5.6,dark);
    line(ctx,[[x+z-2,281],[x+z+2,277]],gold,1.5);
    dot(ctx,x+z,jaw-8,4.7,dark);
  }
  const exact=placeText(q.mm.mul(10).n,1);
  const status=t<1?(i?"B  ·  0,10 mm":"A  ·  0,08 mm"):(i?"B":"A")+"  ·  "+exact+" mm";
  slip(ctx,status,x,44,280,i?aqua:gold,32,49);
  const result=t===1?q.shown+" mm":"– –";
  slip(ctx,result,x,334,224,t===1?aqua:milk,40,63);
}
function pair(view,r,scale){
  const {ctx,m,model}=view;
  table.desk(ctx);
  for(const [i,x] of [203,557].entries())gauge(ctx,x,r,i,scale,model.show?m.stagger(i,.57,.45,1.29):0);
}
export const firstPair=view=>pair(view,runs[0],124);
export const smallest=view=>{
  const r=current(view.model);
  pair(view,r,24);
};
export const chosen=view=>{
  const r=current(view.model,true);
  pair(view,r,16);
};

export function limits({ctx,m,model}){
  table.desk(ctx);
  card(ctx,380,201,676,326);
  text(ctx,"100 Blätter  ·  Anzeige 10 mm",380,89,milk,37);
  const shown=model.show;
  const t=shown?m.range(.35,1.4):0,u=shown?m.range(2.21,3.66):0;
  const x=i=>380+(i-1)*205;
  line(ctx,[[98,161],[662,161]],milk,3.4);
  line(ctx,[[175,161],[175+410*t,161]],aqua,9);
  for(let j=0;j<=10;j++){
    const a=175+j*41;
    line(ctx,[[a,149],[a,j%5?169:175]],milk,j%5?2.1:3.3);
  }
  if(t===1){
    dot(ctx,175,161,10,aqua);
    dot(ctx,585,161,10,dark,aqua,4.4);
  }
  for(const [i,s] of ["9,5","10","10,5"].entries()){
    text(ctx,s,x(i),209,milk,35);
    glow(ctx,u,()=>text(ctx,["0,095","0,100","0,105"][i]+" mm",x(i),309,i===2?gold:aqua,31,178));
  }
  if(!shown)text(ctx,"Wie viel je Blatt?",380,299,gold,37);
  else glow(ctx,m.range(1.56,2.21),()=>text(ctx,"geteilt durch 100",380,257,gold,29));
}
