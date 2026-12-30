import { T, U, uniforms, scene, random, tau, isCalm } from "./stage.js";

// Orthographic like Wave. The marks in the film are drawn at the same
// longitudes and latitudes as the globe beneath them, even as it turns.
export const places = {
  ny: [-73.985,40.758], london: [-.124,51.507], sydney: [151.209,-33.869],
};
const rad=tau/360;
export function globePoint([lon,lat], {x,y,r,longitude,latitude}) {
  const d=(lon-longitude)*rad;
  const n=Math.cos(lat*rad), u=Math.sin(lat*rad), a=latitude*rad;
  const b=n*Math.cos(d);
  return {x:x+r*n*Math.sin(d),y:y-r*(u*Math.cos(a)-b*Math.sin(a)),z:u*Math.sin(a)+b*Math.cos(a)};
}

const vertexShader=`
  varying vec2 here;
  void main(){here=uv;gl_Position=vec4(position.xy,0.,1.);}
`;

// Interstellar dust is defined in the plane of a tilted spiral and sampled
// through the same camera as the thousands of stellar nurseries below.
const space=`
  varying vec2 here;
  uniform sampler2D noise;
  uniform vec2 screen;
  uniform float spread, time, iris, angle;
  uniform vec4 galaxy;
  float cloud(vec2 p){
    float a=texture2D(noise,p*.056).g;
    float b=texture2D(noise,p*.153+a*.085).b;
    float c=texture2D(noise,p*.37+b*.12).r;
    float d=texture2D(noise,p*.91+b*.15).a;
    return .44*a+.31*b+.18*c+.07*d;
  }
  void main(){
    vec2 p=(here-galaxy.xy)*screen/galaxy.z;
    vec2 q=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*p;
    q.y/=galaxy.w;
    float r=length(q);
    float h=cloud(q*1.72+.48);
    float u=cloud(p*2.52+h*.591);
    float v=cloud(p*3.+vec2(.17,.8));
    float arm=atan(q.y,q.x)-4.96*sqrt(r+.012)+.5+(h-.5)*1.61;
    float feather=pow(.5+.5*cos(arm*2.),3.)+.23*pow(.5+.5*sin(arm*4.),4.);
    float dust=pow(smoothstep(.35,.76,u),1.6);
    float outside=smoothstep(.26,1.3,r);
    vec3 core=vec3(1.,.53,.237)*(.96*exp(-16.*r)+2.22*exp(-54.*r));
    core+=vec3(.46,.22,.102)*exp(-r*4.8);
    vec3 tint=mix(vec3(.26,.102,.136),vec3(.063,.13,.43),smoothstep(.15,.83,r));
    vec3 milky=tint*(.26+feather*2.7)*(.3+.81*h)*exp(-r*2.26)*(1.-outside);
    vec3 gas=(milky+core)*mix(1.,.11,dust);
    gas+=vec3(.145,.026,.057)*smoothstep(.53,.71,v)*feather*exp(-r*1.94);
    // Fainter lanes beyond the main spiral.
    vec2 neb=vec2(p.x,p.y-.51*p.x);
    float lane=exp(-abs(neb.y+.12+v*.54)*4.);
    vec3 c=vec3(.0009,.0021,.0088)+vec3(.003,.0056,.019)*h;
    c+=mix(vec3(.024,.031,.083),vec3(.123,.038,.057),u*u)*lane*v*(.1+1.6*h);
    gl_FragColor=vec4((gas+c)*iris,spread);
  }`;

