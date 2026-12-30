import { T, plane, U, clamp, mix, ease, soft, tau } from "./scene.js";
import { ether } from "./sky.js";
import { launch, sample, planetRadius, moonRadius } from "./motion.js";
import { blue, gold, milk, ice, sunset } from "./ink.js";

const surface=ether+`
  uniform vec2 centre,moon;
  uniform float diameter,blast,phase,presence,tide;
  vec3 starDir=normalize(vec3(-.72,.44,.28));

  float rock(vec2 st){
    vec2 shift=texture2D(noise,st*.353).gb-.5;
    float f=texture2D(noise,st*.57+shift*.169).r;
    float h=texture2D(noise,st*1.72+shift*.46).g;
    float w=mist(st*4.9);
    return .57*f+.27*h+.16*w;
  }
  vec2 polar(vec3 n){
    return vec2(atan(n.z,n.x)/6.2831853,asin(clamp(n.y,-1.,1.))/3.1415926);
  }
  vec3 planet(vec2 p,vec3 skyColor,float px){
    float d=length(p);
    vec3 n=normalize(vec3(p,sqrt(max(1.-d*d,0.))));
    float sunlight=dot(n,starDir);
    float diffuse=safePow(sat(sunlight+.042),.68);
    vec2 uv=polar(n);
    uv.x+=phase*.017;
    vec2 st=(uv+vec2(.03,.16))*vec2(2.,1.13);
    float land=rock(st);
    vec3 moss=mix(vec3(.244,.194,.073),vec3(.081,.24,.125),smoothstep(.38,.56,land));
    float high=smoothstep(.555,.723,land+.06*grit(st*6.62));
    vec3 stone=mix(moss,vec3(.8,.595,.37),high);
    float ice=smoothstep(.834,.98,abs(n.y)+land*.135);
    float beach=smoothstep(.445,.529,land);
    float deep=smoothstep(.26,.491,land);
    vec3 water=mix(vec3(.012,.061,.17),vec3(.012,.267,.368),deep);
    vec3 ground=mix(water,stone,beach);
    ground=mix(ground,vec3(.89,.926,.99),ice);
    float shine=safePow(max(0.,dot(reflect(-starDir,n),vec3(0.,0.,1.))),33.);
    vec2 mat=st*1.13+vec2(.37+phase*.005,.16);
    mat.x+=sin(uv.y*29.)*.027+sin(uv.y*8.)*.078;
    vec2 warp=texture2D(noise,mat*.76).rg-.5;
    float strip=mist(mat*vec2(1.7,3.98)+warp*.391);
    float rain=texture2D(noise,mat+warp*.13).r;
    float shade=texture2D(noise,mat*1.83+warp*.23).b;
    float clouds=smoothstep(.432,.68,.48*rain+.27*shade+.25*strip+.036*grit(mat*4.));
    float highClouds=clouds*clouds*.82;
    vec3 tint=mix(vec3(.064,.12,.23),vec3(1.,.823,.614),smoothstep(-.19,.087,sunlight));
    vec3 c=ground*(.061+.94*diffuse)*tint;
    c+=vec3(.86,.64,.49)*shine*(1.-beach)*.79;
    c=mix(c,(vec3(.964,1.,1.)*(diffuse+.016)+vec3(.009,.021,.065))*tint,highClouds);
    float towns=smoothstep(.77,.958,texture2D(noise,st*9.34).a);
    c+=vec3(1.,.439,.049)*towns*beach*(1.-clouds)*(1.-smoothstep(-.38,.025,sunlight))*1.07;
    float dusk=exp(-abs(sunlight)*11.);
    c+=vec3(1.,.438,.168)*dusk*.161;
    c+=vec3(.073,.156,.467)*pow(1.-sat(n.z),2.52)*(.18+1.49*diffuse);
    c=mix(c,skyColor,smoothstep(1.-px,1.+px,d));
    c+=vec3(.169,.519,1.)*(2.49*exp(-abs(d-1.)*78.)+.29*exp(-abs(d-1.)*11.))*(.11+diffuse);
    c+=vec3(1.,.621,.226)*exp(-abs(d-.998)*187.)*dusk*1.16;
    return c;
  }
  vec3 naturalSatellite(vec2 p,vec3 c,float px){
    float r=length(p);
    vec3 n=normalize(vec3(p,sqrt(max(0.,1.-r*r))));
    vec2 uv=polar(n)*vec2(2.,1.)+vec2(.009*phase,0.);
    float ground=rock(uv);
    float hills=texture2D(noise,uv*1.93).a;
    float diffuse=safePow(sat(dot(starDir,n)+.18*hills),.72);
    float basin=smoothstep(.35,.61,ground);
    vec3 rockColor=mix(vec3(.28,.164,.073),vec3(.837,.686,.41),basin)*(.64+.82*hills);
    vec3 lit=rockColor*(1.84*diffuse+.123)+vec3(.031,.063,.17)*(.22+.64*n.y);
    lit+=vec3(1.,.735,.38)*pow(1.-sat(n.z),2.)*.45;
    return mix(c,lit,1.-smoothstep(1.-px,1.+px,r))+vec3(1.,.443,.104)*exp(-abs(r-1.)*4.5)*.24;
  }
  void main(){
    vec2 dim=vec2(aspect,1.)/min(aspect,1.);
    vec2 q=(uv0-.5)*dim;
    vec2 a=(uv0-centre)*dim/diameter;
    float px=1./(min(screen.x,screen.y)*diameter);
    vec3 c=sky(q+vec2(phase*.0007,.12),phase*.21,.98);
    c+=vec3(.013,.031,.083)*exp(-length(a)*.67);
    c=planet(a/${planetRadius},c,px/${planetRadius});
    vec2 distanceToMoon=(a-moon)/${moonRadius};
    vec3 b=naturalSatellite(distanceToMoon,c,px/${moonRadius});
    c=mix(c,b,presence);
    c+=flare(distanceToMoon*.22,vec3(1.,.81,.41),blast*8.);
    c+=flare((a-vec2(-.292,.199))*2.83,vec3(1.,.73,.421),tide);
    gl_FragColor=vec4(c,1.);
  }`;

