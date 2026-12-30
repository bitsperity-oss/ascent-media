import { T, V, U, uniforms, workshop, fittings, tau, camera, scene, clamp, isCalm, mix, fragment } from "./stage.js";
import { shopX, storefront } from "./shops.js";
import { behindTheatre } from "./blocks.js";

// Glazing, fanlights, a separate circuit for the eight steps and the foyer.
// At the end we can go back to precisely this doorway and take our photograph.
const brass="#be8644", enamel="#193044", edge="#8f653e", red="#73201e", marble="#515066";
const lamp="#ffda91", amber="#ff9e38", milk="#ffffda", blue="#59d3ff";

function deco(){
  return fittings(`
    float x=abs(p.x);
    float side=abs(n.x), roof=max(n.y,0.);
    float inked=1.-smoothstep(.17,.81,switchOff);
    float wallLight=(1.-smoothstep(.0,10.,abs(p.y-7.)))*inked;
    // At a grazing edge the hardware may extrapolate a normal. It should
    // never be able to turn an unlit brass channel into a light source.
    float glint=pow(clamp(dot(reflect(-view,normalize(n)),normalize(vec3(.71,.64,.455))),0.,1.),24.);
    float grain=texture2D(noise,p.xy*vec2(.048,.15)).g;
    float foot=(.07+exp(-abs(p.y-2.6)))*exp(-max(x-6.,0.)*.63);
    vec3 gold=vec3(1.,.51,.16);
    if(bulb.y<.5){
      // Warm spill from the doors, cold overhead fill on the brass, moving traffic in glass.
      c*=vec3(.11,.185,.3)*(.58+roof*.81+side*.4)+gold*(.18+wallLight*.63+foot*.68);
      c*=.77+.39*grain;
      c+=vec3(.025,.038,.057)*rim+vec3(.19,.13,.051)*glint;
      c+=gold*foot*.025;
      c+=gold*.015*wallLight;
      if (bulb.y<-.5){
        float blind=sin(p.x*11.+p.y*.32+grain*.42)*.5+.5;
        float sweep=pow(max(0.,sin(view.x*8.+p.x*.42-time*.46)),22.);
        c+=mix(vec3(.028,.039,.079),vec3(.18,.06,.021),blind)*(.36+.51*grain);
        c+=vec3(.032,.051,.056)*sweep;
      }
    }else if (bulb.y<1.5){
      // As the main breaker opens the tungsten filaments die a fraction after the neon.
      c*=.012+.988*(1.-smoothstep(.44,.89,x>8.33?shopsOff:switchOff));
    }else if (bulb.y<2.5){
      c*=.013+.987*(1.-smoothstep(.07,.38,switchOff));
    }else if (bulb.y>4.5) {
      float pool=1.-abs(fract((p.x+.04)/1.58)-.5);
      c*=vec3(1.,.79,.52)*(.48+.65*pool)*(.64+.36*grain);
    }else if (bulb.y>3.5) {
      // Stone treads. Keep the edges visible even when the name goes dark.
      float tread=exp(-abs(fract(p.z/.4)-.5)*1.48);
      float wash=.22+.79*exp(-abs(x-3.68)*.8);
      c*=mix(vec3(.1,.088,.09),vec3(.77,.46,.22),roof)*(.76+grain*.37);
      c+=gold*roof*(.068+.26*tread*wash)+gold*.044*wash;
      c*=1.-.33*step(.987,fract((p.x+.54)/1.533));
    }
    c=min(c,vec3(4.))*(1.-.11*min(1.,length(p.xz)*.03));
  `);
}

