import {clearing} from "../material/clearing.js";
import {group,dot,line,label,box} from "../view/draw.js";
import {layer,gradient} from "../view/surface.js";

export const dark="#0c302e",cream="#fff7d9",mint="#a1f7e1",honey="#ffcf77";
export const words=(ctx,s,x,y,color=cream,size=36,max=596)=>label(ctx,String(s),x,y,{color,size,max,weight:600});

function seat(covered){
  return layer(54,53,ctx=>{
    box(ctx,7,9,43,41,"#39230d5c",8);
    box(ctx,4,4,44,41,covered?"#052725":"#985221",8,"#3b311c");
    const wood=gradient(ctx.createLinearGradient(4,4,46,46),...(covered?
      ["#207062","#114844","#0b3534"]:["#fed776","#fff0ae","#e7a14e"]));
    box(ctx,4,3,44,39,wood,7,covered?mint:"#fff1bb");
    if(covered){
      // A leaf and a sun have different silhouettes even without colour.
      ctx.beginPath();
      ctx.moveTo(15,30);ctx.quadraticCurveTo(10,11,38,10);
      ctx.quadraticCurveTo(36,36,15,30);ctx.fillStyle=mint;ctx.fill();
      line(ctx,[[14,31],[30,18]],dark,2.2);
    }else{
      dot(ctx,26,23,7.5,"#944c23");
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4,u=Math.cos(a),v=Math.sin(a);
        line(ctx,[[26+u*11,23+v*11],[26+u*14,23+v*14]],"#944c23",2.5);
      }
    }
  },2);
}
export function schoolYard(seed=341){
  const meadow=clearing(seed);
  const sunny=seat(false),shade=seat(true);
  function ground(ctx,m){
    meadow(ctx,m.reduced?0:m.t);
  }
  function chair(ctx,x,y,leaf,{size=46,pulse=0}={}){
    const w=size*(1+.11*Math.sin(pulse*Math.PI));
    ctx.drawImage(leaf?shade:sunny,x-w/2,y-w/2,w,w);
  }
  function bench(ctx,x,y,marked,{gap=48,width=46,focus=-1,pulse=0}={}){
    box(ctx,x-gap*.5,y-12,gap*8,24,"#735339",6,dark);
    for(let i=0;i<8;i++)chair(ctx,x+i*gap,y,i<marked,{size:width,pulse:i===focus?pulse:0});
  }
  function yard(ctx,m,rowState){
    ground(ctx,m);
    box(ctx,41,33,432,339,"#171c14aa",23);
    const tile=gradient(ctx.createLinearGradient(37,71,417,363),"#d8bd8c","#fff2c6","#d9c18e","#f4d8a6");
    box(ctx,33,24,432,342,tile,20,"#fbd08d");
    box(ctx,46,37,406,316,null,12,"#89663b");
    for(let j=0;j<6;j++){
      const row=rowState(j);
      if(!row)continue;
      group(ctx,{opacity:row.opacity??1},()=>bench(ctx,81,66+52*j,row.marked,row));
    }
    box(ctx,481,32,247,327,dark,17,"#efa75c");
    box(ctx,491,42,227,307,null,13,"#afcbb659");
  }
  return {ground,chair,bench,yard};
}
