
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
/*moon:start*/
var SYN=29.530588853, EPOCH=2451550.26;
var FASES=[
  {nome:'Lua nova', trad:'Lua escura. Tempo de silêncio e de plantar intenção.'},
  {nome:'Lua crescente', trad:'A lua começa a crescer. Tempo de começar coisas e de atrair.'},
  {nome:'Quarto crescente', trad:'Meio caminho de crescer. Tempo de agir e de decidir.'},
  {nome:'Gibosa crescente', trad:'Quase cheia. Tempo de ajustar e de preparar o que vem.'},
  {nome:'Lua cheia', trad:'A lua no ponto mais alto. Tempo de colher, carregar objetos e fazer rituais de força.'},
  {nome:'Gibosa minguante', trad:'Começou a diminuir. Tempo de agradecer e de repartir.'},
  {nome:'Quarto minguante', trad:'Meio caminho de sumir. Tempo de soltar e de cortar o que pesa.'},
  {nome:'Lua minguante', trad:'Quase escura. Tempo de limpar, descansar e encerrar.'}
];
var SABAS=[['Samhain',3,30],['Yule',5,21],['Imbolc',7,1],['Ostara',8,22],['Beltane',9,31],['Litha',11,21],['Lughnasadh',1,1],['Mabon',2,20]];
function jdOf(d){return d.getTime()/86400000+2440587.5}
function phaseOf(d){var k=(jdOf(d)-EPOCH)/SYN; return ((k%1)+1)%1}
function moonInfo(d){
  var p=phaseOf(d), ilum=(1-Math.cos(2*Math.PI*p))/2, idade=p*SYN, i;
  if(p<0.03||p>=0.97) i=0; else if(p<0.22) i=1; else if(p<0.28) i=2; else if(p<0.47) i=3;
  else if(p<0.53) i=4; else if(p<0.72) i=5; else if(p<0.78) i=6; else i=7;
  return {p:p, ilum:ilum, idade:idade, i:i, nome:FASES[i].nome, trad:FASES[i].trad};
}
function nextPhase(d,target){
  var k=(jdOf(d)-EPOCH)/SYN, n=Math.ceil(k-target), jd=EPOCH+(n+target)*SYN;
  return new Date((jd-2440587.5)*86400000);
}
function nextSabbat(d){
  var t0=new Date(d.getFullYear(),d.getMonth(),d.getDate()), best=null;
  for(var a=0;a<SABAS.length;a++){
    for(var y=d.getFullYear();y<=d.getFullYear()+1;y++){
      var x=new Date(y,SABAS[a][1],SABAS[a][2]);
      if(x>=t0&&(!best||x<best.data)) best={nome:SABAS[a][0],data:x};
    }
  }
  best.dias=Math.round((best.data-t0)/86400000);
  return best;
}
/*moon:end*/

function el(tag,props){
  var n=document.createElement(tag), k, i, kids=Array.prototype.slice.call(arguments,2);
  if(props){
    for(k in props){
      var v=props[k];
      if(k==='class') n.className=v;
      else if(k==='text') n.textContent=v;
      else if(k==='html') n.innerHTML=v;
      else if(k.indexOf('on')===0) n.addEventListener(k.slice(2),v);
      else if(v===true) n.setAttribute(k,'');
      else if(v!==false&&v!=null) n.setAttribute(k,v);
    }
  }
  for(i=0;i<kids.length;i++){
    var c=kids[i]; if(c==null||c===false) continue;
    n.append(c.nodeType?c:document.createTextNode(String(c)));
  }
  return n;
}


