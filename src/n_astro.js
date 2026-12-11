/* ===================== Astrologia: motor, campos de nascimento, mapa, signos, céu de hoje ===================== */
function norm360(x){x=x%360; return x<0?x+360:x}
var CORPO_AE={sol:'Sun',lua:'Moon',mer:'Mercury',ven:'Venus',mar:'Mars',jup:'Jupiter',sat:'Saturn',ura:'Uranus',net:'Neptune',plu:'Pluto'};
var FE0E='︎';
function gl(s){return s+FE0E}
function lonCorpo(id,date){
  if(id==='nod'){var T=(date.getTime()-Date.UTC(2000,0,1,12))/3.15576e12; return norm360(125.04452-1934.136261*T)}
  var t=Astronomy.MakeTime(date), R=Astronomy.Rotation_EQJ_ECT(t);
  var v=Astronomy.GeoVector(Astronomy.Body[CORPO_AE[id]],t,true);
  return norm360(Astronomy.SphereFromVector(Astronomy.RotateVector(R,v)).lon);
}
function eRetro(id,date){
  if(id==='nod') return true;
  if(id==='sol'||id==='lua') return false;
  var a=lonCorpo(id,new Date(date.getTime()-43200000)), b=lonCorpo(id,new Date(date.getTime()+43200000)), d=b-a;
  if(d>180) d-=360; if(d<-180) d+=360;
  return d<0;
}
function posSigno(lon){
  var i=Math.floor(lon/30)%12, g=lon-Math.floor(lon/30)*30, gr=Math.floor(g), mi=Math.floor((g-gr)*60);
  return {i:i,signo:SIGNOS[i],grau:gr,min:mi,txt:gr+'°'+(mi<10?'0':'')+mi+'′ '+SIGNOS[i].n};
}
function angulosMapa(date,lat,lon){
  var t=Astronomy.MakeTime(date), gast=Astronomy.SiderealTime(t), T=(date.getTime()-Date.UTC(2000,0,1,12))/3.15576e12;
  var ramc=norm360(gast*15+lon)*Math.PI/180, eps=(23.439291-0.0130042*T)*Math.PI/180, phi=lat*Math.PI/180;
  var mc=Math.atan2(Math.sin(ramc),Math.cos(ramc)*Math.cos(eps))*180/Math.PI;
  var asc=Math.atan2(Math.cos(ramc),-(Math.sin(ramc)*Math.cos(eps)+Math.tan(phi)*Math.sin(eps)))*180/Math.PI;
  return {asc:norm360(asc),mc:norm360(mc)};
}
function offsetTz(tz,y,m,d,hh,mm){
  var f=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'});
  function off(u){var q={}; f.formatToParts(new Date(u)).forEach(function(x){q[x.type]=+x.value}); return (Date.UTC(q.year,q.month-1,q.day,q.hour,q.minute,q.second)-Math.floor(u/1000)*1000)/60000}
  var g=Date.UTC(y,m-1,d,hh,mm), o1=off(g); return off(g-o1*60000);
}
function fusoMin(p,n,hh,mm){
  if(p.tz){try{return offsetTz(p.tz,n.y,n.m,n.d,hh,mm)}catch(e){}}
  return ((p.fuso==null||p.fuso===''?-3:+p.fuso)+(p.verao?1:0))*60;
}
function dataNascUTC(p,horaPadrao){
  var n=parseNasc(p.nasc); if(!n) return null;
  var hh=12, mm=0;
  if(horaPadrao!=null){hh=horaPadrao[0]; mm=horaPadrao[1]}
  else if(p.hora){var q=p.hora.split(':'); hh=+q[0]; mm=+q[1]}
  return new Date(Date.UTC(n.y,n.m-1,n.d,hh,mm)-fusoMin(p,n,hh,mm)*60000);
}
function descFuso(p){
  var n=parseNasc(p.nasc); if(!n||!p.hora) return '';
  var q=p.hora.split(':'), m=fusoMin(p,n,+q[0],+q[1]), h=m/60;
  return 'UTC'+(h<0?'-':'+')+Math.abs(h).toString().replace('.',',')+(p.tz?' (automático'+(m!==offsetBase(p)?', com horário de verão':'')+')':(p.verao?' (com horário de verão marcado)':''));
}
function offsetBase(p){ /* fuso padrão do lugar, sem horário de verão: o menor offset do ano do nascimento */
  var n=parseNasc(p.nasc), a=offsetTz(p.tz,n.y,1,15,12,0), b=offsetTz(p.tz,n.y,7,15,12,0); return Math.min(a,b);
}
function temHoraLocal(p){return !!(p.hora&&p.lat!=null&&p.lat!==''&&p.lon!=null&&p.lon!==''&&isFinite(+p.lat)&&isFinite(+p.lon))}
function aspectosDe(pls){
  var out=[], i, j, k;
  for(i=0;i<pls.length;i++) for(j=i+1;j<pls.length;j++){
    if(pls[i].id==='nod'||pls[j].id==='nod') continue;
    var d=Math.abs(pls[i].lon-pls[j].lon); if(d>180) d=360-d;
    var lum=(pls[i].id==='sol'||pls[i].id==='lua'||pls[j].id==='sol'||pls[j].id==='lua')?1:0;
    for(k=0;k<ASPECTOS.length;k++){
      var a=ASPECTOS[k], orb=a.orb+lum, dif=Math.abs(d-a.ang);
      if(dif<=orb){out.push({a:a,p1:pls[i],p2:pls[j],orb:dif}); break}
    }
  }
  return out.sort(function(x,y){return x.orb-y.orb});
}
function mapaAstral(p,sys){
  var date=dataNascUTC(p); if(!date) return null;
  var hora=temHoraLocal(p), pls=[];
  PLANETAS.forEach(function(pl){
    var lon=lonCorpo(pl.id,date); pls.push({id:pl.id,def:pl,lon:lon,pos:posSigno(lon),retro:eRetro(pl.id,date),casa:null});
  });
  var m={date:date,hora:hora,planetas:pls,sys:sys||'inteiras',asc:null,mc:null,cusps:null,luaFaixa:null};
  if(hora){
    var ang=angulosMapa(date,+p.lat,+p.lon); m.asc=ang.asc; m.mc=ang.mc;
    var base=m.sys==='iguais'?ang.asc:Math.floor(ang.asc/30)*30; m.cusps=[];
    for(var i=0;i<12;i++) m.cusps.push(norm360(base+30*i));
    pls.forEach(function(x){x.casa=Math.floor(norm360(x.lon-base)/30)+1});
    m.ascPos=posSigno(m.asc); m.mcPos=posSigno(m.mc);
  }else{
    var a=lonCorpo('lua',dataNascUTC(p,[0,0])), b=lonCorpo('lua',dataNascUTC(p,[23,59]));
    if(Math.floor(a/30)!==Math.floor(b/30)) m.luaFaixa=[posSigno(a).signo.n,posSigno(b).signo.n];
  }
  m.aspectos=aspectosDe(pls);
  var el={Fogo:0,Terra:0,Ar:0,Água:0}, md={Cardinal:0,Fixo:0,Mutável:0};
  pls.forEach(function(x){if(x.id!=='nod'){el[x.pos.signo.el]++; md[x.pos.signo.mod]++}});
  m.el=el; m.mod=md;
  return m;
}
function leituraPlaneta(x){
  var s=x.pos.signo, pl=x.def, t=[];
  t.push(pl.n+' em '+s.n+': o tema de '+pl.n+' ('+pl.tema+') tem um estilo '+s.estilo+'.');
  if(x.casa){var c=CASAS[x.casa-1]; t.push('Na casa '+c.n+' ('+c.t+'), isso aparece '+c.a+'.')}
  t.push('Pelo lado bom: '+s.luz.charAt(0).toLowerCase()+s.luz.slice(1)+' Pelo lado difícil: '+s.som.charAt(0).toLowerCase()+s.som.slice(1));
  if(x.retro&&x.id!=='nod') t.push('Retrógrado: na leitura tradicional, esse tema costuma ir mais pra dentro e pedir revisão antes de ação.');
  if(pl.geracional) t.push('Planeta lento: ele fica anos no mesmo signo, então marca a sua geração mais do que você sozinha. A casa é o que o individualiza.');
  return t.join(' ');
}

