/* ===================== MOTOR: hemisfério, astronomia, numerologia, arcanos ===================== */
var HEMI='sul', CFGKEY='grimorio-cfg';
function loadCfg(){try{var c=JSON.parse(localStorage.getItem(CFGKEY)||'{}'); if(c.hemi==='norte'||c.hemi==='sul') HEMI=c.hemi}catch(e){}}
function saveCfg(){try{localStorage.setItem(CFGKEY,JSON.stringify({hemi:HEMI}))}catch(e){}}

/* --- solstícios e equinócios (Meeus, Astronomical Algorithms, cap. 27); erro de poucos minutos --- */
var AS_T=[[485,324.96,1934.136],[203,337.23,32964.467],[199,342.08,20.186],[182,27.85,445267.112],[156,73.14,45036.886],[136,171.52,22518.443],[77,222.54,65928.934],[74,296.72,3034.906],[70,243.58,9037.513],[58,119.81,33718.147],[52,297.17,150.678],[50,21.02,2281.226],[45,247.54,29929.562],[44,325.15,31555.956],[29,60.93,4443.417],[18,155.12,67555.328],[17,288.79,4562.452],[16,198.04,62894.029],[14,199.76,31436.921],[12,95.39,14577.848],[12,287.11,31931.756],[12,320.81,34777.259],[9,227.73,1222.114],[8,15.45,16859.074]];
function astroDate(year,ev){
  var Y=(year-2000)/1000, j0, r=Math.PI/180;
  if(ev==='mar') j0=2451623.80984+365242.37404*Y+0.05169*Y*Y-0.00411*Y*Y*Y-0.00057*Y*Y*Y*Y;
  else if(ev==='jun') j0=2451716.56767+365241.62603*Y+0.00325*Y*Y+0.00888*Y*Y*Y-0.00030*Y*Y*Y*Y;
  else if(ev==='set') j0=2451810.21715+365242.01767*Y-0.11575*Y*Y+0.00337*Y*Y*Y+0.00078*Y*Y*Y*Y;
  else j0=2451900.05952+365242.74049*Y-0.06223*Y*Y-0.00823*Y*Y*Y+0.00032*Y*Y*Y*Y;
  var T=(j0-2451545.0)/36525, W=35999.373*T-2.47, dl=1+0.0334*Math.cos(W*r)+0.0007*Math.cos(2*W*r), S=0, i;
  for(i=0;i<AS_T.length;i++) S+=AS_T[i][0]*Math.cos((AS_T[i][1]+AS_T[i][2]*T)*r);
  var jde=j0+0.00001*S/dl;
  return new Date((jde-2440587.5)*86400000-69000); /* TT para UT: cerca de 69 s */
}
function sabaPorId(id){return SABAS_D.filter(function(s){return s.id===id})[0]}
function sabaData(s,hemi,year){
  if(s.tipo==='cruzado'){var m=s[hemi==='norte'?'N':'S']; return {data:new Date(year,m[0],m[1]),astro:false}}
  return {data:astroDate(year,s.astro[hemi==='norte'?'N':'S']),astro:true};
}
function listaSabas(hemi,year){
  return SABAS_D.map(function(s){var d=sabaData(s,hemi,year); return {id:s.id,nome:s.n,tipo:s.tipo,data:d.data,astro:d.astro}}).sort(function(a,b){return a.data-b.data});
}
function nextSabbat(d){
  var t0=new Date(d.getFullYear(),d.getMonth(),d.getDate()), best=null, y;
  for(y=d.getFullYear()-1;y<=d.getFullYear()+1;y++){
    listaSabas(HEMI,y).forEach(function(x){
      var dia=new Date(x.data.getFullYear(),x.data.getMonth(),x.data.getDate());
      if(dia>=t0&&(!best||x.data<best.data)) best={id:x.id,nome:x.nome,data:x.data,astro:x.astro,tipo:x.tipo};
    });
  }
  var dia=new Date(best.data.getFullYear(),best.data.getMonth(),best.data.getDate());
  best.dias=Math.round((dia-t0)/86400000);
  return best;
}
function sabaDoDia(m,d,y){
  y=y||new Date().getFullYear();
  var l=listaSabas(HEMI,y), i;
  for(i=0;i<l.length;i++) if(l[i].data.getMonth()===m&&l[i].data.getDate()===d) return l[i].nome;
  return null;
}
function proximaData(m,d){return new Date()}
function fmtHora(d){return d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}

