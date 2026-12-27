import { sequence } from "../../shared/math/stage/sequence.js";
import { ceramic,moss } from "../../shared/math/material/mosaic.js";
import { group,dot,line,label,polygon,trace } from "../../shared/math/view/draw.js";
import { rightMark } from "../../shared/math/view/angles.js";
import { mix } from "../../shared/math/core/numbers.js";
const floor=moss(164),L=122;
const inner=[[0,0],[L,0],[0,L]],outer=[[L,L],[0,L],[L,0]];
const square=[[0,0],[L,0],[L,L],[0,L]],modes=["pearl","blue","pearl","blue"];
const edge=L*Math.SQRT2;
function measure(ctx,x,y,w,text,ink){
  line(ctx,[[x,y],[x+w,y]],ink,5);
  for(const u of [x,x+w])dot(ctx,u,y,6,ink);
  label(ctx,text,x+w/2,Math.max(17,y-26),{size:31,color:ink,weight:600});
}
function scene({ctx,p,m}){
  floor(ctx);
  const slit=m.range(4,11),leave=m.range(12,21),fit=m.range(21,29),turn=m.range(34,42);
  const aside=m.range(40,47),cx=mix(380,231,aside);
  group(ctx,{x:cx,y:200,angle:turn*Math.PI/4},()=>{
    for(let i=0;i<4;i++){
      group(ctx,{angle:i*Math.PI/2},()=>{
        const gap=(1-fit)*38;
        if(!leave){
          group(ctx,{x:gap,y:gap},()=>{
            ceramic(ctx,square,{mode:modes[i]});
            line(ctx,trace([[0,L],[L,0]],slit),"#774b26",3);
          });
        }else{
          group(ctx,{x:38+leave*55,y:38+leave*55,opacity:1-leave},()=>ceramic(ctx,outer,{mode:modes[i]}));
          group(ctx,{x:gap,y:gap},()=>{
            ceramic(ctx,inner,{mode:modes[i],shadow:5*(1-fit)});
            const alpha=m.range(14,19)*(1-m.range(30,34));
            group(ctx,{opacity:alpha},()=>rightMark(ctx,p,[L,0],[0,0],[0,L],{size:20,ink:"#584527",weight:2.4}));
          });
        }
      });
    }
    group(ctx,{opacity:m.range(28,32)},()=>{
      const contour=[[0,-L],[L,0],[0,L],[-L,0]];
      polygon(ctx,contour,null,"#ffecaf",4.2);
      for(const [i,c] of contour.entries())
        rightMark(ctx,p,contour[(i+3)%4],c,contour[(i+1)%4],{size:14,ink:"#715939"});
    });
  });
  group(ctx,{opacity:1-m.range(8,12)},()=>measure(ctx,418,35,L,"1","#fff3c9"));
  group(ctx,{opacity:m.range(31,35)},()=>{
    dot(ctx,cx,200,39,"#173e3ceb","#ffecb4",2);
    label(ctx,"2",cx,199,{color:"#fff9df",size:49,face:"Fraunces"});
  });
  const a=m.range(42,47);
  group(ctx,{opacity:a},()=>measure(ctx,405,104,L,"1","#a8e1d3"));
  group(ctx,{opacity:m.range(46,50)},()=>measure(ctx,405,200,edge,"?","#fff1ac"));
  group(ctx,{opacity:m.range(50,54)},()=>measure(ctx,405,296,2*L,"2","#ffe2c7"));
  group(ctx,{opacity:m.range(46,50)},()=>line(ctx,[[cx-edge/2,104],[cx+edge/2,104]],"#ffecab",5));
}
sequence([{paper:"night",paint:scene,lines:[
  [0,"Vier helle Platten im Moos. Jede hat die Seitenlänge eins und damit die Fläche eins."],
  [5,"Ein Schnitt von Ecke zu Ecke teilt jede Platte in zwei gleich große Hälften."],
  [12,"Die äußeren Stücke lösen sich. Vier Hälften bleiben zurück. Ihre Fläche zusammen entspricht zwei ganzen Platten."],
  [21,"Die vier rechten Winkel rücken in die Mitte. Außen liegen jetzt vier gleich lange Diagonalen."],
  [29,"An jeder äußeren Ecke treffen sich zwei Winkel von je 45 Grad. Wieder ein Quadrat."],
  [35,"Beim Drehen ändert sich seine Fläche nicht. Sie ist genau zwei.","4 · ½ = 2"],
  [43,"Eine Seite der Länge eins wäre zu kurz. Das ergäbe nur die Fläche eins."],
  [50,"Eine Seite der Länge zwei wäre zu lang. Das ergäbe die Fläche vier."],
  [55,"Dazwischen liegt eine Länge, deren Quadrat genau zwei ist. Welche Zahl ist das?"]
]}],{cover:31});