/* ---------- campos de nascimento (hora, cidade, fuso) ---------- */
function natalMonta(p){
  var box=$('pfNatal'+p); if(!box||box.firstChild) return;
  var busca=el('input',{type:'text',id:'nBusca'+p,autocomplete:'off',placeholder:'Digite o nome da cidade (ex.: Barreiras)','aria-label':'Cidade de nascimento'});
  var res=el('ul',{class:'cid-res',id:'nRes'+p,role:'listbox'}), tz=el('input',{type:'hidden',id:'nTz'+p});
  function fechar(){res.replaceChildren()}
  function aplicaAuto(){var on=$('nAuto'+p).checked; $('nFuso'+p).disabled=on; $('nVerao'+p).disabled=on}
  busca.addEventListener('input',function(){
    tz.value=''; $('nAuto'+p).checked=false; aplicaAuto(); fechar();
    var q=norm(busca.value).trim(); if(q.length<2) return;
    var out=[], i, c;
    for(i=0;i<MUN.length&&out.length<8;i++){c=MUN[i]; if(norm(c[0]).indexOf(q)===0) out.push(c)}
    for(i=0;i<MUN.length&&out.length<8;i++){c=MUN[i]; if(norm(c[0]).indexOf(q)>0) out.push(c)}
    out.forEach(function(c){
      res.append(el('li',null,el('button',{type:'button',class:'link',role:'option',onclick:function(){
        busca.value=c[0]+' ('+c[1]+')'; $('nLat'+p).value=c[2]; $('nLon'+p).value=c[3]; tz.value=MUN_TZ[c[4]]; $('nAuto'+p).checked=true; aplicaAuto(); fechar();
      }},c[0]+' ('+c[1]+')')));
    });
    if(!out.length) res.append(el('li',{class:'fine',text:'Cidade não encontrada. Digite as coordenadas abaixo.'}));
  });
  box.append(
    el('details',{class:'mini-d'},el('summary',{text:'Mapa astral: hora e local de nascimento (opcional)'}),
      el('p',{class:'fine',text:'Sem hora e cidade o app calcula os planetas nos signos, mas não o ascendente nem as casas. Hora e local são dados pessoais: só ficam neste navegador.'}),
      el('div',{class:'grid2'},
        el('label',{class:'field',for:'nHora'+p},el('span',{class:'label',text:'Hora de nascimento'}),el('input',{type:'time',id:'nHora'+p})),
        el('label',{class:'field wide',for:'nBusca'+p},el('span',{class:'label',text:'Cidade (todos os municípios do Brasil)'}),busca,tz,res),
        el('label',{class:'field',for:'nLat'+p},el('span',{class:'label',text:'Latitude (sul é negativo)'}),el('input',{type:'number',id:'nLat'+p,step:'any',min:'-90',max:'90',inputmode:'decimal'})),
        el('label',{class:'field',for:'nLon'+p},el('span',{class:'label',text:'Longitude (oeste é negativo)'}),el('input',{type:'number',id:'nLon'+p,step:'any',min:'-180',max:'180',inputmode:'decimal'}))),
      el('label',{class:'c-consent'},el('input',{type:'checkbox',id:'nAuto'+p,onchange:aplicaAuto}),el('span',{text:'Calcular o fuso e o horário de verão automaticamente pela cidade e pela data'})),
      el('div',{class:'grid2'},
        el('label',{class:'field',for:'nFuso'+p},el('span',{class:'label',text:'Fuso manual (UTC)'}),el('input',{type:'number',id:'nFuso'+p,step:'0.5',min:'-12',max:'14',value:'-3',inputmode:'decimal'}))),
      el('label',{class:'c-consent'},el('input',{type:'checkbox',id:'nVerao'+p}),el('span',{text:'Naquele dia valia horário de verão (soma 1 hora ao fuso manual)'})),
      el('p',{class:'fine',text:FUSO_NOTA})));
}
function natalLer(p){
  var hora=$('nHora'+p).value, lat=$('nLat'+p).value, lon=$('nLon'+p).value, fuso=$('nFuso'+p).value, cid=$('nBusca'+p).value.trim(), tz=$('nTz'+p).value;
  var out={hora:'',cidade:'',lat:'',lon:'',fuso:-3,verao:false,tz:''};
  if(fuso!==''&&isFinite(+fuso)) out.fuso=Math.max(-12,Math.min(14,+fuso));
  out.verao=$('nVerao'+p).checked;
  if(lat!==''&&lon!==''&&isFinite(+lat)&&isFinite(+lon)){
    if(Math.abs(+lat)>90||Math.abs(+lon)>180) return {erro:'Latitude vai de -90 a 90 e longitude de -180 a 180.'};
    out.lat=+lat; out.lon=+lon;
  }else if(lat!==''||lon!==''){return {erro:'Preencha latitude e longitude, ou escolha uma cidade.'}}
  out.cidade=cid;
  if($('nAuto'+p).checked){
    if(!tz) return {erro:'O fuso automático precisa de uma cidade escolhida na lista. Escolha a cidade ou desmarque o automático.'};
    out.tz=tz;
  }
  if(hora){
    if(out.lat===''){return {erro:'Pra usar a hora de nascimento, escolha a cidade ou informe as coordenadas.'}}
    out.hora=hora;
  }
  return out;
}
function natalPreencher(p,perfil){
  natalMonta(p);
  $('nHora'+p).value=perfil.hora||''; $('nFuso'+p).value=perfil.fuso==null?-3:perfil.fuso;
  $('nLat'+p).value=perfil.lat==null?'':perfil.lat; $('nLon'+p).value=perfil.lon==null?'':perfil.lon; $('nVerao'+p).checked=!!perfil.verao;
  $('nBusca'+p).value=perfil.cidade||''; $('nTz'+p).value=perfil.tz||''; $('nAuto'+p).checked=!!perfil.tz;
  $('nFuso'+p).disabled=!!perfil.tz; $('nVerao'+p).disabled=!!perfil.tz; $('nRes'+p).replaceChildren();
}
function natalLimpar(p){natalMonta(p); natalPreencher(p,{})}

