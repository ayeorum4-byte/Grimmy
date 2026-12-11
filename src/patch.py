import re,sys
S='/home/claude/v4/src/'
def rd(f): return open(S+f,encoding='utf8').read()
def rep(s,a,b,cnt=1):
    assert s.count(a)==cnt, (s.count(a),a[:80])
    return s.replace(a,b)
js=rd('base.js'); body=rd('base_body.html'); head=rd('base_head.html')

# --- JS patches ---
js=rep(js,"var tr=p<0.5?' transform=\"translate(20 0) scale(-1 1)\"':'';","var tr=((p<0.5)!==(HEMI==='norte'))?' transform=\"translate(20 0) scale(-1 1)\"':'';")
i=js.index("translate(300 0)"); 
m=re.search(r"p<0\.5\?(' transform=\"translate\(300 0\)[^']*')",js)
assert m, 'moonHero'
js=js.replace("p<0.5?"+m.group(1),"((p<0.5)!==(HEMI==='norte'))?"+m.group(1),1)
js=rep(js,"sabaDoDia(calM,d)","sabaDoDia(calM,d,calY)")
js=rep(js,"sabaDoDia(dt.getMonth(),dt.getDate())","sabaDoDia(dt.getMonth(),dt.getDate(),dt.getFullYear())")
js=rep(js,"function saveLocal(a){mem=a;try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}",
 "function saveLocal(a){mem=a;try{localStorage.setItem(KEY,JSON.stringify(a)); return true}catch(e){setStatus('cheio'); return false}}")
js=rep(js,"  erro:'Não consegui salvar agora. Tente de novo em instantes.'\n};","  erro:'Não consegui salvar agora. Tente de novo em instantes.',\n  cheio:'O navegador não deixou gravar: o espaço acabou ou o modo privado bloqueia. Exporte seus dados no Perfil.'\n};")
js=rep(js,"var VIEWS=['hoje','taro','calendario','biblioteca','receitas','rituais','estoque','diario'];",
 "var VIEWS=['hoje','taro','arcanos','cigano','consultas','calendario','biblioteca','receitas','rituais','estoque','deusas','roda','signos','perfil','numerologia','mapa','diario'];")
js=rep(js,"var TABOF={hoje:'hoje',taro:'taro',calendario:'calendario',biblioteca:'acervo',receitas:'acervo',rituais:'acervo',estoque:'acervo',diario:'diario'};",
 "var TABOF={hoje:'hoje',taro:'oraculos',arcanos:'oraculos',cigano:'oraculos',consultas:'oraculos',calendario:'calendario',biblioteca:'acervo',receitas:'acervo',rituais:'acervo',estoque:'acervo',deusas:'acervo',roda:'acervo',signos:'acervo',perfil:'eu',numerologia:'eu',mapa:'mapa',diario:'diario'};")
js=rep(js,"var SUBS=[['biblioteca','Biblioteca'],['receitas','Receitas'],['rituais','Rituais'],['estoque','Estoque']];",
 "var SUBGR={acervo:[['biblioteca','Biblioteca'],['receitas','Receitas'],['rituais','Rituais'],['estoque','Estoque'],['deusas','Deusas'],['roda','Roda do Ano'],['signos','Signos']],oraculos:[['taro','Tarô'],['arcanos','Arcanos'],['cigano','Cigano'],['consultas','Consultas']],eu:[['perfil','Perfil'],['numerologia','Numerologia'],['mapa','Mapa astral']]};")
js=rep(js,"  SUBS.forEach(function(s){n.append(el('a',{href:'#'+s[0],'data-s':s[0]},s[1]))});",
 "  (SUBGR[n.getAttribute('data-sub')||'acervo']).forEach(function(s){n.append(el('a',{href:'#'+s[0],'data-s':s[0]},s[1]))});")
js=rep(js,"  if(v==='calendario') renderCal();\n  window.scrollTo(0,0);","  if(v==='calendario') renderCal();\n  renderView(v);\n  window.scrollTo(0,0);")
js=rep(js,"  atualizarBadges(); atualizarTenho();\n  if(editId==null) renderEntradas();","  atualizarBadges(); atualizarTenho();\n  renderNovos();\n  if(editId==null) renderEntradas();")
js=rep(js,"document.addEventListener('visibilitychange',function(){if(!document.hidden){renderMoon(); renderCarta(); renderFaseRituais(); renderRoda(); renderCal()}});",
 "document.addEventListener('visibilitychange',function(){if(!document.hidden){renderMoon(); renderCarta(); renderFaseRituais(); renderRoda(); renderCal()}});")
