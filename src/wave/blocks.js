import { T, uniforms, fragment, random, workshop, fittings, tau } from "./stage.js";

// Heights in metres. A parcel of building fronts is one material and one draw.
// At a distance each group of windows is integrated into the face. This keeps
// the fine lights from crawling while the camera crosses the grid.
function elevations(root) {
  const rows=[];
  const block=(x,z,w,d,y,h,seed,type=0)=>rows.push([x,z,w,d,y,h,seed,type]);
  function join(){
    const geo=new T.BoxGeometry(1,1,1);
    const mesh=new T.InstancedMesh(geo,new T.ShaderMaterial({
      uniforms,
      vertexShader:`
        attribute vec4 house;
        attribute vec2 finish;
        varying vec3 p,n,room;
        varying vec4 size;
        varying vec2 detail;
        void main(){
          p=(instanceMatrix*vec4(position,1.)).xyz;
          n=normal; size=house; detail=finish; room=(position+.5)*house.xyz;
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        }`,
      fragmentShader: fragment+`
        varying vec3 p,n,room;
        varying vec4 size;
        varying vec2 detail;
        float gate(float x,float edge,float aa){return 1.-smoothstep(edge-aa,edge+aa,x);}
        void main(){
          float side=abs(n.x), wide=mix(size.x,size.z,side);
          float x=mix(room.x,room.z,side), y=room.y;
          float seed=detail.x, kind=detail.y;
          float r=fract(seed*7.81), v=fract(seed*13.035);
          float shadow=.37+.63*smoothstep(0.,max(13.,size.y*.4),p.y);
          vec3 stone=mix(vec3(.010,.019,.041),vec3(.039,.032,.048),r);
          if(kind>1.5)stone=vec3(.06,.069,.083);
          float sideLight=.4+.53*max(dot(n,vec3(-.69,.55,.44)),0.);
          vec3 col=stone*sideLight*shadow;
          float dist=length(p-cameraPosition);
          float phase=smoothstep(.03,.97,clamp(.065+length(p.xz)*.00074+r*.22,.05,.79));
          float lights=1.-smoothstep(phase,phase+.107,switchOff);
          if(n.y>.5){
            // Parapets, gravel, roof structures and isolated red beacons.
            vec2 k=room.xz/size.xz;
            vec2 a=abs(k-.5)*size.xz;
            // MSAA extrapolates some samples beyond the edge on grazing roofs.
            float brim=max(0.,min(size.x*.5-a.x,size.z*.5-a.y));
            vec2 g=room.xz/vec2(4.,3.);
            vec2 f=abs(fract(g)-.5);
            float hvac=step(.73,hash(floor(g)+seed))*step(.13,min(k.x,k.y))*step(.16,1.-max(k.x,k.y));
            col*=.73+hash(floor(room.xz*1.6))*.47;
            col+=vec3(.022,.035,.056)*step(brim,.33);
            col+=vec3(.033,.043,.063)*hvac*step(max(f.x,f.y),.37)*(.52+.3*sin(f.y*60.));
            col+=vec3(.43,.18,.052)*lights*(.12+.88*step(.79,v))*exp(-brim*5.);
            col+=vec3(3.,.125,.05)*step(.83,r)*exp(-length(k-.09)*46.);
          }else if(n.y>-.5){
            vec2 count=max(vec2(1.),floor(vec2(wide/(2.0+1.38*v),size.y/(2.97+.65*r))));
            vec2 h=(vec2(x,y)/vec2(wide,size.y))*count;
            vec2 aa=clamp(fwidth(h)*.57,.013,.88);
            vec2 f=abs(fract(h)-.5), cell=floor(h);
            float row=hash(vec2(cell.y,seed));
            float bay=hash(cell+seed+side);
            float bay2=hash(vec2(floor(cell.x/3.),cell.y+seed));
            float on=smoothstep(.62,.67,bay*.47+bay2*.28+row*.22+.15*r);
            float shop=1.-smoothstep(2.6,4.2,p.y);
            float u=f.x, cornice=1.-smoothstep(.0,.44,abs(size.y-y-.6));
            float section=kind>1.5?.24:.23+.16*r;
            float pane=gate(u,section,aa.x)*gate(f.y,.27+.075*v,aa.y);
            pane=mix(pane,section*1.22,smoothstep(.44,1.,max(aa.x,aa.y)));
            float shine=.16+.64*bay*bay+.25*row;
            float blinds=mix(.78,1.,step(.05,u)) * (.72+.55*f.y);
            vec3 tint=mix(vec3(1.,.51,.19),vec3(1.,.837,.54),v);
            if(fract(seed*4.33)>.76||bay2>.87)tint=vec3(.42,.77,1.);
            col*=.68+.21*hash(cell+seed)+.4*step(.41,u);
            col+=vec3(.014,.028,.052)*pane*(.35+.8*row)*shadow;
            vec3 lamps=tint*on*shine*blinds*(.34+1.06*r)*(.82+.18*lights);
            // The offices are occupied independently of the ornamental light.
            lamps+=vec3(1.42,.51,.099)*shop*(.12+lights*.88);
            col+=lamps*pane;
            float pin=1.-smoothstep(.05,.4,min(x,wide-x));
            vec3 accent=mix(vec3(1.,.41,.12),vec3(.11,.64,1.),step(.7,v));
            col+=(pin*.14+cornice*.13)*lights*accent*(.08+step(.76,v));
            if(kind>.5){
              float up=pow(clamp(y/size.y,0.,1.),5.);
              float ridge=1.-smoothstep(.13,.25,abs(fract(x*.24)-.5));
              float edge=1.-smoothstep(.0,1.3,abs(wide*.5-x));
              vec3 lamp=kind>2.5?vec3(.19,.62,1.):vec3(1.,.53,.21);
              if(kind<1.5)lamp=mix(vec3(1.,.48,.13),vec3(.25,.68,1.),step(.51,r));
              float deco=(kind>1.5?1.:.52);
              col+=lamp*deco*(.02+.98*lights)*(cornice*.69+pin*.58+up*(.26+.73*ridge)+.1*edge);
              col+=vec3(.04,.053,.085)*ridge;
            }
            col+=vec3(.055,.016,.005)*exp(-max(0.,p.y)*.083);
          }
          if(kind<-.5)col*=vec3(.11,.15,.23);
          gl_FragColor=vec4(air(p,col),1.);
        }`,
    }),rows.length);
    const sizes=[],details=[];
    rows.forEach(([x,z,w,d,y,h,seed,type],i)=>{
      mesh.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y+h/2,z));
      sizes.push(w,h,d,y); details.push(seed,type);
    });
    geo.setAttribute("house",new T.InstancedBufferAttribute(new Float32Array(sizes),4));
    geo.setAttribute("finish",new T.InstancedBufferAttribute(new Float32Array(details),2));
    root.add(mesh);
  }
  return {block,join};
}