/* ---------- roda do mapa (SVG) ---------- */
var SVGNS='http://www.w3.org/2000/svg';
function sv(tag,attrs,txt){var e=document.createElementNS(SVGNS,tag); for(var k in attrs) e.setAttribute(k,attrs[k]); if(txt!=null) e.textContent=txt; return e}
function arcoPath(cx,cy,r1,r2,a1,a2){
  function pt(r,a){var t=a*Math.PI/180; return [cx+r*Math.cos(t), cy-r*Math.sin(t)]}
  var p1=pt(r2,a1), p2=pt(r2,a2), p3=pt(r1,a2), p4=pt(r1,a1);
  return 'M'+p1[0].toFixed(2)+' '+p1[1].toFixed(2)+'A'+r2+' '+r2+' 0 0 0 '+p2[0].toFixed(2)+' '+p2[1].toFixed(2)+'L'+p3[0].toFixed(2)+' '+p3[1].toFixed(2)+'A'+r1+' '+r1+' 0 0 1 '+p4[0].toFixed(2)+' '+p4[1].toFixed(2)+'Z';
}
function rodaMapa(m){
  var cx=200, cy=200, ref=m.asc!=null?m.asc:0, svg=sv('svg',{viewBox:'0 0 400 400',role:'img','aria-label':'Roda do mapa astral'});
  function ang(lon){return 180+(lon-ref)}
  function xy(r,lon){var t=ang(lon)*Math.PI/180; return [cx+r*Math.cos(t), cy-r*Math.sin(t)]}
  var i;
  for(i=0;i<12;i++){
    var a1=ang(i*30), a2=ang(i*30+30), s=SIGNOS[i];
    svg.append(sv('path',{d:arcoPath(cx,cy,150,190,a2,a1),class:'mp-s el-'+s.el.toLowerCase().replace('á','a')}));
    var mid=xy(170,i*30+15); svg.append(sv('text',{x:mid[0].toFixed(1),y:(mid[1]+6).toFixed(1),class:'mp-gs','text-anchor':'middle'},gl(s.g)));
  }
  svg.append(sv('circle',{cx:cx,cy:cy,r:150,class:'mp-l'}),sv('circle',{cx:cx,cy:cy,r:105,class:'mp-l'}));
  if(m.cusps){
    m.cusps.forEach(function(c,k){
      var p1=xy(105,c), p2=xy(150,c); svg.append(sv('line',{x1:p1[0],y1:p1[1],x2:p2[0],y2:p2[1],class:'mp-c'}));
      var nx=m.cusps[(k+1)%12], mid=norm360(c+((norm360(nx-c)||30)/2)), pn=xy(118,mid);
      svg.append(sv('text',{x:pn[0].toFixed(1),y:(pn[1]+3).toFixed(1),class:'mp-hn','text-anchor':'middle'},String(k+1)));
    });
    var a=xy(196,m.asc), mc=xy(196,m.mc);
    svg.append(sv('text',{x:a[0],y:a[1]+4,class:'mp-ang','text-anchor':'middle'},'AC'),sv('text',{x:mc[0],y:mc[1]+4,class:'mp-ang','text-anchor':'middle'},'MC'));
  }
  m.aspectos.forEach(function(x){
    if(x.a.id==='con') return;
    var p1=xy(104,x.p1.lon), p2=xy(104,x.p2.lon);
    svg.append(sv('line',{x1:p1[0].toFixed(1),y1:p1[1].toFixed(1),x2:p2[0].toFixed(1),y2:p2[1].toFixed(1),class:'mp-a a-'+x.a.id}));
  });
  var ord=m.planetas.slice().sort(function(a,b){return a.lon-b.lon}), pos=ord.map(function(x){return x.lon}), it, j;
  for(it=0;it<40;it++) for(j=0;j<ord.length;j++){
    var nx=(j+1)%ord.length, d=norm360(pos[nx]-pos[j]); if(ord.length>1&&d<9&&(j<ord.length-1||d>0)){var push=(9-d)/2; pos[j]-=push; pos[nx]+=push}
  }
  ord.forEach(function(x,k){
    var t1=xy(150,x.lon), t2=xy(144,x.lon), pg=xy(130,pos[k]), tx=xy(116,pos[k]);
    svg.append(sv('line',{x1:t1[0].toFixed(1),y1:t1[1].toFixed(1),x2:t2[0].toFixed(1),y2:t2[1].toFixed(1),class:'mp-t'}));
    svg.append(sv('text',{x:pg[0].toFixed(1),y:(pg[1]+5).toFixed(1),class:'mp-gp','text-anchor':'middle'},gl(x.def.g)+(x.retro&&x.id!=='nod'?'':'')));
    if(x.retro&&x.id!=='nod') svg.append(sv('text',{x:(pg[0]+9).toFixed(1),y:(pg[1]+9).toFixed(1),class:'mp-rx'},'℞'));
  });
  var w=el('div',{class:'roda-svg mapa-roda'}); w.append(svg); return w;
}

