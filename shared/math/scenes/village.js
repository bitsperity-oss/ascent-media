import { orbit } from "../view/solid.js";
import { group,dot,line,box,label } from "../view/draw.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { studySolid,cabinet } from "../models/study-solid.js";
import { studyWorkshop } from "../material/study-workshop.js";
import { spruce } from "../material/spruce.js";
import { bench,shadow } from "../material/bench.js";
import { grain } from "../material/fibre.js";
import { random } from "../core/numbers.js";

const pi=Math.PI,ta=2*pi;
const ink="#1e2524",cream="#fff7d6",gold="#ffcb64";

// An orthographic turntable. Positions and camera directions for the
// seven houses share one world frame. Selecting a part brings its
// house to the front at zero degrees, then rotates the whole landscape.
export function village(){
  const table=bench("autumn",261,{foreground:false});
  const tree=[spruce(173),spruce(491)];
  const solid=studyWorkshop(),rng=random(113);
  const plate=layer(630,630,c=>{
    c.translate(315,315);
    dot(c,0,0,315,gradient(c.createRadialGradient(0,0,10,0,0,315),"#bdca73","#90ae5f","#52713b","#38513a"));
    for(let i=0;i<3200;i++){
      const a=ta*rng(),r=Math.sqrt(rng())*306;
      dot(c,r*Math.cos(a),r*Math.sin(a),rng()*2.2,i%3?"#25462266":"#ffff8688");
    }
    for(let i=0;i<7;i++)group(c,{angle:pi-ta*i/7},()=>{
      line(c,[[0,-208],[0,9]],"#644426",27);
      line(c,[[0,-208],[0,9]],"#d4b474",22);
      for(let j=0;j<57;j++)dot(c,(rng()-.5)*18,-200*rng(),rng()*2.6,"#624a2b8a");
    });
    for(const [r,w,col] of [[109,28,"#715531"],[109,23,"#d4b474"],[304,5,"#f1cc86"],[313,8,"#612a16"]])
      dot(c,0,0,r,null,col,w);
    dot(c,0,0,84,gradient(c.createLinearGradient(-53,-52,73,71),"#85e2ba","#408e87","#286268"),"#4f4b24",6);
    for(let i=0;i<88;i++){
      const a=ta*rng(),r=rng()*74;
      line(c,[[r*Math.cos(a),r*Math.sin(a)],[r*Math.cos(a)+7,r*Math.sin(a)-3]],"#fff2ac66",1.3);
    }
    grain(c,14,511);
  },1.45);
  const roofs=[studySolid(3,2.1,2.1,.64),studySolid(2,2.8,1.6,.68),null,null,studySolid(5,2.8,2.8,.72)];
  const stands=[null,null,studySolid(1,2.8,2,1.21),studySolid(1,2.4,2.4,1.2),null,
    studySolid(4,2.8,2.8,1.25),studySolid(4,1.24,1.24,.75)];
  const sims=[.77,.67,.67,.69,.66,.64,.69];
  const face=Math.sin(.462);
  function town(ctx,focus,angle){
    table(ctx,()=>{
      shadow(ctx,380,368,367,32);
      for(let j=19;j>=0;j-=2){
        ellipse(ctx,380,237+j,307,face*307);
        ctx.fillStyle=j%8<2?"#f6c37a":j>11?"#663423":"#955b31";
        ctx.fill();
      }
      group(ctx,{x:380,y:237,sx:1,sy:face,angle:0},()=>{
        group(ctx,{angle},()=>ctx.drawImage(plate,-307,-307,614,614));
      });
      const c=orbit({yaw:angle,pitch:.462,center:[380,237],scale:46});
      const items=[];
      function plant(alpha,r,draw){
        const p=[Math.sin(alpha)*r,-Math.cos(alpha)*r,0];
        const [x,y]=c.project(p);
        shadow(ctx,x,y+3,r===4.36?64:24,r===4.36?24:9);
        items.push({draw,x,y,z:c.depth(p)});
      }
      for(let i=0;i<7;i++){
        const a=ta*(i-focus)/7;
        plant(a,4.36,(x,y)=>{
          const scale=sims[i]*46,pitch=.462,yaw=angle-a;
          if(i===focus)for(const h of [3,0]){
            ellipse(ctx,x,y+h,69,69*face);
            ctx.strokeStyle=h?ink:gold;ctx.lineWidth=4;ctx.stroke();
          }
          function place(body,style,lit=false){
            solid(ctx,body,{x,y,scale,yaw,pitch,style,weight:lit?2.45:1.55,
              accent:lit?.15:0,edge:lit?gold:"#462b1f"});
            y-=body.h*scale*Math.cos(pitch);
          }
          if(stands[i])place(stands[i],i>3?"tower":"wall");
          place(cabinet[i],["wall","wall","roof","roof","tower","roof","globe"][i],i===focus);
          if(roofs[i])place(roofs[i],"roof");
        });
        plant(a+pi/7,3.83,(x,y)=>tree[i%2](ctx,x,y,66+13*(i%3)));
        plant(a+.36,5.51,(x,y)=>tree[(i+1)%2](ctx,x,y,48+6*(i%2)));
        if(i%2===0)plant(a+.15,2.32,(x,y)=>tree[i%2](ctx,x,y,46));
      }
      for(const {draw,x,y} of items.sort((a,b)=>a.z-b.z))draw(x,y);
    });
  }
  function backdrop(ctx){
    table(ctx,()=>{
      box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,0,400),"#f9d48715","#40332629","#19393691"));
    });
  }
  function alone(ctx,i,angle,mode){
    backdrop(ctx);
    const shape=cabinet[i],pitch=mode===1?.43:mode===2?0:pi/2;
    const scale=mode===1?78:mode===2?101:86;
    const y=mode===3?164:mode===2?167+shape.h*scale/2:164+shape.h*scale*Math.cos(pitch)/2;
    if(mode===1)shadow(ctx,380,y+10,shape.w*scale*.72,33);
    else box(ctx,120,23,520,286,"#ffedbfde",9,ink);
    solid(ctx,shape,{x:380,y,scale,yaw:angle,pitch,silhouette:mode===2});
    const note=["","Schräg von oben","Waagerechter Blick","Senkrecht von oben"][mode];
    box(ctx,73,327,614,58,ink,10,cream);
    label(ctx,note+"  ·  "+shape.name,380,356,{size:31,max:579,color:gold});
  }
  return {town,alone,backdrop,solid};
}
