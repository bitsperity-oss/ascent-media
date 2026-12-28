import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,ellipse,layer } from "../../shared/math/view/surface.js";
import { night,board as ground,glow } from "../../shared/math/view/night.js";
import { random } from "../../shared/math/core/numbers.js";

export const W=880,H=463;
export const sky=night(W,H,{seed:9,stars:0,colors:["#101d33","#1b2f4a","#0d1829"]}),board=ground(W,H);
function smooth(points,closed=true,steps=8){
  const n=points.length,out=[];
  for(let i=0;i<(closed?n:n-1);i++){const [a,b,c,d]=[-1,0,1,2].map(k=>closed?points[(i+k+n)%n]:points[Math.max(0,Math.min(n-1,i+k))]);
    for(let j=0;j<steps;j++){const t=j/steps;out.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t**3)));}}
  return out;
}
// Snout at −300, tail at +300. The brain sits behind the eye.
const body=smooth([[-300,8],[-272,-20],[-225,-46],[-150,-70],[-50,-82],[60,-70],[150,-44],[215,-24],[246,-20],[250,2],[244,20],[205,24],[130,42],[30,64],[-80,70],[-170,58],[-240,38],[-284,24]]);
const tail=smooth([[240,-22],[272,-46],[312,-78],[300,-34],[296,0],[300,36],[310,80],[268,48],[240,20]]);
const fins=[[[-60,-80],[-30,-122],[22,-112],[36,-73]],[[128,-52],[150,-70],[164,-62],[156,-42]],[[-20,66],[2,104],[34,98],[38,62]],[[118,44],[132,80],[160,70],[162,33]]].map(p=>smooth(p));
const pectoral=smooth([[-168,26],[-120,34],[-78,58],[-108,62],[-150,48]]);
const r=random(41),spots=Array.from({length:46},()=>[-190+r()*390,-62+r()*44,1.6+r()*2.6]).filter(([x,y])=>y>-78+Math.abs(x+20)*.23);
export const brain=[-212,-22];
export function salmon(ctx,scan=0){
  const back=scan?"#5f7893":"#3f6176",mid=scan?"#94abc0":"#a9bfc4",belly=scan?"#c3d2de":"#f0dccb",edge=scan?"#dbe8f3":"#2b4656";
  for(const f of fins)polygon(ctx,f,scan?"#6d8499":"#5c7a86",edge,1.6);
  polygon(ctx,tail,scan?"#7289a0":"#57747f",edge,1.8);
  for(let i=-3;i<4;i++)line(ctx,[[250,i*4],[297,i*17]],edge+"66",1.4);
  polygon(ctx,body,gradient(ctx.createLinearGradient(0,-82,0,72),back,mid,belly),edge,2.4);
  for(const [x,y,q] of spots)dot(ctx,x,y,q,scan?"#3f566e88":"#1f3a48aa");
  line(ctx,[[-168,-12],[-40,-10],[100,-5],[240,0]],edge+"55",1.6);
  ctx.beginPath();ctx.arc(-216,2,52,-.95,1.02);ctx.strokeStyle=edge;ctx.lineWidth=2.6;ctx.stroke();
  line(ctx,smooth([[-298,11],[-276,15],[-250,14],[-236,20]],false),edge,2.4);
  polygon(ctx,pectoral,scan?"#8199af":"#7f9aa3",edge,1.6);
  dot(ctx,-252,-14,9.5,scan?"#e7eef5":"#e9d9a8",edge,2);dot(ctx,-252,-14,4.8,"#24313d");
  if(!scan)for(const a of [.785,2.356])line(ctx,[[-252-7*Math.cos(a),-14-7*Math.sin(a)],[-252+7*Math.cos(a),-14+7*Math.sin(a)]],"#24313d",2.4);
}
export function scannerBack(ctx){
  dot(ctx,0,0,1,"#fff");ellipse(ctx,44,-6,104,186);ctx.fillStyle="#93a7b8";ctx.fill();
  ellipse(ctx,0,-6,110,192);ctx.fillStyle="#e3eaef";ctx.fill();ellipse(ctx,0,-6,66,122);ctx.fillStyle="#16263b";ctx.fill();
}
export function scannerFront(ctx){
  // The near half of the ring covers what has slid inside.
  ctx.beginPath();ctx.ellipse(0,-6,110,192,0,Math.PI*.5,Math.PI*1.5);ctx.ellipse(0,-6,66,122,0,Math.PI*1.5,Math.PI*.5,true);ctx.closePath();
  ctx.fillStyle=gradient(ctx.createLinearGradient(-110,0,0,0),"#ffffff","#d3dde5");ctx.fill();
  ctx.beginPath();ctx.ellipse(0,-6,84,150,0,Math.PI*.55,Math.PI*1.45);ctx.strokeStyle="#7fd6e6";ctx.lineWidth=5;ctx.stroke();
}
// Two people, laughing or turned away. No portrait of anyone.
export function photo(ctx,kind){
  box(ctx,-92,-74,184,148,"#fdfaf1",6);box(ctx,-82,-64,164,118,kind?"#8fb7c4":"#f2c879",3);
  ctx.save();ctx.beginPath();ctx.rect(-82,-64,164,118);ctx.clip();
  for(const [x,c,h,s] of kind?[[-44,"#6d597a","#3b2a2a",-1],[46,"#355070","#a5673f",1]]:[[-30,"#e56b6f","#5a3825",1],[32,"#457b7a","#2c2430",-1]]){
    ellipse(ctx,x,66,36,44);ctx.fillStyle=c;ctx.fill();dot(ctx,x,-4,24,h);dot(ctx,x+(kind?s*4:0),2,20,"#eab98f");
    const q=x+(kind?s*7:0);for(const e of [-7,7])dot(ctx,q+e,-1,2.4,"#33261f");
    ctx.beginPath();if(kind)ctx.arc(q,17,6,Math.PI*1.15,Math.PI*1.85);else ctx.arc(q,6,8,.15*Math.PI,.85*Math.PI);ctx.strokeStyle="#7a2f2a";ctx.lineWidth=2.6;ctx.stroke();
  }
  ctx.restore();
}
export function cup(ctx,hot=0,tint="#8fb08a"){
  if(hot)glow(ctx,0,-6,58,hot);
  ellipse(ctx,0,24,36,8);ctx.fillStyle="#cfdcdb";ctx.fill();
  ctx.beginPath();ctx.arc(28,-2,10,-1.5,1.6);ctx.strokeStyle="#f4f7f5";ctx.lineWidth=5;ctx.stroke();
  ctx.beginPath();ctx.moveTo(-29,-16);ctx.bezierCurveTo(-28,12,-16,24,0,24);ctx.bezierCurveTo(16,24,28,12,29,-16);ctx.fillStyle=hot>.5?"#fff1c4":"#f4f7f5";ctx.fill();
  ellipse(ctx,0,-16,29,8);ctx.fillStyle="#e2eae8";ctx.fill();ellipse(ctx,0,-15,24,6);ctx.fillStyle=tint;ctx.fill();
}
export { group,line,polygon,dot,box,label,glow,layer,random };