/* ---------- tela do mapa ---------- */
var mapaSys='inteiras';
function arqDeMapa(m){
  var nomes=[], fontes=[['Sol',m.planetas[0]],['Lua',m.planetas[1]]];
  if(m.asc!=null) fontes.push(['Ascendente',{pos:m.ascPos}]);
  var mapaA={}; fontes.forEach(function(f){f[1].pos.signo.arq.forEach(function(a){(mapaA[a]=mapaA[a]||[]).push(f[0]+' em '+f[1].pos.signo.n)})});
  return mapaA;
}
function resumoMapaTxt(p,m){
  var l=['Mapa astral de '+p.nome+' ('+dataBR(p.nasc)+(p.hora?', '+p.hora:'')+')'];
  m.planetas.forEach(function(x){l.push(x.def.n+': '+x.pos.txt+(x.retro&&x.id!=='nod'?' ℞':'')+(x.casa?' · casa '+x.casa:''))});
  if(m.asc!=null) l.push('Ascendente: '+m.ascPos.txt+' · Meio do céu: '+m.mcPos.txt);
  return l.join('\n')+'\n';
}
function renderMapa(){
  if(!$('mapaRes')) return;
  var tem=perfilSelect('mapaPerfil'), box=$('mapaRes'); box.replaceChildren();
  chipRow('mapaCasas',[['Casas por signos inteiros','inteiras'],['Casas iguais','iguais']],mapaSys,function(k){mapaSys=k; renderMapa()},'mc-');
  if(!tem){box.append(el('p',{class:'vazio'},'Cadastre um perfil primeiro, em ',el('a',{href:'#perfil',text:'Perfil'}),'.')); return}
  var p=perfilPorId($('mapaPerfil').value); if(!p) return;
  var m;
  try{m=mapaAstral(p,mapaSys)}catch(e){m=null}
  if(!m){box.append(el('p',{class:'vazio',text:'Não consegui calcular o mapa com esses dados.'})); return}
  var sol=m.planetas[0], lua=m.planetas[1];
  var cab=el('p',{class:'fine',style:'margin-top:0'},'Nascimento: '+dataBR(p.nasc)+(p.hora?' às '+p.hora:' (sem hora)')+(p.cidade?', '+p.cidade:'')+(p.hora?'. Fuso usado: '+descFuso(p):'')+'. Sistema tropical, posições geocêntricas.');
  box.append(cab);
  if(!m.hora) box.append(el('p',{class:'aviso'},'Sem hora e local de nascimento não dá pra calcular o ascendente nem as casas. Os planetas estão calculados para o meio-dia local'+(m.luaFaixa?'. A Lua mudou de signo nesse dia (de '+m.luaFaixa[0]+' pra '+m.luaFaixa[1]+'), então o signo dela depende da hora. Edite o perfil e informe a hora.':'.')));
  var cards=el('div',{class:'cards tres'});
  function big(t,pos,extra){return el('div',{class:'card'},el('span',{class:'label',text:t}),el('div',{class:'card-t'},el('b',{text:gl(pos.signo.g)+' '+pos.signo.n}),el('span',{class:'card-p',text:pos.grau+'°'+(extra||'')})))}
  cards.append(big('Sol',sol.pos),big('Lua',lua.pos,m.luaFaixa?' (depende da hora)':''));
  if(m.hora) cards.append(big('Ascendente',m.ascPos)); else cards.append(el('div',{class:'card cta'},el('span',{class:'label',text:'Ascendente'}),el('div',{class:'card-t'},el('b',{text:'—'}),el('span',{class:'card-p',text:'precisa de hora e local'}))));
  box.append(cards);
  box.append(rodaMapa(m));
  /* equilíbrio */
  var eq=el('div',{class:'balanco'}), tot=10;
  ['Fogo','Terra','Ar','Água'].forEach(function(k){eq.append(el('div',{class:'bar'},el('span',{class:'bn',text:k}),el('span',{class:'bt'},el('i',{style:'width:'+(m.el[k]*10)+'%'})),el('span',{class:'bv',text:String(m.el[k])})))});
  var md=el('div',{class:'balanco'});
  ['Cardinal','Fixo','Mutável'].forEach(function(k){md.append(el('div',{class:'bar'},el('span',{class:'bn',text:k}),el('span',{class:'bt'},el('i',{style:'width:'+(m.mod[k]*10)+'%'})),el('span',{class:'bv',text:String(m.mod[k])})))});
  box.append(el('h2',{class:'sec',text:'Equilíbrio'}),el('p',{class:'fine',style:'margin-top:0',text:'Contagem dos 10 planetas (Sol a Plutão) por elemento e por modalidade.'}),eq,md);
  /* planetas */
  box.append(el('h2',{class:'sec',text:'Planetas e pontos'}));
  var ul=el('ul',{class:'lib',style:'margin-top:0'});
  m.planetas.forEach(function(x){
    ul.append(el('li',null,el('details',null,el('summary',null,el('span',{class:'th gl',text:gl(x.def.g)}),el('span',{class:'sm'},
      el('span',{class:'row'},el('span',{class:'nm',text:x.def.n+(x.retro&&x.id!=='nod'?' ℞':'')}),el('span',{class:'kind',text:x.casa?'casa '+x.casa:''})),
      el('span',{class:'tg',text:gl(x.pos.signo.g)+' '+x.pos.txt}))),
      el('div',{class:'det'},el('p',{text:leituraPlaneta(x)})))));
  });
  if(m.hora){
    [['Ascendente','Como você chega nas situações e como os outros te veem de primeira.',m.ascPos],['Meio do céu','A direção de vida e a imagem pública, a vocação como você a sente.',m.mcPos]].forEach(function(a){
      ul.append(el('li',null,el('details',null,el('summary',null,el('span',{class:'th gl',text:a[0]==='Ascendente'?'AC':'MC'}),el('span',{class:'sm'},el('span',{class:'row'},el('span',{class:'nm',text:a[0]})),el('span',{class:'tg',text:gl(a[2].signo.g)+' '+a[2].txt}))),
        el('div',{class:'det'},el('p',{text:a[1]+' Em '+a[2].signo.n+', o estilo é '+a[2].signo.estilo+'.'})))));
    });
  }
  box.append(ul);
  /* aspectos */
  box.append(el('h2',{class:'sec',text:'Aspectos'}));
  if(!m.aspectos.length) box.append(el('p',{class:'fine',text:'Nenhum aspecto dentro dos orbes usados.'}));
  else{
    var al=el('ul',{class:'asp-l'});
    m.aspectos.forEach(function(x){al.append(el('li',null,el('b',{text:gl(x.p1.def.g)+' '+x.p1.def.n+' '+gl(x.a.g)+' '+gl(x.p2.def.g)+' '+x.p2.def.n}),el('span',{class:'meta',text:' '+x.a.n+', orbe '+x.orb.toFixed(1).replace('.',',')+'°'}),el('span',{class:'asp-t',text:x.a.txt})))});
    box.append(al);
  }
  box.append(el('p',{class:'fine',text:ASP_NOTA}));
  /* arquétipos */
  var aa=arqDeMapa(m), ids=Object.keys(aa);
  box.append(el('h2',{class:'sec',text:'Arquétipos de afinidade'}));
  box.append(el('p',{class:'fine',style:'margin-top:0',text:ARQ_NOTA}));
  var arl=el('ul',{class:'lib',style:'margin-top:0'});
  ids.forEach(function(nm){
    var A=ARQ12.filter(function(a){return a.n.indexOf(nm)>-1})[0]; if(!A) return;
    arl.append(el('li',null,el('details',null,el('summary',null,el('span',{class:'sm'},el('span',{class:'row'},el('span',{class:'nm',text:A.n})),el('span',{class:'tg',text:'Vem de: '+aa[nm].join(', ')}))),
      el('div',{class:'det'},el('p',{class:'refl-t',text:'“'+A.lema+'”'}),el('dl',{class:'kv'},el('div',null,el('dt',{text:'Deseja'}),el('dd',{text:A.desej})),el('div',null,el('dt',{text:'Teme'}),el('dd',{text:A.medo}))),
        el('p',{text:'Luz: '+A.luz}),el('p',{text:'Sombra: '+A.som})))));
  });
  box.append(arl);
  box.append(el('details',{class:'mini-d'},el('summary',{text:'Como o mapa foi calculado'}),
    el('p',{text:'Planetas: efemérides da biblioteca astronomy-engine (licença MIT), posições geocêntricas no zodíaco tropical, com precessão e aberração. Nodo Norte: nodo médio. Ascendente e meio do céu: tempo sideral local, obliquidade da eclíptica e latitude do local. Casas: '+(m.sys==='iguais'?'iguais, de 30° a partir do ascendente.':'por signos inteiros (a casa 1 é o signo inteiro do ascendente).')+' Placidus e outros sistemas não estão disponíveis. A hora local passa para UTC pelo fuso '+(p.tz?'automático da cidade ('+p.tz+'), com o horário de verão que o banco de fusos do navegador registra para aquela data.':'informado'+(p.verao?', mais 1 hora de horário de verão marcado.':', sem horário de verão.'))}),
    el('p',{text:'Sem hora, os planetas usam o meio-dia local e a Lua pode estar em outro signo.'})));
  box.append(el('p',{class:'fine',text:AVISO_ASTRO}));
  box.append(el('div',{class:'acts'},el('button',{type:'button',class:'btn ghost',onclick:function(){anotar(resumoMapaTxt(p,m),'tiragem',{k:'mapa',id:p.id,n:'Mapa astral: '+p.nome})}},'Anotar resumo no diário')));
}

