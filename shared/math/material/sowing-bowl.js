import { random } from "../core/numbers.js";
import { sprout } from "../view/garden.js";
import { layer,gradient } from "../view/surface.js";
import { dot,line,group,box } from "../view/draw.js";

// A round terracotta pot with one permanent place per seed. The golden
// angle gives separated places without assuming a square sample size.
export function sowingBowl(n,seed=961){
  if(!Number.isSafeInteger(n)||n<1||n>250)throw RangeError("Ein bis 250 Samen erwartet");
  const rng=random(seed),size=Math.min(58,80/Math.sqrt(n));
  const places=Array.from({length:n},(_,i)=>{
    const a=2.399963229728653*i+.5;
    const r=n===1?0:(131-size)*Math.sqrt((i+.5)/n);
    return [r*Math.cos(a),r*Math.sin(a),rng()*Math.PI];
  });
  const base=layer(340,340,ctx=>{
    ctx.translate(170,170);
    for(let i=12;i>0;i--)dot(ctx,3,7,154+i,"#2414050b");
    dot(ctx,0,4,154,"#863f21","#4a281b",4);
    dot(ctx,0,0,154,gradient(ctx.createLinearGradient(-94,-142,115,126),
      "#fff4b6","#ecac60","#e89f60","#8e4629","#fac881"),"#713d23",2);
    dot(ctx,0,0,146,"#cd8042","#ffe2a6",1);
    dot(ctx,0,0,143,gradient(ctx.createLinearGradient(98,148,-111,-124),
      "#e69c56","#713723","#55271b"));
    dot(ctx,0,0,136,gradient(ctx.createLinearGradient(-44,-140,96,129),
      "#3b221a","#59331f","#8d5732"));
    for(let i=0;i<1650;i++){
      const r=134*Math.sqrt(rng()),a=rng()*2*Math.PI;
      dot(ctx,r*Math.cos(a),r*Math.sin(a),.3+2.6*rng(),i%3?"#361b1070":"#ffc9844d");
    }
    for(let i=0;i<90;i++){
      const a=i/90*2*Math.PI;
      dot(ctx,Math.cos(a)*150,Math.sin(a)*150,i%3===0?2.45:.9,i%3===0?"#813824":"#fff1c8");
    }
    for(const [x,y,a] of places)group(ctx,{x,y,angle:a,sx:size/40},()=>{
      dot(ctx,2,2,28,"#34170887");
      box(ctx,-19,-9,38,19,gradient(ctx.createLinearGradient(0,-10,0,10),
        "#fffacc","#ffcd79","#c78343"),11,"#422412");
      line(ctx,[[-15,-1],[-6,1],[9,0],[14,-3]],"#8e532b",2);
    });
  },1.65);
  const plants=Array.from({length:6},(_,i)=>layer(90,90,ctx=>{
    dot(ctx,46,48,31,"#120e05a8");
    dot(ctx,45,45,24,"#415722");
    sprout(ctx,45,45,44,seed+21*i);
    dot(ctx,45,45,5,"#def57a","#37481e");
  },1.65));
  return function(ctx,x,y,r,bits,{growth=()=>1}={}){
    if(bits.length!==n)throw RangeError("Eine Keimangabe pro Platz erwartet");
    group(ctx,{x,y,sx:r/154},()=>{
      ctx.drawImage(base,-170,-170,340,340);
      bits.forEach((v,i)=>{
        if(!v)return;
        const [u,w,a]=places[i],s=growth(i);
        if(s>0)group(ctx,{x:u,y:w,sx:size/40*s,angle:a-.85*(1-s)},
          ()=>ctx.drawImage(plants[i%6],-45,-45,90,90));
      });
    });
  };
}
