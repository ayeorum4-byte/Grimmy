const A=require('/tmp/ae/package/astronomy.js');
const n360=x=>((x%360)+360)%360, rad=Math.PI/180;
function formula(date,lat,lon){const t=A.MakeTime(date),g=A.SiderealTime(t),T=(date-Date.UTC(2000,0,1,12))/3.15576e12;
 const r=n360(g*15+lon)*rad,e=(23.439291-0.0130042*T)*rad,p=lat*rad;
 return {mc:n360(Math.atan2(Math.sin(r),Math.cos(r)*Math.cos(e))/rad),asc:n360(Math.atan2(Math.cos(r),-(Math.sin(r)*Math.cos(e)+Math.tan(p)*Math.sin(e)))/rad),lst:n360(g*15+lon),eps:e}}
// método independente: varre a eclíptica e acha o ponto que cruza o horizonte leste
function brute(date,lat,lon){const {lst,eps}=formula(date,lat,lon),p=lat*rad;let best=null,prev=null;
 for(let l=0;l<=360;l+=0.01){const L=l*rad,ra=Math.atan2(Math.sin(L)*Math.cos(eps),Math.cos(L)),dec=Math.asin(Math.sin(eps)*Math.sin(L));
  const H=((lst*rad-ra)+3*Math.PI)%(2*Math.PI)-Math.PI; const alt=Math.asin(Math.sin(p)*Math.sin(dec)+Math.cos(p)*Math.cos(dec)*Math.cos(H));
  if(prev!==null&&prev.alt>=0&&alt<0&&H<0) best=l; prev={alt};}
 return best}
let fails=0;
const casos=[[Date.UTC(2000,0,1,12),0,0],[Date.UTC(1990,4,15,17,30),-12.15,-44.99],[Date.UTC(1985,10,2,3,10),-23.55,-46.63],[Date.UTC(2026,11,10,8,0),38.72,-9.14],[Date.UTC(1975,6,4,22,45),-3.12,-60.02],[Date.UTC(2010,2,1,0,0),-30.03,-51.23]];
for(const [t,lat,lon] of casos){const d=new Date(t),f=formula(d,lat,lon),b=brute(d,lat,lon),dif=Math.abs(((f.asc-b+540)%360)-180);
 console.log(d.toISOString(),lat,lon,'asc',f.asc.toFixed(2),'brute',b.toFixed(2),'dif',dif.toFixed(3)); if(dif>0.05){fails++;console.log('  FALHOU')}}
// ascendente ~ Sol no nascer do sol; MC ~ Sol na passagem meridiana
const obs=new A.Observer(-12.15,-44.99,450), t0=A.MakeTime(new Date(Date.UTC(2026,11,10,0,0)));
const rise=A.SearchRiseSet(A.Body.Sun,obs,+1,t0,1), tr=A.SearchHourAngle(A.Body.Sun,obs,0,t0);
const fr=formula(rise.date,-12.15,-44.99), ft=formula(tr.time.date,-12.15,-44.99);
const sl=d=>{const t=A.MakeTime(d);return n360(A.SunPosition(t).elon)};
console.log('nascer',rise.date.toISOString(),'asc',fr.asc.toFixed(2),'sol',sl(rise.date).toFixed(2));
console.log('meridiano',tr.time.date.toISOString(),'mc',ft.mc.toFixed(2),'sol',sl(tr.time.date).toFixed(2));
const d1=Math.abs(fr.asc-sl(rise.date)), d2=Math.abs(ft.mc-sl(tr.time.date));
if(d1>1.0){fails++;console.log('FALHOU asc/sol nascer')} if(d2>0.3){fails++;console.log('FALHOU mc/sol meridiano')}
console.log(fails?'FALHAS '+fails:'ASTRO UNIT OK');
