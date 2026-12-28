import {mix} from "../../shared/math/core/numbers.js";
import {group,box,line,dot,arrow} from "../../shared/math/view/draw.js";
import {halfOpenTable} from "../../shared/math/models/half-open-table.js";
import {herbarium,measurements,classes,word,pressed,leafTicket,leafCard,spruce,flame,cream,slate} from "../../shared/math/scenes/herbarium.js";

const page=herbarium(),table=halfOpenTable(measurements,classes);
const focus=measurements.indexOf(50),gold="#ffdd89";
const row=j=>106+61*j;
const order=[focus,2,1,0,3,7,5,4];
const sample=halfOpenTable(order.map(i=>measurements[i]),classes);
const byClass=i=>table.rows.filter(r=>r.j===i).map(r=>r.value).sort((a,b)=>a-b);
const members=byClass(2),certain=byClass(3);
const bounds=table.atLeast(55);
const prompt=(ctx,s,y=344)=>word(ctx,s,380,y,spruce,33,630);

export function desk({ctx,m}){
  page(ctx,false);
  for(const [i,n] of measurements.entries()){
    const x=105+i%4*182,other=Math.floor(i/4),y=112+other*177;
    const k=1-m.stagger(i,.36,.23,1.3);
    const angle=Math.sin(i*2.7+.3)*.06+k*.06;
    group(ctx,{opacity:i===0?1:1-k},()=>leafCard(ctx,x,y-k*12,n,{angle,read:true,highlight:i===focus}));
    if(i===focus)group(ctx,{opacity:m.range(3.77,4.4),x,y,angle},()=>{
      box(ctx,-84,-78,168,156,null,9,gold);
      box(ctx,-78,-72,156,144,null,7,flame);
    });
  }
}
export function measure({ctx,m,index}){
  page(ctx);
  const x=174,y=176,len=405,unit=len/50;
  const u=m.range(.41,2.1);
  pressed(ctx,x+68*(1-u),y,len,{red:true,angle:(1-u)*-.126});
  const v=m.range(1.97,4.2);
  group(ctx,{opacity:v,y:(1-v)*27},()=>{
    box(ctx,133,267,546,88,"#ebbd76",8,"#9f6930");
    for(let i=0;i<=60;i++){
      const a=x+i*unit;
      line(ctx,[[a,267],[a,267+(i%10===0?36:i%5===0?25:14)]],slate,i%10?1.7:3.3);
      if(i%10===0)word(ctx,i,a,328,i===50&&index?flame:slate,33);
    }
    word(ctx,"mm",93,312,spruce,30,70);
  });
  const start=m.range(3.1,4.31),end=m.range(8.35,10.05);
  for(const [a,f] of [[x,start],[x+len,end]]){
    if(f>0){
      line(ctx,[[a,y],[a,mix(y,267,f)]],flame,3.8,[7,6]);
      dot(ctx,a,y,8,flame,cream,3.2);
    }
  }
  if(!index){
    group(ctx,{opacity:start},()=>{
      line(ctx,[[x,y-14],[x,61],[194,61]],spruce,3.3);
      word(ctx,"Anfang",265,61,spruce,32,115);
    });
  }else{
    group(ctx,{opacity:end},()=>{
      line(ctx,[[x+len,y-14],[x+len,61],[547,61]],flame,3.3);
      word(ctx,"50 mm",479,61,flame,35,125);
    });
  }
}
export function signs({ctx,m,index}){
  page(ctx);
  const moved=index===2,clear=index>0;
  const n=moved?60:50;
  const lock=clear?m.range(moved?18.4:10.1,moved?20.5:12.3):0;
  word(ctx,"Blattlänge in mm",380,68,spruce,35);
  for(let j=0;j<2;j++){
    const a=classes[(moved?2:1)+j],u=217+326*j;
    box(ctx,u-151,154,302,145,j&&lock===1?"#cbe1b9":"#f5d399",12,"#8d562b");
    box(ctx,u-144,165,288,66,cream,10);
    box(ctx,u-135,247,270,24,"#462813",11);
    const range=a+(clear?" bis unter ":" bis ")+(a+10);
    word(ctx,range,u,198,spruce,33,268);
    if(!clear)group(ctx,{opacity:m.range(2.6,4.1)},()=>{
      arrow(ctx,[365+j*30,302],[u,274],flame,4.6,14);
    });
  }
  if(clear&&lock<1)arrow(ctx,[398,303],[543,273],spruce,4.6,14);
  leafTicket(ctx,mix(380,543,lock),mix(319,266,lock),n,{r:30,accent:true,selected:lock===1});
}