function dayKey(d){
  var m=d.getMonth()+1, dd=d.getDate();
  return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(dd<10?'0':'')+dd;
}
function diasAte(d){
  var now=new Date(), a=new Date(now.getFullYear(),now.getMonth(),now.getDate()), b=new Date(d.getFullYear(),d.getMonth(),d.getDate());
  return Math.round((b-a)/86400000);
}
function fmtDia(d){return d.toLocaleDateString('pt-BR',{weekday:'short',day:'numeric',month:'long'})}
function emDias(n){return n===0?'hoje':n===1?'amanhã':'em '+n+' dias'}
function fmtEntrada(ts){
  return new Date(ts).toLocaleString('pt-BR',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
}
function randInt(n){
  try{var a=new Uint32Array(1); crypto.getRandomValues(a); return a[0]%n}catch(e){return Math.floor(Math.random()*n)}
}
function newId(prefix){return prefix+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
var norm=function(s){return String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()};
function chipRow(boxId,pairs,current,onPick,pre){
  var box=$(boxId);
  if(box.children.length!==pairs.length){
    box.replaceChildren();
    pairs.forEach(function(p,i){
      box.append(el('button',{type:'button',id:pre+i,'aria-pressed':'false',onclick:function(){onPick(p[1])}},p[0]));
    });
  }
  Array.prototype.forEach.call(box.children,function(b,i){b.setAttribute('aria-pressed',pairs[i][1]===current?'true':'false')});
}
function lst(tag,cls,items){
  var n=el(tag,{class:cls});
  items.forEach(function(t){n.append(el('li',{text:t}))});
  return n;
}
function groupOf(i){return i===0?'nova':i<=3?'crescente':i===4?'cheia':'minguante'}

var LIB=[
/* ---------- ervas ---------- */
{t:'erva',n:'Alecrim',c:'Salvia rosmarinus',e:'Fogo',tags:['proteção','clareza','limpeza'],
 u:'Defumação e banho de proteção, ramo atrás da porta. Também serve de tempero.',
 x:'O óleo essencial é concentrado e pode irritar a pele. A planta não faz mal aos gatos, o óleo sim.',g:'seguro'},
{t:'erva',n:'Manjericão',c:'Ocimum basilicum',e:'Fogo',tags:['prosperidade','proteção','amor'],
 u:'Vaso na entrada da casa ou do comércio, pra atrair movimento e afastar inveja. Também é tempero.',
 x:'Em banho, teste antes se a pele for sensível.',g:'seguro'},
{t:'erva',n:'Alfazema (lavanda)',c:'Lavandula angustifolia',e:'Ar',tags:['calma','sono','limpeza'],
 u:'Sachê perto da cama, banho de calma e fumaça leve no ambiente.',
 x:'Gatos passam mal se comerem a planta. O óleo essencial é pior ainda pra eles.',g:'cuidado'},
{t:'erva',n:'Arruda',c:'Ruta graveolens',e:'Fogo',tags:['proteção','mau-olhado','inveja'],
 u:'Ramo no vaso da entrada ou atrás da orelha, contra mau-olhado.',
 x:'Não ingerir. O suco irrita a pele e queima com sol. Evitar na gestação.',g:'toxico'},
{t:'erva',n:'Guiné',c:'Petiveria alliacea',e:'Terra',tags:['descarrego','limpeza','proteção'],
 u:'Muito usada em banho de descarrego na tradição brasileira. Cheiro forte de alho.',
 x:'Não ingerir. Evitar na gestação. Considerada tóxica pra animais, então fique longe de gatos e cães.',g:'cuidado'},
{t:'erva',n:'Hortelã',c:'Mentha spp.',e:'Ar',tags:['clareza','abertura de caminhos','prosperidade'],
 u:'Chá e banho refrescante. Folha na carteira pra atrair dinheiro, no costume popular.',
 x:'Gatos podem vomitar se comerem a planta. Óleo essencial longe de crianças e animais.',g:'cuidado'},
{t:'erva',n:'Camomila',c:'Matricaria chamomilla',e:'Água',tags:['calma','sono','ternura'],
 u:'Chá antes de dormir e banho calmante.',
 x:'Quem tem alergia a margaridas e plantas parecidas pode reagir. Gatos passam mal se comerem.',g:'cuidado'},
{t:'erva',n:'Louro',c:'Laurus nobilis',e:'Fogo',tags:['vitória','proteção','desejo'],
 u:'Escrever um desejo na folha e queimar. Também um ramo na cozinha pra proteger a casa.',
 x:'Queime só em recipiente à prova de fogo. A folha inteira é dura, não engula. Gatos passam mal se comerem.',g:'cuidado'},
{t:'erva',n:'Canela',c:'Cinnamomum verum',e:'Fogo',tags:['prosperidade','calor','atração'],
 u:'Pau de canela em sachê, pó em oferendas e velas de atração.',
 x:'O pó solto irrita o nariz e os pulmões. Não inale.',g:'seguro'},
{t:'erva',n:'Cravo-da-índia',c:'Syzygium aromaticum',e:'Fogo',tags:['proteção','atração','limpeza'],
 u:'Em sachês e banhos, ou espetado numa laranja.',
 x:'O óleo de cravo é forte e tóxico pra gatos. Guarde os cravos inteiros fora do alcance.',g:'cuidado'},
{t:'erva',n:'Sálvia',c:'Salvia officinalis',e:'Ar',tags:['limpeza','memória','sabedoria'],
 u:'Defumação pra limpar ambientes e objetos.',
 x:'A sálvia-branca americana é colhida em excesso. Prefira cultivar ou usar sálvia comum. Evitar chá na gestação.',g:'seguro'},
{t:'erva',n:'Erva-doce',c:'Pimpinella anisum',e:'Ar',tags:['calma','harmonia','casa'],
 u:'Chá e sachê de paz pra casa.',
 x:'Quem tem alergia a plantas da família da salsa pode reagir.'},
{t:'erva',n:'Alho',c:'Allium sativum',e:'Fogo',tags:['proteção','afastar inveja','limpeza'],
 u:'Dente de alho atrás da porta, no bolso ou na entrada, pra afastar inveja e mau-olhado no costume popular.',
 x:'Tóxico pra gatos e cães, inclusive cozido ou em pó. Em contato longo com a pele pode irritar.',g:'toxico'},
{t:'erva',n:'Erva-cidreira',c:'Melissa officinalis ou Lippia alba',e:'Água',tags:['calma','sono','leveza'],
 u:'Chá e banho pra acalmar. O nome serve pra plantas diferentes: a brasileira costuma ser a Lippia alba.',
 x:'Em gestação ou com remédio de uso contínuo, pergunte ao médico antes de tomar o chá todo dia.'},
{t:'erva',n:'Capim-limão',c:'Cymbopogon citratus',e:'Ar',tags:['clareza','calma','limpeza'],
 u:'Chá, banho e defumação de cheiro cítrico, bom pra clarear a cabeça.',
 x:'Gatos e cães passam mal se comerem. O óleo essencial é concentrado, use diluído e longe deles.',g:'cuidado'},
{t:'erva',n:'Gengibre',c:'Zingiber officinale',e:'Fogo',tags:['energia','ânimo','atração'],
 u:'Fatia no chá, pó no sachê, raiz no altar de ação e movimento.',
 x:'Irrita o estômago vazio. Quem usa anticoagulante ou tem refluxo deve perguntar ao médico antes de tomar muito.'},
{t:'erva',n:'Rosa (pétalas)',c:'Rosa spp.',e:'Água',tags:['amor','afeto','beleza'],
 u:'Banho, chá e altar. As pétalas entram em quase todo trabalho de afeto.',
 x:'Use rosas do seu jardim ou próprias pra consumo. As de floricultura costumam levar agrotóxico.',g:'seguro'},
{t:'erva',n:'Jasmim',c:'Jasminum officinale',e:'Água',tags:['sonhos','lua','sensualidade'],
 u:'Flor no altar da lua, chá e perfume. Perto da cama, pra sonhos.',
 x:'Confira a espécie: vários nomes populares de jasmim são plantas diferentes, e algumas são tóxicas.'},
{t:'erva',n:'Calêndula',c:'Calendula officinalis',e:'Fogo',tags:['alegria','proteção','sonhos'],
 u:'Pétalas no banho, no chá e no altar do sol.',
 x:'Quem tem alergia a margaridas e plantas parecidas pode reagir.',g:'seguro'},
{t:'erva',n:'Tomilho',c:'Thymus vulgaris',e:'Água',tags:['coragem','limpeza','memória'],
 u:'Defumação leve, banho e tempero.',
 x:'O óleo essencial irrita a pele, use só diluído.',g:'seguro'},
{t:'erva',n:'Eucalipto',c:'Eucalyptus spp.',e:'Ar',tags:['limpeza','respiração','ambiente'],
 u:'Ramos no banheiro, no chuveiro ou em defumação, pra limpar o cheiro e o ar do ambiente.',
 x:'Tóxico pra gatos e cães, a planta e o óleo. Não use o óleo puro na pele.',g:'toxico'},
{t:'erva',n:'Artemísia',c:'Artemisia vulgaris',e:'Ar',tags:['intuição','sonhos','lua'],
 u:'Sachê sob o travesseiro e defumação, associada a sonhos e visões.',
 x:'Evitar na gestação e não ingerir sem orientação. Alergia a margaridas é comum.'},
{t:'erva',n:'Valeriana',c:'Valeriana officinalis',e:'Água',tags:['sono','calma','sonhos'],
 u:'Raiz em sachê e chá pra dormir. O cheiro é forte e terroso.',
 x:'Dá sono: não tome antes de dirigir nem junto de remédio calmante sem falar com o médico. Gatos adoram o cheiro.'},
{t:'erva',n:'Erva-luísa (cidró)',c:'Aloysia citrodora',e:'Ar',tags:['leveza','calma','proteção'],
 u:'Chá e banho de cheiro cítrico e suave.',
 x:'Em gestação ou com remédio de uso contínuo, converse com o médico antes de usar todo dia.'},
{t:'erva',n:'Mil-folhas',c:'Achillea millefolium',e:'Água',tags:['coragem','proteção','adivinhação'],
 u:'Sachê de proteção e planta de jardim. Associada à coragem e a ler sinais.',
 x:'Evitar na gestação. Pode causar alergia e é tóxica pra gatos e cães.',g:'cuidado'},
{t:'erva',n:'Pimenta-do-reino',c:'Piper nigrum',e:'Fogo',tags:['proteção','coragem','corte de inveja'],
 u:'Grãos inteiros em pote de proteção e na entrada.',
 x:'O pó irrita nariz e olhos, e é o grão inteiro que entra nos trabalhos.'},
{t:'erva',n:'Anis-estrelado',c:'Illicium verum',e:'Ar',tags:['sorte','intuição','abertura'],
 u:'Estrela inteira no altar, no sachê e na infusão.',
 x:'Confirme que é Illicium verum. O anis-estrelado japonês parece idêntico e é tóxico.'},
{t:'erva',n:'Olíbano (incenso)',c:'Boswellia spp.',e:'Fogo',tags:['consagração','limpeza','elevação'],
 u:'Resina queimada em carvão, pra consagrar o espaço e objetos.',
 x:'Queimar exige carvão próprio e base à prova de fogo. A fumaça incomoda quem tem asma, bebês e aves.'},
{t:'erva',n:'Mirra',c:'Commiphora myrrha',e:'Água',tags:['proteção','luto','consagração'],
 u:'Resina de fumaça densa e amarga, usada em proteção e em rituais de despedida.',
 x:'Mesmos cuidados de queima do olíbano.'},
{t:'erva',n:'Benjoim',c:'Styrax benzoin',e:'Ar',tags:['harmonia','limpeza','abertura de caminhos'],
 u:'Resina de cheiro doce, usada em defumação pra harmonizar a casa.',
 x:'Mesmos cuidados de queima do olíbano. A fumaça adocicada pode irritar quem tem rinite.'},
{t:'erva',n:'Erva-de-gato',c:'Nepeta cataria',e:'Água',tags:['afeto','relaxamento','gatos'],
 u:'Vaso pros gatos e sachê de brinquedo. Pra gente, chá suave e calmante.',
 x:'Nem todo gato reage. Os que reagem ficam eufóricos por uns 10 minutos.',g:'seguro'},
{t:'erva',n:'Hibisco (vinagreira)',c:'Hibiscus sabdariffa',e:'Água',tags:['amor','vitalidade','paixão'],
 u:'Chá vermelho e azedinho, usado em trabalhos de amor.',
 x:'Pode baixar a pressão. Quem tem pressão baixa ou está grávida deve ir com cuidado.'},

/* ---------- plantas ---------- */
{t:'planta',n:'Espada-de-são-jorge',c:'Dracaena trifasciata',e:'Terra',tags:['proteção','entrada da casa'],
 u:'Vaso na entrada, comum na tradição afro-brasileira e no costume popular.',
 x:'Tóxica se ingerida, inclusive por gatos e cães. Funciona em prateleira alta, fora do alcance.',g:'toxico'},
{t:'planta',n:'Comigo-ninguém-pode',c:'Dieffenbachia spp.',e:'Terra',tags:['proteção','inveja','olho-gordo'],
 u:'Planta de entrada, dita pra absorver olho-gordo.',
 x:'Muito tóxica: a seiva queima boca e olhos. Longe de crianças e animais.',g:'toxico'},
{t:'planta',n:'Samambaia',c:'Nephrolepis exaltata',e:'Água',tags:['proteção','casa','umidade'],
 u:'Pendurada na varanda ou na entrada. Pede sombra e rega frequente.',
 x:'Sofre com ar seco e sol forte. É uma boa troca pra planta de entrada em casa com gatos.',g:'seguro'},
{t:'planta',n:'Violeta-africana',c:'Saintpaulia ionantha',e:'Água',tags:['afeto','harmonia','janela'],
 u:'Pequena flor perto da janela, associada à ternura e a laços de família.',
 x:'Não molhe as folhas, elas mancham e apodrecem. Rega por baixo.',g:'seguro'},
{t:'planta',n:'Orquídea',c:'Phalaenopsis spp.',e:'Ar',tags:['beleza','paciência','espera'],
 u:'Floresce de novo se for bem cuidada, ligada à paciência e à elegância.',
 x:'A raiz precisa de ar. Vaso transparente ou com furos e rega com cuidado.',g:'seguro'},
{t:'planta',n:'Jiboia',c:'Epipremnum aureum',e:'Terra',tags:['prosperidade','casa','crescimento'],
 u:'Cresce fácil e é associada a fartura e à casa que cresce.',
 x:'Tóxica pra gatos e cães se mastigada: a seiva irrita boca e garganta. Pendure fora do alcance.',g:'toxico'},
{t:'planta',n:'Zamioculca',c:'Zamioculcas zamiifolia',e:'Terra',tags:['prosperidade','firmeza','resistência'],
 u:'Aguenta pouca luz e rega rara, ligada a dinheiro e firmeza.',
 x:'Tóxica se ingerida e a seiva irrita a pele. Use luvas ao podar.',g:'toxico'},
{t:'planta',n:'Lírio-da-paz',c:'Spathiphyllum wallisii',e:'Água',tags:['paz','harmonia','calma'],
 u:'Flor branca que lembra uma vela, usada em cantos de descanso.',
 x:'Não é lírio de verdade, mas é tóxica pra gatos e cães se mastigada.',g:'toxico'},
{t:'planta',n:'Babosa',c:'Aloe vera',e:'Água',tags:['proteção','sorte','uso popular'],
 u:'Muito presente em portas e quintais brasileiros, associada a proteção e sorte. O gel é de uso popular na pele.',
 x:'Casca e látex são laxantes fortes e tóxicos pra gatos e cães. Teste o gel na pele antes.',g:'toxico'},
{t:'planta',n:'Girassol',c:'Helianthus annuus',e:'Fogo',tags:['alegria','vitalidade','sol'],
 u:'Flor do sol, boa pra altar de verão e pra trabalho de ânimo.',
 x:'Pede sol pleno e espaço. A semente é boa pra passarinho.',g:'seguro'},
{t:'planta',n:'Cacto',c:'Cactaceae',e:'Terra',tags:['limites','resistência','proteção'],
 u:'O espinho funciona como cerca, e o cacto é usado pra limites e proteção.',
 x:'Espinho fere. Suculentas parecidas com cacto, como as Euphorbia, são tóxicas. Confirme a espécie se tem gato.'},
{t:'planta',n:'Planta-jade',c:'Crassula ovata',e:'Terra',tags:['prosperidade','duração','estabilidade'],
 u:'Folhas gordinhas como moedas, boa pra mesa de trabalho e caixa.',
 x:'Tóxica pra gatos e cães se mastigada. Rega pouca.',g:'toxico'},
{t:'planta',n:'Bambu-da-sorte',c:'Dracaena sanderiana',e:'Água',tags:['sorte','prosperidade','equilíbrio'],
 u:'Em vaso com água, na entrada. O número de hastes tem significado na tradição.',
 x:'Tóxico pra gatos e cães. Troque a água uma vez por semana pra não azedar.',g:'toxico'},
{t:'planta',n:'Maranta (planta-da-oração)',c:'Maranta leuconeura',e:'Terra',tags:['ciclos','descanso','ritmo'],
 u:'As folhas sobem à noite e abrem de dia, boa companhia pra quem trabalha com ritmo e descanso.',
 x:'Precisa de sombra e umidade e não suporta sol direto.',g:'seguro'},
{t:'planta',n:'Costela-de-adão',c:'Monstera deliciosa',e:'Terra',tags:['crescimento','firmeza','casa'],
 u:'Folhas grandes, boa pra casa que quer crescer devagar e firme.',
 x:'Tóxica se mastigada. Mantenha longe dos gatos.',g:'toxico'},
{t:'planta',n:'Palmeira-areca',c:'Dypsis lutescens',e:'Terra',tags:['fartura','casa','luz'],
 u:'Palmeira de interior com folhas leves, ligada à fartura e à luz.',
 x:'Gosta de claridade e rega regular.',g:'seguro'},
{t:'planta',n:'Lírio verdadeiro (Lilium)',c:'Lilium spp.',e:'Água',tags:['pureza','funeral','despedida'],
 u:'Flor ligada a pureza e a ritos de despedida. Na tradição, é a flor dos velórios.',
 x:'Se tem gato, não leve pra casa. Qualquer parte, inclusive pólen e água do vaso, pode causar insuficiência renal grave neles.',g:'toxico'},

/* ---------- pedras e cristais ---------- */
{t:'pedra',n:'Quartzo-transparente',d:'7',e:'Ar',tags:['amplificação','foco','limpeza'],
 u:'Pedra coringa. Amplifica a intenção e as outras pedras.',
 x:'Esferas e pontas transparentes na janela podem concentrar o sol e queimar o que estiver perto.'},
{t:'pedra',n:'Ametista',d:'7',e:'Água',tags:['intuição','sono','calma'],
 u:'Perto da cama ou na meditação.',
 x:'Sol forte e constante desbota a cor.'},
{t:'pedra',n:'Quartzo-rosa',d:'7',e:'Água',tags:['afeto','amor','ternura'],
 u:'Junto de quem você quer cuidar, ou no altar de afeto.',
 x:'Sol forte e constante desbota a cor.'},
{t:'pedra',n:'Citrino',d:'7',e:'Fogo',tags:['prosperidade','vitalidade','ânimo'],
 u:'Na carteira, no caixa ou na mesa de trabalho.',
 x:'Boa parte do citrino vendido é ametista ou quartzo aquecido. O natural costuma ser mais pálido.'},
{t:'pedra',n:'Turmalina-negra',d:'7 a 7,5',e:'Terra',tags:['proteção','aterramento','escudo'],
 u:'Perto da porta ou no bolso, como escudo.',
 x:'Quebra com pancada. Aguenta água.'},
{t:'pedra',n:'Obsidiana',d:'5 a 5,5',e:'Terra',tags:['espelho','sombra','verdade'],
 u:'Vidro vulcânico, usado em espelhos de adivinhação e em trabalho com a sombra.',
 x:'É vidro: lasca e corta. Manuseie com cuidado.'},
{t:'pedra',n:'Selenita',d:'2',e:'Ar',tags:['limpeza','calma','purificar pedras'],
 u:'Base pra descansar outras pedras e limpar o ambiente.',
 x:'Dissolve e risca: nunca na água. A unha já a risca.'},
{t:'pedra',n:'Pedra-da-lua',d:'6 a 6,5',e:'Água',tags:['ciclos','intuição','sono'],
 u:'Acompanha as fases da lua e serve pra anotar sonhos e ciclos.',
 x:'Lasca com pancada. Limpe com pano úmido, sem produtos químicos.'},
{t:'pedra',n:'Olho-de-tigre',d:'6,5 a 7',e:'Fogo',tags:['coragem','foco','dinheiro'],
 u:'Na carteira ou no bolso, pra decisões que pedem firmeza.',
 x:'Aguenta água morna e sabão neutro.'},
{t:'pedra',n:'Malaquita',d:'3,5 a 4',e:'Terra',tags:['transformação','viagem','proteção'],
 u:'Pedra de mudança e de proteção em viagem.',
 x:'Contém cobre. Não use em elixir nem em água de beber, não lixe nem faça pó, e evite molhar.'},
{t:'pedra',n:'Labradorita',d:'6 a 6,5',e:'Água',tags:['magia','mudança','intuição'],
 u:'O reflexo azulado muda com o ângulo. Usada em trabalho de visão e de intuição.',
 x:'Aguenta água curta. Lasca com pancada.'},
{t:'pedra',n:'Hematita',d:'5,5 a 6,5',e:'Terra',tags:['aterramento','foco'],
 u:'Peso e firmeza. Boa pra sair da cabeça e voltar ao corpo.',
 x:'Enferruja na água. Muita hematita magnética vendida é material sintético.'},
{t:'pedra',n:'Ágata',d:'6,5 a 7',e:'Terra',tags:['estabilidade','proteção','equilíbrio'],
 u:'Pedra de bandas e camadas, boa pra firmar uma decisão e dar estabilidade.',
 x:'Boa parte das ágatas coloridas (azul, rosa, verde-neon) é tingida e desbota no sol.'},
{t:'pedra',n:'Jaspe-vermelho',d:'6,5 a 7',e:'Terra',tags:['coragem','resistência','vigor'],
 u:'Pedra opaca e firme, usada pra vigor e pra aguentar um período longo.',
 x:'Resistente. Aguenta água e limpeza simples.'},
{t:'pedra',n:'Cornalina',d:'6,5 a 7',e:'Fogo',tags:['ânimo','coragem','criatividade'],
 u:'Laranja-avermelhada, usada pra começar coisas e criar.',
 x:'Muita cornalina vendida é ágata tingida.'},
{t:'pedra',n:'Pirita',d:'6 a 6,5',e:'Fogo',tags:['prosperidade','ação','vontade'],
 u:'Brilho dourado, usada em trabalho de dinheiro e de vontade.',
 x:'Não molhe: oxida e solta cheiro de enxofre. Nada de elixir, e evite a poeira.'},
{t:'pedra',n:'Fluorita',d:'4',e:'Ar',tags:['foco','clareza','estudo'],
 u:'Roxa, verde e transparente, usada pra estudo e pra organizar ideias.',
 x:'Risca com facilidade. Sol e água desbotam, e não serve pra elixir.'},
{t:'pedra',n:'Lápis-lazúli',d:'5 a 5,5',e:'Água',tags:['verdade','comunicação','visão'],
 u:'Azul profundo com pontos dourados, usado pra falar o que precisa ser dito.',
 x:'Contém pirita: evite água, perfume e elixir.'},
{t:'pedra',n:'Amazonita',d:'6 a 6,5',e:'Água',tags:['comunicação','calma','limites'],
 u:'Verde-azulada, usada pra dizer não sem briga.',
 x:'Pode conter chumbo e cobre: nada de elixir nem de água de beber. Lasca nas bordas.'},
{t:'pedra',n:'Aventurina-verde',d:'6,5 a 7',e:'Terra',tags:['sorte','crescimento','oportunidade'],
 u:'Verde-clara, a pedra da sorte nas oportunidades pequenas.',
 x:'Resistente. A aventurina azul vendida por aí é vidro (goldstone).'},
{t:'pedra',n:'Sodalita',d:'5,5 a 6',e:'Água',tags:['lógica','calma','estudo'],
 u:'Azul com veios brancos, usada pra pensar com calma e organizar.',
 x:'Limpe com pano seco. Água só se for rápida.'},
{t:'pedra',n:'Água-marinha',d:'7,5 a 8',e:'Água',tags:['viagem','calma','fluidez'],
 u:'Azul-clara, pedra de viagem e de lidar com água, tradicionalmente dos marinheiros.',
 x:'Dura e resistente, aguenta limpeza simples.'},
{t:'pedra',n:'Granada',d:'6,5 a 7,5',e:'Fogo',tags:['energia','paixão','compromisso'],
 u:'Vermelho profundo, pedra de energia sustentada e de compromisso.',
 x:'Resistente. Evite choque térmico.'},
{t:'pedra',n:'Turquesa',d:'5 a 6',e:'Água',tags:['proteção','viagem','comunicação'],
 u:'Azul-esverdeada, pedra de proteção nas viagens.',
 x:'Porosa: perfume, óleo e suor mancham. Muita turquesa à venda é howlita tingida.'},
{t:'pedra',n:'Rodocrosita',d:'3,5 a 4',e:'Fogo',tags:['afeto','amor','coração'],
 u:'Rosa e branca em listras, pedra de afeto e de ternura.',
 x:'Macia e reage a ácido. Evite água e sol, e não serve pra elixir.'},
{t:'pedra',n:'Quartzo-fumê',d:'7',e:'Terra',tags:['aterramento','soltar','proteção'],
 u:'Quartzo escuro, usado pra largar peso e firmar os pés.',
 x:'Resistente. A cor pode clarear com sol forte e prolongado.'},
{t:'pedra',n:'Opala',d:'5,5 a 6,5',e:'Água',tags:['criatividade','mudança','sonhos'],
 u:'Brilho em cores que mudam, associada à criação e à mudança.',
 x:'Contém água e racha ao secar demais. Evite sol, calor e produtos químicos.'},
{t:'pedra',n:'Peridoto',d:'6,5 a 7',e:'Fogo',tags:['renovação','abundância','ânimo'],
 u:'Verde-oliva, pedra de renovar o ânimo e a fartura.',
 x:'Quebradiço. Evite choque e produtos ácidos, como suor e limpa-vidro.'},
{t:'pedra',n:'Jade',d:'6 a 7',e:'Terra',tags:['sorte','prosperidade','harmonia'],
 u:'Verde, pedra de longevidade e boa sorte na tradição chinesa.',
 x:'Muito jade vendido é serpentina ou vidro. O verdadeiro é resistente e aguenta água.'},
{t:'pedra',n:'Cianita',d:'4,5 a 7, varia com a direção',e:'Ar',tags:['alinhamento','comunicação','meditação'],
 u:'Azul em lâminas. Na tradição, não precisa de limpeza.',
 x:'A lâmina lasca e pode ferir. A dureza muda conforme a direção, então risca fácil de um lado e não do outro.'},
{t:'pedra',n:'Ônix',d:'6,5 a 7',e:'Terra',tags:['proteção','disciplina','limites'],
 u:'Preto uniforme, usado pra firmeza e limites.',
 x:'O ônix à venda costuma ser calcedônia tingida. Resistente.'},
{t:'pedra',n:'Calcita',d:'3',e:'Terra',tags:['clareza','energia','limpeza'],
 u:'Existe em laranja, azul, verde e branca. A laranja é a mais usada pra ânimo.',
 x:'Macia e reage a ácido: vinagre, limão e limpa-vidro danificam. Evite água prolongada.'},
{t:'pedra',n:'Lepidolita',d:'2,5 a 3',e:'Água',tags:['calma','transição','descanso'],
 u:'Roxa em escamas, usada em períodos de mudança e pra acalmar.',
 x:'Macia, solta escamas e pó. Evite água e não faça elixir.'},
{t:'pedra',n:'Pedra-do-sol',d:'6 a 6,5',e:'Fogo',tags:['alegria','vitalidade','sorte'],
 u:'Reflexos dourados, pedra de sol e ânimo.',
 x:'Lasca com pancada. Muita pedra-do-sol à venda é vidro com pó de cobre (goldstone).'},
{t:'pedra',n:'Âmbar',d:'2 a 2,5',e:'Fogo',tags:['proteção','calor','memória'],
 u:'Resina fóssil, quente ao toque, usada em proteção e em lembranças de antepassados.',
 x:'Macio e sensível a álcool, perfume e solventes. Muito âmbar vendido é copal ou plástico.'},
{t:'pedra',n:'Rodonita',d:'5,5 a 6,5',e:'Terra',tags:['afeto','perdão','cuidado'],
 u:'Rosa com manchas escuras, pedra de cuidar do que dói.',
 x:'O manganês escurece com umidade e o tempo. Limpe com pano seco.'},
{t:'pedra',n:'Calcedônia-azul',d:'6,5 a 7',e:'Ar',tags:['calma','fala','tranquilidade'],
 u:'Azul-clara e translúcida, pedra de acalmar a conversa.',
 x:'Resistente. Aguenta água e limpeza simples.'}
];

var RECEITAS=[
{n:'Banho de proteção com alecrim e manjericão',tipo:'Banho',q:'Depois de um dia cheio de gente ou antes de uma semana pesada.',
 i:['1 litro de água','1 punhado de alecrim fresco ou 1 colher de sopa de alecrim seco','1 punhado de folhas de manjericão'],
 p:['Ferva a água e desligue o fogo.','Coloque as ervas, tampe e espere 15 minutos.','Tome primeiro o banho de higiene normal.','Coe e derrame o chá do pescoço pra baixo, devagar.','Jogue o resto das ervas num canteiro ou vaso, não no ralo.'],
 x:'Não use no rosto nem em mucosas. Teste antes se a pele for sensível, porque o alecrim concentrado pode irritar.'},
{n:'Banho de sal grosso',tipo:'Banho',q:'Quando o cansaço pesa depois de lidar com gente difícil.',
 i:['1 colher de sopa de sal grosso','1 litro de água morna','1 galho de alecrim (opcional)'],
 p:['Dissolva o sal na água morna.','Tome o banho de higiene primeiro.','Derrame a água do pescoço pra baixo.','Enxágue rápido se a pele ficar repuxada.'],
 x:'Resseca pele e cabelo. Não derrame em cortes, nos olhos nem no rosto.'},
{n:'Banho de calma',tipo:'Banho',q:'À noite, pra baixar o ritmo antes de dormir.',
 i:['1 litro de água','2 colheres de sopa de camomila seca','1 colher de sopa de alfazema seca','1 colher de sopa de erva-cidreira'],
 p:['Ferva a água, desligue e adicione as ervas.','Tampe e deixe 15 minutos.','Coe e derrame do pescoço pra baixo, depois do banho de higiene.','Fique um tempo sem tela antes de deitar.'],
 x:'Quem tem alergia a margaridas e plantas parecidas pode reagir à camomila. Faça um teste num ponto pequeno da pele.'},
{n:'Banho de rosas e canela',tipo:'Banho',q:'Na lua crescente, antes de um encontro ou de um dia que você quer bonito.',
 i:['Pétalas de 2 rosas sem agrotóxico','2 paus de canela','1 litro de água'],
 p:['Ferva a canela na água por 5 minutos.','Desligue e junte as pétalas.','Tampe por 10 minutos e coe.','Derrame do pescoço pra baixo, depois do banho de higiene.'],
 x:'Use canela em pau, não óleo essencial, que irrita a pele. Teste antes se a pele for sensível.'},
{n:'Maço de defumação de ervas secas',tipo:'Defumação',q:'Pra limpar um cômodo depois de briga, mudança ou visita pesada.',
 i:['Ramos de alecrim (cerca de 15 cm)','Folhas de sálvia','Casca de laranja seca','Barbante de algodão','Concha ou prato de cerâmica com areia'],
 p:['Junte os ramos e as folhas e amarre firme com o barbante.','Pendure de cabeça pra baixo num lugar seco e arejado por 2 a 3 semanas.','Acenda a ponta, sopre a chama e deixe a brasa soltar fumaça.','Passe pelos cantos, de dentro pra fora, com a janela aberta.','Apague apertando o maço na areia do prato.'],
 x:'Ventile sempre e nunca deixe o maço sozinho. A fumaça incomoda quem tem asma, bebês e aves, e pode disparar detector de fumaça.'},
{n:'Defumação de resinas',tipo:'Defumação',q:'Pra consagrar um espaço ou um objeto.',
 i:['Carvão próprio pra incenso','Recipiente refratário com areia','Pinça','Resina de olíbano, mirra ou benjoim'],
 p:['Ponha o recipiente sobre uma superfície à prova de fogo.','Acenda o carvão pela borda, com a pinça, e espere ficar cinza por fora (uns 5 minutos).','Coloque um pedacinho de resina sobre o carvão.','Deixe queimar com a janela entreaberta.','Deixe o carvão apagar sozinho ou cubra com areia.'],
 x:'O recipiente esquenta muito. Longe de crianças e animais, e não use carvão de churrasco em ambiente fechado.'},
{n:'Sachê de sono',tipo:'Sachê e sal',q:'Pra deixar perto do travesseiro.',
 i:['1 colher de sopa de alfazema seca','1 colher de sopa de camomila seca','1 colher de sopa de pétalas de rosa secas','1 saquinho de algodão ou organza'],
 p:['Misture as ervas.','Encha o saquinho até 2/3.','Feche com um nó.','Deixe perto do travesseiro e amasse de leve antes de dormir.','Troque a cada 2 meses.'],
 x:'Fica fechado e fora do alcance de gatos e de crianças pequenas.'},
{n:'Sachê de prosperidade',tipo:'Sachê e sal',q:'Pra carteira, gaveta do caixa ou mesa de trabalho.',
 i:['1 pau de canela','3 folhas de louro','1 colher de sopa de manjericão seco','1 moeda','1 saquinho de tecido verde'],
 p:['Ponha tudo no saquinho.','Segure e diga a meta em voz alta.','Guarde na carteira ou gaveta.','Troque a cada 3 meses.'],
 x:'Guarde longe de gatos e crianças. Louro e canela inteiros engasgam.'},
{n:'Pote de proteção da entrada',tipo:'Sachê e sal',q:'Atrás da porta ou perto da entrada.',
 i:['1 pote de vidro com tampa','Sal grosso','1 punhado de alecrim seco','1 colher de sopa de pimenta-do-reino em grãos','7 cravos-da-índia inteiros','1 folha de louro'],
 p:['Cubra o fundo do pote com sal grosso.','Ponha o alecrim, a pimenta, os cravos e o louro, em camadas, completando com sal.','Feche e deixe atrás da porta ou perto da entrada.','Troque o conteúdo a cada 3 meses ou depois de um período difícil.'],
 x:'Descarte o conteúdo velho no lixo. Sal mata planta, então não despeje em vaso nem em canteiro. Deixe o pote fechado e alto, longe de gatos.'},
{n:'Chá de noite calma',tipo:'Chá',q:'Antes de dormir, em dia agitado.',
 i:['1 colher de sopa de camomila seca','1 colher de sopa de erva-cidreira','1 xícara de água fervente (250 ml)','Mel (opcional)'],
 p:['Ferva a água e desligue.','Ponha as ervas e tampe por 5 a 10 minutos.','Coe e tome morno.'],
 x:'Quem está grávida, usa remédio de uso contínuo ou tem alergia a margaridas deve perguntar ao médico. É um chá de hábito e não trata doença.'},
{n:'Chá de gengibre e canela',tipo:'Chá',q:'Em dia frio ou de pouca energia.',
 i:['3 fatias finas de gengibre','1 pau de canela','300 ml de água','Mel ou limão (opcional)'],
 p:['Ferva o gengibre e a canela em fogo baixo por 5 minutos.','Desligue e tampe por 5 minutos.','Coe e adoce se quiser.'],
 x:'Gengibre irrita o estômago vazio. Quem usa anticoagulante ou tem refluxo deve conversar com o médico.'},
{n:'Água lunar',tipo:'Água e óleo',q:'Numa noite de lua cheia.',
 i:['1 jarra de vidro com tampa','Água filtrada','1 quartzo-transparente limpo (opcional)','1 potinho de vidro pequeno'],
 p:['Encha a jarra com a água.','Se for usar a pedra, ponha-a no potinho dentro da jarra, sem tocar na água.','Deixe na janela ou na varanda, ao luar, até o amanhecer.','Recolha antes do sol e guarde na geladeira.','Use em até 3 dias pra borrifar objetos ou regar plantas de vaso.'],
 x:'Não beba. Use só pedras que aguentam água, e prefira o método indireto sempre.'},
{n:'Óleo de unção',tipo:'Água e óleo',q:'Pra ungir velas em rituais de intenção.',
 i:['100 ml de azeite de oliva ou óleo de girassol','2 colheres de sopa de alecrim seco','1 frasco de vidro escuro com tampa'],
 p:['Coloque o alecrim seco no frasco.','Cubra com o óleo e tampe.','Deixe 2 semanas em lugar morno e escuro, sacudindo de vez em quando.','Coe num pano e guarde em vidro escuro, até 6 meses.'],
 x:'Use só ervas secas. Ervas frescas em óleo estragam e podem criar bactérias perigosas. É óleo ritual: não é pra comer nem pra passar nos olhos. Teste na pele antes.'},
{n:'Spray de ambiente de alecrim e laranja',tipo:'Água e óleo',q:'Pra refrescar um cômodo depois da faxina.',
 i:['2 galhos de alecrim','1 casca de laranja','500 ml de água','1 borrifador de vidro'],
 p:['Ferva a água com o alecrim e a casca por 10 minutos.','Coe e deixe esfriar.','Passe pro borrifador.','Guarde na geladeira e use em até 4 dias.'],
 x:'Teste em tecido e madeira antes. Se tem gato, borrife longe dele e deixe secar com a janela aberta.'}
];

var RITUAIS=[
{n:'Intenções da lua nova',f:'nova',tempo:'15 min',q:'Nos primeiros dias do ciclo, quando a lua some do céu.',
 m:['Papel e caneta','Vela branca pequena','Pires'],
 p:['Escreva de 1 a 3 intenções no presente e em frases concretas, como "Terminei a primeira etapa do projeto".','Acenda a vela sobre o pires e leia as frases em voz alta.','Dobre o papel e guarde num lugar fixo.','Apague a vela com um abafador, ou deixe queimar só se for ficar por perto.','Releia na lua cheia pra ver o que andou.'],
 x:'Vela sobre pires, longe de cortina, papel e gatos. Nunca saia de casa com ela acesa.'},
{n:'Semear na lua crescente',f:'crescente',tempo:'20 min',q:'Do primeiro quarto até a cheia, quando o que é plantado tende a crescer.',
 m:['Vaso pequeno com furo','Terra','Sementes de manjericão','Água'],
 p:['Escolha uma meta pequena, que dê pra medir até a lua cheia.','Encha o vaso com terra e ponha 3 sementes.','Cubra de leve e regue.','Diga a meta enquanto planta.','Cuide da planta até a cheia: o que cresceu mostra o ritmo da meta.'],
 x:'Manjericão é seguro pra gatos. Escolha outra planta se alguma outra ficar ao alcance deles.'},
{n:'Vela de prosperidade',f:'crescente',tempo:'30 min por 3 noites',q:'Na lua crescente, quando você precisa de movimento.',
 m:['Vela verde ou dourada','Óleo de unção (receita)','Canela em pau','1 moeda','Prato','Papel e caneta'],
 p:['Escreva num papel o que você quer, com valor ou prazo.','Unte a vela de baixo pra cima, com pouquinho de óleo.','Ponha o papel debaixo do prato e a canela e a moeda em volta da vela.','Acenda e fique por perto por 20 a 30 minutos.','Apague com abafador e repita por 3 noites.'],
 x:'Pouco óleo, que pega fogo. Não use óleo essencial puro. Vela sobre prato, longe de cortina e de gatos.'},
{n:'Banho de rosas e quartzo-rosa',f:'crescente',tempo:'30 min',q:'Antes de um encontro ou quando você quer cuidar de uma relação.',
 m:['Banho de rosas e canela (receita)','Quartzo-rosa','Diário'],
 p:['Faça o banho de rosas e canela.','Depois, sente com o quartzo-rosa na mão por 5 minutos, respirando devagar.','Escreva no diário o que você quer cuidar nessa relação.','Deixe a pedra perto da cama.'],
 x:'Quartzo-rosa desbota no sol, então não deixe na janela.'},
{n:'Carregar pedras e água na lua cheia',f:'cheia',tempo:'10 min + a noite',q:'Na noite da lua cheia, com céu aberto ou janela.',
 m:['Pedras que aguentam luar (quartzo-transparente, citrino, pedra-da-lua, selenita)','Pano seco','Receita de água lunar','Janela ou varanda'],
 p:['Limpe as pedras com pano seco ou fumaça.','Disponha as pedras na janela, ao luar, junto da jarra de água lunar.','Deixe até o amanhecer.','Recolha antes do sol sair.','Anote no diário com a fase da lua.'],
 x:'Ametista, quartzo-rosa e fluorita desbotam no sol: recolha cedo. Selenita, pirita e malaquita não podem molhar.'},
{n:'Colheita da lua cheia',f:'cheia',tempo:'20 min',q:'Na noite da lua cheia, pra olhar o ciclo.',
 m:['As intenções da lua nova','Caneta','Vela pequena','Uma comida simples'],
 p:['Releia as intenções que você escreveu na lua nova.','Marque o que andou, o que travou e o que mudou de ideia.','Se a lista estiver vazia, escreva o que atrapalhou. Isso também conta.','Agradeça em voz alta e coma algo devagar.','Decida o que segue pro próximo ciclo.'],
 x:'Vela sobre prato, longe de cortina e de gato.'},
{n:'Soltar na lua minguante',f:'minguante',tempo:'15 min',q:'Nos dias em que a lua diminui.',
 m:['Papel e caneta','Prato de cerâmica','Fósforo','Água por perto'],
 p:['Escreva o que você quer soltar: um hábito, uma tarefa, uma mágoa.','Leia em voz alta.','Queime o papel no prato, na pia ou na varanda, com água por perto.','Aguarde esfriar e jogue as cinzas na terra de um canteiro ou no lixo.','Se não puder usar fogo, rasgue em pedaços pequenos e descarte.'],
 x:'Fogo com atenção. Queime sempre sobre prato e perto da água, e nunca com cortina ou papel solto por perto.'},
{n:'Limpeza do espaço',f:'minguante',tempo:'45 min',q:'Na minguante, ou depois de visita, briga ou mudança.',
 m:['Maço de defumação ou spray de alecrim','Vassoura','Sal grosso (opcional)'],
 p:['Abra todas as janelas.','Tire o que está sem uso: lixo, roupa, papel velho.','Varra do fundo da casa até a porta.','Passe a defumação ou o spray pelos cantos, de dentro pra fora.','Feche as janelas e acenda uma vela se quiser marcar o fim.'],
 x:'Ventile bem. A fumaça incomoda gatos, aves e quem tem asma. Sal não vai em vaso nem canteiro.'},
{n:'Altar do dia',f:'sempre',tempo:'10 min',q:'Pra começar a semana ou um período de trabalho.',
 m:['Pano ou bandeja','Vela pequena','Vaso com uma erva','Uma pedra','A carta do dia'],
 p:['Escolha uma superfície que não vai ser usada pra outra coisa.','Estenda o pano e arrume os itens.','Troque a erva e a carta quando quiser.','Acenda a vela enquanto estiver trabalhando por perto.'],
 x:'Vela longe de papel e cortina. Use erva segura pra gatos, como alecrim ou manjericão.'},
{n:'Aterramento de 10 minutos',f:'sempre',tempo:'10 min',q:'Quando a cabeça está longe e o corpo está tenso.',
 m:['Turmalina-negra ou hematita','Cadeira ou chão'],
 p:['Sente com os pés apoiados no chão e a pedra na mão.','Inspire contando até 4 e expire contando até 6.','Repita por 10 minutos, sentindo o peso da pedra.','Volte devagar e beba água.'],
 x:'Se ficar tonta, volte à respiração normal.'},
{n:'Sono e sonhos',f:'sempre',tempo:'5 min à noite e 5 de manhã',q:'Antes de dormir e logo ao acordar.',
 m:['Ametista','Sachê de sono (receita)','Caderno perto da cama'],
 p:['Ponha o sachê no travesseiro e a ametista na mesa de cabeceira.','Ao deitar, formule uma pergunta curta, sem esperar resposta.','Ao acordar, anote o que lembrar antes de se mexer.','Passe pro diário com o tipo Sonho.'],
 x:'Sachê fechado e longe de gatos.'},
{n:'Proteção da casa',f:'sempre',tempo:'20 min',q:'Numa mudança, depois de um susto ou quando a casa pesa.',
 m:['Pote de proteção (receita)','Uma planta pra entrada','Vela pequena'],
 p:['Monte o pote de proteção e deixe atrás da porta.','Ponha a planta do lado de dentro da entrada.','Acenda a vela e percorra a casa dizendo que aquele é seu espaço.','Troque o conteúdo do pote a cada 3 meses.'],
 x:'Espada-de-são-jorge e comigo-ninguém-pode são tóxicas pra gatos. A samambaia é uma troca segura.'},
{n:'Ritual simples de sabá',f:'saba',tempo:'30 min',q:'No dia do sabá ou no fim de semana mais perto.',
 m:['Vela','Comida da estação','Flor ou erva da época','Diário'],
 p:['Veja o tema do sabá na roda do ano, no fim desta página.','Arrume uma mesa simples com a comida da estação e a flor.','Acenda a vela e diga o tema em voz alta.','Coma devagar e converse sobre o que ele significa pra você.','Anote no diário com o tipo Ritual.'],
 x:'Vela longe de cortina e gato.'}
];

var TEMAS={
 Samhain:'Honrar quem já partiu e fechar o ciclo.',
 Yule:'Noite mais longa do ano. A luz volta a crescer.',
 Imbolc:'Primeiro sinal de luz. Limpeza e promessa.',
 Ostara:'Equinócio de primavera. Dia e noite iguais, hora de semear.',
 Beltane:'Fogo, fertilidade e começo do calor.',
 Litha:'Dia mais longo do ano. Plenitude e luz alta.',
 Lughnasadh:'Primeira colheita. Gratidão pelo que foi plantado.',
 Mabon:'Equinócio de outono. Balanço e colheita do que sobrou.'
};

/* ===================== TARÔ (78 cartas) ===================== */
var MAJ=[
 {nome:'O Louco',up:'Começo sem plano. Você dá o salto antes de ver o chão.',inv:'Imprudência, ou medo de dar o primeiro passo.'},
 {nome:'O Mago',up:'Tudo que você precisa já está na mesa: vontade, ferramenta e foco. Falta fazer.',inv:'Talento mal usado, truque, ou promessa que nunca vira trabalho.'},
 {nome:'A Sacerdotisa',up:'Saber que não se anuncia. Observe, guarde e não conte tudo.',inv:'Segredo mal guardado, ou intuição que você está ignorando.'},
 {nome:'A Imperatriz',up:'Fartura, corpo, cuidado e criação. O que for regado cresce.',inv:'Cuidar de todo mundo e de si nada. Criação travada.'},
 {nome:'O Imperador',up:'Estrutura, regra e autoridade. Funciona enquanto for justa.',inv:'Rigidez e controle demais, ou ausência total de limite.'},
 {nome:'O Hierofante',up:'Tradição, mestre, regra aprendida. Vale perguntar se ainda serve.',inv:'Questionar o dogma. Quebrar a regra por conta própria.'},
 {nome:'Os Enamorados',up:'Uma escolha entre dois caminhos e o que ela diz sobre você. Também um vínculo importante.',inv:'Escolha adiada, ou o que você diz e o que você faz não batem.'},
 {nome:'O Carro',up:'Avanço por força de vontade. A direção importa mais que a velocidade.',inv:'Perda de rumo, pressa, controle escapando.'},
 {nome:'A Força',up:'Domínio gentil. Paciência com o que é bravo, inclusive em você.',inv:'Dúvida, esgotamento, ou um impulso que venceu o controle.'},
 {nome:'O Eremita',up:'Tempo a sós, busca interna, uma luz pequena e suficiente.',inv:'Isolamento que passou do ponto, ou fuga com cara de recolhimento.'},
 {nome:'A Roda da Fortuna',up:'Um ciclo virando. O que está em cima desce, e o contrário também.',inv:'Maré ruim passageira, ou resistência a uma mudança que já começou.'},
 {nome:'A Justiça',up:'Causa e efeito. Fatos, contratos, equilíbrio e consequência.',inv:'Injustiça, desonestidade, fuga de responsabilidade.'},
 {nome:'O Enforcado',up:'Pausa forçada. Ver a situação de cabeça para baixo.',inv:'Espera inútil, sacrifício sem retorno.'},
 {nome:'A Morte',up:'Fim de um ciclo e transformação. Quase nunca é literal.',inv:'Apego ao que já acabou, mudança adiada.'},
 {nome:'A Temperança',up:'Medida, mistura certa, ritmo. Ir com calma funciona.',inv:'Desequilíbrio, excesso, pressa.'},
 {nome:'O Diabo',up:'Apego, vício, tentação. A corrente existe, mas dá para soltar.',inv:'Soltar um apego, ou estar preso sem perceber.'},
 {nome:'A Torre',up:'Ruptura brusca. O que foi mal construído cai.',inv:'Desastre evitado por pouco, ou negar uma rachadura que já existe.'},
 {nome:'A Estrela',up:'Calma depois da crise. Esperança sem pressa e sem garantia.',inv:'Desânimo, perda de fé, cansaço.'},
 {nome:'A Lua',up:'Incerteza, sonho, medo sem nome. Nem tudo é o que parece.',inv:'Confusão clareando, ou ansiedade alimentada por suposição.'},
 {nome:'O Sol',up:'Clareza, alegria e resultado à vista. Bom sinal.',inv:'Alegria menor ou adiada, resultado abaixo do esperado.'},
 {nome:'O Julgamento',up:'Um chamado, um balanço, uma segunda chance de decidir.',inv:'Autocrítica dura demais, ou ignorar o chamado.'},
 {nome:'O Mundo',up:'Ciclo completo. Fechamento e entrega.',inv:'Falta o último passo. Algo ficou inacabado.'}
];
var NIPES=[{id:'paus',nome:'Paus',elem:'Fogo'},{id:'copas',nome:'Copas',elem:'Água'},{id:'espadas',nome:'Espadas',elem:'Ar'},{id:'ouros',nome:'Ouros',elem:'Terra'}];
var RANKS=['Ás','Dois','Três','Quatro','Cinco','Seis','Sete','Oito','Nove','Dez','Valete','Cavaleiro','Rainha','Rei'];
var RK=['Á','2','3','4','5','6','7','8','9','10','VAL','CAV','RAI','REI'];
var MIN={
 paus:[
  ['Uma faísca de ideia ou de vontade. Hora de começar algo que te anima.','Ideia sem fôlego, começo adiado ou entusiasmo que apaga rápido.'],
  ['Você já tem algo e decide pra onde levar. Planeje o próximo passo.','Medo de sair do que é conhecido, ou plano que não sai do papel.'],
  ['Os planos estão em andamento e o retorno vem de longe. Espere sem desistir.','Atraso, falta de retorno ou plano que depende de quem falha.'],
  ['Celebração, casa e base firme. Um marco que vale comemorar.','Ambiente instável ou comemoração adiada. A base ainda precisa de acerto.'],
  ['Disputa e competição, com muita gente puxando pra lados diferentes.','Conflito que esfria ou briga evitada. Também, competição desleal.'],
  ['Vitória e reconhecimento depois de esforço.','Reconhecimento que não vem, ou orgulho que atrapalha.'],
  ['Defender sua posição contra pressão. Mantenha o que conquistou.','Cansaço de se defender, ou ceder cedo demais.'],
  ['Movimento rápido. Mensagens, viagens e coisas se resolvendo.','Atraso, ruído na comunicação ou pressa que causa erro.'],
  ['Cansaço grande, mas o fim está perto. Resista mais um pouco.','Exaustão, desconfiança ou vontade de desistir.'],
  ['Peso demais nos ombros. Revise o que dá pra delegar.','Soltar uma carga ou desabar sob ela. Hora de pedir ajuda.'],
  ['Notícia ou ideia nova, curiosidade e vontade de testar.','Impulso sem rumo ou mensagem que atrasa.'],
  ['Ação rápida, paixão e movimento. Cuidado com a pressa.','Impulsividade, raiva ou promessa que não se cumpre.'],
  ['Calor, confiança e presença. Quem aparece com segurança.','Ciúme, insegurança ou controle excessivo.'],
  ['Liderança com visão e vontade. Quem inspira e decide.','Autoridade imposta, ego inflado ou impaciência.']
 ],
 copas:[
  ['Um sentimento novo chega. Abertura, afeto, intuição.','Emoção represada, afeto sem retorno ou coração fechado.'],
  ['União e troca de mão dupla. Um vínculo que se equilibra.','Desequilíbrio na relação, mal-entendido ou acordo rompido.'],
  ['Celebração entre amigos e alegria compartilhada.','Excesso, fofoca ou festa que esvazia. Também, isolamento.'],
  ['Tédio ou desinteresse. Uma oferta passa batido porque você olha pra outra coisa.','Você acorda do tédio, percebe o que estava na frente e volta a se interessar.'],
  ['Perda e luto. Ainda restam duas copas de pé atrás de você.','Aceitar a perda e começar a olhar o que ficou.'],
  ['Nostalgia, infância, um gesto de gentileza que vem do passado.','Preso ao passado, ou idealização do que já foi.'],
  ['Muitas possibilidades e pouca clareza. Cuidado com ilusão.','Escolha enfim feita, ou desilusão que traz chão.'],
  ['Partir de algo que não alimenta mais, mesmo sem destino claro.','Ficar por medo, ou voltar pra algo que já acabou.'],
  ['Desejo realizado e satisfação. Aproveite.','Satisfação rasa, ou desejo que decepciona ao se realizar.'],
  ['Harmonia afetiva, casa e família em paz.','Desencontro na família, ou imagem de felicidade que não bate com a realidade.'],
  ['Mensagem afetuosa, sensibilidade e criatividade.','Imaturidade emocional, drama ou bloqueio criativo.'],
  ['Proposta, romance e charme. Alguém que se aproxima com o coração.','Promessa vazia, ilusão ou humor oscilante.'],
  ['Empatia, intuição e cuidado. Sentir sem se afogar.','Dependência emocional, absorver o que é dos outros ou fechar-se.'],
  ['Equilíbrio emocional e diplomacia. Sentir e ainda assim decidir.','Frieza, manipulação emocional ou explosões guardadas.']
 ],
 espadas:[
  ['Clareza, verdade e decisão. Uma ideia que corta a névoa.','Confusão, verdade evitada ou palavra dura demais.'],
  ['Impasse. Você evita decidir pra evitar o desconforto.','Decisão forçada, ou a venda que cai e mostra o que você não queria ver.'],
  ['Dor, mágoa ou uma verdade que machuca. Sentir faz parte.','Dor que cicatriza devagar, ou mágoa guardada por tempo demais.'],
  ['Descanso e pausa. Recolher-se pra recuperar.','Inquietação, pausa curta demais ou recuperação forçada.'],
  ['Vitória que custa caro, conflito e orgulho.','Reconciliação, ou vontade de largar uma briga que não vale.'],
  ['Travessia calma, mudança pra um lugar mais tranquilo.','Bagagem emocional que vem junto, ou mudança que empaca.'],
  ['Estratégia, sigilo ou fuga. Alguém age por conta própria.','Segredo revelado, culpa ou consciência pesada.'],
  ['Sentir-se preso. Boa parte das amarras é mental.','Libertação aos poucos, ou aceitar que a saída existe.'],
  ['Ansiedade, insônia e preocupação que cresce de noite.','Preocupação diminuindo, ou ruminação que pede ajuda.'],
  ['Um fim doloroso e definitivo. Depois dele, só dá pra subir.','Recuperação lenta, ou recusa em deixar acabar.'],
  ['Curiosidade, olhar atento e perguntas. Aprender e investigar.','Fofoca, palavras sem filtro ou vigilância excessiva.'],
  ['Pressa mental, argumentos afiados e ação direta.','Impulsividade verbal, agressividade ou falta de foco.'],
  ['Lucidez e franqueza. Dizer o que é sem enfeite.','Frieza, amargura ou crítica dura demais.'],
  ['Razão, justiça e autoridade intelectual.','Autoritarismo, frieza ou uso da lógica pra ferir.']
 ],
 ouros:[
  ['Oportunidade concreta: dinheiro, trabalho, base nova.','Oportunidade perdida ou plano sem lastro.'],
  ['Equilibrar prioridades e recursos. Flexibilidade.','Desorganização, excesso de tarefas ou contas descompensadas.'],
  ['Trabalho em equipe e ofício bem feito. Reconhecimento pelo que você sabe.','Falta de cooperação, trabalho mal feito ou desvalorização.'],
  ['Segurar o que tem, poupar e proteger. Também, controle demais.','Soltar, gastar sem medo, ou perder o controle.'],
  ['Escassez, preocupação com dinheiro e sensação de ficar de fora. Há ajuda por perto.','Melhora aos poucos, ou orgulho que impede de pedir apoio.'],
  ['Dar e receber, generosidade e justiça na troca.','Dívida, favor com condição ou desigualdade na troca.'],
  ['Paciência. A colheita vem, mas ainda não é hoje.','Impaciência, esforço mal investido ou frustração.'],
  ['Aprendizado e dedicação ao ofício. Prática diária.','Perfeccionismo, tédio com a rotina ou trabalho sem cuidado.'],
  ['Independência, conforto e fruto do próprio esforço.','Dependência financeira, ou conforto que isola.'],
  ['Legado, base familiar e estabilidade que dura.','Conflito de herança, instabilidade ou perda de patrimônio.'],
  ['Estudo, oferta prática ou notícia boa de trabalho.','Preguiça, procrastinação ou plano que não passa da ideia.'],
  ['Método, rotina e constância. Devagar, mas sem parar.','Teimosia, estagnação ou excesso de cautela.'],
  ['Cuidado prático, abundância e conforto. Quem sustenta com carinho.','Descuido consigo, obsessão por dinheiro ou excesso de zelo.'],
  ['Estabilidade, sucesso material e segurança.','Ganância, rigidez ou materialismo.']
 ]
};
var CARTAS=MAJ.map(function(c){return {nome:c.nome,up:c.up,inv:c.inv,nipe:null,rank:-1,rk:''}});
NIPES.forEach(function(n){
  MIN[n.id].forEach(function(m,i){
    CARTAS.push({nome:RANKS[i]+' de '+n.nome,up:m[0],inv:m[1],nipe:n.id,rank:i,rk:RK[i],elem:n.elem});
  });
});

var SPREADS=[
 {id:'um',nome:'Uma carta',desc:'Resposta curta pra uma pergunta, ou conselho do momento.',
  pos:[['A carta','Leia como resposta curta, ou como o conselho do momento.']]},
 {id:'tres',nome:'Passado, presente e futuro',desc:'Um fio de tempo sobre uma situação.',
  pos:[['Passado','O que traz até aqui.'],['Presente','Onde as coisas estão agora.'],['Futuro próximo','O que se desenha nas próximas semanas.']]},
 {id:'tres2',nome:'Situação, desafio e conselho',desc:'Pra decidir como agir.',
  pos:[['Situação','O que está acontecendo.'],['Desafio','O que atrapalha.'],['Conselho','Um jeito de agir.']]},
 {id:'cruz',nome:'Cruz celta',desc:'Dez cartas pra uma pergunta que pede fôlego.',
  pos:[['O assunto','O coração da pergunta, como ela está hoje.'],['O que cruza','O que atravessa ou complica o assunto.'],['A base','A raiz, o que sustenta a situação.'],
       ['Passado recente','O que acabou de passar e ainda pesa.'],['A coroa','O que você almeja, ou o melhor resultado possível.'],['Próximo passo','O que vem nas próximas semanas.'],
       ['Você','Como você se coloca diante disso.'],['O ambiente','Pessoas e circunstâncias em volta.'],['Esperanças e medos','O que você quer e o que teme, que costumam ser parentes.'],
       ['Resultado','Onde isso tende a chegar se nada mudar.']]}
];

/* ===================== ARTE (SVG desenhado por código) ===================== */
var ROMAN=['0','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'];
var ORN='<svg viewBox="0 0 120 12" width="120" height="12" aria-hidden="true"><path d="M0 6H46M74 6H120" fill="none" stroke="currentColor" stroke-width="1"/><path d="M60 0.8l1.9 3.9 4.3.6-3.1 3 .7 4.2-3.8-2-3.8 2 .7-4.2-3.1-3 4.3-.6z" fill="currentColor"/></svg>';

function starPts(cx,cy,r,n,st,rot){
  var pts=[],j,a;
  for(j=0;j<n;j++){
    a=(2*Math.PI*((j*st)%n)/n)-Math.PI/2+(rot||0)*Math.PI/180;
    pts.push((cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1));
  }
  return pts.join(' ');
}
function rays(cx,cy,r1,r2,n){
  var s='',i,a;
  for(i=0;i<n;i++){
    a=2*Math.PI*i/n;
    s+='<path d="M'+(cx+r1*Math.cos(a)).toFixed(1)+' '+(cy+r1*Math.sin(a)).toFixed(1)+'L'+(cx+r2*Math.cos(a)).toFixed(1)+' '+(cy+r2*Math.sin(a)).toFixed(1)+'"/>';
  }
  return s;
}

/* lua pequena, sem clipPath, pra usar em grade */
function miniMoon(p,px){
  var k=Math.cos(2*Math.PI*p), rx=(Math.abs(k)*9).toFixed(2), sw=k>0?0:1;
  var lit='M10 1A9 9 0 0 1 10 19A'+rx+' 9 0 0 '+sw+' 10 1Z';
  var tr=p<0.5?' transform="translate(20 0) scale(-1 1)"':'';
  return '<svg class="mm" viewBox="0 0 20 20" width="'+px+'" height="'+px+'" aria-hidden="true"><circle cx="10" cy="10" r="9" class="m-shadow"/><path d="'+lit+'" class="m-lit"'+tr+'/></svg>';
}

/* lua grande com anel do ciclo (29,5 dias) */
function moonHero(p,label){
  var cx=150,cy=150,r=70,i,a,s='',k=Math.cos(2*Math.PI*p),rx=(Math.abs(k)*r).toFixed(2),sw=k>0?0:1;
  for(i=0;i<30;i++){
    a=(i/29.53)*2*Math.PI-Math.PI/2;
    var q=(i===0||i===15||i===7||i===22), r1=q?112:115, r2=q?124:121;
    s+='<line class="m-tick'+(q?' q':'')+'" x1="'+(cx+r1*Math.cos(a)).toFixed(1)+'" y1="'+(cy+r1*Math.sin(a)).toFixed(1)+'" x2="'+(cx+r2*Math.cos(a)).toFixed(1)+'" y2="'+(cy+r2*Math.sin(a)).toFixed(1)+'"/>';
  }
  var ang=p*2*Math.PI-Math.PI/2, px=(cx+118*Math.cos(ang)).toFixed(1), py=(cy+118*Math.sin(ang)).toFixed(1);
  var large=p>0.5?1:0;
  var prog=p>0.003?'<path class="m-prog" d="M150 32A118 118 0 '+large+' 1 '+px+' '+py+'"/>':'';
  var lit='M'+cx+' '+(cy-r)+'A'+r+' '+r+' 0 0 1 '+cx+' '+(cy+r)+'A'+rx+' '+r+' 0 0 '+sw+' '+cx+' '+(cy-r)+'Z';
  var tr=p<0.5?' transform="translate(300 0) scale(-1 1)"':'';
  return '<svg viewBox="0 0 300 300" role="img" aria-label="'+label+'">'
    +'<defs><radialGradient id="halo"><stop offset="55%" stop-color="var(--glow)" stop-opacity=".55"/><stop offset="100%" stop-color="var(--glow)" stop-opacity="0"/></radialGradient>'
    +'<clipPath id="luaClip"><path d="'+lit+'"/></clipPath></defs>'
    +'<circle cx="150" cy="150" r="100" fill="url(#halo)"/>'
    +s+prog+'<circle class="m-dot" cx="'+px+'" cy="'+py+'" r="6.5"/>'
    +'<circle class="m-shadow" cx="150" cy="150" r="'+r+'"/>'
    +'<g'+tr+'><g clip-path="url(#luaClip)"><path class="m-lit" d="'+lit+'"/>'
    +'<circle class="m-crater" cx="128" cy="120" r="12"/><circle class="m-crater" cx="172" cy="166" r="16"/><circle class="m-crater" cx="136" cy="184" r="7"/><circle class="m-crater" cx="180" cy="118" r="6"/></g></g>'
    +'<text class="m-lab" x="150" y="14">NOVA</text><text class="m-lab" x="150" y="294">CHEIA</text>'
    +'<text class="m-lab" x="290" y="153" transform="rotate(90 290 153)">CRESCENTE</text>'
    +'<text class="m-lab" x="10" y="153" transform="rotate(-90 10 153)">MINGUANTE</text></svg>';
}

/* elementos: triângulos alquímicos */
function elemSVG(e){
  var t={Fogo:'M8 2L14 13H2Z',Água:'M2 3H14L8 14Z',Ar:'M8 2L14 13H2ZM4.5 9H11.5',Terra:'M2 3H14L8 14ZM4.5 7H11.5'}[e]||'M8 2L14 13H2Z';
  return '<svg class="el" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="'+t+'"/></svg>';
}

/* ---------- miniaturas de ervas, plantas e pedras ---------- */
function hex2rgb(h){h=h.replace('#','');return [parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]}
function darken(h,f){var c=hex2rgb(h);return 'rgb('+Math.round(c[0]*f)+','+Math.round(c[1]*f)+','+Math.round(c[2]*f)+')'}
function lum(h){var c=hex2rgb(h);return 0.3*c[0]+0.59*c[1]+0.11*c[2]}

var FORMAS={
 'Alecrim':['folha','#4F7F63'],'Manjericão':['folha','#3E8E4F'],'Alfazema (lavanda)':['flor','#8E7BC4'],'Arruda':['folha','#6C9B82'],
 'Guiné':['folha','#5C8A3C'],'Hortelã':['folha','#46A06B'],'Camomila':['flor','#F2F0E8'],'Louro':['folha','#4A6E3A'],
 'Canela':['pau','#A8643A'],'Cravo-da-índia':['graos','#5A3A2A'],'Sálvia':['folha','#8FA58A'],'Erva-doce':['folha','#7FA86B'],
 'Alho':['bulbo','#EDE6D8'],'Erva-cidreira':['folha','#6DB57A'],'Capim-limão':['folha','#8BBF5A'],'Gengibre':['raiz','#C9A36A'],
 'Rosa (pétalas)':['flor','#D95B7A'],'Jasmim':['flor','#F6F2E6'],'Calêndula':['flor','#F0922B'],'Tomilho':['folha','#6E8F5B'],
 'Eucalipto':['folha','#7BA39A'],'Artemísia':['folha','#9BB4A0'],'Valeriana':['flor','#E6B7C8'],'Erva-luísa (cidró)':['folha','#7EBB6E'],
 'Mil-folhas':['flor','#F4F1EA'],'Pimenta-do-reino':['graos','#2E2A28'],'Anis-estrelado':['estrela','#7A4A2B'],
 'Olíbano (incenso)':['resina','#D8C48A'],'Mirra':['resina','#9A5F3A'],'Benjoim':['resina','#C07A4A'],
 'Erva-de-gato':['folha','#8FB58A'],'Hibisco (vinagreira)':['flor','#C42B4E'],
 'Espada-de-são-jorge':['espada','#3F7A52'],'Comigo-ninguém-pode':['vaso','#4B9B63'],'Samambaia':['folha','#3F8F4A'],
 'Violeta-africana':['flor','#7E57C2'],'Orquídea':['flor','#E8D7F2'],'Jiboia':['vaso','#6CB06A'],'Zamioculca':['vaso','#2F6B4A'],
 'Lírio-da-paz':['flor','#F5F5EE'],'Babosa':['espada','#7BAF6A'],'Girassol':['flor','#F2B705'],'Cacto':['cacto','#4A8C62'],
 'Planta-jade':['vaso','#5FA36E'],'Bambu-da-sorte':['folha','#7CB66B'],'Maranta (planta-da-oração)':['vaso','#3F7A52'],
 'Costela-de-adão':['vaso','#2F7B4A'],'Palmeira-areca':['folha','#67A85C'],'Lírio verdadeiro (Lilium)':['flor','#F7F2EC'],
 'Quartzo-transparente':['ponta','#DDEBF2'],'Ametista':['ponta','#8E5BC2'],'Quartzo-rosa':['bruta','#F2B5C6'],'Citrino':['ponta','#E5A82C'],
 'Turmalina-negra':['ponta','#2A2830'],'Obsidiana':['bruta','#1F1D26'],'Selenita':['ponta','#EEF1F4'],'Pedra-da-lua':['cabo','#CFD8E8'],
 'Olho-de-tigre':['cabo','#A5732A'],'Malaquita':['cabo','#1E8C5B'],'Labradorita':['cabo','#4D6F86'],'Hematita':['bruta','#6F7078'],
 'Ágata':['cabo','#B7C0C8'],'Jaspe-vermelho':['cabo','#A63A2D'],'Cornalina':['cabo','#E0702B'],'Pirita':['bruta','#C9B25A'],
 'Fluorita':['gema','#7CCFB4'],'Lápis-lazúli':['cabo','#274A9E'],'Amazonita':['cabo','#4FB8A8'],'Aventurina-verde':['cabo','#4FA06A'],
 'Sodalita':['cabo','#2F4FA0'],'Água-marinha':['gema','#8EC9E0'],'Granada':['gema','#8E1F2E'],'Turquesa':['cabo','#3FB8C0'],
 'Rodocrosita':['cabo','#E0708F'],'Quartzo-fumê':['ponta','#6E5F54'],'Opala':['cabo','#E8E3F2'],'Peridoto':['gema','#A6C93A'],
 'Jade':['cabo','#5FA67C'],'Cianita':['ponta','#4E7FC8'],'Ônix':['cabo','#17161B'],'Calcita':['bruta','#F0A455'],
 'Lepidolita':['bruta','#B08CC8'],'Pedra-do-sol':['cabo','#E39A4A'],'Âmbar':['resina','#D9902B'],'Rodonita':['cabo','#D8738A'],
 'Calcedônia-azul':['cabo','#A5C1E0']
};
function glifo(x){
  var f=FORMAS[x.n]||[x.t==='pedra'?'gema':'folha','#5F8F6A'], k=f[0], c=f[1], d=darken(c,.6), g='', i, a;
  var S=' stroke="'+d+'" stroke-width="1.2" stroke-linejoin="round"';
  switch(k){
    case 'folha':
      g='<path d="M24 45C24 32 24 20 24 6" fill="none" stroke="'+d+'" stroke-width="2" stroke-linecap="round"/>'
       +'<ellipse cx="15" cy="33" rx="8" ry="3.4" transform="rotate(-35 15 33)" fill="'+c+'"'+S+'/>'
       +'<ellipse cx="33" cy="27" rx="8" ry="3.4" transform="rotate(35 33 27)" fill="'+c+'"'+S+'/>'
       +'<ellipse cx="15" cy="19" rx="7" ry="3" transform="rotate(-35 15 19)" fill="'+c+'"'+S+'/>'
       +'<ellipse cx="33" cy="13" rx="7" ry="3" transform="rotate(35 33 13)" fill="'+c+'"'+S+'/>'
       +'<ellipse cx="24" cy="7" rx="3" ry="5" fill="'+c+'"'+S+'/>';
      break;
    case 'flor':
      var cc=lum(c)>190?'#E5A92E':'#F6E7A8';
      g='<path d="M24 46V30" fill="none" stroke="#4F8A5A" stroke-width="2" stroke-linecap="round"/><ellipse cx="30" cy="38" rx="6" ry="2.6" transform="rotate(-30 30 38)" fill="#5E9A66"/>';
      for(i=0;i<6;i++){a=i*60;g+='<ellipse cx="'+(24+9*Math.cos(a*Math.PI/180)).toFixed(1)+'" cy="'+(20+9*Math.sin(a*Math.PI/180)).toFixed(1)+'" rx="7" ry="4.2" transform="rotate('+a+' '+(24+9*Math.cos(a*Math.PI/180)).toFixed(1)+' '+(20+9*Math.sin(a*Math.PI/180)).toFixed(1)+')" fill="'+c+'"'+S+'/>'}
      g+='<circle cx="24" cy="20" r="4.6" fill="'+cc+'" stroke="'+darken(cc,.6)+'" stroke-width="1"/>';
      break;
    case 'estrela':
      g='<polygon points="'+starPts(24,24,20,8,3,0)+'" fill="'+c+'"'+S+'/><circle cx="24" cy="24" r="5" fill="'+darken(c,.7)+'"/>';
      break;
    case 'bulbo':
      g='<path d="M24 5C22 12 12 17 12 29C12 38 18 43 24 43C30 43 36 38 36 29C36 17 26 12 24 5Z" fill="'+c+'"'+S+'/>'
       +'<path d="M24 8V42M18 16C14 24 14 34 20 42M30 16C34 24 34 34 28 42" fill="none" stroke="'+darken(c,.75)+'" stroke-width="1"/>';
      break;
    case 'graos':
      g='<circle cx="17" cy="18" r="6" fill="'+c+'"'+S+'/><circle cx="31" cy="16" r="5.5" fill="'+c+'"'+S+'/><circle cx="24" cy="29" r="6.5" fill="'+c+'"'+S+'/><circle cx="13" cy="36" r="5" fill="'+c+'"'+S+'/><circle cx="34" cy="36" r="5.5" fill="'+c+'"'+S+'/>'
       +'<circle cx="15" cy="16" r="1.6" fill="#fff" opacity=".35"/><circle cx="22" cy="27" r="1.8" fill="#fff" opacity=".35"/>';
      break;
    case 'pau':
      g='<g transform="rotate(-25 24 24)"><rect x="6" y="14" width="36" height="11" rx="5.5" fill="'+c+'"'+S+'/><rect x="8" y="27" width="32" height="10" rx="5" fill="'+darken(c,.85)+'"'+S+'/>'
       +'<ellipse cx="9" cy="19.5" rx="2.6" ry="4" fill="'+darken(c,.55)+'"/><ellipse cx="11" cy="32" rx="2.4" ry="3.6" fill="'+darken(c,.5)+'"/></g>';
      break;
    case 'resina':
      g='<path d="M10 28L15 15L27 10L38 17L40 31L30 40L16 38Z" fill="'+c+'"'+S+'/><path d="M15 15L22 24L27 10M22 24L30 40M22 24L10 28M22 24L38 17" fill="none" stroke="'+darken(c,.7)+'" stroke-width="1"/><path d="M17 17L24 14L22 20Z" fill="#fff" opacity=".4"/>';
      break;
    case 'raiz':
      g='<ellipse cx="22" cy="28" rx="13" ry="8" transform="rotate(-15 22 28)" fill="'+c+'"'+S+'/><ellipse cx="33" cy="17" rx="8" ry="5" transform="rotate(35 33 17)" fill="'+c+'"'+S+'/><ellipse cx="12" cy="20" rx="6" ry="4.4" transform="rotate(-50 12 20)" fill="'+c+'"'+S+'/>'
       +'<path d="M14 30L30 26M28 22L20 24" fill="none" stroke="'+darken(c,.7)+'" stroke-width="1"/>';
      break;
    case 'vaso':
      g='<path d="M12 31H36L33 45H15Z" fill="#B5654A" stroke="#7A3F2D" stroke-width="1.2" stroke-linejoin="round"/><rect x="10" y="28" width="28" height="5" rx="1.5" fill="#C27A5E" stroke="#7A3F2D" stroke-width="1.2"/>'
       +'<ellipse cx="14" cy="18" rx="9" ry="4" transform="rotate(-50 14 18)" fill="'+c+'"'+S+'/><ellipse cx="34" cy="17" rx="9" ry="4" transform="rotate(50 34 17)" fill="'+c+'"'+S+'/><ellipse cx="24" cy="12" rx="4.4" ry="10" fill="'+c+'"'+S+'/>';
      break;
    case 'espada':
      g='<path d="M24 45C17 32 18 16 24 4C30 16 31 32 24 45Z" fill="'+c+'"'+S+'/><path d="M13 45C9 36 10 24 15 16C18 26 19 36 13 45Z" fill="'+darken(c,.9)+'"'+S+'/><path d="M35 45C39 36 38 24 33 16C30 26 29 36 35 45Z" fill="'+darken(c,.9)+'"'+S+'/><path d="M24 8V42" stroke="'+darken(c,.65)+'" stroke-width="1" fill="none"/>';
      break;
    case 'cacto':
      g='<path d="M12 45H36" stroke="#7A3F2D" stroke-width="2" stroke-linecap="round"/><rect x="18" y="8" width="12" height="36" rx="6" fill="'+c+'"'+S+'/>'
       +'<path d="M18 28H12C10 28 10 24 10 22V19" fill="none" stroke="'+c+'" stroke-width="5" stroke-linecap="round"/><path d="M30 24H36C38 24 38 20 38 18V15" fill="none" stroke="'+c+'" stroke-width="5" stroke-linecap="round"/>'
       +'<path d="M24 12V40M21 20L19 19M27 28L29 27M21 34L19 33" stroke="'+darken(c,.6)+'" stroke-width="1" fill="none"/>';
      break;
    case 'ponta':
      g='<path d="M24 3L33 12V37L24 45L15 37V12Z" fill="'+c+'"'+S+'/><path d="M24 3V45M15 12L24 20L33 12M15 37L24 29L33 37" fill="none" stroke="'+darken(c,.7)+'" stroke-width="1"/><path d="M24 3L15 12L24 20Z" fill="#fff" opacity=".35"/><path d="M33 12L33 37L24 45L24 29Z" fill="#000" opacity=".12"/>';
      break;
    case 'gema':
      g='<path d="M11 18L17 8H31L37 18L24 42Z" fill="'+c+'"'+S+'/><path d="M11 18H37M17 8L21 18L24 8L27 18L31 8M21 18L24 42L27 18" fill="none" stroke="'+darken(c,.65)+'" stroke-width="1"/><path d="M17 8L11 18H21Z" fill="#fff" opacity=".35"/>';
      break;
    case 'cabo':
      g='<ellipse cx="24" cy="27" rx="17" ry="14" fill="'+c+'"'+S+'/><ellipse cx="24" cy="27" rx="11" ry="8.5" fill="none" stroke="'+darken(c,.75)+'" stroke-width="1" opacity=".7"/><ellipse cx="18" cy="21" rx="6" ry="3.4" transform="rotate(-25 18 21)" fill="#fff" opacity=".35"/>';
      break;
    default: /* bruta */
      g='<path d="M8 30L12 16L25 8L38 15L41 31L31 41L15 39Z" fill="'+c+'"'+S+'/><path d="M12 16L22 24L25 8M22 24L31 41M22 24L8 30M22 24L38 15M22 24L41 31" fill="none" stroke="'+darken(c,.7)+'" stroke-width="1"/><path d="M14 17L24 11L22 20Z" fill="#fff" opacity=".35"/>';
  }
  return '<svg viewBox="0 0 48 48" aria-hidden="true">'+g+'</svg>';
}

/* ícones pequenos pra receitas e rituais */
var ICON_TIPO={
 'Banho':'<path d="M12 3C8 9 6 12 6 15a6 6 0 0 0 12 0c0-3-2-6-6-12z"/>',
 'Defumação':'<path d="M9 20c-2-3 2-4 0-7s2-4 0-7M15 20c-2-3 2-4 0-7s2-4 0-7"/>',
 'Sachê e sal':'<path d="M7 9h10l2 11H5zM9 9c0-3 1-5 3-5s3 2 3 5M8 14h8"/>',
 'Chá':'<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 5h-2M8 4v2M12 4v2"/>',
 'Água e óleo':'<path d="M9 3h6v4l3 4v9H6v-9l3-4zM6 14h12"/>'
};
function iconTipo(t){return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+(ICON_TIPO[t]||ICON_TIPO['Chá'])+'</svg>'}
function iconRitual(f){
  var P={nova:0,crescente:0.25,cheia:0.5,minguante:0.75};
  if(f in P) return miniMoon(P[f],30);
  if(f==='saba') return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/>'+rays(12,12,7,10.5,8)+'</svg>';
  return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><polygon points="'+starPts(12,12,9,5,2,0)+'"/></svg>';
}

function sunUp(cx,cy,r1,r2,n){
  var s='',i,a;
  for(i=0;i<n;i++){
    a=Math.PI+Math.PI*(i+0.5)/n;
    s+='<path d="M'+(cx+r1*Math.cos(a)).toFixed(1)+' '+(cy+r1*Math.sin(a)).toFixed(1)+'L'+(cx+r2*Math.cos(a)).toFixed(1)+' '+(cy+r2*Math.sin(a)).toFixed(1)+'"/>';
  }
  return s;
}
/* ---------- arcanos maiores (emblemas originais, 100x100) ---------- */
var ART_MAJ=[
/* 0 O Louco */ function(){return '<path class="fs" d="M2 100V70H38L44 76V100Z"/><circle class="fk" cx="74" cy="26" r="9"/>'+rays(74,26,13,19,12)+'<path d="M40 68C52 38 70 50 82 72" stroke-dasharray="2 5"/><circle cx="31" cy="57" r="4"/><path class="fs" d="M31 62L24 71H38Z"/><path d="M34 63L44 58"/>'},
/* 1 O Mago */ function(){return '<path d="M50 24C58 10 74 10 74 24C74 38 58 38 50 24C42 10 26 10 26 24C26 38 42 38 50 24Z"/><path d="M50 40V64"/><circle class="fk" cx="50" cy="38" r="3"/><path d="M16 80H84"/><circle class="fs" cx="28" cy="72" r="5"/><path class="fs" d="M43 66H55L53 76H45Z"/><path d="M66 64V77"/><path d="M76 63V77M72 70H80"/>'},
/* 2 A Sacerdotisa */ function(){return '<rect class="fs" x="12" y="16" width="11" height="68"/><rect class="fs" x="77" y="16" width="11" height="68"/><path d="M23 18Q50 42 77 18"/><path class="fk" d="M57 40A14 14 0 1 0 57 66A11 11 0 1 1 57 40Z"/><rect x="38" y="74" width="24" height="10"/>'},
/* 3 A Imperatriz */ function(){var s='',i;for(i=0;i<12;i++){var a=i*30*Math.PI/180;s+='<circle class="fk" cx="'+(50+27*Math.cos(a)).toFixed(1)+'" cy="'+(40+27*Math.sin(a)).toFixed(1)+'" r="1.8"/>'}return s+'<circle cx="50" cy="40" r="14"/><path d="M50 54V80M40 67H60"/><path d="M14 90C12 66 20 52 26 42M86 90C88 66 80 52 74 42"/><ellipse class="fs" cx="22" cy="58" rx="3" ry="6" transform="rotate(-25 22 58)"/><ellipse class="fs" cx="78" cy="58" rx="3" ry="6" transform="rotate(25 78 58)"/>'},
/* 4 O Imperador */ function(){return '<rect class="fs" x="28" y="28" width="44" height="46"/><path d="M28 34C12 28 8 52 20 52C27 52 26 43 20 43"/><path d="M72 34C88 28 92 52 80 52C73 52 74 43 80 43"/><circle class="fk" cx="50" cy="50" r="9"/>'+rays(50,50,12,17,8)+'<path d="M20 82H80"/><path d="M26 74V88M74 74V88"/>'},
/* 5 O Hierofante */ function(){return '<path d="M50 10V68M43 20H57M39 30H61M35 40H65"/><path d="M20 28V86M80 28V86"/><path d="M34 88L66 70M66 88L34 70"/><circle class="fs" cx="34" cy="88" r="3"/><circle class="fs" cx="66" cy="88" r="3"/>'},
/* 6 Os Enamorados */ function(){return '<path class="fs" d="M14 34Q50 2 86 34Q50 26 14 34Z"/><path class="fk" d="M50 34L52 41L59 43L52 45L50 52L48 45L41 43L48 41Z"/><circle cx="30" cy="62" r="6"/><path class="fs" d="M30 69L20 90H40Z"/><circle cx="70" cy="62" r="6"/><path class="fs" d="M70 69L60 90H80Z"/><path d="M38 76H62"/>'},
/* 7 O Carro */ function(){return '<path d="M16 38Q50 10 84 38"/><circle class="fk" cx="32" cy="30" r="1.8"/><circle class="fk" cx="50" cy="24" r="1.8"/><circle class="fk" cx="68" cy="30" r="1.8"/><rect class="fs" x="22" y="42" width="56" height="28"/><circle class="fk" cx="50" cy="56" r="5"/><circle cx="32" cy="78" r="9"/><circle cx="68" cy="78" r="9"/><path d="M32 69V87M23 78H41M68 69V87M59 78H77"/>'},
/* 8 A Força */ function(){return '<circle class="fs" cx="50" cy="60" r="17"/>'+rays(50,60,20,28,14)+'<circle class="fk" cx="43" cy="56" r="1.8"/><circle class="fk" cx="57" cy="56" r="1.8"/><path d="M50 60V66M43 68Q50 74 57 68"/><path d="M50 18C54 10 64 10 64 18C64 26 54 26 50 18C46 10 36 10 36 18C36 26 46 26 50 18Z"/>'},
/* 9 O Eremita */ function(){return '<path class="fs" d="M4 92L32 54L46 74L60 58L96 92Z"/><path d="M68 18V90"/><path class="fs" d="M60 18H76L73 34H63Z"/><path d="M68 21L71 27H65ZM68 32L65 26H71Z"/><circle cx="40" cy="44" r="5"/><path class="fs" d="M40 50L30 76H50Z"/><path d="M52 66L62 60"/>'},
/* 10 A Roda da Fortuna */ function(){return '<circle cx="50" cy="50" r="33"/><circle class="fs" cx="50" cy="50" r="10"/>'+rays(50,50,10,33,8)+'<circle class="fk" cx="50" cy="12" r="3.5"/><circle class="fk" cx="50" cy="88" r="3.5"/><circle class="fk" cx="12" cy="50" r="3.5"/><circle class="fk" cx="88" cy="50" r="3.5"/>'},
/* 11 A Justiça */ function(){return '<path d="M50 14V86M36 88H64"/><circle class="fk" cx="50" cy="12" r="3"/><path d="M22 30H78"/><path d="M22 30L14 48M22 30L30 48M78 30L70 48M78 30L86 48"/><path class="fs" d="M12 48H32Q22 62 12 48Z"/><path class="fs" d="M68 48H88Q78 62 68 48Z"/>'},
/* 12 O Enforcado */ function(){return '<path d="M16 16H84"/><path d="M50 16V30"/><rect class="fs" x="43" y="30" width="14" height="26" rx="2"/><path d="M43 36L34 48M57 36L66 48"/><circle cx="50" cy="65" r="7"/><circle cx="50" cy="65" r="12" stroke-dasharray="2 4"/><path d="M26 16V90M74 16V90" stroke-opacity=".4"/>'},
/* 13 A Morte */ function(){return '<path d="M6 74H94"/><path class="fs" d="M24 74A26 26 0 0 1 76 74Z"/>'+sunUp(50,74,30,38,9)+'<path d="M78 28V74"/><path class="fs" d="M78 28H96V52H78Z"/><circle cx="87" cy="40" r="3"/><circle class="fk" cx="87" cy="40" r="1.2"/><path d="M8 52V74M20 52V74M6 52H22"/>'},
/* 14 A Temperança */ function(){return '<path d="M22 24Q50 6 78 24"/><circle class="fk" cx="50" cy="22" r="4"/><path class="fs" d="M12 54H34L31 72H15Z"/><path class="fs" d="M66 72H88L85 90H69Z"/><path d="M34 56C48 38 60 48 74 72"/><path d="M50 86H62"/>'},
/* 15 O Diabo */ function(){return '<circle cx="50" cy="42" r="28"/><polygon class="fs" points="'+starPts(50,42,26,5,2,180)+'"/><rect class="fs" x="32" y="76" width="36" height="10"/><ellipse cx="20" cy="66" rx="7" ry="3.5"/><ellipse cx="14" cy="76" rx="7" ry="3.5"/><ellipse cx="80" cy="66" rx="7" ry="3.5"/><ellipse cx="86" cy="76" rx="7" ry="3.5"/>'},
/* 16 A Torre */ function(){return '<path class="fs" d="M36 32H64V86H36Z"/><path d="M32 32V22H40V26H46V22H54V26H60V22H68V32Z"/><rect x="46" y="42" width="8" height="12"/><path d="M76 6L58 34H68L52 60"/><circle class="fk" cx="22" cy="54" r="3"/><circle class="fk" cx="28" cy="70" r="2.5"/><circle class="fk" cx="82" cy="68" r="3"/><circle class="fk" cx="86" cy="52" r="2.2"/>'},
/* 17 A Estrela */ function(){return '<polygon class="fs" points="'+starPts(50,34,26,8,3,0)+'"/><circle class="fk" cx="14" cy="14" r="2"/><circle class="fk" cx="86" cy="18" r="2"/><circle class="fk" cx="10" cy="48" r="2"/><circle class="fk" cx="90" cy="50" r="2"/><path d="M14 76Q32 66 50 76T86 76"/><path d="M14 88Q32 78 50 88T86 88"/>'},
/* 18 A Lua */ function(){return '<circle cx="50" cy="40" r="30"/><path class="fk" d="M58 22A19 19 0 1 0 58 58A15 15 0 1 1 58 22Z"/><rect class="fs" x="8" y="62" width="14" height="26"/><rect class="fs" x="78" y="62" width="14" height="26"/><path d="M50 92C36 84 62 78 50 70"/>'},
/* 19 O Sol */ function(){var s='',i;for(i=0;i<16;i++){var a=i*22.5*Math.PI/180;s+=(i%2?'<path d="M'+(50+22*Math.cos(a)).toFixed(1)+' '+(40+22*Math.sin(a)).toFixed(1)+'L'+(50+30*Math.cos(a)).toFixed(1)+' '+(40+30*Math.sin(a)).toFixed(1)+'"/>':'<path d="M'+(50+22*Math.cos(a)).toFixed(1)+' '+(40+22*Math.sin(a)).toFixed(1)+'L'+(50+36*Math.cos(a)).toFixed(1)+' '+(40+36*Math.sin(a)).toFixed(1)+'"/>')}return '<circle class="fk" cx="50" cy="40" r="16"/>'+s+'<path d="M6 88H94"/><circle class="fs" cx="22" cy="78" r="6"/><circle class="fs" cx="50" cy="78" r="6"/><circle class="fs" cx="78" cy="78" r="6"/><path d="M22 84V88M50 84V88M78 84V88"/>'},
/* 20 O Julgamento */ function(){return '<path class="fs" d="M14 32L62 24L82 12V48L62 36L14 42Z"/><path d="M86 24H96M86 30H98M86 36H96"/><rect class="fs" x="34" y="44" width="18" height="14"/><path d="M43 46V56M39 50H47"/><path class="fs" d="M10 92V76Q20 66 30 76V92Z"/><path class="fs" d="M38 92V76Q48 66 58 76V92Z"/><path class="fs" d="M66 92V76Q76 66 86 76V92Z"/>'},
/* 21 O Mundo */ function(){var s='',i;for(i=0;i<20;i++){var a=i*18*Math.PI/180;s+='<path d="M'+(50+30*Math.cos(a)).toFixed(1)+' '+(50+38*Math.sin(a)).toFixed(1)+'L'+(50+35*Math.cos(a)).toFixed(1)+' '+(50+43*Math.sin(a)).toFixed(1)+'"/>'}return '<ellipse cx="50" cy="50" rx="30" ry="38"/>'+s+'<path class="fs" d="M50 30L61 50L50 70L39 50Z"/><circle class="fk" cx="12" cy="12" r="4"/><circle class="fk" cx="88" cy="12" r="4"/><circle class="fk" cx="12" cy="88" r="4"/><circle class="fk" cx="88" cy="88" r="4"/>'}
];

/* ---------- naipes ---------- */
function sym(n,x,y,s){
  var g='';
  if(n==='paus') g='<path d="M0 -13V13"/><path d="M0 -4Q8 -6 9 -13M0 3Q-8 1 -9 -5M0 9Q8 7 9 1"/><circle class="fk" cx="0" cy="-13" r="2.2"/>';
  else if(n==='copas') g='<path class="fs" d="M-9 -9H9C9 3 3 6 0 6C-3 6 -9 3 -9 -9Z"/><path d="M0 6V12M-5 13H5"/>';
  else if(n==='espadas') g='<path class="fs" d="M0 -14L4 -3V8H-4V-3Z"/><path d="M-8 8H8M0 8V14"/>';
  else g='<circle class="fs" r="10"/><polygon points="'+starPts(0,0,7,5,2,0)+'"/>';
  return '<g transform="translate('+x+' '+y+') scale('+s+')">'+g+'</g>';
}
var PIPS={
 2:[[50,28],[50,72]],3:[[50,22],[50,50],[50,78]],4:[[32,30],[68,30],[32,70],[68,70]],
 5:[[32,28],[68,28],[50,50],[32,72],[68,72]],6:[[32,24],[68,24],[32,50],[68,50],[32,76],[68,76]],
 7:[[32,24],[68,24],[32,50],[68,50],[32,76],[68,76],[50,37]],
 8:[[32,24],[68,24],[32,50],[68,50],[32,76],[68,76],[50,37],[50,63]],
 9:[[30,20],[70,20],[30,40],[70,40],[50,50],[30,60],[70,60],[30,80],[70,80]],
 10:[[30,20],[70,20],[50,30],[30,40],[70,40],[30,60],[70,60],[50,70],[30,80],[70,80]]
};
var COROA={
 11:'<path class="fs" d="M34 30Q50 4 70 20Q58 20 50 34Z"/>',
 12:'<path class="fs" d="M32 34A18 18 0 0 1 68 34Z"/><path d="M50 14Q62 4 68 14"/>',
 13:'<polygon class="fs" points="34,32 34,18 42,25 50,12 58,25 66,18 66,32"/>',
 14:'<polygon class="fs" points="28,32 28,14 38,24 44,10 50,22 56,10 62,24 72,14 72,32"/>'
};
function artSVG(id){
  var c=CARTAS[id], inner='', pts, i;
  if(!c.nipe){inner=ART_MAJ[id]()}
  else if(c.rank===0){inner=sym(c.nipe,50,52,2.6)+'<polygon class="fk" points="'+starPts(50,12,3,4,1,0)+'"/>'}
  else if(c.rank<=9){pts=PIPS[c.rank+1];for(i=0;i<pts.length;i++)inner+=sym(c.nipe,pts[i][0],pts[i][1],c.rank>=5?0.95:1.15)}
  else {inner=COROA[c.rank+1]+sym(c.nipe,50,64,1.7)}
  return '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'+inner+'</svg>';
}

function cartaEl(id,inv,o){
  o=o||{};
  var c=CARTAS[id], d=el('div',{class:'face'+(c.nipe?' s-'+c.nipe:' maj')+(inv?' inv':'')+(o.sm?' sm':'')+(o.novo?' novo':''),role:'img','aria-label':c.nome+(inv?', invertida':'')});
  if(o.i!=null) d.style.setProperty('--i',o.i);
  d.innerHTML='<div class="in"><p class="num">'+(c.nipe?c.rk:ROMAN[id])+'</p><div class="art">'+artSVG(id)+'</div><p class="cname">'+c.nome+'</p></div>';
  return d;
}
function dorsoEl(){
  var d=el('div',{class:'dorso','aria-hidden':'true'});
  d.innerHTML='<div class="in"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38"/><circle cx="50" cy="50" r="30"/><polygon points="'+starPts(50,50,26,8,3,0)+'"/><circle cx="50" cy="50" r="8"/></svg></div>';
  return d;
}

/* ===================== APP ===================== */
LIB.forEach(function(x,i){x._i=i});
var GL={nova:'Lua nova',crescente:'Crescente',cheia:'Lua cheia',minguante:'Minguante',sempre:'Qualquer dia',saba:'Sabá'};
var TAGS={anotacao:'Anotação',ritual:'Ritual',sonho:'Sonho',tiragem:'Tiragem',receita:'Receita'};

/* ---------- armazenamento ---------- */
var KEY='grimorio-v1', DRAFT='grimorio-rascunho';
var items=[], mode='conectando', db=null, ready=false, mem=[];
function loadLocal(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return mem}}
function saveLocal(a){mem=a;try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
function loadDraft(){try{return localStorage.getItem(DRAFT)||''}catch(e){return ''}}
function saveDraft(t){try{localStorage.setItem(DRAFT,t)}catch(e){}}
var STATUS={
  conectando:'Conectando ao armazenamento.',
  db:'Salvo no grimório. Só você lê o que está aqui.',
  local:'Salvo só neste navegador. Se você limpar os dados do navegador, tudo some.',
  lento:'O armazenamento ainda não respondeu. O que aparece pode estar desatualizado.',
  leitura:'Não consegui salvar aqui. Só quem criou o grimório escreve nele.',
  erro:'Não consegui salvar agora. Tente de novo em instantes.'
};
function setStatus(k){document.querySelectorAll('.stline').forEach(function(s){s.textContent=STATUS[k]||''})}
function semId(e){var d=Object.assign({},e); delete d.id; return d}
function porKind(k){return items.filter(function(x){return x.kind===k})}

async function salvar(id,doc){
  if(mode==='db'){
    try{await db.collection('grimorio').doc(id).set(doc); return true}
    catch(e){setStatus(e&&e.code==='invalid_argument'?'leitura':'erro'); return false}
  }
  var arr=loadLocal().filter(function(x){return x.id!==id});
  arr.push(Object.assign({id:id},doc)); arr.sort(function(a,b){return b.ts-a.ts});
  saveLocal(arr); items=arr; renderTudo(); return true;
}
async function apagar(id){
  if(mode==='db'){
    try{await db.collection('grimorio').doc(id).delete()}catch(e){setStatus('erro')}
    return;
  }
  items=loadLocal().filter(function(x){return x.id!==id}); saveLocal(items); renderTudo();
}
async function startStore(){
  var d=null;
  try{d=window.claude&&window.claude.use?await window.claude.use('db'):null}catch(e){d=null}
  if(!d){mode='local'; items=loadLocal(); ready=true; setStatus('local'); renderTudo(); return}
  db=d; mode='db'; setStatus('conectando');
  var timer=setTimeout(function(){ready=true; setStatus('lento'); renderTudo()},10000);
  db.collection('grimorio').orderBy('ts','desc').limit(500).onSnapshot(function(snap){
    items=snap.docs.map(function(x){return Object.assign({id:x.id},x.data())});
    if(!snap.metadata.fromCache){clearTimeout(timer); ready=true; setStatus('db')}
    renderTudo();
  },function(err){
    clearTimeout(timer); ready=true; setStatus('erro'); renderTudo();
  });
}
function delBtn(id,label){
  var b=el('button',{type:'button',class:'link danger'},label||'Apagar'), armed=false, t;
  b.addEventListener('click',function(){
    if(!armed){armed=true; b.textContent='Confirmar'; t=setTimeout(function(){armed=false; b.textContent=label||'Apagar'},4000)}
    else{clearTimeout(t); b.disabled=true; apagar(id)}
  });
  return b;
}

/* ---------- ligações com o diário ---------- */
var pendRef=null;
function renderRefPend(){
  var box=$('refPend'); box.replaceChildren();
  if(!pendRef) return;
  box.append(el('span',{class:'refchip'},'Ligado a: '+pendRef.n,
    el('button',{type:'button',class:'link',onclick:function(){pendRef=null; renderRefPend()}},'tirar')));
}
function anotar(texto,tag,ref){
  var t=$('texto'), base=t.value.replace(/\s+$/,'');
  t.value=(base?base+'\n\n':'')+texto;
  saveDraft(t.value);
  pendRef=ref||null; renderRefPend();
  var r=$('tag-'+tag); if(r) r.checked=true;
  location.hash='diario';
  setTimeout(function(){t.focus(); t.setSelectionRange(t.value.length,t.value.length)},50);
}
var rcAberto=null, rcTipo='todas', rFiltro='todos', rAberto=null, taroAberto=null;
function abrirRef(ref){
  if(ref.k==='ritual'){rFiltro='todos'; rAberto=ref.id; renderRituais(); location.hash='rituais'}
  else if(ref.k==='receita'){rcTipo='todas'; rcAberto=ref.id; renderReceitas(); location.hash='receitas'}
  else if(ref.k==='tiragem'){taroAberto=ref.id; renderTaroHist(); location.hash='taro'}
}

/* ---------- estoque: o que casa com o quê ---------- */
var EXTRAS=[
  {id:'x-vela',nome:'vela',keys:['vela']},{id:'x-salg',nome:'sal grosso',keys:['sal grosso']},
  {id:'x-oli',nome:'olíbano',keys:['olibano']},{id:'x-mirra',nome:'mirra',keys:['mirra']},
  {id:'x-benj',nome:'benjoim',keys:['benjoim']},{id:'x-carv',nome:'carvão de incenso',keys:['carvao']},
  {id:'x-pim',nome:'pimenta-do-reino',keys:['pimenta']},{id:'x-lar',nome:'laranja',keys:['laranja']}
];
function rxEsc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
function mkRx(k){
  var e=rxEsc(k).replace(/^([a-z]+)/,'$1s?');
  return new RegExp('(^|[^a-z])'+e+'([^a-z]|$)');
}
var GROUPS=[];
LIB.forEach(function(x,i){
  var base=norm(x.n.replace(/\(.*?\)/g,'')).trim(), par=(x.n.match(/\((.*?)\)/)||[])[1], ks=[base];
  if(par){var p=norm(par).trim(); if(p!=='petalas') ks.push(p)}
  GROUPS.push({id:'l'+i,nome:x.n.replace(/\s*\(.*?\)/,'').toLowerCase(),res:ks.map(mkRx)});
});
EXTRAS.forEach(function(g){GROUPS.push({id:g.id,nome:g.nome,res:g.keys.map(mkRx)})});

function estoque(){return porKind('stock')}
function estoqueAtivo(){return estoque().filter(function(s){return (s.qtd||0)>0})}
function stockIds(){
  var ids={};
  estoqueAtivo().forEach(function(s){
    var n=norm(s.nome);
    GROUPS.forEach(function(g){if(g.res.some(function(r){return r.test(n)})) ids[g.id]=true});
  });
  return ids;
}
function avalia(lista,ids){
  var tot=0, ok=0, falta=[];
  lista.forEach(function(s){
    if(/receita|opcional/i.test(s)) return;
    var n=norm(s), g=GROUPS.filter(function(x){return x.res.some(function(r){return r.test(n)})});
    if(!g.length) return;
    tot++;
    if(g.some(function(x){return ids[x.id]})) ok++; else falta.push(g[0].nome);
  });
  return {tot:tot,ok:ok,falta:falta};
}
function atualizarBadges(){
  var ids=stockIds(), tem=estoqueAtivo().length>0;
  document.querySelectorAll('[data-bdg]').forEach(function(b){
    var p=b.getAttribute('data-bdg').split(':'), lista=p[0]==='r'?RECEITAS[p[1]].i:RITUAIS[p[1]].m;
    var a=avalia(lista,ids);
    if(!tem||!a.tot){b.textContent=''; b.className='bdg'; return}
    if(!a.falta.length){b.textContent='tem tudo'; b.className='bdg ok'}
    else{b.textContent='faltam '+a.falta.length; b.className='bdg falta'}
  });
  document.querySelectorAll('[data-falta]').forEach(function(n){
    var p=n.getAttribute('data-falta').split(':'), lista=p[0]==='r'?RECEITAS[p[1]].i:RITUAIS[p[1]].m;
    var a=avalia(lista,ids);
    n.textContent=(tem&&a.falta.length)?'Falta no seu estoque: '+a.falta.join(', ')+'.':(tem&&a.tot?'Você tem tudo que dá pra conferir. Itens comuns de casa, como água e papel, não entram na conta.':'');
  });
}

/* ---------- Hoje ---------- */
function renderMoon(){
  var now=new Date(), m=moonInfo(now), pct=Math.round(m.ilum*100);
  $('date').textContent=now.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
  $('brandMoon').innerHTML=miniMoon(m.p,22);
  $('moonArt').innerHTML=moonHero(m.p,m.nome+', '+pct+'% iluminada');
  $('faseNome').textContent=m.nome;
  $('faseMeta').textContent=pct+'% iluminada · '+m.idade.toLocaleString('pt-BR',{maximumFractionDigits:1})+' dias desde a lua nova';
  $('faseTrad').textContent=m.trad;
  var nf=nextPhase(now,0.5), nn=nextPhase(now,0), sb=nextSabbat(now);
  $('nextFull').textContent=fmtDia(nf)+' · '+emDias(diasAte(nf));
  $('nextNew').textContent=fmtDia(nn)+' · '+emDias(diasAte(nn));
  $('sabaNome').textContent='Próximo sabá, '+sb.nome;
  $('sabaData').textContent=sb.data.toLocaleDateString('pt-BR',{day:'numeric',month:'long'})+' · '+emDias(sb.dias);
}
function cartaDeHoje(){
  var hoje=dayKey(new Date());
  return porKind('card').filter(function(x){return x.dia===hoje}).sort(function(a,b){return a.ts-b.ts})[0]||null;
}
var sorteando=false, acabou=false;
async function tirarCarta(){
  if(sorteando||cartaDeHoje()) return;
  sorteando=true; renderCarta();
  var now=new Date();
  acabou=true;
  await salvar(newId('c-'+dayKey(now)+'-'),{kind:'card',ts:now.getTime(),dia:dayKey(now),carta:randInt(CARTAS.length),invertida:randInt(100)<30});
  sorteando=false; renderCarta();
}
function renderCarta(){
  var box=$('cartaBox'); box.replaceChildren();
  var rec=cartaDeHoje();
  if(rec&&CARTAS[rec.carta]){
    var c=CARTAS[rec.carta], inv=!!rec.invertida;
    box.append(el('div',{class:'carta-row'},
      el('div',{class:'cw'},cartaEl(rec.carta,inv,{novo:acabou})),
      el('div',{class:'meaning'},
        el('span',{class:'label',text:inv?'Invertida':'Em pé'}),
        el('p',{text:inv?c.inv:c.up}),
        el('button',{type:'button',class:'btn ghost',id:'anotar',onclick:function(){anotar('Carta do dia: '+c.nome+(inv?' (invertida)':'')+'\n','tiragem')}},'Anotar no diário'))));
    return;
  }
  var pronto=ready&&!sorteando;
  box.append(el('div',{class:'carta-row'},
    el('div',{class:'cw'},dorsoEl()),
    el('div',{class:'meaning'},
      el('p',{class:'pergunta',text:ready?'Você ainda não tirou a carta de hoje.':'Conferindo se você já tirou a carta de hoje.'}),
      el('button',{type:'button',class:'btn',id:'tirar',disabled:!pronto,onclick:tirarCarta},'Tirar a carta'))));
}
function renderFaseRituais(){
  var g=groupOf(moonInfo(new Date()).i), ul=$('faseRituais');
  ul.replaceChildren();
  RITUAIS.forEach(function(r,idx){
    if(r.f!==g) return;
    var a=el('a',{href:'#rituais'},r.n);
    a.addEventListener('click',function(){rFiltro='todos'; rAberto=idx; renderRituais()});
    ul.append(el('li',null,a,el('span',{class:'tg',text:r.tempo})));
  });
}
function validadeInfo(s){
  if(!s.val) return null;
  var p=s.val.split('-'); if(p.length!==3) return null;
  var d=new Date(+p[0],+p[1]-1,+p[2]);
  return {data:d,dias:diasAte(d),txt:p[2]+'/'+p[1]+'/'+p[0]};
}
function alertasEl(){
  var venc=[], logo=[], acab=[];
  estoque().forEach(function(s){
    if((s.qtd||0)<=0){acab.push(s.nome); return}
    var v=validadeInfo(s); if(!v) return;
    if(v.dias<0) venc.push(s.nome+' ('+v.txt+')');
    else if(v.dias<=30) logo.push(s.nome+' ('+emDias(v.dias)+')');
  });
  if(!venc.length&&!logo.length&&!acab.length) return null;
  var box=el('div');
  function bloco(t,l){if(l.length) box.append(el('div',{class:'aviso'},el('span',{class:'label',text:t}),lst('ul','',l)))}
  bloco('Vencidos',venc); bloco('Vencem em até 30 dias',logo); bloco('Acabaram',acab);
  return box;
}
function renderHojeExtra(){
  var box=$('hojeExtra'); box.replaceChildren();
  var hoje=dayKey(new Date()), ag=porKind('agenda').filter(function(x){return x.dia===hoje});
  if(ag.length){
    var ul=el('ul',{class:'mini-list'});
    ag.forEach(function(a){ul.append(el('li',null,el('span',{text:(a.feito?'Feito: ':'')+a.texto})))});
    box.append(el('h2',{class:'sec',text:'Na agenda de hoje'}),ul);
  }
  var al=alertasEl();
  if(al) box.append(el('h2',{class:'sec',text:'No seu estoque'}),al);
}

/* ---------- Tarô ---------- */
var spId='um', taroAtual=null;
function spOf(id){return SPREADS.filter(function(s){return s.id===id})[0]}
function embaralhar(){
  var a=CARTAS.map(function(_,i){return i}), i, j, t;
  for(i=a.length-1;i>0;i--){j=randInt(i+1); t=a[i]; a[i]=a[j]; a[j]=t}
  return a;
}
function spreadEl(sp,cartas,novo){
  var wrap;
  if(sp.id==='um'){
    wrap=el('div',{class:'sp-um'},el('div',{class:'cw'},cartaEl(cartas[0].c,cartas[0].inv,{novo:novo,i:0})));
  }else if(sp.id==='cruz'){
    wrap=el('div',{class:'cruz'});
    cartas.forEach(function(x,i){
      wrap.append(el('div',{class:'cell cz'+(i+1)},el('span',{class:'bg',text:String(i+1)}),cartaEl(x.c,x.inv,{novo:novo,i:i,sm:true})));
    });
  }else{
    wrap=el('div',{class:'sp-3'});
    cartas.forEach(function(x,i){
      wrap.append(el('div',{class:'cell'},el('span',{class:'pos',text:sp.pos[i][0]}),cartaEl(x.c,x.inv,{novo:novo,i:i,sm:true})));
    });
  }
  return wrap;
}
function leituraEl(sp,cartas){
  var box=el('div');
  cartas.forEach(function(x,i){
    var c=CARTAS[x.c], p=sp.pos[i];
    box.append(el('div',{class:'leitura'},
      el('h3',{text:(sp.pos.length>1?(i+1)+'. ':'')+p[0]}),
      el('p',{class:'pd',text:p[1]}),
      el('p',{class:'cn'},c.nome,x.inv?' ':null,x.inv?el('span',{text:'(invertida)'}):null),
      el('p',{text:x.inv?c.inv:c.up})));
  });
  return box;
}
function resumoTaro(cartas){
  if(cartas.length<3) return '';
  var maj=0, inv=0, n={}, best=null;
  cartas.forEach(function(x){
    var c=CARTAS[x.c]; if(x.inv) inv++;
    if(!c.nipe) maj++; else n[c.nipe]=(n[c.nipe]||0)+1;
  });
  Object.keys(n).forEach(function(k){if(!best||n[k]>n[best]) best=k});
  var t=maj+' de '+cartas.length+' são arcanos maiores'+(maj>=Math.ceil(cartas.length/2)?', o que costuma indicar um tema que pesa mais que o cotidiano':'')+'. '+inv+' invertida'+(inv===1?'':'s')+'.';
  if(best&&n[best]>=3) t+=' Predominam '+NIPES.filter(function(p){return p.id===best})[0].nome+' ('+NIPES.filter(function(p){return p.id===best})[0].elem.toLowerCase()+').';
  return t;
}
function descTaro(sp,doc){
  var l=['Tiragem: '+sp.nome];
  if(doc.pergunta) l.push('Pergunta: '+doc.pergunta);
  doc.cartas.forEach(function(x,i){l.push(sp.pos[i][0]+': '+CARTAS[x.c].nome+(x.inv?' (invertida)':''))});
  return l.join('\n')+'\n';
}
function tirarTaro(){
  var sp=spOf(spId), deck=embaralhar().slice(0,sp.pos.length), now=new Date(), id=newId('t');
  var doc={kind:'spread',ts:now.getTime(),dia:dayKey(now),sp:sp.id,pergunta:$('pergunta').value.trim(),
    cartas:deck.map(function(c){return {c:c,inv:randInt(100)<30}})};
  taroAtual={id:id,doc:doc};
  renderTaroRes(true);
  salvar(id,doc);
}
function renderTaroRes(novo){
  var box=$('taroRes'); box.replaceChildren();
  if(!taroAtual) return;
  var d=taroAtual.doc, sp=spOf(d.sp), r=resumoTaro(d.cartas);
  if(d.pergunta) box.append(el('p',{class:'fine',text:'Pergunta: '+d.pergunta}));
  box.append(spreadEl(sp,d.cartas,novo),leituraEl(sp,d.cartas));
  if(r) box.append(el('p',{class:'fine',text:r}));
  box.append(el('div',{class:'acts'},
    el('button',{type:'button',class:'btn ghost',id:'taro-anotar',onclick:function(){
      anotar(descTaro(sp,d),'tiragem',{k:'tiragem',id:taroAtual.id,n:sp.nome+', '+new Date(d.ts).toLocaleDateString('pt-BR',{day:'numeric',month:'short'})});
    }},'Anotar no diário'),
    el('button',{type:'button',class:'link',onclick:tirarTaro},'Tirar de novo')));
}
function renderTaro(){
  chipRow('spChips',SPREADS.map(function(s){return [s.nome,s.id]}),spId,function(k){spId=k; taroAtual=null; renderTaro(); renderTaroRes()},'sp-');
  $('spDesc').textContent=spOf(spId).desc;
}
function renderTaroHist(){
  var ul=$('taroHist'); ul.replaceChildren();
  var lst0=porKind('spread').sort(function(a,b){return b.ts-a.ts}).slice(0,30);
  $('taroHistVazio').hidden=lst0.length>0;
  lst0.forEach(function(e){
    var sp=spOf(e.sp); if(!sp||!e.cartas) return;
    var nomes=e.cartas.slice(0,3).map(function(x){return CARTAS[x.c].nome}).join(', ')+(e.cartas.length>3?'…':'');
    ul.append(el('li',null,el('details',{class:'hist',open:e.id===taroAberto},
      el('summary',null,el('span',{class:'sm'},
        el('span',{class:'row'},el('span',{class:'nm',text:sp.nome}),el('span',{class:'kind',text:new Date(e.ts).toLocaleDateString('pt-BR',{day:'numeric',month:'short'})})),
        el('span',{class:'tg',text:(e.pergunta?e.pergunta+' · ':'')+nomes}))),
      el('div',{class:'det'},
        spreadEl(sp,e.cartas,false),leituraEl(sp,e.cartas),
        el('div',{class:'acts'},
          el('button',{type:'button',class:'link',onclick:function(){
            anotar(descTaro(sp,e),'tiragem',{k:'tiragem',id:e.id,n:sp.nome+', '+new Date(e.ts).toLocaleDateString('pt-BR',{day:'numeric',month:'short'})});
          }},'Anotar no diário'),delBtn(e.id))))));
  });
}

/* ---------- Calendário ---------- */
var hoje0=new Date(), calY=hoje0.getFullYear(), calM=hoje0.getMonth(), calSel=dayKey(hoje0), agPre=null;
var MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
function fasesDoMes(y,m){
  var out={nova:{},cheia:{}}, start=new Date(y,m,1), end=new Date(y,m+1,1);
  [[0,'nova'],[0.5,'cheia']].forEach(function(pr){
    var d=nextPhase(new Date(y,m,0,12),pr[0]), g=0;
    while(d<end&&g++<4){
      if(d>=start) out[pr[1]][d.getDate()]=d;
      d=nextPhase(new Date(d.getTime()+3*86400000),pr[0]);
    }
  });
  return out;
}
function sabaDoDia(m,d){
  for(var i=0;i<SABAS.length;i++) if(SABAS[i][1]===m&&SABAS[i][2]===d) return SABAS[i][0];
  return null;
}
function renderCal(){
  $('calTitulo').textContent=MESES[calM].charAt(0).toUpperCase()+MESES[calM].slice(1)+' de '+calY;
  var grid=$('calGrid'); grid.replaceChildren();
  var first=new Date(calY,calM,1).getDay(), n=new Date(calY,calM+1,0).getDate(), i;
  var fm=fasesDoMes(calY,calM), hk=dayKey(new Date());
  var ent={}, ag={};
  porKind('entry').forEach(function(e){ent[e.dia||dayKey(new Date(e.ts))]=true});
  porKind('agenda').forEach(function(a){ag[a.dia]=true});
  for(i=0;i<first;i++) grid.append(el('span',{class:'dia vazio-c','aria-hidden':'true'}));
  for(i=1;i<=n;i++){
    (function(d){
      var dt=new Date(calY,calM,d,12), k=dayKey(dt), m=moonInfo(dt), s=sabaDoDia(calM,d);
      var cls='dia'+(k===hk?' hoje':'')+(k===calSel?' sel':'')+(fm.nova[d]?' nova':'')+(fm.cheia[d]?' cheia':'');
      var marks=el('span',{class:'mk'});
      if(s) marks.append(el('i',{class:'d-s',text:'✦'}));
      if(ent[k]) marks.append(el('i',{class:'d-e'}));
      if(ag[k]) marks.append(el('i',{class:'d-a'}));
      var b=el('button',{type:'button',class:cls,'aria-label':d+' de '+MESES[calM]+', '+m.nome+(s?', '+s:''),'aria-pressed':k===calSel?'true':'false',onclick:function(){calSel=k; renderCal()}},
        el('span',{class:'n',text:String(d)}),el('span',{class:'mm',html:miniMoon(m.p,22)}),marks);
      grid.append(b);
    })(i);
  }
  var fl=$('calFases'); fl.replaceChildren();
  [['nova',0],['cheia',0.5]].forEach(function(pr){
    Object.keys(fm[pr[0]]).forEach(function(d){
      fl.append(el('span',{html:miniMoon(pr[1],16)},(pr[0]==='nova'?'nova ':'cheia ')+d+'/'+(calM+1<10?'0':'')+(calM+1)));
    });
  });
  // ordenar por dia
  var arr=Array.prototype.slice.call(fl.children).sort(function(a,b){return parseInt(a.textContent.split(' ')[1],10)-parseInt(b.textContent.split(' ')[1],10)});
  arr.forEach(function(x){fl.append(x)});
  renderDia();
}
function renderDia(){
  var box=$('calDia'); box.replaceChildren();
  var p=calSel.split('-'), dt=new Date(+p[0],+p[1]-1,+p[2],12), m=moonInfo(dt), s=sabaDoDia(dt.getMonth(),dt.getDate());
  box.append(el('h3',{text:(function(t){return t.charAt(0).toUpperCase()+t.slice(1)})(dt.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}))}));
  box.append(el('p',{class:'sub',text:m.nome+', '+Math.round(m.ilum*100)+'% iluminada'+(s?' · Sabá de '+s+'. '+TEMAS[s]:'')}));
  var ags=porKind('agenda').filter(function(a){return a.dia===calSel}).sort(function(a,b){return a.ts-b.ts});
  box.append(el('span',{class:'label',text:'Agenda'}));
  if(!ags.length) box.append(el('p',{class:'fine',text:'Nada agendado neste dia.'}));
  ags.forEach(function(a){
    var cb=el('input',{type:'checkbox','aria-label':'Feito: '+a.texto,checked:!!a.feito,onchange:function(){var d=semId(a); d.feito=!a.feito; salvar(a.id,d)}});
    var t=el('span',{class:'t'});
    if(a.rid!=null&&RITUAIS[a.rid]){
      var l=el('a',{href:'#rituais',text:a.texto}); l.addEventListener('click',function(){abrirRef({k:'ritual',id:a.rid})}); t.append(l);
    }else t.textContent=a.texto;
    box.append(el('div',{class:'ag'+(a.feito?' feito':'')},cb,t,delBtn(a.id,'Tirar')));
  });
  var g=groupOf(m.i), sel=el('select',{id:'agSel','aria-label':'Ritual'});
  sel.append(el('option',{value:''},'Escolher um ritual'));
  var sug=el('optgroup',{label:'Combina com esta lua'}), out=el('optgroup',{label:'Outros'});
  RITUAIS.forEach(function(r,idx){
    var o=el('option',{value:String(idx)},r.n);
    if(r.f===g||(s&&r.f==='saba')) sug.append(o); else out.append(o);
  });
  if(sug.children.length) sel.append(sug);
  sel.append(out);
  if(agPre!=null){sel.value=String(agPre)}
  var inp=el('input',{type:'text',id:'agTxt',maxlength:'120',autocomplete:'off',placeholder:'Ou escreva o seu: regar o manjericão, limpar o altar'});
  var f=el('form',{id:'agForm',style:'margin-top:12px',onsubmit:function(ev){
    ev.preventDefault();
    var rid=sel.value===''?null:+sel.value, tx=inp.value.trim();
    if(rid==null&&!tx){inp.focus(); return}
    var doc={kind:'agenda',ts:Date.now(),dia:calSel,texto:tx||RITUAIS[rid].n,rid:rid,feito:false};
    agPre=null; salvar(newId('a'),doc);
  }},
    el('label',{class:'field',for:'agSel'},el('span',{class:'label',text:'Agendar neste dia'}),sel),
    el('label',{class:'field',for:'agTxt'},inp),
    el('button',{type:'submit',class:'btn ghost',id:'agAdd'},'Agendar'));
  box.append(f);
  var es=porKind('entry').filter(function(e){return (e.dia||dayKey(new Date(e.ts)))===calSel}).sort(function(a,b){return a.ts-b.ts});
  if(es.length){
    box.append(el('span',{class:'label',text:'Anotações do dia',style:'display:block;margin-top:18px'}));
    var ul=el('ul',{class:'mini-list'});
    es.forEach(function(e){
      var t=(e.texto||''); if(t.length>140) t=t.slice(0,140)+'…';
      ul.append(el('li',null,el('span',{class:'meta',text:fmtEntrada(e.ts)+(e.tag&&TAGS[e.tag]?' · '+TAGS[e.tag]:'')}),t));
    });
    box.append(ul);
  }
}
function irCal(y,m){calY=y; calM=m; renderCal()}