/* ---------- tela de signos, planetas, casas e arquétipos ---------- */
var sgQ='';
function renderSignos(){
  if(!$('sgSignos')) return;
  var words=norm(sgQ).split(/\s+/).filter(Boolean);
  function ok(txt){var h=norm(txt); return words.every(function(w){return h.indexOf(w)>-1})}
  function fill(id,items,mk){var ul=$(id); ul.replaceChildren(); items.forEach(function(x){ul.append(mk(x))})}
  fill('sgSignos',SIGNOS.filter(function(s){return ok([s.n,s.el,s.mod,s.reg,s.pal.join(' '),s.arq.join(' ')].join(' '))}),function(s){
    return el('li',null,el('details',null,el('summary',null,el('span',{class:'th gl',text:gl(s.g)}),el('span',{class:'sm'},el('span',{class:'row'},el('span',{class:'nm',text:s.n}),el('span',{class:'kind',text:s.el+' · '+s.mod})),el('span',{class:'tg',text:s.pal.join(' · ')}))),
      el('div',{class:'det'},el('dl',{class:'kv'},el('div',null,el('dt',{text:'Regente'}),el('dd',{text:s.reg})),el('div',null,el('dt',{text:'Polaridade'}),el('dd',{text:s.pol})),el('div',null,el('dt',{text:'Datas aproximadas'}),el('dd',{text:s.ini})),el('div',null,el('dt',{text:'Arquétipos de afinidade'}),el('dd',{text:s.arq.join(', ')}))),
        el('span',{class:'label',text:'Luz'}),el('p',{text:s.luz}),el('span',{class:'label',text:'Sombra'}),el('p',{text:s.som}))));
  });
  fill('sgArq',ARQ12.filter(function(a){return ok([a.n,a.lema,a.desej,a.medo,a.luz].join(' '))}),function(a){
    return el('li',null,el('details',null,el('summary',null,el('span',{class:'sm'},el('span',{class:'row'},el('span',{class:'nm',text:a.n})),el('span',{class:'tg',text:'“'+a.lema+'”'}))),
      el('div',{class:'det'},el('dl',{class:'kv'},el('div',null,el('dt',{text:'Deseja'}),el('dd',{text:a.desej})),el('div',null,el('dt',{text:'Teme'}),el('dd',{text:a.medo}))),el('p',{text:'Luz: '+a.luz}),el('p',{text:'Sombra: '+a.som}))));
  });
  fill('sgPlan',PLANETAS.filter(function(x){return ok(x.n+' '+x.tema)}),function(x){
    return el('li',null,el('details',null,el('summary',null,el('span',{class:'th gl',text:gl(x.g)}),el('span',{class:'sm'},el('span',{class:'row'},el('span',{class:'nm',text:x.n})),el('span',{class:'tg',text:x.tema}))),el('div',{class:'det'},el('p',{text:'Representa '+x.tema+'.'}))));
  });
  fill('sgCasas',CASAS.filter(function(c){return ok('casa '+c.n+' '+c.t+' '+c.a)}),function(c){
    return el('li',null,el('details',null,el('summary',null,el('span',{class:'th gl',text:String(c.n)}),el('span',{class:'sm'},el('span',{class:'row'},el('span',{class:'nm',text:'Casa '+c.n})),el('span',{class:'tg',text:c.t}))),el('div',{class:'det'},el('p',{text:'Planetas nesta casa se mostram '+c.a+'.'}))));
  });
  $('sgNota').textContent=SIGNOS_NOTA;
}

