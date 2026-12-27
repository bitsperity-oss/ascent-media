import { token } from "./coin.js";
import { forestTable } from "./bark.js";
import { grain } from "./fibre.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { dot,box,group,label } from "../view/draw.js";

// A coin occupies the same recess for the whole experiment. Each face
// is projected independently, with a solid edge when viewed sideways.
export function coinTray(bits,{columns=Math.min(5,bits.length),seed=47}={}){
  if(!bits.length||!bits.every(v=>v===0||v===1)||!Number.isInteger(columns)||columns<1||columns>10)
    throw RangeError("Münzfolge prüfen");
  const count=bits.length,rows=Math.ceil(count/columns);
  if(rows>4)throw RangeError("Zu viele Münzreihen");
  const step=Math.min(129,641/columns,265/rows),r=step*.414;
  const place=i=>[380+step*(i%columns-(columns-1)/2),204+step*(Math.floor(i/columns)-(rows-1)/2)];
  const table=forestTable();
  const base=layer(760,400,ctx=>{
    table(ctx);
    box(ctx,31,9,700,390,"#2c1a158c",18);
    box(ctx,26,4,708,390,gradient(ctx.createLinearGradient(51,3,471,393),
      "#ffda8c","#a36b2e","#edc371","#844d2d"),19,"#512d17");
    box(ctx,34,13,691,373,gradient(ctx.createLinearGradient(33,21,601,377),
      "#132d29","#264f42","#123630","#072522"),12,"#4f2c0f");
    box(ctx,42,21,675,357,null,10,"#d1a96b87");
    for(let i=0;i<count;i++){
      const [x,y]=place(i);
      dot(ctx,x,y,r*1.12,"#0b211d","#9f8c56",1.3);
      dot(ctx,x+1,y+3,r,"#193a32");
    }
    grain(ctx,16,seed,1);
  },1.65);
  const faces=["Z","K"].map((text,i)=>layer(116,116,ctx=>{
    token(ctx,58,56,50,{text,silver:!i});
  },1.8));
  return function(ctx,{phase=()=>1,emphasis=()=>1,title="Münzwürfe",foot="K   Kopf       Z   Zahl"}={}){
    ctx.drawImage(base,0,0,760,400);
    label(ctx,title,380,46,{size:28,color:"#ffe5ac",max:645,face:"Fraunces"});
    for(const [i,v] of bits.entries()){
      const u=phase(i);
      if(u<=0)continue;
      const [x,y]=place(i),fall=(1-u*u)*97,angle=4*Math.PI*(1-u),z=Math.cos(angle);
      const side=z<0?1-v:v;
      group(ctx,{opacity:emphasis(i)*Math.min(u*4,1)},()=>{
        ellipse(ctx,x+fall*.15,y+3,r*(1+.003*fall),r*.92);
        ctx.fillStyle="#04100975";ctx.fill();
        group(ctx,{x,y:y-fall,angle:.07*Math.sin(3*i+seed)},()=>{
          const h=2.32*r*Math.abs(z);
          box(ctx,-r,-r*.055,2*r,.11*r,side?"#f3bf5e":"#9faeae",2);
          if(h>.2)ctx.drawImage(faces[side],-1.16*r,-h*56/116,2.32*r,h);
        });
      });
    }
    label(ctx,foot,380,355,{size:23,weight:600,color:"#f6edce",max:649});
  };
}