const trim = `
  if(bulb.y<.5) {
    c*=.14+.52*max(dot(n,vec3(.46,.79,.38)),0.);
    c+=rim*.036*vec3(.54,.76,1.);
  }else if(bulb.y<1.5) {
    c*=.025+.975*(1.-smoothstep(.34,.58,switchOff));
  }else if(bulb.y<2.5) {
    c*=.01+.99*(1.-smoothstep(.64,.82,switchOff));
  }
  c=air(p,c);`;

// Two different crowns. One narrows in rectangular setbacks with a mooring
// mast above it, one is fluted steel with seven rising scallops.
function towers(block,builder){
  const {box,rod,ball}=builder;
  const x=-68, z=-412;
  const bronze="#9b7661", pearl="#fff0b8";
  let y=0;
  for(const [w,d,h] of [[74,54,49],[63,44,43],[56,41,20],[47,40,107],[41,36,21],[33,29,25],[27,24,12],[18,18,14],[14,14,9],[9,9,7]]) {
    block(x,z,w,d,y,h,28.13,2);
    for(const i of [-1,1]){
      box(x+i*(w*.5-.55),y+h/2,z,1.4,h+.65,d+.98,bronze,.54);
      for(const j of [-1,1])box(x+i*(w*.5-.2),y+h/2,z+j*d*.5,.53,h,.48,pearl,1.18,1);
    }
    y+=h;
    box(x,y,z,w+.45,.86,d+.42,pearl,1.33,1);
  }
  for(const [r,len] of [[4.5,13],[3.1,10],[1.35,12],[.78,19],[.39,17]]) {
    rod([x,y,z],[x,y+len,z],r,pearl,r>2?1.64:1.88,1);
    y+=len;
    rod([x,y,z],[x,y+.84,z],r+1.2,"#fbd093",1.58,1);
  }
  ball(x,y+1,z,1.08,"#ff4726",6,3);

  const cx=126, cz=-295;
  block(cx,cz,62,53,0,45,2.4,3);
  block(cx,cz,46,43,45,90,2.4,3);
  block(cx,cz,35,34,135,45,2.4,3);
  for(let i=0;i<7;i++){
    const r=17-1.95*i, bottom=178+i*8.15;
    box(cx,bottom,cz,r*2,15,r*2,"#324762",.69);
    for(let k=0;k<4;k++){
      const a=k*tau/4, dx=Math.cos(a), dz=Math.sin(a);
      function at(t,inset=0){
        const half=r*Math.sin(t);
        return [cx+half*dx+dz*(r+.3-inset),bottom+7+Math.cos(t)*r*.95,cz+dx*(r+.3-inset)-half*dz];
      }
      for(let j=0;j<20;j++){
        const step=Math.PI/20,q=(j-10)*step;
        rod(at(q),at(q+step),.45,"#e8faff",1.75,2,6);
        if(j%2===0)rod(at(q,.1),[cx+dz*r,bottom,cz+dx*r],.17,"#a4d5ff",1,2,5);
      }
    }
  }
  rod([cx,240,cz],[cx,276,cz],.67,"#e7faff",2,2);
  ball(cx,276,cz,.7,"#ff5827",4,3);
}

