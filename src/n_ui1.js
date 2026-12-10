/* ===================== UI NOVA, PARTE 1: perfis, Hoje, Deusas, Roda do Ano ===================== */
var DEUSAS_ALL=DEUSAS.concat(DEUSAS2);
var TAGS_D=[['Sabedoria','sabedoria'],['Guerra','guerra'],['Amor','amor'],['Fertilidade','fertilidade'],['Lua','lua'],['Colheita','colheita'],['Magia','magia'],['Morte','morte'],['Justiça','justiça'],['Lar','lar'],['Natureza','natureza'],['Água','água'],['Cura','cura'],['Destino','destino'],['Arte','arte'],['Proteção','proteção'],['Transformação','transformação']];
var PANTEOES=['Grego','Romano','Egípcio','Celta','Nórdico','Hindu','Yorùbá'];
function fmtDataL(d){return d.toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'})}
function fmtDataC(d){return d.toLocaleDateString('pt-BR',{day:'numeric',month:'long'})}
function dataBR(k){var p=k.split('-'); return p[2]+'/'+p[1]+'/'+p[0]}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}

/* ---------- perfis ---------- */
function perfis(){return porKind('perfil').sort(function(a,b){return a.ts-b.ts})}
function perfilPrincipal(){return perfis().filter(function(p){return p.principal})[0]||null}
function perfilPorId(id){return perfis().filter(function(p){return p.id===id})[0]||null}
function perfilSelect(selId,sel){
  var s=$(selId), antes=sel||s.value, l=perfis();
  s.replaceChildren();
  l.forEach(function(p){s.append(el('option',{value:p.id},(p.principal?'Eu: ':'')+p.nome))});
  if(antes&&l.some(function(p){return p.id===antes})) s.value=antes;
  else{var pr=perfilPrincipal(); if(pr) s.value=pr.id}
  return l.length>0;
}