export function orbitSet(root){
  const centre=U(new T.Vector2()),moon=U(new T.Vector2()),diameter=U(.3),blast=U(0),phase=U(0),presence=U(1),tide=U(0);
  plane(root,surface,{centre,moon,diameter,blast,phase,presence,tide});
  return ({x,y,r,pair,spark=0,t=0,alpha=1,sun=0})=>{
    centre.value.set(x,1-y);moon.value.set(...pair);
    diameter.value=r;blast.value=spark;phase.value=t;presence.value=alpha;tide.value=sun;
  };
}

const keep=new Map();
export function flight(f,p,show,speed,elapsed,opts={}){
  if(!keep.has(speed))keep.set(speed,launch(speed));
  const path=keep.get(speed);
  const {x=.5,y=.455,r=f.tall?.38:.329,trace=true,guide=true,sun=.25,bright=1}=opts;
  const t=f.calm&&!opts.manual?Math.min(elapsed,elapsed<.01?0:Math.floor(elapsed*1.54)/1.54):elapsed;
  const pair=sample(path,t),hit=path.crash&&t>=path.time,age=t-path.time;
  const spark=hit&&!f.calm?Math.exp(-age*8.):0;
  show("orbit",{x,y,r,pair,t:f.motion,alpha:hit?.68:1,spark,sun},{light:bright,bloom:.45});
  const rx=r*p.M/p.W,ry=r*p.M/p.H;
  const pt=([u,v])=>[x+u*rx,y-v*ry];
  const [u,v]=pt(pair);
  const lineColor=path.crash?sunset:path.free?gold:ice;
  if(trace&&t>0){
    const end=Math.min(path.time,t);
    const a=Math.max(0,end-6.282);
    const count=Math.ceil(108*(end-a));
    if(count){
      const samples=Array.from({length:Math.min(count,168)+1},(_,i)=>pt(sample(path,mix(a,end,i/Math.min(count,168)))));
      p.line(samples,lineColor,.0069,.13);
      p.line(samples,lineColor,.0024,.91);
    }
    const start=pt([0,1]);
    p.dot(...start,.0057,gold,.82);
  }
  if(guide&&t<=.3){
    const a=1-soft(0,.3,t),len=.116*speed;
    p.line([[u+rx*.08,v],[u+rx*(len+.32),v]],gold,.003,a);
    const q=u+rx*(len+.32);
    p.line([[q-.048*rx,v-.023*ry],[q,v],[q-.048*rx,v+.023*ry]],gold,.003,a);
  }
  if(hit){
    p.dot(u,v,.029+Math.min(.08,age*.11),gold,.82*(1-soft(.0,.79,age)),.0023);
    p.light(u,v,.053,gold,.53);
  }else if(!path.free&&elapsed>0){
    p.light(u,v,.038,gold,.25);
  }
  return {path,hit,age,x,y,u,v,rx,ry,pair};
}

