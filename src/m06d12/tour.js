import {variationsTour} from "../../tools/math/variations-tour.js";

const r=(op,amount,unit="metres")=>({op,amount,unit});
const sheets=[
  [r("times","6/16"),r("minus","0,25"),r("over","1½","copies"),r("plus","1 1/4"),r("over","3/2")],
  [r("over","2,5"),r("times","5/18"),r("plus","7/6"),r("over","5/2","copies"),r("minus","1/2")],
  [r("minus","1/8"),r("over","1 3/4","copies"),r("over","1,5"),r("times","27/50"),r("plus","1")]
];

export default context=>variationsTour(context,{
  sheets,key:"amount",wrong:r("minus","1/4","copies"),correction:r("times","3/8"),edit:"3/9",
  other:6,second:sheets[1][1],expected:{0:/3\/8 m/,2:/3\/2 Musterlängen/,4:/3\/2 m/,14:/1 m/}
});
