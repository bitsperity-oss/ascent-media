import { forestTable } from "./bark.js";
import { grain } from "./fibre.js";
import { gradient,layer,ellipse } from "../view/surface.js";
import { box,line,polygon,dot,group,label } from "../view/draw.js";

// Stationery is cached before typesetting so the lettering always uses
// the bundled font, even if it finishes loading after the first frame.
export function letterDesk(seed=521){
  const desk=forestTable();
  const sheet=layer(624,350,ctx=>{
    const tint=gradient(ctx.createLinearGradient(0,0,500,362),"#fff5cd","#fff9e6","#f4e3ba","#fff6da");
    box(ctx,1,1,622,348,tint,6,"#b1804e");
    box(ctx,16,15,592,321,null,2,"#b49a6a");
    line(ctx,[[37,85],[579,85]],"#b1976999",2.4);
    for(const y of [107,249]){
      line(ctx,[[18,y],[606,y]],"#9c805435",2);
      line(ctx,[[18,y+3],[606,y+3]],"#fffdf299",2);
    }
    grain(ctx,16,seed,1);
  },1.62);
  const seal=layer(96,96,ctx=>{
    dot(ctx,48,53,43,"#4f2c1649");
    dot(ctx,48,48,43,gradient(ctx.createLinearGradient(20,14,66,79),"#ab4421","#cb6636","#8a311e"),"#642014",2);
    dot(ctx,48,48,34,"#963620","#ecad64",1.8);
    line(ctx,[[45,70],[45,48],[58,30]],"#f9d397",3.3);
    for(const [x,y,a] of [[35,48,.85],[57,53,-.75],[62,29,-.65]]){
      ellipse(ctx,x,y,12,5,a);
      ctx.fillStyle="#f1c48b";ctx.fill();
    }
  },1.7);
  return (ctx,{title,lines=[],foot="",code="",angle=-.02,ink="#1b5446"}={})=>{
    desk(ctx);
    group(ctx,{x:380,y:200,angle:angle-.11},()=>{
      polygon(ctx,[[-289,-151],[275,-151],[275,148],[-289,148]],"#deb784","#804019",3);
      polygon(ctx,[[-289,-151],[-18,38],[275,-151]],"#fff2d6","#ad7f41",2);
    });
    group(ctx,{x:380,y:200,angle},()=>{
      group(ctx,{},()=>{
        ctx.shadowColor="#231604a8";ctx.shadowOffsetY=9;ctx.shadowBlur=15;
        ctx.drawImage(sheet,-312,-175,624,350);
      });
      label(ctx,title,-265,-121,{face:"Fraunces",align:"left",size:32,weight:600,color:ink,max:393});
      if(code)label(ctx,code,259,-121,{align:"right",size:22,color:ink,max:123});
      lines.forEach((s,i)=>label(ctx,s,0,-2+(i-(lines.length-1)/2)*46,
        {face:"Fraunces",size:31,color:"#352e22",max:546}));
      label(ctx,foot,-266,117,{align:"left",size:25,color:ink,max:421});
      ctx.drawImage(seal,195,66,96,96);
    });
  };
}
