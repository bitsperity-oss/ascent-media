import { tau, mix, clamp, ease } from "./scene.js";
import { blue, gold, dim, milk } from "./ink.js";
import { halo } from "./marks.js";

export function plan(p,x,y,r,turn=0,colour=blue,fraction=1){
  const c=p.c;
  p.point(x,y,r,r,turn,()=>{
    c.lineWidth=.006;c.strokeStyle=colour;c.lineJoin="round";
    c.beginPath();c.moveTo(.92*Math.cos(-tau/84),.92*Math.sin(-tau/84));
    for(let i=0;i<42*fraction;i++){
      for(const [u,w] of [[-.36,.92],[-.29,.926],[-.17,.992],[-.125,1],[.125,1],[.17,.992],[.29,.926],[.36,.92]]){
        const a=tau*(u+i)/42;c.lineTo(w*Math.cos(a),w*Math.sin(a));
      }
    }
    if(fraction===1)c.closePath();c.stroke();
    if(fraction<.4)return;
    for(const rad of [.084,.13,.22,.85,.86]){
      c.beginPath();c.arc(0,0,rad,0,tau*fraction);c.stroke();
    }
    for(let i=0;i<6*fraction;i++){
      c.rotate(tau/6);c.beginPath();c.moveTo(.3,.068);
      c.lineTo(.718,.069);c.quadraticCurveTo(.794,.068,.777,.176);
      c.arc(0,0,.794,.218,.861);c.quadraticCurveTo(.442,.67,.419,.611);
      c.lineTo(.2,.213);c.quadraticCurveTo(.159,.102,.3,.068);c.stroke();
      c.beginPath();c.arc(.802,0,.013,0,tau);c.stroke();
    }
  });
  const a=r*p.M/p.W,b=r*p.M/p.H;
  p.line([[x-a*1.193,y],[x+a*1.193,y]],blue,.0016,.49,[.019,.009,.006,.008]);
  p.line([[x,y-b*1.15],[x,y+b*1.15]],blue,.0016,.49,[.019,.009,.006,.008]);
}

export function blueprint(p,x,y,r,name="Tracking gear",q=1){
  const u=r*p.M/p.W,v=r*p.M/p.H;
  p.layer(q,()=>{
    p.box(x,y,u*2.85,v*2.794,"#0a2853f7","#78c1f7b7",.009,.0024);
    for(let j=-13;j<=13;j++){
      p.line([[x-u*1.39,y+j*.1*v],[x+u*1.39,y+j*.1*v]],blue,.0008,.17);
      p.line([[x+u*j*.1,y-1.37*v],[x+u*j*.1,y+1.37*v]],blue,.0008,.17);
    }
    plan(p,x,y-v*.084,r*.915,.116,"#bde6ff",Math.min(1,q*1.07));
    p.label(x,y+v*1.174,name,{size:Math.max(.0299,r*.145),max:u*2.49,color:milk});
    for(const [i,s] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      const U=x+u*1.271*i,V=y+1.232*v*s;
      p.line([[U-.014*p.M/p.W,V],[U+.014*p.M/p.W,V]],blue,.0016);
      p.line([[U,V-.014*p.M/p.H],[U,V+.014*p.M/p.H]],blue,.0016);
    }
  });
}

// Draw the familiar double stroke in the same ochre as the telescope brass.
export function bitcoin(p,x,y,r,k=1){
  p.layer(k,()=>{
    p.light(x,y,r*1.89,"#ff9732",.34);
    p.dot(x,y,r,"#ec8015");
    halo(p,x,y,r*.927,1,gold,{alpha:.713,width:.0021});
    p.point(x,y,r,r,.243,c=>{
      c.fillStyle=milk;c.lineWidth=.081;
      for(const u of [-.202,.034]){
        c.fillRect(u,-.698,.091,.268);c.fillRect(u,.416,.091,.268);
      }
      c.beginPath();c.moveTo(-.425,-.527);c.lineTo(.048,-.527);
      c.bezierCurveTo(.458,-.527,.5,-.129,.264,-.043);
      c.bezierCurveTo(.59,.066,.519,.528,.068,.528);
      c.lineTo(-.429,.528);c.lineTo(-.399,.377);c.lineTo(-.307,.369);
      c.lineTo(-.307,-.379);c.lineTo(-.425,-.382);c.closePath();
      c.moveTo(-.091,-.373);c.lineTo(-.091,-.092);
      c.bezierCurveTo(.249,-.092,.261,-.373,-.091,-.373);
      c.moveTo(-.091,.056);c.lineTo(-.091,.369);c.bezierCurveTo(.334,.369,.329,.056,-.091,.056);
      c.fill("evenodd");
    });
  });
}
