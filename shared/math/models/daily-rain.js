import { catchment } from "./catchment.js";
import { Fraction } from "../core/numbers.js";

const amount=x=>x instanceof Fraction?x:Fraction.decimal(x);
const zero=amount(0);
const lower=(a,b)=>a.sub(b).n<0n?a:b;

// One watering round and one rainfall per day. Loss happens on the way
// to the tank, overflow at its rim. Unmet demand is reported on the day
// it occurs and is never quietly paid back by the next rain.
export function dailyRain({area,initial=0,capacity,loss=0},weather){
  const limit=amount(capacity),start=amount(initial);
  if(!weather.length||limit.n<=0n||amount(area).n<=0n||start.n<0n||start.sub(limit).n>0n)
    throw RangeError("Messfläche, Anfangsvorrat, Speicher und Tage prüfen");
  const days=[],events=[];
  let stored=start;
  for(const {depth,demand,before=false} of weather){
    const need=amount(demand),enter=stored;
    if(need.n<0n||typeof before!=="boolean")throw RangeError("Bedarf oder Gießzeit prüfen");
    let served,missing,rain;
    function water(){
      served=lower(stored,need);
      missing=need.sub(served);
      const end=stored.sub(served);
      events.push({type:"water",start:stored,request:need,end,missing});
      stored=end;
    }
    function collect(){
      rain=catchment({area,depth,loss,initial:stored,capacity:limit});
      events.push({type:"rain",start:stored,request:rain.inlet,
        end:rain.available,overflow:rain.overflow});
      stored=rain.available;
    }
    const offset=events.length;
    if(before){water();collect();}else{collect();water();}
    days.push({...rain,enter,need,served,missing,before,end:stored,
      depth:amount(depth),events:events.slice(offset)});
  }
  const total=key=>days.reduce((a,d)=>a.add(d[key]),zero);
  return {days,events,initial:start,capacity:limit,end:stored,
    gross:total("gross"),lost:total("lost"),inlet:total("inlet"),overflow:total("overflow"),
    need:total("need"),served:total("served"),missing:total("missing")};
}

// A drawing uses a fraction of an event. Water only reaches the rim
// after the available space has been filled, including in intermediate frames.
export function eventLevel(event,capacity,t){
  if(!(t>=0&&t<=1&&Number.isFinite(t)))throw RangeError("Zeitpunkt außerhalb des Abschnitts");
  const load=event.start.number(),step=t*event.request.number();
  const raw=event.type==="rain"?load+step:load-step;
  const max=capacity.number();
  return {litres:Math.min(max,Math.max(0,raw)),overflow:Math.max(0,raw-max),
    missing:Math.max(0,-raw)};
}
