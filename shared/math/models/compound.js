// n equal periods, each with a fresh base. The progression has exactly
// n+1 observations. Do not silently interpret an unfinished period as one.
export function compoundYear(n,rate=1,initial=1){
  if(!Number.isSafeInteger(n)||n<1||![initial,rate].every(Number.isFinite)||initial<=0||rate<=-n)
    throw RangeError("Anfangshöhe, Rate und Anzahl der Schritte prüfen");
  const part=rate/n,logStep=Math.log1p(part);
  function at(k){
    if(!Number.isSafeInteger(k)||k<0||k>n)throw RangeError("Nur vollständige Abschnitte im Jahr");
    const value=initial*Math.exp(k*logStep);
    if(!(value>0&&Number.isFinite(value)))throw RangeError("Zahlenbereich des Modells überschritten");
    return {k,t:k/n,value,next:k<n?value*part:null};
  }
  return {n,initial,part,at,final:at(n).value};
}

// For nominal rate one, a_n and b_n bound e strictly. Return outward
// rounded decimals. Avoid a floating point power before rounding when
// the result itself is the assessed object.
export function yearDigits(n,places=4){
  if(!Number.isSafeInteger(n)||n<1||n>50000||!Number.isSafeInteger(places)||places<0||places>24)
    throw RangeError("Teilung oder Anzahl der Nachkommastellen prüfen");
  const m=BigInt(n),p=(m+1n)**m*10n**BigInt(places),q=m**m;
  const show=z=>{
    if(!places)return String(z);
    const s=String(z).padStart(places+1,"0");
    return s.slice(0,-places)+","+s.slice(-places);
  };
  return {rounded:show((2n*p+q)/(2n*q)),lower:show(p/q),upper:show((p*(m+1n)+q*m-1n)/(q*m))};
}
