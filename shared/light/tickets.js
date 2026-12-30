import { release, seconds, claimed } from "./release.js";
import { T, U, V, painted, uniforms, functions, group, shoot, random, tau, pi, mix, clamp, ease } from "./scene.js";
import { night } from "./sky.js";

function copperplate(c,W,H){
  const r=random(71639);
  const gold="#ffcf82",light="#fff3cd",navy="#0c1932";
  const bg=c.createLinearGradient(0,0,W,H);
  bg.addColorStop(0,"#133760");bg.addColorStop(.51,"#112742");bg.addColorStop(1,"#085767");
  c.fillStyle=bg;c.fillRect(0,0,W,H);
  for(let i=0;i<18000;i++){
    c.fillStyle=r()<.5?"#efd59422":"#040a151f";
    c.fillRect(r()*W,r()*H,r()*3.43+1.12,r()*1.1+.77);
  }
  function line(color,width,points){
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(...points[0]);
    for(const q of points.slice(1))c.lineTo(...q);
    c.stroke();
  }
  function text(x,y,value,size,family="Plex",color=light){
    c.fillStyle=color;c.textAlign="center";c.textBaseline="middle";
    c.font="520 "+size+"px "+family;c.fillText(value,x,y);
  }
  // Security-print loops, twin rules, and a foil stub.
  for(let i=0;i<19;i++){
    for(let edge=0;edge<2;edge++){
      const pts=[];
      for(let x=0;x<=W;x+=6)pts.push([x,(edge?H-61:61)+14.4*Math.sin(x*.042+i*.21)+i-9]);
      line("#bbf9df47",1.14,pts);
    }
  }
  c.fillStyle="#f1c77f";c.fillRect(1007,0,281,H);
  for(const [d,w] of [[14,6],[24,1.8],[36,1.2]]){
    c.strokeStyle=gold;c.lineWidth=w;c.strokeRect(d,d,986-2*d,H-2*d);
    c.strokeStyle=navy;c.strokeRect(1019+d,d,W-1019-2*d,H-2*d);
  }
  c.save();
  c.translate(264,H*.5);
  for(let i=0;i<145;i++){
    c.beginPath();c.arc((r()-.53)*405,(r()-.5)*353,.88+r()*1.593,0,tau);
    c.fillStyle=i%2?"#7ecaff":"#ffdd9e";c.fill();
  }
  c.rotate(-.366);
  const halo=c.createRadialGradient(0,0,61,0,0,228);
  halo.addColorStop(0,"#ffa7507e");halo.addColorStop(1,"#ffbf3200");
  c.fillStyle=halo;c.fillRect(-240,-240,480,480);
  function rings(a,b){
    for(let i=0;i<29;i++){
      if(i===18||i===20)continue;
      c.beginPath();const R=142+i*2.539;
      c.ellipse(0,0,R,R*.26,0,a,b);
      c.strokeStyle=i%7?"#ffdb98":"#fff7dd";c.lineWidth=i%8?1.35:3.58;c.stroke();
    }
  }
  rings(pi,2*pi);
  c.save();c.beginPath();c.ellipse(0,0,115,106,0,0,tau);c.clip();
  const fill=c.createRadialGradient(-46,-56,2,61,61,186);
  fill.addColorStop(0,"#fff1c7");fill.addColorStop(.587,"#cf8b45");fill.addColorStop(1,"#49273a");
  c.fillStyle=fill;c.fillRect(-124,-122,248,244);
  for(let i=0;i<103;i++){
    c.beginPath();c.ellipse(-3,i*2.16-137,179,49,0,0,pi);
    c.lineWidth=r()*3+.6;c.strokeStyle=i%7?"#ffeeca71":"#995728d0";c.stroke();
  }
  c.restore();rings(0,pi);c.restore();
  text(692,146,"LIBRARY ROOF",41,"Mono",gold);
  text(692,271,"Saturn",129,"Fraunces");
  line(gold,2,[[518,361],[861,361]]);
  text(692,425,"ADMIT ONE",44,"Mono",gold);
  c.save();c.translate(1146,H*.5);c.rotate(-pi/2);
  text(0,3,"FREE",90,"Fraunces",navy);c.restore();
  c.globalCompositeOperation="destination-out";c.fillStyle="black";
  for(let j=0;j<=H;j+=17){
    c.beginPath();c.arc(1004,j,4,0,tau);c.fill();
  }
  for(const [x,y,a] of [[1004,0,36],[1004,H,36],[0,H/2,36],[W,H/2,36]]){
    c.beginPath();c.arc(x,y,a,0,tau);c.fill();
  }
}

