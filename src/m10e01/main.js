import { sketchpad } from "../../shared/math/stage/sketchpad.js";
import { icedPane,frostStroke } from "../../shared/math/material/frost.js";
import { generatedBy,orbitOf } from "../../shared/math/models/square-symmetry.js";
import { layer } from "../../shared/math/view/surface.js";
import { group,dot,line,label } from "../../shared/math/view/draw.js";

const glass=icedPane();
const tools=[
  {id:"x",name:"An der x-Achse",active:true},
  {id:"y",name:"An der y-Achse"},
  {id:"swap",name:"An y = x",active:true},
  {id:"half",name:"Halbe Drehung"}
];
const initial=()=>[
 [[0,0],[54,10],[89,39],[148,46],[178,75],[231,82]],
 [[87,39],[123,19],[178,21],[196,12]],
 [[148,46],[150,78],[184,123]],
 [[0,0],[35,34],[65,39],[101,73],[114,103]]
];
const ink=layer(760,600,()=>{},1.8);
const saved=[];
let composition;
function stroke(ctx,points,index,maps){
  for(const [a,b,c,d] of maps)group(ctx,{x:380,y:300,sy:-1},()=>{
    ctx.transform(a,c,b,d,0,0);
    frostStroke(ctx,points,530+index);
  });
}
function paint({ctx,model:{mode,strokes,draft,cursor}}){
  glass(ctx);
  const maps=generatedBy([...mode]),key=String(maps);
  const c=ink.getContext("2d");
  if(key!==composition||saved.some((path,i)=>strokes[i]!==path)){
    c.clearRect(0,0,760,600);
    saved.length=0;composition=key;
  }
  while(saved.length<strokes.length){
    const path=strokes[saved.length];
    stroke(c,path,saved.length,maps);saved.push(path);
  }
  group(ctx,{},()=>{
    dot(ctx,380,300,279,"#19304238");ctx.clip();
    for(const [id,x,y] of [["x",1,0],["y",0,1],["swap",1,1]]){
      const on=mode.has(id);
      if(!on&&id==="swap")continue;
      line(ctx,[[380-277*x,300+277*y],[380+277*x,300-277*y]],on?"#ffd693ca":"#bee1e775",on?2.3:1.6,[7,6]);
    }
    ctx.drawImage(ink,0,0,760,600);
    if(draft)stroke(ctx,draft,strokes.length,maps);
  });
  const axis={color:"#fff9df",size:28,weight:600,halo:"#183849",haloWidth:6};
  label(ctx,"x",686,300,axis);
  label(ctx,"y",353,18,axis);
  dot(ctx,380,300,mode.has("half")?11:5,"#ffd993","#533518",1.3);
  if(cursor){
    const [x,y]=cursor;
    dot(ctx,380+x,300-y,11,"#efb256","#fff8d3",3);
    dot(ctx,380+x,300-y,4,"#563715");
  }
}
sketchpad({lead:"Ziehe eine Linie in das runde Eisfenster. Schalte Spiegelungen und Drehung einzeln dazu. Jede gewählte Bewegung wirkt auch auf alle Kopien. Was passiert auf einer Achse?",
 initial,tools,paint,within:([x,y])=>Math.hypot(x,y)<=266,position:[70,30],
 label:"Runde Eisfläche um den Ursprung. Alle Striche erscheinen mit den gewählten Symmetrien.",
 describe({mode,lastPoint,key}){
   const maps=generatedBy([...mode]),count=orbitOf(lastPoint,maps).length;
   return (key?"Stift bei ("+Math.round(lastPoint[0])+" | "+Math.round(lastPoint[1])+"). ":"")+
     (maps.length===1?"Nur das Original.":maps.length+" Lagen mit dem Original.")+
     " Die Stiftspitze hat "+(count===1?"eine Position.":count+" verschiedene Positionen.")+
     (count<maps.length?" Manche Bilder treffen zusammen.":"");
 }});
