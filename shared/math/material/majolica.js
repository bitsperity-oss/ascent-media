// Distinct reliefs keep the pattern legible in greyscale. A cut through
// the four corners of a single square also clips the relief on its face.
import {ceramic} from "./mosaic.js";
import {group,line,dot,polygon} from "../view/draw.js";
import {ellipse,layer} from "../view/surface.js";

const motifs={S:"amber",B:"pearl",W:"blue",L:"jade",empty:"pearl"};
const rim="#372c26";
const corner=[[-50,-50],[50,-50],[50,50],[-50,50]];

function relief(ctx,code){
  const pi=Math.PI;
  if(code==="S"){
    const core="#83330d";
    for(let i=0;i<12;i++)group(ctx,{angle:i*pi/6},()=>{
      polygon(ctx,[[-3.4,20],[0,i%2?34:39],[3.4,20]],core);
    });
    dot(ctx,0,0,15,"#ffdf67",core,4.2);
    dot(ctx,-4,-4,5,"#fff2a1");
  }
  if(code==="W"){
    for(const y of [-17,0,17]){
      const points=Array.from({length:25},(_,i)=>[-36+i*3,y-6*Math.sin(i*pi/12)]);
      line(ctx,points.map(([x,v])=>[x,v-4]),"#fffde8b0",5);
      line(ctx,points,"#104262",6.4);
    }
  }
  if(code==="L"){
    group(ctx,{angle:-.84},()=>{
      ctx.beginPath();
      ctx.moveTo(-34,0);
      ctx.bezierCurveTo(-14,-33,22,-22,43,0);
      ctx.bezierCurveTo(14,29,-18,27,-34,0);
      ctx.fillStyle="#15452d";ctx.fill();
      line(ctx,[[-44,0],[-26,0]],"#15452d",4.6);
      line(ctx,[[-28,0],[32,0]],"#deedaa",3.1);
      for(const x of [-18,-3,11])for(const d of [-1,1])
        line(ctx,[[x,0],[x+10,11*d]],"#deedaa",2.5);
    });
  }
  if(code==="B"){
    for(let i=0;i<5;i++)group(ctx,{angle:2*pi*i/5},()=>{
      ellipse(ctx,0,-18,13,17);
      ctx.fillStyle="#ac3735";ctx.fill();
      ctx.lineWidth=2;ctx.strokeStyle="#792126";ctx.stroke();
      line(ctx,[[0,-11],[0,-24]],"#ffb675",2.35);
    });
    dot(ctx,0,0,10,"#ffc652","#682429",3.1);
  }
}

// Cache only a small swatch per stamp and cut, never the positions of
// the tiles. Corner i is the right angle of a triangular half.
const cache=new Map();
export function glazed(ctx,x,y,side,code,{cut,selected=false,lift=0}={}){
  if(!(side>0&&Object.hasOwn(motifs,code))||
      cut!==undefined&&(!Number.isInteger(cut)||cut<0||cut>3))throw RangeError("Glasur oder Schnitt prüfen");
  const key=code+"/"+cut;
  if(!cache.has(key)){
    const face=layer(102,102,g=>{
      g.translate(51,51);
      const points=cut===undefined?corner:[corner[(cut+3)%4],corner[cut],corner[(cut+1)%4]];
      ceramic(g,points,{mode:motifs[code],shadow:0,seam:2.6,edge:rim});
      polygon(g,points);g.clip();
      if(cut===undefined)relief(g,code);
      else{
        const [u,v]=corner[cut];
        group(g,{x:u*.39,y:v*.39,sx:.52},()=>relief(g,code));
      }
    },2);
    cache.set(key,face);
  }
  group(ctx,{x,y,sx:side/100},()=>{
    if(lift>0){
      ctx.shadowOffsetY=lift*6;
      ctx.shadowBlur=6*lift;
      ctx.shadowColor="#081d1c9a";
    }
    ctx.drawImage(cache.get(key),-51,-51,102,102);
    if(selected){
      const inset=corner.map(([x,y])=>[x*.86,y*.86]);
      polygon(ctx,inset,null,"#541a13",7);
      polygon(ctx,inset,null,"#fff5b4",3.3);
    }
  });
}
