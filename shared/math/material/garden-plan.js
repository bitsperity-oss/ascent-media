// Plan view. Public dimensions are metres. Fine architectural details inside
// the greenhouse are in centimetres, with a 2 by 1.5 m horizontal catchment.
import { random } from "../core/numbers.js";
import { group,dot,box,line,polygon } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { raster } from "../view/raster.js";
import { frond } from "./botany.js";


const tau=Math.PI*2;
const steel="#163e39",shadow="#32260f54";
const timber=["#61351b","#b87841","#f2c583","#98572f","#4c3019"];
const copper=["#643817","#a95621","#ffcb7a","#99501b","#512a1d"];
const iron=["#173938","#55756b","#b1c8b3","#305954","#193d39"];

function rod(ctx,x,y,to,w,colors=iron,vertical=false) {
  const d=vertical?[x,y,x+w,y]:[x,y,x,y+w];
  const fill=gradient(ctx.createLinearGradient(...d),...colors);
  if(vertical)box(ctx,x,y,w,to-y,fill,w*.09);
  else box(ctx,x,y,to-x,w,fill,w*.09);
}

const leaves=[
  ["#102f28","#4b792f","#c1c84b"],["#263c25","#6b8731","#e4d866"],
  ["#112f27","#2c7040","#95b555"],["#22483e","#528c5c","#c5ce78"]
];
export function rosette(g,x,y,r,seed=48,type=0) {
  const rand=random(seed),colors=leaves[type%leaves.length];
  dot(g,x+r*.23,y+r*.25,r*1.1,gradient(g.createRadialGradient(x+r*.23,y+r*.25,r*.35,x+r*.23,y+r*.25,r*1.1),"#20160790","#31220600"));
  group(g,{x,y,sx:r},()=>{
    const count=Math.floor(10+rand()*5);
    for(let i=0;i<count;i++){
      const angle=2.4*i+seed,outer=i/count;
      group(g,{angle,sx:(1.08-outer*.6)*(.74+rand()*.32)},()=>{
        g.beginPath();
        g.moveTo(0,0);
        g.bezierCurveTo(.32,-.28,.72,-.34,1,-.04);
        g.bezierCurveTo(.88,.16,.51,.28,0,0);
        g.fillStyle=gradient(g.createLinearGradient(.2,.2,1,-.15),...colors);
        g.fill();
        g.strokeStyle="#17372172";g.lineWidth=.014;g.stroke();
        line(g,[[0,0],[.5,-.025],[.97,-.038]],"#ffec8588",.022);
      });
    }
  });
}

function pot(g,x,y,r,seed) {
  dot(g,x+3,y+3,r*1.1,shadow);
  dot(g,x,y,r,gradient(g.createLinearGradient(x-r,y-r,x+r,y+r),"#ffcf91","#e58449","#7d361c"),"#64361d",.6);
  dot(g,x,y,r*.79,"#422811","#efb16f",.7);
  rosette(g,x,y,r*1.28,seed,seed%4);
}

export function rainBarrel(g,x,y,r,{seed=1,full=true}={}) {
  group(g,{x,y,sx:r},()=>{
    dot(g,.23,.27,1.05,shadow);
    dot(g,.05,.05,1.055,"#362310");
    const rand=random(seed);
    for(let i=0;i<32;i++)group(g,{angle:i*tau/32},()=>{
      box(g,.75,-.094,.25+rand()*.05,.19,i%2?"#bf7944":"#e6aa61",.01);
      line(g,[[.83,-.06],[.985,-.047]],"#78401c83",.013);
    });
    dot(g,0,0,.92,"#73411b","#412916",.03);
    dot(g,0,0,.84,full?
      gradient(g.createLinearGradient(-.62,-.62,.65,.59),"#0d3838","#1f6159","#67aaa0","#cbc778"):"#402618");
    if(!full)return;
    for(let j=0;j<20;j++){
      g.beginPath();
      g.arc(0,0,.075+j*.036,rand()*tau,rand()*tau);
      g.strokeStyle=j%3?"#c5edcd3a":"#0e5b534a";g.lineWidth=.011;g.stroke();
    }
    for(let j=0;j<3;j++){
      g.beginPath();g.arc(-.27,-.02,.08+j*.17,-.55+j,1.12+j);
      g.strokeStyle="#f1ffdfd2";g.lineWidth=.026-j*.005;g.stroke();
    }
  });
}

