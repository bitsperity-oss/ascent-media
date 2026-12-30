import { T,V,U,mesh,group,plane,tau,pi,random,shoot,uniforms,functions } from "./scene.js";
import { ether } from "./sky.js";

function ridge(seed=49){
  const rr=random(seed),tri=[],bary=[],meta=[];
  const sides=84,tiers=26;
  const strata=Array.from({length:tiers+1},(_,j)=>{
    const v=j/tiers;
    return Array.from({length:sides},(_,i)=>{
      const a=i/sides*tau;
      const crease=i%6===0?1:0;
      const flute=Math.pow(Math.abs(Math.cos(a*7)),4);
      const n=(rr()-.5)*.069;
      const swell=Math.sin(3.2*v+2*Math.cos(a*7+.43))*v*.17;
      const rad=v*(1.07+n+Math.cos(3*a)*.12+Math.sin(7*a)*.052+.194*flute);
      const theta=a+Math.sin(a*5.)*v*.074+.153*Math.sin(v*4)+n*(1-crease);
      const x=Math.cos(theta)*rad*4.77+(rr()-.5)*.158*v;
      const z=Math.sin(theta)*rad*4.08;
      let height=3.42*(1.-Math.pow(v,.74));
      height+=(flute*.82-.45+n*3.2)*Math.sin(v*pi*.91);
      height+=Math.sin(a*4.0-2*v)*v*.513+swell;
      height+=Math.sin(v*9.39+Math.cos(a*3.))*.17*v;
      return [x,height,z,v,flute,theta];
    });
  });
  const put=(a,b,c)=>{
    for(const s of [a,b,c]){
      tri.push(...s.slice(0,3));meta.push(...s.slice(3));
    }
    bary.push(1,0,0,0,1,0,0,0,1);
  };
  for(let j=0;j<tiers;j++)for(let i=0;i<sides;i++){
    const a=strata[j],b=strata[j+1],k=(i+1)%sides;
    if(rr()<.5){
      put(a[i],b[k],b[i]);
      if(j)put(a[i],a[k],b[k]);
    }else{
      put(a[k],b[k],b[i]);
      if(j)put(a[i],a[k],b[i]);
    }
  }
  const g=new T.BufferGeometry();
  for(const [key,data] of [["position",tri],["corner",bary],["vein",meta]])
    g.setAttribute(key,new T.Float32BufferAttribute(data,3));
  return g;
}

