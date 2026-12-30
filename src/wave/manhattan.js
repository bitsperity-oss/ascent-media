import { T, V, camera, uniforms, scene, smooth, smoother, isCalm, mix } from "./stage.js";
import { street, route } from "./avenue.js";
import { skyline } from "./blocks.js";
import { winterSky } from "./winter.js";

const distance = [-36,-7,14,39];
const up = V(0,1,0);

// Film back and front use the same roof. In the first take the lens
// comes to rest on a nearly empty patch of orange sky. On the second
// it keeps going until the three belt stars fill the central interval.
export function manhattan(){
  const town=new T.Group();
  scene.add(town);
  const road=street(town);
  skyline(town);
  const sky=winterSky(town);
  const aim=V();
  function look(p,q,degrees,above=up) {
    camera.position.copy(p);camera.up.copy(above);
    camera.near=.23; camera.far=6100;camera.fov=degrees;
    camera.lookAt(q);
    camera.updateProjectionMatrix();camera.updateMatrixWorld();
  }
  function frame({key,k,bend=0,dim=0,eye=0}) {
    town.visible=true;
    const t=camera.aspect<.95;
    uniforms.switchOff.value=dim;
    uniforms.haze.value=.89;
    let dist=235,reveal=1,mark=0;
    const lens={bloom:.57};
    function rooftop(drift,rise,focus=0) {
      const pos=V(mix(-3.3,1.3,drift),mix(85.1,88.4,drift),mix(194,178.5,drift));
      const fov=mix(t?72:42,t?50:34,rise)-focus*(t?18:15);
      const alt=Math.asin(sky.alnilam.y);
      // The centre of the belt is a little above the centre of the page.
      const elevation=mix(t?.219:.147,alt-Math.atan(.16*Math.tan(fov*Math.PI/360)),rise);
      const azimuth=mix(-.045+.043*drift,0,rise);
      const facing=V(Math.sin(azimuth)*Math.cos(elevation),Math.sin(elevation),-Math.cos(azimuth)*Math.cos(elevation));
      look(pos,aim.copy(pos).add(facing),fov);
    }
    if(["stars","turn","cab"].includes(key)) {
      let descent=0;
      if(key==="stars"){
        dist=mix(distance[0],distance[1],k); reveal=0;
      }else if(key==="turn"){
        // Centre the bend on the verb in either language.
        dist=k<bend?mix(distance[1],4.7,k/bend):mix(4.7,distance[2],(k-bend)/(1-bend));
        reveal=smooth((k-.22)/.73);
        descent=.73*smoother((k-.09)/1.27);
      }else{
        dist=mix(distance[2],distance[3],k);
        descent=.73*smoother((.91+k*1.77)/1.27)+.27*smoother(k/.42);
      }
      if(isCalm){
        descent=key==="cab"?1:.14;
        dist=key==="stars"?distance[1]:key==="cab"?17:dist;
      }
      const {x,z}=route(dist);
      const y=142*Math.pow(.083,descent);
      const width=2*y*Math.tan((t?58:37)*Math.PI/360);
      const watch=smooth((dist-1)/18);
      const atX=mix(2.65,x,watch)-(t?.018:.05)*width*reveal;
      const atZ=z+.078*width*(1-smooth((dist+22)/26));
      const cam=V(atX-4.8*descent,y,atZ+7.8*descent+.14);
      look(cam,V(atX,0,atZ),t?58:37,V(0,0,-1));
      lens.bloom=mix(.86,.31,reveal);
      if(key==="cab")lens.veil=Math.max(isCalm?1-smooth(k/.112):0,smooth((k-.924)/.076));
      if(key==="turn"&&isCalm)lens.veil=smooth((k-.89)/.11);
    }else if(key==="up"){
      lens.veil=1-smooth(k/.13);
      rooftop(isCalm?.34:k*.51,0);
    }else if(key==="city"){
      rooftop(isCalm?.34:.51+.49*k,0);
    }else if(key==="lift"){
      const speed=isCalm?0:smoother(k);
      const height=92+speed*1790;
      const roll=isCalm?0:smooth(k);
      const z=186-roll*80;
      const pos=V(-2+53*roll,height,z);
      look(pos,V(-12,140-140*roll,mix(-400,42,roll)),mix(t?72:43,t?65:53,roll));
      uniforms.haze.value=.86-.74*roll;
      lens.bloom=.79;
    }else if(key==="back"){
      rooftop(isCalm?.37:k*.58,0);lens.bloom=.66;
    }else if(key==="three"||key==="again"){
      const rise=key==="again"?1:smoother(k/.58);
      const focus=key==="again"?.8+.2*smooth(k):.8*smooth((k-.28)/.72);
      if(isCalm){
        rooftop(.43,1,1);
        lens.veil=key==="three"?1-smooth(k/.18):0;
      }else rooftop(.58+.42*rise,rise,focus);
      mark=smooth((rise-.66)/.34);
      lens.bloom=.77;
    }
    sky.set(eye,mark);
    road(dist,reveal);
    return lens;
  }
  return {
    town, frame, sky,
    taxi(w,h){
      const p=uniforms.taxi.value.clone().project(camera);
      return {x:w*(1+p.x)/2,y:h*(1-p.y)/2};
    },
  };
}
