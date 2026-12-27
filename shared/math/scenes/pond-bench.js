import { landscape,pond } from "../material/valley.js";
import { boards } from "../material/jetty.js";
import { frond } from "../material/botany.js";
import { rings } from "../material/ripple.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { box,line,label } from "../view/draw.js";
import { decimal } from "../view/plot.js";

export function pondBench(){
  const sky=landscape(),wood=boards(760,64,{planks:2,seed:441});
  const plants=layer(760,400,ctx=>{
    frond(ctx,-31,331,274,-1.19,743);
    frond(ctx,-16,377,183,-.74,63);
    frond(ctx,757,398,271,-2.36,583);
    frond(ctx,791,343,217,-2.14,94);
  },1.65);
  return (ctx,p,time)=>{
    sky(ctx,760,310,"dawn",703);
    pond(ctx,760,400,224,time,{soft:"#5f9e96",other:"#1e5968",paper:"#c3edbf"});
    for(const [x,y,d] of [[74,297,1.3],[365,265,.3],[650,325,2.4],[471,306,4]])
      rings(ctx,x,y,58,(time+d)%5,{aspect:.21,duration:3.8});
    wood(ctx,0,336);
    ctx.drawImage(plants,0,0,760,400);
  };
}

export function pierGauge(ctx,x,v,{y=335,w=116,h=256,capacity=12,marks=[0,3,6,9,12],top=true}={}){
  const a=x-w/2,b=x+w/2,H=v*h/capacity;
  ellipse(ctx,x+6,y+5,w*.77,10);ctx.fillStyle="#19241673";ctx.fill();
  box(ctx,a,y-h,w,h,gradient(ctx.createLinearGradient(a,0,b,0),"#dff0da97","#ffffff5a","#f2fddb9c"));
  if(v>0){
    box(ctx,a,y-H,w,H,gradient(ctx.createLinearGradient(a,0,b,0),"#135775f0","#80dfedca","#176c8adc"));
    line(ctx,[[a,y-H],[b,y-H]],"#eaffeb",3.1);
  }
  for(const [color,width] of [["#4c391e",9],["#c99052",6],["#fff3af",1.7]])
    line(ctx,[[a,y-h],[a,y],[b,y],[b,y-h]],color,width);
  for(const j of [y-h,y])box(ctx,a-9,j-5,w+18,10,gradient(ctx.createLinearGradient(a,0,b,0),"#784221","#ffd582","#b57036","#643922"),3,"#693b24");
  line(ctx,[[a+12,y-h+11],[a+12,y-11]],"#fffef8b0",4.6);
  box(ctx,b+7,y-h-15,54,h+30,"#10312fee",12);
  for(const n of marks){
    const u=y-n*h/capacity;
    line(ctx,[[b-14,u],[b+16,u]],"#fff5c3",2.4);
    label(ctx,n,b+37,u,{size:20,color:"#fff2d6"});
  }
  if(top){
    box(ctx,a-15,y-h-64,w+30,46,"#143c36ed",19,"#fbd08d");
    label(ctx,decimal(v,2)+" l",x,y-h-42,{size:28,color:"#fff2d6",max:w+15});
  }
}