/* ---------- Biblioteca ---------- */
var ftipo='tudo', q='', fgato=false;
var GATO={seguro:'Seguro',cuidado:'Cuidado',toxico:'Tóxico'};
function libItem(x){
  var meta=x.t==='pedra'
    ?'<div><dt>Dureza (Mohs)</dt><dd>'+x.d+'</dd></div>'
    :'<div><dt>Nome científico</dt><dd><i>'+x.c+'</i></dd></div>';
  var gato=x.g?'<div class="g-'+x.g+'"><dt>Para gatos</dt><dd>'+GATO[x.g]+'</dd></div>':'';
  var alerta=x.g==='toxico'?' · <span class="alerta">tóxico pra gatos</span>':x.g==='cuidado'?' · <span class="alerta">cuidado com gatos</span>':'';
  return '<li><details><summary><span class="th">'+glifo(x)+'</span><span class="sm"><span class="row"><span class="nm">'+x.n+'</span><span class="kind">'+x.t+'</span></span>'
    +'<span class="tg">'+x.tags.join(' · ')+alerta+'</span></span></summary>'
    +'<div class="det"><p>'+x.u+'</p><dl class="kv">'+meta+'<div><dt>Elemento na tradição</dt><dd>'+elemSVG(x.e)+x.e+'</dd></div>'+gato+'</dl>'
    +'<p class="care"><span class="label">Cuidado</span>'+x.x+'</p>'
    +'<button type="button" class="btn ghost" data-tenho="'+x._i+'">Tenho em casa</button></div></details></li>';
}
function renderLib(){
  var words=norm(q).split(/\s+/).filter(Boolean);
  var out=LIB.filter(function(x){
    if(ftipo!=='tudo'&&x.t!==ftipo) return false;
    if(fgato&&x.g!=='seguro') return false;
    var hay=norm([x.n,x.c||'',x.tags.join(' '),x.u,x.e].join(' '));
    return words.every(function(w){return hay.indexOf(w)>-1});
  });
  out.sort(function(a,b){return a.n.localeCompare(b.n,'pt-BR')});
  $('lista').innerHTML=out.map(libItem).join('');
  $('vazio').hidden=out.length>0;
  $('contagem').textContent=out.length+' de '+LIB.length+' itens';
  atualizarTenho();
}
function atualizarTenho(){
  var ids=stockIds();
  document.querySelectorAll('[data-tenho]').forEach(function(b){
    var tem=!!ids['l'+b.getAttribute('data-tenho')];
    b.textContent=tem?'No estoque. Ver':'Tenho em casa';
  });
}
function tipoEstoque(x){return x.t==='pedra'?'cristal':x.t}
function tenho(i){
  var x=LIB[i], ids=stockIds();
  if(ids['l'+i]){location.hash='estoque'; return}
  salvar(newId('s'),{kind:'stock',ts:Date.now(),nome:x.n.replace(/\s*\(.*?\)/,''),tipo:tipoEstoque(x),qtd:1,val:'',nota:''});
}

