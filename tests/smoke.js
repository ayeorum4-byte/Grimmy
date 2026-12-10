const {chromium}=require('/opt/npm-tools/node_modules/playwright');
(async()=>{
  const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
  const out=[];
  for(const w of [360,400,820,1280]){
    const ctx=await b.newContext({viewport:{width:w,height:800},locale:'pt-BR'}), p=await ctx.newPage(), errs=[];
    p.on('pageerror',e=>errs.push('PAGEERR '+e.message)); p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text())});
    await p.goto('file:///home/claude/v4/dist/index.html'); await p.waitForTimeout(400);
    for(const v of ['hoje','taro','arcanos','cigano','consultas','calendario','biblioteca','receitas','rituais','estoque','deusas','roda','signos','mapa','perfil','numerologia','diario']){
      await p.evaluate(v=>{location.hash=v},v); await p.waitForTimeout(150);
      const r=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,vis:[...document.querySelectorAll('.view')].filter(x=>!x.hidden).length}));
      if(r.sw>r.cw||r.vis!==1) out.push(w+' '+v+' overflow/vis '+JSON.stringify(r));
    }
    if(errs.length) out.push(w+' errors: '+errs.slice(0,6).join(' | '));
    await ctx.close();
  }
  await b.close(); console.log(out.length?out.join('\n'):'SMOKE OK');
})();
