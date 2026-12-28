// Four bits per sample, low nibble first. An independent IMA predictor
// per recording lets the first contact play synchronously, offline.
const steps=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,
  97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,
  796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,
  4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,
  20350,22385,24623,27086,29794,32767];
const change=[-1,-1,-1,-1,2,4,6,8];
export function predictor(){
  let current=0,index=0;
  return {
    get value(){return current;},
    get scale(){return steps[index];},
    read(code){
      const size=steps[index],m=code&7;
      const d=(size>>3)+(m&1?size>>2:0)+(m&2?size>>1:0)+(m&4?size:0);
      current=Math.max(-32768,Math.min(32767,current+(code&8?-d:d)));
      index=Math.max(0,Math.min(88,index+change[m]));
      return current;
    }
  };
}

export function unpack(text){
  const packed=atob(text),values=new Float32Array(packed.length*2);
  const channel=predictor();
  for(let i=0;i<packed.length;i++){
    const byte=packed.charCodeAt(i);
    values[i*2]=channel.read(byte&15)/32768;
    values[i*2+1]=channel.read(byte>>4)/32768;
  }
  // Hard stops can click in quiet headphones. Silence the join.
  const n=values.length;
  for(let i=0;i<24;i++){
    values[i]*=i/24;
    values[n-1-i]*=i/24;
  }
  return values;
}