/* --- numerologia pitagórica --- */
var PIT={A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,I:9,J:1,K:2,L:3,M:4,N:5,O:6,P:7,Q:8,R:9,S:1,T:2,U:3,V:4,W:5,X:6,Y:7,Z:8};
var MESTRES=[11,22,33];
function digitosSoma(n){var s=0; String(n).split('').forEach(function(c){s+=+c}); return s}
/* reduz n a um dígito; se mestres, para em 11, 22 ou 33. Devolve {v, passos[], mestre} */
function reduz(n,mestres){
  var passos=[], v=n, mestre=false;
  if(v<=9) return {v:v,passos:[String(n)],mestre:false};
  while(v>9){
    if(mestres&&MESTRES.indexOf(v)>-1){passos.push(v+' é número mestre e não se reduz'); mestre=true; return {v:v,passos:passos,mestre:true}}
    var ds=String(v).split(''), s=digitosSoma(v);
    passos.push(v+' → '+ds.join('+')+' = '+s);
    v=s;
  }
  return {v:v,passos:passos,mestre:mestre};
}
function reduzTxt(r){return r.passos.join('; ')}
function nomeLimpo(s){return norm(s).replace(/[^a-z\s]/g,' ').replace(/\s+/g,' ').trim().toUpperCase()}
function somaLetras(nome,filtro){
  var palavras=nomeLimpo(nome).split(' ').filter(Boolean), total=0, linhas=[];
  palavras.forEach(function(p){
    var vs=[], sub=0, i, c;
    for(i=0;i<p.length;i++){
      c=p.charAt(i);
      var vogal='AEIOU'.indexOf(c)>-1;
      if(filtro==='v'&&!vogal) continue;
      if(filtro==='c'&&vogal) continue;
      vs.push(c+'='+PIT[c]); sub+=PIT[c];
    }
    if(vs.length){linhas.push(p+': '+vs.join(' + ')+' = '+sub); total+=sub}
  });
  return {total:total,linhas:linhas};
}
function numDeNome(nome,filtro){
  var s=somaLetras(nome,filtro), r=reduz(s.total,true);
  return {v:r.v,mestre:r.mestre,total:s.total,passos:s.linhas.concat(['Soma total: '+s.total].concat(r.total===undefined?r.passos:r.passos))};
}
function parseNasc(str){
  var p=String(str).split('-'); if(p.length!==3) return null;
  var y=+p[0], m=+p[1], d=+p[2];
  if(!y||!m||!d||m<1||m>12||d<1||d>31) return null;
  var t=new Date(y,m-1,d); if(t.getFullYear()!==y||t.getMonth()!==m-1||t.getDate()!==d) return null;
  return {y:y,m:m,d:d};
}
function umDigito(n){return reduz(n,false)}
function numerologia(nome,nasc,hoje){
  var b=parseNasc(nasc); if(!b||!nomeLimpo(nome)) return null;
  hoje=hoje||new Date();
  var R={};
  /* caminho de vida */
  var rd=reduz(b.d,true), rm=reduz(b.m,true), ry=reduz(digitosSoma(b.y),true);
  var soma=rd.v+rm.v+ry.v, cv=reduz(soma,true);
  R.caminho={v:cv.v,mestre:cv.mestre,passos:['Dia '+b.d+': '+reduzTxt(rd),'Mês '+b.m+': '+reduzTxt(rm),'Ano '+b.y+': '+String(b.y).split('').join('+')+' = '+digitosSoma(b.y)+(digitosSoma(b.y)>9?'; '+reduzTxt(ry):''),
    'Soma: '+rd.v+' + '+rm.v+' + '+ry.v+' = '+soma].concat(soma>9?[reduzTxt(cv)]:[])};
  R.expressao=numDeNome(nome,null);
  R.alma=numDeNome(nome,'v');
  R.personalidade=numDeNome(nome,'c');
  var dia=reduz(b.d,true);
  R.dia={v:dia.v,mestre:dia.mestre,passos:['Dia de nascimento: '+b.d].concat(b.d>9?[reduzTxt(dia)]:[])};
  var mat=reduz(R.caminho.v+R.expressao.v,true);
  R.maturidade={v:mat.v,mestre:mat.mestre,passos:['Caminho de Vida '+R.caminho.v+' + Expressão '+R.expressao.v+' = '+(R.caminho.v+R.expressao.v)].concat((R.caminho.v+R.expressao.v)>9?[reduzTxt(mat)]:[])};
  R.nasc=b;
  /* ciclos pessoais */
  R.pessoal=function(ano,mes,diaMes){
    var out={};
    var s1=digitosSoma(b.d)+digitosSoma(b.m)+digitosSoma(ano), py=umDigito(s1), passa=py.passos.some(function(x){return /^(11|22|33) →/.test(x)});
    out.ano={v:py.v,passos:['Dia '+b.d+' + mês '+b.m+' + ano '+ano+': '+digitosSoma(b.d)+' + '+digitosSoma(b.m)+' + '+digitosSoma(ano)+' = '+s1].concat(s1>9?[reduzTxt(py)]:[]),nota:passa?'Passa por número mestre; no ciclo pessoal usamos o dígito reduzido.':''};
    if(mes){
      var s2=py.v+mes, pm=umDigito(s2);
      out.mes={v:pm.v,passos:['Ano pessoal '+py.v+' + mês '+mes+' = '+s2].concat(s2>9?[reduzTxt(pm)]:[])};
      if(diaMes){
        var s3=pm.v+diaMes, pd=umDigito(s3);
        out.dia={v:pd.v,passos:['Mês pessoal '+pm.v+' + dia '+diaMes+' = '+s3].concat(s3>9?[reduzTxt(pd)]:[])};
      }
    }
    return out;
  };
  /* ciclos de vida, pináculos e desafios */
  var lp1=umDigito(R.caminho.v).v, fim1=36-lp1;
  R.idade=function(h){var a=h.getFullYear()-b.y; if(h.getMonth()+1<b.m||(h.getMonth()+1===b.m&&h.getDate()<b.d)) a--; return a};
  R.fim1=fim1;
  R.ciclos=[{v:rm.v,de:0,ate:fim1,base:'mês '+b.m},{v:rd.v,de:fim1,ate:fim1+27,base:'dia '+b.d},{v:ry.v,de:fim1+27,ate:null,base:'ano '+b.y}];
  var p1=reduz(rm.v+rd.v,true), p2=reduz(rd.v+ry.v,true), p3=reduz(p1.v+p2.v,true), p4=reduz(rm.v+ry.v,true);
  R.pinaculos=[
    {v:p1.v,de:0,ate:fim1,calc:'mês '+rm.v+' + dia '+rd.v+' = '+(rm.v+rd.v)+(rm.v+rd.v>9?' → '+p1.v:'')},
    {v:p2.v,de:fim1+1,ate:fim1+9,calc:'dia '+rd.v+' + ano '+ry.v+' = '+(rd.v+ry.v)+(rd.v+ry.v>9?' → '+p2.v:'')},
    {v:p3.v,de:fim1+10,ate:fim1+18,calc:'1º pináculo '+p1.v+' + 2º '+p2.v+' = '+(p1.v+p2.v)+(p1.v+p2.v>9?' → '+p3.v:'')},
    {v:p4.v,de:fim1+19,ate:null,calc:'mês '+rm.v+' + ano '+ry.v+' = '+(rm.v+ry.v)+(rm.v+ry.v>9?' → '+p4.v:'')}];
  var m1=umDigito(b.m).v, d1=umDigito(b.d).v, y1=umDigito(digitosSoma(b.y)).v;
  var c1=Math.abs(m1-d1), c2=Math.abs(d1-y1), c3=Math.abs(c1-c2), c4=Math.abs(m1-y1);
  R.desafios=[
    {v:c1,de:0,ate:fim1,calc:'|mês '+m1+' − dia '+d1+'|'},
    {v:c2,de:fim1+1,ate:fim1+9,calc:'|dia '+d1+' − ano '+y1+'|'},
    {v:c3,de:fim1+10,ate:fim1+18,calc:'|1º desafio '+c1+' − 2º '+c2+'|'},
    {v:c4,de:fim1+19,ate:null,calc:'|mês '+m1+' − ano '+y1+'|'}];
  return R;
}
function faixaAtual(lista,idade){
  var i, ult=-1;
  for(i=0;i<lista.length;i++){ if(idade>=lista[i].de&&(lista[i].ate==null||idade<=lista[i].ate)) return i; if(idade>=lista[i].de) ult=i }
  return ult;
}