/* ---------- céu de hoje (Hoje) ---------- */
function renderCeu(){
  var box=$('ceuHoje'); if(!box) return; box.replaceChildren();
  var agora=new Date(), sol=posSigno(lonCorpo('sol',agora)), lua=posSigno(lonCorpo('lua',agora));
  var retros=['mer','ven','mar','jup','sat'].filter(function(id){return eRetro(id,agora)}).map(function(id){return PLANETAS.filter(function(x){return x.id===id})[0].n});
  var c=el('div',{class:'card ceu'},el('span',{class:'label',text:'Céu de hoje'}),
    el('p',{class:'card-p',style:'display:block'},'Sol em '+sol.signo.n+' ('+sol.grau+'°). Lua em '+lua.signo.n+' ('+lua.grau+'°), '+lua.signo.el.toLowerCase()+'.'),
    el('p',{class:'card-p',style:'display:block',text:retros.length?'Retrógrados agora: '+retros.join(', ')+'.':'Nenhum planeta visível a olho nu retrógrado agora.'}));
  var pr=perfilPrincipal();
  if(pr){
    try{
      var m=mapaAstral(pr,'inteiras');
      if(m) c.append(el('p',{class:'card-p',style:'display:block'},'No seu mapa: Sol em '+m.planetas[0].pos.signo.n+', Lua em '+m.planetas[1].pos.signo.n+(m.hora?', ascendente em '+m.ascPos.signo.n:'')+'. ',el('a',{href:'#mapa',text:'Ver mapa'})));
    }catch(e){}
  }
  box.append(c);
}

