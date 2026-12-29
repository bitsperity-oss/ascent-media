// Every pluck of the film in absolute seconds: the time and the lengths in centimetres.
export const plucks=[
  [4.5,90],[11.5,45],[16.5,90],[17.6,45],[19.4,90,45],[25.5,53],[27.2,90,53],[34.5,60],[36.6,90,60],
  [40.5,90],[41.3,60],[42.1,45],[43,90,60,45],[61,40],[72,80],
  [78,90],[78.6,60],[79.2,45],[79.8,60],[80.4,80],[81,60],[81.6,45],[82.4,80],[83.2,90],[84.4,90,60,45],
  [89.5,90],[90.6,45],[92.4,90,60,45]];
// The whole string sounds an octave below the single plucked sample.
export const pitch=cm=>+(.5*90/cm).toFixed(4);