// The theatre name is a bespoke monoline alphabet, backed by brass channels.
// The same outline is still faintly visible when the switch is open.
function type(b){
  const paths=[
    [new T.EllipseCurve(0,0,.61,.931,0,tau,false).getPoints(40)],
    [[[-.56,-.92],[-.56,.92],[.025,.92],[.27,.89],[.49,.77],[.598,.52],[.59,.316],[.52,.126],[.326,.005],[.128,-.03],[-.56,-.03]],[[.05,-.03],[.66,-.92]]],
    [[[0,-.92],[0,.92]]],
    [new T.EllipseCurve(0,0,.61,.931,0,tau,false).getPoints(40)],
    [[[-.56,-.92],[-.56,.92],[.56,-.92],[.56,.92]]],
  ];
  for (const [i,letter] of paths.entries()){
    const x=[-3.49,-1.47,.05,1.53,3.54][i];
    for(const line of letter){
      let prev;
      for(const point of line){
        const [u,v]=point.isVector2?point.toArray():point;
        const pos=[x+u,6.795+v,3.641];
        if(prev){
          b.rod(prev,pos,.124,edge,.89);
          b.rod([prev[0],prev[1],3.72],[pos[0],pos[1],3.72],.085,lamp,3.3,2);
          b.rod([prev[0],prev[1],3.80],[pos[0],pos[1],3.80],.024,milk,3.86,2,6);
        }
        if(line.length<15){
          b.ball(pos[0],pos[1],pos[2],.122,edge,.87);
          b.ball(pos[0],pos[1],3.72,.083,lamp,3.1,2);
        }
        prev=pos;
      }
    }
  }
}

function sun(b){
  // Radiating art deco fan over the suspended canopy.
  for(let i=0;i<53;i++){
    const a=Math.PI*i/52, c=Math.cos(a), s=Math.sin(a);
    const r=5.1-(i%2?.56:0);
    b.rod([c*1.8,7.53+s*1.8,.14],[c*r,7.53+s*r,.14],i%4?.031:.076,brass);
    if(i%4===0)b.rod([c*2,7.53+s*2,.213],[c*r,7.53+s*r,.213],.025,amber,.83,1);
  }
  for(const [r,width] of [[5.24,.088],[5.49,.037],[4.36,.043],[2.67,.074],[1.84,.045]]){
    const point=t=>[r*Math.cos(t),7.53+r*Math.sin(t),.27];
    for(let i=0;i<54;i++)b.rod(point(i*tau/108),point((i+1)*tau/108),width,brass,1.31,0,6);
  }
  for(const side of [-1,1])for(let i=0;i<8;i++){
    const x=side*(5.72+i*.39), y=14.75-.5*i;
    b.box(x,y*.5,0,.34,y,.94,marble);
    b.box(x,y*.5,.515,.066,y,.18,i%2?edge:brass);
    b.box(x,y*.5,.619,.038,y-.36,.023,i%2?amber:blue,i%2?.63:.54,2);
    b.box(x,y,.32,.4,.12,.55,brass);
  }
  for(let i=-4;i<=4;i++) {
    const y=15.16-Math.abs(i)*.45;
    b.box(i*.56,y,.117,.37,4.7,.26,enamel);
    b.box(i*.56,y,.271,.075,4.51,.06,brass);
  }
}

function poster(root,x,name,mirror) {
  // Lithographs drawn for the two vitrines, with the same three points as the sky.
  const canvas=document.createElement("canvas");
  canvas.width=364;canvas.height=622;
  const g=canvas.getContext("2d"), fill=mirror?"#3a1936":"#11304a";
  g.fillStyle=fill;g.fillRect(0,0,364,622);
  g.strokeStyle="#f8c46a";g.lineWidth=2;
  for(const w of [11,23])g.strokeRect(w,w,364-2*w,622-2*w);
  g.save();g.translate(182,258);g.rotate(mirror?-.39:.39);
  for(let i=0;i<40;i++){
    g.rotate(tau/40);g.beginPath();g.moveTo(0,-123);
    g.lineTo(3,-47);g.lineTo(0,-20);g.lineTo(-3,-47);
    g.fillStyle=i%2?"#ec923d":"#f5e098";g.fill();
  }
  for (let i=0;i<4;i++){g.rotate(Math.PI*.5);g.beginPath();g.moveTo(0,-106);g.quadraticCurveTo(13,-6,38,0);g.lineTo(0,0);g.fillStyle="#f7e5cd";g.fill();}
  g.restore();
  g.textAlign="center";g.font="33px Fraunces,serif";g.fillText("★     ★     ★",182,103);
  g.font="600 56px Fraunces,serif";g.fillText(name,182,472);
  g.fillStyle="#deaa67";g.font="28px serif";g.fillText("·  O R I O N  ·",182,560);
  const texture=new T.CanvasTexture(canvas);
  texture.colorSpace=T.SRGBColorSpace;
  const wall=new T.Mesh(new T.PlaneGeometry(1.37,2.44), new T.MeshBasicMaterial({map:texture}));
  wall.position.set(x,3.1,.922);
  root.add(wall);
}