function tank(b,x,y,z,s) {
  const {box,rod}=b;
  const leg="#293044",iron="#687388",plank="#78574b";
  for(let i=0;i<4;i++){
    const t=i*tau/4,a=Math.cos(t)*s,b=Math.sin(t)*s;
    rod([x+2.7*a,y,z+2.7*b],[x+2.3*a,y+5*s,z+2.3*b],.147*s,leg);
    rod([x+2.7*a,y,z+2.7*b],[x-2.3*b,y+4.54*s,z+2.3*a],.077*s,iron);
  }
  box(x,y+4.2*s,z,5.3*s,.33*s,5.3*s,leg);
  rod([x,y+4.4*s,z],[x,y+10.54*s,z],2.65*s,plank,1,0,28);
  for(let j=0;j<7;j++){
    const level=y+(4.5+j*.97)*s;
    rod([x,level,z],[x,level+.095*s,z],2.73*s,iron,.6,0,28);
  }
  for(let j=0;j<10;j++){
    const level=y+(10.55+.18*j)*s;
    rod([x,level,z],[x,level+.2*s,z],(3.08-.30*j)*s,leg,1,0,28);
  }
  for(const i of [-1,1])rod([x+i*.43*s,y,z+2.84*s],[x+i*.43*s,y+11*s,z+2.84*s],.06*s,leg);
  for(let i=1;i<23;i++)box(x,y+i*s*.48,z+s*2.85,s,.068*s,.073*s,leg);
}

// The cut to street level still belongs to the city we saw from the roof.
// The neighbouring buildings are set back so that the foreground cornices
// and the tank move against their windows when the camera travels.
export function behindTheatre(root,b){
  const {block,join}=elevations(root);
  for(const s of [-1,1]){
    block(25.15*s,-8.32,16.3,15.9,0,s<0?27:23,8.71+s,-1);
    block(39.3*s,-8.4,11.8,16,0,33,4.31+s,-1);
    block(12*s,-25,17,14,0,s<0?32:42,5.84+s,-1);
    block(27*s,-26,12,17,0,55,22.17+s,-1);
    block(5*s,-47,22,18,0,s<0?64:53,1.33+s,-1);
  }
  block(3,-21,8.6,12,0,27,3.8,-1);
  tank(b,-11.4,22.4,-3.96,.6);
  tank(b,13.87,18.42,-3.62,.45);
  join();
}

export function skyline(root) {
  const b=workshop(root,fittings(trim)), {block,join}=elevations(root);
  const rand=random(13400);
  for(let i=-16;i<16;i++)for(let j=-20;j<13;j++){
    const plots=Math.abs(i)<9?3:2;
    const bank=886+Math.cos(j*.43)*59+j*4;
    if(Math.abs(i*88+44)>bank && Math.abs(i*88+44)<bank+300)continue;
    for(let k=0;k<plots;k++)for(let l=0;l<2;l++){
      let w=64/plots,d=24;
      const x=88*i+12+w*(k+.5), z=68*j+10+(l+.5)*d;
      if(Math.abs(x+68)<46&&Math.abs(z+412)<39||Math.abs(x-126)<41&&Math.abs(z+295)<39)continue;
      const radius=Math.hypot(x,z);
      let h=8+rand()*19+rand()**3*95;
      if(rand()<.09 && radius>160) h*=1.87;
      if(Math.abs(x)<169&&z>-360)h=Math.min(h,25+48*rand());
      if(radius<138)h=11+rand()*17;
      if(x>0&&x<46&&z<0&&z>-33)h=10;
      if(Math.abs(x)<96 && z>76 && z<300)h=Math.min(h,52);
      const id=rand()*71,base=Math.round(h/3.5)*3.5;
      const accent=rand()>.80?1:0;
      w-=.3+rand()*2.2;d-=.3+rand()*2.6;
      block(x,z,w,d,0,base,id,accent);
      if(base>67)block(x,z,w*.76,d*.73,base,base*.22,id,accent);
      else if(rand()<.27)block(x,z,w*.58,d*.6,base,4,id,0);
      if(radius<500 && rand()<.15) tank(b,x-1,base,z,.56+.42*rand());
    }
  }
  towers(block,b);
  // Rooftop in the foreground is the same at the start and on our return.
  block(26,146,42,37,0,78,2.68);
  block(-46,126,37,47,0,83,2.58);
  tank(b,13,78,151,1.27);
  tank(b,-39,83,111,.86);
  b.box(0,82,191,85,.76,28,"#272632");
  for(let i=-12;i<=12;i++)b.box(i*3.5,83,177,.083,1.35,.093,"#35404c");
  b.box(0,83.66,177,85,.12,.16,"#827785");
  b.box(0,82.48,177,85,.38,.26,"#313b49");
  join(); b.join();
}