/* ---------- Receitas ---------- */
var RC_TIPOS=[['Todas','todas'],['Banhos','Banho'],['Defumação','Defumação'],['Sachês e sais','Sachê e sal'],['Chás','Chá'],['Águas e óleos','Água e óleo']];
function renderReceitas(){
  chipRow('recChips',RC_TIPOS,rcTipo,function(k){rcTipo=k; rcAberto=null; renderReceitas()},'rc-');
  var ul=$('recLista'); ul.replaceChildren();
  RECEITAS.forEach(function(r,idx){
    if(rcTipo!=='todas'&&r.tipo!==rcTipo) return;
    ul.append(el('li',null,el('details',{open:idx===rcAberto},
      el('summary',null,el('span',{class:'th',html:iconTipo(r.tipo)}),el('span',{class:'sm'},
        el('span',{class:'row'},el('span',{class:'nm'},r.n,el('span',{class:'bdg','data-bdg':'r:'+idx})),el('span',{class:'kind',text:r.tipo})),
        el('span',{class:'tg',text:r.q}))),
      el('div',{class:'det'},
        el('span',{class:'label',text:'Ingredientes'}),lst('ul','ing',r.i),
        el('p',{class:'fine','data-falta':'r:'+idx}),
        el('span',{class:'label',text:'Como fazer'}),lst('ol','steps',r.p),
        el('p',{class:'care'},el('span',{class:'label',text:'Atenção'}),r.x),
        el('button',{type:'button',class:'btn ghost',id:'anotr-'+idx,onclick:function(){anotar('Receita: '+r.n+'\n','receita',{k:'receita',id:idx,n:r.n})}},'Anotar no diário')))));
  });
  $('recVazio').hidden=ul.children.length>0;
  atualizarBadges();
}

