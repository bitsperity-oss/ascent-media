import { gradient } from "./surface.js";
import { group,dot,box,line,label,polygon } from "./draw.js";

// Beam and suspension are independent: the pans translate along the arc of
// each pin and stay level. Loads draw at the centre of their pan, base y = 0.
export function balance(ctx,{x=380,y=100,arm=219,drop=173,radius=116,angle=0,base=346,
  left,right,pointer=true}={}){
  const brass=gradient(ctx.createLinearGradient(x-37,y,x+42,y),"#6a4020","#d9a14d","#ffdda1","#b06c32","#704323");
  const ink="#432908";
  box(ctx,x-90,base-10,180,22,"#492b1c",7);
  box(ctx,x-83,base-16,166,19,brass,7,ink);
  polygon(ctx,[[x-60,base-17],[x-24,base-96],[x-11,y-1],[x+11,y-1],[x+24,base-96],[x+60,base-17]],brass,ink);
  line(ctx,[[x,y],[x,base-40]],"#fff2ac66",3);
  if(pointer){
    box(ctx,x-43,y+57,86,66,"#f7e9bc",32,"#806137");
    for(let i=-2;i<=2;i++){
      const a=i*.133;
      line(ctx,[[x+91*Math.sin(a),y+91*Math.cos(a)],[x+108*Math.sin(a),y+108*Math.cos(a)]],ink,i?1.8:3);
    }
  }
  group(ctx,{x,y,angle},()=>{
    box(ctx,-arm-14,-9,2*arm+28,18,"#56361e",8);
    box(ctx,-arm-10,-7,2*arm+20,12,
      gradient(ctx.createLinearGradient(0,-7,0,6),"#f5cb6e","#af733e","#774221"),6);
    if(pointer)polygon(ctx,[[-6,0],[6,0],[0,102]],"#973f23",ink);
  });
  dot(ctx,x,y,17,brass,ink,2.4);
  dot(ctx,x,y,7,ink);
  for(const d of [-1,1]){
    const u=x+d*arm*Math.cos(angle),v=y+d*arm*Math.sin(angle);
    group(ctx,{x:u,y:v},()=>{
      line(ctx,[[0,0],[0,drop]],"#623c20",2);
      for(const sign of [-1,1]){
        line(ctx,[[sign*radius,drop],[0,0]],"#583822",3.9);
        line(ctx,[[sign*radius-1,drop],[0,0]],"#ffdb7c",1.3);
      }
      // Rear suspension, then the load, then the lip of the pan.
      group(ctx,{y:drop},()=>{(d<0?left:right)?.(ctx);});
      polygon(ctx,[[-radius-5,drop],[radius+5,drop],[radius-15,drop+14],[0,drop+20],[-radius+15,drop+14]],
        gradient(ctx.createLinearGradient(-radius,drop,radius,drop),"#74401d","#d09a3e","#ffeb9e","#a25927","#60381e"),ink);
      dot(ctx,0,0,9,"#f1bb5c",ink,2);
      dot(ctx,0,0,3,ink);
    });
  }
}
export function weight(ctx,x,y,{w=45,h=49,text="",shade="gold"}={}){
  const turquoise=shade==="jade";
  const fill=gradient(ctx.createLinearGradient(x-w/2,y,x+w/2,y),
    ...(turquoise?["#1b4e49","#3b7666","#215d52","#153b34"]:["#b2752f","#ffdb76","#f6c55e","#ab672a"]));
  const edge="#3b2916";
  box(ctx,x-w*.21,y-h-7,.42*w,14,fill,5,edge);
  box(ctx,x-w/2,y-h,w,h,fill,6,edge);
  line(ctx,[[x-w*.38,y-4],[x+w*.38,y-4]],"#fffec765",1.6);
  if(text!=="")label(ctx,text,x,y-h*.51,{size:Math.min(31,h*.68),max:w*.79,color:turquoise?"#fff7dd":"#3f2a04",face:"Fraunces"});
}
