import { gradient,layer } from "../view/surface.js";
import { line,polygon,group,dot } from "../view/draw.js";
import { random } from "../core/numbers.js";
import { clearing } from "./clearing.js";

export function gorge(seed=537){
  const rand=random(seed),wood=clearing(seed);
  const channel=(x,u=0)=>197+21*Math.sin(x/117)+13*Math.cos(x/53)+u*(37+8*Math.sin(x/78)+4*Math.cos(x/18));
  const bank=(s,k=0)=>Array.from({length:99},(_,i)=>{
    const x=i*8-7;
    return [x,channel(x,s)+s*k+(rand()-.5)*8];
  });
  const a=bank(-1),b=bank(1);
  const base=layer(760,400,g=>{
    wood(g);
    for(const [i,t] of [a,b].entries()){
      const s=i?1:-1;
      const cliff=bank(s,40);
      polygon(g,[...t,...cliff.toReversed()],"#635338");
      for(let j=1;j<t.length;j++){
        const d=1+rand()*1.8;
        polygon(g,[t[j-1],t[j],cliff[j],cliff[j-1]],["#63533f","#503d2c","#83704e","#846645","#a77d50"][j%5],"#3a3524",d);
        line(g,[cliff[j-1],cliff[j]],"#dbbb81",d+1);
        for(let n=0;n<3;n++)dot(g,cliff[j][0]+rand()*7,cliff[j][1]+s*rand()*9,2+rand()*4,"#53612d");
      }
    }
    polygon(g,[...a,...b.toReversed()],gradient(g.createLinearGradient(0,0,760,0),"#102d35","#29605c","#235f6e","#112834","#27605a","#12556a"),"#263021",3);
    for(let i=0;i<149;i++){
      const x=rand()*760,y=channel(x,(.73+rand()*.31)*(i%2?1:-1));
      dot(g,x+2,y+2,rand()*8+2,"#183c3f");
      dot(g,x,y,rand()*6+2,"#a39072","#483c33",1.3);
    }
  },1.55);
  const current=Array.from({length:154},()=>[rand()*840,rand()*1.8-.9,rand()*27+6,30+rand()*28]);
  return (ctx,time=0)=>{
    ctx.drawImage(base,0,0,760,400);
    group(ctx,{},()=>{
      polygon(ctx,[...a,...b.toReversed()]);ctx.clip();
      for(const [x,u,l,v] of current){
        const q=(x+time*v)%840-65;
        const path=Array.from({length:8},(_,i)=>{
          const a=q+i*l/7;
          return [a,channel(a,u)+.94*Math.sin(i+time)];
        });
        line(ctx,path,"#dbffef52",1.1+Math.abs(u));
      }
    });
  };
}