/* ---------- Rituais ---------- */
var RT_GRUPOS=[['Todos','todos'],['Lua nova','nova'],['Crescente','crescente'],['Lua cheia','cheia'],['Minguante','minguante'],['Qualquer dia','sempre'],['Sabás','saba']];
function renderRituais(){
  chipRow('ritChips',RT_GRUPOS,rFiltro,function(k){rFiltro=k; rAberto=null; renderRituais()},'rt-');
  var ul=$('ritLista'); ul.replaceChildren();
  RITUAIS.forEach(function(r,idx){
    if(rFiltro!=='todos'&&r.f!==rFiltro) return;
    ul.append(el('li',null,el('details',{open:idx===rAberto},
      el('summary',null,el('span',{class:'th',html:iconRitual(r.f)}),el('span',{class:'sm'},
        el('span',{class:'row'},el('span',{class:'nm'},r.n,el('span',{class:'bdg','data-bdg':'t:'+idx})),el('span',{class:'kind',text:GL[r.f]})),
        el('span',{class:'tg',text:r.tempo+' · '+r.q}))),
      el('div',{class:'det'},
        el('span',{class:'label',text:'Materiais'}),lst('ul','ing',r.m),
        el('p',{class:'fine','data-falta':'t:'+idx}),
        el('span',{class:'label',text:'Passo a passo'}),lst('ol','steps',r.p),
        el('p',{class:'care'},el('span',{class:'label',text:'Cuidado'}),r.x),
        el('div',{class:'acts'},
          el('button',{type:'button',class:'btn ghost',id:'anot-'+idx,onclick:function(){anotar('Ritual: '+r.n+'\n','ritual',{k:'ritual',id:idx,n:r.n})}},'Anotar no diário'),
          el('button',{type:'button',class:'btn ghost',id:'agend-'+idx,onclick:function(){agPre=idx; var n=new Date(); calY=n.getFullYear(); calM=n.getMonth(); calSel=dayKey(n); location.hash='calendario'}},'Agendar'))))));
  });
  atualizarBadges();
}
function proximaData(m,d){
  var t=new Date(), h=new Date(t.getFullYear(),t.getMonth(),t.getDate()), x=new Date(t.getFullYear(),m,d);
  if(x<h) x=new Date(t.getFullYear()+1,m,d);
  return x;
}
function renderRoda(){
  var lista=SABAS.map(function(s){return {n:s[0],data:proximaData(s[1],s[2])}}).sort(function(a,b){return a.data-b.data});
  var dl=$('roda'); dl.replaceChildren();
  lista.forEach(function(s,i){
    dl.append(el('div',null,
      el('dt',null,s.n+(i===0?' (próximo)':''),el('span',{class:'tg',text:TEMAS[s.n]})),
      el('dd',{text:s.data.toLocaleDateString('pt-BR',{day:'numeric',month:'long'})+' · '+emDias(diasAte(s.data))})));
  });
}

