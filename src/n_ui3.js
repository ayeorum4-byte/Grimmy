/* ===================== UI NOVA, PARTE 3: Baralho Cigano ===================== */
var LSP=[
 {id:'um',nome:'Uma carta',n:1,desc:'Resposta curta ou conselho do momento.',pos:['A carta']},
 {id:'tres',nome:'Três cartas',n:3,desc:'Um fio de tempo curto: de onde vem, onde está, pra onde vai.',pos:['Passado','Presente','Futuro próximo']},
 {id:'cinco',nome:'Cinco cartas',n:5,desc:'Uma linha do tempo com mais detalhe.',pos:['Passado distante','Passado recente','Presente','Futuro próximo','Futuro distante']},
 {id:'sete',nome:'Sete cartas',n:7,desc:'Uma situação vista de vários ângulos.',pos:['Passado','Presente','Futuro','O que ajuda','O que atrapalha','O ambiente','Resultado']},
 {id:'nove',nome:'Nove cartas',n:9,desc:'Quadrado 3 por 3, lido em linhas (passado, presente, futuro), em colunas e em diagonais.',pos:['Passado 1','Passado 2','Passado 3','Presente 1','Presente 2','Presente 3','Futuro 1','Futuro 2','Futuro 3']},
 {id:'mesa',nome:'Mesa Real (36)',n:36,desc:'Todas as 36 cartas: quatro fileiras de oito e quatro cartas nos cantos. Toque numa carta para ler o significado.',pos:null},
 {id:'custom',nome:'Personalizada',n:null,desc:'Escolha de 1 a 36 cartas e dê às posições o sentido que quiser.',pos:null}
];
var lenSp='tres', lenModo='auto', lenDeck=null, lenPick=[], lenAtual=null, lenN=5, lenQ='', lenPol='todas', lenAberto=null;
function lspOf(id){return LSP.filter(function(s){return s.id===id})[0]}
function lenPosLabel(sp,i,n){
  if(sp.pos&&sp.pos[i]) return sp.pos[i];
  if(sp.id==='mesa'){return i<32?'Fileira '+(Math.floor(i/8)+1)+', carta '+(i%8+1):'Canto '+(i-31)}
  return 'Posição '+(i+1);
}
function lenEmbaralhar(){
  var a=[],i,j,t; for(i=1;i<=36;i++) a.push(i);
  for(i=a.length-1;i>0;i--){j=randInt(i+1); t=a[i]; a[i]=a[j]; a[j]=t}
  return a;
}
function lenNAtual(){return lenSp==='custom'?Math.max(1,Math.min(36,lenN)):lspOf(lenSp).n}
function lenCombDe(a,b){
  var x=LEN[a-1].comb.filter(function(c){return c[0]===b})[0], y=LEN[b-1].comb.filter(function(c){return c[0]===a})[0];
  return (x&&x[1])||(y&&y[1])||null;
}
function lenDetEl(c){
  var det=el('div',{class:'det'});
  det.append(el('p',{text:c.ger}),
    el('dl',{class:'kv'},
      el('div',null,el('dt',{text:'Polaridade'}),el('dd',{text:LEN_POL[c.pol]})),
      el('div',null,el('dt',{text:'Baralho comum'}),el('dd',{text:c.bar})),
      el('div',null,el('dt',{text:'Palavras-chave'}),el('dd',{text:c.pal.join(', ')}))));
  [['Aspectos positivos',c.pos],['Aspectos desafiadores',c.des],['No amor',c.amor],['No trabalho',c.pro],['No dinheiro',c.fin],['No espiritual',c.esp]].forEach(function(x){det.append(el('span',{class:'label',text:x[0]}),el('p',{text:x[1]}))});
  var cb=el('ul',{class:'ing'});
  c.comb.forEach(function(x){cb.append(el('li',null,el('b',{text:'+ '+x[0]+' '+LEN[x[0]-1].nome+': '}),x[1]))});
  det.append(el('span',{class:'label',text:'Combinações'}),cb,el('span',{class:'label',text:'Conselho simbólico'}),el('p',{class:'refl-t',text:c.con}));
  return det;
}
function lenLeituraEl(sp,cartas){
  var n=cartas.length, box=el('details',{class:'mini-d',open:n<=9});
  box.append(el('summary',{text:'Interpretação sugerida'}));
  var corpo=el('div');
  cartas.forEach(function(num,i){
    var c=LEN[num-1];
    corpo.append(el('div',{class:'leitura'},
      el('h3',{text:(n>1?(i+1)+'. ':'')+lenPosLabel(sp,i,n)}),
      el('p',{class:'cn'},c.n+' · '+c.nome+' ',el('span',{text:'('+c.bar+', '+LEN_POL[c.pol].toLowerCase()+')'})),
      el('p',{text:c.pal.join(', ')+'. '+c.ger})));
  });
  /* combinações entre vizinhas */
  var pares=[], i, w=sp.id==='nove'?3:null;
  for(i=0;i<n-1;i++){
    if(w&&(i%w)===w-1) continue;
    var t=lenCombDe(cartas[i],cartas[i+1]);
    if(t) pares.push(LEN[cartas[i]-1].nome+' + '+LEN[cartas[i+1]-1].nome+': '+t);
  }
  if(sp.id==='nove'){ for(i=0;i<n-3;i++){var t2=lenCombDe(cartas[i],cartas[i+3]); if(t2) pares.push(LEN[cartas[i]-1].nome+' sobre '+LEN[cartas[i+3]-1].nome+': '+t2)} }
  if(pares.length&&n<=12){corpo.append(el('span',{class:'label',style:'display:block;margin-top:10px',text:'Combinações entre cartas vizinhas'}),lst('ul','ing',pares))}
  box.append(corpo,el('p',{class:'fine',text:LEN_AVISO}));
  return box;
}
function lenGridEl(sp,cartas,novo,onTap){
  var n=cartas.length, wrap;
  function cel(num,i){
    var b=el('button',{type:'button',class:'len-c','aria-label':(sp.id==='mesa'?'':lenPosLabel(sp,i,n)+': ')+LEN[num-1].nome,onclick:function(){onTap(num)}});
    if(sp.id!=='mesa'&&n<=9) b.append(el('span',{class:'pos',text:lenPosLabel(sp,i,n)}));
    b.append(lenCartaEl(num,{sm:true,novo:novo,i:n>9?0:i}));
    return b;
  }
  if(sp.id==='mesa'){
    wrap=el('div',{class:'mesa-w'});
    var g=el('div',{class:'len-grid mesa',style:'--cols:8'});
    cartas.slice(0,32).forEach(function(num,i){g.append(cel(num,i))});
    var cantos=el('div',{class:'len-grid mesa cantos',style:'--cols:4'});
    cartas.slice(32).forEach(function(num,i){cantos.append(cel(num,32+i))});
    wrap.append(g,el('span',{class:'label',style:'display:block;margin:10px 0 6px',text:'Cantos'}),cantos);
    return wrap;
  }
  var cols=n===1?1:n===3?3:n===5?5:n===7?4:n===9?3:Math.min(n,6);
  wrap=el('div',{class:'len-grid lsp-'+sp.id,style:'--cols:'+cols});
  cartas.forEach(function(num,i){wrap.append(cel(num,i))});
  return wrap;
}
function lenSelPanel(num){
  var box=$('lenSel'); box.replaceChildren();
  var c=LEN[num-1];
  box.append(el('h3',{class:'sel-t',text:c.n+' · '+c.nome}),lenDetEl(c));
  box.scrollIntoView({block:'nearest',behavior:'smooth'});
}
function tirarLen(){
  var sp=lspOf(lenSp), n=lenNAtual(), deck=lenEmbaralhar();
  fecharLen(deck.slice(0,n));
}
function fecharLen(cartas){
  var sp=lspOf(lenSp), now=new Date(), id=newId('l');
  var doc={kind:'lspread',ts:now.getTime(),dia:dayKey(now),sp:sp.id,n:cartas.length,pergunta:$('lenPergunta').value.trim(),cartas:cartas};
  lenAtual={id:id,doc:doc}; lenDeck=null; lenPick=[];
  renderLenPick(); renderLenRes(true); salvar(id,doc);
}
function renderLenPick(){
  var box=$('lenPick'); box.replaceChildren();
  if(lenModo!=='manual'||!lenDeck){return}
  var n=lenNAtual();
  box.append(el('p',{class:'fine',text:'Baralho embaralhado. Toque em '+n+(n===1?' carta':' cartas')+', na ordem das posições. Escolhidas: '+lenPick.length+' de '+n+'.'}));
  var g=el('div',{class:'len-grid pick',style:'--cols:6'});
  lenDeck.forEach(function(num,pos){
    var k=lenPick.indexOf(pos), b=el('button',{type:'button',class:'len-c back'+(k>-1?' on':''),'aria-label':'Carta virada '+(pos+1)+(k>-1?', escolhida em '+(k+1)+'º lugar':''),'aria-pressed':k>-1?'true':'false',onclick:function(){
      if(k>-1) lenPick.splice(k,1); else if(lenPick.length<n) lenPick.push(pos);
      if(lenPick.length===n){fecharLen(lenPick.map(function(p){return lenDeck[p]})); return}
      renderLenPick();
    }},dorsoEl());
    if(k>-1) b.append(el('span',{class:'bg',text:String(k+1)}));
    g.append(b);
  });
  box.append(g);
}
function renderLenRes(novo){
  var box=$('lenRes'); box.replaceChildren(); $('lenSel').replaceChildren();
  if(!lenAtual) return;
  var d=lenAtual.doc, sp=lspOf(d.sp);
  if(d.pergunta) box.append(el('p',{class:'fine',text:'Pergunta: '+d.pergunta}));
  box.append(lenGridEl(sp,d.cartas,novo,lenSelPanel),lenLeituraEl(sp,d.cartas));
  box.append(el('div',{class:'acts'},
    el('button',{type:'button',class:'btn ghost',id:'len-anotar',onclick:function(){anotar(lenDescTxt(sp,d),'tiragem',{k:'cigano',id:lenAtual.id,n:'Baralho Cigano: '+sp.nome})}},'Anotar no diário'),
    el('button',{type:'button',class:'link',onclick:function(){lenModo==='manual'?iniciarLenManual():tirarLen()}},'Tirar de novo')));
}
function lenDescTxt(sp,d){
  var l=['Baralho Cigano: '+sp.nome]; if(d.pergunta) l.push('Pergunta: '+d.pergunta);
  d.cartas.forEach(function(n,i){l.push(lenPosLabel(sp,i,d.cartas.length)+': '+LEN[n-1].nome)});
  return l.join('\n')+'\n';
}
function iniciarLenManual(){lenAtual=null; $('lenRes').replaceChildren(); lenDeck=lenEmbaralhar(); lenPick=[]; renderLenPick()}
function renderLenCtl(){
  chipRow('lenSp',LSP.map(function(s){return [s.nome,s.id]}),lenSp,function(k){lenSp=k; lenAtual=null; lenDeck=null; lenPick=[]; renderLenCtl(); $('lenRes').replaceChildren(); renderLenPick()},'ls-');
  $('lenDesc').textContent=lspOf(lenSp).desc;
  $('lenNw').hidden=lenSp!=='custom';
  chipRow('lenModo',[['Tirar automaticamente','auto'],['Embaralhar e escolher','manual']],lenModo,function(k){lenModo=k; lenAtual=null; lenDeck=null; lenPick=[]; $('lenRes').replaceChildren(); renderLenCtl(); renderLenPick()},'lm-');
  $('lenGo').textContent=lenModo==='auto'?'Embaralhar e tirar':'Embaralhar';
}
/* ---------- carta do dia cigana ---------- */
function lenDiaDe(){
  var hoje=dayKey(new Date());
  return porKind('lcard').filter(function(x){return x.dia===hoje}).sort(function(a,b){return a.ts-b.ts})[0]||null;
}
var lenSorteando=false, lenAcabou=false;
async function tirarLenDia(){
  if(lenSorteando||lenDiaDe()) return;
  lenSorteando=true; renderLenDia(); var now=new Date(); lenAcabou=true;
  await salvar(newId('lc-'+dayKey(now)+'-'),{kind:'lcard',ts:now.getTime(),dia:dayKey(now),carta:1+randInt(36)});
  lenSorteando=false; renderLenDia();
}
function renderLenDia(){
  ['lenDia','lenBox'].forEach(function(id){
    var box=$(id); if(!box) return; box.replaceChildren();
    var r=lenDiaDe();
    if(r&&LEN[r.carta-1]){
      var c=LEN[r.carta-1];
      box.append(el('div',{class:'carta-row'},el('div',{class:'cw'},lenCartaEl(r.carta,{novo:lenAcabou})),
        el('div',{class:'meaning'},el('span',{class:'label',text:LEN_POL[c.pol]+' · '+c.bar}),el('b',{class:'arc-nome',text:c.n+' · '+c.nome}),el('p',{text:c.pal.join(', ')+'. '+c.ger}),el('p',{class:'refl-t',text:c.con}),
          el('button',{type:'button',class:'btn ghost',onclick:function(){anotar('Carta cigana do dia: '+c.nome+'\n','tiragem',{k:'cigano',id:'ld-'+r.carta,n:'Carta cigana: '+c.nome})}},'Anotar no diário'))));
      return;
    }
    box.append(el('div',{class:'carta-row'},el('div',{class:'cw'},dorsoEl()),
      el('div',{class:'meaning'},el('p',{class:'pergunta',text:ready?'Você ainda não tirou a carta cigana de hoje.':'Conferindo se você já tirou.'}),
        el('button',{type:'button',class:'btn',disabled:!(ready&&!lenSorteando),onclick:tirarLenDia},'Tirar a carta cigana'))));
  });
}
/* ---------- histórico e biblioteca ---------- */
function renderLenHist(){
  var ul=$('lenHist'); if(!ul) return; ul.replaceChildren();
  var l=porKind('lspread').sort(function(a,b){return b.ts-a.ts}).slice(0,30);
  $('lenHistVazio').hidden=l.length>0;
  l.forEach(function(e){
    var sp=lspOf(e.sp); if(!sp||!e.cartas) return;
    ul.append(el('li',null,el('details',{class:'hist',open:e.id===lenAberto},
      el('summary',null,el('span',{class:'sm'},el('span',{class:'row'},el('span',{class:'nm',text:sp.nome}),el('span',{class:'kind',text:new Date(e.ts).toLocaleDateString('pt-BR',{day:'numeric',month:'short'})})),
        el('span',{class:'tg',text:(e.pergunta?e.pergunta+' · ':'')+e.cartas.slice(0,4).map(function(n){return LEN[n-1].nome}).join(', ')+(e.cartas.length>4?'…':'')}))),
      el('div',{class:'det'},lenGridEl(sp,e.cartas,false,function(n){lenAberto=e.id; lenSelPanel2(n,ul)}),lenLeituraEl(sp,e.cartas),
        el('div',{class:'acts'},el('button',{type:'button',class:'link',onclick:function(){anotar(lenDescTxt(sp,e),'tiragem',{k:'cigano',id:e.id,n:'Baralho Cigano: '+sp.nome})}},'Anotar no diário'),delBtn(e.id))))));
  });
}
function lenSelPanel2(n){lenSelPanel(n)}
function renderLenLib(){
  chipRow('lenPolChips',[['Todas','todas'],['Positivas','+'],['Neutras','neutra'],['Desafiadoras','-']],lenPol,function(k){lenPol=k; renderLenLib()},'lp-');
  var words=norm(lenQ).split(/\s+/).filter(Boolean), ul=$('lenLista'); ul.replaceChildren();
  var out=LEN.filter(function(c){
    if(lenPol!=='todas'&&c.pol!==lenPol) return false;
    var hay=norm([c.nome,c.pal.join(' '),c.ger,c.bar,c.amor,c.pro,c.fin].join(' '));
    return words.every(function(w){return hay.indexOf(w)>-1});
  });
  out.forEach(function(c){
    var th=el('span',{class:'th'}); th.innerHTML='<svg viewBox="0 0 48 48" class="icl" aria-hidden="true">'+LEN_IC[c.n]+'</svg>';
    ul.append(el('li',null,el('details',null,el('summary',null,th,el('span',{class:'sm'},
      el('span',{class:'row'},el('span',{class:'nm',text:c.n+'. '+c.nome}),el('span',{class:'kind',text:LEN_POL[c.pol]})),el('span',{class:'tg',text:c.pal.join(' · ')}))),
      lenDetEl(c))));
  });
  $('lenCont').textContent=out.length+' de 36 cartas';
}