# remove the base abrirRef (overridden anyway) is kept; modules inserted before init
init="renderMoon(); renderTaro(); renderLib();"
assert js.count(init)==1
mods=''.join(rd(f)+'\n' for f in ['n_astro_data.js','n_cidades.js','n_deusas1.js','n_deusas2.js','n_sabas.js','n_num_data.js','n_arc_data.js','n_len_data.js','n_engine.js','n_art2.js','n_ui1.js','n_ui2.js','n_ui3.js','n_astro.js','n_init.js'])
js=js.replace(init,mods+init)
js=rep(js,"renderMoon(); renderTaro(); renderLib(); renderReceitas(); renderRituais(); renderRoda(); renderCal(); renderEstoque(); renderEntradas(); renderRefPend(); renderCarta(); renderFaseRituais(); renderHojeExtra(); renderTaroHist(); route(); startStore();",
 "renderMoon(); renderTaro(); renderLib(); renderReceitas(); renderRituais(); renderRoda(); renderCal(); renderEstoque(); renderEntradas(); renderRefPend(); renderCarta(); renderFaseRituais(); renderHojeExtra(); renderTaroHist(); renderNovos(); route(); startStore();")

# --- body patches ---
body=rep(body,'<p class="date" id="date"></p>','<p class="date" id="date"></p>\n    <a class="perfil-link" href="#perfil">Perfil</a>')
body=rep(body,'<p class="fine">Fase calculada pelo ciclo médio da lua, vista do hemisfério sul. As datas podem errar até cerca de meio dia. A roda do ano segue o hemisfério sul, com datas aproximadas.</p>',
 '<p class="fine" id="hojeNota"></p>\n\n    <h2 class="sec">Hoje no grimório</h2>\n    <div id="painel"></div>\n    <div id="seuDia"></div>\n    <div id="ceuHoje"></div>')
body=rep(body,'<h2 class="sec">Carta do dia</h2>\n    <div id="cartaBox"></div>','<h2 class="sec">Carta do dia</h2>\n    <div id="cartaBox"></div>\n\n    <h2 class="sec">Carta cigana do dia</h2>\n    <div id="lenBox"></div>')
body=rep(body,'<section id="v-taro" class="view" aria-label="Tarô" hidden>\n    <h1 class="sec-lg">Tarô</h1>','<section id="v-taro" class="view" aria-label="Tarô" hidden>\n    <div class="subnav" data-sub="oraculos"></div>\n    <h1 class="sec-lg">Tarô</h1>')
newb=rd('new_body.html')
body=rep(body,'  </section>\n</div>\n\n<nav class="tabs"','  </section>\n'+newb+'</div>\n\n<nav class="tabs"')
body=rep(body,'<p class="fine" style="margin-top:0">Hemisfério sul. As datas oscilam um dia de um ano pro outro.</p>\n    <dl class="next" id="roda"></dl>','<p class="fine" id="rodaNota" style="margin-top:0"></p>\n    <dl class="next" id="roda"></dl>')
body=rep(body,'<li><a href="#taro" data-tab="taro">','<li><a href="#mapa" data-tab="mapa"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 3v4.5M12 16.5V21M3 12h4.5M16.5 12H21"/></svg>Mapa</a></li>\n    <li><a href="#taro" data-tab="oraculos">')
body=rep(body,'    <dl class="next">\n      <div><dt>Próxima lua cheia','    <h2 class="sec" style="margin-top:6px">Seu mapa astral</h2>\n    <div id="mapaHoje"></div>\n\n    <dl class="next">\n      <div><dt>Próxima lua cheia')
body=rep(body,'</svg>Tarô</a></li>','</svg>Oráculos</a></li>')
head=rep(head,'</style>\n</head>' if '</style>\n</head>' in head else '</style>', rd('new.css')+'</style>\n</head>' if '</style>\n</head>' in head else rd('new.css')+'</style>', cnt=head.count('</style>\n</head>' if '</style>\n</head>' in head else '</style>')) if False else head
# insert CSS before the LAST </style>
k=head.rindex('</style>'); head=head[:k]+rd('new.css')+head[k:]
open(S+'../out_head.html','w',encoding='utf8').write(head)
open(S+'../out_body.html','w',encoding='utf8').write(body)
open(S+'../out.js','w',encoding='utf8').write(js)
print('ok',len(js))