/* ---------- Estoque ---------- */
var estEdit=null;
var ESTG=[['erva','Ervas'],['planta','Plantas'],['cristal','Cristais'],['vela','Velas'],['resina','Resinas'],['outro','Outros']];
function renderEstoque(){
  var box=$('estAlertas'); box.replaceChildren();
  var al=alertasEl(); if(al) box.append(al);
  var lista=$('estLista'); lista.replaceChildren();
  var todos=estoque();
  if(!todos.length) lista.append(el('p',{class:'vazio',text:ready?'O estoque está vazio. Adicione o que você tem, ou toque em "Tenho em casa" na Biblioteca.':'Carregando.'}));
  ESTG.forEach(function(g){
    var l=todos.filter(function(s){return (s.tipo||'outro')===g[0]}).sort(function(a,b){return a.nome.localeCompare(b.nome,'pt-BR')});
    if(!l.length) return;
    var sec=el('div',{class:'est-grupo'},el('h3',{text:g[1]}));
    l.forEach(function(s){
      var v=validadeInfo(s), meta=[];
      if(s.nota) meta.push(s.nota);
      var pill=null;
      if((s.qtd||0)<=0) pill=el('span',{class:'pill bad',text:'acabou'});
      else if(v){
        if(v.dias<0) pill=el('span',{class:'pill bad',text:'vencido'});
        else if(v.dias<=30) pill=el('span',{class:'pill warn',text:'vence '+emDias(v.dias)});
        else meta.push('validade '+v.txt);
      }
      function mudar(dq){var d=semId(s); d.qtd=Math.max(0,(s.qtd||0)+dq); salvar(s.id,d)}
      sec.append(el('div',{class:'est-item'},
        el('span',{class:'nome'},el('b',{text:s.nome}),meta.length?el('span',{class:'meta',text:meta.join(' · ')}):null),
        pill,
        el('span',{class:'step'},
          el('button',{type:'button','aria-label':'Diminuir '+s.nome,onclick:function(){mudar(-1)}},'−'),
          el('span',{text:String(s.qtd||0),'aria-label':'Quantidade'}),
          el('button',{type:'button','aria-label':'Aumentar '+s.nome,onclick:function(){mudar(1)}},'+')),
        el('button',{type:'button',class:'link',onclick:function(){editarEstoque(s)}},'Editar'),
        delBtn(s.id,'Tirar')));
    });
    lista.append(sec);
  });
  renderPode();
}
function renderPode(){
  var box=$('estPode'); box.replaceChildren();
  if(!estoqueAtivo().length){box.append(el('p',{class:'vazio',text:'Quando você adicionar itens, as receitas e rituais que dá pra fazer aparecem aqui.'})); return}
  var ids=stockIds(), tudo=[], quase=[];
  function add(tipo,n,i,a,k){
    if(!a.tot) return;
    var o={tipo:tipo,n:n,i:i,k:k,a:a};
    if(!a.falta.length) tudo.push(o); else if(a.falta.length<=2) quase.push(o);
  }
  RECEITAS.forEach(function(r,i){add('Receita',r.n,i,avalia(r.i,ids),'receita')});
  RITUAIS.forEach(function(r,i){add('Ritual',r.n,i,avalia(r.m,ids),'ritual')});
  function lista(titulo,l,falta){
    box.append(el('span',{class:'label',text:titulo,style:'display:block;margin:6px 0'}));
    if(!l.length){box.append(el('p',{class:'fine',text:'Nenhum por enquanto.'})); return}
    var ul=el('ul',{class:'links pode'});
    l.forEach(function(o){
      var a=el('a',{href:'#'+(o.k==='receita'?'receitas':'rituais'),text:o.n});
      a.addEventListener('click',function(){abrirRef({k:o.k,id:o.i})});
      ul.append(el('li',null,a,el('span',{class:'tg',text:o.tipo+(falta?' · falta '+o.a.falta.join(', '):'')})));
    });
    box.append(ul);
  }
  lista('Dá pra fazer agora',tudo,false);
  lista('Falta pouco (1 ou 2 itens)',quase,true);
  box.append(el('p',{class:'fine',text:'A conta só olha ervas, pedras, velas, sal e resinas. Água, papel, pote e itens de casa são considerados presentes.'}));
}
function editarEstoque(s){
  estEdit=s.id;
  $('estNome').value=s.nome; $('estTipo').value=s.tipo||'outro'; $('estQtd').value=s.qtd||0; $('estVal').value=s.val||''; $('estNota').value=s.nota||'';
  $('estTitulo').textContent='Editar item'; $('estSalvar').textContent='Salvar'; $('estCancelar').hidden=false;
  $('estNome').focus(); $('estForm').scrollIntoView({block:'center'});
}
function fimEdicaoEstoque(){
  estEdit=null; $('estForm').reset(); $('estQtd').value=1;
  $('estTitulo').textContent='Adicionar item'; $('estSalvar').textContent='Adicionar'; $('estCancelar').hidden=true;
}