/* ===================== Fotos (IndexedDB, só neste aparelho) ===================== */
var FOTO_DB='grimorio-fotos', FOTO_ST='f', fotoDbP=null;
function fotoAbrir(){
  if(fotoDbP) return fotoDbP;
  fotoDbP=new Promise(function(res,rej){
    if(!window.indexedDB){rej(new Error('sem indexedDB')); return}
    var rq=indexedDB.open(FOTO_DB,1);
    rq.onupgradeneeded=function(){rq.result.createObjectStore(FOTO_ST)};
    rq.onsuccess=function(){res(rq.result)};
    rq.onerror=function(){rej(rq.error)};
  });
  fotoDbP.catch(function(){fotoDbP=null});
  return fotoDbP;
}
function fotoTx(modo,fn){
  return fotoAbrir().then(function(d){return new Promise(function(res,rej){
    var t=d.transaction(FOTO_ST,modo), st=t.objectStore(FOTO_ST), r=fn(st);
    t.oncomplete=function(){res(r&&r.result)}; t.onerror=function(){rej(t.error)}; t.onabort=function(){rej(t.error)};
  })});
}
function fotoPut(id,blob){return fotoTx('readwrite',function(s){return s.put(blob,id)})}
function fotoGet(id){return fotoTx('readonly',function(s){return s.get(id)})}
function fotoDel(id){return fotoTx('readwrite',function(s){return s.delete(id)})}
function fotosLimpar(){return fotoTx('readwrite',function(s){return s.clear()})}
function reduzirFoto(file,max){
  return new Promise(function(res,rej){
    var url=URL.createObjectURL(file), img=new Image();
    img.onload=function(){
      var w=img.naturalWidth, h=img.naturalHeight, k=Math.min(1,max/Math.max(w,h)), c=document.createElement('canvas');
      c.width=Math.max(1,Math.round(w*k)); c.height=Math.max(1,Math.round(h*k));
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      URL.revokeObjectURL(url);
      c.toBlob(function(b){b?res(b):rej(new Error('falha ao reduzir'))},'image/jpeg',0.82);
    };
    img.onerror=function(){URL.revokeObjectURL(url); rej(new Error('imagem inválida'))};
    img.src=url;
  });
}

