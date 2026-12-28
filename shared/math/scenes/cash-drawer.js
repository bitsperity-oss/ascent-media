import { mix,clamp,ease } from "../core/numbers.js";
import { group,box,line,label,dot } from "../view/draw.js";
import { forestTable } from "../material/bark.js";
import { token } from "../material/coin.js";
import { layer } from "../view/surface.js";
import { columnPaper } from "../view/column-paper.js";

// Three columns in cents. Ten counters are replaced by one token
// of equal value in the next tray. The comma in the paper layout
// always stays between whole euros and tenths of a euro.
export function cashDrawer(){
  const desk=forestTable();
  const columns=["1 ct","10 ct","1 €"],x=k=>354-133*k;
  const at=(k,i)=>[x(k)+(i%2?25:-25),287-31*Math.floor(i/2)];
  const faces=Array.from({length:3},(_,k)=>layer(64,64,ctx=>{
    token(ctx,32,31,k===2?30:28,{silver:k===2});
    if(k===0)dot(ctx,32,31,20,"#c36428");
    if(k===2)dot(ctx,32,31,21,"#efab46","#603a1c",2.5);
    dot(ctx,32,31,6,k===0?"#ffe286":k===1?"#713e19":"#103f32");
  },1.3));
  const coin=(ctx,k,a,b,r=1)=>ctx.drawImage(faces[k],a-17*r,b-17*r,34*r,34*r);
  const gold="#ffdfa1",dark="#12352e";
  return (ctx,p,work,{counts,active=-1,written=0,notes=[],cross=[],trade,u=0,adding=0,remove=0}={})=>{
    if(work.width!==3||!counts||counts.some(n=>n<0||n>16))throw RangeError("Kassenbestand prüfen");
    const changing=trade&&u>0&&u<1;
    const stock=changing?(trade.open?trade.after:trade.before):counts;
    const visible=stock.slice();
    if(changing)visible[trade.level]-=10;
    desk(ctx);
    box(ctx,13,16,414,368,dark,14,gold);
    for(let k=0;k<3;k++){
      const n=visible[k],busy=changing&&(k===trade.level||k===trade.level+1);
      const focus=k===active||busy;
      box(ctx,x(k)-60,53,120,259,focus?"#436c54":"#0f2722",9,focus?gold:"#5b7d63");
      label(ctx,columns[k],x(k),36,{size:29,color:gold,weight:580});
      for(let j=0;j<n;j++){
        const extra=j>=work.left[k],taking=remove>0&&k===active&&j>=n-work.right[k];
        group(ctx,{opacity:adding&&extra?adding:taking?1-remove:1},()=>coin(ctx,k,...at(k,j)));
      }
      if(!busy&&!adding&&!(remove&&k===active))label(ctx,stock[k],x(k),347,{size:36,color:gold,weight:600});
    }
    if(changing){
      const k=trade.level,t=trade.open?1-u:u;
      const join=ease(clamp(t/.67)),fold=ease(clamp((t-.53)/.22));
      const [endX,endY]=at(k+1,visible[k+1]);
      const cx=mix(x(k),endX,ease(clamp((t-.61)/.39)));
      const cy=mix(92,endY,ease(clamp((t-.61)/.39)));
      if(fold<1)for(let i=0;i<10;i++){
        const [a,b]=at(k,visible[k]+i);
        group(ctx,{opacity:1-fold},()=>coin(ctx,k,mix(a,cx,join),mix(b,cy,join)));
      }
      group(ctx,{opacity:fold},()=>coin(ctx,k+1,cx,cy,1+.32*Math.sin(Math.PI*fold)));
    }
    box(ctx,445,16,298,368,"#fff8df",13,p.grid);
    const digits=work.steps.map(({digit},i)=>i<written?digit:null);
    columnPaper(ctx,p,{active,x:694,top:60,cols:3,height:300,rows:[
      {values:notes,y:83,size:34,color:p.mark},
      {values:work.left,y:147,cross},
      {values:work.right,y:216,sign:work.op},
      {values:digits,y:308,color:p.mark,size:53}
    ],lines:[260]});
    for(const y of [147,216,...(written>=2?[308]:[])]){
      const color=y===308?p.mark:p.ink;
      dot(ctx,592,y+13,4.6,color);
      line(ctx,[[592,y+13],[587,y+26]],color,4);
    }
    label(ctx,"Euro",596,37,{size:29,color:p.ink,weight:600});
  };
}
