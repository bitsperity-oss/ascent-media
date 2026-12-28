import {lilyPond} from "../../shared/math/material/jetty.js";
import {glow} from "../../shared/math/material/fireflies.js";
import {gradient,layer} from "../../shared/math/view/surface.js";
import {group,box,dot,line,label,polygon,arrow} from "../../shared/math/view/draw.js";
import {loopRuler,commonFactors} from "../../shared/math/models/loop-ruler.js";
import {sharedUnit} from "../../shared/math/models/shared-unit.js";
import {notation,frac} from "../../shared/math/view/notation.js";

const butter="#ffc65c",ice="#84f3ee",milk="#fff5db",dark="#082431",oak="#67452b";
const plans=[[5,12],[7,18]];
const {n,counts:[first,second]}=sharedUnit(plans);
const grid=commonFactors(...plans.map(v=>v[1]));
const pond=lilyPond(1022);
const night=layer(760,400,ctx=>{
  box(ctx,0,0,760,400,gradient(ctx.createRadialGradient(372,200,30,380,200,420),"#0d34426c","#09283e70","#051226a3"));
},1.6);
function lake(ctx,m){
  pond(ctx,m.reduced?3.5:m.t);
  ctx.drawImage(night,0,0,760,400);
}
function word(ctx,s,x,y,color=milk,size=35,max=697){
  label(ctx,s,x,y,{color,size,max,halo:dark,haloWidth:8});
}
function card(ctx,text,y){
  box(ctx,59,y-35,642,70,dark,14,"#d4c394");
  word(ctx,text,380,y+1,milk,34,610);
}
function lamp(ctx,x,y,side,lit,head=false){
  const color=side<0?butter:ice;
  if(lit)glow(ctx,x,y,head?36:20,color,head?1:.72);
  if(side<0){
    dot(ctx,x,y,head?10:7,lit?butter:oak,dark,2.1);
    dot(ctx,x,y,head?8:6,null,lit?milk:butter,2);
  }else{
    const r=head?12:9;
    polygon(ctx,[[x,y-r],[x+r,y],[x,y+r],[x-r,y]],lit?ice:dark,lit?milk:ice,2.2);
  }
  if(lit)dot(ctx,x,y,head?4:2.1,milk);
}
function sign(ctx,p,x,side,k,d){
  const color=side<0?butter:ice;
  box(ctx,x-58,107,116,181,dark,22,"#d4c394");
  lamp(ctx,x,140,side,true,true);
  notation(ctx,p,frac(k,d),x,222,{size:56,ink:color,width:90,height:111});
}

