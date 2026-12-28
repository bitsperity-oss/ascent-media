import { mix,ease } from "../core/numbers.js";
import { group,box,line,label } from "../view/draw.js";
import { writtenPair } from "../view/column-paper.js";

// Physical models of a unit, a row of ten, and a square of ten rows.
// Each column has its own magnification. Every single cell remains
// in the picture as a row rotates or as rows close up to form a square.
const column=k=>359-135*k;
const unitY=i=>292-i*17;
const tensY=i=>285-21*i;
const square=i=>[column(2)+(i%2?31:-31),242-66*Math.floor(i/2)];
const colors=["#ad4321","#24685b","#bc7920"];

function block(ctx,x,y,s,w,h,level){
  const a=x-s*w/2,b=y-s*h/2;
  box(ctx,a,b+1.6,s*w,s*h,"#4d351d67",1.3);
  box(ctx,a,b,s*w,s*h,colors[level],1.3);
  for(let i=1;i<w;i++)line(ctx,[[a+s*i,b],[a+s*i,b+s*h]],"#fff2d6c9",Math.max(.7,s*.11));
  for(let i=1;i<h;i++)line(ctx,[[a,b+s*i],[a+s*w,b+s*i]],"#fff2d6c9",Math.max(.7,s*.11));
}
function token(ctx,k,i){
  if(k===0)block(ctx,column(0),unitY(i),14,1,1,0);
  else if(k===1)block(ctx,column(1),tensY(i),10,10,1,1);
  else block(ctx,...square(i),5.6,10,10,2);
}
function movingTen(ctx,from,to,t){
  const turn=ease(t/.48),slide=ease((t-.44)/.56);
  const r=mix(14,10,turn),gap=mix(17,10,turn);
  const x=mix(column(0),column(1),slide);
  const y=mix(unitY(from+4.5),tensY(to),turn);
  group(ctx,{x,y,angle:-Math.PI/2*(1-turn)},()=>{
    for(let i=0;i<10;i++)block(ctx,(i-4.5)*gap,0,r,1,1,0);
    group(ctx,{opacity:ease((t-.82)/.18)},()=>block(ctx,0,0,r,10,1,1));
  });
}
function movingSquare(ctx,to,t){
  const gather=ease(t/.54),slide=ease((t-.5)/.5);
  const [a,b]=square(to);
  const x=mix(column(1),a,slide),y=mix(tensY(4.5),b,gather);
  const s=mix(10,5.6,gather),gap=mix(21,5.6,gather);
  for(let j=0;j<10;j++)block(ctx,x,y+(4.5-j)*gap,s,10,1,1);
  group(ctx,{opacity:ease((t-.82)/.18)},()=>block(ctx,x,y,s,10,10,2));
}

// The three-place display intentionally omits the inventory digits
// while an exchange is in the air. The arithmetic on the right stays
// at the last fully justified line until the move is complete.
export function columnTrades(ctx,p,work,{counts,active,notes,cross,written,trade,u=0,remove=0,add=0}){
  const changing=trade&&u>0&&u<1;
  const stock=changing?(trade.open?trade.after:trade.before):counts;
  const visible=stock.slice();
  if(changing)visible[trade.level]-=10;
  box(ctx,13,22,423,356,"#e1c69b",15,"#896342");
  for(let k=0;k<3;k++){
    const x=column(k),n=visible[k];
    const focus=k===active||changing&&k===trade.level+1;
    const shifted=changing&&(k===trade.level||k===trade.level+1);
    box(ctx,x-62,69,124,244,focus?"#ffedbc":"#fff7dd",6,focus?p.mark:"#9a744e");
    label(ctx,["E","Z","H"][k],x,47,{color:p.ink,size:30,weight:650});
    if(!shifted&&!(remove&&k===active)&&!add)label(ctx,stock[k],x,346,{color:p.ink,size:36,weight:650});
    for(let i=0;i<n;i++){
      const extra=i>=work.left[k];
      const taking=remove&&k===active&&i>=n-work.right[k];
      const opacity=add&&extra?add:taking?1-remove:1;
      group(ctx,{opacity},()=>token(ctx,k,i));
    }
  }
  if(changing){
    const t=trade.open?1-u:u;
    if(trade.level===0)movingTen(ctx,visible[0],stock[1],t);
    else movingSquare(ctx,stock[2],t);
  }
  writtenPair(ctx,p,work,{active,notes,cross,written});
}
