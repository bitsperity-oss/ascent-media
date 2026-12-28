import {specimen} from "../material/specimen.js";
import {forestTable} from "../material/bark.js";
import {box,dot,group,label,line} from "../view/draw.js";
import {gradient,layer} from "../view/surface.js";
import {grain} from "../material/fibre.js";

export const measurements=[52,44,60,32,68,46,50,56];
export const classes=[30,40,50,60,70];
export const spruce="#103e36",flame="#922e15",cream="#fff7db",slate="#0b302c";
export const word=(ctx,s,x,y,color=spruce,size=35,max=674)=>
  label(ctx,String(s),x,y,{color,size,max,weight:600});

export function herbarium(){
  const paint=forestTable();
  const paper=layer(694,356,g=>{
    box(g,1,1,692,354,gradient(g.createLinearGradient(81,0,649,301),"#ecd5a4","#fff9e8","#fff7da","#ffeac4"),13,"#5a3d25");
    box(g,9,9,676,338,null,8,"#93410d55");
    grain(g,10,561,.83);
  },1.6);
  return (ctx,open=true)=>{
    paint(ctx);
    if(open){
      box(ctx,39,31,697,357,"#341c1088",13);
      ctx.drawImage(paper,33,22,694,356);
    }
  };
}

// The blade is measured between the two endpoints of the midrib at x and
// x+length. The stalk lies to the left of the ruler's zero.
export function pressed(ctx,x,y,length,{red=false,angle=0}={}){
  group(ctx,{x,y,angle,sx:length/100,sy:length/139},()=>{
    specimen(ctx,50,0,50,{red,angle:0});
    for(let d of [1,-1])for(let i=1;i<=8;i++){
      const t=i/10,u=100*t,k=u+8,z=24*Math.sin(Math.PI*k/100)**.83;
      line(ctx,[[u-3,0],[u+2,d*z*.32],[k,d*z]],"#ffeea29c",.55);
      for(let j=1;j<=6;j++){
        const f=j/7;
        line(ctx,[[u+2+6*f,d*z*(.32+.68*f)],[u+6+6*f,d*z*(.28+.58*f)]],"#ffeda561",.26);
      }
    }
  });
}
export function leafTicket(ctx,x,y,n,{accent=n===50,fill=cream,ink=accent?flame:spruce,r=25,selected=false}={}){
  group(ctx,{x,y,sx:r/25},()=>{
    box(ctx,-34,-23,68,50,selected?ink:fill,10,ink);
    word(ctx,n,0,2,selected?cream:ink,34,61);
  });
}
export function leafCard(ctx,x,y,n,{angle=0,read=false,scale=1,highlight=false}={}){
  group(ctx,{x,y,angle,sx:scale},()=>{
    box(ctx,-78,-71,166,156,"#31160c95",8);
    box(ctx,-82,-76,164,152,cream,8,highlight?flame:"#8a6935");
    const length=n*1.95;
    pressed(ctx,-length*.43,-1,length,{red:n===50,angle:-.41});
    line(ctx,[[-73,27],[73,27]],highlight?flame:"#ab864e",highlight?3:1.6);
    dot(ctx,0,-61,7,"#824611","#fee294",2);
    dot(ctx,-1.7,-63,3.8,"#ffdd72");
    if(read)word(ctx,n+" mm",0,51,n===50?flame:spruce,31,145);
  });
}
