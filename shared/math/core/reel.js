// Wall-clock control is kept apart from the pure, seekable mathematical animation.
import { clamp } from "./numbers.js";
export function reel(duration) {
  if(!(duration>0 && Number.isFinite(duration))) throw new RangeError("Laufzeit fehlt");
  let time=0, rate=1, stamp=null;
  function read(now) {
    if(stamp!==null) {
      time=clamp(time + Math.max(0,now-stamp)*rate/1000,0,duration);
      // A pending animation frame can carry the timestamp from just
      // before a click. Never charge this interval a second time.
      stamp=time>=duration ? null : Math.max(stamp,now);
    }
    return time;
  }
  return {
    read,
    get playing(){ return stamp!==null; },
    get rate(){return rate;},
    play(now) {
      if(time===duration) time=0;
      stamp=now;
    },
    pause(now) {read(now); stamp=null;},
    seek(t,now){
      time=clamp(t,0,duration);
      if (stamp!==null) stamp=time===duration?null:now;
    },
    speed(n,now) {
      if(!Number.isFinite(n)||n<=0) throw new RangeError("Geschwindigkeit muss positiv sein");
      read(now);rate=n;
    }
  };
}