export function crystal(root){
  const rise=U(1),spark=U(1),turn=U(0),glint=U(0);
  const controls={...uniforms,rise,spark,turn,glint};
  const scene=group(root);
  plane(root,ether+`
    uniform float rise,turn;
    void main(){
      vec2 uv=(uv0-.5)*vec2(aspect,1.)/min(aspect,1.);
      vec2 q=uv+vec2(.09*turn,0.);
      vec3 c=sky(q,time*.26,1.);
      float ribbon=.12+.08*cos(q.x*5.2+time*.71)+.048*sin(q.x*7.9+time*.36);
      float wave=mist(vec2(q.x*.62+time*.043,uv.y*.19));
      float a=uv.y-ribbon-.26*(wave-.5);
      float stripe=mist(vec2(q.x*2.7+.3,.2*uv.y));
      float aurora=exp(-abs(a)*5.5)*smoothstep(.0,.32,uv.y+.4)*(.47+stripe*.92)*safePow(wave,1.67);
      c+=vec3(.024,.135,.52)*exp(-abs(uv.y+.17)*3.64);
      c+=mix(vec3(.121,.24,.63),vec3(.043,.58,.67),sat(stripe+.13))*aurora*.48;
      gl_FragColor=vec4(c,1.);
    }`,{rise,turn});
  const material=new T.ShaderMaterial({
    uniforms:controls,side:T.DoubleSide,
    vertexShader:`
      attribute vec3 corner,vein;
      varying vec3 p,o,b,m;
      uniform float rise;
      void main(){
        float delay=.19*vein.x+.05*cos(vein.z*7.)*vein.x;
        float q=smoothstep(delay,delay+.732,rise);
        vec3 pos=position;
        pos.y=mix(.091*cos(vein.z*14.)*vein.x,pos.y,q);
        pos.xz*=.43+.57*q;
        vec4 v=modelMatrix*vec4(pos,1.);
        p=v.xyz;o=position;b=corner;m=vein;
        gl_Position=projectionMatrix*viewMatrix*v;
      }`,
    fragmentShader:functions+`
      varying vec3 p,o,b,m;
      uniform float rise,spark,turn,glint;
      void main(){
        vec3 a=dFdx(p),v=dFdy(p);
        vec3 N=normalize(cross(a,v)+vec3(.0,.00000018,.0)),E=normalize(cameraPosition-p);
        if(dot(N,E)<0.)N=-N;
        vec3 R=reflect(-E,N);
        float edge=min(min(b.x,b.y),b.z);
        vec2 st=(o.xy+o.z*vec2(.61,.24))*vec2(.36,.083);
        float grain=mist(st*.47);
        float filament=texture2D(noise,st*vec2(4.,1.4)+.036*grain).g;
        float valley=sat((o.y+.43)/3.76);
        float day=sat(dot(N,normalize(vec3(-.72,.5,.38))));
        float gloss=safePow(sat(dot(normalize(vec3(-.63,.69,.34)),R)),11.);
        float snow=smoothstep(.70,1.034,valley+.082*grain+.104*day-.092*m.y);
        vec3 s=mix(vec3(.002,.016,.093),vec3(.011,.081,.357),valley);
        s*=.65+.68*day+.24*grain;
        vec3 ice=vec3(.02,.159,.651);
        float caustic=.35*safePow(.5+.5*sin(p.y*9.+filament*3.+m.y*3.+N.x),7.);
        s+=ice*(.35*day*day+.08+.14*grain+caustic)*(.1+m.y*.9);
        s=mix(s,vec3(.59,.736,.94)*(.24+.63*day+.44*m.y),snow);
        s+=vec3(.65,.94,1.49)*gloss*(.117+.569*m.y);
        s+=ice*(.081+.19*m.y)*exp(-edge*28.)*(.46+.47*valley);
        s+=vec3(.159,.512,1.51)*exp(-abs(m.y-1.)*12.)*.52;
        s+=vec3(.196,.492,1.)*safePow(1.-sat(dot(E,N)),3.)*.63;
        float pulse=exp(-abs(glint-(1.-m.x))*26.);
        s+=vec3(.67,1.,1.42)*pulse*(m.y+.077)*(.13+.73*rise);
        s*=.79+.43*filament;
        s*=smoothstep(-.47,.66,o.y);
        s+=vec3(.004,.012,.056);
        s+=vec3(1.,.51,.128)*exp(-length(o-vec3(0.,3.42,0.))*4.3)*spark*.51;
        float dist=length(cameraPosition-p);
        s=mix(s,vec3(.013,.052,.171),smoothstep(8.7,32.,dist)*.77);
        s*=mix(vec3(1.),vec3(.5,.71,.86),smoothstep(.59,.95,m.x));
        gl_FragColor=vec4(clamp(s,vec3(.001),vec3(7.)),1.);
      }`
  });
  const geo=ridge();
  mesh(scene,geo,material);
  for(const [x,y,z,scale] of [[-5,-.35,-3,.84],[5,-.27,-4,.79],[-9,-.35,-8,1.06],[11,.19,-10,1.22]]){
    const far=mesh(scene,geo,material,x,y,z);
    far.rotation.y=x*3.17;far.scale.setScalar(scale);
  }
  const tip=mesh(scene,new T.PlaneGeometry(1,1),new T.ShaderMaterial({
    uniforms:controls,blending:T.AdditiveBlending,transparent:true,depthWrite:false,depthTest:false,
    vertexShader:`
      varying vec2 uv1_;
      void main(){
        uv1_=uv-.5;
        vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*4.5;
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:functions+ether+`
      varying vec2 uv1_;
      uniform float spark;
      void main(){
        gl_FragColor=vec4(flare(uv1_*8.,vec3(1.,.52,.184),spark*8.)*(1.-smoothstep(.27,.5,length(uv1_))),1.);
      }`
  }),0,3.42,0);
  return ({top=1,sun=1,yaw=0,wave=2,x=.5,y=.52,zoom=1,alt=2.58}={})=>{
    rise.value=top;spark.value=sun;turn.value=yaw;glint.value=wave;
    scene.rotation.y=yaw;
    tip.position.y=3.42*softMount(top/.732);
    shoot([0,alt,8.52/zoom],[0,1.87,0],34,x,y);
  };
}
function softMount(f){
  f=Math.min(1,Math.max(0,f));return f*f*(3-2*f);
}
