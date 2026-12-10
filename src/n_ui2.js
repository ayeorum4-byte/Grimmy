/* ===================== UI NOVA, PARTE 2: perfil, numerologia, arcanos ===================== */
var perfilEdit=null;
function renderPerfilCfg(){
  var a=$('cfgSul'), b=$('cfgNorte'); if(!a) return;
  a.setAttribute('aria-pressed',HEMI==='sul'?'true':'false'); b.setAttribute('aria-pressed',HEMI==='norte'?'true':'false');
}
function renderPerfil(){
  renderPerfilCfg();
  var pr=perfilPrincipal(), box=$('perfilResumo'); box.replaceChildren();
  if(pr){
    $('pfNome').value=$('pfNome').value||pr.nome; $('pfNasc').value=$('pfNasc').value||pr.nasc;
    natalMonta(''); if(!$('nHora').getAttribute('data-f')){natalPreencher('',pr); $('nHora').setAttribute('data-f','1')}
    $('pfSalvar').textContent='Atualizar meu perfil';
    var n=numerologia(pr.nome,pr.nasc), ap=arcanoPessoal(pr.nasc);
    if(n&&ap){
      var hoje=new Date(), aa=arcanoAnual(pr.nasc,anoAnualVigente(pr.nasc,hoje)), p=n.pessoal(hoje.getFullYear(),hoje.getMonth()+1,hoje.getDate());
      box.append(el('dl',{class:'kv'},
        el('div',null,el('dt',{text:'Caminho de Vida'}),el('dd',{text:String(n.caminho.v)})),
        el('div',null,el('dt',{text:'Expressão'}),el('dd',{text:String(n.expressao.v)})),
        el('div',null,el('dt',{text:'Arcano pessoal'}),el('dd',{text:ap.num+' · '+CARTAS[ap.idx].nome})),
        el('div',null,el('dt',{text:'Arcano anual '+aa.ano}),el('dd',{text:aa.num+' · '+CARTAS[aa.idx].nome})),
        el('div',null,el('dt',{text:'Ano pessoal '+hoje.getFullYear()}),el('dd',{text:String(p.ano.v)}))));
    }
  }
  var ul=$('pfLista'); ul.replaceChildren();
  var outros=perfis().filter(function(p){return !p.principal});
  $('pfVazio').hidden=outros.length>0;
  outros.forEach(function(p){
    ul.append(el('li',{class:'pf-item'},el('span',{class:'nome'},el('b',{text:p.nome}),el('span',{class:'meta',text:'Nascimento '+dataBR(p.nasc)+(p.hora?' às '+p.hora:'')+(p.cidade?', '+p.cidade:'')})),
      el('button',{type:'button',class:'link',onclick:function(){perfilEdit=p.id; $('pfNome2').value=p.nome; $('pfNasc2').value=p.nasc; natalPreencher('2',p); $('pfSalvar2').textContent='Salvar alterações'; $('pfCancelar2').hidden=false; $('pfNome2').focus()}},'Editar'),
      delBtn(p.id,'Tirar')));
  });
}
function exportarDados(){
  var dados={app:'Grimório',exportado:new Date().toISOString(),itens:items.map(function(x){return x}),configuracao:{hemisferio:HEMI},nota:'Fotos de consultas ficam em um armazenamento separado do navegador e não entram neste arquivo.'};
  var blob=new Blob([JSON.stringify(dados,null,1)],{type:'application/json'}), a=document.createElement('a');
  a.href=URL.createObjectURL(blob); a.download='grimorio-dados-'+dayKey(new Date())+'.json'; document.body.append(a); a.click(); a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
}
async function apagarTudo(){
  var ids=items.map(function(x){return x.id});
  if(mode==='db'){for(var i=0;i<ids.length;i++){try{await db.collection('grimorio').doc(ids[i]).delete()}catch(e){}}}
  else{items=[]; saveLocal([])}
  try{localStorage.removeItem(DRAFT); localStorage.removeItem(CFGKEY)}catch(e){}
  try{await fotosLimpar()}catch(e){}
  HEMI='sul'; items=[]; renderTudo(); renderPerfil(); setHemi('sul');
}