export function glassRoof(g,{seed=831}={}){
  const rand=random(seed);
  group(g,{sx:.01},()=>{
    polygon(g,[[-101,-75],[103,-76],[138,-39],[138,111],[-67,111],[-103,76]],"#18291450");
    box(g,-99,-74,200,150,"#23372d",1,"#30210c");
    for(const half of [-1,1]){
      const y=half<0?-75:0;
      box(g,-98,y+4,196,67,"#5b4024",1,"#875731");
      for(let j=0;j<420;j++){
        const a=rand(),b=rand();
        dot(g,-97+a*194,y+4+64*b,.35+rand()*.9,j%2?"#fae19642":"#2419056a");
      }
      for(let j=0;j<8;j++)for(let k=0;k<2;k++){
        const px=-87+j*25+rand()*3,py=y+18+32*k+rand()*3;
        rosette(g,px,py,12+rand()*9,seed+j*13+k,Math.floor(rand()*4));
      }
      // Glass with different slopes to either side of the ridge.
      const tone=half<0?["#3b695874","#35685b72","#32635290"]:["#92d2ce78","#5095856e","#1a605b73"];
      box(g,-100,y,200,75,gradient(g.createLinearGradient(-40,y,12,y+75),...tone));
      for(let j=0;j<5;j++){
        const x=-100+j*40;
        const wash=gradient(g.createLinearGradient(x,y,x+40,y+52),"#fff5b92b","#fcffe614","#193f440e");
        box(g,x,y,40,75,wash);
        box(g,x+1,y+1,36,70,null,1,"#eafff52b");
        for(let i=0;i<39;i++)dot(g,x+3+33*rand(),y+3+68*rand(),.13+.25*rand(),"#fff8e980");
      }
      group(g,{},()=>{
        g.beginPath();g.rect(-100,y,200,75);g.clip();
        for(const [a,w] of [[-98,13],[-81,4],[-44,22],[-19,3],[24,7],[64,29]]){
          const x=a+(half>0?14:0),k=half>0?-47:26;
          polygon(g,[[x,y],[x+w,y],[x+w+k,y+75],[x+k,y+75]],
            gradient(g.createLinearGradient(0,y,0,y+75),"#effdf725","#f2ffdf50"));
        }
      });
      for(let j=0;j<=5;j++){
        const x=-100+j*40;
        line(g,[[x+2.25,y+1],[x+2.25,y+74]],"#10282e70",2);
        rod(g,x-1.6,y,y+75,3.2,iron,true);
      }
      rod(g,-102,y+35,102,2.1);
    }
    for(const y of [-75,0,75]){
      line(g,[[-101,y+4],[102,y+4]],"#10282e87",2.4);
      rod(g,-103,y-2.5,103,5,y?iron:timber);
      for(let j=-100;j<101;j+=40){
        dot(g,j,y,1.07,steel);
        dot(g,j-.17,y-.24,.54,"#e7d19b");
      }
    }
    for(let j=-1;j<2;j++)box(g,-31,79+6*j,62,4.7,"#ba8851",.8,"#734323");
  });
}

function planter(g,x,y,cols,rows,seed){
  group(g,{x,y,sx:.01},()=>{
    const w=cols*29+6,h=rows*29+6,rand=random(seed);
    box(g,9,10,w,h,shadow,2);
    box(g,0,0,w,h,"#58331e",1);
    for(let j=0;j<400;j++)dot(g,rand()*w,rand()*h,rand()*1.5,"#f7bc7245");
    for(let a=0;a<cols;a++)for(let b=0;b<rows;b++){
      const u=rand();
      if(u>.04)rosette(g,18+a*29,18+b*29,10+u*7,seed+b*23+a,(a+seed)%4);
    }
    for(const dx of [0,w-4])rod(g,dx,0,h,4,timber,true);
    for(const dy of [0,h-4])rod(g,0,dy,w,4,timber);
    for(const dx of [2,w-2])for(const dy of [2,h-2])dot(g,dx,dy,.7,"#422618");
  });
}

