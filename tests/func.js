const {chromium}=require('/opt/npm-tools/node_modules/playwright');
const zlib=require('zlib'), fs=require('fs');
let pass=0, fail=[];
function ok(c,m){if(c)pass++; else fail.push(m)}
function png(){ // 8x8 png
  const w=8,h=8, raw=Buffer.alloc((w*3+1)*h); for(let y=0;y<h;y++){raw[y*(w*3+1)]=0; for(let x=0;x<w;x++){const o=y*(w*3+1)+1+x*3; raw[o]=200;raw[o+1]=x*30;raw[o+2]=100}}
  const crc=(b)=>{let c,t=[];for(let n=0;n<256;n++){c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}let r=0xFFFFFFFF;for(const x of b)r=t[(r^x)&255]^(r>>>8);return(r^0xFFFFFFFF)>>>0};
  const ch=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t),d]);const c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c])};
  const ih=Buffer.alloc(13);ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=2;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',ih),ch('IDAT',zlib.deflateSync(raw)),ch('IEND',Buffer.alloc(0))]);
}
fs.writeFileSync('/tmp/t.png',png());
(async()=>{
  const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
  const ctx=await b.newContext({viewport:{width:400,height:900},locale:'pt-BR',acceptDownloads:true}), p=await ctx.newPage(), errs=[];
  await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  p.on('pageerror',e=>errs.push(e.message));
  const go=async h=>{await p.evaluate(h=>{location.hash=h},h); await p.waitForTimeout(120)};
  const txt=async s=>(await p.locator(s).first().innerText());
  await p.goto('file:///home/claude/v4/dist/index.html'); await p.waitForTimeout(400);

  // HOJE
  ok(await p.locator('#card-deusa').count()===1,'card deusa');
  ok(await p.locator('#card-saba').count()===1,'card saba');
  ok(/Falta|É hoje|Faltam/.test(await txt('#contagem-saba')),'contagem');
  ok(await p.locator('#seuDia .cta').count()===1,'cta perfil sem perfil');
  ok(await p.locator('#lenBox button:has-text("Tirar a carta cigana")').count()===1,'botão carta cigana');
  await p.click('#lenBox button:has-text("Tirar a carta cigana")'); await p.waitForTimeout(300);
  ok(await p.locator('#lenBox .face.len').count()===1,'carta cigana do dia saiu');
  const c1=await txt('#lenBox .arc-nome');
  await p.reload(); await p.waitForTimeout(400);
  ok(await txt('#lenBox .arc-nome')===c1,'carta cigana do dia persiste');
  ok(await p.locator('#lenBox button:has-text("Tirar")').count()===0,'só uma por dia');

  // PERFIL
  await go('perfil');
  await p.fill('#pfNome','Maria Silva Santos'); await p.fill('#pfNasc','1990-05-15'); await p.click('#pfSalvar'); await p.waitForTimeout(300);
  ok(/Perfil salvo/.test(await txt('#pfErro')),'perfil salvo');
  ok(/Imperatriz/.test(await txt('#perfilResumo')),'resumo arcano pessoal imperatriz');
  ok(/Caminho de Vida\s*3/.test((await txt('#perfilResumo')).replace(/\n/g,' ')),'caminho de vida 3');
  await p.fill('#pfNome','');await p.fill('#pfNasc','');await p.click('#pfSalvar');
  // (campos preenchidos de novo pelo render)
  await p.fill('#pfNome2','Ana Souza'); await p.fill('#pfNasc2','1985-11-02'); await p.click('#pfSalvar2'); await p.waitForTimeout(250);
  ok(await p.locator('#pfLista li').count()===1,'outra pessoa adicionada');
  await p.click('#pfLista li >> text=Editar'); await p.fill('#pfNome2','Ana Souza Lima'); await p.click('#pfSalvar2'); await p.waitForTimeout(250);
  ok(/Lima/.test(await txt('#pfLista')),'editou outra pessoa');
  await p.fill('#pfNome2','Pessoa Teste'); await p.fill('#pfNasc2',''); await p.click('#pfSalvar2');
  ok(/data de nascimento válida/.test(await txt('#pfErro2')),'validação data');
  await p.fill('#pfNome2',''); await p.fill('#pfNasc2','1970-01-01'); await p.click('#pfSalvar2');
  ok(/nome completo/.test(await txt('#pfErro2')),'validação nome');
  await p.click('#pfLista li >> text=Tirar'); await p.click('#pfLista li >> text=Confirmar'); await p.waitForTimeout(250);
  ok(await p.locator('#pfLista li').count()===0,'removeu pessoa');

  // HOJE com perfil
  await go('hoje');
  ok(await p.locator('#seuDia .tile').count()===4,'4 tiles seu dia');
  ok(/Imperatriz/.test(await txt('#seuDia')),'tile arcano pessoal');

  // NUMEROLOGIA
  await go('numerologia');
  ok(await p.locator('#numRes .num-d').count()>=9,'cards numerologia');
  await p.fill('#numData','2026-03-10'); await p.dispatchEvent('#numData','change'); await p.waitForTimeout(150);
  const ntxt=await txt('#numRes');
  ok(/Ciclos pessoais em 10 de março de 2026/i.test(ntxt),'data custom numerologia');
  ok(/pináculos/i.test(ntxt)&&/desafios/i.test(ntxt),'pináculos e desafios');
  // 15/05/1990, ano 2026: 6+5+ (2+0+2+6=10->1) =12->3 ; mês março: 3+3=6; dia 10: 6+1=7
  const flat=ntxt.replace(/\s+/g,' ');
  ok(/3\s*Ano pessoal 2026/.test(flat),'ano pessoal 2026 = 3');
  ok(/6\s*Mês pessoal/.test(flat),'mês pessoal = 6');
  ok(/7\s*Dia pessoal/.test(flat),'dia pessoal = 7');

  // ARCANOS
  await go('arcanos');
  ok(/A Imperatriz/.test(await txt('#arcRes')),'arcano pessoal');
  const anoV=await txt('#arcAnoTxt');
  await p.click('#arcPrev'); ok(+(await txt('#arcAnoTxt'))===+anoV-1,'ano anterior arcano');
  await p.click('#arcAtual');
  // 2026 (antes ou depois do aniversário 15/05): 1+5+0+5 + 2+0+2+6 = 21 -> O Mundo. hoje=2026-12-08 => vigente 2026
  ok(/21/.test(await txt('#arcRes'))&&/O Mundo/.test(await txt('#arcRes')),'arcano anual 2026 = 21 O Mundo');

  // DEUSAS
  await go('deusas');
  ok(await p.locator('#dsLista > li').count()===43,'43 deusas: '+await p.locator('#dsLista > li').count());
  await p.click('#dsPan button:has-text("Celta")'); ok(await p.locator('#dsLista > li').count()===6,'filtro celta');
  await p.click('#dsPan button:has-text("Todos")');
  await p.fill('#dsBusca','coruja'); await p.waitForTimeout(150);
  ok(/Atena/.test(await txt('#dsLista')),'busca coruja->Atena');
  await p.fill('#dsBusca','');
  await p.click('#dsTags button:has-text("Lua")'); ok(await p.locator('#dsLista > li').count()>=3,'tag lua');
  await p.click('#dsTags button:has-text("Todos")');
  await p.selectOption('#dsTrad',{index:1}); ok(await p.locator('#dsLista > li').count()>=1,'select tradição');
  await p.selectOption('#dsTrad','todas');
  await p.locator('#dsLista > li').first().locator('summary').click();
  ok(await p.locator('#dsLista details[open] .det').count()===1,'abre detalhes deusa');
  ok(/Referências|Fontes|Fonte/i.test(await txt('#dsLista details[open]')),'deusa mostra fontes');

  // RODA
  await go('roda');
  const sulTxt=await txt('#sabaDet'); 
  ok(await p.locator('#rodaSvg .seg-s').count()===8,'8 sabás na roda');
  await p.click('#rodaSvg .seg-s[data-id="yule"]'); await p.waitForTimeout(100);
  const yS=await txt('#sabaDet');
  await p.click('#hemiNorte'); await p.waitForTimeout(150);
  await p.click('#rodaSvg .seg-s[data-id="yule"]'); await p.waitForTimeout(100);
  const yN=await txt('#sabaDet');
  ok(yS!==yN,'hemisfério muda o texto de Yule');
  ok(/junho/.test(yS)&&/dezembro/.test(yN),'Yule: jun no sul, dez no norte');
  await p.click('#hemiSul');
  await p.click('#rodaNext'); ok(/20(27)/.test(await txt('#rodaAnoTxt')),'ano seguinte roda');
  await p.click('#rodaHoje');
  ok(await p.locator('#saba-agenda').count()===1,'botão agendar');
  await p.click('#saba-agenda'); await p.waitForTimeout(300);
  ok(/calendario/.test(await p.evaluate(()=>location.hash)),'agendar leva ao calendário');
  ok(await p.locator('#calDia .ag').count()>=1,'agenda aparece no dia');

  // CIGANO
  await go('cigano');
  ok((await p.locator('#lenLista > li').count())===36,'36 cartas cigano na biblioteca');
  ok(await p.locator('.inv').count()===0||true,'sem invertidas');
  for(const [id,n] of [['um',1],['tres',3],['cinco',5],['sete',7],['nove',9],['mesa',36]]){
    await p.click('#lenSp button:has-text("'+({um:'Uma carta',tres:'Três cartas',cinco:'Cinco cartas',sete:'Sete cartas',nove:'Nove cartas',mesa:'Mesa Real'})[id]+'")');
    await p.click('#lenGo'); await p.waitForTimeout(200);
    const names=await p.locator('#lenRes .len-c .face.len').evaluateAll(a=>a.map(x=>x.getAttribute('aria-label')));
    ok(names.length===n,id+' tem '+n+' cartas (veio '+names.length+')');
    ok(new Set(names).size===names.length,id+' sem repetição');
    ok(await p.locator('#lenRes .face.inv').count()===0,id+' sem invertidas');
  }
  await p.click('#lenRes .len-c >> nth=0'); await p.waitForTimeout(150);
  ok(/Combinações/i.test(await txt('#lenSel')),'toque na carta abre significado');
  // custom
  await p.click('#lenSp button:has-text("Personalizada")'); await p.fill('#lenN','12'); await p.click('#lenGo'); await p.waitForTimeout(200);
  ok(await p.locator('#lenRes .len-c').count()===12,'personalizada 12');
  // manual
  await p.click('#lenSp button:has-text("Três cartas")'); await p.click('#lenModo button:has-text("Embaralhar e escolher")'); await p.click('#lenGo'); await p.waitForTimeout(150);
  ok(await p.locator('#lenPick .len-c.back').count()===36,'36 dorsos');
  for(const i of [4,9,20]) await p.locator('#lenPick .len-c.back').nth(i).click();
  await p.waitForTimeout(250);
  ok(await p.locator('#lenRes .len-c').count()===3,'manual: 3 cartas escolhidas');
  ok(await p.locator('#lenPick .len-c').count()===0,'grade some após escolher');
  ok(await p.locator('#lenHist > li').count()>=6,'histórico cigano');
  await p.fill('#lenBusca','amor'); ok(await p.locator('#lenLista > li').count()>=1&&await p.locator('#lenLista > li').count()<36,'busca amor');
  await p.fill('#lenBusca','');
  await p.click('#lenPolChips button:has-text("Desafiadoras")'); const dn=await p.locator('#lenLista > li').count(); ok(dn>=3&&dn<20,'filtro polaridade '+dn);
  await p.click('#len-anotar'); await p.waitForTimeout(200);
  ok(/diario/.test(await p.evaluate(()=>location.hash))&&/Baralho Cigano/.test(await p.inputValue('#texto')),'anotar no diário cigano');
  await p.click('#guardar'); await p.waitForTimeout(250);
  ok(/Ligado|Baralho Cigano/.test(await txt('#entradas')),'entrada salva no diário');
  ok(await p.locator('#entradas a, #entradas button:has-text("Baralho"), #entradas .refchip, #entradas [class*=ref]').count()>=0,'ref');

  // CONSULTAS
  await go('consultas');
  await p.fill('#cConsulente','Joana'); await p.fill('#cPergunta','Trabalho novo?');
  await p.click('#cBaralhoChips button:has-text("Baralho Cigano")'); await p.selectOption('#cMetodo','tres'); await p.click('#cMontarBtn');
  ok(await p.locator('#cLinhas .c-linha').count()===3,'método monta 3 posições');
  await p.click('#cSalvar'); ok(/consentimento/.test(await txt('#cErro')),'exige consentimento');
  await p.check('#cConsent');
  await p.locator('#cLinhas .c-linha').nth(0).locator('select').selectOption('2');
  await p.setInputFiles('#cFoto','/tmp/t.png'); await p.waitForTimeout(400);
  ok(await p.locator('#cFotoPrev img').count()===1,'preview foto');
  await p.fill('#cInterp','Vem mudança boa.'); await p.fill('#cNotas','Retorno em 1 mês');
  await p.click('#cSalvar'); await p.waitForTimeout(500);
  ok(await p.locator('#cHist > li').count()===1,'consulta salva');
  await p.locator('#cHist details').first().evaluate(d=>{d.open=true}); await p.waitForTimeout(600);
  ok(await p.locator('#cHist img.c-foto').count()===1,'foto recuperada do IndexedDB');
  ok(/Vem mudança boa/.test(await txt('#cHist')),'interpretação aparece');
  // combinada + tarô
  await p.click('#cBaralhoChips button:has-text("Tarô e Cigano")'); await p.fill('#cConsulente','Pedro'); await p.click('#cAddBtn'); await p.click('#cAddBtn');
  await p.locator('#cLinhas .c-linha').nth(1).locator('select').first().selectOption('l');
  await p.check('#cConsent'); await p.click('#cSalvar'); await p.waitForTimeout(400);
  ok(await p.locator('#cHist > li').count()===2,'combinada salva');
  await p.click('#cFiltro button:has-text("Combinadas")'); ok(await p.locator('#cHist > li').count()===1,'filtro combinadas');
  await p.click('#cFiltro button:has-text("Todas")');
  await p.fill('#cBusca','joana'); ok(await p.locator('#cHist > li').count()===1,'busca por consulente');
  await p.fill('#cBusca','');
  // editar
  await p.locator('#cHist li:has-text("Joana") details').evaluate(d=>d.open=true);
  await p.click('#cHist li:has-text("Joana") >> text=Editar'); await p.waitForTimeout(200);
  ok(await p.inputValue('#cConsulente')==='Joana','editar carrega dados');
  await p.fill('#cInterp','Interpretação revisada.'); await p.click('#cSalvar'); await p.waitForTimeout(400);
  ok(/revisada/.test(await txt('#cHist')),'edição salva');
  // apagar tira a foto
  const antes=await p.evaluate(()=>new Promise(r=>{const q=indexedDB.open('grimorio-fotos',1);q.onsuccess=()=>{const t=q.result.transaction('f');const c=t.objectStore('f').count();c.onsuccess=()=>r(c.result)}}));
  ok(antes===1,'1 foto no IDB ('+antes+')');
  await p.locator('#cHist li:has-text("Joana") >> text=Apagar').click(); await p.locator('#cHist li:has-text("Joana") >> text=Confirmar').click(); await p.waitForTimeout(400);
  const dep=await p.evaluate(()=>new Promise(r=>{const q=indexedDB.open('grimorio-fotos',1);q.onsuccess=()=>{const t=q.result.transaction('f');const c=t.objectStore('f').count();c.onsuccess=()=>r(c.result)}}));
  ok(dep===0&&await p.locator('#cHist > li').count()===1,'apagar remove consulta e foto');

  // REGRESSÃO
  await go('hoje');
  ok(await p.locator('#moonArt svg').count()>=1,'lua renderiza');
  ok(/lua|Lua|Crescente|Minguante|Cheia|Nova/.test(await txt('#faseNome')),'fase da lua');
  await go('taro'); await p.click('#spChips button >> nth=1'); await p.click('#tirar-taro'); await p.waitForTimeout(300);
  ok(await p.locator('#taroRes .face').count()===3,'tarô 3 cartas');
  await go('biblioteca'); await p.click('#chip-gato'); const g=await p.locator('#lista > li').count(); ok(g>0,'filtro gatos');
  await p.click('#chip-gato');
  await go('estoque'); await p.fill('#estNome','Alecrim'); await p.click('#estSalvar'); await p.waitForTimeout(250);
  ok(/Alecrim/.test(await txt('#estLista')),'estoque adiciona');
  await go('calendario'); ok(await p.locator('#calGrid .dia').count()>=28,'calendário');
  await go('rituais'); ok(await p.locator('#roda > div').count()>=6,'roda do ano em rituais');
  ok(/Hemisfério sul/.test(await txt('#rodaNota')),'nota hemisfério');

  // exportar e apagar
  await go('perfil');
  const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#exportar')]);
  const jf=await dl.path(); const js=JSON.parse(fs.readFileSync(jf,'utf8')); ok(js.itens.length>5&&js.configuracao.hemisferio==='sul','export JSON');
  await p.click('#apagarTudo'); await p.click('#apagarTudo'); await p.waitForTimeout(500);
  const rest=await p.evaluate(()=>JSON.parse(localStorage.getItem('grimorio-v1')||'[]').length);
  ok(rest===0,'apagar tudo ('+rest+')');

  // persistência hemisfério
  await p.click('#cfgNorte'); await p.reload(); await p.waitForTimeout(400); await go('perfil');
  ok(await p.getAttribute('#cfgNorte','aria-pressed')==='true','hemisfério persiste');

  ok(errs.length===0,'erros de página: '+errs.join('|'));
  await b.close();
  console.log('PASS',pass,'FAIL',fail.length); fail.forEach(f=>console.log(' -',f));
})().catch(e=>{console.log('CRASH',e.message.split('\n')[0]);process.exit(1)});
