const {chromium}=require('/opt/npm-tools/node_modules/playwright');
let pass=0,fail=[]; const ok=(c,m)=>{c?pass++:fail.push(m)};
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 for(const w of [360,1280]){
 const ctx=await b.newContext({viewport:{width:w,height:900},locale:'pt-BR'}),p=await ctx.newPage(),errs=[];
 await p.route(/fonts\./,r=>r.abort()); p.on('pageerror',e=>errs.push(e.message));
 const go=async h=>{await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(150)}, tx=async s=>(await p.locator(s).first().innerText());
 await p.goto('file:///home/claude/v4/dist/index.html');await p.waitForTimeout(400);
 // Hoje: céu
 ok(/Sol em/.test(await tx('#ceuHoje'))&&/Lua em/.test(await tx('#ceuHoje')),w+' céu de hoje');
 // perfil com mapa de referência (01/01/2000 12:00 UTC, 0,0)
 await go('perfil');
 await p.fill('#pfNome','Teste Referência'); await p.fill('#pfNasc','2000-01-01');
 await p.locator('#pfNatal summary').click();
 await p.fill('#nHora','12:00'); await p.fill('#nFuso','0');
 await p.click('#pfSalvar'); ok(/cidade ou informe/.test(await tx('#pfErro')),w+' hora exige local');
 await p.selectOption('#nCid','x'); await p.fill('#nLat','0'); await p.fill('#nLon','0'); await p.click('#pfSalvar'); await p.waitForTimeout(250);
 ok(/Perfil salvo/.test(await tx('#pfErro')),w+' perfil com hora salvo');
 await go('mapa');
 const txt=(await tx('#mapaRes')).replace(/\s+/g,' ');
 const esperado=[['Sol','10°22′ Capricórnio'],['Lua','13°19′ Escorpião'],['Mercúrio','1°53′ Capricórnio'],['Vênus','1°33′ Sagitário'],['Marte','27°57′ Aquário'],['Júpiter','25°15′ Áries'],['Saturno','10°23′ Touro'],['Urano','14°48′ Aquário'],['Netuno','3°11′ Aquário'],['Plutão','11°27′ Sagitário']];
 for(const [n,e] of esperado){ ok(txt.includes(e),w+' '+n+' em '+e); }
 ok(await p.locator('#mapaRes .mapa-roda svg text.mp-gp').count()===11,w+' 11 glifos na roda');
 ok(await p.locator('#mapaRes .mapa-roda svg text.mp-gs').count()===12,w+' 12 signos na roda');
 ok(/Ascendente/.test(txt)&&/Meio do céu/.test(txt)&&/casa \d/i.test(txt),w+' ascendente, MC e casas');
 ok(await p.locator('#mapaRes .asp-l li').count()>=3,w+' aspectos');
 ok(await p.locator('#mapaRes .balanco .bar').count()===7,w+' equilíbrio');
 // Asc esperado 11.37° => Áries 11°
 ok(/Ascendente\s*♈\s*Áries|♈︎ Áries/.test(txt)||/Áries/.test(txt.split('Ascendente')[1]||''),w+' ascendente em Áries');
 const h1=await tx('#mapaRes ul.lib'); 
 await p.click('#mapaCasas button:has-text("Casas iguais")'); await p.waitForTimeout(150);
 ok(await p.locator('#mapaRes .mapa-roda svg line.mp-c').count()===12,w+' 12 cúspides');
 await p.locator('#mapaRes ul.lib details').first().evaluate(d=>d.open=true);
 ok(/estilo/.test(await tx('#mapaRes ul.lib details[open]')),w+' interpretação composta');
 const ov=await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth); ok(!ov,w+' sem overflow no mapa');
 // arquétipos
 ok(/Arquétipos de afinidade/i.test(await tx('#mapaRes')),w+' seção arquétipos');
 await p.click('#mapaRes .acts button'); await p.waitForTimeout(250);
 ok(/diario/.test(await p.evaluate(()=>location.hash))&&/Mapa astral de/.test(await p.inputValue('#texto')),w+' anotar mapa no diário');
 // Hoje mostra "No seu mapa"
 await go('hoje'); ok(/No seu mapa: Sol em Capricórnio, Lua em Escorpião, ascendente em Áries/.test(await tx('#ceuHoje')),w+' céu mostra mapa pessoal');
 // pessoa sem hora com Lua trocando de signo: 2000-01-01 (Lua 223° ~ Escorpião -> 235°?) busca dia com troca
 await go('perfil');
 await p.fill('#pfNome2','Sem Hora'); await p.fill('#pfNasc2','2000-01-02'); await p.click('#pfSalvar2'); await p.waitForTimeout(250);
 await go('mapa'); await p.selectOption('#mapaPerfil',{label:'Sem Hora'}); await p.waitForTimeout(200);
 const t2=(await tx('#mapaRes')).replace(/\s+/g,' ');
 ok(/sem hora/i.test(t2)&&/não dá pra calcular o ascendente/.test(t2),w+' aviso sem hora');
 ok(await p.locator('#mapaRes svg text.mp-ang').count()===0,w+' sem AC/MC sem hora');
 // cidade preenche coordenadas
 await go('perfil'); await p.locator('#pfNatal2 summary').click(); await p.selectOption('#nCid2',{label:'Barreiras (BA)'});
 ok(await p.inputValue('#nLat2')==='-12.15'&&await p.inputValue('#nLon2')==='-44.99',w+' cidade preenche coordenadas');
 // signos
 await go('signos'); ok(await p.locator('#sgSignos > li').count()===12&&await p.locator('#sgArq > li').count()===12&&await p.locator('#sgCasas > li').count()===12&&await p.locator('#sgPlan > li').count()===11,w+' listas signos');
 await p.fill('#sgBusca','herói'); await p.waitForTimeout(150); ok(await p.locator('#sgArq > li').count()===1&&await p.locator('#sgSignos > li').count()>=1,w+' busca herói');
 ok(!(await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth)),w+' sem overflow em signos');
 ok(errs.length===0,w+' erros: '+errs.join('|'));
 await ctx.close();}
 await b.close(); console.log('PASS',pass,'FAIL',fail.length); fail.forEach(f=>console.log(' -',f));
})().catch(e=>{console.log('CRASH',e.message.split('\n')[0]);process.exit(1)});
