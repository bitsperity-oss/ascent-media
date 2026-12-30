import { random, tau, mix, clamp, soft, out } from "./scene.js";
import { blue, gold, dim, milk, ice } from "./ink.js";
import { halo } from "./marks.js";

function town(){
  const page=document.createElement("canvas");
  page.width=page.height=2048;
  const c=page.getContext("2d"),r=random(77427);
  c.fillStyle="#174863";c.fillRect(0,0,2048,2048);
  c.translate(1024,1024);
  function box(x,y,w,h,tone){c.fillStyle=tone;c.fillRect(x,y,w,h)}
  const stripes=["#2a5667","#224960","#295479","#192c47","#153356","#294565"];
  for(let i=-12;i<=12;i++)for(let j=-16;j<=16;j++){
    const x=i*157-78,y=j*82-41;
    const river=Math.abs(i+j*.118)>(i>0?4.7:5.466);
    if(river){
      if(r()<.7)box(x+9,y+8,r()*108,1.3,"#6dcfe652");
      if(j%6===0){
        box(x,y,158,12,"#6595a7");box(x,y+3,158,6,"#182a42");
      }
      continue;
    }
    const park=(i===-1&&j<=-2&&j>=-7)||(i===2&&j===3);
    box(x-1,y-1,161,86,"#324661");box(x,y,155,81,"#485e75");
    if(i===2||i===-2)box(x-2,y-2,7,89,"#eab16e");
    if(j%5===1)box(x-3,y-1,164,5,"#7ca4ae");
    box(x+5,y+5,147,72,park?"#14605a":"#0e2039");
    if(park){
      for(let k=0;k<34;k++){
        c.beginPath();c.arc(x+14+r()*127,y+13+r()*53,r()*6+2,0,tau);
        c.fillStyle=r()<.5?"#287773":"#1c4c57";c.fill();
      }
    }else{
      const block=4+Math.floor(r()*5),step=141/block;
      for(let k=0;k<block;k++){
        const w=step*(.55+r()*.43),h=r()*24+21,u=x+9+k*step;
        box(u,y+13,w,h,stripes[Math.floor(r()*6)]);
        box(u+1,y+13,w-1,2,"#698c99");
        box(u,y+16+h,w,53-h,stripes[Math.floor(r()*6)]);
        if(r()<.57)box(u+4,y+11,4,2,"#ffca73");
      }
    }
  }
  for(const [x,y,text] of [[-257,-39,"WEST"],[-221,289,"PARK"],[243,-211,"EAST"],[339,451,"RIVER"]]){
    c.font="400 14px Mono";c.fillStyle="#93bfcd";c.fillText(text,x,y);
  }
  box(-73,-35,146,71,"#836339");box(-64,-31,128,62,"#eac182");box(-46,-22,92,44,"#775937");
  for(let i=-3;i<=3;i++)box(13*i-3,17,6,16,"#ffe5b6");
  return page;
}

let chart;
export function map(p,x,y,w,h,zoom=1,angle=-.24,route=0,alpha=1){
  const c=p.c;
  chart??=town();
  p.layer(alpha,()=>{
    p.box(x,y,w,h,"#102433","#89ceff8d",.019);c.clip();
    const m=Math.max(w*p.W,h*p.H),scale=m*.00123*zoom;
    c.translate(x*p.W,y*p.H);c.rotate(angle);
    c.scale(scale,scale);c.drawImage(chart,-1024,-1024);
    if(route>0){
      const path=[[395,211],[238,211],[238,42],[78,42],[78,0]];
      c.lineCap=c.lineJoin="round";c.lineWidth=7;c.strokeStyle=gold;c.beginPath();c.moveTo(...path[0]);
      for(let i=1;i<path.length;i++){
        const q=clamp(route*4-i+1);
        c.lineTo(mix(path[i-1][0],path[i][0],q),mix(path[i-1][1],path[i][1],q));
        if(q<1)break;
      }
      c.stroke();
    }
  });
  const a=route>0?78*Math.max(w*p.W,h*p.H)*.00123*zoom:0;
  return [x+a*Math.cos(angle)/p.W,y+a*Math.sin(angle)/p.H];
}

export function marker(p,loc,q=1,opt={}){
  const [x,y]=loc,r=opt.r??.022;
  const col=opt.color??gold;
  p.light(x,y,r*3.47,col,.51);
  halo(p,x,y,r*(1.15+1.91*q),1,col,{alpha:1-q*.59,width:.0023});
  p.dot(x,y,r,col);
  p.dot(x,y,r*.54,"#071426");
}