const L=648,origin=56,at=i=>origin+L*i/n;
function strip(ctx,opening,a,b,{gridLines=0,all=false,compare=false,light=true}={}){
  const {sample}=loopRuler(L,opening);
  const pos=(u,off)=>sample(u,off).point;
  function trail(start,end,offset){
    const steps=Math.max(2,Math.ceil((end-start)*148));
    return Array.from({length:steps+1},(_,i)=>pos(start+(end-start)*i/steps,offset));
  }
  const route=trail(0,1,0);
  group(ctx,{y:5},()=>line(ctx,route,"#03142297",65));
  line(ctx,route,dark,60);
  line(ctx,route,"#a18b57",56);
  line(ctx,route,"#312c29",53);
  line(ctx,route,oak,39);
  for(const off of [-14,-8,0,8,14])line(ctx,trail(0,1,off),"#f8c56d40",1.3);
  for(const offset of [-25,25])line(ctx,trail(0,1,offset),"#ebc07f",2);
  if(gridLines>0)for(let i=0;i<=n;i++){
    const u=i/n;
    if(u<=gridLines)line(ctx,[pos(u,-13),pos(u,13)],milk,1.8);
  }
  for(const [d,amount,side,color] of [[12,a,-1,butter],[18,b,1,ice]]){
    const lit=Math.floor(amount*d+1e-8);
    if(amount>0&&light)line(ctx,trail(0,amount,side*4.9),color,6.6);
    for(let i=0;i<d+(opening>0?1:0);i++){
      const u=i/d;
      line(ctx,[pos(u,0),pos(u,side*20)],dark,4.2);
      line(ctx,[pos(u,0),pos(u,side*20)],color,2);
      lamp(ctx,...pos(u,side*21),side,all||light&&i<=lit);
    }
    if(amount>0&&light){
      line(ctx,[pos(amount,0),pos(amount,side*21)],milk,3.8);
      lamp(ctx,...pos(amount,side*21),side,true,true);
    }
  }
  if(compare){
    line(ctx,trail(second/n,first/n,0),milk,6);
    for(const i of [first,second])line(ctx,[pos(i/n,-11),pos(i/n,11)],milk,3);
  }
}
function ring(ctx,p,m,opening,a,b,opts={}){
  // Move the camera before opening the ring. While it changes shape,
  // the scale of the tape on screen stays fixed as well.
  const zoom=1+.285*(opts.final?m.range(5.96,7.37):1-m.range(35.08,36.46));
  group(ctx,{x:380,y:200,sx:zoom},()=>strip(ctx,opening,a,b,opts));
  if(opening===0){
    sign(ctx,p,115,-1,5,12);
    sign(ctx,p,645,1,7,18);
    if(!opts.final){
      word(ctx,"Start",380,238,milk,30);
      arrow(ctx,[380,259],[380,282],milk,3.5,10);
    }else{
      notation(ctx,p,frac(1,n),380,197,{size:52,width:127,ink:milk});
    }
  }
}
export function approach({ctx,p,m}){
  lake(ctx,m);
  const a=5/12*m.range(9.17,14.47,x=>x),b=7/18*m.range(18.47,23.74,x=>x);
  const opening=m.range(36.75,41.02);
  ring(ctx,p,m,opening,a,b,{all:m.t<8,compare:m.t>26.9});
  group(ctx,{opacity:m.range(41,42.23)},()=>{
    card(ctx,"Eine Runde aufgeschnitten",71);
    card(ctx,"Wie viele gleiche Abschnitte?",332);
  });
}
export function product({ctx,m}){
  lake(ctx,m);
  const fine=m.range(.71,3.1);
  card(ctx,"12 · 18 = 216",67);
  for(const [d,side,color] of [[12,-1,butter],[18,1,ice]]){
    const y=200+side*47;
    box(ctx,55,y-22,L+2,44,dark,4,color);
    for(let i=0;i<=216;i++){
      const x=56+3*i,main=i%(216/d)===0;
      if(main)line(ctx,[[x,y-24],[x,y+24]],color,3.8);
      else if(fine>0&&i<=216*fine)line(ctx,[[x,y-15],[x,y+15]],milk,1.35);
    }
  }
  card(ctx,fine<1?"Beide Einteilungen passen":"Geht es mit weniger Teilen?",334);
}

