import { T,V,U,tau,pi,group,mesh,palette,painted,enamel,foundry,functions,uniforms,random,soft,clamp,shoot } from "./scene.js";
import { deck, crowd } from "./visitors.js";
import { dusk } from "./dusk.js";
import { telescope } from "./mechanics.js";
import { skyline } from "../../src/wave/blocks.js";
import { uniforms as city } from "../../src/wave/stage.js";

const {gold,brass,iron,ivory,teal,ink,wood}=palette;
const stone="#ad8c73",cornice="#d5b999",shade="#4e3941",blue="#19304a",bulb="#ffd48b";
const up=[pi/2,0,0];
const origin=[0,68,67];

function nameplate(parent) {
  const panel=painted(2048,192,(c,w,h)=>{
    c.textAlign="center";c.textBaseline="middle";
    c.font="520 115px Fraunces";c.fillStyle="#ffddb7";
    c.fillText("P U B L I C    L I B R A R Y",w*.5,h*.545,w*.92);
    c.strokeStyle="#f1bc72";c.lineWidth=3;
    c.beginPath();c.moveTo(24,12);c.lineTo(w-24,12);
    c.moveTo(24,h-12);c.lineTo(w-24,h-12);c.stroke();
    for(const x of [70,w-70]){
      c.save();c.translate(x,h*.5);c.beginPath();
      for(let j=0;j<8;j++){
        const a=tau*j/8,r=j%2?13:44;
        c.lineTo(Math.cos(a)*r,Math.sin(a)*r);
      }
      c.closePath();c.fill();c.restore();
    }
  });
  mesh(parent,new T.PlaneGeometry(14.55,1.364),new T.MeshBasicMaterial({
    map:panel,transparent:true,color:new T.Color(1.38,1.25,1.16)
  }),0,-2.208,8.745);
}

function facade(parent){
  const f=foundry(parent,enamel(`
    float floorLight=sat((local.y+11.)/10.);
    float beam=exp(-abs(fract(local.x/2.72+.5)-.5)*7.);
    c*=.42+.5*floorLight;
    if(local.y<-.4){
      c+=ink*vec3(.83,.375,.148)*(.09+beam)*exp(-abs(local.y+4.)*.215);
      c*=.86+texture2D(noise,local.xy*.73).g*.28;
    }`));
  f.box(0,-33.5,0,24,66.1,15.92,stone);
  f.box(0,-.64,0,24.5,.87,16.3,shade);
  for(const [h,w,d,th,tone] of [
    [-.265,24.48,16.4,.28,cornice],[-.508,24.34,16.35,.105,brass],
    [-.718,24.62,16.55,.09,stone],[-1.11,24.69,16.64,.225,stone],
    [-1.25,24.32,16.47,.11,shade],[-1.39,24.78,16.81,.17,cornice],
    [-2.982,24.39,16.47,.17,stone],[-3.14,24.59,16.83,.12,cornice],
    [-13.84,24.28,16.51,.49,shade],[-14.28,24.48,16.37,.37,cornice]])
    f.box(0,h,0,w,th,d,tone,.14);
  f.bevel(0,-2.195,8.36,15.31,1.49,.74,blue,.35,.08);
  f.box(0,-1.43,8.54,16.2,.106,.54,brass,.7,.08);
  f.box(0,-2.953,8.54,16.2,.106,.54,brass,.7,.08);
  for(let i=-38;i<=38;i++){
    f.box(i*.314,-.87,8.185,.151,.277,.222,cornice);
    f.box(i*.314,-1.263,8.384,.024,.1,.041,gold,.42,1.2);
  }
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      const x=s*(1.36+i*2.72);
      f.rod([x,-13.7,8.1],[x,-3.54,8.1],.405,cornice,.09,0,24,.82);
      for(let j=0;j<11;j++){
        const a=j*pi/10;
        f.rod([x+.396*Math.cos(a),-13.53,8.1+.396*Math.sin(a)],
          [x+.324*Math.cos(a),-3.98,8.1+.324*Math.sin(a)],.027,stone,.15,.04,6);
      }
      for(const [h,r] of [[-3.42,.46],[-3.585,.44],[-3.891,.352],[-13.53,.453]]){
        f.rod([x,h-.06,8.1],[x,h+.06,8.1],r,gold,.32,.17,16);
      }
      f.box(x,-3.29,8.1,1.01,.26,1.01,stone);
      f.box(x,-13.723,8.1,1.04,.26,1.04,stone);
    }
    for(let i=0;i<4;i++){
      const x=s*(8.1+.97*i);
      f.box(x,-2.17,8.1,.78,1.18,.27,shade);
      f.box(x,-2.17,8.26,.66,.97,.038,brass,.6,.03);
      f.box(x,-2.17,8.29,.57,.91,.041,stone);
    }
  }
  for(let j=-4;j<=4;j++){
    const x=j*2.72;
    f.box(x,-9.6,7.99,2.1,7.82,.129,ink);
    f.box(x,-9.53,8.057,1.79,7.32,.09,"#fdb462",.09,.72);
    for(let k=0;k<8;k++)f.box(x,-6.14-k,8.14,1.93,.085,.075,iron);
    for(let k=-1;k<=1;k++)f.box(x+k*.48,-9.55,8.14,.073,7.29,.064,iron);
    f.rod([x,-5.54,8.156],[x,-5.54,8.242],.77,iron,.28,0,24);
    f.rod([x,-5.54,8.24],[x,-5.54,8.289],.627,bulb,.25,1.17,24);
    for(let k=0;k<6;k++)f.box(x,-5.54,8.295,1.31,.039,.037,iron,.4,.06,[0,0,pi*k/6]);
  }
  for(let j=0;j<12;j++){
    const y=-15.722-4.248*j;
    f.box(0,y-1.827,8.084,24.21,.244,.513,shade,.221,.04);
    f.box(0,y-1.687,8.182,24.32,.081,.573,cornice,.297,.096);
    for(let i=-5;i<=5;i++){
      const x=2.132*i;
      f.box(x,y,8.022,1.68,2.411,.22,iron,.174,.047);
      f.box(x,y,8.152,1.43,2.19,.084,(j*533+i*17)%5===0?teal:bulb,.112,(i+j)%3===0?.81:.14);
      f.box(x,y,8.226,.075,2.24,.099,ink,.18,.1);
      f.box(x,y+.38,8.232,1.541,.064,.091,iron,.243,.04);
    }
  }
  f.join();nameplate(parent);
}

