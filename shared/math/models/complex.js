import { rational } from "./triple.js";

// Exact arithmetic in Q(i) for the worked examples. Coordinates only
// become floats at the boundary with the drawing and angle routines.
export const complex=(x,y=0)=>x instanceof Gaussian?x:new Gaussian(x,y);
class Gaussian {
  constructor(x,y){
    this.re=rational(x);
    this.im=rational(y);
    Object.freeze(this);
  }
  get norm2(){return this.re.mul(this.re).add(this.im.mul(this.im));}
  get zero(){return this.re.n===0n&&this.im.n===0n;}
  get point(){return [this.re.number(),this.im.number()];}
  get modulus(){return Math.hypot(...this.point);}
  get angle(){return this.zero?null:Math.atan2(this.im.number(),this.re.number());}
  equals(value){
    const w=complex(value);
    return this.re.equals(w.re)&&this.im.equals(w.im);
  }
  add(value){
    const w=complex(value);
    return complex(this.re.add(w.re),this.im.add(w.im));
  }
  sub(value){
    const w=complex(value);
    return complex(this.re.sub(w.re),this.im.sub(w.im));
  }
  mul(value){
    const w=complex(value);
    return complex(this.re.mul(w.re).sub(this.im.mul(w.im)),this.re.mul(w.im).add(this.im.mul(w.re)));
  }
  conj(){return complex(this.re,this.im.mul(-1));}
  div(value){
    const w=complex(value),q=w.norm2;
    if(!q.n)throw RangeError("Division durch null ist nicht definiert.");
    const z=this.mul(w.conj());
    return complex(z.re.div(q),z.im.div(q));
  }
  pow(n){
    if(!Number.isSafeInteger(n)||Math.abs(n)>4096)throw RangeError("Ganze Potenz bis Betrag 4096 erwartet.");
    if(this.zero&&n<=0)throw RangeError("Hier braucht null einen positiven Exponenten.");
    let z=n<0?complex(1).div(this):this,result=complex(1);
    for(let k=Math.abs(n);k;k=Math.floor(k/2)){
      if(k%2)result=result.mul(z);
      if(k>=2)z=z.mul(z);
    }
    return result;
  }
}
