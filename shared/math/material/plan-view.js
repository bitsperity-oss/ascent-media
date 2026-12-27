// Orthographic details. Public units are metres, north is up, light falls
// from the north-west. These are geometry and materials, with no camera.
import { random } from "../core/numbers.js";
import { group,dot,line,polygon,box } from "../view/draw.js";
import { gradient } from "../view/surface.js";

const clay=["#7e311c","#da7740","#f59f52","#ac4b2e"];
const slate=["#163436","#47635c","#97a088","#375758"];

export function pitchedRoof(ctx,x,y,width,depth,angle=0,{seed=28,stone=false,chimney=true,tiles=true}={}){
  const [base,a,b,c]=stone?slate:clay;
  const r=random(seed),u=width/2,v=depth/2;
  group(ctx,{x,y,angle},()=>{
    const offset=Math.min(width,depth)*.45;
    const dx=Math.cos(Math.PI*.29-angle)*offset,dy=Math.sin(Math.PI*.29-angle)*offset;
    polygon(ctx,[[-u,-v],[u,-v],[u+dx,-v+dy],[u+dx,v+dy],[-u+dx,v+dy],[-u,v]],"#18200dc2");
    box(ctx,-u-.075,-v-.08,width+.15,depth+.16,"#321d12",.03);
    for(const sign of [-1,1]){
      const py=sign===-1?-v:0;
      const tones=sign===-1?[b,a,c]:[c,base,base];
      box(ctx,-u,py,width,v,gradient(ctx.createLinearGradient(-u,py,u,py+v),...tones));
      if(!tiles)continue;
      const rows=Math.max(2,Math.round(v/.3));
      const cols=Math.max(2,Math.round(width/.25));
      for(let j=1;j<=rows;j++){
        const dy=py+v*j/rows;
        line(ctx,[[-u,dy],[u,dy]],"#481e1966",.052);
        for(let i=0;i<cols;i++){
          const dx=-u+(i+.36)*width/cols;
          line(ctx,[[dx,dy-.05],[dx,dy-v/rows+.035]],r()<.32?"#2110083b":"#fff7b938",.07);
        }
      }
    }
    line(ctx,[[-u,-v],[u,-v]],"#ffda89",.11);
    line(ctx,[[-u,.045],[u,.045]],"#36170d",.21);
    line(ctx,[[-u,0],[u,0]],b,.14);
    for(const x of [-u,u])line(ctx,[[x,-v],[x,v]],x<0?"#ffe199":"#7e461f",.105);
    if(chimney){
      const x=u*.5,y=-v*.5;
      box(ctx,x-.12,y-.08,.77,.77,"#250e078a");
      box(ctx,x-.25,y-.25,.52,.52,"#f6dab1");
      box(ctx,x-.14,y-.14,.32,.32,"#281710");
    }
  });
}

export function rail(ctx,a,b,{spacing=.73,thickness=.049}={}){
  const length=Math.hypot(b[1]-a[1],b[0]-a[0]);
  const count=Math.ceil(length/spacing);
  const angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
  const t=thickness;
  const shade="#191e104d";
  line(ctx,[a,b].map(([x,y])=>[x+t*2,y+t*3]),shade,t*1.6);
  group(ctx,{x:a[0],y:a[1],angle},()=>{
    box(ctx,0,-t*.5,length,t,gradient(ctx.createLinearGradient(0,-t*.5,0,t*.5),"#fff0aa","#d68a3a","#884017","#46230c"));
    for(let i=0;i<=count;i++){
      const x=length*i/count;
      group(ctx,{x,angle:-angle},()=>{
        line(ctx,[[0,0],[2.5*t,3*t]],shade,2*t);
        box(ctx,-t,-t,2*t,2*t,"#603012",t*.25);
        box(ctx,-t,-t,1.66*t,1.66*t,"#f1bb77",t*.17);
        dot(ctx,-t*.16,-t*.18,t*.28,"#603f23");
      });
    }
  });
}

export function footbridge(ctx,x,y,width,depth,angle=0){
  group(ctx,{x,y,angle},()=>{
    const u=width/2,v=depth/2;
    box(ctx,-u+.45,-v+.42,width,depth,"#07180885");
    box(ctx,-u,-v,width,depth,"#402416");
    const count=Math.ceil(width/.27),dx=width/count;
    for(let i=0;i<count;i++){
      const p=-u+i*dx;
      box(ctx,p,-v,dx*.92,depth,i%3?"#c98544":"#dc9c53",.025);
      for(const y of [v-.23,-v+.23])dot(ctx,p+.12,y,.03,"#563523");
    }
    for(const y of [-v,v])rail(ctx,[-u,y],[u,y],{spacing:1.55,thickness:.098});
  });
}

// Render wide paths as one joined path, even at bends.
export function gravel(ctx,segments,seed=5){
  const rand=random(seed);
  for(const [f,tone] of [[1.36,"#45321b38"],[1.23,"#77532788"],[1.1,"#e4be80"],[.78,"#ead094"]])
    for(const [points,width] of segments)line(ctx,points,tone,width*f);
  ctx.beginPath();
  for(const [points,width] of segments)for(let i=0;i<points.length-1;i++){
    const [x,y]=points[i],dx=points[i+1][0]-x,dy=points[i+1][1]-y;
    const n=Math.hypot(dx,dy);
    if(!n)continue;
    for(let j=0;j<n*23;j++){
      const t=rand(),k=(rand()-.5)*width*1.48;
      const u=x+t*dx+k*dy/n,v=y+t*dy-k*dx/n;
      ctx.moveTo(u,v);ctx.lineTo(u+rand()*.082,v+.024);
    }
  }
  ctx.strokeStyle="#703e164c";ctx.lineWidth=.043;ctx.stroke();
}

export function lilyPool(ctx,x,y,radius,seed=238){
  const rand=random(seed);
  group(ctx,{x,y,sx:radius},()=>{
    dot(ctx,.08,.08,1.07,"#4031155e");
    dot(ctx,0,0,1.05,"#573f23");
    const n=39;
    for(let i=0;i<n;i++)group(ctx,{angle:i*2*Math.PI/n},()=>{
      box(ctx,.86,-.072,.2,.14,i%3?"#c5ad7f":"#dcbd86",.019);
      dot(ctx,.99,0,.026,"#fedea5");
    });
    dot(ctx,0,0,.9,gradient(ctx.createLinearGradient(-.7,-.7,.76,.76),"#133633","#256c64","#528f80","#95b383"));
    for(let i=0;i<28;i++){
      const a=rand()*Math.PI*2;
      ctx.beginPath();ctx.arc(0,0,.045+i*.03,a,a+1.6);
      ctx.strokeStyle="#e8ffc83d";ctx.lineWidth=.01;ctx.stroke();
    }
    for(let i=0;i<29;i++){
      const a=2.3+rand()**2*4.4,d=.44+rand()*.37,t=.054+rand()*.076;
      group(ctx,{x:Math.cos(a)*d,y:Math.sin(a)*d,angle:rand()*6.28},()=>{
        dot(ctx,0,.025,t,"#0026218f");
        ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,t,.17,6);
        ctx.fillStyle=i%2?"#719443":"#8ca645";ctx.fill();
        if(i%6)return;
        for(let j=0;j<7;j++)dot(ctx,.037*Math.cos(j*.898),.037*Math.sin(j*.898),.028,"#fdf1df");
        dot(ctx,0,0,.025,"#ffbe3d");
      });
    }
  });
}