/* ---------- Diário ---------- */
var dq='', dTag='todas', dFase='todas', editId=null;
var D_TAGS=[['Tudo','todas'],['Favoritas','fav'],['Anotação','anotacao'],['Ritual','ritual'],['Sonho','sonho'],['Tiragem','tiragem'],['Receita','receita']];
var D_FASES=[['Qualquer lua','todas'],['Nova','nova'],['Crescente','crescente'],['Cheia','cheia'],['Minguante','minguante']];
var FASE_GRUPO={};
FASES.forEach(function(f,i){FASE_GRUPO[f.nome]=groupOf(i)});
function renderEntradas(){
  chipRow('dTags',D_TAGS,dTag,function(k){dTag=k; renderEntradas()},'dt-');
  chipRow('dFases',D_FASES,dFase,function(k){dFase=k; renderEntradas()},'df-');
  var ol=$('entradas'); ol.replaceChildren();
  var todas=porKind('entry').sort(function(a,b){return b.ts-a.ts});
  var words=norm(dq).split(/\s+/).filter(Boolean);
  var lista=todas.filter(function(e){
    if(dTag==='fav'&&!e.fav) return false;
    if(dTag!=='todas'&&dTag!=='fav'&&e.tag!==dTag) return false;
    if(dFase!=='todas'&&(!e.lua||FASE_GRUPO[e.lua.nome]!==dFase)) return false;
    var hay=norm((e.texto||'')+' '+(e.ref?e.ref.n:'')+' '+(e.lua?e.lua.nome:''));
    return words.every(function(w){return hay.indexOf(w)>-1});
  });
  $('dCont').textContent=todas.length?(lista.length===todas.length?todas.length+(todas.length===1?' anotação':' anotações'):lista.length+' de '+todas.length+' anotações'):'';
  if(!lista.length){
    ol.append(el('li',{class:'entry'},el('p',{class:'meta',text:!ready?'Carregando as anotações.':todas.length?'Nada com esse filtro.':'Nenhuma anotação ainda. A primeira que você guardar leva junto a fase da lua do dia.'})));
    return;
  }
  lista.forEach(function(e){
    var meta=[fmtEntrada(e.ts)];
    if(e.lua) meta.push(e.lua.nome+' '+e.lua.ilum+'%');
    if(e.tag&&TAGS[e.tag]) meta.push(TAGS[e.tag]);
    var li=el('li',{class:'entry'},el('p',{class:'meta',text:meta.join(' · ')}));
    if(editId===e.id){
      var ta=el('textarea',{maxlength:'6000','aria-label':'Editar anotação'}); ta.value=e.texto||'';
      li.append(ta,el('div',{class:'acts'},
        el('button',{type:'button',class:'btn ghost',onclick:function(){
          var t=ta.value.trim(); if(!t){ta.focus(); return}
          var d=semId(e); d.texto=t; editId=null; salvar(e.id,d).then(renderEntradas);
        }},'Salvar'),
        el('button',{type:'button',class:'link',onclick:function(){editId=null; renderEntradas()}},'Cancelar')));
    }else{
      li.append(el('p',{class:'txt',text:e.texto||''}));
      if(e.ref){
        var a=el('a',{href:'#',text:e.ref.n});
        a.addEventListener('click',function(ev){ev.preventDefault(); abrirRef(e.ref)});
        li.append(el('p',{class:'ref'},'Ligado a: ',a));
      }
      li.append(el('div',{class:'acts'},
        el('button',{type:'button',class:'link'+(e.fav?' fav-on':''),'aria-pressed':e.fav?'true':'false',onclick:function(){var d=semId(e); d.fav=!e.fav; salvar(e.id,d)}},e.fav?'★ Favorita':'☆ Favoritar'),
        el('button',{type:'button',class:'link',onclick:function(){editId=e.id; renderEntradas()}},'Editar'),
        delBtn(e.id)));
    }
    ol.append(li);
  });
}