/* --- Arcanos --- */
function arcanoValor(soma){var v=soma, p=[String(soma)]; while(v>22){var s=digitosSoma(v); p.push(v+' → '+String(v).split('').join('+')+' = '+s); v=s} return {v:v,passos:p}}
function arcanoIdx(v){return v===22?0:v}
function arcanoPessoal(nasc){
  var b=parseNasc(nasc); if(!b) return null;
  var s=digitosSoma(b.d)+digitosSoma(b.m)+digitosSoma(b.y), r=arcanoValor(s);
  return {num:r.v,idx:arcanoIdx(r.v),passos:['Dia '+b.d+': '+digitosSoma(b.d)+'; mês '+b.m+': '+digitosSoma(b.m)+'; ano '+b.y+': '+digitosSoma(b.y),'Soma: '+digitosSoma(b.d)+' + '+digitosSoma(b.m)+' + '+digitosSoma(b.y)+' = '+s].concat(s>22?r.passos.slice(0,-0||undefined).slice(1):[])};
}
function arcanoAnual(nasc,ano){
  var b=parseNasc(nasc); if(!b) return null;
  var s=digitosSoma(b.d)+digitosSoma(b.m)+digitosSoma(ano), r=arcanoValor(s);
  return {num:r.v,idx:arcanoIdx(r.v),ano:ano,passos:['Dia '+b.d+': '+digitosSoma(b.d)+'; mês '+b.m+': '+digitosSoma(b.m)+'; ano '+ano+': '+digitosSoma(ano),'Soma: '+digitosSoma(b.d)+' + '+digitosSoma(b.m)+' + '+digitosSoma(ano)+' = '+s].concat(s>22?r.passos.slice(1):[]),
    de:new Date(ano,b.m-1,b.d), ate:new Date(ano+1,b.m-1,b.d-1)};
}
/* ano anual vigente: antes do aniversário, vale o arcano do ano anterior */
function anoAnualVigente(nasc,hoje){
  var b=parseNasc(nasc); hoje=hoje||new Date();
  var ja=hoje.getMonth()+1>b.m||(hoje.getMonth()+1===b.m&&hoje.getDate()>=b.d);
  return ja?hoje.getFullYear():hoje.getFullYear()-1;
}
