import { landscape } from "../material/valley.js";
import { staff } from "../material/staff.js";
import { group,line,box,label } from "../view/draw.js";
import { random } from "../core/numbers.js";
import { gradient } from "../view/surface.js";
import { decimal } from "../view/plot.js";

// A side elevation. The water meets the staff at a fixed data level.
// Moving highlights remain below that line and cannot shift a reading.
export function waterline({max=6,mean=3,seed=217,light="lake"}={}){
  const scene=landscape(),rand=random(seed),height=290,base=359;
  const ticks=Array.from({length:4*max+1},(_,i)=>[height*i/(4*max),i%4?null:i/4]);
  const glints=Array.from({length:140},()=>[rand()*760,rand(),rand()*115,rand()]);
  return (ctx,value,time=0,{title,read=true}={})=>{
    if(!(value>=0&&value<=max))throw RangeError("Pegel außerhalb der Skala");
    const level=base-height*value/max;
    scene(ctx,760,400,light,seed);
    const ocean=gradient(ctx.createLinearGradient(0,level,0,410),"#89bbb4","#29717a","#154252","#092432");
    box(ctx,0,level,760,404-level,ocean);
    staff(ctx,{x:188,y:base,height,ticks,w:84,size:28,notch:height*mean/max});
    group(ctx,{opacity:.75},()=>box(ctx,0,level,760,402-level,ocean));
    for(const [x,u,w,a] of glints){
      const v=level+4+u*(400-level),z=x-42+17*Math.sin(a*72+time*(.8+u));
      line(ctx,[[z,v],[z+w,v]],a>.5?"#fff0c966":"#10334c40",1+u*1.6);
    }
    line(ctx,[[0,level],[760,level]],"#eafcea",2);
    line(ctx,[[55,level],[268,level]],"#3e2019",3.9);
    line(ctx,[[55,level-3],[268,level-3]],"#fff2a1",3);
    if(title){
      box(ctx,353,132,335,read?143:81,"#0a2828ed",15);
      label(ctx,title,521,174,{size:35,color:"#ffefca",face:"Fraunces",max:299});
      if(read)label(ctx,decimal(value,2)+" m",521,234,{size:42,color:"#b9f1e4"});
    }
  };
}