/* ===================== Consultas físicas (Tarô e Cigano) ===================== */
var cBaralho='tarot', cLinhas=[], cEdit=null, cFotoNova=null, cFotoRemover=false, cFiltro='todas', cQ='', cAberto=null;
var CMETODOS={
  tarot:[['livre','Livre (eu monto as posições)',null]].concat(SPREADS.map(function(s){return [s.id,s.nome,s.pos.map(function(p){return p[0]})]})),
  cigano:[['livre','Livre (eu monto as posições)',null]].concat(LSP.filter(function(s){return s.pos}).map(function(s){return [s.id,s.nome,s.pos]})),
  combinada:[['livre','Livre (eu monto as posições)',null]]
};
function cNomeCarta(b,c){return b==='t'?CARTAS[c].nome:LEN[c-1].nome}
function cLinhaNova(b,pos){return {b:b,pos:pos||'',c:b==='t'?0:1,inv:false}}
function cBaralhoLabel(k){return k==='tarot'?'Tarô':k==='cigano'?'Baralho Cigano':'Tarô e Cigano'}
function cMetodoSel(){
  var s=$('cMetodo'), atual=s.value; s.replaceChildren();
  CMETODOS[cBaralho].forEach(function(m){s.append(el('option',{value:m[0]},m[1]))});
  if(atual&&CMETODOS[cBaralho].some(function(m){return m[0]===atual})) s.value=atual;
}
function cOpcoesCarta(sel,b,val){
  sel.replaceChildren();
  if(b==='t') CARTAS.forEach(function(c,i){sel.append(el('option',{value:i},c.nome))});
  else LEN.forEach(function(c){sel.append(el('option',{value:c.n},c.n+' · '+c.nome))});
  sel.value=String(val);
}
function renderCLinhas(){
  var box=$('cLinhas'); box.replaceChildren();
  if(!cLinhas.length) box.append(el('p',{class:'fine',text:'Nenhuma carta ainda. Escolha um método e toque em "Montar posições", ou adicione carta por carta.'}));
  cLinhas.forEach(function(l,i){
    var sc=el('select',{'aria-label':'Carta '+(i+1)}), sb=null;
    cOpcoesCarta(sc,l.b,l.c);
    sc.addEventListener('change',function(){l.c=+sc.value});
    var pos=el('input',{type:'text',maxlength:'60','aria-label':'Posição da carta '+(i+1),placeholder:'Posição (ex.: passado)',value:l.pos});
    pos.addEventListener('input',function(){l.pos=pos.value});
    var row=el('div',{class:'c-linha'},el('span',{class:'c-n',text:String(i+1)}),pos);
    if(cBaralho==='combinada'){
      sb=el('select',{'aria-label':'Baralho da carta '+(i+1)},el('option',{value:'t'},'Tarô'),el('option',{value:'l'},'Cigano'));
      sb.value=l.b;
      sb.addEventListener('change',function(){l.b=sb.value; l.c=l.b==='t'?0:1; l.inv=false; renderCLinhas()});
      row.append(sb);
    }
    row.append(sc);
    if(l.b==='t'){
      var ck=el('input',{type:'checkbox','aria-label':'Carta '+(i+1)+' invertida'});
      ck.checked=!!l.inv; ck.addEventListener('change',function(){l.inv=ck.checked});
      row.append(el('label',{class:'c-inv'},ck,el('span',{text:'inv.'})));
    }
    row.append(el('button',{type:'button',class:'link danger',onclick:function(){cLinhas.splice(i,1); renderCLinhas()}},'Tirar'));
    box.append(row);
  });
  renderCSugestao();
}
function cMontar(){
  var k=$('cMetodo').value, m=CMETODOS[cBaralho].filter(function(x){return x[0]===k})[0];
  if(!m||!m[2]) return;
  cLinhas=m[2].map(function(p){return cLinhaNova(cBaralho==='cigano'?'l':'t',p)});
  renderCLinhas();
}
function cTextoSugerido(){
  var out=[];
  cLinhas.forEach(function(l,i){
    var p=l.pos||('Carta '+(i+1));
    if(l.b==='t'){var c=CARTAS[l.c]; out.push(p+' — '+c.nome+(l.inv?' (invertida)':'')+': '+(l.inv?c.inv:c.up))}
    else{var d=LEN[l.c-1]; out.push(p+' — '+d.nome+' ('+d.bar+'): '+d.pal.join(', ')+'. '+d.ger)}
  });
  var pares=[];
  for(var i=0;i<cLinhas.length-1;i++){
    if(cLinhas[i].b==='l'&&cLinhas[i+1].b==='l'){var t=lenCombDe(cLinhas[i].c,cLinhas[i+1].c); if(t) pares.push(LEN[cLinhas[i].c-1].nome+' + '+LEN[cLinhas[i+1].c-1].nome+': '+t)}
  }
  if(pares.length) out.push('Combinações entre vizinhas: '+pares.join(' | '));
  return out.join('\n');
}
function renderCSugestao(){
  var box=$('cSug'); box.replaceChildren();
  if(!cLinhas.length) return;
  box.append(el('details',{class:'mini-d'},el('summary',{text:'Sugestão de leitura (opcional)'}),
    el('p',{class:'fine',style:'margin-top:8px',text:'Texto montado só a partir dos significados do grimório. A leitura de verdade é sua.'}),
    el('pre',{class:'sug',text:cTextoSugerido()}),
    el('button',{type:'button',class:'btn ghost',onclick:function(){var t=$('cInterp'); t.value=(t.value?t.value.replace(/\s+$/,'')+'\n\n':'')+cTextoSugerido()}},'Copiar para minha interpretação')));
}
function renderCFoto(){
  var box=$('cFotoPrev'); box.replaceChildren();
  var url=null;
  if(cFotoNova) url=URL.createObjectURL(cFotoNova);
  if(url){box.append(el('img',{src:url,alt:'Foto da tiragem física',class:'c-foto'}),el('button',{type:'button',class:'link danger',onclick:function(){cFotoNova=null; $('cFoto').value=''; renderCFoto()}},'Tirar foto'))}
  else if(cEdit&&!cFotoRemover&&consultaPorId(cEdit)&&consultaPorId(cEdit).foto){
    box.append(el('p',{class:'fine',text:'Esta consulta já tem uma foto guardada.'}),el('button',{type:'button',class:'link danger',onclick:function(){cFotoRemover=true; renderCFoto()}},'Remover a foto'));
  }
}
function consultaPorId(id){return porKind('consulta').filter(function(x){return x.id===id})[0]||null}
function limparCForm(){
  cEdit=null; cLinhas=[]; cFotoNova=null; cFotoRemover=false;
  ['cConsulente','cPergunta','cInterp','cNotas'].forEach(function(i){$(i).value=''});
  $('cData').value=dayKey(new Date()); $('cConsent').checked=false; $('cFoto').value='';
  $('cErro').textContent=''; $('cSalvar').textContent='Guardar consulta'; $('cCancelar').hidden=true; $('cTitulo').textContent='Nova consulta';
  renderCLinhas(); renderCFoto();
}
function cPreencher(c){
  cEdit=c.id; cBaralho=c.baralho; cLinhas=c.cartas.map(function(x){return {b:x.b,pos:x.pos||'',c:x.c,inv:!!x.inv}}); cFotoNova=null; cFotoRemover=false;
  $('cConsulente').value=c.consulente||''; $('cPergunta').value=c.pergunta||''; $('cInterp').value=c.interp||''; $('cNotas').value=c.notas||'';
  $('cData').value=c.dia; $('cConsent').checked=!!c.consent; $('cFoto').value='';
  $('cSalvar').textContent='Salvar alterações'; $('cCancelar').hidden=false; $('cTitulo').textContent='Editando consulta';
  renderCBaralho(); renderCLinhas(); renderCFoto();
  $('cTitulo').scrollIntoView({behavior:'smooth',block:'start'});
}
function renderCBaralho(){
  chipRow('cBaralhoChips',[['Tarô','tarot'],['Baralho Cigano','cigano'],['Tarô e Cigano','combinada']],cBaralho,function(k){
    if(cBaralho!==k){cBaralho=k; cLinhas=[]; cMetodoSel(); renderCBaralho(); renderCLinhas()}
  },'cb-');
  cMetodoSel();
  $('cMontarBtn').hidden=cBaralho==='combinada';
}
async function salvarConsulta(ev){
  ev.preventDefault();
  var erro=$('cErro'); erro.textContent='';
  var nome=$('cConsulente').value.trim();
  if(!nome){erro.textContent='Diga quem é o consulente (pode ser só um apelido ou "eu").'; $('cConsulente').focus(); return}
  if(!$('cConsent').checked){erro.textContent='Marque a confirmação de consentimento antes de guardar.'; $('cConsent').focus(); return}
  if(!cLinhas.length){erro.textContent='Adicione pelo menos uma carta.'; return}
  var antigo=cEdit?consultaPorId(cEdit):null, id=cEdit||newId('c');
  var doc={kind:'consulta',ts:antigo?antigo.ts:Date.now(),dia:$('cData').value||dayKey(new Date()),consulente:nome,pergunta:$('cPergunta').value.trim(),
    baralho:cBaralho,metodo:$('cMetodo').value,cartas:cLinhas.map(function(l){return {b:l.b,pos:l.pos.trim(),c:+l.c,inv:l.b==='t'&&!!l.inv}}),
    interp:$('cInterp').value.trim(),notas:$('cNotas').value.trim(),consent:true,foto:!!(antigo&&antigo.foto&&!cFotoRemover)};
  $('cSalvar').disabled=true;
  try{
    if(cFotoNova){await fotoPut(id,cFotoNova); doc.foto=true}
    else if(antigo&&antigo.foto&&cFotoRemover){await fotoDel(id); doc.foto=false}
  }catch(e){erro.textContent='Não consegui guardar a foto neste navegador. A consulta será salva sem ela.'; doc.foto=!!(antigo&&antigo.foto&&!cFotoRemover&&!cFotoNova)}
  var ok=await salvar(id,doc);
  $('cSalvar').disabled=false;
  if(ok){var msg=erro.textContent; limparCForm(); cAberto=id; renderConsultas(); if(msg) $('cErro').textContent=msg}
}
function consultaDescTxt(c){
  var l=['Consulta ('+cBaralhoLabel(c.baralho)+') para '+c.consulente+', '+dataBR(c.dia)];
  if(c.pergunta) l.push('Pergunta: '+c.pergunta);
  c.cartas.forEach(function(x,i){l.push((x.pos||'Carta '+(i+1))+': '+cNomeCarta(x.b,x.c)+(x.inv?' (invertida)':''))});
  if(c.interp) l.push('Interpretação: '+c.interp);
  return l.join('\n')+'\n';
}
function consultaCartaEl(x){
  var cw=el('div',{class:'cw'});
  cw.append(x.b==='t'?cartaEl(x.c,x.inv,{sm:true}):lenCartaEl(x.c,{sm:true}));
  return cw;
}
function renderConsultas(){
  if(!$('cLinhas')) return;
  renderCBaralho();
  if(!$('cData').value) $('cData').value=dayKey(new Date());
  chipRow('cFiltro',[['Todas','todas'],['Tarô','tarot'],['Cigano','cigano'],['Combinadas','combinada']],cFiltro,function(k){cFiltro=k; renderConsultas()},'cf-');
  var ul=$('cHist'); ul.replaceChildren();
  var words=norm(cQ).split(/\s+/).filter(Boolean);
  var l=porKind('consulta').filter(function(c){
    if(cFiltro!=='todas'&&c.baralho!==cFiltro) return false;
    var hay=norm([c.consulente,c.pergunta,c.interp,c.notas,c.cartas.map(function(x){return cNomeCarta(x.b,x.c)}).join(' ')].join(' '));
    return words.every(function(w){return hay.indexOf(w)>-1});
  }).sort(function(a,b){return a.dia<b.dia?1:a.dia>b.dia?-1:b.ts-a.ts});
  $('cVazio').hidden=l.length>0; $('cVazio').textContent=porKind('consulta').length?'Nenhuma consulta com esse filtro.':'Nenhuma consulta registrada ainda.';
  $('cCont').textContent=porKind('consulta').length?l.length+' de '+porKind('consulta').length+' consultas':'';
  l.forEach(function(c){
    var det=el('div',{class:'det'}), fotoBox=el('div',{class:'c-fotobox'});
    var cards=el('div',{class:'c-cartas'});
    c.cartas.forEach(function(x,i){cards.append(el('div',{class:'c-carta'},consultaCartaEl(x),el('span',{class:'c-pos',text:(x.pos||'Carta '+(i+1))}),el('span',{class:'c-nm',text:cNomeCarta(x.b,x.c)+(x.inv?' (inv.)':'')})))});
    det.append(el('dl',{class:'kv'},el('div',null,el('dt',{text:'Consulente'}),el('dd',{text:c.consulente})),el('div',null,el('dt',{text:'Baralho'}),el('dd',{text:cBaralhoLabel(c.baralho)})),el('div',null,el('dt',{text:'Data'}),el('dd',{text:dataBR(c.dia)}))));
    if(c.pergunta) det.append(el('span',{class:'label',text:'Pergunta'}),el('p',{text:c.pergunta}));
    det.append(cards,fotoBox);
    if(c.interp) det.append(el('span',{class:'label',text:'Interpretação'}),el('p',{class:'pre-l',text:c.interp}));
    if(c.notas) det.append(el('span',{class:'label',text:'Notas'}),el('p',{class:'pre-l',text:c.notas}));
    det.append(el('div',{class:'acts'},
      el('button',{type:'button',class:'btn ghost',onclick:function(){cPreencher(c)}},'Editar'),
      el('button',{type:'button',class:'link',onclick:function(){anotar(consultaDescTxt(c),'tiragem',{k:'consulta',id:c.id,n:'Consulta: '+c.consulente})}},'Anotar no diário'),
      delBtn(c.id)));
    var d=el('details',{class:'hist',open:c.id===cAberto},
      el('summary',null,el('span',{class:'sm'},el('span',{class:'row'},el('span',{class:'nm',text:c.consulente}),el('span',{class:'kind',text:dataBR(c.dia)})),
        el('span',{class:'tg',text:cBaralhoLabel(c.baralho)+' · '+(c.pergunta||c.cartas.slice(0,3).map(function(x){return cNomeCarta(x.b,x.c)}).join(', '))}))),det);
    var carregou=false;
    function carregaFoto(){
      if(!c.foto||carregou) return; carregou=true;
      fotoGet(c.id).then(function(b){
        if(!b){fotoBox.append(el('p',{class:'fine',text:'A foto desta consulta não está mais neste aparelho.'})); return}
        var u=URL.createObjectURL(b); fotoBox.append(el('img',{src:u,alt:'Foto da tiragem física',class:'c-foto'}));
      }).catch(function(){fotoBox.append(el('p',{class:'fine',text:'Não consegui abrir a foto neste navegador.'}))});
    }
    d.addEventListener('toggle',function(){if(d.open){cAberto=c.id; carregaFoto()}});
    if(d.open) carregaFoto();
    ul.append(el('li',null,d));
  });
}
/* apagar a consulta também apaga a foto */
var apagarBase=apagar;
apagar=async function(id){
  var c=consultaPorId(id);
  if(c&&c.foto){try{await fotoDel(id)}catch(e){}}
  return apagarBase(id);
};
/* ligações do diário para as novas áreas */
function abrirRef(ref){
  if(ref.k==='ritual'){rFiltro='todos'; rAberto=ref.id; renderRituais(); location.hash='rituais'}
  else if(ref.k==='receita'){rcTipo='todas'; rcAberto=ref.id; renderReceitas(); location.hash='receitas'}
  else if(ref.k==='tiragem'){taroAberto=ref.id; renderTaroHist(); location.hash='taro'}
  else if(ref.k==='cigano'){lenAberto=ref.id; renderLenHist(); location.hash='cigano'}
  else if(ref.k==='consulta'){cAberto=ref.id; renderConsultas(); location.hash='consultas'}
  else if(ref.k==='deusa'){dsAberto=ref.id; location.hash='deusas'}
  else if(ref.k==='saba'){rodaSel=ref.id; location.hash='roda'}
}
