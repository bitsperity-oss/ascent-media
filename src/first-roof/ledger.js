import { T, V, U, uniforms, functions, group, mesh, enamel, foundry, palette, random, pi, tau, shoot, soft, mix } from "../../shared/light/scene.js";
import { night, ether } from "../../shared/light/sky.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const {brass,gold,silver,iron}=palette;

// Three candidate blocks. A brass cage holds tiny transaction slips
// between layers of cobalt glass. The perforations and illuminated
// windows echo the library, a miniature city seen from the air.
function candidate(root,seed){
  const mount=group(root),core=group(mount);
  const energy=U(1),glow=U(.3),draft=U(1);
  const controls={energy,glow,draft};
  const metal=foundry(mount,enamel(`
    c*=.23+.82*energy;
    c+=vec3(.39,.149,.023)*glow*(.17+.77*metal);
  `,controls));
  const box=1.011;
  for(const a of [-1,1])for(const b of [-1,1]){
    for(let i=0;i<3;i++){
      const turn=v=>[v[i],v[(i+1)%3],v[(i+2)%3]];
      const pt=z=>turn([a*box,b*box,z]);
      metal.rod(pt(-box),pt(box),.0141,brass,.944,.173,8);
      for(const d of [-1,1]){
        metal.rod(pt(d*.783),pt(d*1.011),.029,gold,.811,.136,8);
        metal.rod(pt(d*.734),pt(d*.749),.038,gold,.814,.794,8);
        metal.rod(pt(d*.797),pt(d*.824),.043,brass,.868,.117,8);
      }
    }
    for(const z of [-box,box]){
      const x=box*a,y=box*b;
      metal.bevel(x,y,z,.139,.139,.139,brass,.944,.093);
      metal.ball(x*1.042,y*1.042,z*1.042,.057,ivoryColor(seed),.73,1.18,10);
      metal.rod([x*.665,y,z],[x,y*.665,z],.0146,gold,.77,.193,8);
      metal.rod([x*.729,y,z],[x,y*.729,z],.008,silver,.68,.266,8);
    }
  }
  metal.join();
  const slips=foundry(core,enamel(`
    float k=fract(local.y*.557+.092*draft);
    float spark=exp(-abs(k-.49)*34.);
    c*=.16+energy*.863;
    c+=vec3(.827,.291,.102)*(spark*1.41+glow*.563)*(.121+coat.y);
    c+=vec3(.055,.277,.751)*energy*pow(1.-sat(dot(eye,normal)),3.43);
  `,controls));
  const r=random(seed*1161);
  for(let i=0;i<10;i++){
    const y=(i-4.5)*.167;
    const k=1-(Math.abs(y)*.174);
    slips.box(0,y,0,1.465*k,.046,1.46*k,iron,.822,.12);
    for(let j=0;j<4;j++){
      const a=j*pi*.5;
      const d=.733*k;
      const offset=xx=>[d*Math.sin(a)+xx*Math.cos(a),y,d*Math.cos(a)-xx*Math.sin(a)];
      slips.box(...offset(0),d*2,.011,.016,brass,.91,.184,[0,a,0]);
      let start=-.66*k;
      while(start<.599*k){
        const len=Math.min(.071+.311*r(),.66*k-start);
        slips.box(...offset(start+len*.5),len,.067,.028,r()>.36?gold:"#aee8ff",.424,.17+r()*.894,[0,a,0]);
        start+=len+.035+r()*.044;
      }
    }
    if(i===9||i===0){
      const h=y+Math.sign(y)*.037;
      for(let j=0;j<9;j++){
        const w=.76*r()+.253;
        slips.box(-.514+w*.5,h,(j-4)*.123,w,.028,.083,j%3?brass:silver,.88,.57*r()+.04);
      }
      slips.ring(0,h,0,.573,.015,gold,.831,.45,[pi/2,0,0],72);
    }
  }
  slips.join();
  const glass=new T.ShaderMaterial({
    uniforms:{...uniforms,...controls},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      varying vec3 P,N,local;
      void main(){
        local=position;
        P=(modelMatrix*vec4(position,1.)).xyz;
        N=normalize(mat3(modelMatrix)*normal);
        gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
      }`,
    fragmentShader:functions+ether+`
      uniform float energy,glow,draft;
      varying vec3 P,N,local;
      void main(){
        vec3 E=normalize(cameraPosition-P);
        vec3 n=normalize(N);
        vec3 R=reflect(-E,n);
        float edge=pow(1.-sat(dot(E,n)),3.13);
        vec3 p=abs(local);
        float frame=max(min(p.y,p.x),min(p.z,max(p.x,p.y)));
        float lines=exp(-abs(frame-.922)*149.)+.625*exp(-abs(frame-.869)*196.);
        float corner=exp(-abs(min(p.z,min(p.x,p.y))-.83)*26.);
        float flare=pow(sat(dot(R,normalize(vec3(-.337,.569,.714)))),96.);
        float stripe=exp(-abs(R.y-.336)*11.)+.57*exp(-abs(R.x+.714)*27.);
        float arc=sin(.047*draft+1.44*local.y+.386*local.z+.049*local.x);
        float scan=exp(-abs(arc)*11.);
        vec3 copper=vec3(1.,.51,.086);
        vec3 cyan=vec3(.086,.467,1.);
        vec3 c=vec3(.004,.016,.056)+cyan*(.127+.37*edge)*(.611+2.64*stripe+4.8*flare);
        c+=mix(cyan,copper,.87)*(.455+glow)*(lines+.211*corner+.36*scan);
        c*=.31+.52*energy;
        c+=copper*glow*(.149+flare*1.68);
        gl_FragColor=vec4(c,1.);
      }`
  });
  mesh(mount,new RoundedBoxGeometry(2,2,2,4,.074),glass);
  return ({x,y,z,yaw,roll,tilt,size,lit,charge,k,t})=>{
    mount.visible=size>.013;
    mount.position.set(x,y,z);
    mount.rotation.set(tilt,yaw,roll);
    mount.scale.setScalar(Math.max(.001,size));
    energy.value=lit;glow.value=charge;draft.value=t*10+seed*.414;
    core.rotation.y=(1-k)*Math.sin(t*1.229+seed)*.713;
    core.scale.setScalar(.833+.167*k);
  };
}
function ivoryColor(j){return j%2?"#ffc67b":"#d0edff"}

export function ledger(root){
  const stars=night(root);
  const cases=[0,1,2].map(j=>candidate(root,j+903));
  return ({t=0,spread=2.96,scale=1,angle=.41,roll=.1,focus=.5,y=.457,arrived=0,chosen=0,flash=0,
    bright=.93,zoom=8,tilt=.43}={})=>{
    shoot([0,.31,zoom],[0,0,0],39,focus,y);
    stars({amount:.631,x:focus,y,color:"#201d54",glint:flash});
    for(let i=0;i<3;i++){
      const side=i-1,hero=side===0;
      const dist=spread*(1+1.57*chosen);
      const size=scale*(hero?1:.91*(1-chosen));
      const lit=hero?bright+.21*arrived:(.816-.663*chosen);
      const charge=hero?flash+.283*arrived:0;
      const phase=t+1.39*i;
      const pitch=Math.sin(phase*1.383)*.174;
      cases[i]({
        x:side*dist,y:hero?0:.176*Math.cos(phase*1.537),z:hero?.056:-.58,
        yaw:angle+side*1.434+pulse(phase)*(1-arrived),tilt:tilt+side*.176+pitch*(1-arrived),
        roll:roll+side*.183,size,lit,charge,k:arrived,t
      });
    }
  };
}
function pulse(a){return .653*Math.sin(1.411*a)}