function paper(parent,stamp,count){
  const ink=new T.ShaderMaterial({
    uniforms:{...uniforms,stamp:U(stamp)},side:T.DoubleSide,
    vertexShader:`
      attribute vec2 turn;
      varying vec2 st;
      varying float glint,dim;
      void main(){
        st=uv;
        float curl=turn.x;
        vec3 pos=position;
        pos.z+=curl*(uv.y-.236)*(uv.x+.5)*.51+sin(uv.x*3.14159)*(.062+.16*curl);
        pos.x-=.081*curl*uv.x*uv.x;
        pos.y+=curl*.13*sin(uv.x*3.14159);
        vec4 mv=modelViewMatrix*instanceMatrix*vec4(pos,1.);
        gl_Position=projectionMatrix*mv;
        glint=turn.y;
        dim=.319*curl;
      }`,
    fragmentShader:functions+`
      uniform sampler2D stamp;
      varying vec2 st;
      varying float glint,dim;
      void main(){
        vec2 uv=gl_FrontFacing?st:vec2(1.-st.x,st.y);
        vec4 card=texture2D(stamp,uv);
        if(card.a<.43)discard;
        float fleck=texture2D(noise,st*46.).g;
        float band=exp(-abs(uv.x+.24*uv.y-glint)*9.);
        vec3 c=card.rgb;
        c*=.867+band*(.36+.19*fleck)+.112*fleck-dim;
        c+=band*vec3(.118,.063,.023);
        if(!gl_FrontFacing)c*=.484;
        gl_FragColor=vec4(c,1.);
      }`
  });
  const planes=new T.PlaneGeometry(3.63,1.595,16,6);
  const attrs=new T.InstancedBufferAttribute(new Float32Array(count*2),2);
  planes.setAttribute("turn",attrs);
  const tickets=new T.InstancedMesh(planes,ink,count);
  tickets.frustumCulled=false;
  tickets.instanceMatrix.setUsage(T.DynamicDrawUsage);
  parent.add(tickets);
  const cursor=new T.Object3D();
  return {
    set(i,x,y,z,roll,turn,pitch,scale,bend,flash){
      cursor.position.set(x,y,z);
      cursor.rotation.set(pitch,turn,roll);cursor.scale.setScalar(scale);
      cursor.updateMatrix();tickets.setMatrixAt(i,cursor.matrix);
      attrs.setXY(i,bend,flash);
    },
    end(i){tickets.count=i;tickets.instanceMatrix.needsUpdate=attrs.needsUpdate=true},
  };
}

export function admissions(root){
  const bg=night(root),g=group(root);
  const stack=paper(g,painted(1280,562,copperplate),100);
  const r=random(15353);
  const scatter=Array.from({length:100},()=>[r()-.5,r()-.5,r()-.5,r()]);
  return ({t=0,mode="open",x=.455,y=.47,size=1,calm=false,angle=0}={})=>{
    bg({amount:.913,color:"#143861",x,y,glint:.117});
    const dist=5.3/size;
    shoot([0,0,dist],[0,0,0],41,x,y);
    g.rotation.set(.087,-.112,angle);
    const count=mode==="open"?100:mode==="two"?2:mode==="one"?1:0;
    let used=0;
    if(count===100){
      const number=claimed(t);
      const flash=.075+.926*Math.sin(t*1.619+.12);
      for(let j=0;j<100;j++){
        const exit=release+seconds*(j+1)/100;
        const u=(t-exit)/.676;
        if(u>=1||(calm&&number>j))continue;
        const [dx,dy,dz,d]=scatter[j];
        const move=clamp(u),rise=move**1.56,flip=(d<.5?-1:1);
        const base=(99-j)*.0042;
        const loft=clamp(move*3.71);
        const arc=(2.891+dy*.43)*(1-(1-loft)**2);
        const toss=ease(.087,.441,move);
        stack.set(used++,
          -.1+base*.419+rise*(.083+dx*23.458),-.18+base*.821+arc+rise*(3.448+dy*5.31),
          -.36+base+.721*loft-12.388*toss*move,
          .098+.005*dx+toss*(dx*2.351+flip*.481),-.017+.006*dz+.686*toss*flip,
          -.338+.008*dy+toss*2.03*flip,1-.717*loft,.087+toss*1.53,flash+.21*dz*move);
      }
    }else if(count){
      for(let j=0;j<count;j++){
        const d=count===1?0:j-.5;
        stack.set(used++,0,-1.69*d,.662,j?.043:-.04,.05,-.178,count===1?1:.818,.064,
          calm?.46:.53+Math.sin(t*1.269)*.83);
      }
    }
    stack.end(used);
  };
}