/* ---------- Numerologia ---------- */
function numTexto(cat,v){
  var d=NUM[v]; if(!d) return '';
  return d[NUM_CATS[cat].k];
}
function numCard(titulo,cat,r){
  var d=NUM[r.v], det=el('details',{class:'num-d'});
  det.append(el('summary',null,el('b',{class:'big',text:String(r.v)}),el('span',{class:'sm'},el('span',{class:'nm',text:titulo}),el('span',{class:'tg',text:d.pal+(r.mestre?' · número mestre':'')}))));
  var c=el('div',{class:'det'});
  c.append(el('p',{text:d[NUM_CATS[cat].k]}),
    el('dl',{class:'kv'},el('div',null,el('dt',{text:'Luz'}),el('dd',{text:d.luz})),el('div',null,el('dt',{text:'Sombra'}),el('dd',{text:d.sombra}))),
    el('span',{class:'label',text:'Como foi calculado'}),el('p',{class:'fine',style:'margin-top:0',text:NUM_CATS[cat].como}),lst('ul','ing',r.passos));
  det.append(c); return det;
}
function idadeTxt(x){return x.ate==null?'a partir de '+x.de+' anos':x.de+' a '+x.ate+' anos'}
function tabelaFaixas(titulo,lista,idade,textoFn,calc){
  var box=el('div'); box.append(el('span',{class:'label',style:'display:block;margin:16px 0 6px',text:titulo}));
  var at=faixaAtual(lista,idade), ul=el('ul',{class:'faixas'});
  lista.forEach(function(x,i){
    ul.append(el('li',{class:i===at?'atual':''},el('span',{class:'f-n',text:String(x.v)}),el('span',{class:'f-t'},el('b',{text:(i+1)+'ª fase · '+idadeTxt(x)+(i===at?' · agora':'')}),el('span',{class:'tg',text:textoFn(x)}),calc?el('span',{class:'tg calc',text:'Cálculo: '+x.calc}):null)));
  });
  box.append(ul); return box;
}
function renderNum(){
  var box=$('numRes'); box.replaceChildren();
  if(!perfilSelect('numPerfil')){ $('numCtl').hidden=true; box.append(el('p',{class:'vazio',html:'Cadastre um perfil para calcular. <a href="#perfil">Abrir perfil</a>'})); return }
  $('numCtl').hidden=false;
  var pf=perfilPorId($('numPerfil').value); if(!pf) return;
  var dtv=$('numData').value||dayKey(new Date()), p=dtv.split('-'), dt=new Date(+p[0],+p[1]-1,+p[2]);
  var n=numerologia(pf.nome,pf.nasc,dt); if(!n){box.append(el('p',{class:'vazio',text:'Nome ou data inválidos.'})); return}
  box.append(el('p',{class:'fine',text:'Nome usado: '+nomeLimpo(pf.nome)+'. Nascimento: '+dataBR(pf.nasc)+'.'}));
  box.append(el('span',{class:'label',style:'display:block;margin:14px 0 6px',text:'Números principais'}));
  var lista=el('div',{class:'num-lista'});
  [['Caminho de Vida','caminho'],['Expressão (Destino)','expressao'],['Alma (Motivação)','alma'],['Personalidade','personalidade'],['Dia de nascimento','dia'],['Maturidade','maturidade']].forEach(function(x){lista.append(numCard(x[0],x[1],n[x[1]]))});
  box.append(lista);
  var py=n.pessoal(dt.getFullYear(),dt.getMonth()+1,dt.getDate());
  box.append(el('span',{class:'label',style:'display:block;margin:18px 0 6px',text:'Ciclos pessoais em '+fmtDataL(dt)}));
  var cp=el('div',{class:'num-lista'});
  function pCard(t,r,tx){var det=el('details',{class:'num-d'}); det.append(el('summary',null,el('b',{class:'big',text:String(r.v)}),el('span',{class:'sm'},el('span',{class:'nm',text:t}),el('span',{class:'tg',text:NUM[r.v].pal}))),
      el('div',{class:'det'},el('p',{text:tx}),el('span',{class:'label',text:'Como foi calculado'}),lst('ul','ing',r.passos.concat(r.nota?[r.nota]:[])))); return det}
  cp.append(pCard('Ano pessoal '+dt.getFullYear(),py.ano,NUM[py.ano.v].ano+' Considera o ano civil (1º de janeiro a 31 de dezembro).'),
    pCard('Mês pessoal ('+cap(dt.toLocaleDateString('pt-BR',{month:'long'}))+')',py.mes,'Tema do mês: '+NUM[py.mes.v].pal+'. Luz possível: '+NUM[py.mes.v].luz+'. Atenção: '+NUM[py.mes.v].sombra+'.'),
    pCard('Dia pessoal',py.dia,'Tema do dia: '+NUM[py.dia.v].pal+'. É um tom para o dia, não uma previsão.'));
  box.append(cp);
  var idade=n.idade(dt);
  box.append(el('span',{class:'label',style:'display:block;margin:18px 0 0',text:'Ciclos de vida, pináculos e desafios (idade na data: '+idade+' anos)'}));
  box.append(tabelaFaixas('Três ciclos de vida',n.ciclos,idade,function(x){return 'Baseado no '+x.base+'. '+(NUM[x.v].pal)+'. Luz: '+NUM[x.v].luz+'.'},false));
  box.append(tabelaFaixas('Quatro pináculos',n.pinaculos,idade,function(x){return NUM[x.v].pal+'. Luz: '+NUM[x.v].luz+'. Sombra: '+NUM[x.v].sombra+'.'},true));
  box.append(tabelaFaixas('Quatro desafios',n.desafios,idade,function(x){return DESAFIOS[x.v]},true));
  var mt=el('details',{class:'mini-d'},el('summary',{text:'Método de cálculo adotado'}),
    lst('ul','ing',['Sistema: numerologia pitagórica (A=1 até I=9, e J=1 até R=9, S=1 até Z=8). Letras com acento contam como a letra simples (Ç = C). Y é tratado como consoante.',
      'Caminho de Vida: dia, mês e ano são reduzidos separadamente (mantendo 11, 22 e 33) e depois somados e reduzidos.',
      'Expressão, Alma e Personalidade: soma de todas as letras, só vogais (A, E, I, O, U) e só consoantes do nome completo de nascimento, reduzidas.',
      'Números mestres 11, 22 e 33 não são reduzidos nos números principais, nos ciclos e nos pináculos. No ano, mês e dia pessoais, e nos desafios, tudo é reduzido a 1–9.',
      'Maturidade: Caminho de Vida + Expressão, reduzido.',
      'Ciclos de vida: o 1º termina na idade 36 − (Caminho de Vida reduzido a um dígito); o 2º dura 27 anos; o 3º vai até o fim. Os pináculos duram 9 anos, exceto o primeiro (mesmo fim do 1º ciclo) e o último.',
      'Pináculos: 1º = mês + dia; 2º = dia + ano; 3º = 1º + 2º; 4º = mês + ano. Desafios: diferenças absolutas dos mesmos números reduzidos a um dígito.',
      'Ano pessoal: dígitos de dia e mês de nascimento + ano escolhido, reduzidos. Mês pessoal: ano pessoal + mês. Dia pessoal: mês pessoal + dia.',
      'Há outras escolas (caldeia, cabalística) e variações até na pitagórica. Os resultados podem diferir entre autores.']));
  box.append(mt,el('p',{class:'fine',text:AVISO_NUM}));
}