function pipe(g,points){
  for(const [w,color] of [[5,"#42291a"],[4,"#9f5128"],[2.2,"#e2904b"],[.75,"#ffe5ac"]]){
    line(g,points.map(([x,y])=>[x-.13*(5-w),y-.13*(5-w)]),color,w);
  }
  for(const [x,y] of points.slice(1,-1)){
    dot(g,x,y,2.9,"#874821");dot(g,x-.6,y-.7,1.7,"#ffc786");
  }
}

function centralPlot(g) {
  const rand=random(480);
  for(let j=0;j<1000;j++){
    const x=rand()*4.45-2.2,y=rand()*3.05-1.525,r=.002+rand()**3*.018;
    dot(g,x,y,r,j%2?"#fff0ab6b":"#57542c67");
  }
  group(g,{sx:.01},()=>{
    for(let i=0;i<36;i++){
      const a=i/35*tau;
      const x=182*Math.cos(a)-6,y=118*Math.sin(a),r=1.8+rand()*3;
      dot(g,x+r*.23,y+r*.25,r,shadow);
      dot(g,x,y,r,gradient(g.createLinearGradient(x-r,y-r,x+r,y+r),
        i%2?"#f5d399":"#ecf2e8",i%2?"#a8895a":"#7f8d7e","#281b10"));
    }
    for(const [x,y] of [[-157,-62],[-185,8],[181,-58],[171,97],[-193,105],[-52,-132],[61,117]]){
      const size=28+17*rand();
      for(let j=0;j<6;j++)frond(g,x,y,size*(.7+rand()*.5),j*1.05+rand()*.5,Math.round(rand()*88));
    }
    pot(g,-135,12,16,19);pot(g,-148,43,12,3);pot(g,128,-29,10,9);
    for(let j=0;j<8;j++){
      const y=94+18*j;
      const stone=gradient(g.createLinearGradient(-28,y,28,y+14),"#f3d9a1","#b2ac84","#826e49");
      box(g,-25+rand()*2,y,49,15,stone,2,"#655638");
      line(g,[[-22,y+1],[21,y+1]],"#f9e9bd",1);
    }
  });
  glassRoof(g);
  rainBarrel(g,1.44,.57,.235);
  rainBarrel(g,1.73,.27,.15,{seed:7});
  group(g,{sx:.01},()=>{
    pipe(g,[[101,76],[115,76],[115,57],[139,57]]);
    pipe(g,[[101,-75],[151,-75],[151,9],[173,9],[173,26]]);
    for(const [x,y] of [[139,57],[173,26]]){
      dot(g,x,y,2.65,"#643619","#f1b666",.55);
      dot(g,x-.24,y-.32,1.86,"#173e37");
    }
    for(const [x,y] of [[-154,88],[109,109],[31,-114]]){
      const angle=rand();
      for(let j=0;j<7;j++)dot(g,x+3*Math.sin(j*tau/7+angle),y+3*Math.cos(j*tau/7+angle),2.3,"#ffeeb8");
      dot(g,x,y,2.4,"#d2861d");
    }
  });
}

// Size-specific textures share world coordinates, so no foliage slides
// under the roof during magnification.
export function gardenPlan(){
  let inner,beds;
  return (ctx,detail=1)=>{
    if(!inner)inner=raster(1456,1400,g=>{
      g.translate(728,700);g.scale(280,280);centralPlot(g);
    });
    if(detail>1){
      if(!beds)beds=raster(1440,800,g=>{
        g.translate(720,400);g.scale(160,160);
        for(const [x,y,cols,rows,seed] of [[-4,-1.85,3,12,81],[-2.78,-1.85,2,12,13],
          [2.28,-1.79,2,6,36],[3.17,-1.79,3,6,19],[2.28,.33,6,5,50],[-1.88,-1.89,12,2,29]]){
          planter(g,x,y,cols,rows,seed);
        }
        for(const [x,y] of [[-1.38,1.44],[1.27,1.68],[1.76,1.21],[-2.12,-.57],[3.84,.24]]){
          potAt(g,x,y);
        }
      });
      ctx.drawImage(beds,-4.5,-2.5,9,5);
    }
    ctx.drawImage(inner,-2.6,-2.5,5.2,5);
  };
}
function potAt(ctx,x,y){
  group(ctx,{x,y,sx:.01},()=>pot(ctx,0,0,16,34));
}
