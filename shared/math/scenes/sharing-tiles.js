import { box,label,group,line } from "../view/draw.js";
import { clamp,mix } from "../core/numbers.js";

// Up to four trays of 24. A retained hundred physically opens into
// ten tens, a retained ten into ten units. Only after the exchange do
// the units from the next digit join those already on the table.
export function sharingTiles(ctx,p,work,index,{down=1,open=1,take=0,rest=0}={}){
  if(work.d!==24||work.steps.some(s=>s.available>96||s.place>2))
    throw RangeError("Dieses Teilbrett zeigt höchstens vier Gruppen zu 24.");
  const s=work.steps[index],before=work.steps[index-1],place=s.place;
  const x=k=>519+28*(k%8),y=k=>85+22*Math.floor(k/8)+11*Math.floor(k/24);
  const color=["#a94424","#216251","#a36815"];
  const name=["Einer","Zehner","Hunderter"];
  function tile(a,b,level){
    const u=level===0?11:20;
    box(ctx,a-u/2,b-(level===1?4:7),u,level===1?8:14,color[level],2);
    const b0=level===1?3:6;
    if(level>0)for(let k=1;k<10;k++)
      line(ctx,[[a-10+2*k,b-b0],[a-10+2*k,b+b0]],"#fff2d6a5",.65);
    if(level===2)for(let k=-4;k<=4;k++)
      line(ctx,[[a-9,b+1.4*k],[a+9,b+1.4*k]],"#fff2d68f",.46);
  }
  box(ctx,488,12,260,376,"#e4cda9",13,p.ink);
  for(let i=0;i<4;i++){
    box(ctx,499,y(i*24)-15,238,74,i<s.digit&&take>0?"#c5ded1":"#fff2d7",7,"#937457");
  }
  const split=before&&open<1;
  if(!split||open===0){
    const qty=split?before.rest:rest===1?s.rest:down<1?s.carried*10:s.available;
    label(ctx,qty+" "+name[place+Number(!!split)],618,43,{size:31,max:235,color:p.ink,weight:600});
  }
  for(let k=0;k<s.available;k++){
    const fresh=before&&k>=s.carried*10;
    const start=before?before.taken+Math.floor(k/10):k;
    const a=fresh?1:open;
    const cx=mix(x(start),x(k),a),cy=mix(y(start),y(k),a);
    const fade=k<s.taken?rest:0;
    group(ctx,{opacity:clamp((fresh?down:1)-fade)},()=>{
      if(a<1&&k%10===0)group(ctx,{opacity:1-a},()=>tile(cx,cy,place+1));
      group(ctx,{opacity:a},()=>tile(cx,cy,place));
    });
  }
}