function portal(root,b) {
  const {box,ball,rod}=b;
  const sky=new T.Mesh(new T.PlaneGeometry(230,340),new T.ShaderMaterial({
    uniforms,
    vertexShader:`
      varying vec3 p;
      void main(){
        p=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader: fragment+`
      varying vec3 p;
      void main(){
        vec3 ray=normalize(p-cameraPosition);
        float wisp=texture2D(noise,ray.xy*vec2(.65,2.1)).g;
        float level=smoothstep(.22,.91,ray.y+.09*(wisp-.5));
        vec3 hazeColour=mix(vec3(.139,.061,.048),vec3(.036,.058,.125),switchOff);
        vec3 sky=mix(hazeColour,vec3(.005,.013,.046),level);
        gl_FragColor=vec4(sky*(.89+.15*wisp),1.);
      }`,
  }));
  sky.position.set(0,59,-69);
  root.add(sky);
  behindTheatre(root,b);
  box(0,9.28,-4.59,16.53,18.56,9.1,enamel);
  for (const [at,width] of [[17.72,16.6],[18.11,16.66],[18.56,16.98]]){
    box(0,at,.048,width,.133,.45,marble);
    box(0,at+.096,.272,width,.029,.037,brass);
  }
  box(0,9,-.105,16,19,.17,"#123957");
  box(0,6.84,1.77,14.4,3.02,3.29,"#181220");
  box(0,6.82,3.47,13.964,2.82,.118,"#2c1924");
  for (let i=-3;i<=3;i++)box(0,6.802+i*.311,3.54,12.76,.009,.017,edge,.4);
  for(const [y,color] of [[5.28,red],[5.44,brass],[8.17,brass],[8.37,red],[8.56,enamel]]){
    box(0,y,1.89,14.71,.122,3.42,color);
    box(0,y,3.634,14.57,.024,.044,y===8.56?blue:amber,.94,1);
    for(let x=-7.08;x<=7.1;x+=.241)if(y===5.44||y===8.17)ball(x,y,3.70,.049,lamp,2.58,1);
  }
  type(b);
  sun(b);
  for(const side of [-1,1]){
    for (let i=-1;i<2;i++) {
      const t=side*(5.35+.3*i);
      rod([t,6.77,3.62],[t+side*.98,6.77,3.62],.016,amber,1.04,1);
      const y=6.77+i*.265;
      rod([side*4.9,y,3.622],[side*(6.78-Math.abs(i)*.445),y,3.622],.028,amber,1.16,1);
    }
    for(let j=0;j<3;j++){
      const x=side*(6.91+j*.11);
      box(x,6.8,3.645,.021,2.45,.034,amber,1.52,1);
    }
    for(const i of [1,3,5])rod([side*6.37,13.6,0],[side*(6.4-.31*i),8.43,3.22],.052,edge);
    const x=side*5;
    box(x,3.21,.34,1.815,4.152,.97,brass);
    box(x,3.21,.853,1.77,4.12,.09,"#272036");
    box(x,3.1,.907,1.47,2.572,.022,brass,1.1);
    poster(root,x,side>0?"SOL":"LUNA",side>0);
    for(const dx of [-.8,.8])box(x+dx,3.13,.934,.027,3.49,.075,amber,1.74,3);
    // The light in private rooms stays on. It is the outdoor signs
    // and the ornamental illumination that the two neighbours offered.
    const height=side<0?22.4:18.42, centre=side*12.61;
    box(centre,height*.5,-4.662,8.78,height,9.2,side<0?"#683936":"#623d32");
    for(let i=1;i<(side<0?10:8);i++) {
      const h=4.2+i*1.97;
      box(centre,h-.94,.18,8.81,.128,.38,marble);
      for(let j=0;j<4;j++) {
        const a=side*(9.65+j*1.99);
        box(a,h,.104,1.59,1.72,.31,"#080f1d");
        const lit=(i*17+j*31+j*i+side*7)%13;
        const tint=lit===2?"#ffc17b":lit===6?"#97bed0":"#172338";
        box(a,h,.27,1.34,1.58,.04,tint,lit===6?.21:.35,3);
        box(a,h,.31,.076,1.6,.062,brass,.23);
        box(a,h+.22,.31,1.47,.069,.056,brass,.25);
        box(a,h-.835,.26,1.74,.093,.37,"#996752",.58);
      }
    }
    for(let i=0;i<3;i++)box(centre,height-i*.17,.14,9.1-i*.1,.106,.76-i*.1,marble);
    for(let i=-9;i<=9;i++)box(centre+i*.446,height-.17,.399,.27,.25,.13,edge,.57);
    storefront(root,b,side);
  }
  for(let k=-3;k<=3;k++){
    const x=k*1.13;
    box(x,3.17,.145,1.11,3.91,.37,"#191728");
    box(x,3.06,.361,1.003,2.62,.054,"#995337",1,-1);
    box(x,4.77,.361,.998,.52,.039,"#ffd999",.85,3);
    for(const sign of [-1,1]) {
      box(x+sign*.514,3.156,.41,.054,3.9,.082,brass);
      box(x+sign*.356,2.63,.466,.044,.87,.093,lamp,.74);
    }
    for(const y of [1.71,2.59,4.36,4.46,5.08])box(x,y,.411,1.03,.068,.063,brass);
    box(x,1.56,.411,1.03,.19,.09,edge);
    for(let j=0;j<4;j++)ball(x,5.17,.84+j*.67,[.083,.044,.083],milk,2.15,3);
  }
  // Lit stair nosings and handrails stay on their own circuit.
  box(0,.61,.966,11.9,1.22,1.93,marble);
  for(let i=0;i<8;i++){
    const z=1.92+i*.4,y=1.22-i*.152;
    box(0,y/2,z+.2,11.73,y,.4,"#9f9288",1,4);
    box(0,y-.045,z+.406,11.68,.026,.014,lamp,1.57,3);
  }
  for(const x of [-5.773,-3.465,3.465,5.773]){
    for(let i=0;i<=7;i++){
      const z=2.14+i*.4,y=1.22-i*.152;
      rod([x,y,z],[x,y+1,z],i===0||i===7?.049:.022,edge);
      box(x,y,z,.16,.12,.14,brass);
    }
    rod([x,2.22,2.14],[x,1.156,4.94],.059,lamp,.825);
    ball(x,1.172,4.94,.101,lamp,1.31,3);
  }
  for(const x of [-6.5,6.5]){
    const z=4.825;
    rod([x,0,z],[x,2.78,z],.086,edge);
    for(const [y,r] of [[.29,.21],[.48,.154],[2.28,.181],[2.53,.14],[2.78,.24]])
      rod([x,y-.122,z],[x,y,z],r,brass);
    ball(x,3.032,z,.294,lamp,2.61,3);
  }
}

// The pavement mirrors the whole entrance, including the surviving stair lights.
// A second, smaller view, reflected in the y=0 plane, supplies the wet stone.
function puddles(root){
  const mirror=new T.WebGLRenderTarget(640,384,{type:T.HalfFloatType});
  const lens=new T.PerspectiveCamera();
  const floor=new T.Mesh(new T.PlaneGeometry(122,98),new T.ShaderMaterial({
    uniforms:{...uniforms,glass:U(mirror.texture)},
    side:T.DoubleSide,
    vertexShader:`
      varying vec3 p;
      void main(){
        p=vec3(position.x,0.,position.y+48.);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader: fragment+`
      uniform sampler2D glass;
      uniform vec2 screen;
      varying vec3 p;
      void main(){
        vec2 st=p.xz;
        float large=texture2D(noise,st*.059).g;
        float d=texture2D(noise,st*vec2(.21,1.04)).a;
        float fine=texture2D(noise,st*.65).g;
        float gap=step(.02,fract(st.x*.68))*step(.02,fract(st.y*.94));
        vec2 uv=gl_FragCoord.xy/screen;
        uv.y=1.-uv.y;
        float puddle=smoothstep(.35,.68,large-.24*(1.-gap));
        vec2 warp=vec2(d-.5,fine-.5)*vec2(.034,.12)*(1.12-.79*puddle);
        vec3 result=vec3(0.);
        for(int i=-2;i<=2;i++){
          result+=texture2D(glass,uv+warp+float(i)*vec2(.00091,.0043)).rgb;
        }
        vec3 c=vec3(.025,.037,.061)*(.48+fine*.34);
        c+=result*.2*(.141+.405*puddle)*(.37+.77*d);
        c+=vec3(.06,.029,.006)*exp(-abs(p.z-5.)*.84);
        gl_FragColor=vec4(c*(.76+.24*gap)*(1.-.78*smoothstep(29.,56.,p.z)),1.);
      }`,
  }));
  floor.frustumCulled=false;
  root.add(floor);
  return renderer=>{
    const v=camera.getWorldDirection(V()); v.y=-v.y;
    lens.position.copy(camera.position);lens.position.y*=-1;
    lens.up.set(0,1,0);lens.lookAt(v.add(lens.position));
    lens.projectionMatrix.copy(camera.projectionMatrix);
    // The vertical lens shift is mirrored as well as the viewing direction.
    lens.projectionMatrix.elements[9]*=-1;
    lens.updateMatrixWorld();
    floor.visible=false;
    const target=renderer.getRenderTarget();
    renderer.setRenderTarget(mirror);
    renderer.clear();
    renderer.render(root,lens);
    renderer.setRenderTarget(target);
    floor.visible=true;
  };
}

export function theatre(){
  const house=new T.Group();
  scene.add(house);
  const builder=workshop(house,deco());
  portal(house,builder);
  builder.join();
  const reflect=puddles(house);
  const project=(x,y,z)=>V(x,y,z).project(camera);
  function frame({drift=0,aside=0,dim=0,detail=0,stair=0,store=0,wide=0,shops=dim},renderer){
    const a=camera.aspect, t=a<.95;
    const frontage=t?Math.max(16.28,a*mix(14.5,23,aside)):Math.max(19.2,a*13.8);
    const whole=t?33.91:Math.max(35.98,a*16);
    const counter=t?Math.max(10.42,a*14.45):Math.max(17.37,a*9.43);
    const width=mix(frontage,whole,wide)-2.5*detail;
    const x=isCalm?0:mix(-3.72,3.54,drift);
    const normal=t?.62:1.04;
    const depth=1/(2*Math.tan(normal/2));
    const y=isCalm?3.5:mix(2.65,4.14,drift);
    const target=V(0,3.76+detail*1.52,3.12);
    camera.position.set(x,y,3.27+width*depth);
    camera.near=.1; camera.far=185;
    camera.up.set(0,1,0);
    function aim(angle){
      camera.fov=360/Math.PI*Math.atan(Math.tan(angle/2)/a);
      camera.lookAt(target);
      camera.updateProjectionMatrix();camera.updateMatrixWorld();
    }
    // Compose the whole front first. Measure the sign here, before
    // travelling close enough that its cornice is above the camera.
    aim(normal);
    const last=project(0,.1,5.1);
    const crest=Math.max(project(-4.22,7.99,3.8).y,project(4.22,7.99,3.8).y);
    const base=mix(t?.61-.043*wide:.735,t?.388:.679,aside)-detail*.013;
    const step=t?base:Math.max(base,(crest-last.y)/2+.061);
    const left=project(-4.22,6.8,3.8), right=project(4.22,6.8,3.8);
    const centre=(left.x+right.x)/2;
    const offset=clamp(.464*aside,0,Math.max(0,.944-(right.x-left.x)/2));
    target.lerp(V(shopX,2.52,1.16),store);
    camera.position.lerp(V(shopX+1.42+x*.53,2.21,1.23+counter*depth),store);
    // At the question, enter the pool of light below the handrail.
    // Interpolate distance geometrically so the last metre doesn't lurch.
    const view=V(1.35,.76,3.44);
    const floor=V(-1.06+x*.63,1.97,7.53);
    const direction=camera.position.clone().sub(target);
    const far=direction.length(), near=floor.distanceTo(view);
    target.lerp(view,stair);
    direction.normalize().lerp(floor.sub(view).normalize(),stair).normalize();
    camera.position.copy(target).addScaledVector(direction,far*Math.pow(near/far,stair));
    aim(mix(normal,t?.817:1.101,stair));
    // Shift the lens rather than panning towards the margin. Keep the N
    // inside the frame and the last step above the text even on a short phone.
    const insert=Math.max(stair,store);
    camera.projectionMatrix.elements[8]=mix(centre-(t?0:offset),t?0:-.451,insert);
    camera.projectionMatrix.elements[9]=mix(last.y-(1-2*step),t?-.534:-.123,insert);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    uniforms.switchOff.value=dim;
    uniforms.shopsOff.value=shops;
    uniforms.haze.value=.63;
    reflect(renderer);
    return {gain:.88,bloom:.285};
  }
  return {house,frame};
}