export function launchRoom(node,finish){
  const field=document.createElement("label");
  const slider=document.createElement("input"),value=document.createElement("output");
  const hint=document.createElement("p"),go=document.createElement("button"),close=document.createElement("button");
  field.append("Speed",slider,value);
  slider.type="range";slider.min=35;slider.max=175;slider.value=82;slider.step=1;
  slider.setAttribute("aria-label","Speed as a percentage of circular speed");
  go.textContent="Launch";close.textContent="Finish";
  hint.setAttribute("aria-live","polite");
  node.append(hint,field,go,close);
  let speed,elapsed,last,moving,final;
  function reset(){
    speed=Number(slider.value)/100;
    value.textContent=speed.toFixed(2)+" ×";
    slider.setAttribute("aria-valuetext",speed.toFixed(2)+" times circular speed");
    moving=false;final=false;elapsed=0;last=0;
    hint.textContent="1 × is the speed for a circle. Try another speed.";
    go.textContent="Launch";
  }
  reset();slider.oninput=reset;
  go.onclick=()=>{
    reset();moving=true;go.textContent="Again";
    hint.textContent="Watch the path bend under gravity.";
  };
  close.onclick=finish;go.focus({preventScroll:true});
  return {
    tick(ms){
      if(moving&&last)elapsed+=Math.min(.065,(ms-last)/1000)*1.48;
      last=ms;
    },
    draw(f,p,show){
      const flat=f.a>1.92||f.h<465;
      const r=f.tall?.323:flat?.214:.238;
      const zoom=1/Math.max(1,Math.min(3.21,speed>1&&elapsed>0?1+.48*(elapsed*.6)*(speed-1)*3:1));
      const {path,hit}=flight(f,p,show,speed,elapsed,{y:f.tall?.373:flat?.29:.364,r:r*zoom,manual:true});
      const result=path.result;
      if(!final&&moving&&(hit||elapsed>2.65||(path.free&&elapsed>1.6))){
        final=true;
        const message={
          collision:"The moon hits the planet. Give it more speed.",
          circle:"A circle! Gravity keeps turning the moon.",
          ellipse:"An elliptical orbit. It will come back around.",
          escape:"It escapes. Try a slower launch.",
        }[result];
        hint.textContent=message;
      }
      if(hit||elapsed>=path.time)moving=false;
      if(!flat)p.label(.5,.086,"Throw a Moon",{color:gold});
      if(!flat&&!f.tall)p.prose(.5,.66,"One planet  ·  No air  ·  Sideways launch",.027,{color:blue});
    }
  };
}