/* ---------- deusa do dia ---------- */
var ORDEM_PAN=['Grego','Egípcio','Celta','Hindu','Nórdico','Yorùbá','Romano'];
var DEUSAS_ORD=(function(){
  var g={}, out=[], i, mais=true;
  DEUSAS_ALL.forEach(function(d){(g[d.pan]=g[d.pan]||[]).push(d)});
  while(mais){
    mais=false;
    for(i=0;i<ORDEM_PAN.length;i++){var x=(g[ORDEM_PAN[i]]||[]).shift(); if(x){out.push(x); mais=true}}
  }
  return out;
})();
function diaNumero(d){return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
function deusaDoDia(d){return DEUSAS_ORD[diaNumero(d)%DEUSAS_ORD.length]}
function deusaPorId(id){return DEUSAS_ALL.filter(function(d){return d.id===id})[0]||null}

/* ---------- painel da página Hoje ---------- */
function textoContagem(sb,agora){
  if(sb.dias===0) return 'É hoje.';
  if(sb.astro&&sb.data-agora>0&&sb.data-agora<48*3600000){
    var h=Math.floor((sb.data-agora)/3600000), m=Math.floor(((sb.data-agora)%3600000)/60000);
    return 'Faltam '+h+' h e '+m+' min.';
  }
  return sb.dias===1?'Falta 1 dia.':'Faltam '+sb.dias+' dias.';
}
function renderPainel(){
  var box=$('painel'); if(!box) return; box.replaceChildren();
  var agora=new Date(), d=deusaDoDia(agora), sb=nextSabbat(agora);
  var a=el('a',{class:'card',href:'#deusas',id:'card-deusa'});
  a.addEventListener('click',function(){dsAberto=d.id; dsPan='todas'; dsTrad='todas'; dsTag='todas'; dsQ=''});
  a.append(el('span',{class:'label',text:'Deusa do dia'}),
    el('span',{class:'card-row'},el('span',{class:'emb-w',html:emblemaDeusa(d,52)}),el('span',{class:'card-t'},el('b',{text:d.n}),el('span',{class:'tg',text:d.pan+' · '+d.trad}))),
    el('span',{class:'card-p',text:d.ref}));
  var b=el('a',{class:'card',href:'#roda',id:'card-saba'});
  b.addEventListener('click',function(){rodaSel=sb.id; rodaAno=sb.data.getFullYear()});
  b.append(el('span',{class:'label',text:'Próximo sabá'}),
    el('span',{class:'card-t'},el('b',{text:sb.nome}),el('span',{class:'tg',text:fmtDataC(sb.data)+(sb.astro?' · '+(sabaPorId(sb.id).tipo==='solsticio'?'solstício':'equinócio')+' às '+fmtHora(sb.data):' · data tradicional')})),
    el('span',{class:'card-p',id:'contagem-saba',text:textoContagem(sb,agora)}));
  box.append(el('div',{class:'cards'},a,b));
}
function renderSeuDia(){
  var box=$('seuDia'); if(!box) return; box.replaceChildren();
  var pr=perfilPrincipal();
  if(!pr){
    box.append(el('a',{class:'card cta',href:'#perfil'},el('span',{class:'label',text:'Seu dia'}),el('span',{class:'card-p',text:'Cadastre nome e data de nascimento no perfil para ver arcano pessoal, arcano anual, ano pessoal e dia pessoal aqui.'})));
    return;
  }
  var hoje=new Date(), n=numerologia(pr.nome,pr.nasc,hoje), ap=arcanoPessoal(pr.nasc), aa=arcanoAnual(pr.nasc,anoAnualVigente(pr.nasc,hoje));
  if(!n||!ap) return;
  var p=n.pessoal(hoje.getFullYear(),hoje.getMonth()+1,hoje.getDate());
  function tile(href,t,big,sub){return el('a',{class:'tile',href:href},el('span',{class:'label',text:t}),el('b',{class:'big',text:big}),el('span',{class:'tg',text:sub}))}
  box.append(el('div',{class:'tiles'},
    tile('#arcanos','Arcano pessoal',String(ap.num),CARTAS[ap.idx].nome),
    tile('#arcanos','Arcano anual '+aa.ano,String(aa.num),CARTAS[aa.idx].nome),
    tile('#numerologia','Ano pessoal',String(p.ano.v),'em '+hoje.getFullYear()),
    tile('#numerologia','Dia pessoal',String(p.dia.v),'hoje')));
}

/* ---------- Deusas: biblioteca ---------- */
var dsQ='', dsPan='todas', dsTrad='todas', dsTag='todas', dsAberto=null;
function renderDeusaHoje(){
  var box=$('deusaHoje'); box.replaceChildren();
  var d=deusaDoDia(new Date());
  var a=el('button',{type:'button',class:'card',onclick:function(){dsAberto=d.id; dsPan='todas'; dsTrad='todas'; dsTag='todas'; dsQ=''; $('dsBusca').value=''; renderDeusas(); var x=document.getElementById('ds-'+d.id); if(x) x.scrollIntoView({block:'center'})}});
  a.append(el('span',{class:'label',text:'Deusa do dia'}),
    el('span',{class:'card-row'},el('span',{class:'emb-w',html:emblemaDeusa(d,64)}),el('span',{class:'card-t'},el('b',{text:d.n}),el('span',{class:'tg',text:d.pan+' · '+d.trad}))),
    el('span',{class:'card-p',text:d.his.split('. ')[0]+'.'}),
    el('span',{class:'card-p refl',text:'Reflexão: '+d.ref}));
  box.append(a);
}
function deusaDet(d){
  var det=el('div',{class:'det'});
  function bloco(t,c){det.append(el('span',{class:'label',text:t}),c)}
  bloco('História e mitologia',el('p',{text:d.his}));
  bloco('Arquétipos',lst('ul','ing',d.arq));
  bloco('Atributos e domínios',lst('ul','ing',d.dom));
  bloco('Símbolos sagrados',lst('ul','ing',d.sim));
  det.append(el('span',{class:'label',text:'Cores e elementos'}),el('dl',{class:'kv'},
    el('div',null,el('dt',{text:'Cores'}),el('dd',{text:d.cor})),el('div',null,el('dt',{text:'Elementos'}),el('dd',{text:d.el}))));
  bloco('Ervas e plantas tradicionais',d.erv.length?lst('ul','ing',d.erv):el('p',{class:'fine',text:'Sem correspondência tradicional documentada.'}));
  bloco('Cristais e pedras tradicionais',d.cri.length?lst('ul','ing',d.cri):el('p',{class:'fine',text:'Sem correspondência tradicional documentada. Associações modernas de cristais a divindades não entram aqui.'}));
  bloco('Correspondências e culto documentados',el('p',{text:d.esp}));
  bloco('Reflexão do dia',el('p',{class:'refl-t',text:d.ref}));
  bloco('Fontes de referência',el('p',{class:'fine',text:d.fon}));
  det.append(el('div',{class:'acts'},el('button',{type:'button',class:'btn ghost',onclick:function(){anotar('Deusa: '+d.n+' ('+d.pan+')\n','anotacao',{k:'deusa',id:d.id,n:d.n})}},'Anotar no diário')));
  return det;
}
function renderDeusas(){
  var tr={}; DEUSAS_ALL.forEach(function(d){tr[d.trad]=1});
  var sel=$('dsTrad');
  if(sel.options.length<=1){Object.keys(tr).sort(function(a,b){return a.localeCompare(b,'pt-BR')}).forEach(function(t){sel.append(el('option',{value:t},t))})}
  sel.value=dsTrad;
  chipRow('dsPan',[['Todos','todas']].concat(PANTEOES.map(function(p){return [p,p]})),dsPan,function(k){dsPan=k; renderDeusas()},'dp-');
  chipRow('dsTags',[['Todos','todas']].concat(TAGS_D.map(function(t){return [t[0],t[1]]})),dsTag,function(k){dsTag=k; renderDeusas()},'dg-');
  renderDeusaHoje();
  var words=norm(dsQ).split(/\s+/).filter(Boolean);
  var out=DEUSAS_ALL.filter(function(d){
    if(dsPan!=='todas'&&d.pan!==dsPan) return false;
    if(dsTrad!=='todas'&&d.trad!==dsTrad) return false;
    if(dsTag!=='todas'&&d.tags.indexOf(dsTag)<0) return false;
    var hay=norm([d.n,d.pan,d.trad,d.his,d.arq.join(' '),d.dom.join(' '),d.sim.join(' '),d.tags.join(' '),d.erv.join(' ')].join(' '));
    return words.every(function(w){return hay.indexOf(w)>-1});
  }).sort(function(a,b){return a.n.localeCompare(b.n,'pt-BR')});
  var ul=$('dsLista'); ul.replaceChildren();
  out.forEach(function(d){
    ul.append(el('li',{id:'ds-'+d.id},el('details',{open:d.id===dsAberto},
      el('summary',null,el('span',{class:'th',html:emblemaDeusa(d,40)}),el('span',{class:'sm'},
        el('span',{class:'row'},el('span',{class:'nm',text:d.n}),el('span',{class:'kind',text:d.pan})),
        el('span',{class:'tg',text:d.tags.join(' · ')}))),
      deusaDet(d))));
  });
  $('dsCont').textContent=out.length+' de '+DEUSAS_ALL.length+' deusas';
  $('dsVazio').hidden=out.length>0;
}

/* ---------- Roda do Ano ---------- */
var rodaAno=new Date().getFullYear(), rodaSel=null;
var ESTACAO_COR={samhain:'#6B4E7A',yule:'#3E5C8A',imbolc:'#8AA3B8',ostara:'#7DA66B',beltane:'#C98AA6',litha:'#D9A93B',lughnasadh:'#C9873A',mabon:'#A5522C'};
function seqRoda(agora){
  var ord=SABAS_D.map(function(s){return s.id}), y, i, seq;
  for(y=agora.getFullYear()-1;y<=agora.getFullYear();y++){
    seq=[]; var yy=y, prev=null;
    for(i=0;i<8;i++){
      var dt=sabaData(sabaPorId(ord[i]),HEMI,yy).data;
      if(prev&&dt<prev){yy++; dt=sabaData(sabaPorId(ord[i]),HEMI,yy).data}
      seq.push(dt); prev=dt;
    }
    var s0=sabaData(sabaPorId('samhain'),HEMI,yy).data; if(s0<=prev) s0=sabaData(sabaPorId('samhain'),HEMI,yy+1).data;
    seq.push(s0);
    if(seq[0]<=agora&&agora<seq[8]) return seq;
  }
  return null;
}
function anguloHoje(){
  var agora=new Date(), seq=seqRoda(agora), i;
  if(!seq) return null;
  for(i=0;i<8;i++) if(agora>=seq[i]&&agora<seq[i+1]) return i*45+45*(agora-seq[i])/(seq[i+1]-seq[i]);
  return null;
}
function cunha(i,r1,r2,cx,cy){
  var a0=(i*45-90-22.5+1)*Math.PI/180, a1=((i+1)*45-90-22.5-1)*Math.PI/180;
  function pt(r,a){return (cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)}
  return 'M'+pt(r1,a0)+'L'+pt(r2,a0)+'A'+r2+' '+r2+' 0 0 1 '+pt(r2,a1)+'L'+pt(r1,a1)+'A'+r1+' '+r1+' 0 0 0 '+pt(r1,a0)+'Z';
}
function renderRodaView(){
  var ord=SABAS_D.map(function(s){return s.id}), lista=listaSabas(HEMI,rodaAno), mapa={}, cx=150, cy=150, svg='', i;
  lista.forEach(function(x){mapa[x.id]=x});
  if(!rodaSel) rodaSel=nextSabbat(new Date()).id;
  for(i=0;i<8;i++){
    var s=sabaPorId(ord[i]), a=((i*45)-90)*Math.PI/180, tx=cx+98*Math.cos(a), ty=cy+98*Math.sin(a), astro=s.tipo!=='cruzado', sel=ord[i]===rodaSel;
    svg+='<g class="seg-s'+(sel?' on':'')+(astro?' astro':'')+'" data-id="'+ord[i]+'" tabindex="0" role="button" aria-label="'+s.n+', '+fmtDataC(mapa[ord[i]].data)+'" aria-pressed="'+(sel?'true':'false')+'">'
      +'<path d="'+cunha(i,58,138,cx,cy)+'" style="--c:'+ESTACAO_COR[ord[i]]+'"/>'
      +'<text x="'+tx.toFixed(1)+'" y="'+(ty-2).toFixed(1)+'" text-anchor="middle">'+s.n+'</text>'
      +'<text class="d" x="'+tx.toFixed(1)+'" y="'+(ty+11).toFixed(1)+'" text-anchor="middle">'+mapa[ord[i]].data.getDate()+'/'+(mapa[ord[i]].data.getMonth()+1)+'</text></g>';
  }
  var ah=(rodaAno===new Date().getFullYear())?anguloHoje():null;
  if(ah!=null){var r=(ah-90)*Math.PI/180; svg+='<circle class="hoje-d" cx="'+(cx+143*Math.cos(r)).toFixed(1)+'" cy="'+(cy+143*Math.sin(r)).toFixed(1)+'" r="4.5"><title>Hoje</title></circle>'}
  svg+='<text class="ctr" x="150" y="143" text-anchor="middle">'+rodaAno+'</text><text class="ctr s" x="150" y="161" text-anchor="middle">hemisfério '+HEMI+'</text>';
  $('rodaSvg').innerHTML='<svg viewBox="0 0 300 300" role="group" aria-label="Roda do Ano">'+svg+'</svg>';
  $('rodaSvg').querySelectorAll('.seg-s').forEach(function(g){
    function pick(){rodaSel=g.getAttribute('data-id'); renderRodaView()}
    g.addEventListener('click',pick);
    g.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault(); pick()}});
  });
  $('rodaAnoTxt').textContent=String(rodaAno);
  $('hemiSul').setAttribute('aria-pressed',HEMI==='sul'?'true':'false'); $('hemiNorte').setAttribute('aria-pressed',HEMI==='norte'?'true':'false');
  renderSabaDet(mapa[rodaSel]);
}
function renderSabaDet(x){
  var s=sabaPorId(x.id), box=$('sabaDet'); box.replaceChildren();
  var outro=sabaData(s,HEMI==='sul'?'norte':'sul',rodaAno);
  box.append(el('h2',{class:'sec',text:s.n}),el('p',{class:'tg',text:s.alt+' · pronúncia '+s.pron+' · '+s['est'+(HEMI==='sul'?'S':'N')]}));
  var dl=el('dl',{class:'kv'});
  if(x.astro){
    var tipo=s.tipo==='solsticio'?'Solstício':'Equinócio';
    dl.append(el('div',null,el('dt',{text:'Data astronômica'}),el('dd',{text:fmtDataL(x.data)+', às '+fmtHora(x.data)})),
      el('div',null,el('dt',{text:'Natureza da data'}),el('dd',{text:tipo+' (evento astronômico, calculado)'})),
      el('div',null,el('dt',{text:'Data tradicional comum'}),el('dd',{text:fmtDataC(new Date(rodaAno,s.trad[HEMI==='sul'?'S':'N'][0],s.trad[HEMI==='sul'?'S':'N'][1]))+' (varia entre 20 e 23)'})));
  }else{
    dl.append(el('div',null,el('dt',{text:'Data tradicional'}),el('dd',{text:fmtDataL(x.data)})),
      el('div',null,el('dt',{text:'Natureza da data'}),el('dd',{text:'Festa de quarto de ciclo (data de calendário, não astronômica)'})));
  }
  dl.append(el('div',null,el('dt',{text:'No hemisfério '+(HEMI==='sul'?'norte':'sul')}),el('dd',{text:fmtDataC(outro.data)})));
  box.append(dl);
  if(!x.astro) box.append(el('p',{class:'fine',text:'Esta data é convenção tradicional: algumas casas celebram na véspera ou no dia seguinte. Não corresponde a um momento astronômico.'}));
  else box.append(el('p',{class:'fine',text:'O momento exato do solstício ou equinócio muda de um ano para outro e depende do fuso. Muitas tradições celebram no próprio dia, e outras no fim de semana mais próximo.'}));
  function bloco(t,c){box.append(el('span',{class:'label',style:'display:block;margin:14px 0 6px',text:t}),c)}
  bloco('Origem e história',el('p',{text:s.origem}));
  bloco('Significado espiritual',el('p',{text:s.signif}));
  bloco('Simbolismo',lst('ul','ing',s.simb));
  bloco('Cores',el('p',{text:s.cores.join(', ')}));
  bloco('Ervas',el('p',{text:s.ervas.join(', ')}));
  bloco('Cristais',el('p',{text:s.cristais.join(', ')}));
  bloco('Alimentos tradicionais',el('p',{text:s.alim.join(', ')}));
  bloco('Sugestões de decoração para o altar',lst('ul','ing',s.altar));
  var rc=el('div'); s.receitas.forEach(function(r){rc.append(el('details',{class:'mini-d'},el('summary',{text:r.n}),el('span',{class:'label',text:'Ingredientes'}),lst('ul','ing',r.i),el('span',{class:'label',text:'Como fazer'}),lst('ol','steps',r.p)))});
  bloco('Receitas',rc);
  bloco('Rituais e atividades',lst('ul','ing',s.rituais));
  var dv=el('p',{class:'links-inline'});
  s.divs.forEach(function(x2,i){
    var p=x2.split('|'), a=el('a',{href:'#deusas',text:p[0]}); a.addEventListener('click',function(){dsAberto=p[1]; dsPan='todas'; dsTrad='todas'; dsTag='todas'; dsQ=''});
    dv.append(a); if(i<s.divs.length-1) dv.append(', ');
  });
  bloco('Divindades tradicionalmente associadas',dv);
  box.append(el('p',{class:'fine',text:NOTA_CORR}));
  box.append(el('div',{class:'acts'},
    el('button',{type:'button',class:'btn ghost',id:'saba-agenda',onclick:function(){
      var k=dayKey(x.data), id=newId('a'); salvar(id,{kind:'agenda',ts:Date.now(),dia:k,texto:'Sabá de '+s.n,rid:null,feito:false});
      calSel=k; calY=x.data.getFullYear(); calM=x.data.getMonth(); location.hash='calendario';
    }},'Agendar no calendário'),
    el('button',{type:'button',class:'btn ghost',id:'saba-nota',onclick:function(){anotar('Sabá: '+s.n+' ('+fmtDataC(x.data)+')\n','ritual',{k:'saba',id:s.id,n:'Sabá de '+s.n})}},'Anotar no diário')));
}
function setHemi(h){
  HEMI=h; saveCfg(); renderMoon(); renderCal(); renderRoda(); renderPainel(); renderRodaView(); renderPerfilCfg(); renderFaseRituais();
}
/* texto de lista do acervo "Rituais > Roda do ano" (usa o hemisfério escolhido) */
function renderRoda(){
  var dl=$('roda'); if(!dl) return; dl.replaceChildren();
  var agora=new Date(), todos=[], y;
  for(y=agora.getFullYear();y<=agora.getFullYear()+1;y++) listaSabas(HEMI,y).forEach(function(x){todos.push(x)});
  var t0=new Date(agora.getFullYear(),agora.getMonth(),agora.getDate());
  todos=todos.filter(function(x){return new Date(x.data.getFullYear(),x.data.getMonth(),x.data.getDate())>=t0}).sort(function(a,b){return a.data-b.data}).slice(0,8);
  todos.forEach(function(s,i){
    dl.append(el('div',null,
      el('dt',null,s.nome+(i===0?' (próximo)':'')+(s.astro?' *':''),el('span',{class:'tg',text:TEMAS[s.nome]})),
      el('dd',{text:fmtDataC(s.data)+' · '+emDias(diasAte(s.data))})));
  });
  $('rodaNota').textContent='Hemisfério '+HEMI+'. Os marcados com * são solstícios e equinócios (datas astronômicas calculadas). Os demais têm datas tradicionais de calendário.';
}
