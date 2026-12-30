import { T, tau, random, uniforms } from "./stage.js";

// Two neighbours. The sign over the bookshop and the bulbs on the awning
// belong to its own circuit. Both can go out without darkening its doorway.
export const shopX=-12.52;
const gold="#bb8a4c", light="#ffd395", ink="#111825";
const bindings=["#d87352","#4a7b86","#d5a362","#393d54","#a5372a","#d6c7a6","#195d56","#81636b","#aa6533"];

function sign(root,centre,books){
  // The strokes are cut with the same serif as the proposal. Glass, brass,
  // the stepped moulding and the canopy in front of it are separate solids.
  const source=document.createElement("canvas");
  source.width=1536;source.height=256;
  const g=source.getContext("2d");
  g.textAlign="center";g.textBaseline="middle";
  const name=books?"BOOKS":"RECORDS";
  g.font=(books?"490 183":"440 143")+"px Fraunces";
  g.fillStyle="#ffffff";
  for(let i=0;i<name.length;i++)g.fillText(name[i],768+(i-(name.length-1)/2)*(books?172:133),133);
  g.lineWidth=7;g.strokeStyle="#ffffff";
  // A little open volume next to the name. The record across the street
  // has concentric grooves, a centre hole and two slivers of light.
  for(const s of [-1,1]){
    g.save();g.translate(768+586*s,128);
    if(books){
      for(const side of [-1,1]){
        g.save();g.scale(side,1);
        g.beginPath();g.moveTo(0,51);g.lineTo(0,-29);g.quadraticCurveTo(23,-60,69,-55);
        g.lineTo(69,23);g.quadraticCurveTo(31,20,0,51);g.stroke();
        g.beginPath();g.moveTo(83,-43);g.lineTo(83,38);g.quadraticCurveTo(39,35,3,60);g.stroke();
        g.restore();
      }
    }else{
      for(const radius of [10,33,66]){
        g.beginPath();g.arc(0,0,radius,0,tau);g.stroke();
      }
      for(const a of [-1.22,1.92])for(const radius of [43,54]){
        g.beginPath();g.arc(0,0,radius,a,a+.93);g.stroke();
      }
    }
    g.restore();
  }
  const face=new T.Mesh(new T.PlaneGeometry(7.43,1.255),new T.ShaderMaterial({
    uniforms:{letters:{value:new T.CanvasTexture(source)},switchOff:uniforms.shopsOff},
    vertexShader:`
      varying vec2 here;
      void main(){
        here=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 here;
      uniform sampler2D letters;
      uniform float switchOff;
      void main(){
        float on=1.-smoothstep(.48,.92,switchOff);
        float mask=texture2D(letters,here).a;
        vec3 wall=vec3(${books?".006,.075,.075":".094,.018,.036"})*(.37+.53*on);
        vec3 bevel=vec3(.39,.17,.061)*texture2D(letters,here+vec2(-.003,.016)).a;
        vec3 c=mix(wall+bevel*(.23+.40*on),vec3(1.,.616,.285)*(.035+2.6*on),mask);
        gl_FragColor=vec4(c,1.);
      }`,
  }));
  face.position.set(centre,3.951,1.146);root.add(face);
}

function glazing(root,x) {
  const glass=new T.Mesh(new T.PlaneGeometry(3.091,2.25),new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,uniforms,
    vertexShader:`
      varying vec3 p;
      void main(){
        p=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      varying vec3 p;
      uniform float time;
      void main(){
        vec3 view=normalize(p-cameraPosition);
        float shift=view.x*2.+p.x*.22;
        float neon=.5+.5*cos(shift*6.37);
        vec3 c=vec3(.008,.015,.033)+vec3(.026,.05,.077)*pow(neon,5.);
        float glow=mod(shift+time*.87,8.)-4.;
        c+=vec3(.116,.083,.045)*exp(-abs(glow)*4.-abs(p.y-1.11)*2.1);
        gl_FragColor=vec4(c,1.);
      }`,
  }));
  glass.position.set(x,1.465,.949);
  root.add(glass);
}

