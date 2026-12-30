import { T, uniforms, fragment, random, workshop, fittings, tau, clamp } from "./stage.js";

// From a star among many to two headlights on wet paving. The light, the
// car, the beams, the shadows and the lens all use the same turning circle.
export function route(distance) {
  const radius=7.1, angle=clamp(distance/radius,0,Math.PI*.5);
  const x = 2.65-radius*(1-Math.cos(angle))-Math.max(0,distance-radius*Math.PI*.5);
  const z = 4.65-radius*Math.sin(angle)-Math.min(distance,0);
  return {x,z,angle};
}

function cab(root){
  const rig=new T.Group();
  root.add(rig);
  const build=workshop(rig,fittings(`
    if(bulb.y<.5){
      c*=.38+max(0.,dot(n,vec3(-.2,.92,.28)))*.52;
      c+=vec3(.23,.36,.46)*rim*.4;
      if(bulb.y<-.5){
        float rain=texture2D(noise,p.xz*.19).g;
        c+=vec3(.32,.54,.88)*(.08+.21*rain)*max(0.,n.y);
      }
    }
  `),true);
  const {box,rod,ball}=build;
  const yellow="#ffad0a", rubber="#15111c", glass="#112037", chrome="#c0c5ba";
  box(0,.582,0,1.92,.52,4.7,yellow);
  box(0,.56,0,1.77,.57,4.9,yellow);
  box(0,.84,0,1.89,.18,4.43,yellow);
  box(0,.92,-1.62,1.86,.112,1.18,yellow);
  box(0,.94,1.68,1.83,.165,.92,yellow);
  box(0,1.17,.23,1.762,.505,1.94,glass,1,-1);
  box(0,1.19,-.98,1.76,.82,.16,glass,1,-1,[.82,0,0]);
  box(0,1.21,1.3,1.71,.75,.14,glass,1,-1,[-.72,0,0]);
  box(0,1.51,.196,1.67,.154,1.73,yellow);
  box(0,.395,-2.445,1.79,.084,.085,chrome);
  box(0,.637,-2.464,.82,.238,.05,rubber);
  box(0,1.692,.01,.815,.224,.32,"#ffdd9c",1.1,1);
  box(0,1.612,0,.892,.088,.352,"#eee3c5");
  for(const s of [-1,1]){
    for (const z of [-1.52,1.52]){
      rod([s*.74,.36,z],[s*.989,.36,z],.359,rubber,1,0,20);
      rod([s*.988,.36,z],[s*.998,.36,z],.225,chrome,1,0,16);
    }
    for (const z of [-.65,.23,1.025]) box(s*.879,1.18,z,.076,.57,.085,yellow);
    box(s*.74,1.61,.2,.04,.067,1.8,"#463a38");
    for(let i=0;i<32;i++)box(s*.962,.73+.039*(i%2),-1.22+i*.078,.017,.041,.08,"#161a20");
    for (const z of [.075,.938]) box(s*.964,.884,z,.016,.024,.188,"#24191c");
    rod([s*.87,.96,-1.27],[s*.824,1.51,-.668],.047,yellow);
    rod([s*.87,.96,1.53],[s*.824,1.51,1.074],.053,yellow);
    ball(s*1.012,1.006,-.805,[.135,.069,.11],yellow);
    box(s*.678,.732,-2.456,.413,.18,.068,"#ffefcc",3.96,1);
    box(s*.673,.745,2.455,.422,.182,.056,"#ff3412",2.63,1);
  }
  build.join();
  const placard=document.createElement("canvas");
  placard.width=256; placard.height=96;
  const c=placard.getContext("2d");
  c.fillStyle="#ffce6b";c.fillRect(0,0,256,96);
  c.fillStyle="#1c1c25";c.textAlign="center";c.font="900 91px sans-serif";
  c.fillText("TAXI",128,81);
  const material=new T.MeshBasicMaterial({map:new T.CanvasTexture(placard)});
  for(const [z,yaw] of [[-.153,Math.PI],[.173,0]]){
    const word=new T.Mesh(new T.PlaneGeometry(.76,.205),material);
    word.position.set(0,1.699,z);word.rotation.y=yaw;rig.add(word);
  }
  return rig;
}