export function factors({ctx,m}){
  lake(ctx,m);
  const t=m.t,x=i=>291+i*103;
  const token=(cx,y,id,color,opacity=1)=>group(ctx,{opacity},()=>{
    dot(ctx,cx+3,y+4,35,"#10231d68");
    dot(ctx,cx,y,34,dark,color,3);
    word(ctx,String(id),cx,y+1,color,41);
  });
  const targets=[21.35,23.35,25.35,31.72];
  const arrived=targets.map(when=>m.range(when-.86,when));
  const title=t<9?"Zerlege die 12":t<18?"Zerlege auch die 18":t<27?"Zwei Zweien und eine Drei":t<30?"Diese Faktoren passen schon":t<36?"Die 18 braucht eine zweite Drei":"Beide Einteilungen passen genau";
  box(ctx,43,9,674,382,"#071f2deb",25,"#bca77d");
  word(ctx,title,380,53,milk,32,621);
  if(t>=27&&t<36)for(const i of [0,2])box(ctx,x(i)-42,80,84,294,"#8adaaa38",34,"#ceefbc");
  for(const [j,color] of [butter,ice].entries()){
    const y=121+99*j;
    if(j&&t<9)continue;
    word(ctx,j?"18 =":"12 =",164,y,color,43);
    const slots=grid.rows[j],first=j?11.2:3.2;
    let count=0,previous;
    for(const [i,d] of slots.entries()){
      if(!d)continue;
      const k=m.range(first+count-.65,first+count);
      if(count)group(ctx,{opacity:k},()=>word(ctx,"·",(x(i)+previous)/2,y,color,36));
      token(x(i),y,d,color,k);
      previous=x(i);count++;
    }
  }
  if(t>18){
    line(ctx,[[80,271],[680,271]],"#eac48182",2);
    for(const [i,d] of grid.items.entries()){
      const y=i<3?121:220;
      const k=arrived[i];
      if(k>0){
        if(k<1){
          // A copy in transit carries no text. Every readable factor
          // remains in its row while the common row is built below.
          const h=y+(331-y)*k;
          glow(ctx,x(i)-47*Math.sin(k*Math.PI),h,20,i<3?butter:ice,.44);
        }else{
          token(x(i),331,d,milk);
          if(i)word(ctx,"·",x(i)-51,331,milk,37);
        }
      }
    }
    if(t>=36.31)word(ctx,"36 =",164,331,milk,43);
    else word(ctx,"nötig",164,331,milk,33);
  }
}

export function read({ctx,p,m}){
  lake(ctx,m);
  const s=m.t,guide=m.range(1.05,4);
  const a=m.range(9.52,13.2),b=m.range(18.89,22.45);
  const answer=s>27;
  group(ctx,{x:380,y:200},()=>strip(ctx,1,a*first/n,b*second/n,{gridLines:guide,compare:answer}));
  if(s<9){
    card(ctx,"36 gleich große Abschnitte",64);
    card(ctx,"36 : 12 = 3      ·      36 : 18 = 2",332);
    if(guide===1)for(const [end,dir,color] of [[3,-1,butter],[2,1,ice]]){
      const y=200+dir*56;
      line(ctx,[[56,y-dir*14],[56,y],[at(end),y],[at(end),y-dir*14]],color,4);
    }
    return;
  }
  box(ctx,111,12,538,99,dark,18,"#bca77d");
  const equation=answer?[frac(first,n),"−",frac(second,n),"=",frac(first-second,n)]:s<18?[frac(5,12),"=",frac(first,n)]:[frac(7,18),"=",frac(second,n)];
  notation(ctx,p,equation,380,62,{size:44,width:490,height:83,ink:milk});
  if(answer){
    const X=i=>380+90*(i-(first+second)/2);
    // Keep the entire walk above. Spread out just the end marks below,
    // with a common unit and the two different lamp shapes in register.
    const k=m.range(27.08,27.75);
    for(const i of [second,first]){
      line(ctx,[[at(i),232],[at(i)+(X(i)-at(i))*k,232+47*k]],milk,2.4);
    }
    group(ctx,{opacity:k},()=>{
      box(ctx,85,274,590,115,dark,16,"#efd9ae");
      line(ctx,[[X(12),324],[X(17),324]],milk,3);
      line(ctx,[[X(second),324],[X(first),324]],butter,9);
      for(let i=12;i<=17;i++){
        line(ctx,[[X(i),314],[X(i),334]],milk,3.6);
        word(ctx,String(i),X(i),361,i===first?butter:i===second?ice:milk,34);
      }
      lamp(ctx,X(first),298,-1,true,true);
      lamp(ctx,X(second),298,1,true,true);
    });
  }else card(ctx,s<18?"5 · 3 = 15":"7 · 2 = 14",333);
}
export function home({ctx,p,m}){
  lake(ctx,m);
  const opening=1-m.range(.33,5.75);
  ring(ctx,p,m,opening,first/n,second/n,{gridLines:1,compare:true,final:true});
}