export function storefront(root,b,side){
  const {box,rod,ball}=b;
  const books=side<0,x=-side*shopX;
  const teal=books?"#115958":"#731725", shell=books?"#062a34":"#431126";
  const r=random(books?973:1517);
  const sx=(off)=>x+side*off;
  box(x,2.1,.19,8.48,4.2,.43,ink);
  for(const pane of [-1,1]){
    const at=sx(pane*2.35);
    box(at,1.46,.427,3.104,2.75,.089,"#1d121b");
    // Seen in silhouette through a pool of tungsten light.
    for(let i=0;i<4;i++){
      const level=.382+i*.448;
      box(at,level,.68,3.12,.071,.438,"#62351f");
      box(at,level+.049,.894,3.11,.018,.032,gold,1.25,5);
      box(at,level+.216,.483,3.106,.371,.05,"#9d5731",.427,5);
      let left=at-1.482;
      while(left<at+1.414){
        const w=.063+.082*r(),h=.22+.153*r();
        const colour=bindings[Math.floor(r()*bindings.length)];
        const power=.154+.73*r();
        if(books){
          const z=.718+.073*r();
          box(left+w/2,level+h/2+.033,z,w-.003,h,.162,colour,power,5);
          if(r()>.3)box(left+w/2,level+h*.79,z+.083,w*.87,.012,.004,"#fcce93",power*.96,5);
        }else{
          box(left+.131,level+.198,.749,.26,.264,.04,colour,power,5);
          ball(left+.131,level+.198,.784,[.094,.094,.009],ink);
          ball(left+.131,level+.198,.796,[.035,.035,.01],light,power,5);
        }
        left+=books?w+.007:.298;
      }
    }
    for(const dy of [.2,2.37,2.72])box(at,dy,.784,3.19,.114,.34,shell);
    for(const delta of [-1.56,0,1.56])box(at+delta,1.457,1.015,.095,2.86,.132,teal);
    for(const off of [-.79,.79]){
      rod([at+off,2.777,.78],[at+off,2.29,.78],.021,ink);
      ball(at+off,2.281,.785,[.162,.094,.16],gold);
      ball(at+off,2.221,.785,[.146,.047,.147],light,1.51,3);
    }
    glazing(root,at);
    box(at,.175,.84,3.18,.348,.451,shell);
  }
  box(x,1.53,.825,1.433,2.981,.237,shell);
  box(x,1.718,.95,1.219,1.979,.059,"#87482a",1,-1);
  box(x,2.818,.95,1.219,.153,.059,light,1.73,3);
  for(const off of [-.692,0,.692])box(x+off,1.61,1.01,.058,2.74,.073,gold);
  for(const i of [-1,1])box(x+i*.109,1.358,1.092,.039,.442,.065,light,.87,5);
  for(const h of [.147,.341,.685,2.66,3.18])box(x,h,1.008,1.43,.052,.086,gold);
  // Scalloped, striped canvas. A brass ferrule on the end of each rib.
  for(let i=-16;i<=16;i++){
    const dx=i*.249;
    const colour=i%2===0?teal:"#dac39e";
    box(x+dx,2.977,1.52,.252,.073,1.64,colour,1.35,0,[.364,0,0]);
    box(x+dx,2.608,2.273,.249,.207,.061,colour,1.25);
    ball(x+dx,2.526,2.273,[.126,.083,.031],colour);
    if(i%2===0)ball(x+dx,2.697,2.31,.026,light,2.4,1);
  }
  for(const i of [-1,1]){
    const post=x+i*4.098;
    box(post,2.27,.657,.347,4.54,.922,shell);
    for(const dx of [-.112,0,.112])box(post+dx,2.244,1.133,.026,4.42,.057,gold);
    box(post,.228,.706,.391,.46,.99,ink);
    box(post,2.3,1.18,.104,3.29,.049,light,1.15,3);
  }
  box(x,3.958,.677,8.235,1.452,.906,shell);
  for(const y of [3.193,3.278,4.611,4.703]){
    box(x,y,.856,8.368,.068,.804,gold);
    if(y===4.611||y===3.278)box(x,y,1.276,8.35,.025,.02,light,1.44,1);
  }
  sign(root,x,books);
}
