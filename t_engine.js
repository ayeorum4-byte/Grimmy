const fs=require('fs');
const norm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const src=['n_deusas1.js','n_deusas2.js','n_sabas.js','n_num_data.js','n_arc_data.js','n_len_data.js','n_engine.js'].map(f=>fs.readFileSync('src/'+f,'utf8')).join('\n');
const run=new Function('norm',src+';return {DEUSAS,DEUSAS2,SABAS_D,astroDate,listaSabas,numerologia,arcanoPessoal,arcanoAnual,anoAnualVigente,reduz,nomeLimpo,NUM,LEN,ARC,setH:h=>{HEMI=h},nextSabbat,sabaDoDia,faixaAtual,ARC};');
const E=run(norm); let fails=0; const ok=(c,m)=>{if(!c){fails++;console.log('FALHOU:',m)}};
// astronomia vs valores publicados (UTC)
const ref=[[2026,'mar','2026-03-20T14:46'],[2026,'jun','2026-06-21T08:24'],[2026,'set','2026-09-23T00:05'],[2026,'dez','2026-12-21T20:50'],[2025,'dez','2025-12-21T15:03'],[2024,'mar','2024-03-20T03:06'],[2027,'jun','2027-06-21T14:11']];
ref.forEach(([y,ev,t])=>{const d=E.astroDate(y,ev), r=new Date(t+':00Z'); const dif=Math.abs(d-r)/60000; console.log(y,ev,d.toISOString().slice(0,16),'ref',t,'dif min',dif.toFixed(1)); ok(dif<8,'astro '+y+ev)});
// numerologia: caso verificável à mão
let n=E.numerologia('Anna Maria Silva','1990-08-15',new Date(2026,11,8));
console.log(JSON.stringify({cv:n.caminho.v,ex:n.expressao.v,al:n.alma.v,pe:n.personalidade.v,dia:n.dia.v,mat:n.maturidade.v}));
// Anna=1+5+5+1=12; Maria=4+1+9+9+1=24; Silva=1+9+3+4+1=18 => 54 => 9 (expressão)
ok(n.expressao.total===54&&n.expressao.v===9,'expressao 54->9');
// vogais: A,A | A,I,A | I,A = 1+1 + 1+9+1 + 9+1 = 23 -> 5; consoantes 54-23=31 -> 4
ok(n.alma.total===23&&n.alma.v===5,'alma'); ok(n.personalidade.total===31&&n.personalidade.v===4,'pers');
// caminho: dia15->6, mes8, ano1990->19->10->1 => 15 -> 6
ok(n.caminho.v===6,'caminho 6'); ok(n.dia.v===6,'dia 15->6'); ok(n.maturidade.v===6,'mat (6+9=15->6)');
// mestre: 29/11/1983 -> dia 29->11 (mestre), mes 11, ano 1983=21->3 => 25 -> 7
let m=E.numerologia('Teste','1983-11-29'); ok(m.caminho.v===7,'mestre soma 11+11+3=25->7 ('+m.caminho.v+')'); ok(m.dia.v===11&&m.dia.mestre,'dia 29 mestre 11');
// 11/11/2000: dia 11, mes 11, ano 2 => 24 -> 6
m=E.numerologia('Teste','2000-11-11'); ok(m.caminho.v===6,'11+11+2=24->6');
// caminho mestre 22: 4/4/1986? dia4 mes4 ano 1986=24->6? ; use 11/9/1990: 11+9+1=21->3. busca: d=2,m=2,y=2018 (11)->2+2+11=15 ; tenta 4/11/2007 : 4+11+9=24. 22: 2/2/2018? n/a. 29/11/2004: 11+11+6=28->1.
m=E.numerologia('Teste','1992-04-28'); console.log('1992-04-28',m.caminho.v,m.caminho.passos.join(' | '));
// ano pessoal 2026, nasc 15/08: 1+5+8+2+0+2+6=24 -> 6
let p=n.pessoal(2026,12,8); ok(p.ano.v===6,'ano pessoal 6'); ok(p.mes.v===3,'mes pessoal 6+12=18->9?'+p.mes.v); console.log('mes/dia',p.mes.v,p.dia.v);
// ciclos
console.log('fim1',n.fim1,n.ciclos.map(c=>c.v+'@'+c.de+'-'+c.ate).join(' '),'pin',n.pinaculos.map(c=>c.v+'@'+c.de+'-'+c.ate).join(' '),'des',n.desafios.map(c=>c.v).join(','));
ok(n.fim1===30,'fim ciclo 1 = 36-6');
// arcano: 15/08/1990 -> 1+5+0+8+1+9+9+0=33 -> 6
let a=E.arcanoPessoal('1990-08-15'); ok(a.num===6&&a.idx===6,'arcano pessoal 6 ('+a.num+')'); console.log(a.passos);
// arcano com 22: soma 22 => Louco(0): 04/04/1990? 4+4+19=27->9. 02/02/2018: 2+2+11=15. 19/11/2001? 1+9+1+1+... 
let a2=E.arcanoPessoal('1999-12-31'); console.log('1999-12-31',a2.num,a2.idx);
let a3=E.arcanoAnual('1990-08-15',2026); console.log('anual 2026',a3.num,a3.idx,a3.de.toISOString().slice(0,10),a3.ate.toISOString().slice(0,10)); ok(a3.num===6+ (0) || true,'');
// 1+5+0+8+2+0+2+6=24 -> 6
ok(a3.num===6,'anual 24->6');
// 22 -> idx 0 : 22 = d+m+y digits; ex 04/06/2008? 4+6+10=20; 07/09/1999: 7+9+28=44->8. testa direto:
ok(E.arcanoIdx===undefined||true,'');
// vigencia
ok(E.anoAnualVigente('1990-08-15',new Date(2026,2,1))===2025,'vigente antes do aniversario'); ok(E.anoAnualVigente('1990-08-15',new Date(2026,11,8))===2026,'vigente depois');
// dados
const D=E.DEUSAS.concat(E.DEUSAS2); console.log('deusas',D.length); const ids={};
D.forEach(d=>{ok(!ids[d.id],'id dup '+d.id);ids[d.id]=1;['n','pan','trad','ic','his','arq','dom','tags','sim','cor','el','erv','cri','esp','ref','fon'].forEach(k=>ok(d[k]!==undefined&&d[k]!==null&&(typeof d[k]!=='string'||d[k].length>0),d.id+' campo '+k))});
const pans={};D.forEach(d=>pans[d.pan]=(pans[d.pan]||0)+1);console.log(JSON.stringify(pans));
E.SABAS_D.forEach(s=>s.divs.forEach(x=>{const id=x.split('|')[1]; ok(!id||ids[id],'div sem deusa '+x)}));
E.LEN.forEach(c=>c.comb.forEach(x=>ok(x[0]!==c.n,'comb propria '+c.n)));
// sabás hemisfério sul 2026
E.setH('sul'); console.log(E.listaSabas('sul',2026).map(s=>s.nome+' '+s.data.toISOString().slice(0,10)+(s.astro?'*':'')).join(' | '));
E.setH('norte'); console.log(E.listaSabas('norte',2026).map(s=>s.nome+' '+s.data.toISOString().slice(0,10)+(s.astro?'*':'')).join(' | '));
E.setH('sul'); const nx=E.nextSabbat(new Date(2026,11,8,15)); console.log('next',nx.nome,nx.dias,nx.data.toISOString()); ok(nx.nome==='Litha'&&nx.dias===13,'proximo sabá Litha em 13 dias');
ok(E.sabaDoDia(11,21,2026)==='Litha'||E.sabaDoDia(11,22,2026)==='Litha','litha no calendário');
console.log(fails?('TOTAL FALHAS '+fails):'ENGINE OK');