function asphalt(root){
  const road=new T.Mesh(new T.PlaneGeometry(4100,4100),new T.ShaderMaterial({
    uniforms,
    vertexShader:`
      varying vec3 p;
      void main(){p=vec3(position.x,0.,position.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    side:T.DoubleSide,
    fragmentShader: fragment+`
      uniform vec3 taxi;
      uniform float course;
      varying vec3 p;
      float band(float a,float b,float x){return 1.-smoothstep(a,b,abs(x));}
      void main(){
        vec2 st=p.xz;
        vec2 q=mod(st+vec2(44.,34.),vec2(88.,68.))-vec2(44.,34.);
        float n=texture2D(noise,st*.102).r;
        vec2 d=abs(q);
        vec2 edge=smoothstep(vec2(7.84,5.75),vec2(8.,5.96),d);
        float walk=edge.x*edge.y;
        vec3 c=mix(vec3(.011,.016,.029),vec3(.069,.06,.065),walk);
        c*=.69+.38*n+.23*hash(floor(st*26.));
        float seam=step(.024,fract(st.x*.68))*step(.019,fract(st.y*.63));
        c*=.72+.28*seam;
        float border=band(.06,.18,min(d.x-8.,d.y-5.96));
        c+=vec3(.24,.23,.217)*border;
        float bars=(band(.03,.094,d.x-.17)*(1.-edge.x)*step(7.,d.y)+band(.04,.09,d.y-.12)*(1.-edge.y)*step(9.,d.x));
        c+=vec3(.72,.36,.03)*bars;
        float zebra=step(.12,fract(q.x*.985))*step(fract(q.x*.985),.65)*band(1.47,1.51,d.y-7.7)*(1.-edge.x)
                 +step(.12,fract(q.y*.985))*step(fract(q.y*.985),.65)*band(1.5,1.54,d.x-9.83)*(1.-edge.y);
        c+=vec3(.41,.44,.46)*zebra*(.55+.45*n);
        float l=length(vec2(mod(st.x+11.,22.)-11.,abs(q.y)-6.8));
        float r=length(vec2(abs(q.x)-8.7,mod(st.y+8.5,17.)-8.5));
        c+=vec3(.35,.149,.032)*exp(-min(l,r)*.27)*(.26+n);
        c+=vec3(.44,.16,.056)*exp(-abs(d.x-11.)*.67)*edge.y*(1.-switchOff*.77);
        // East and Hudson river channels, with a broken reflected line.
        float shore=878.+cos(floor(p.z/68.)*.43)*59.+floor(p.z/68.)*4.;
        if(abs(st.x)>shore+35. && abs(st.x)<shore+255.) {
          float glint=texture2D(noise,st*vec2(.045,.002)+time*.001).a;
          c=vec3(.012,.029,.047)*(1.+glint)+vec3(.13,.079,.04)*pow(glint,4.);
        }
        vec2 a=st-taxi.xz;
        vec2 b=mat2(cos(course),sin(course),-sin(course),cos(course))*a;
        c*=1.-.91*band(.74,1.56,b.x)*band(1.93,2.87,b.y);
        float width=clamp(-b.y*.186,.05,4.);
        float cone=band(width,width+.73,abs(b.x)-.72)*smoothstep(2.,2.8,-b.y)*exp(-max(0.,-b.y-2.3)*.258);
        c+=vec3(.48,.39,.255)*cone*(.43+.58*n);
        c+=vec3(1.,.017,.005)*exp(-abs(abs(b.x)-.71)*2.-abs(b.y-2.57)*1.63);
        gl_FragColor=vec4(air(p,c),1.);
      }`,
  }));
  road.frustumCulled=false;root.add(road);
}

function avenues(root) {
  const m=workshop(root,fittings(`
    if(bulb.y<.5) c*=.16+max(0.,dot(n,vec3(-.34,.74,.56)))*.54;
    else if(bulb.y<1.5)c*=.04+.96*(1.-smoothstep(.15,.43,switchOff));
    c=air(p,c);`));
  for(let i=-3;i<=3;i++)for(let j=-4;j<=4;j++){
    const x=i*88, z=j*68;
    for(const s of [-1,1]){
      const iron="#33314a", light="#ffd59b";
      for(let k=0;k<4;k++){
        const a=x+s*8.6,b=z+8.5+17*k;
        m.rod([a,0,b],[a,6.6,b],.087,iron);
        m.rod([a,6.6,b],[a-s*2,6.8,b],.064,"#404652");
        m.ball(a-s*2,6.71,b,[.38,.118,.24],light,4.87,2);
      }
      for(let k=0;k<3;k++){
        const a=x+23+k*21,b=z+s*9.88;
        m.box(a,2.31,b,14.7,3.8,.14,k%2?"#f98b46":"#ffd585",.47,1);
        m.box(a,4.55,b,16,.22,.21,"#9f3722",1.3,1);
        for(let l=0;l<=6;l++)m.box(a-7.41+l*2.47,2.31,b-.03*s,.18,4.24,.39,"#192134");
      }
    }
  }
  for(const [x,z,r] of [[-8.55,-6.27,0],[8.55,6.27,1]]){
    m.rod([x,0,z],[x,4.7,z],.14,"#615f66");
    m.box(x,4.31,z,.55,1.32,.56,"#c57b15");
    m.ball(x,4.72,z+.27,.142,"#ff2108",r?3:.04,2);
    m.ball(x,3.9,z+.27,.142,"#52efb9",r?.04:4,2);
  }
  m.join();
}

// The first sky is a double exposure. Some of its points already obey the
// street grid. The only moving one is the light on the cab itself.
function exposure(root) {
  const rand=random(72104), points=[],att=[];
  for(let i=0;i<6400;i++){
    let x=(rand()-.5)*410,z=(rand()-.5)*311;
    if(i%8===0) x=Math.round(x/22)*22+(rand()-.5)*.23;
    const r=rand();
    if(Math.hypot(x,z)<13 && r>.85)continue;
    points.push(x,.12+rand()**3*16,z);
    att.push(r**5,rand(),rand()*tau,0);
  }
  points.push(0,0,0);att.push(1,1,.65,1);
  const g=new T.BufferGeometry();
  g.setAttribute("position",new T.Float32BufferAttribute(points,3));
  g.setAttribute("shine",new T.Float32BufferAttribute(att,4));
  const common={depthWrite:false,depthTest:false,transparent:true,uniforms};
  const dust=new T.Points(g,new T.ShaderMaterial({
    ...common,blending:T.AdditiveBlending,
    vertexShader:`
      attribute vec4 shine;
      uniform vec3 taxi;
      uniform vec2 screen;
      uniform float appear,density,time;
      varying vec3 ink;
      varying float cab;
      void main(){
        cab=shine.w;
        vec3 p=mix(position,taxi,shine.w);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        float power=mix(pow(1.-appear,1.8),1.-smoothstep(.41,.98,appear),cab);
        gl_PointSize=density*mix(6.+shine.x*18.,61.,cab)*(.8+.24*power);
        vec3 tint=mix(vec3(.63,.78,1.),vec3(1.,.65,.29),smoothstep(.11,.47,shine.y));
        ink=tint*(.59+.24*sin(time*1.14+shine.z)+.21*shine.x)*(.18+shine.x*3.1+cab*5.)*power;
      }`,
    fragmentShader:`
      varying vec3 ink;
      varying float cab;
      void main(){
        vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.) discard;
        float mainLight=exp(-r*85.)+.14*exp(-r*18.)+.028*exp(-r*4.8);
        float cross=exp(-abs(p.x*p.y)*360.)*pow(1.-r,4.)*mix(.084,.17,cab);
        gl_FragColor=vec4(ink*(mainLight+cross),1.);
      }`,
  }));
  const gauze=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    ...common,
    vertexShader:`varying vec2 v;void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:fragment+`
      varying vec2 v;
      void main(){
        vec2 p=v-.5;
        float a=texture2D(noise,p*.38).r;
        float band=exp(-abs(p.y-p.x*.57+.11*(a-.5))*6.);
        float b=texture2D(noise,p*.42+a*.14).g;
        vec3 c=vec3(.0017,.003,.008)+band*vec3(.021,.013,.017)*(.15+b*b*2.);
        c+=vec3(.006,.011,.025)*a;
        gl_FragColor=vec4(c,1.-appear);
      }`,
  }));
  for (const [i,v] of [gauze,dust].entries()){
    v.renderOrder=12+i; v.frustumCulled=false; root.add(v);
  }
  return (visible)=>{gauze.visible=dust.visible=visible;};
}

export function street(root) {
  asphalt(root);
  avenues(root);
  const car=cab(root), dust=exposure(root);
  return (distance,reveal)=>{
    const {x,z,angle}=route(distance);
    car.position.set(x,0,z);
    car.rotation.y=angle;
    uniforms.taxi.value.set(x,1.76,z);
    uniforms.course.value=angle;
    uniforms.appear.value=reveal;
    dust(reveal<1);
  };
}
