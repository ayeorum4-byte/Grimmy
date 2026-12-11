/* ===================== Ligações e inicialização da v4 ===================== */
loadCfg();
function viewAtual(){var h=(location.hash||'').slice(1); return VIEWS.indexOf(h)>-1?h:'hoje'}
function renderHojeNota(){
  var n=$('hojeNota'); if(!n) return;
  n.textContent='Fase calculada pelo ciclo médio da lua. As datas podem errar até cerca de meio dia. A roda do ano segue o hemisfério '+HEMI+' (mude no perfil): solstícios e equinócios são calculados, os demais sabás têm data tradicional.';
}
function renderView(v){
  if(v==='deusas') renderDeusas();
  else if(v==='roda') renderRodaView();
  else if(v==='arcanos') renderArcanos();
  else if(v==='numerologia') renderNum();
  else if(v==='perfil') renderPerfil();
  else if(v==='mapa') renderMapa();
  else if(v==='signos') renderSignos();
  else if(v==='cigano'){renderLenCtl(); renderLenPick(); renderLenHist(); renderLenLib(); renderLenDia()}
  else if(v==='consultas') renderConsultas();
}
function renderNovos(){
  renderHojeNota(); renderPainel(); renderSeuDia(); renderLenDia(); renderCeu(); renderMapaHoje();
  var v=viewAtual(); if(v==='hoje'){renderMoon()}
  renderView(v);
}
function pfValida(nome,nasc,erroEl){
  erroEl.textContent='';
  if(!nome.trim()){erroEl.textContent='Escreva o nome completo, como está no registro de nascimento.'; return false}
  if(!parseNasc(nasc)){erroEl.textContent='Informe uma data de nascimento válida.'; return false}
  return true;
}
$('pfForm').addEventListener('submit',async function(ev){
  ev.preventDefault();
  var nome=$('pfNome').value.trim(), nasc=$('pfNasc').value;
  if(!pfValida(nome,nasc,$('pfErro'))) return;
  var pr=perfilPrincipal(), id=pr?pr.id:newId('p');
  var nat=natalLer(''); if(nat.erro){$('pfErro').textContent=nat.erro; return}
  var ok=await salvar(id,Object.assign({kind:'perfil',ts:pr?pr.ts:Date.now(),nome:nome,nasc:nasc,principal:true},nat));
  if(ok) $('pfErro').textContent='Perfil salvo.';
});
$('pfForm2').addEventListener('submit',async function(ev){
  ev.preventDefault();
  var nome=$('pfNome2').value.trim(), nasc=$('pfNasc2').value;
  if(!pfValida(nome,nasc,$('pfErro2'))) return;
  var antigo=perfilEdit?perfilPorId(perfilEdit):null, id=antigo?antigo.id:newId('p');
  var nat2=natalLer('2'); if(nat2.erro){$('pfErro2').textContent=nat2.erro; return}
  var ok=await salvar(id,Object.assign({kind:'perfil',ts:antigo?antigo.ts:Date.now(),nome:nome,nasc:nasc,principal:false},nat2));
  if(ok){natalLimpar('2'); perfilEdit=null; $('pfNome2').value=''; $('pfNasc2').value=''; $('pfSalvar2').textContent='Adicionar pessoa'; $('pfCancelar2').hidden=true; $('pfErro2').textContent=''}
});
$('pfCancelar2').addEventListener('click',function(){perfilEdit=null; natalLimpar('2'); $('pfNome2').value=''; $('pfNasc2').value=''; $('pfSalvar2').textContent='Adicionar pessoa'; $('pfCancelar2').hidden=true; $('pfErro2').textContent=''});
$('hemiSul').addEventListener('click',function(){setHemi('sul')});
$('hemiNorte').addEventListener('click',function(){setHemi('norte')});
$('cfgSul').addEventListener('click',function(){setHemi('sul')});
$('cfgNorte').addEventListener('click',function(){setHemi('norte')});
$('rodaPrev').addEventListener('click',function(){rodaAno--; renderRodaView()});
$('rodaNext').addEventListener('click',function(){rodaAno++; renderRodaView()});
$('rodaHoje').addEventListener('click',function(){rodaAno=new Date().getFullYear(); rodaSel=nextSabbat(new Date()).id; renderRodaView()});
$('dsBusca').addEventListener('input',function(){dsQ=this.value; renderDeusas()});
$('dsTrad').addEventListener('change',function(){dsTrad=this.value; renderDeusas()});
$('arcPerfil').addEventListener('change',function(){arcAno=null; renderArcanos()});
$('arcPrev').addEventListener('click',function(){if(arcAno){arcAno.ano--; renderArcanos()}});
$('arcNext').addEventListener('click',function(){if(arcAno){arcAno.ano++; renderArcanos()}});
$('arcAtual').addEventListener('click',function(){arcAno=null; renderArcanos()});
$('numPerfil').addEventListener('change',renderNum);
$('numData').addEventListener('change',renderNum);
$('numHoje').addEventListener('click',function(){$('numData').value=dayKey(new Date()); renderNum()});
$('mapaPerfil').addEventListener('change',renderMapa);
$('sgBusca').addEventListener('input',function(){sgQ=this.value; renderSignos()});
natalMonta(''); natalMonta('2');
$('exportar').addEventListener('click',exportarDados);
(function(){
  var b=$('apagarTudo'), armed=false, t;
  b.addEventListener('click',async function(){
    if(!armed){armed=true; b.textContent='Tem certeza? Toque de novo para apagar tudo'; t=setTimeout(function(){armed=false; b.textContent='Apagar todos os meus dados'},5000); return}
    clearTimeout(t); armed=false; b.disabled=true; await apagarTudo(); b.disabled=false; b.textContent='Apagar todos os meus dados'; $('apagarMsg').textContent='Tudo foi apagado deste navegador.';
  });
})();
$('lenGo').addEventListener('click',function(){
  if(lenSp==='custom') lenN=Math.max(1,Math.min(36,parseInt($('lenN').value,10)||1));
  if(lenModo==='auto') tirarLen(); else iniciarLenManual();
});
$('lenN').addEventListener('input',function(){lenN=Math.max(1,Math.min(36,parseInt(this.value,10)||1)); lenAtual=null; lenDeck=null; lenPick=[]; $('lenRes').replaceChildren(); renderLenPick()});
$('lenBusca').addEventListener('input',function(){lenQ=this.value; renderLenLib()});
$('cForm').addEventListener('submit',salvarConsulta);
$('cMontarBtn').addEventListener('click',cMontar);
$('cAddBtn').addEventListener('click',function(){cLinhas.push(cLinhaNova(cBaralho==='cigano'?'l':'t','')); renderCLinhas()});
$('cMetodo').addEventListener('change',function(){});
$('cCancelar').addEventListener('click',function(){limparCForm(); renderCBaralho()});
$('cBusca').addEventListener('input',function(){cQ=this.value; renderConsultas()});
$('cFoto').addEventListener('change',async function(){
  var f=this.files&&this.files[0]; if(!f) return;
  $('cErro').textContent='';
  try{cFotoNova=await reduzirFoto(f,1280); cFotoRemover=false}catch(e){cFotoNova=null; $('cErro').textContent='Não consegui ler essa imagem. Tente outra foto.'}
  renderCFoto();
});
document.addEventListener('visibilitychange',function(){if(!document.hidden) renderNovos()});
setInterval(function(){if(!document.hidden&&viewAtual()==='hoje'){renderPainel()}},60000);
limparCForm();