/* ---------- mapa no começo da tela Hoje ---------- */
function renderMapaHoje(){
  var box=$('mapaHoje'); if(!box) return; box.replaceChildren();
  var pr=perfilPrincipal(), m=null;
  if(pr){try{m=mapaAstral(pr,'inteiras')}catch(e){m=null}}
  if(!m){
    box.append(el('a',{class:'card cta',href:'#perfil'},el('span',{class:'label',text:'Mapa astral'}),
      el('div',{class:'card-t'},el('b',{text:'Veja o seu mapa aqui'}),el('span',{class:'card-p',text:'Cadastre sua data de nascimento no perfil. Com a hora e a cidade, o mapa mostra também o ascendente e as casas.'}))));
    return;
  }
  function mini(t,pos){return el('div',{class:'card'},el('span',{class:'label',text:t}),el('div',{class:'card-t'},el('b',{text:gl(pos.signo.g)+' '+pos.signo.n}),el('span',{class:'card-p',text:pos.grau+'°'})))}
  var cards=el('div',{class:'cards tres'});
  cards.append(mini('Sol',m.planetas[0].pos),mini('Lua',m.planetas[1].pos));
  if(m.hora) cards.append(mini('Ascendente',m.ascPos));
  else cards.append(el('a',{class:'card cta',href:'#perfil'},el('span',{class:'label',text:'Ascendente'}),el('div',{class:'card-t'},el('b',{text:'—'}),el('span',{class:'card-p',text:'falta hora e cidade'}))));
  var w=rodaMapa(m); w.classList.add('mini');
  box.append(cards,w,el('div',{class:'acts',style:'justify-content:center'},el('a',{class:'btn',href:'#mapa',text:'Abrir o mapa completo'})));
}
