/* ===================== EMBLEMAS (desenhos próprios, sem imagens externas) ===================== */
var ICONS_D={
coruja:'<path d="M16 14l-3-5 6 3M32 14l3-5-6 3"/><path d="M14 16c0-4 4-6 10-6s10 2 10 6v14c0 6-4 10-10 10s-10-4-10-10z"/><circle cx="19" cy="21" r="4"/><circle cx="29" cy="21" r="4"/><path d="M24 24v5M20 34l4 3 4-3"/>',
arco:'<path d="M14 8c14 4 14 28 0 32"/><path d="M14 8v32M10 24h28M33 19l5 5-5 5"/>',
concha:'<path d="M24 38L10 24c0-8 6-14 14-14s14 6 14 14z"/><path d="M24 38V12M17 36l-4-20M31 36l4-20"/>',
espiga:'<path d="M24 42V10"/><path d="M24 14c-5-1-7-4-7-8 5 1 7 4 7 8zM24 14c5-1 7-4 7-8-5 1-7 4-7 8zM24 22c-5-1-7-4-7-8 5 1 7 4 7 8zM24 22c5-1 7-4 7-8-5 1-7 4-7 8zM24 30c-5-1-7-4-7-8 5 1 7 4 7 8zM24 30c5-1 7-4 7-8-5 1-7 4-7 8z"/>',
romã:'<circle cx="24" cy="27" r="13"/><path d="M19 15l2-5 3 3 3-3 2 5"/><path d="M24 14v6M17 27h14"/>',
pavao:'<path d="M24 40V24"/><ellipse cx="24" cy="15" rx="6" ry="9"/><circle cx="24" cy="14" r="3"/><path d="M12 32c-4-8 0-16 6-18M36 32c4-8 0-16-6-18"/>',
chama:'<path d="M24 42c-8 0-12-6-12-12 0-8 8-10 8-20 6 4 8 10 7 14 2-1 3-3 3-5 4 4 6 8 6 11 0 6-4 12-12 12z"/><path d="M24 42c-3 0-5-2-5-5 0-4 5-6 5-10 3 3 5 6 5 10 0 3-2 5-5 5z"/>',
tochas:'<path d="M16 42l4-16M32 42l-4-16"/><path d="M13 22c0-5 3-7 4-12 3 3 5 6 5 10 0 3-2 5-5 5-2 0-4-1-4-3zM29 22c0-5 3-7 4-12 3 3 5 6 5 10 0 3-2 5-5 5-2 0-4-1-4-3z"/>',
flor:'<circle cx="24" cy="22" r="4"/><path d="M24 18c-4-8 8-8 0 0zM28 22c8-4 8 8 0 0zM24 26c4 8-8 8 0 0zM20 22c-8 4-8-8 0 0z"/><path d="M24 30v12M24 36c-4-1-6-3-6-6M24 38c4-1 6-3 6-6"/>',
trono:'<path d="M14 40V18c0-4 4-6 10-6s10 2 10 6v22M14 30h20M14 40h20"/><path d="M20 18v12M28 18v12"/>',
vaca:'<circle cx="24" cy="24" r="7"/><path d="M10 12c0 10 6 16 14 16s14-6 14-16"/><path d="M24 31v10"/>',
gato:'<path d="M12 16l4 6 8-3 8 3 4-6v18c0 5-5 8-12 8s-12-3-12-8z"/><circle cx="19" cy="28" r="1.5"/><circle cx="29" cy="28" r="1.5"/><path d="M24 31v3M20 36c2 2 6 2 8 0"/>',
cesta:'<path d="M12 22h24l-3 18H15z"/><path d="M16 22c0-8 4-12 8-12s8 4 8 12M12 30h24"/>',
leoa:'<circle cx="24" cy="24" r="15"/><circle cx="24" cy="26" r="8"/><path d="M20 24h.1M28 24h.1M24 28v3M21 33c2 1 4 1 6 0"/>',
pluma:'<path d="M34 8C18 10 12 24 12 40c14 0 22-10 22-32z"/><path d="M12 40L28 20"/>',
corvo:'<path d="M10 30c2-10 10-16 18-14l8-4-3 8c4 6 0 14-8 16l-3 8-3-8c-4 0-7-2-9-6z"/><circle cx="29" cy="19" r="1.2"/>',
cavalo:'<path d="M14 40c0-12 2-20 10-28l4-2 2 6 6 4v8l-6 2c-2 2-2 6 0 10"/><circle cx="28" cy="17" r="1.2"/>',
caldeirao:'<path d="M10 20h28v6c0 8-6 14-14 14S10 34 10 26z"/><path d="M8 20h32M16 16c0-4 2-4 2-8M24 16c0-4 2-4 2-8M32 16c0-4 2-4 2-8"/>',
onda:'<path d="M6 16c6-8 10 8 16 0s10 8 16 0M6 26c6-8 10 8 16 0s10 8 16 0M6 36c6-8 10 8 16 0s10 8 16 0"/>',
roca:'<path d="M24 8v34M18 42h12"/><path d="M24 12c-6 2-8 8-6 14M24 12c6 2 8 8 6 14"/><circle cx="24" cy="31" r="3"/>',
meia:'<circle cx="24" cy="24" r="14"/><path d="M24 10v28"/><path class="fk" d="M24 10a14 14 0 0 1 0 28z"/>',
maca:'<path d="M24 16c-4-3-12-2-12 8 0 8 6 16 12 16s12-8 12-16c0-10-8-11-12-8z"/><path d="M24 16c0-4 2-6 5-7"/>',
floco:'<path d="M24 6v36M8 15l32 18M8 33l32-18"/><path d="M20 9l4 4 4-4M20 39l4-4 4 4"/>',
lotus:'<path d="M24 38c-8 0-14-6-14-12 6 0 10 3 14 12zM24 38c8 0 14-6 14-12-6 0-10 3-14 12z"/><path d="M24 38c-6-6-6-16 0-26 6 10 6 20 0 26z"/><path d="M8 42h32"/>',
espada:'<path d="M24 6v28M18 34h12M24 34v8"/><path d="M21 12h6"/>',
raio:'<path d="M28 6L14 26h9l-3 16 14-22h-9z"/>',
espelho:'<circle cx="24" cy="18" r="11"/><path d="M24 29v13M19 42h10"/><path d="M19 14c2-3 5-4 8-3"/>',
cuia:'<path d="M8 22h32c0 10-7 18-16 18S8 32 8 22z"/><path d="M16 14c0-3 3-3 3-6M24 14c0-3 3-3 3-6M32 14c0-3 3-3 3-6"/>',
nuvem:'<path d="M14 34a8 8 0 0 1 2-16 10 10 0 0 1 19 3 7 7 0 0 1-2 13z"/>',
escudo:'<path d="M24 6l14 5v12c0 9-6 15-14 19-8-4-14-10-14-19V11z"/><path d="M24 14v20M16 22h16"/>'
};
ICONS_D['romã']=ICONS_D['romã']; ICONS_D.roma=ICONS_D['romã'];
function emblemaDeusa(d,px){
  var ic=ICONS_D[d.ic]||ICONS_D.lotus, c=d.hex||'#7A6A9A';
  return '<svg class="emb" viewBox="0 0 48 48" width="'+px+'" height="'+px+'" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="'+c+'" fill-opacity=".14" stroke="'+c+'" stroke-width="1"/><g transform="translate(6 6) scale(.75)" fill="none" stroke="'+c+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="--fk:'+c+'">'+ic.replace(/class="fk"/g,'fill="'+c+'"')+'</g></svg>';
}
var LEN_IC=[null,
'<path d="M14 42V8M14 8h22l-5 6 5 6H14"/>',
'<circle cx="18" cy="18" r="6"/><circle cx="30" cy="18" r="6"/><circle cx="18" cy="30" r="6"/><circle cx="30" cy="30" r="6"/><path d="M24 24l8 16"/>',
'<path d="M8 30h32l-5 10H13zM24 8v22M24 10l12 14H24M24 14L14 26h10"/>',
'<path d="M8 24L24 10l16 14M12 22v18h24V22M20 40V30h8v10"/>',
'<path d="M24 42V26"/><circle cx="24" cy="16" r="10"/><path d="M24 30l-6-5M24 32l6-5"/>',
'<path d="M14 34a8 8 0 0 1 2-16 10 10 0 0 1 19 3 7 7 0 0 1-2 13z"/>',
'<path d="M12 40c0-10 24-4 24-14S12 22 14 12c1-5 8-5 10-2"/><circle cx="14" cy="14" r="1"/>',
'<path d="M20 6h8l8 10-6 26H18L12 16z"/><path d="M24 16v14M19 21h10"/>',
'<circle cx="24" cy="14" r="4"/><circle cx="16" cy="18" r="4"/><circle cx="32" cy="18" r="4"/><path d="M24 22v6M16 22l8 10M32 22l-8 10M20 42l4-12 4 12z"/>',
'<path d="M14 42L30 10c6 2 10 8 8 14-4-4-8-4-12-2"/>',
'<path d="M14 40l10-14c4-6 8-4 8-12M30 8l6 2-2 6"/>',
'<path d="M8 20c4-6 8-6 10 0 2-6 6-6 10 0M22 34c4-6 8-6 10 0 2-6 6-6 10 0"/>',
'<circle cx="24" cy="16" r="7"/><path d="M14 40c0-8 4-12 10-12s10 4 10 12"/>',
'<path d="M10 10l10 8h8l10-8-2 18-12 12-12-12z"/><path d="M20 28h8"/>',
'<circle cx="14" cy="14" r="5"/><circle cx="34" cy="14" r="5"/><circle cx="24" cy="26" r="14"/><circle cx="19" cy="24" r="1.5"/><circle cx="29" cy="24" r="1.5"/><ellipse cx="24" cy="31" rx="4" ry="3"/>',
'<polygon points="24,6 28,18 40,18 30,26 34,38 24,30 14,38 18,26 8,18 20,18"/>',
'<path d="M12 20c8-8 18-6 22 2l6-2-6 6c-2 6-8 8-14 6M20 30l-2 12M24 32l2 10"/>',
'<path d="M12 12l6 6h12l6-6v14c0 8-6 14-12 14S12 34 12 26z"/><circle cx="20" cy="26" r="1.5"/><circle cx="28" cy="26" r="1.5"/><ellipse cx="24" cy="33" rx="3" ry="2"/>',
'<path d="M16 42V14l-4-2V6h6v4h4V6h4v4h4V6h6v6l-4 2v28zM22 42V32h4v10"/>',
'<path d="M24 42V24"/><circle cx="24" cy="16" r="6"/><circle cx="12" cy="30" r="4"/><circle cx="36" cy="30" r="4"/><path d="M12 34v8M36 34v8"/>',
'<path d="M4 40L18 14l8 14 6-8 12 20z"/>',
'<path d="M24 42V26M24 26L12 10M24 26L36 10"/><path d="M12 16v-6h6M30 10h6v6"/>',
'<ellipse cx="22" cy="28" rx="12" ry="8"/><circle cx="32" cy="22" r="4"/><circle cx="34" cy="16" r="3"/><path d="M10 30c-4 0-6 4-4 8"/>',
'<path d="M24 40C8 28 8 12 18 12c4 0 6 3 6 6 0-3 2-6 6-6 10 0 10 16-6 28z"/>',
'<circle cx="19" cy="26" r="10"/><circle cx="29" cy="26" r="10"/><path d="M19 12l-3-5h6z"/>',
'<path d="M8 12c6-2 12-2 16 2 4-4 10-4 16-2v26c-6-2-12-2-16 2-4-4-10-4-16-2z"/><path d="M24 14v26"/>',
'<rect x="6" y="12" width="36" height="26" rx="2"/><path d="M6 14l18 14 18-14"/>',
'<circle cx="24" cy="12" r="6"/><path d="M12 42V28c0-6 5-10 12-10s12 4 12 10v14"/>',
'<circle cx="24" cy="12" r="6"/><path d="M24 18l-12 24h24z"/>',
'<path d="M24 42V22M24 22c-8 0-10-8-10-14 6 2 10 6 10 14zM24 22c8 0 10-8 10-14-6 2-10 6-10 14zM24 22c-3-4-3-10 0-16 3 6 3 12 0 16z"/>',
'<circle cx="24" cy="24" r="8"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4"/>',
'<path d="M32 40C18 40 10 30 10 22S18 6 30 8C22 14 22 30 32 40z"/>',
'<circle cx="16" cy="16" r="8"/><path d="M22 22l18 18M32 32l-4 4M38 38l-4 4"/>',
'<path d="M8 24c8-10 20-10 28 0-8 10-20 10-28 0zM36 24l6-8v16z"/><circle cx="16" cy="22" r="1.2"/>',
'<circle cx="24" cy="10" r="4"/><path d="M24 14v28M14 22h20M10 32c2 8 8 10 14 10s12-2 14-10"/>',
'<path d="M24 6v36M12 18h24"/>'];
function lenCartaEl(n,o){
  o=o||{};
  var c=LEN[n-1], cls={'+':'s-copas','-':'s-paus','neutra':'s-ouros'}[c.pol];
  var d=el('div',{class:'face len '+cls+(o.sm?' sm':'')+(o.novo?' novo':''),role:'img','aria-label':c.n+', '+c.nome});
  if(o.i!=null) d.style.setProperty('--i',o.i);
  d.innerHTML='<div class="in"><p class="num">'+c.n+' · '+c.bar+'</p><div class="art"><svg viewBox="0 0 48 48" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'+LEN_IC[n]+'</svg></div><p class="cname">'+c.nome+'</p></div>';
  return d;
}
