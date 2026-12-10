/* ===================== Astrologia: dados (signos, planetas, casas, arquétipos, aspectos, cidades) ===================== */
var SIGNOS=[
 {id:'ar',n:'Áries',g:'♈',el:'Fogo',mod:'Cardinal',reg:'Marte',pol:'Yang',ini:'cerca de 21/3 a 19/4',pal:['iniciativa','coragem','impulso'],estilo:'direto, rápido e sem rodeios',luz:'Começa as coisas, enfrenta o que dá medo e não espera permissão.',som:'Impaciência, brigas por impulso, largar o que exige constância.',arq:['Herói','Rebelde']},
 {id:'to',n:'Touro',g:'♉',el:'Terra',mod:'Fixo',reg:'Vênus',pol:'Yin',ini:'cerca de 20/4 a 20/5',pal:['constância','corpo','posse'],estilo:'lento, firme e ligado ao concreto',luz:'Persistência, prazer pelos sentidos, lealdade e senso prático.',som:'Teimosia, apego a coisas e rotinas, resistência a mudar.',arq:['Amante','Cuidador']},
 {id:'ge',n:'Gêmeos',g:'♊',el:'Ar',mod:'Mutável',reg:'Mercúrio',pol:'Yang',ini:'cerca de 21/5 a 20/6',pal:['curiosidade','troca','versatilidade'],estilo:'curioso, ágil e cheio de variações',luz:'Aprende rápido, conversa com todo mundo, vê vários lados.',som:'Dispersão, superficialidade, dizer o que a pessoa quer ouvir.',arq:['Bobo da Corte','Explorador']},
 {id:'ca',n:'Câncer',g:'♋',el:'Água',mod:'Cardinal',reg:'Lua',pol:'Yin',ini:'cerca de 21/6 a 22/7',pal:['acolhimento','memória','proteção'],estilo:'sensível, protetor e guiado pela memória',luz:'Cuida, acolhe, cria vínculo e lembra do que importa.',som:'Se fecha na casca, guarda mágoa, usa o cuidado pra prender.',arq:['Cuidador','Inocente']},
 {id:'le',n:'Leão',g:'♌',el:'Fogo',mod:'Fixo',reg:'Sol',pol:'Yang',ini:'cerca de 23/7 a 22/8',pal:['expressão','generosidade','brilho'],estilo:'caloroso, orgulhoso e teatral',luz:'Generosidade, lealdade, coragem de se mostrar e de criar.',som:'Precisar de aplauso, orgulho ferido, dificuldade de pedir ajuda.',arq:['Governante','Criador']},
 {id:'vi',n:'Virgem',g:'♍',el:'Terra',mod:'Mutável',reg:'Mercúrio',pol:'Yin',ini:'cerca de 23/8 a 22/9',pal:['discernimento','serviço','detalhe'],estilo:'cuidadoso, analítico e atento ao detalhe',luz:'Melhora o que toca, é útil de verdade, enxerga o que falta.',som:'Autocrítica pesada, perfeccionismo, cobrar dos outros o que cobra de si.',arq:['Sábio','Cuidador']},
 {id:'li',n:'Libra',g:'♎',el:'Ar',mod:'Cardinal',reg:'Vênus',pol:'Yang',ini:'cerca de 23/9 a 22/10',pal:['equilíbrio','relação','estética'],estilo:'diplomático, estético e voltado ao outro',luz:'Senso de justiça, gosto por beleza, habilidade de mediar.',som:'Indecisão, fugir de conflito, se perder tentando agradar.',arq:['Amante','Criador']},
 {id:'es',n:'Escorpião',g:'♏',el:'Água',mod:'Fixo',reg:'Plutão (tradicionalmente Marte)',pol:'Yin',ini:'cerca de 23/10 a 21/11',pal:['profundidade','transformação','intensidade'],estilo:'intenso, reservado e sem meio-termo',luz:'Vai fundo, não tem medo do que está escondido, se refaz depois de crises.',som:'Ciúme, controle, rancor, tudo ou nada.',arq:['Mago','Rebelde']},
 {id:'sa',n:'Sagitário',g:'♐',el:'Fogo',mod:'Mutável',reg:'Júpiter',pol:'Yang',ini:'cerca de 22/11 a 21/12',pal:['busca','sentido','liberdade'],estilo:'expansivo, franco e sempre procurando sentido',luz:'Otimismo, vontade de aprender, honestidade, horizonte largo.',som:'Exagero, falta de tato, fugir de compromisso.',arq:['Explorador','Sábio']},
 {id:'cp',n:'Capricórnio',g:'♑',el:'Terra',mod:'Cardinal',reg:'Saturno',pol:'Yin',ini:'cerca de 22/12 a 19/1',pal:['estrutura','ambição','responsabilidade'],estilo:'sério, paciente e voltado ao longo prazo',luz:'Disciplina, resistência, constrói coisas que duram.',som:'Frieza, workaholismo, medo de falhar, achar que valor é produção.',arq:['Governante','Herói']},
 {id:'aq',n:'Aquário',g:'♒',el:'Ar',mod:'Fixo',reg:'Urano (tradicionalmente Saturno)',pol:'Yang',ini:'cerca de 20/1 a 18/2',pal:['originalidade','coletivo','distância'],estilo:'independente, original e meio fora do padrão',luz:'Visão de futuro, senso de coletivo, coragem de ser diferente.',som:'Frieza emocional, teimosia disfarçada de ideal, desapego como fuga.',arq:['Rebelde','Mago']},
 {id:'pe',n:'Peixes',g:'♓',el:'Água',mod:'Mutável',reg:'Netuno (tradicionalmente Júpiter)',pol:'Yin',ini:'cerca de 19/2 a 20/3',pal:['empatia','imaginação','dissolução'],estilo:'difuso, empático e movido pela imaginação',luz:'Compaixão, sensibilidade, imaginação, facilidade de sentir o outro.',som:'Fuga da realidade, confusão de limites, se sacrificar demais.',arq:['Inocente','Criador']}
];
var SIGNOS_NOTA='As datas dos signos mudam um dia ou dois de ano pra ano. O mapa usa a posição real do Sol, não a tabela. Elemento, modalidade e regência são convenções da astrologia ocidental tropical.';
var PLANETAS=[
 {id:'sol',n:'Sol',g:'☉',tema:'a identidade central, a vitalidade e o que você quer se tornar',rapido:false},
 {id:'lua',n:'Lua',g:'☽',tema:'as emoções, a necessidade de segurança e os hábitos de cuidado',rapido:true},
 {id:'mer',n:'Mercúrio',g:'☿',tema:'o pensamento, a fala e o jeito de aprender e trocar informação',rapido:true},
 {id:'ven',n:'Vênus',g:'♀',tema:'o afeto, o gosto, o que você valoriza e como se relaciona',rapido:true},
 {id:'mar',n:'Marte',g:'♂',tema:'a ação, a raiva, o desejo e a forma de ir atrás do que quer',rapido:true},
 {id:'jup',n:'Júpiter',g:'♃',tema:'a expansão, a confiança e o que traz sorte e sentido',rapido:false},
 {id:'sat',n:'Saturno',g:'♄',tema:'os limites, a responsabilidade e as lições que pedem tempo',rapido:false},
 {id:'ura',n:'Urano',g:'♅',tema:'a ruptura, a originalidade e a necessidade de liberdade',rapido:false,geracional:true},
 {id:'net',n:'Netuno',g:'♆',tema:'a imaginação, o ideal e o que se dissolve ou confunde',rapido:false,geracional:true},
 {id:'plu',n:'Plutão',g:'♇',tema:'o poder, a transformação profunda e o que precisa morrer pra renascer',rapido:false,geracional:true},
 {id:'nod',n:'Nodo Norte',g:'☊',tema:'uma direção de crescimento (nodo médio), a ser lida com cautela',rapido:false,ponto:true}
];
var CASAS=[
 {n:1,t:'Eu e aparência',a:'no jeito de se apresentar e de começar as coisas'},
 {n:2,t:'Recursos e valor',a:'em dinheiro, posses e no que você sente que vale'},
 {n:3,t:'Comunicação e entorno',a:'em conversas, estudos, irmãos e deslocamentos curtos'},
 {n:4,t:'Lar e raízes',a:'em casa, família, origem e na vida privada'},
 {n:5,t:'Criação e prazer',a:'em criatividade, romance, filhos e diversão'},
 {n:6,t:'Rotina e saúde',a:'no trabalho cotidiano, nos hábitos e no cuidado com o corpo'},
 {n:7,t:'Parcerias',a:'em casamento, sociedade e relações de frente a frente'},
 {n:8,t:'Intimidade e crises',a:'em vínculos profundos, bens compartilhados e transformações'},
 {n:9,t:'Sentido e horizonte',a:'em viagens, estudos superiores, crenças e filosofia'},
 {n:10,t:'Vocação e reputação',a:'na carreira, na imagem pública e nas metas de longo prazo'},
 {n:11,t:'Amigos e projetos coletivos',a:'em amizades, grupos e planos de futuro'},
 {n:12,t:'Retiro e inconsciente',a:'no que é privado, escondido ou solitário, e no descanso'}
];
var ASPECTOS=[
 {id:'con',n:'Conjunção',g:'☌',ang:0,orb:8,txt:'As duas energias se misturam e agem juntas, pro bem e pro mal.'},
 {id:'sex',n:'Sextil',g:'⚹',ang:60,orb:5,txt:'Cooperação fácil, mas que pede iniciativa pra render.'},
 {id:'qua',n:'Quadratura',g:'□',ang:90,orb:7,txt:'Tensão que força ação. Costuma ser onde mais se aprende.'},
 {id:'tri',n:'Trígono',g:'△',ang:120,orb:8,txt:'Fluxo natural. É talento, e por ser fácil pode ficar sem uso.'},
 {id:'opo',n:'Oposição',g:'☍',ang:180,orb:8,txt:'Dois polos que puxam pra lados contrários e pedem equilíbrio.'}
];
var ASP_NOTA='Os aspectos são calculados só entre planetas, com orbes de 5° a 8° (um pouco maior se um dos astros for Sol ou Lua). Orbes variam de escola pra escola.';
var ARQ12=[
 {id:'ino',n:'O Inocente',lema:'Está tudo bem.',desej:'Segurança e felicidade simples',medo:'Ser punido por errar',luz:'Fé, otimismo, pureza de intenção.',som:'Negação, ingenuidade, evitar ver o que dói.'},
 {id:'orf',n:'O Cara Comum (Órfão)',lema:'Somos todos iguais.',desej:'Pertencer',medo:'Ser deixado de fora',luz:'Empatia, realismo, solidariedade.',som:'Cinismo, vitimização, se esconder na multidão.'},
 {id:'her',n:'O Herói',lema:'Onde há vontade, há caminho.',desej:'Provar o próprio valor com coragem',medo:'Fraqueza, vulnerabilidade',luz:'Coragem, disciplina, competência.',som:'Arrogância, precisar de inimigo, nunca descansar.'},
 {id:'cui',n:'O Cuidador',lema:'Ame o próximo.',desej:'Proteger e cuidar',medo:'Egoísmo, ingratidão',luz:'Compaixão, generosidade.',som:'Martírio, sufocar, cuidar pra ser necessário.'},
 {id:'exp',n:'O Explorador',lema:'Não me cerque.',desej:'Liberdade pra descobrir quem é',medo:'Ficar preso, vazio',luz:'Autonomia, ambição, curiosidade.',som:'Fuga, inquietude, não ficar em lugar nenhum.'},
 {id:'reb',n:'O Rebelde (Fora da Lei)',lema:'Regras existem pra ser quebradas.',desej:'Revolução, mudar o que não funciona',medo:'Ser impotente ou irrelevante',luz:'Coragem de romper, radicalidade.',som:'Destruir por destruir, se isolar.'},
 {id:'ama',n:'O Amante',lema:'Só tenho olhos pra você.',desej:'Intimidade e prazer',medo:'Ficar sozinho, não ser desejado',luz:'Paixão, apreciação, compromisso.',som:'Dependência, perder a si mesmo na relação.'},
 {id:'cri',n:'O Criador',lema:'Se dá pra imaginar, dá pra fazer.',desej:'Criar algo com valor duradouro',medo:'Mediocridade, visão sem execução',luz:'Imaginação, originalidade.',som:'Perfeccionismo paralisante, drama.'},
 {id:'bob',n:'O Bobo da Corte',lema:'Se não posso dançar, não é minha revolução.',desej:'Viver o momento com alegria',medo:'Ser entediante ou ficar sem graça',luz:'Humor, leveza, sinceridade que desarma.',som:'Fugir do sério pela piada, desrespeito.'},
 {id:'sab',n:'O Sábio',lema:'A verdade vai libertar você.',desej:'Entender o mundo',medo:'Ser enganado, ficar na ignorância',luz:'Lucidez, estudo, discernimento.',som:'Frieza, ficar só na teoria, paralisar por querer saber tudo.'},
 {id:'mag',n:'O Mago',lema:'As coisas podem mudar.',desej:'Entender as leis do que transforma',medo:'Efeitos colaterais inesperados',luz:'Visão, catalisar mudança, intuição.',som:'Manipulação, se achar acima das regras.'},
 {id:'gov',n:'O Governante',lema:'O poder não é tudo, é a única coisa.',desej:'Controle, ordem, prosperidade',medo:'Caos, ser derrubado',luz:'Liderança, responsabilidade, visão de conjunto.',som:'Autoritarismo, não delegar, medo de perder o lugar.'}
];
var ARQ_NOTA='Os 12 arquétipos aqui seguem a sistematização moderna de Carol Pearson e Margaret Mark, que se apoia na ideia de arquétipo de Jung mas não é uma lista dele. A ligação com os signos é uma afinidade sugerida, não uma regra clássica da astrologia. Não misture com os arquétipos das deusas: são sistemas separados.';
var CIDADES=[
 ['Rio Branco','AC',-9.97,-67.81],['Maceió','AL',-9.67,-35.74],['Macapá','AP',0.03,-51.07],['Manaus','AM',-3.12,-60.02],
 ['Salvador','BA',-12.97,-38.51],['Barreiras','BA',-12.15,-44.99],['Luís Eduardo Magalhães','BA',-12.10,-45.80],['São Félix do Coribe','BA',-13.40,-44.20],
 ['Irecê','BA',-11.30,-41.86],['Feira de Santana','BA',-12.27,-38.97],['Vitória da Conquista','BA',-14.86,-40.84],['Juazeiro','BA',-9.41,-40.50],['Ilhéus','BA',-14.79,-39.05],
 ['Fortaleza','CE',-3.73,-38.53],['Brasília','DF',-15.79,-47.88],['Vitória','ES',-20.32,-40.34],['Goiânia','GO',-16.68,-49.25],
 ['São Luís','MA',-2.53,-44.30],['Cuiabá','MT',-15.60,-56.10],['Campo Grande','MS',-20.47,-54.62],
 ['Belo Horizonte','MG',-19.92,-43.94],['Uberlândia','MG',-18.92,-48.28],['Belém','PA',-1.46,-48.50],['João Pessoa','PB',-7.12,-34.86],
 ['Curitiba','PR',-25.43,-49.27],['Londrina','PR',-23.31,-51.16],['Recife','PE',-8.05,-34.88],['Teresina','PI',-5.09,-42.80],
 ['Rio de Janeiro','RJ',-22.91,-43.17],['Natal','RN',-5.79,-35.21],['Porto Alegre','RS',-30.03,-51.23],['Porto Velho','RO',-8.76,-63.90],
 ['Boa Vista','RR',2.82,-60.67],['Florianópolis','SC',-27.60,-48.55],['Joinville','SC',-26.30,-48.85],
 ['São Paulo','SP',-23.55,-46.63],['Campinas','SP',-22.91,-47.06],['Santos','SP',-23.96,-46.33],['Ribeirão Preto','SP',-21.18,-47.81],['Guarulhos','SP',-23.46,-46.53],
 ['Aracaju','SE',-10.91,-37.07],['Palmas','TO',-10.18,-48.33],['Lisboa','PT',38.72,-9.14]
];
var FUSO_NOTA='O fuso horário e o horário de verão mudaram várias vezes ao longo da história do Brasil, e variam por estado e por ano. O app não adivinha: use o fuso que valia na cidade naquele dia (se a certidão ou a mãe disser que era horário de verão, marque a opção). Um erro de 1 hora muda o ascendente em cerca de 15° em média, e pode mudar o signo.';
var AVISO_ASTRO='O mapa astral é uma leitura simbólica. Não prevê o futuro, não é diagnóstico e não substitui decisão sua nem ajuda profissional. Os textos são curtos e compostos a partir do significado de cada planeta, signo e casa.';
