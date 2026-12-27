import { seedbed } from "../material/seedbed.js";
import { lilyPond } from "../material/jetty.js";
import { box,line,group,dot,label,polygon } from "../view/draw.js";
import { layer,gradient } from "../view/surface.js";
import { decimal } from "../view/plot.js";
import { random } from "../core/numbers.js";

// Orthographic garden plan. The bank takes the place of one side.
// At both degenerate boundaries the bed disappears, the fence remains.
export function bankGarden(length=20,{seed=610}={}){
  if(!(length>0&&Number.isFinite(length)))throw RangeError("Länge prüfen");
  const unit=520/length,bank=79,rand=random(seed),pond=lilyPond(seed);
  const soil=seedbed(20,10,i=>i%7===0?"pearl":i%3?"green":"violet",{side:26,seed});
  const field=layer(760,400,ctx=>{
    pond(ctx,.8);
    box(ctx,0,bank,760,400-bank,gradient(ctx.createLinearGradient(0,bank,0,400),"#826434","#9baf56","#60793d","#183d2d"));
    for(let i=0;i<6200;i++){
      const x=760*rand(),y=bank+rand()*334,h=rand()*6;
      line(ctx,[[x,y],[x+2,y-h]],i%2?"#efce7044":"#193e3654",1.3);
      if(i%57===0)dot(ctx,x,y-h,rand()*2.2+.65,i%171?"#fbe487":"#fff7dd");
    }
    for(let i=0;i<200;i++){
      const x=rand()*760,y=bank+rand()*8;
      for(let j=0;j<4;j++){
        const d=rand()*36-18,h=rand()*30+4;
        polygon(ctx,[[x-3,y],[x+d*.5-2,y-h*.51],[x+d,y-h],[x+3,y]],["#394521","#b1b94c","#5b7729","#dabb61"][j]);
      }
    }
    line(ctx,[[0,bank],[760,bank]],"#514023",5);
    line(ctx,[[0,bank],[760,bank]],"#e1ba76",2);
    box(ctx,237,8,286,43,"#0e3331da",14);
    label(ctx,"Schilfufer",380,30,{size:26,color:"#fff2c6"});
  },2);
  function layout(depth){
    if(depth<0||depth>length/2||!Number.isFinite(depth))throw RangeError("Tiefe prüfen");
    const width=length-2*depth,x=380-unit*width/2,y=bank+depth*unit;
    return {depth,width,area:depth*width,x,y,right:760-x};
  }
  function draw(ctx,depth,{grip=false,symbolic=false}={}){
    const {x,y,right,width}=layout(depth);
    ctx.drawImage(field,0,0,760,400);
    if(right>x&&y>bank)group(ctx,{},()=>{
      box(ctx,x,bank,right-x,y-bank,"#70421b");ctx.clip();
      group(ctx,{x:120,y:bank},()=>soil.draw(ctx));
    });
    const path=[[x,bank],[x,y],[right,y],[right,bank]];
    line(ctx,path.map(([u,v])=>[u+2,v+6]),"#27231e64",12);
    line(ctx,path,"#462618",10);line(ctx,path,"#fbd085",6);line(ctx,path,"#9f5121",2.5);
    for(const pi of path)dot(ctx,...pi,8,"#fbd797","#462315",3);
    const chip=(u,v,t)=>{
      box(ctx,u-50,v-19,100,38,"#102d23e8",12);
      label(ctx,t,u,v,{color:"#fff3d4",size:24});
    };
    for(const u of [x-57,right+57])chip(u,(bank+y)/2,symbolic?"x":decimal(depth)+" m");
    chip(380,y+33,symbolic?"b":decimal(width)+" m");
    if(grip){
      dot(ctx,380,y,15,"#ffeeab","#542a1b",3.3);
      line(ctx,[[372,y-3],[388,y-3]],"#422413",2);
      line(ctx,[[372,y+3],[388,y+3]],"#422413",2);
    }
  }
  return {unit,bank,draw,layout};
}