function terrace(parent,occupied){
  const f=foundry(parent);
  const floor=new T.ShaderMaterial({
    uniforms:{...uniforms,occupied},
    vertexShader:`
      varying vec3 p;
      void main(){
        p=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:functions+`
      varying vec3 p;
      uniform float occupied;
      void main(){
        vec2 uv=p.xy;
        vec2 tile=uv*vec2(.73,.97);
        tile.x+=.5*mod(floor(tile.y),2.);
        vec2 gap=abs(fract(tile)-.5);
        float edge=max(gap.x,gap.y);
        float rid=smoothstep(.486,.5,edge);
        float h=texture2D(noise,uv*.27).r;
        vec3 base=mix(vec3(.026,.043,.074),vec3(.092,.116,.156),hash(floor(tile))*.41+h*.56);
        float ring=length(uv);
        float rim=min(abs(abs(uv.x)-11.5),abs(abs(uv.y)-7.6));
        vec3 c=base*(.56+.72*grit(uv*.38))*(.86-.65*rid);
        float wet=texture2D(noise,uv*vec2(.57,.043)).g;
        float trace=.37+wet*.62;
        float strip=exp(-abs(uv.x+.39*uv.y+6.46)*.58);
        c+=vec3(.296,.156,.082)*strip*trace;
        c+=vec3(.45,.183,.027)*exp(-abs(rim-.19)*16.);
        c*=.5+.5*smoothstep(.0,.54,rim);
        c+=vec3(.73,.352,.09)*exp(-abs(ring-4.47)*89.)*.45;
        float lit=exp(-abs(fract(uv.x/5.8)-.5)*10.)*exp(-abs(abs(uv.y)-7.18)*.77);
        c+=vec3(.526,.235,.093)*lit*trace;
        c*=1.-occupied*(1.-smoothstep(3.71,5.23,length(uv-vec2(.31,-.23))))*.81;
        c*=1.-.73*(1.-smoothstep(.0,1.12,length(max(vec2(.0),abs(uv-vec2(-8.57,5.84))-vec2(2.27,1.47)))));
        c*=1.-.64*(1.-smoothstep(.0,.52,length(max(vec2(.0),abs(uv-vec2(8.55,5.47))-vec2(1.58,1.04)))));
        c*=1.-.67*(1.-smoothstep(.0,.65,length(max(vec2(.0),abs(uv-vec2(7.55,-.94))-vec2(.61,1.5)))));
        gl_FragColor=vec4(c,1.);
      }`});
  mesh(parent,new T.PlaneGeometry(24.07,15.99),floor).rotation.x=-pi/2;
  for(const s of [-1,1]){
    for(const q of [-1,1]){
      const x=q*11.74,z=s*7.7;
      f.box(x,.56,z,.69,1.13,.69,stone);
      f.box(x,1.15,z,.766,.13,.766,cornice);
      f.rod([x,1.2,z],[x,1.41,z],.18,brass,.78,.08);
      f.ball(x,1.485,z,.175,bulb,.18,4,12);
    }
    for(const [y,h,thick,color] of [[.13,.26,.56,stone],[.965,.11,.44,stone],[1.046,.072,.59,cornice],[.88,.045,.395,brass]]){
      f.box(0,y,s*7.7,23.41,h,thick,color);
      f.box(s*11.74,y,0,thick,h,15.3,color);
    }
    for(let i=-27;i<=27;i++){
      const x=i*.416;
      f.rod([x,.264,7.7*s],[x,.923,7.7*s],.107,stone,.11,.02,8,.64);
      f.ball(x,.459,7.7*s,[.132,.172,.132],stone,.17,.04,8);
      if(Math.abs(i)<18)f.rod([11.74*s,.264,x],[11.74*s,.923,x],.107,stone,.11,.02,8,.72);
    }
    for(let i=-2;i<2;i++){
      const x=i*5.8+2.9,z=s*7.7;
      f.bevel(x,.615,z,.47,1.225,.663,shade);
      f.box(x,1.21,z,.51,.077,.69,brass,.61,.09);
      f.box(x,.522,z,.137,.664,.675,bulb,.23,2.95);
    }
  }
  // An access stair with transom, louvres and copper roof.
  f.box(-8.57,1.56,-5.84,4.52,3.11,2.93,stone);
  f.box(-8.57,3.12,-5.84,4.94,.163,3.34,teal);
  f.box(-8.57,3.245,-5.84,4.983,.095,3.345,brass);
  f.box(-8.57,1.29,-4.33,2.346,2.59,.189,iron);
  for(let i=0;i<5;i++){
    f.box(-9.414+i*.421,1.76,-4.226,.347,1.33,.047,bulb,.05,.79);
    f.box(-9.414+i*.421,.525,-4.224,.343,.9,.047,wood);
  }
  for(let i=0;i<17;i++)f.box(7.11+i*.18,.59,-5.47,.126,.937,1.92,iron,.54,.07);
  f.box(8.55,1.14,-5.47,3.16,.19,2.03,blue);
  for(const x of [-7.425,-9.693])f.ball(x,2.78,-4.109,.117,bulb,.17,4.57,12);
  for(const x of [-8.52,7.55]){
    f.box(x,.46,.94,1.3,.145,3.17,wood,.21);
    for(const z of [-.26,2.14]){
      f.box(x,.24,z,1.05,.433,.138,iron);
      f.box(x,.56,z,1.33,.09,.135,brass);
    }
  }
  f.join();
}

// Each side of the slit is a quarter sphere of overlapping copper leaves.
// The edges recede along the meridian into the drum. Keeping the UV of the
// metal in angular space lets the ribs move without stretching the patina.
function shelter(parent) {
  const opening=U(0),promise=U(0),light=U(0);
  const texture=painted(512,128,(c,w,h)=>{
    c.textAlign="center";c.textBaseline="middle";
    c.font="520 70px Fraunces";c.fillStyle="#ffd682";c.fillText("First Light",w/2,h*.54);
  });
  const rig=group(parent),drum=group(rig),f=foundry(drum);
  const ring=(y,h,r,color,m=.63,e=.063)=>f.rod([0,y,0],[0,y+h,0],r,color,m,e,112);
  ring(0,.185,4.05,iron);ring(.18,.23,3.98,brass);
  ring(.41,1.08,3.794,blue);ring(1.48,.146,3.97,iron);ring(1.627,.088,3.925,gold);
  for(const [h,r] of [[.13,4.04],[.28,3.966],[.445,3.83],[1.33,3.83],[1.49,3.964],[1.7,3.89]])
    f.ring(0,h,0,r,.032,gold,.82,.16,up,144);
  for(let i=0;i<80;i++){
    const a=tau*i/80;
    const px=Math.sin(a),pz=Math.cos(a);
    f.ball(px*3.98,1.55,pz*3.98,.038,bulb,.36,1.44,8);
    f.ball(px*4.047,.098,pz*4.047,.027,brass,.58,.13,8);
    if(i%2!==0)continue;
    f.bevel(px*3.826,.91,pz*3.826,.091,.824,.072,brass,.83,.08,[0,a,0]);
    const b=a+pi/40;
    f.box(Math.sin(b)*3.81,.881,Math.cos(b)*3.81,.416,.697,.072,"#12253a",.64,.1,[0,b,0]);
    for(let j=0;j<4;j++)f.box(Math.sin(b)*3.853,.71+j*.094,Math.cos(b)*3.853,.343,.049,.043,
      j===0?bulb:teal,.68,j===0?1.66:.27,[0,b,0]);
  }
  f.bevel(0,.914,3.97,2.411,.76,.36,iron,.81,.083);
  f.join();deck(drum);
  mesh(drum,new T.PlaneGeometry(2.24,.56),new T.MeshBasicMaterial({
    map:texture,transparent:true,color:new T.Color(1.8,1.49,1.12)
  }),0,.91,4.156);
  const cap=group(rig,0,1.734,0);
  for(const side of [-1,1]){
    const metal=new T.ShaderMaterial({
      uniforms:{...uniforms,opening,promise,light,side:U(side)},side:T.DoubleSide,
      vertexShader:`
        uniform float opening,side;
        varying vec3 p,n,local;
        varying vec2 angles;
        void main(){
          float a=(uv.x-.5)*3.14159265;
          float b=mix(opening*1.371,1.57079633,uv.y);
          angles=vec2(uv.x,b);
          vec3 point=vec3(sin(a),cos(a)*cos(b),cos(a)*sin(b)*side);
          local=point;
          vec4 v=modelMatrix*vec4(point*3.823,1.);
          p=v.xyz;n=mat3(modelMatrix)*point;
          gl_Position=projectionMatrix*viewMatrix*v;
        }`,
      fragmentShader:functions+`
        varying vec3 p,n,local;
        varying vec2 angles;
        uniform float opening,promise,light;
        void main(){
          vec3 N=normalize(n),eye=normalize(cameraPosition-p);
          float angle=angles.x*3.14159265-1.57079633;
          float start=opening*1.371;
          vec2 uv=angles*vec2(21.,5.73);
          vec2 g=fract(uv+.5)-.5;
          float seam=abs(g.x),ridge=abs(g.y)*sqrt(max(.026,1.-local.x*local.x));
          float edge=abs(angles.y-start)*max(.07,cos(angle));
          float scratch=texture2D(noise,angles*vec2(49.,.86)).a-.5;
          float patina=texture2D(noise,angles*vec2(2.1,1.715)).g;
          float exterior=step(0.,dot(N,eye));
          if(exterior==0.)N*=-1.;
          vec3 R=reflect(-eye,N);
          float day=sat(dot(N,normalize(vec3(-.6,.64,.27))));
          float room=pow(sat(dot(normalize(vec3(-.604,.39,-.17)),R)),18.);
          float blue=pow(sat(dot(normalize(vec3(.597,.56,.52)),R)),23.);
          vec3 enamel=mix(vec3(.023,.123,.147),vec3(.113,.276,.272),patina);
          vec3 sky=mix(vec3(.18,.128,.093),vec3(.089,.243,.53),smoothstep(-.2,.7,R.y));
          vec3 c=enamel*(sky+.72*day)+vec3(1.,.51,.19)*room*1.45+vec3(.29,.64,1.)*blue;
          c+=vec3(.104,.149,.257)*pow(1.-sat(dot(N,eye)),3.);
          c+=vec3(1.,.481,.13)*exp(-abs(R.y+.21)*12.)*.37;
          c*=.81+scratch*.14+.18*patina+.21*hash(floor(uv+.5));
          c*=mix(.53,1.,exterior);
          float roll=exp(-seam*66.)+exp(-ridge*81.)*.45;
          float line=exp(-edge*132.);
          c+=vec3(1.,.618,.257)*(roll+line*1.8)*(.44+.78*day+.62*room);
          c+=vec3(1.,.519,.199)*light*(.67*line+pow(max(local.y,0.),6.)*.56);
          c=mix(c,vec3(.06,.48,1.)*(line*3.+roll*2.7+.087),promise);
          gl_FragColor=vec4(c,1.);
        }`
    });
    const sh=mesh(cap,new T.PlaneGeometry(1,1,92,42),metal);
    sh.frustumCulled=false;
  }
  const scope=telescope(rig);
  const publicNight=crowd(parent,rig);
  return ({built=1,open=1,yaw=-.87,alt=.625,turn=0,lamp=.23,draft=0,filled=false})=>{
    rig.visible=built>0;
    publicNight(filled,alt);
    opening.value=open;promise.value=draft;light.value=lamp;
    rig.rotation.y=yaw;
    drum.position.y=-1.783*(1-soft(.02,.4,built));
    cap.position.y=1.734-5.64*(1-soft(.16,.83,built));
    cap.visible=built>.2;
    scope.foot.position.y=1.721+turn-1.428*(1-soft(.21,.981,open))-6.03*(1-soft(.33,.9,built));
    scope.pivot.rotation.z=alt;
    scope.light.value=lamp*.93;
    scope.foot.visible=open>.014||turn>=1.8;
  };
}

function starTrails(parent){
  const count=1780,r=random(1974),pos=new Float32Array(count*3);
  for(let i=0;i<3*count;i++)pos[i]=r();
  const g=new T.BufferGeometry();
  g.setAttribute("position",new T.BufferAttribute(pos,3));
  const spin=U(0),joy=U(0);
  const mat=new T.ShaderMaterial({
    uniforms:{...uniforms,spin,joy},
    blending:T.AdditiveBlending,depthWrite:false,transparent:true,
    vertexShader:`
      uniform float time,spin,joy;
      uniform vec2 screen;
      varying vec3 color;
      void main(){
        float q=fract(position.z+.145*time);
        float a=position.x*6.2831853+time*(.34+position.y*.65)+q*2.;
        float radius=mix(13.,4.1,smoothstep(.04,.53,q))+.28*(position.y-.5);
        float y=.11+q*(2.+position.y*4.35);
        radius*=1.-smoothstep(.59,1.14,q);
        vec3 p=vec3(radius*cos(a),y,radius*sin(a));
        vec3 fireworks=vec3((position.x-.5)*28.,.16+q*(3.46+position.x*8.),(position.y-.5)*21.);
        p=mix(p,fireworks,joy);
        vec4 u=modelViewMatrix*vec4(p,1.);
        float d=(.38+position.y*position.y)*smoothstep(0.,.07,q)*(1.-smoothstep(.68,1.,q));
        color=mix(vec3(.15,.55,1.),vec3(1.,.533,.09),step(.23,position.y))*d*spin*5.4;
        gl_Position=projectionMatrix*u;
        gl_PointSize=clamp(min(screen.x,screen.y)*(.066+.105*d)/max(1.,-u.z),1.25,24.);
      }`,
    fragmentShader:`
      varying vec3 color;
      void main(){
        vec2 st=(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(color*(exp(-dot(st,st)*11.)+.056*exp(-dot(st,st)*3.5)),1.);
      }`
  });
  const dust=new T.Points(g,mat);parent.add(dust);dust.frustumCulled=false;
  return (value=0,rise=0)=>{spin.value=value;dust.visible=value>.01;joy.value=rise};
}

export function library(parent){
  const roof=group(parent,...origin),sky=dusk(parent);
  const cityscape=group(parent);
  skyline(cityscape);
  const occupied=U(1);
  facade(roof);terrace(roof,occupied);
  const street=mesh(parent,new T.PlaneGeometry(2640,2500),new T.MeshBasicMaterial({color:"#172035"}),0,.1,0);
  street.rotation.x=-pi/2;
  const dome=shelter(roof),stars=starTrails(roof);
  return (s={})=>{
    const {pos=[7,10,26],target=[0,1.5,0],angle=40,x=.5,y=.52,roll=0,dark=.72,sparks=0,rise=0}=s;
    const move=v=>v.map((q,i)=>q+origin[i]);
    shoot(move(pos),move(target),angle,x,y,roll,2900);
    city.haze.value=1.45;city.switchOff.value=.055;
    occupied.value=soft(0,.35,s.built??1);
    sky({...s,dark});dome(s);stars(sparks,rise);
  };
}