/* ---------- Arcanos pessoal e anual ---------- */
var arcAno=null;
function renderArcanos(){
  var box=$('arcRes'); box.replaceChildren();
  if(!perfilSelect('arcPerfil')){ $('arcCtl').hidden=true; box.append(el('p',{class:'vazio',html:'Cadastre um perfil para calcular. <a href="#perfil">Abrir perfil</a>'})); return }
  $('arcCtl').hidden=false;
  var pf=perfilPorId($('arcPerfil').value); if(!pf) return;
  var vig=anoAnualVigente(pf.nasc,new Date());
  if(arcAno==null||arcAno.perfil!==pf.id) arcAno={perfil:pf.id,ano:vig};
  $('arcAnoTxt').textContent=String(arcAno.ano);
  var ap=arcanoPessoal(pf.nasc), aa=arcanoAnual(pf.nasc,arcAno.ano);
  if(!ap) {box.append(el('p',{class:'vazio',text:'Data inválida.'})); return}
  var cp=CARTAS[ap.idx], dp=ARC[ap.idx];
  box.append(el('h2',{class:'sec',text:'Arcano Pessoal'}),
    el('div',{class:'carta-row'},el('div',{class:'cw'},cartaEl(ap.idx,false,{})),
      el('div',{class:'meaning'},el('span',{class:'label',text:'Arcano '+ap.num+(ap.num===22?' (O Louco)':'')}),el('b',{class:'arc-nome',text:cp.nome}),el('p',{text:cp.up}))));
  var det=el('dl',{class:'kv arc-kv'});
  [['Potencialidades',dp[0]],['Desafios',dp[1]],['Aspecto de luz',dp[2]],['Aspecto de sombra',dp[3]],['Aprendizado simbólico',dp[4]],['Para o autoconhecimento',dp[5]]].forEach(function(x){det.append(el('div',null,el('dt',{text:x[0]}),el('dd',{text:x[1]})))});
  box.append(det,el('details',{class:'mini-d'},el('summary',{text:'Como foi calculado'}),lst('ul','ing',ap.passos.concat(['Resultado: '+ap.num+(ap.num===22?' (22 corresponde a O Louco)':'')]))));
  var ca=CARTAS[aa.idx], da=ARC[aa.idx];
  box.append(el('h2',{class:'sec',text:'Arcano Anual '+arcAno.ano}),
    el('p',{class:'fine',style:'margin-top:0',text:'Vigente de '+fmtDataL(aa.de)+' a '+fmtDataL(aa.ate)+', do aniversário ao dia anterior ao seguinte.'}),
    el('div',{class:'carta-row'},el('div',{class:'cw'},cartaEl(aa.idx,false,{})),
      el('div',{class:'meaning'},el('span',{class:'label',text:'Arcano '+aa.num+(aa.num===22?' (O Louco)':'')}),el('b',{class:'arc-nome',text:ca.nome}),el('p',{text:da[6]}))));
  var det2=el('dl',{class:'kv arc-kv'});
  [['Oportunidades',da[7]],['Desafios',da[8]],['Aspecto emocional',da[9]],['Aspecto profissional',da[10]],['Aspecto espiritual',da[11]],['Conselho do arcano',da[12]]].forEach(function(x){det2.append(el('div',null,el('dt',{text:x[0]}),el('dd',{text:x[1]})))});
  box.append(det2,el('details',{class:'mini-d'},el('summary',{text:'Como foi calculado'}),lst('ul','ing',aa.passos)));
  box.append(el('div',{class:'acts'},el('button',{type:'button',class:'btn ghost',id:'arc-nota',onclick:function(){
    anotar('Arcano pessoal: '+cp.nome+' ('+ap.num+')\nArcano anual '+arcAno.ano+': '+ca.nome+' ('+aa.num+')\n','tiragem',null)}},'Anotar no diário')));
  box.append(el('details',{class:'mini-d'},el('summary',{text:'Metodologia e escolas de numeração'}),el('p',{class:'fine',style:'margin-top:8px',text:ARC_METODO})),el('p',{class:'fine',text:'Os arcanos aqui são símbolos de reflexão, não destino e não previsão. '+AVISO_NUM.split('. ')[1]}));
}