function register(ctx,selected=-1,split=false){
  word(ctx,"Länge in mm",203,60,spruce,30,287);
  for(const [j,{from,to}] of table.classes.entries()){
    const y=row(j);
    box(ctx,54,y-27,650,58,j===selected?"#c9e6b2":j===2&&split?"#ffdb98":j%2?"#f3dbb3":"#f5e4c4",8);
    word(ctx,from+" bis unter "+to,193,y+2,spruce,32,260);
    line(ctx,[[337,y-27],[337,y+31]],"#916339",1.9);
  }
}
function freeze(ctx,j,count){
  const y=row(j);
  leafTicket(ctx,639,y,count,{accent:false,selected:true});
}
export function drawers({ctx,m,index}){
  page(ctx);
  register(ctx);
  word(ctx,"Messkarten",465,60,spruce,30);
  if(index)word(ctx,"Anzahl",638,60,spruce,30);
  for(const {i,j,rank,value} of sample.rows){
    const t=m.after(2.2+i*.95);
    if(t.t<0)continue;
    const px=mix(641,391+rank*82,t.range(.32,.91));
    const py=mix(337,row(j),t.range(.03,.31));
    leafTicket(ctx,px,py,value,{selected:value===50||value===60});
  }
  if(m.t<2.2)word(ctx,"8 Karten",380,344,spruce,32);
  if(index){
    table.counts.forEach((v,j)=>group(ctx,{opacity:m.stagger(j,.94,13.4,.51)},()=>freeze(ctx,j,v)));
    if(m.t>=18.5)prompt(ctx,"1 + 2 + 3 + 2 = 8");
  }
}
export function folded({ctx,m,index}){
  page(ctx);
  register(ctx,3,index);
  word(ctx,"Anzahl",639,60,spruce,30);
  for(const [j,c] of table.counts.entries()){
    freeze(ctx,j,c);
    const good=j===3,open=j===2&&index;
    const color=good?spruce:flame;
    group(ctx,{opacity:good?m.range(.6,2.4):open?m.range(10.3,12.4):0},()=>{
      for(let i=0;i<c;i++){
        const x=396+81*i;
        dot(ctx,x,row(j)+2,22,good?spruce:cream,color,3);
        if(open)word(ctx,"?",x,row(j)+3,flame,31);
        else line(ctx,[[x-11,row(j)+2],[x-3,row(j)+10],[x+10,row(j)-6]],cream,4.4);
      }
    });
  }
  prompt(ctx,"Mindestens "+(index?55:60)+" mm");
}
function inTray(ctx,y,values,{open=true,highlight=false}={}){
  const groupName=values.length===3?"50 bis unter 60":"60 bis unter 70";
  box(ctx,56,y-39,647,78,values.length===3?"#ffe1a4":"#cfe5b4",10);
  word(ctx,groupName,192,y,spruce,31,255);
  word(ctx,"mm",361,y,spruce,28);
  values.forEach((v,i)=>{
    const x=437+i*90;
    leafTicket(ctx,x,y,open?v:"?",{accent:highlight&&i===2,selected:open&&v>=55});
  });
}
export function swap({ctx,m,index}){
  page(ctx);
  const old=members.at(-1),v=old-2;
  const fresh=index&&m.t>=11.6;
  const cards=fresh?members.with(2,v):members;
  const count=cards.filter(x=>x>=55).length;
  word(ctx,"Mindestens 55 mm",380,64,spruce,34);
  inTray(ctx,147,cards,{highlight:true});
  inTray(ctx,241,certain);
  group(ctx,{opacity:1-Math.abs(2*m.range(9.4,11.6)-1)},()=>{
    box(ctx,575,104,86,86,cream,12);
    pressed(ctx,587,148,60,{red:true,angle:-.22});
  });
  const a=index?m.range(11.62,12.4):m.range(2,3.8);
  group(ctx,{opacity:a},()=>prompt(ctx,"Blätter ab 55 mm     "+count+" + 2 = "+(count+2),331));
}
export function limits({ctx,m}){
  page(ctx);
  word(ctx,"Mindestens 55 mm",380,64,spruce,35);
  const open=m.t>2.65;
  inTray(ctx,143,[55,57,59],{open});
  inTray(ctx,235,certain);
  group(ctx,{opacity:m.range(3.1,4.5)},()=>word(ctx,"Höchstens "+bounds.possible,530,326,flame,34,299));
  group(ctx,{opacity:m.range(5.5,7.8)},()=>word(ctx,"Mindestens "+bounds.certain,224,326,spruce,34,304));
}
export function archive({ctx,m}){
  page(ctx);
  word(ctx,"Die acht Messkarten in mm",380,65,spruce,35);
  const values=measurements.toSorted((a,b)=>a-b);
  const gap=m.range(1.35,3.49);
  const shift=m.range(5.8,7.1);
  const cut=shift===1?57:55;
  const x=i=>98+i*78+(i<5?-12:i===5?17-29*shift:17)*gap;
  for(const [i,n] of values.entries())leafTicket(ctx,x(i),149,n,{accent:false,selected:gap===1&&n>=cut});
  const u=mix((x(4)+x(5))/2,(x(5)+x(6))/2,shift);
  group(ctx,{opacity:gap},()=>{
    if(shift===0||shift===1){
      line(ctx,[[u,107],[u,188]],flame,4.2);
      dot(ctx,u,190,7,flame);
    }
    const title=shift===0||shift===1?"Ab "+cut+" mm":"Eine neue Frage";
    word(ctx,title,380,235,flame,35);
    const picked=values.filter(x=>x>=cut);
    if(shift===0||shift===1)word(ctx,picked.length+" Blätter",380,312,spruce,42);
  });
}