function starCloud(root,sky) {
  const r=random(907), xyz=[],info=[];
  const bell=()=>r()+r()+r()-1.5;
  for(let i=0;i<41500;i++){
    const gal=i>=6500;
    let x,y,z;
    const power=r()**7;
    if(gal) {
      const d=.007+r()**1.61;
      const a=4.96*Math.sqrt(d+.012)-.5+(i%2)*Math.PI+bell()*(r()<.72?.45:2.33);
      x=Math.cos(a)*d+bell()*.026;
      y=Math.sin(a)*d+bell()*.026;
      z=bell()*(.044+.061*Math.exp(-d*9));
    }else{
      x=(r()-.5)*2.7; y=(r()-.5)*2.7; z=r()*.13;
    }
    xyz.push(x,y,z);
    info.push(power,r(),gal?1:0,r());
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
  geo.setAttribute("mist",new T.Float32BufferAttribute(info,4));
  const body=new T.Points(geo,new T.ShaderMaterial({
    uniforms:sky,transparent:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,
    vertexShader:`
      attribute vec4 mist;
      uniform float angle,time,spread,iris,density,progress;
      uniform vec4 galaxy;
      uniform vec2 screen;
      varying vec3 ink;
      void main(){
        float arm=mist.z, power=mist.x;
        vec2 p;
        float m=length(position.xy);
        float flux;
        vec3 colour;
        if(arm>.5){
          vec2 coords=vec2(position.x,position.y*galaxy.w+position.z);
          vec2 q=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*coords;
          p=galaxy.xy+q*(galaxy.z/screen);
          flux=(.035+1.13*power)*(.93-smoothstep(.25,1.22,m)*.91);
          colour=mix(vec3(1.,.53,.26),vec3(.205,.46,1.),smoothstep(.11,.59,m+mist.y*.24));
          gl_PointSize=density*(1.55+power*4.3);
        }else{
          p=.5+position.xy*(max(screen.x,screen.y)/screen)*(1.+position.z*progress*.35);
          flux=(.1+3.*power)*(.33+.67*mist.w);
          colour=mix(vec3(.38,.57,1.),vec3(1.,.695,.44),mist.y);
          gl_PointSize=density*(3.2+power*10.);
        }
        ink=colour*flux*spread*iris;
        gl_Position=vec4(2.*p-1.,0.,1.);
      }`,
    fragmentShader:`
      varying vec3 ink;
      void main(){
        vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q);
        gl_FragColor=vec4(ink*(exp(-r*19.)+.048*exp(-r*3.1)),1.);
      }`,
  }));
  body.renderOrder=31; body.frustumCulled=false; root.add(body);
}

// At street level the city is built out of individual blocks. Farther away
// the same pattern becomes an engraving of light. Its centre stays on the
// latitude and longitude of the proposal. This is a stylised island, not a
// measurement of which neighbourhoods took part.
const retreat=`
  uniform vec4 island;
  uniform sampler2D noise;
  float band(float distance,float width,float footprint){
    return 1.-smoothstep(width-footprint,width+footprint,abs(distance));
  }
  vec3 windows(vec2 at, vec3 base, float vapor){
    float k=island.w;
    vec2 d=(at-island.xy)*screen/island.z;
    float pixel=1./island.z;
    float theta=mix(.13,.493,smoothstep(.04,.62,k));
    vec2 p=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*d;
    float reach=length(p*vec2(.51,.28));
    float height=p.y;
    float park=band(p.x-.026,.152,pixel)*band(height-1.11,.614,pixel);
    float width=.479-.16*smoothstep(.61,1.98,height);
    width*=1.-smoothstep(1.3,2.52,-height)*.88;
    float bank=p.x+.13*smoothstep(.52,1.62,-height)+.088*sin(height*1.35);
    float landmass=band(bank,width,pixel)*band(height-.37,2.86,pixel)*(1.-smoothstep(2.42,3.37,height));
    float shore=band(abs(bank)-width,.005,pixel)*band(height-.37,2.84,pixel);
    float east=bank-width-.25+.073*sin(height*3.1);
    float west=bank+width+.444-.044*cos(height*2.7);
    float outer=max(step(.02,east),1.-step(.01,west))*smoothstep(-2.8,-1.95,height+.64*cos(bank*2.7));
    vec2 blocks=p+outer*vec2(sin(p.y*2.4)*.078,bank*.32);
    vec2 cell=blocks*vec2(16.5,35.);
    vec2 grid=abs(fract(cell+.5)-.5);
    vec2 dd=pixel*vec2(16.5,35.);
    vec2 thin=1.-smoothstep(vec2(.05)-dd,vec2(.05)+dd,grid);
    thin=mix(thin,vec2(.148),smoothstep(vec2(.25),vec2(.87),dd));
    float diagonal=band(p.x+.084*p.y-.051*sin(p.y*3.),.004,pixel);
    float broad=band(fract(cell.y*.2+.5)-.5,.018,max(.002,dd.y*.136));
    float warm=texture2D(noise,p*vec2(.15,.077)).r;
    float lit=texture2D(noise,floor(cell)*.087).a;
    float fast=texture2D(noise,cell*.114).b;
    float avenue=.87*thin.x+.45*thin.y+.67*diagonal+.28*broad;
    float roads=(.018+lit*lit*.32+avenue*(.28+1.3*fast))*(1.-park*.96);
    float light=roads*landmass+.47*shore+.28*roads*outer;
    float merge=smoothstep(.12,1.1,pixel);
    float intensity=light*(.32+warm*1.5)*(1.-smoothstep(.59,1.52,reach))*(1.-merge);
    float fog=exp(-reach*2.45);
    float ocean=(1.-outer)*(1.-landmass);
    vec3 plate=mix(vec3(.017,.026,.065),vec3(.002,.009,.027),ocean);
    vec3 lantern=mix(vec3(1.,.416,.119),vec3(.82,.93,1.),smoothstep(.59,.87,lit));
    plate+=vec3(.79,.76,.98)*(.008+light*.081);
    base=mix(plate,base,smoothstep(.23,.68,k));
    float shine=(.24+.85*smoothstep(.29,.72,k))*intensity;
    float radius=length((at-island.xy)*screen);
    float spark=exp(-radius/max(1.6,island.z*.22))*smoothstep(.53,.97,k);
    base+=(lantern*shine+vec3(1.,.48,.16)*(.127*fog+spark*1.27))*(1.-vapor*.17);
    return base;
  }`;

// The solar terminator travels across the same atlas that ships with Wave.
// The midnight view keeps New York on the blue side of the terminator.
const earth=`
  uniform vec2 screen, sun;
  uniform vec4 disc;
  uniform float longitude,spread,iris,time;
  uniform sampler2D land,clouds;
  varying vec2 here;
  ${retreat}
  void main(){
    vec2 q=(here-disc.xy)*screen/disc.z;
    float r=length(q),alt=r-1.;
    if(alt>.33)discard;
    float aa=max(.00001,1./disc.z);
    vec3 n=vec3(q,sqrt(max(0.,1.-r*r)));
    float s=sin(disc.w),c=cos(disc.w);
    vec2 uv=vec2(.5+longitude+atan(n.x,n.z*c-n.y*s)/6.28318530718,
                 .5+asin(clamp(n.y*c+n.z*s,-1.,1.))/3.14159265359);
    vec2 du=dFdx(uv),dv=dFdy(uv);
    du.x-=round(du.x);dv.x-=round(dv.x);
    vec3 photo=textureGrad(land,uv,du,dv).rgb;
    float sea=smoothstep(.008,.092,photo.b-max(photo.r,photo.g));
    vec2 move=vec2(time*.000027,0.);
    float vapour=textureGrad(clouds,uv+move,du,dv).r;
    float below=textureGrad(clouds,uv+move+vec2(-.00195,.0011),du,dv).r;
    vec3 beam=normalize(vec3(sun.x,.72,sun.y));
    float mu=dot(beam,n);
    float dawn=smoothstep(-.23,.085,mu);
    float nearSide=smoothstep(-.5,1.01,mu);
    vec3 silver=normalize(vec3(.045,.75,.73));
    float water=pow(max(0.,dot(n,silver)),26.);
    vec3 ocean=vec3(.008,.023,.064)+pow(photo,vec3(1.7))*vec3(.49,.69,.97);
    vec3 ground=pow(photo,vec3(1.76))*vec3(.91,.97,.99)+vec3(.022,.032,.027);
    vec3 day=mix(ground,ocean,sea)*(.31+.82*nearSide);
    vec3 night=mix(vec3(.014,.032,.061)+photo*vec3(.083,.093,.13),vec3(.002,.011,.036),sea);
    day+=(vec3(.28,.48,.65)*water+.44*pow(water,5.))*sea;
    vec3 planet=mix(night,day,dawn);
    planet*=1.-below*(.22+.22*dawn);
    vec3 warm=vec3(1.,.62,.39)*exp(-abs(mu)*12.);
    vec3 cloudLight=mix(vec3(.041,.077,.135),vec3(.94,.965,1.)*nearSide,dawn)+warm*.22;
    planet=mix(planet,cloudLight,smoothstep(.04,1.,vapour)*.89);
    if(island.z>0.)planet=windows(here,planet,vapour);
    float horizon=1.-n.z;
    vec3 glow=mix(vec3(.052,.31,1.),vec3(.4,.77,1.),nearSide)+warm*.5;
    float exposed=.12+.88*nearSide;
    float rim=max(0.,alt);
    vec3 air=glow*exposed*(1.49*exp(-rim*158.)+.46*exp(-rim*38.)+.112*exp(-rim*13.));
    planet=mix(planet,glow*exposed,clamp(.24*horizon*horizon+pow(horizon,9.)*1.49,0.,1.));
    planet+=.18*warm*pow(horizon,2.);
    float a=1.-smoothstep(-aa,aa,alt);
    vec3 col=mix(air,planet,a);
    float opacity=a+(1.-a)*exp(-rim*53.);
    // Premultiplied air scatters sunlight beyond the surface of the ball.
    gl_FragColor=vec4(col*spread*iris,opacity*spread);
  }`;

export async function orbit(){
  const root=new T.Group();
  scene.add(root);
  const texture=async(name)=>{
    const image=new Image();
    image.src=name;
    await image.decode();
    const tex=new T.Texture(image);
    tex.wrapS=T.RepeatWrapping;
    tex.minFilter=T.LinearMipmapLinearFilter;tex.needsUpdate=true;
    return tex;
  };
  const [land,clouds]=await Promise.all([texture("earth.jpg"),texture("clouds.jpg")]);
  const sky={...uniforms, galaxy:U(new T.Vector4()), island:U(new T.Vector4()), angle:U(.35), sun:U(new T.Vector2(-.93,.36)),
    progress:U(0), spread:U(0), iris:U(1), disc:U(new T.Vector4()), longitude:U(-.2),
    land:U(land),clouds:U(clouds)};
  function layer(parent,shader,order,pre=false) {
    const plane=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
      uniforms:sky,vertexShader,fragmentShader:shader,depthTest:false,depthWrite:false,transparent:true,
      premultipliedAlpha:pre,
    }));
    plane.frustumCulled=false;
    plane.renderOrder=order;
    parent.add(plane);
  }
  const beyond=new T.Group();
  root.add(beyond);
  layer(beyond,space,30);
  starCloud(beyond,sky);
  layer(root,earth,32,true);
  function frame({x=.5,y=.48,r=.34,longitude=-56,latitude=35,progress=0,spread=1,sun=.31,iris=1,depart},film) {
    root.visible=spread>.001;
    const h=film.H, w=film.W;
    const s=Math.min(h,w);
    const speed=isCalm?0:progress;
    sky.spread.value=spread;
    sky.iris.value=iris;
    sky.progress.value=speed;
    sky.disc.value.set(x,1-y,r*s*film.ratio,latitude*rad);
    sky.longitude.value=longitude/360;
    sky.sun.value.set(-.91,sun);
    sky.galaxy.value.set(film.isTall?.74:.763,film.isTall?.817:.721,(.94+.08*speed)*s*film.ratio,.355);
    sky.angle.value=.44+speed*.095;
    const lens={x:x*w,y:y*h,r:r*s,longitude,latitude};
    const points=Object.fromEntries(Object.entries(places).map(([name,ll])=>[name,globePoint(ll,lens)]));
    // Hide the distant stars when the Earth already extends past the frame.
    beyond.visible=r*s<Math.hypot(w*Math.max(x,1-x),h*Math.max(y,1-y))+2;
    const scale=depart==null?0:s*film.ratio*2.16*Math.exp(-depart*6.79);
    sky.island.value.set(points.ny.x/w,1-points.ny.y/h,scale,depart??0);
    return {points,lens};
  }
  return {root,frame};
}