/* ---------- navegação ---------- */
var VIEWS=['hoje','taro','calendario','biblioteca','receitas','rituais','estoque','diario'];
var TABOF={hoje:'hoje',taro:'taro',calendario:'calendario',biblioteca:'acervo',receitas:'acervo',rituais:'acervo',estoque:'acervo',diario:'diario'};
var SUBS=[['biblioteca','Biblioteca'],['receitas','Receitas'],['rituais','Rituais'],['estoque','Estoque']];
function route(){
  var h=(location.hash||'').slice(1), v=VIEWS.indexOf(h)>-1?h:'hoje';
  VIEWS.forEach(function(n){$('v-'+n).hidden=n!==v});
  document.querySelectorAll('[data-tab]').forEach(function(a){
    if(a.getAttribute('data-tab')===TABOF[v]) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  });
  document.querySelectorAll('.subnav a').forEach(function(a){
    if(a.getAttribute('data-s')===v) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  });
  if(v==='hoje') renderMoon();
  if(v==='calendario') renderCal();
  window.scrollTo(0,0);
}
function renderTudo(){
  renderCarta(); renderHojeExtra(); renderFaseRituais(); renderTaroHist(); renderCal(); renderEstoque();
  atualizarBadges(); atualizarTenho();
  if(editId==null) renderEntradas();
}

/* ---------- ligações ---------- */
document.querySelectorAll('.orn[data-orn]').forEach(function(n){n.innerHTML=ORN});
document.querySelectorAll('.subnav[data-sub]').forEach(function(n){
  SUBS.forEach(function(s){n.append(el('a',{href:'#'+s[0],'data-s':s[0]},s[1]))});
});
document.querySelectorAll('.seg button').forEach(function(b){
  b.addEventListener('click',function(){
    ftipo=b.getAttribute('data-t');
    document.querySelectorAll('.seg button').forEach(function(o){o.setAttribute('aria-pressed',o===b?'true':'false')});
    renderLib();
  });
});
$('busca').addEventListener('input',function(){q=this.value; renderLib()});
$('chip-gato').addEventListener('click',function(){fgato=!fgato; this.setAttribute('aria-pressed',fgato?'true':'false'); renderLib()});
document.querySelectorAll('#chips button').forEach(function(b){
  b.addEventListener('click',function(){q=b.getAttribute('data-q'); $('busca').value=q; renderLib()});
});
$('lista').addEventListener('click',function(ev){
  var b=ev.target.closest&&ev.target.closest('[data-tenho]');
  if(b) tenho(+b.getAttribute('data-tenho'));
});
$('tirar-taro').addEventListener('click',tirarTaro);
$('calPrev').addEventListener('click',function(){irCal(calM===0?calY-1:calY,calM===0?11:calM-1)});
$('calNext').addEventListener('click',function(){irCal(calM===11?calY+1:calY,calM===11?0:calM+1)});
$('calHoje').addEventListener('click',function(){var n=new Date(); calSel=dayKey(n); irCal(n.getFullYear(),n.getMonth())});

var nomesLista=[]; LIB.forEach(function(x){nomesLista.push(x.n.replace(/\s*\(.*?\)/,''))});
['Vela branca','Vela verde','Vela preta','Vela vermelha','Vela dourada','Sal grosso','Olíbano','Mirra','Benjoim','Carvão de incenso','Pimenta-do-reino','Laranja'].forEach(function(n){nomesLista.push(n)});
nomesLista.filter(function(n,i){return nomesLista.indexOf(n)===i}).sort(function(a,b){return a.localeCompare(b,'pt-BR')}).forEach(function(n){$('listaNomes').append(el('option',{value:n}))});
$('estNome').addEventListener('change',function(){
  var n=norm(this.value).trim();
  var x=LIB.filter(function(l){return norm(l.n.replace(/\s*\(.*?\)/,'')).trim()===n})[0];
  if(x) $('estTipo').value=tipoEstoque(x);
  else if(/^vela/.test(n)) $('estTipo').value='vela';
  else if(/olibano|mirra|benjoim|carvao/.test(n)) $('estTipo').value='resina';
});
$('estForm').addEventListener('submit',async function(ev){
  ev.preventDefault();
  var nome=$('estNome').value.trim();
  if(!nome){$('estNome').focus(); return}
  var antigo=estEdit?estoque().filter(function(s){return s.id===estEdit})[0]:null;
  var doc={kind:'stock',ts:antigo?antigo.ts:Date.now(),nome:nome,tipo:$('estTipo').value,qtd:Math.max(0,parseInt($('estQtd').value,10)||0),val:$('estVal').value||'',nota:$('estNota').value.trim()};
  var id=estEdit||newId('s'), ok=await salvar(id,doc);
  if(ok) fimEdicaoEstoque();
});
$('estCancelar').addEventListener('click',fimEdicaoEstoque);

var ta0=$('texto'), form=$('form');
ta0.value=loadDraft();
ta0.addEventListener('input',function(){saveDraft(ta0.value)});
$('dbusca').addEventListener('input',function(){dq=this.value; renderEntradas()});
form.addEventListener('submit',async function(ev){
  ev.preventDefault();
  var t=ta0.value.trim();
  if(!t){ta0.focus(); return}
  var btn=$('guardar'); btn.disabled=true;
  var sel=form.querySelector('input[name=tag]:checked'), tag=sel?sel.value:'anotacao';
  var now=new Date(), m=moonInfo(now);
  var doc={kind:'entry',ts:now.getTime(),dia:dayKey(now),texto:t,tag:tag,lua:{nome:m.nome,ilum:Math.round(m.ilum*100)}};
  if(pendRef) doc.ref=pendRef;
  var ok=await salvar(newId('e'),doc);
  btn.disabled=false;
  if(ok){ta0.value=''; saveDraft(''); pendRef=null; renderRefPend(); $('tag-anotacao').checked=true}
});

window.addEventListener('hashchange',route);
document.addEventListener('visibilitychange',function(){if(!document.hidden){renderMoon(); renderCarta(); renderFaseRituais(); renderRoda(); renderCal()}});

renderMoon(); renderTaro(); renderLib(); renderReceitas(); renderRituais(); renderRoda(); renderCal(); renderEstoque(); renderEntradas(); renderRefPend(); renderCarta(); renderFaseRituais(); renderHojeExtra(); renderTaroHist(); route(); startStore();

})();
