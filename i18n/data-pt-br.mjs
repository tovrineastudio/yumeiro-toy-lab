/* ==========================================================================
   YUMEIRO TOY LAB — COMPLETE BRAZILIAN PORTUGUESE GAME DATA OVERLAY (Ver.4.1)
   - Localizes all formal game data (32 species + lore, 11 toys, 31 materials,
     6 areas + 44 nodes, 12 missions, 20 chapters, 7 Celestia archives,
     16 story asset alt captions, 6 research fields, 3 tiers, 18 advanced
     research tasks, 12 magical phenomena, and 15 achievements) WITHOUT
     mutating any Ver.2.1 core master file.
   ========================================================================== */

export const SPECIES_DATA_PT_BR = Object.freeze({
  por: {
    appearance: 'Um pequeno coelho de pelagem branca e macia, orelhas cor-de-rosa claro, olhos azul-violeta arregalados, estrelas douradas nas orelhas e cauda de fita como estrela cadente. Um cristal estrelado transparente repousa em seu peito.',
    personality: 'Muito curioso, embora um pouco tímido',
    ecology: 'Ilumina caminhos escuros e guia companheiros que se perderam.',
    behaviorTendencies: ['Observar objetos brilhantes', 'Descansar perto da Titi', 'Investigar cantos escuros']
  },
  pap: {
    appearance: 'Um filhotinho gentil de pelos creme e azul-celeste, orelhas caídas compridas, olhos cor de pêssego, asas translúcidas de borboleta e uma chave de corda dourada em forma de coração.',
    personality: 'Alegre e carinhoso',
    ecology: 'Aproveita brisas suaves, perseguindo flocos de nuvem e fitas no ar.',
    behaviorTendencies: ['Voar', 'Convidar para brincar', 'Acompanhar a Titi de perto']
  },
  mel: {
    appearance: 'Um ursinho lavanda claro de orelhas redondas, olhos rosados, bordados dourados e uma caixinha de música em forma de coração no peito.',
    personality: 'Gentil e atencioso',
    ecology: 'Toca suaves canções de ninar para companheiros que custam a pegar no sono.',
    behaviorTendencies: ['Cantar', 'Descansar com amigos', 'Ouvir brinquedos musicais']
  },
  cot: {
    appearance: 'Um coelhinho roliço cor de algodão-doce, com orelhinhas caídas, bordados de florzinhas brancas e cauda fofa como um pompom.',
    personality: 'Tranquilo e cuidadoso',
    ecology: 'Descansa entre raízes macias e segue aromas doces para encontrar materiais escondidos.',
    behaviorTendencies: ['Farejar', 'Tirar cochilos', 'Admirar flores']
  },
  ber: {
    appearance: 'Um coelho rosa leite-com-morango, olhos cor de rubi, pontas das orelhas como folhinhas, gola branca de babados e cauda de cristal em formato de fruta.',
    personality: 'Vaidosa e cheia de caprichos',
    ecology: 'Reúne o perfume de frutas e flores, deixando um rastro docinho por onde passa.',
    behaviorTendencies: ['Colher flores', 'Admirar enfeites', 'Demonstrar interesse pelos amigos']
  },
  lun: {
    appearance: 'Um coelho de pelos longos branco-prateados, orelhas curvadas em meia-lua, véu lavanda suave, pérolas e uma pedra-da-lua na testa.',
    personality: 'Quieto e contemplativo',
    ecology: 'Percebe fragmentos de sonhos que flutuam ao redor de seres adormecidos.',
    behaviorTendencies: ['Olhar a lua', 'Velar por amigos dormindo', 'Descansar em cantos silenciosos']
  },
  pri: {
    appearance: 'Um coelho angelical branco-perolado com orelhas translúcidas iridescentes, asas tecidas de aurora, uma gema flutuante em coração e cauda de fitas em sete cores.',
    personality: 'Elegante e de espírito livre',
    ecology: 'Atrai luz para suas asas, pintando suaves arcos de arco-íris por onde voa.',
    behaviorTendencies: ['Pousar no alto', 'Planar sob a luz do sol', 'Procurar objetos iridescentes']
  },
  ete: {
    appearance: 'Um coelho lendário branco-leite estampado com azul-noite e estrelas douradas, usando coroa estrelada, janela cristalina no peito com um pequeno céu noturno e cauda que une ponteiros de relógio a estrelas cadentes.',
    personality: 'Sereno e profundamente compassivo',
    ecology: 'Guarda memórias esquecidas na forma de delicados cristais de sonho.',
    behaviorTendencies: ['Zelar pelos companheiros', 'Contemplar o céu estrelado', 'Flutuar suavemente no ar']
  },
  mia: {
    appearance: 'Um gatinho cor de chá-com-leite com laços desiguais, almofadinhas das patas em forma de flor, coleira com guizo e costuras aparentes de pelúcia.',
    personality: 'Curioso e alegremente travesso',
    ecology: 'Descobre materiais escondidos em cantinhos sombreados e moitas emaranhadas.',
    behaviorTendencies: ['Procurar materiais', 'Entrar em caixas', 'Perseguir objetos que rolam']
  },
  noa: {
    appearance: 'Um gatinho de veludo roxo-noite profundo com olhos dourados como a lua, gola de renda prateada e cauda longa bordada com poeira estelar.',
    personality: 'Silencioso e misterioso',
    ecology: 'Encontra rastros esquecidos de sonhos ocultos na quietude da noite.',
    behaviorTendencies: ['Descansar em sombras calmas', 'Olhar pelo parapeito da janela', 'Explorar sem ruído']
  },
  mim: {
    appearance: 'Um ursinho cor de creme-manteiga com coroa de mimosas e laço verde-limão, olhos âmbar e mecanismo de caixinha de música em forma de pétala.',
    personality: 'Alegre e tagarela',
    ecology: 'Transforma as sutis vibrações oníricas das flores ao desabrochar em melodias radiantes.',
    behaviorTendencies: ['Cantar', 'Colher flores', 'Dançar ao lado dos amigos']
  },
  vel: {
    appearance: 'Um passarinho redondo branco como algodão-doce com bico amarelo-claro, asas em forma de nuvem, sininho no alto da cabeça e chave de corda na barriga.',
    personality: 'Despreocupado e sociável',
    ecology: 'Plana entre as nuvens, tilintando como um pequeno sino a cada bater de asas.',
    behaviorTendencies: ['Voar', 'Enrolar-se para cochilar', 'Reagir a sons']
  },
  arc: {
    appearance: 'Uma pequena ave de plumagem azul-claro e dourada, pontas das asas em cristal estelar e penas caudais longas como estrela cadente.',
    personality: 'Aventureiro e muito focado',
    ecology: 'Colhe luz dos céus altos e a leva até lugares mergulhados em sombra.',
    behaviorTendencies: ['Pousar em lugares altos', 'Reunir luz estelar', 'Observar coisas voando']
  },
  gem: {
    appearance: 'Uma raposinha delicada de gema rosa-claro com grandes orelhas de cristal transparente, cauda com ponta de varinha estrelada e broche arcano dourado no pescoço.',
    personality: 'Analítico e metódico',
    ecology: 'Sente mudanças nas correntes de Yumel e se destaca afinando instrumentos arcanos.',
    behaviorTendencies: ['Examinar mecanismos', 'Organizar gemas', 'Mover-se em passos ordenados']
  },
  gran: {
    appearance: 'Um unicórnio robusto de gema verde-menta com patas firmes, chifre de cristal lapidado e detalhes dourados nas articulações.',
    personality: 'Sério e dedicado',
    ecology: 'Carrega grandes pesos e ajuda a desobstruir ou reconstruir caminhos caídos.',
    behaviorTendencies: ['Examinar objetos pesados', 'Ajudar companheiros', 'Caminhar em passo firme']
  },
  mer: {
    appearance: 'Uma pequena boneca sereia de rosto de porcelana, cachos azul-água claros, adornos de pérola, corpete em concha e cauda de peixe translúcida.',
    personality: 'Bondosa e amigável',
    ecology: 'Reúne bolhas de sonho na superfície da água para guiar amigos em lagos serenos.',
    behaviorTendencies: ['Nadar', 'Observar bolhas', 'Admirar pérolas']
  },
  ros: {
    appearance: 'Uma boneca fada de rosto de porcelana, cachos rosados, vestido em camadas de pétalas e asas delicadas como renda.',
    personality: 'Orgulhosa, porém sensível',
    ecology: 'Tece os sonhos guardados nas pétalas de flores em melodias limpas e cristalinas.',
    behaviorTendencies: ['Cantar diante das flores', 'Ajeitar seus laços', 'Dançar']
  },
  sod: {
    appearance: 'Um pequeno golfinho de corpo redondo e transparente cheio de soda borbulhante, bolhas em forma de estrela lá dentro, conchinhas e nadadeiras verde-mar.',
    personality: 'Radiante e brincalhão',
    ecology: 'Desliza livremente por águas cristalinas, criando anéis de bolhas cintilantes por diversão.',
    behaviorTendencies: ['Nadar', 'Perseguir bolhas', 'Girar alegremente em volta dos amigos']
  },
  opal: {
    appearance: 'Um ser translúcido semelhante a uma água-viva de opala leitosa, com luz arco-íris fluindo na cúpula, filamentos curtos com pérolas e tentáculos como fitas.',
    personality: 'Quieto e profundamente curioso',
    ecology: 'Revela correntes invisíveis de Yumel como ondas cambiantes de cor opalina.',
    behaviorTendencies: ['Flutuar', 'Estudar cristais', 'Observar instrumentos arcanos']
  },
  mira: {
    appearance: 'Uma ave branca como neve fundida a um espelho de mão prateado; o espelho redondo em suas costas reflete leve luz estelar entre asas de renda de prata e plumas.',
    personality: 'Discreto e observador',
    ecology: 'Reflete sonhos próximos e memórias sutis em sua superfície espelhada.',
    behaviorTendencies: ['Planar em silêncio', 'Olhar em espelhos', 'Zelar pelos amigos']
  },
  cres: {
    appearance: 'Um cervo jovem branco que carrega uma moldura de espelho prateado em meia-lua nas costas, estrela dourada na testa, pérolas nas orelhas e filigranas nas patas.',
    personality: 'Gracioso e sereno',
    ecology: 'Caminha por jardins ao luar, espalhando a luz suave guardada em seu espelho de prata.',
    behaviorTendencies: ['Caminhar suavemente', 'Observar o luar', 'Emitir luz branda']
  },
  tock: {
    appearance: 'Um pequeno ser coruja desperto de um relógio antigo, corpo redondo de latão, mostrador no peito, olhos de gema, asas de corda e pernas firmes para sustentar grandes engrenagens.',
    personality: 'Pontual e muito confiável',
    ecology: 'Dá ritmo estável às correntes de sonhos e desperta grandes mecanismos parados.',
    behaviorTendencies: ['Observar relógios', 'Inspecionar engrenagens pesadas', 'Patrulhar com calma']
  },
  reine: {
    appearance: 'Uma rainha em miniatura que une boneca de caixinha de música e relógio celeste: rosto de porcelana, cabelos loiro-claros, vestido com ametistas, coroa de ponteiros e halo de engrenagens flutuantes.',
    personality: 'Composta e apaixonada pelo saber',
    ecology: 'Organiza memórias oníricas emaranhadas e estabiliza mecanismos arcanos complexos.',
    behaviorTendencies: ['Estudar instrumentos', 'Flutuar com serenidade', 'Zelar pelos companheiros']
  },
  coro: {
    appearance: 'Um filhotinho redondo cor de pêssego e creme com adornos de pétalas nas costas, folhinhas bordadas nas pontas das orelhas e focinho em forma de coração.',
    personality: 'Cheio de energia e fã de petiscos',
    ecology: 'Abana o rabo animado para avisar a todos sempre que fareja um material perfumado.',
    behaviorTendencies: ['Trotar por aí', 'Farejar materiais', 'Brincar com companheiros']
  },
  pors: {
    appearance: 'Mantendo os pelos brancos e estrelas nas orelhas de Poruru, agora tem orelhas altas, patas traseiras firmes, cauda bifurcada como rastro de meteoro e um grande cristal estelar cercado por arcos dourados.',
    personality: 'Corajoso e cheio de curiosidade',
    ecology: 'Ilumina espaços amplos para que seus amigos vejam cada passo à frente.',
    behaviorTendencies: ['Entrar em lugares escuros', 'Guiar companheiros', 'Reunir luz']
  },
  pord: {
    appearance: 'Um degradê de céu crepuscular atravessa seus pelos brancos; as orelhas curvam-se como meias-luas, a cauda divide-se em fitas estreladas translúcidas e o cristal do peito une lua e estrela.',
    personality: 'Reflexivo e atento',
    ecology: 'Lê memórias silenciosas guardadas bem fundo nos sonhos que flutuam.',
    behaviorTendencies: ['Ouvir sonhos dos amigos', 'Descansar em paz', 'Contemplar o céu noturno']
  },
  pape: {
    appearance: 'Mantendo o sorriso alegre de Papillon, suas patas ficaram ágeis, as asas de borboleta cresceram em largas asas cor de nuvem e uma gema iridescente brilha em sua chave de corda.',
    personality: 'Valente e de coração quente',
    ecology: 'Guia companheiros em segurança pelas correntes altas com voo firme e confiante.',
    behaviorTendencies: ['Voar', 'Convidar amigos para brincar', 'Explorar pontos altos']
  },
  mele: {
    appearance: 'Um urso lavanda crescido cuja caixinha de música no peito desabrochou em um teclado cravejado de gemas; as orelhas lembram cornetas de gramofone com notas musicais e babados de concerto.',
    personality: 'Carinhoso e muito expressivo',
    ecology: 'Entrelaça várias melodias de sonhos para acalmar corações cansados.',
    behaviorTendencies: ['Cantar', 'Responder à música', 'Zelar pelos companheiros']
  },
  miae: {
    appearance: 'Um gato chá-com-leite crescido com pelos do peito em camadas de pétalas, cauda cheia de flores, orelhas mais alongadas e uma guirlanda floral ao pescoço.',
    personality: 'Curioso e atencioso com companheiros menores',
    ecology: 'Distingue aromas sobrepostos para encontrar até os materiais mais esquivos.',
    behaviorTendencies: ['Explorar', 'Inspecionar caixas', 'Brincar com companheiros']
  },
  geme: {
    appearance: 'Uma raposa de cristal crescida com circuitos arcanos luminosos visíveis nas orelhas e patas, mecanismo esculpido no peito e cauda que se ramifica em cristais de aurora flutuantes.',
    personality: 'Sereno e apaixonado por estudos',
    ecology: 'Desfaz nós e retece correntes complexas de Yumel com precisão natural.',
    behaviorTendencies: ['Estudar dispositivos arcanos', 'Alinhar cristais', 'Observar mudanças na luz']
  },
  fusea: {
    appearance: 'Um pequeno pégaso de pelagem nevada e gemas arco-íris, coroado com chifre estrelado, asas delicadas e cauda como fitas de aurora.',
    personality: 'Livre e perspicaz',
    ecology: 'Combina luz estelar e sonhos trazidos pelo vento para traçar trilhas arcanas luminosas.',
    behaviorTendencies: ['Flutuar', 'Estudar a luz', 'Inspecionar instrumentos arcanos']
  },
  fuseb: {
    appearance: 'Um pequeno dragão marinho perolado com escamas translúcidas azul-água e prata, nadadeiras em meia-lua, cauda longa de fita e gema espelhada na testa.',
    personality: 'Sereno e enigmático',
    ecology: 'Lê memórias refletidas na água e as preserva em bolhas banhadas de luar.',
    behaviorTendencies: ['Nadar em silêncio', 'Observar reflexos', 'Banhar-se no luar']
  }
});

export const SPECIES_LORE_PT_BR = Object.freeze({
  por: {
    habitat: 'Oficina Estelar · Trilhas ensolaradas da Floresta Estrela-Doce',
    cry: 'Piruru!',
    speciesTrait: 'Guarda suave luz dos sonhos em seu cristal estelar transparente, espalhando um brilho sereno por trilhas escuras e bancadas noturnas.',
    individualNote: 'Embora a espécie seja cautelosa, alguns espiam corajosamente cantos sombrios, enquanto outros se divertem mudando o tom da própria luz.',
    celestiaNote: '“Quem se torna a primeira luz repara até nas menores sombras. Sente-se ao lado dele sem pressa, e ele escolherá o próprio brilho.”'
  },
  pap: {
    habitat: 'Oficina Estelar · Encostas ventiladas do Mar de Nuvens Algodão',
    cry: 'Pafu, au! ♪',
    speciesTrait: 'Quando sua chave de corda em coração entra em sintonia com a brisa, suas asas translúcidas batem e o erguem leve como dente-de-leão.',
    individualNote: 'A maioria ama perseguir o vento, mas existem pensadores calmos que preferem observar nuvens deslizando do alto de uma estante.',
    celestiaNote: '“Uma chave de corda não existe para girar sob ordem. Quando uma brisa feliz chega, ela gira no ritmo do próprio coração.”'
  },
  mel: {
    habitat: 'Oficina Estelar · Junto a almofadas macias e caixinhas de música',
    cry: 'Meloo... ♪',
    speciesTrait: 'Sua caixinha de música em coração sente ondulações de sonhos próximos e as transforma em canções de ninar e acordes suaves.',
    individualNote: 'Conhecido por cuidar dos outros, embora indivíduos com alma de artesão adorem tecer melodias tranquilas a sós.',
    celestiaNote: '“Nenhuma melodia soa igual duas vezes. O andamento muda de leve conforme a luz e o vento que aquele amigo viu hoje.”'
  },
  cot: {
    habitat: 'Floresta Estrela-Doce · Sob as raízes das flores-de-açúcar',
    cry: 'Mofuu...',
    speciesTrait: 'Carrega perfume floral na pelagem macia como algodão e fareja frutinhas doces e fios finos escondidos sob o musgo.',
    individualNote: 'Quase sempre sem pressa, mas alguns disparam com rapidez surpreendente assim que sentem seu aroma favorito.',
    celestiaNote: '“Pode parecer dormindo fundo, mas seu focinho pequeno nunca para de contar as estações da floresta.”'
  },
  ber: {
    habitat: 'Floresta Estrela-Doce · Arbustos de frutas doces',
    cry: 'Churu! ♪',
    speciesTrait: 'Sua cauda de gema-fruta captura o perfume de frutas e flores, envolvendo o ar ao redor em um doce halo perfumado.',
    individualNote: 'Famosa pelo cuidado com os próprios laços, muitas vezes ajeita em silêncio o lacinho de um amigo com ternura inesperada.',
    celestiaNote: '“Arrumar-se não é só para os outros admirarem. É uma pequena magia para manter o próprio ânimo radiante.”'
  },
  lun: {
    habitat: 'Jardim Coelho Lunar · Margens do Lago de Prata',
    cry: 'Luu... mm',
    speciesTrait: 'Com orelhas em meia-lua e pedra-da-lua na testa, escuta em silêncio fragmentos de sonhos e lembranças que pairam perto de quem dorme.',
    individualNote: 'Reflexivo por natureza, mas alguns revelam encanto inocente ao perseguir ondas num lago ao luar ou cheirar um aroma novo.',
    celestiaNote: '“Ler sonhos nunca é invadir. É apenas escutar baixinho para que um sonho perdido lembre o caminho de volta para casa.”'
  },
  pri: {
    habitat: 'Correntes altas do Mar de Nuvens Algodão · Janelas ensolaradas',
    cry: 'Priin ✧',
    speciesTrait: 'Refrata a luz do sol em suas asas de aurora e cauda de sete cores, deixando um arco-íris passageiro a cada voo.',
    individualNote: 'Amante livre do céu aberto, embora indivíduos carinhosos costumem dar voltas suaves perto do ombro de um amigo de confiança.',
    celestiaNote: '“Prenda um arco-íris e ele some. Ele continua lindo justamente porque Prismel pinta um novo a cada voo.”'
  },
  ete: {
    habitat: 'Parque dos Sonhos Esquecidos · Sob o céu estrelado',
    cry: 'Eruu... ✧',
    speciesTrait: 'Um Toymel lendário cuja janela transparente no peito guarda um céu estrelado em miniatura, cristalizando memórias esquecidas para que jamais se percam.',
    individualNote: 'Sereno e majestoso, mas cada indivíduo guarda seu lado travesso, sorrindo com ternura para pequenos objetos antigos.',
    celestiaNote: '“O coelho guardião de memórias não desperta para nos prender ao passado. Ele desperta para abraçar dias queridos enquanto ilumina o passo seguinte.”'
  },
  mia: {
    habitat: 'Clareiras gramadas da Floresta Estrela-Doce · Caixas vazias da oficina',
    cry: 'Myaro!',
    speciesTrait: 'Com laços desiguais e patinhas de flor, usa o faro apurado para achar materiais que rolaram para frestas estreitas e caixas empoeiradas.',
    individualNote: 'Travessuras são comuns, mas indivíduos calmos passam tardes inteiras tomando sol no canto tranquilo de uma estante.',
    celestiaNote: '“Um ponto descosturado é só prova de brincadeiras antigas. Remende com carinho e ele vai exibi-lo como um mapa do tesouro novo.”'
  },
  noa: {
    habitat: 'Sombras ao luar do Jardim Coelho Lunar · Parapeitos da oficina',
    cry: 'Noaa...',
    speciesTrait: 'Mistura-se ao ar noturno em veludo roxo-noite e bordados estelares, percebendo vestígios de sonhos ocultos no silêncio da noite.',
    individualNote: 'Prefere a quietude a sós no início, mas quando a confiança floresce, senta em silêncio ao lado de um amigo dividindo sua janela favorita.',
    celestiaNote: '“Um companheiro que preza ficar a sós não está afastando ninguém — está apenas polindo sua própria estrela quieta.”'
  },
  mim: {
    habitat: 'Canteiros da Floresta Estrela-Doce · Bancadas ensolaradas',
    cry: 'Mimo, lá-lá! ♪',
    speciesTrait: 'Usa coroa de mimosas e caixinha de música de pétala, transformando o tremor sutil dos botões desabrochando em canções alegres.',
    individualNote: 'Muitos mantêm um ritmo animado e tagarela, enquanto indivíduos mais suaves oferecem apenas um murmúrio doce ao cair da tarde.',
    celestiaNote: '“Ouvidos humanos não escutam uma flor se abrir. Mas quando Mimolette canta, a sala inteira se enche do calor da primavera.”'
  },
  vel: {
    habitat: 'Mar de Nuvens Algodão · Ninho de Nuvem Fofa',
    cry: 'Chirin, pafu!',
    speciesTrait: 'Plana entre nuvens fofas como uma bolinha branca, fazendo tilintar com clareza o sininho na cabeça a cada batida de asas.',
    individualNote: 'Quase sempre leve e sociável, embora indivíduos meticulosos testem cada rajada de vento antes de alçar voo.',
    celestiaNote: '“Nos dias em que o sino de Bell Puff soa leve e claro, os ventos do mar de nuvens também estão mansos. Ele nos conta o humor do céu.”'
  },
  arc: {
    habitat: 'Cumes altos do Mar de Nuvens Algodão · Sob estrelas abertas',
    cry: 'Kyurii! ✧',
    speciesTrait: 'Recolhe luz estelar dos céus altos nas pontas cristalinas das asas e a leva como estrela cadente para cavernas escuras e trilhas ao entardecer.',
    individualNote: 'Aventureiro focado lá fora, mas na oficina alguns viram caseiros tranquilos que arrumam as penas perto de uma lanterna morna.',
    celestiaNote: '“Uma pequena ave que conhece o céu mais alto ainda desce para iluminar uma trilha sombreada. Nesse contraste mora a ternura dos sonhos.”'
  },
  gem: {
    habitat: 'Gruta das Gemas · Perto do alambique arcano',
    cry: 'Kyuin, kon!',
    speciesTrait: 'Escuta ondulações sutis de Yumel pelas orelhas de cristal transparente e ajusta engrenagens e circuitos delicados com a ponta da cauda.',
    individualNote: 'Metódico por hábito, mas alguns ficam deliciosamente infantis assim que acham caquinhos bonitos para enfileirar por cor.',
    celestiaNote: '“Às vezes o toque dele em um instrumento é mais gentil que o meu. Além da teoria, ele escuta a respiração do próprio cristal.”'
  },
  gran: {
    habitat: 'Gruta das Gemas · Perto dos portões de cristal entrelaçados',
    cry: 'Guran, brrr!',
    speciesTrait: 'Guarda firmeza admirável em seu corpo de gema verde-menta, escorando pedras pesadas e pilares de cristal rachados com cuidado.',
    individualNote: 'Sério e incansável, mas muitos mostram delicadeza silenciosa — dando uma longa volta só para não esbarrar numa florzinha.',
    celestiaNote: '“A força não existe para empurrar os outros. Granitte me ensinou que ela serve para manter firme o caminho de um amigo.”'
  },
  mer: {
    habitat: 'Lago Soda das Sereias · Margem Borbulhante',
    cry: 'Pururu... ♪',
    speciesTrait: 'Desliza sobre águas claras com cauda translúcida, reunindo bolhas de sonho em lanterninhas suaves para viajantes.',
    individualNote: 'Calorosa e gentil com amigos, mas sua curiosidade viva brilha toda vez que uma concha rara reluz no fundo do lago.',
    celestiaNote: '“Merchelle transforma a solidão dos brinquedos submersos num berço suave de canto e bolhas cintilantes.”'
  },
  ros: {
    habitat: 'Margens do Lago Soda das Sereias · Janelas com pétalas',
    cry: 'Rosee... ♪',
    speciesTrait: 'Balança seu vestido de pétalas e asas de renda, tecendo os sonhos das pétalas ao vento em um soprano cristalino.',
    individualNote: 'Conhecida pelo porte orgulhoso, mas ao cruzar o olhar de um amigo querido, às vezes recolhe as asas com timidez encantadora.',
    celestiaNote: '“Ter orgulho da beleza não é desprezar ninguém. Roselica canta com a mesma franqueza simples com que uma rosa floresce.”'
  },
  sod: {
    habitat: 'Lago Soda das Sereias · Águas Rasas de Soda',
    cry: 'Shuwa, kyuru!',
    speciesTrait: 'Bolhas de soda em forma de estrela dançam dentro de seu corpo transparente, brilhando ainda mais forte conforme sua empolgação cresce.',
    individualNote: 'A maioria adora piruetas animadas na água, enquanto indivíduos mais quietos comparam suas bolhas com vidro ao sol.',
    celestiaNote: '“Justamente porque bolhas cintilantes somem num piscar de olhos, elas nos lembram o quanto este instante brilha.”'
  },
  opal: {
    habitat: 'Águas fundas do Lago Soda das Sereias · Perto do prato de gemas',
    cry: 'Powaaan... ✧',
    speciesTrait: 'Mostra a densidade invisível de Yumel e as correntes de sonhos como fitas arco-íris deslizando dentro de sua cúpula de opala.',
    individualNote: 'Observador sereno, mas muitos balançam suavemente seus filamentos de pérola em saudação sempre que um amigo se aproxima.',
    celestiaNote: '“Com mais precisão que qualquer medidor, Opalyun mostra a suavidade do ar da sala em cores que mudam devagar.”'
  },
  mira: {
    habitat: 'Jardim Coelho Lunar · Acima do Lago de Prata',
    cry: 'Miraa...',
    speciesTrait: 'Voa em silêncio com asas de renda prateada, seu espelho nas costas captando suave luz estelar e vislumbres de sonhos próximos.',
    individualNote: 'Observador discreto, embora indivíduos travessos inclinem o espelho para que Titi também veja uma cena bonita.',
    celestiaNote: '“Um espelho nunca mente, mas pode escolher seu ângulo. Miraneige sempre parece achar o mais gentil.”'
  },
  cres: {
    habitat: 'Jardim Coelho Lunar · Caminhos de loureiro',
    cry: 'Sereeenn... ✧',
    speciesTrait: 'Guarda luar dentro do espelho prateado em meia-lua e deixa uma fita silenciosa de luz estelar prateada por onde caminha à noite.',
    individualNote: 'Gracioso e sereno, mas com quem confia, inclina a estrela dourada da testa em uma saudação calorosa e silenciosa.',
    celestiaNote: '“O jardim noturno não mete medo. O luar que Selenetia carrega ilumina a trilha sem acordar nenhuma flor adormecida.”'
  },
  tock: {
    habitat: 'Parque dos Sonhos Esquecidos · Perto da Torre do Relógio',
    cry: 'Kachi, huu!',
    speciesTrait: 'Bate em tique-taque firme no mostrador de latão em seu peito, trazendo ritmo e força para despertar grandes mecanismos parados.',
    individualNote: 'Confiável e pontual no trabalho, mas em tardes calmas alguns se enrolam num cochilo longo sem olhar para os ponteiros nem uma vez.',
    celestiaNote: '“Força sozinha não faz um relógio parado voltar a andar. É preciso uma batida que acredite no próximo segundo.”'
  },
  reine: {
    habitat: 'Parque dos Sonhos Esquecidos · Torre do Relógio das Memórias',
    cry: 'Reine... ✧',
    speciesTrait: 'Guia engrenagens flutuantes sob uma coroa de ponteiros, desenredando memórias oníricas e estabilizando obras arcanas complexas.',
    individualNote: 'Composta e estudiosa, mas muitos observam as pequenas caixinhas de música e os amigos brincalhões da oficina com olhar carinhoso.',
    celestiaNote: '“Não para trancar memórias, mas para devolvê-las ao ciclo — as engrenagens de Reine Memoria sempre traçam um círculo aberto.”'
  },
  coro: {
    habitat: 'Floresta Estrela-Doce · Campos floridos na divisa com o Mar de Nuvens',
    cry: 'Koro, au au!',
    speciesTrait: 'Com pétalas nas costas e focinho de coração, abana o rabo inteiro sempre que fareja um petisco doce ou material raro.',
    individualNote: 'Alegre e fã de lanches, mas indivíduos atenciosos empurram a fruta recém-achada para um amigo antes mesmo de provar.',
    celestiaNote: '“Como Coropapi nunca guarda uma boa descoberta só para si, o riso se junta ao redor dele como luz do sol.”'
  },
  pors: {
    habitat: 'Oficina Estelar · Cavernas sombreadas e trilhas estreladas',
    cry: 'Stella, piruru! ✧',
    speciesTrait: 'Forma crescida de um Poruru cuja Magia floresceu; seu grande cristal estelar e cauda de meteoro iluminam largos trechos para guiar amigos.',
    individualNote: 'A evolução conserva todas as memórias e hábitos do mesmo indivíduo — ver um amigo outrora tímido dar um passo à frente para iluminar o caminho emociona.',
    celestiaNote: '“Mesmo quando seu brilho fica imenso, nunca esquece a primeira centelha pequena. É isso que crescer significa de verdade.”'
  },
  pord: {
    habitat: 'Janelas da Oficina Estelar · Jardim Coelho Lunar',
    cry: 'Nocta... piruu',
    speciesTrait: 'Forma crescida de um Poruru cujo Intelecto se aprofundou; orelhas em meia-lua e cristal lua-estrela leem memórias silenciosas nos sonhos.',
    individualNote: 'Todo hábito querido e cantinho favorito dos tempos de Poruru continuam vivos, agora com uma paz ainda mais clara e profunda.',
    celestiaNote: '“Um Poruru que escolheu não apenas brilhar, mas escutar — ganhando a sabedoria de sentir paz no silêncio da noite.”'
  },
  pape: {
    habitat: 'Mar de Nuvens Algodão · Vigas altas da Oficina Estelar',
    cry: 'Ciel, uafuun! ♪',
    speciesTrait: 'Forma crescida de um Papillon fortalecido pelo Vigor; asas de nuvem esculpidas e chave prisma guiam companheiros com firmeza contra ventos fortes.',
    individualNote: 'Ainda corre atrás de fitas com alegria de filhote, mas agora protege amigos vacilantes das rajadas com serenidade confiável.',
    celestiaNote: '“Capaz de voar alto e ainda olhar para trás para acertar o passo de todos — prova de um coração que realmente ama o céu.”'
  },
  mele: {
    habitat: 'Oficina Estelar · Palco Concha e canteiros de flores',
    cry: 'Caaan... meloo ♪',
    speciesTrait: 'Forma crescida de um Meloro cujo Charme floresceu; teclas com gemas e orelhas de gramofone entrelaçam várias melodias em harmonia.',
    individualNote: 'Nascidos das canções simples dos primeiros dias, seus acordes agora guardam a lembrança de cada amigo encontrado pelo caminho.',
    celestiaNote: '“Uma única melodia virou harmonia rica porque ele passou muito tempo ouvindo com atenção tantas vozes diferentes.”'
  },
  miae: {
    habitat: 'Floresta Estrela-Doce · Estantes e vasos da oficina',
    cry: 'Myaruru! ♪',
    speciesTrait: 'Forma crescida de um Myalotte fortalecido pela Força; balançando a cauda florida, distingue aromas sobrepostos para encontrar materiais esquivos.',
    individualNote: 'O amor de filhote por caixas vazias e a curiosidade travessa nunca desaparecem, agora unidos à doçura com amigos menores.',
    celestiaNote: '“Mesmo depois de florescer alto como um jardim, ainda confere se cabe dentro da sua caixa favorita.”'
  },
  geme: {
    habitat: 'Gruta das Gemas · Alambique arcano',
    cry: 'Aurora, kyuin! ✧',
    speciesTrait: 'Forma crescida de um Gemina enriquecido por Magia e experiência; cristais de aurora flutuantes e circuitos luminosos retecem correntes complexas de Yumel.',
    individualNote: 'Mantendo a curiosidade metódica da juventude, passa a valorizar não só a ordem exata, mas o brilho vivo que escapa de qualquer planta.',
    celestiaNote: '“A elegância precisa de um desenho e o brilho imprevisto da vida — Gem Aurora aprende a amar os dois.”'
  },
  fusea: {
    habitat: 'Claraboias da Oficina Estelar · Céus de arco-íris',
    cry: 'Polka, sharan! ✧',
    speciesTrait: 'Um novo Toymel pégaso independente nascido onde sonhos de Estrela e Nuvem ressoam, traçando trilhas luminosas de vento com sua cauda de aurora.',
    individualNote: 'Em vez de herdar memórias ou identidade dos amigos que emprestaram sua ressonância onírica, inicia sua própria vida única desde o primeiro dia.',
    celestiaNote: '“O que floresce onde dois sonhos se encontram nunca substitui nenhum deles — é uma vida nova com nome próprio.”'
  },
  fuseb: {
    habitat: 'Lago Soda das Sereias ao luar · Bacias calmas da oficina',
    cry: 'Sirene... ♪',
    speciesTrait: 'Um novo Toymel dragão marinho perolado independente desperto onde Água e Sonho ressoam, guardando reflexos de memória em bolhas ao luar.',
    individualNote: 'Despertando como um indivíduo inteiramente próprio, explora a oficina com olhos novos e tece suas primeiras lembranças.',
    celestiaNote: '“Quando o luar repousa na água, a água não é cópia da lua — vira uma cena que pertence só àquela noite. O nascimento de Sirene Luna é assim.”'
  }
});

export const TOY_DATA_PT_BR = Object.freeze({
  rabbit: {
    appearance: 'Um coelho de pelúcia antigo branco com estrelas nas orelhas, laço rosa-claro e uma pequena janela de gema no peito.',
    discoveryText: 'Um coelho de pelúcia antigo branco com estrelas nas orelhas, laço rosa-claro e janela de gema no peito. Ao segurá-lo, sente-se o pulsar suave de um sonho adormecido.'
  },
  pup: {
    appearance: 'Um cachorrinho de corda cor creme com asas translúcidas de borboleta, chave dourada e laço azul-celeste.',
    discoveryText: 'Um cachorrinho de corda creme com asas de borboleta, chave dourada e laço azul-celeste. Ao segurá-lo, sente-se o pulsar suave de um sonho adormecido.'
  },
  bear: {
    appearance: 'Um ursinho caixinha de música lavanda com mecanismo musical em forma de coração no peito e finos bordados dourados.',
    discoveryText: 'Um ursinho caixinha de música lavanda com mecanismo em coração e bordados dourados. Ao segurá-lo, sente-se o pulsar suave de um sonho adormecido.'
  },
  cat: {
    appearance: 'Um gatinho de pelúcia cor de chá-com-leite com coleira de guizo, laços desiguais e cuidadosos pontos feitos à mão.',
    discoveryText: 'Um gatinho de pelúcia cor de chá-com-leite com guizo, laços desiguais e bordados delicados. Ao segurá-lo, sente-se o pulsar suave de um sonho adormecido.'
  },
  bird: {
    appearance: 'Um passarinho de brinquedo branco e azul-celeste liso como porcelana, com detalhes dourados nas penas e chavinha de corda na barriga.',
    discoveryText: 'Um passarinho branco e azul-celeste liso como porcelana, com toques dourados e chavinha na barriga. Ao segurá-lo, sente-se o pulsar suave de um sonho adormecido.'
  },
  wand: {
    appearance: 'Uma varinha mágica rosada encimada por uma gema estrelada transparente, filigranas douradas e um lacinho.',
    discoveryText: 'Uma varinha mágica rosada coroada por gema estrelada transparente, filigranas de ouro e lacinho. Ao segurá-la, sente-se o pulsar suave de um sonho adormecido.'
  },
  doll: {
    appearance: 'Uma boneca antiga de rosto de porcelana, cachos azul-água claros e vestido delicado inspirado em conchas.',
    discoveryText: 'Uma boneca antiga de porcelana bisque, cachos azul-água claros e vestido em forma de concha. Ao segurá-la, sente-se o pulsar suave de um sonho adormecido.'
  },
  globe: {
    appearance: 'Uma esfera de vidro transparente guardando conchas, pérolas, água azul e bolhas estreladas sobre uma base branca e dourada.',
    discoveryText: 'Um globo de neve transparente com conchas, pérolas, água azul e bolhas estreladas sobre base branca e dourada. Ao segurá-lo, sente-se o pulsar suave de um sonho adormecido.'
  },
  mirror: {
    appearance: 'Um espelho de mão enfeitado com meia-lua prateada, pérolas e ametistas; um leve céu estrelado cintila em seu vidro.',
    discoveryText: 'Um espelho de mão com meia-lua de prata, pérolas e gemas violeta refletindo um céu estrelado. Ao segurá-lo, sente-se o pulsar suave de um sonho adormecido.'
  },
  clock: {
    appearance: 'Um relógio de mesa branco e dourado com pequena estatueta, mostrador claro, engrenagens de latão e gemas violeta.',
    discoveryText: 'Um relógio de mesa branco e dourado com estatueta, mostrador claro, engrenagens de latão e gemas violeta. Ao segurá-lo, sente-se o pulsar suave de um sonho adormecido.'
  },
  royal: {
    appearance: 'Um coelho antigo branco-leite enfeitado com coroinha, fita estrelada, relógio celeste parado e janela cristalina no peito.',
    discoveryText: 'Um coelho antigo branco-leite com coroa, fita estrelada, relógio celeste parado e janela de gema. Ao segurá-lo, sente-se o pulsar suave de um sonho adormecido.'
  }
});

export const MATERIAL_DATA_PT_BR = Object.freeze({
  cotton:      { appearance: 'Tufos macios brancos e rosa-suave', desc: 'Tufos macios brancos e rosados de algodão de sonho.' },
  thread:      { appearance: 'Carretel perolado de linha fina', desc: 'Um carretel perolado de linha delicada de costura.' },
  silver:      { appearance: 'Fio arcano fino com brilho prateado', desc: 'Fio arcano fino que reluz em prata suave.' },
  dust:        { appearance: 'Grãozinhos dourados em forma de estrela', desc: 'Pequenos grãos dourados de luz estelar.' },
  sugar:       { appearance: 'Cristais de açúcar cor-de-rosa e brancos', desc: 'Cubinhos cristalinos de açúcar rosa e branco.' },
  berry:       { appearance: 'Gema vermelha translúcida em forma de fruta', desc: 'Uma gema carmesim translúcida em formato de morango doce.' },
  gear:        { appearance: 'Delicada engrenagem dourada em miniatura', desc: 'Uma engrenagem dourada em miniatura finamente trabalhada.' },
  fluff:       { appearance: 'Flocos azul-celeste claros de nuvem', desc: 'Flocos leves azul-celeste de pluma de nuvem.' },
  rain:        { appearance: 'Gota de gema transparente que refrata sete cores', desc: 'Uma gota cristalina que espalha suave luz arco-íris.' },
  feather:     { appearance: 'Cristal branco translúcido em forma de pena', desc: 'Um cristal branco translúcido moldado como pena.' },
  wind:        { appearance: 'Engrenagem azul-água gravada com espirais de vento', desc: 'Uma engrenagem azul-água entalhada com brisas em espiral.' },
  quartz:      { appearance: 'Cristal transparente de múltiplas faces', desc: 'Um quartzo transparente incolor de múltiplas facetas.' },
  metal:       { appearance: 'Liga arcana que reluz em ouro e prata', desc: 'Uma liga arcana brilhante que une ouro e prata.' },
  glow:        { appearance: 'Cristal dourado que irradia luz cálida por dentro', desc: 'Um cristal dourado que irradia calor suave do interior.' },
  chip:        { appearance: 'Fragmentos irregulares de cristal rosa e violeta', desc: 'Cacos irregulares de cristal rosa e violeta.' },
  pearl:       { appearance: 'Pérola redonda lisa branco-leite', desc: 'Uma pérola redonda suave cor de leite.' },
  foam:        { appearance: 'Cristal esférico azul-água claro como bolha', desc: 'Um cristal azul-água em forma de bolha congelada.' },
  aqua:        { appearance: 'Cristal em gota verde-azulado', desc: 'Uma gema em gota cor de água do mar.' },
  shell:       { appearance: 'Concha rosada com brilho furta-cor por dentro', desc: 'Uma concha rosada revestida de madrepérola furta-cor.' },
  moon:        { appearance: 'Flor noturna de pétalas prateadas e miolo dourado', desc: 'Uma flor noturna com pétalas branco-prata e coração de ouro.' },
  moonpearl:   { appearance: 'Pérola prata-violeta que reflete o luar', desc: 'Uma pérola prata-violeta que acolhe suavemente o luar.' },
  dew:         { appearance: 'Gota violeta transparente de orvalho noturno', desc: 'Uma gota límpida cor de ametista de orvalho da noite.' },
  pollen:      { appearance: 'Pólen floral dourado-claro luminescente', desc: 'Pólen dourado-claro que brilha suavemente com sonhos.' },
  phantom:     { appearance: 'Engrenagem violeta translúcida', desc: 'Uma engrenagem violeta translúcida que cintila como memória.' },
  eternal:     { appearance: 'Cristal claro que guarda céu estrelado e brilho de relógio', desc: 'Um cristal límpido que abriga estrelas e luz de engrenagens.' },
  heart:       { appearance: 'Gema em forma de coração que brilha em sete cores', desc: 'Uma gema em coração reluzindo com luz iridescente.' },
  angel:       { appearance: 'Pena etérea cintilando em pérola e ouro', desc: 'Uma pena de sonho cintilando em pérola e ouro.' },
  dreamthread: { appearance: 'Fio arcano reluzindo em sete cores', desc: 'Fio arcano tecido de luz em sete cores.' },
  star:        { appearance: 'Gema dourada lapidada em estrela', desc: 'Uma gema dourada facetada como estrela.' },
  prism:       { appearance: 'Cristal claro que divide a luz em sete tons', desc: 'Um cristal transparente que abre a luz num espectro suave.' },
  cloth:       { appearance: 'Tecido arcano branco tramado com fio de prata', desc: 'Tecido fino de restauração tramado com fio arcano prateado.' }
});

export const AREA_DATA_PT_BR = Object.freeze({
  0: {
    subtitle: 'As flores-de-açúcar murcham, e as clareiras ensolaradas escurecem.',
    goal: 'Fazer as Flores-de-Açúcar Desabrochar',
    line: 'Uma luz morna de sonhos está brotando das flores que se abrem...!',
    maintenance: 'Observação das Flores-de-Açúcar e Coleta de Cristais',
    nodes: {
      start:  'A entrada da floresta. Vamos procurar materiais para levar à oficina.',
      gather: 'Aqui podem ser colhidas frutas estreladas e materiais de costura.',
      toy:    'Sob folhas caídas repousa um baú embrulhado em laço.',
      dark:   'Procure anotações escondidas entre as flores murchas.',
      bridge: 'Atravesse o riacho raso ou faça uma ponte com galhos caídos.',
      wild:   'Toymel silvestres descansam sob as folhas perfumadas.',
      rest:   'Faça uma pausa envolta por um aroma doce e acolhedor.',
      goal:   'Devolva um Cristal de Açúcar para trazer luz de sonhos às flores.'
    }
  },
  1: {
    subtitle: 'Passarinhos descansam as asas sob um arco-íris partido.',
    goal: 'Restaurar o Arco-Íris Partido',
    line: 'O arco-íris alcança até onde as asas podem levá-los. Eles não vão mais se perder.',
    maintenance: 'Reafinação da Corrente do Arco-Íris',
    nodes: {
      start:  'Um cais de madeira flutuando suavemente na brisa.',
      gather: 'Plumas leves de nuvem e penas delicadas se acumulam aqui.',
      bridge: 'Voe sobre a fenda ou leia o vento para saltar de nuvem em nuvem.',
      rest:   'Um recanto calmo onde nuvens novas sobem suavemente de baixo.',
      wild:   'Pequenos passarinhos procuram a metade perdida do arco-íris.',
      toy:    'Um brinquedo quieto dorme aqui com as asas bem dobradas.',
      goal:   'Use Gotas de Arco-Íris e Pluma de Nuvem para retecer a ponte no céu.'
    }
  },
  2: {
    subtitle: 'Pilares de cristal apagados se estendem fundo sob a terra.',
    goal: 'Devolver Luz aos Pilares de Cristal',
    line: 'Cada cristal brilha como uma bolinha de gude que alguém guardou com carinho.',
    maintenance: 'Estudo de Ressonância Cristalina',
    nodes: {
      start:  'Ar fresco subterrâneo sopra suavemente da entrada da gruta.',
      gather: 'Lâminas finas de quartzo claro podem ser colhidas pela fenda.',
      wild:   'Companheiros silvestres se reúnem aqui seguindo lampejos de cristal.',
      gate:   'Alinhe o padrão arcano com magia ou equilibre o peso do cristal.',
      toy:    'Uma varinha antiga repousa aqui, traçando linhas sutis de luz.',
      rest:   'O murmúrio suave da água da nascente alivia o cansaço.',
      goal:   'Devolva um Cristal Luminoso para fazer a luz correr por toda a gruta.'
    }
  },
  3: {
    subtitle: 'As canções dos brinquedos submersos sobem à tona como bolhas cintilantes.',
    goal: 'Restaurar o Coro das Conchas',
    line: 'O lago inteiro está cantando junto com a melodia dos brinquedos submersos.',
    maintenance: 'Afinação das Melodias das Conchas',
    nodes: {
      start:  'Bolhas peroladas estouram de leve na beira da água.',
      gather: 'Materiais podem ser coletados bem nas águas rasas cintilantes.',
      dive:   'Mergulhe por um atalho ou crie degraus de bolha com uma concha cantora.',
      wild:   'Responda baixinho às vozes gentis que vêm sobre a água.',
      toy:    'Uma boneca de porcelana dorme em segurança num berço de conchas.',
      rest:   'Sente-se numa vitória-régia larga para descansar em paz.',
      goal:   'Devolva o canto às conchas para que a música ecoe pelo lago.'
    }
  },
  4: {
    subtitle: 'Até a lua nascer, as flores guardiãs de memórias dormem em silêncio.',
    goal: 'Acertar o Relógio Lunar',
    line: 'Os sonhos dentro das flores acordaram — é o mesmo brilho da chave da oficina.',
    maintenance: 'Observação do Ciclo Lunar',
    nodes: {
      start:  'As trilhas do jardim mudam suavemente sob o luar.',
      gather: 'Colha Pólen de Sonho de dia; Flor-da-Lua e Orvalho Noturno surgem à noite.',
      rest:   'Um banco silencioso para descansar enquanto espera o entardecer e a lua.',
      gate:   'Leia os sonhos adormecidos para passar ou estude a magia floral.',
      toy:    'Alcance com cuidado uma lembrança esquecida refletida na água prateada.',
      wild:   'Companheiros silvestres se reúnem apenas à noite para partilhar fragmentos de sonho.',
      goal:   'Coloque uma Flor-da-Lua e Orvalho Noturno para alinhar o relógio à lua.'
    }
  },
  5: {
    subtitle: 'A última luz espera além do carrossel parado.',
    goal: 'Restaurar o Ciclo dos Sonhos',
    line: 'Ela selou os sonhos para proteger os brinquedos esquecidos. Agora, os sonhos podem voltar para casa, onde quer que ela esteja.',
    maintenance: 'Cuidado com o Ciclo dos Sonhos',
    nodes: {
      start:  'Uma boneca com a etiqueta apagada vigia em silêncio perto do portão.',
      gather: 'Materiais impregnados de lembranças queridas do parque permanecem aqui.',
      toy:    'Um último brinquedo adormecido repousa no palco silencioso de fantoches.',
      stage1: 'Encaixe as engrenagens no lugar para despertar a turbina dos sonhos.',
      wild:   'Os companheiros reunidos aqui ainda guardam com carinho as memórias de Celestia.',
      stage2: 'Quando a luz da roda-gigante chega, a fechadura deixada por Celestia aparece.',
      rest:   'Respire fundo em paz junto ao brilho acolhedor do carrossel.',
      goal:   'Após despertar os dois marcos, religue o ciclo com um Cristal Onírico Eterno.'
    }
  }
});

export const MISSIONS_PT_BR = Object.freeze({
  bond:    { title: 'Primeiro Despertar', desc: 'Acolha seu primeiro companheiro Toymel.' },
  toy:     { title: 'Lembranças Perdidas', desc: 'Traga 1 tipo de brinquedo-protótipo de uma expedição.' },
  friend:  { title: 'Companheiros da Oficina', desc: 'Registre 2 espécies de Toymel no Grimório.' },
  ability: { title: 'Observando Pequenas Maravilhas', desc: 'Use dons de exploração 3 vezes.' },
  growth:  { title: 'Crônica de Crescimento', desc: 'Ajude 1 Toymel a evoluir.' },
  study:   { title: 'Caderno de Materiais', desc: 'Colete 15 tipos diferentes de materiais.' },
  zone0:   { title: 'Fazer as Flores-de-Açúcar Desabrochar', desc: 'Restaure a Floresta Estrela-Doce e volte à oficina.' },
  zone1:   { title: 'Restaurar o Arco-Íris Partido', desc: 'Restaure o Mar de Nuvens Algodão e volte à oficina.' },
  zone2:   { title: 'Devolver Luz aos Pilares de Cristal', desc: 'Restaure a Gruta das Gemas e volte à oficina.' },
  zone3:   { title: 'Restaurar o Coro das Conchas', desc: 'Restaure o Lago Soda das Sereias e volte à oficina.' },
  zone4:   { title: 'Acertar o Relógio Lunar', desc: 'Restaure o Jardim Coelho Lunar e volte à oficina.' },
  zone5:   { title: 'Restaurar o Ciclo dos Sonhos', desc: 'Restaure o Parque dos Sonhos Esquecidos e volte à oficina.' }
});

export const CHAPTERS_PT_BR = Object.freeze({
  ch0: {
    actTitle: 'Ato I: Encontros e Descobertas',
    code: 'Prólogo',
    title: 'Uma Pequena Chave e Brinquedos Adormecidos',
    stageName: 'Oficina Estelar',
    theme: 'Começos · Encontros · Centelha de Vida',
    summary: 'Com a carta da avó Celestia e a Chave Coração Mágica em mãos, Titi entra na Oficina Estelar e desperta seu primeiro Toymel.'
  },
  ch1: {
    actTitle: 'Ato I: Encontros e Descobertas',
    code: 'Capítulo 1',
    title: 'Sonhos Pousam nas Flores-de-Açúcar',
    stageName: 'Floresta Estrela-Doce',
    theme: 'Nascimento · Conviver com a Natureza · Primeira Esperança',
    summary: 'Na Floresta Estrela-Doce, berço do florescer dos sonhos, encontrar Toymel silvestres e restaurar a Fonte Flor-de-Açúcar revela como vida e terra sustentam uma à outra.'
  },
  ch2: {
    actTitle: 'Ato I: Encontros e Descobertas',
    code: 'Capítulo 2',
    title: 'Além do Arco-Íris',
    stageName: 'Mar de Nuvens Algodão',
    theme: 'Liberdade · Partida · Valor dos Dons Diferentes',
    summary: 'Pelo Mar de Nuvens Algodão, que transporta os sonhos, consertar o Tear do Arco-Íris revela uma técnica comum ligando a oficina aos grandes mecanismos do mundo.'
  },
  ch3: {
    actTitle: 'Ato II: Pesquisa e Verdade',
    code: 'Capítulo 3',
    title: 'Memórias Adormecidas no Cristal',
    stageName: 'Gruta das Gemas',
    theme: 'Guardar e Partilhar Sonhos · Preservar Memórias · Dúvidas Sutis',
    summary: 'No fundo da Gruta das Gemas, Titi encontra os registros de preservação de Celestia e começa a questionar a diferença entre guardar sonhos e deixá-los fluir.'
  },
  ch4: {
    actTitle: 'Ato II: Pesquisa e Verdade',
    code: 'Capítulo 4',
    title: 'O Lago Onde Dois Sonhos Ressoam',
    stageName: 'Lago Soda das Sereias',
    theme: 'Ressonância · Amizade · Harmonia na Diversidade',
    summary: 'No Lago Soda das Sereias, a harmonia entre dons combinados planta a semente dos Estudos de Convivência — e revela vestígios de um grande ajuste no passado.'
  },
  ch5: {
    actTitle: 'Ato II: Pesquisa e Verdade',
    code: 'Capítulo 5',
    title: 'O Relógio Lunar e a Carta da Avó',
    stageName: 'Jardim Coelho Lunar',
    theme: 'Memória · Herança · Compreender o Passado',
    summary: 'No Jardim Coelho Lunar, Titi encontra o Eco de Sonho de Celestia, descobre a verdade por trás do Grande Selo Onírico e escolhe seu próprio caminho como pesquisadora.'
  },
  ch6: {
    actTitle: 'Ato III: Herança e Renovação',
    code: 'Capítulo Final',
    title: 'Parque dos Sonhos Esquecidos',
    stageName: 'Parque dos Sonhos Esquecidos',
    theme: 'Síntese · Herança · Escolha · Renovação',
    summary: 'Unindo descobertas das cinco regiões, Titi restaura a roda-gigante, a Torre do Relógio das Memórias e a Grande Mola dos Sonhos para renovar o Ciclo dos Sonhos.'
  },
  ch7: {
    actTitle: 'Ato III: Herança e Renovação',
    code: 'Epílogo',
    title: 'Sonhos Ainda por Nascer',
    stageName: 'Parque Restaurado e Oficina Estelar',
    theme: 'Futuro · Herança · Novo Capítulo de Pesquisa',
    summary: 'Em um mundo onde os sonhos voltam a fluir livremente, Titi revisita memórias queridas com seus companheiros e inicia um novo capítulo na Oficina Estelar.'
  },
  life_species: {
    actTitle: 'Histórias de Sonhos e Vida',
    code: 'Espécies',
    title: 'Notas de Campo das 32 Espécies Toymel',
    stageName: 'Oficina Estelar e Yumelia',
    theme: 'Origens · Dons · Ecologia · Caráter',
    summary: 'Histórias de luz, melodia, vento, flores, cristais e sonhos próprias de cada uma das 32 espécies Toymel.'
  },
  life_individual: {
    actTitle: 'Histórias de Sonhos e Vida',
    code: 'Indivíduos',
    title: 'O Jeito e o Caminho de Cada Companheiro',
    stageName: 'Oficina Estelar',
    theme: 'Temperamento · Preferências · Vivência · Continuidade',
    summary: 'Mesmo dentro da mesma espécie, cada Toymel vive uma pequena história insubstituível moldada por seu temperamento e suas memórias.'
  },
  life_friendship: {
    actTitle: 'Histórias de Sonhos e Vida',
    code: 'Vínculos',
    title: 'Amizades e Confiança com Titi',
    stageName: 'Oficina Estelar e Expedições',
    theme: 'Companheirismo · Confiança Mútua',
    summary: 'Relatos serenos de laços que florescem em brincadeiras, jornadas partilhadas e tardes calmas lado a lado.'
  },
  life_daily: {
    actTitle: 'Histórias de Sonhos e Vida',
    code: 'Cotidiano',
    title: 'Dias Suaves na Oficina Estelar',
    stageName: 'Oficina Estelar',
    theme: 'Dia a Dia · Cantinhos da Oficina · Horas que Passam',
    summary: 'Vislumbres tranquilos dos Toymel aproveitando sua rotina natural entre pesquisas e viagens.'
  },
  life_ecology: {
    actTitle: 'Histórias de Sonhos e Vida',
    code: 'Ecologia',
    title: 'Toymel Silvestres e Paisagens Vivas',
    stageName: 'As Seis Regiões de Yumelia',
    theme: 'Convivência · Observação Silvestre · Renovação',
    summary: 'Retratos vivos das seis regiões de Yumelia e dos Toymel silvestres que participam do Ciclo dos Sonhos.'
  },
  life_emergent: {
    actTitle: 'Histórias de Sonhos e Vida',
    code: 'Crônicas',
    title: 'Histórias Tecidas de Instantes Reais',
    stageName: 'Oficina Estelar e Yumelia',
    theme: 'Vivências Partilhadas · Magia Viva · Causalidade',
    summary: 'Pequenas crônicas nascidas diretamente dos momentos reais, amizades e fenômenos registrados na sua oficina.'
  },
  pg_arc1: {
    actTitle: 'Pós-jogo: Sonhos Ainda por Nascer',
    code: 'Arco I',
    title: 'Uma Nova Manhã na Oficina',
    stageName: 'Oficina Estelar',
    theme: 'Manhã Serena Após a Renovação · Perguntas Próprias',
    summary: 'Na Oficina Estelar restaurada, Titi abre uma página nova — não como fim de um dever, mas como começo de perguntas verdadeiramente suas.'
  },
  pg_arc2: {
    actTitle: 'Pós-jogo: Sonhos Ainda por Nascer',
    code: 'Arco II',
    title: 'Continuando a Pesquisa Herdada',
    stageName: 'Oficina Estelar · Estante de Arquivos',
    theme: 'Margens da Avó · Herdar Perguntas',
    summary: 'Relendo os cadernos e cartas de Celestia, Titi herda não respostas prontas, mas perguntas abertas — e inicia seu próprio diário de observações.'
  },
  pg_arc3: {
    actTitle: 'Pós-jogo: Sonhos Ainda por Nascer',
    code: 'Arco III',
    title: 'Revisitando os Seis Sonhos',
    stageName: 'As Seis Regiões de Yumelia',
    theme: 'Voltar às Terras Restauradas · Renovação Viva',
    summary: 'Viajando outra vez da Floresta Estrela-Doce ao Parque, Titi testemunha como cada região restaurada respira de um jeito novo.'
  },
  pg_arc4: {
    actTitle: 'Pós-jogo: Sonhos Ainda por Nascer',
    code: 'Arco IV',
    title: 'Pequenas Vidas, Grandes Descobertas',
    stageName: 'Oficina Estelar e Yumelia',
    theme: 'Individualidade · Dons em Ressonância · Convivência',
    summary: 'Por meio de temperamentos distintos, dons em sintonia e dias tranquilos juntos, Titi descobre o coração dos Estudos de Convivência.'
  },
  pg_arc5: {
    actTitle: 'Pós-jogo: Sonhos Ainda por Nascer',
    code: 'Arco V',
    title: 'Quando Memórias Viram Sonhos',
    stageName: 'Oficina Estelar · Álbum de Memórias',
    theme: 'Memória Viva · Crescimento · Páginas em Aberto',
    summary: 'Folheando o Álbum de Memórias, Titi percebe como dias queridos do passado nutrem suavemente os sonhos que ainda esperam florescer.'
  },
  pg_arc6: {
    actTitle: 'Pós-jogo: Sonhos Ainda por Nascer',
    code: 'Arco VI',
    title: 'Meus Estudos sobre Sonhos Vivos',
    stageName: 'Oficina Estelar',
    theme: 'Pequeno Tratado de Convivência · Sonhos Ainda por Nascer',
    summary: 'Reunindo observações das seis áreas no Pequeno Tratado de Convivência, Titi e seus companheiros seguem rumo a dias ainda por escrever.'
  }
});

export const CELESTIA_ARCHIVES_PT_BR = Object.freeze({
  arc_letter_key: {
    title: 'Carta da Avó e a Chave Coração Mágica',
    excerpt: '“Se você ainda tiver vontade de consertar brinquedos antigos, leve esta chave e visite a oficina. Pequenos sonhos ainda esperam lá por alguém que os encontre. Se vai continuar minha pesquisa ou não, a escolha é toda sua.”'
  },
  arc_dream_core: {
    title: 'Fundamentos da Oficina: Núcleos de Sonho e Yumel',
    excerpt: '“Um brinquedo querido guarda um Núcleo de Sonho lá dentro. Quando Yumel — a energia gentil dos sonhos — o preenche em calma, esse núcleo desperta como nova vida: um Toymel. Não é uma técnica para copiar o passado, mas um meio de abrir a porta para um pequeno futuro.”'
  },
  arc_crystal_storage: {
    title: 'Registro de Preservação de Celestia (Gruta)',
    excerpt: '“Confirmado vazamento anormal de Yumel nos dutos antigos de circulação. Consegui armazenar os sonhos que se apagavam nos pilares de cristal para evitar que se perdessem. Mas presos só no cristal, não conseguem nutrir a terra ao redor. Preciso redesenhar um caminho seguro para liberá-los.”'
  },
  arc_lake_resonance: {
    title: 'Observação do Lago: Grande Ajuste e Ressonância Fraca',
    excerpt: '“Logo após o grande ajuste de selamento nos dutos de sonhos do mundo, a ressonância das conchas no Lago Soda caiu bruscamente. O tempo sozinho não explica isso. O preço de interromper o encontro entre sonhos diferentes foi bem maior do que eu temia.”'
  },
  arc_great_seal_truth: {
    title: 'Registro do Jardim Lunar: A Decisão do Grande Selo Onírico',
    excerpt: '“Antes que os Núcleos de Sonho dos brinquedos esquecidos e dos Toymel secassem, fechei as correntes de sonho de cada região — uma medida de emergência que no futuro talvez chamem de Grande Selo Onírico. Alguns sonhos foram salvos, sem dúvida. Mas atrás de dutos fechados, nenhum sonho novo cria raiz. Preciso achar um jeito seguro de abri-los de novo.”'
  },
  arc_final_research_log: {
    title: 'Torre do Relógio das Memórias: Último Registro de Celestia',
    excerpt: '“Para proteger os sonhos que restavam, parei o fluxo. Na época, acreditei ser necessário. Mas guardar sonhos e deixar sonhos continuarem nascendo não são a mesma coisa. Para restaurar o ciclo, precisamos compreender não só os mecanismos, mas a força viva dos seres que moram aqui. Quem vier depois de mim — use minhas notas não como resposta, mas como ponto de partida.”'
  },
  arc_titi_new_era: {
    title: 'Diário da Titi: Alvorecer da Nova Era dos Sonhos',
    excerpt: '“Confirmada a renovação do Ciclo dos Sonhos. O equilíbrio vivo de cada região merecerá observação contínua nos próximos anos. Mesmo Toymel da mesma espécie escolhem caminhos diferentes e tecem novos laços nos dias partilhados. Ainda há tantos sonhos que não conheci esperando por este mundo — e é por isso que minha pesquisa não termina aqui.”'
  }
});

export const STORY_ASSET_ALT_PT_BR = Object.freeze({
  'celestia-portrait': 'Celestia Merlette (retrato de seus anos de pesquisa)',
  'celestia-echo': 'Eco de Sonho de Celestia (vestígio luminoso de memória sob o luar)',
  'item-celestia-letter': 'Carta lacrada de Celestia e a Chave Coração Mágica',
  'item-celestia-journal': 'Diário antigo encadernado em couro de Celestia',
  'item-memory-album': 'Álbum de Memórias da Oficina Estelar',
  'event-great-seal': 'Lembrança do Grande Selo Onírico (luz prateada fechando suavemente o ciclo estelar)',
  'event-dream-spring': 'A Grande Mola dos Sonhos religando as luzes das seis regiões',
  'event-workshop-gathering': 'Uma tarde acolhedora reunida na Oficina Estelar',
  'scene-lab-night': 'Oficina Estelar à noite (janela estrelada e lanternas acesas)',
  'titi-thoughtful': 'Titi Merlette (pensativa)',
  'titi-determined': 'Titi Merlette (determinada)',
  'titi-surprised': 'Titi Merlette (surpresa)',
  'titi-gentle': 'Titi Merlette (sorriso gentil)',
  'item-titi-monograph': 'Tratado da Titi, Pequeno Tratado de Convivência',
  'event-postgame-future': 'Sonhos Ainda por Nascer (dois livros de pesquisa na luz da manhã na Oficina Estelar)',
  'ui-icon-story': 'Ícone do Diário de Pesquisa'
});

export const RESEARCH_FIELDS_PT_BR = Object.freeze({
  L: {
    name: 'Vida e Individualidade',
    subtitle: 'Espécies · Traços Pessoais · Crescer com a Vivência',
    description: 'Observar a diversidade das espécies Toymel, os temperamentos que distinguem indivíduos da mesma espécie e como o cotidiano molda cada um.'
  },
  A: {
    name: 'Dons e Ressonância',
    subtitle: 'Natureza · Talentos Complementares · Harmonia',
    description: 'Explorar como os dons de exploração dos Toymel respondem às paisagens vivas e que caminhos novos surgem quando talentos distintos atuam juntos.'
  },
  S: {
    name: 'Amizade e Convivência',
    subtitle: 'Tempo Juntos · Apoio Mútuo · Laços que Crescem',
    description: 'Acompanhar companheiros dividindo espaço, cuidando uns dos outros e construindo confiança duradoura nos dias calmos da oficina e nas trilhas.'
  },
  E: {
    name: 'Regiões e Ecologia',
    subtitle: 'Seis Terras Restauradas · Papéis Vivos · Horas Cambiantes',
    description: 'Estudar o papel único de cada região restaurada no Ciclo dos Sonhos e como os seres vivos respondem às mudanças de hora e ambiente.'
  },
  M: {
    name: 'Sonhos e Memória',
    subtitle: 'Despertar · Continuidade · Herança',
    description: 'Acompanhar como Núcleos de Sonho despertam de brinquedos adormecidos, como memórias perduram ao crescer e como lembranças queridas alimentam novos sonhos.'
  },
  C: {
    name: 'O Ciclo dos Sonhos',
    subtitle: 'Seis Terras Ligadas · Vida e Mundo · Novo Ciclo',
    description: 'Reunir como as seis regiões de Yumelia e os Toymel que nelas vivem se sustentam mutuamente para formar um Ciclo dos Sonhos renovado e aberto.'
  }
});

export const TIER_LABELS_PT_BR = Object.freeze({
  basic: 'Fundamental',
  applied: 'Aplicado',
  synthesis: 'Síntese'
});

export const ADVANCED_RESEARCH_TASKS_PT_BR = Object.freeze({
  L01: {
    title: 'As Muitas Formas da Vida',
    purpose: 'Observar a rica variedade de formas, atributos e comportamentos entre diferentes espécies de Toymel.',
    observationMethod: 'Acolha várias espécies (6+ no Grimório ou 2+ companheiros) e registre uma observação pós-jogo na oficina ou em expedição.',
    simOnHint: 'Cumprimente companheiros relaxando na oficina, parta em expedição ou use “Observar oficina agora” no diário.',
    simOffHint: 'Cuide de um Toymel, explore juntos ou use o botão “Observar oficina agora” para registrar uma observação.',
    essayTemplate: {
      focus: 'Aparências, atributos e talentos distintos entre espécies',
      unknown: 'Espécies que ainda não conheci — e gestos sutis que mudam com as estações — ainda guardam muitos mistérios.',
      nextInquiry: 'Quando companheiros da mesma espécie ou de jornadas diferentes ficam lado a lado, que diferenças pessoais aparecem?'
    }
  },
  L02: {
    title: 'Cada Companheiro é Único',
    purpose: 'Focar no temperamento, nos gostos e no percurso de cada indivíduo, registrando por que dois Toymel nunca são iguais.',
    observationMethod: 'Após concluir a história principal, observe, cuide ou explore com 2+ companheiros diferentes (ou dois da mesma espécie) e compare seus traços.',
    simOnHint: 'Cumprimente dois ou mais companheiros na oficina, ou cuide e viaje com vários indivíduos para reunir notas comparativas.',
    simOffHint: 'Cuide ou inclua 2+ companheiros diferentes no grupo de expedição para registrar suas reações únicas.',
    essayTemplate: {
      focus: 'Reações, forças e preferências próprias de cada indivíduo',
      unknown: 'Continua em aberto quanto da individualidade já nasce no despertar e quanto floresce nos dias seguintes.',
      nextInquiry: 'Como os longos dias partilhados aprofundam o jeito único de um companheiro?'
    }
  },
  L03: {
    title: 'Jeito Moldado pela Vivência',
    purpose: 'Resumir como as experiências acumuladas — expedições, cuidados, mostras e dias na oficina — moldam a individualidade de cada companheiro.',
    observationMethod: 'Com um companheiro experiente (Nv. 5+ ou Vínculo 5+), reúna 3+ registros pós-jogo entre observação, cuidado e expedições.',
    simOnHint: 'Cuidados, expedições, observações na oficina e histórias individuais com um companheiro crescido contam naturalmente.',
    simOffHint: 'Conclua 3+ atividades pós-jogo de cuidado, expedição ou observação com um companheiro de Nv. 5+ ou Vínculo 5+.',
    essayTemplate: {
      focus: 'Como vivências diárias e crescimento aprofundam o caráter pessoal',
      unknown: 'Por que dois companheiros podem viver a mesma tarde e guardar impressões tão diferentes merece estudo para a vida toda.',
      nextInquiry: 'Quando indivíduos distintos juntam seus dons, que tipo de ressonância desperta?'
    }
  },
  A01: {
    title: 'Dons em Diálogo com a Natureza',
    purpose: 'Confirmar como os dons de exploração dos Toymel respondem e se harmonizam às paisagens restauradas de Yumelia.',
    observationMethod: 'Durante expedições formais pós-jogo, use 2+ dons diferentes para abrir caminhos, investigar mecanismos ou coletar/observar.',
    simOnHint: 'Viaje com companheiros que possuam 2+ dons distintos e use-os nos pontos da expedição (observar apenas a oficina não avança esta tarefa).',
    simOffHint: 'Use 2+ dons de exploração diferentes em expedições formais ao abrir caminhos, pesquisar ou coletar.',
    essayTemplate: {
      focus: 'Como cada dom Toymel responde aos elementos vivos de uma região',
      unknown: 'Como os companheiros usam seus talentos em terras restauradas e serenas em comparação a tempos difíceis pede mais observação.',
      nextInquiry: 'Quando dois dons diferentes atuam lado a lado, como a paisagem ao redor responde?'
    }
  },
  A02: {
    title: 'Forças que se Complementam',
    purpose: 'Documentar como companheiros com dons diferentes se apoiam e se completam em campo.',
    observationMethod: 'Forme um grupo de 2+ companheiros com dons diferentes e registre 2+ expedições ou observações pós-jogo usando 2+ dons distintos.',
    simOnHint: 'Leve 2+ companheiros com dons diferentes em expedições ou observações duas vezes.',
    simOffHint: 'Explore com 2+ companheiros de dons distintos e conclua 2 investigações de pontos ou observações.',
    essayTemplate: {
      focus: 'Apoio mútuo formado ao combinar dons de exploração complementares',
      unknown: 'Ainda vi só uma pequena parte das combinações capazes de despertar a harmonia mais suave.',
      nextInquiry: 'Que fenômenos novos podem surgir quando vários dons ressoam ao mesmo tempo?'
    }
  },
  A03: {
    title: 'Horizontes da Ressonância',
    purpose: 'Explorar como a cooperação entre vários companheiros e a ressonância ambiental alcançam lugares que um dom sozinho não alcançaria.',
    observationMethod: 'Após concluir a história principal, observe ou aplique 3+ dons distintos e reúna 3+ registros de cooperação ou fenômenos mágicos.',
    simOnHint: 'Expedições com 3 companheiros, uso de 3+ dons diferentes e observação de fenômenos mágicos contribuem todos.',
    simOffHint: 'Explore e observe 3+ vezes com companheiros que cubram ao menos 3 dons de exploração diferentes.',
    essayTemplate: {
      focus: 'O alcance ampliado de vários dons ressoando em conjunto',
      unknown: 'A diferença entre cooperação planejada e a ressonância espontânea que nasce numa brincadeira continua um lindo mistério.',
      nextInquiry: 'Será que a confiança e o convívio diário são o verdadeiro alicerce dos dons em ressonância?'
    }
  },
  S01: {
    title: 'Tempo Partilhado Juntos',
    purpose: 'Observar a base cotidiana de vários Toymel dividindo o espaço com conforto na oficina e nas estradas.',
    observationMethod: 'Com 2+ companheiros, conclua 2+ expedições pós-jogo, sessões de cuidado, cumprimentos na oficina ou observações.',
    simOnHint: 'Cumprimentos na oficina, expedições em grupo, cuidados e observações reúnem anotações suavemente.',
    simOffHint: 'Com 2+ companheiros na oficina, conclua 2 expedições em grupo, sessões de cuidado ou observações.',
    essayTemplate: {
      focus: 'Espaços partilhados e conforto silencioso entre companheiros da oficina',
      unknown: 'Por que alguns amigos acalmam um ao outro só sentando perto enquanto outros acendem brincadeiras animadas ficará mais claro com o tempo.',
      nextInquiry: 'À medida que os dias juntos se acumulam, como os companheiros começam a apoiar uns aos outros?'
    }
  },
  S02: {
    title: 'Companheiros que se Apoiam',
    purpose: 'Observar como os Toymel cuidam uns dos outros por meio da cooperação nas expedições e da companhia gentil em casa.',
    observationMethod: 'Registre 2+ retornos pós-jogo de expedições com 2+ companheiros, ou registros de cuidado conjunto, descanso e interação na oficina.',
    simOnHint: 'Retornos de expedições com 2+ companheiros, interações na oficina e registros de amizade contam.',
    simOffHint: 'Retorne de uma expedição com 2+ companheiros, ou cuide e descanse com vários companheiros.',
    essayTemplate: {
      focus: 'Cuidado mútuo visto tanto na trilha quanto nos dias calmos da oficina',
      unknown: 'Sem palavras humanas, como os Toymel percebem com tanta naturalidade o cansaço ou a alegria de um amigo continua maravilhoso.',
      nextInquiry: 'Como amadurecem, ao longo de estações inteiras, laços construídos sobre apoio mútuo?'
    }
  },
  S03: {
    title: 'Como os Laços se Aprofundam',
    purpose: 'Registrar como a confiança com Titi e as amizades entre Toymel amadurecem pouco a pouco no dia a dia.',
    observationMethod: 'Com companheiros próximos (dois com Vínculo 4+ ou um com Vínculo 8+), reúna 4+ registros pós-jogo de atividades juntas e convivência.',
    simOnHint: 'Cultive vínculos reunindo 4+ registros pós-jogo de retornos de expedição, cuidados, cumprimentos na oficina ou amizades.',
    simOffHint: 'Eleve o Vínculo com cuidados ou expedições e reúna 4+ registros pós-jogo de atividades em grupo ou observações.',
    essayTemplate: {
      focus: 'Aprofundamento gradual de confiança e amizade na convivência diária',
      unknown: 'Ver como um companheiro recém-desperto entra devagar num círculo já formado certamente revelará outro tipo de gentileza.',
      nextInquiry: 'Será que a harmonia tranquila dentro da nossa oficina ecoa para fora, pelas paisagens de Yumelia?'
    }
  },
  E01: {
    title: 'Observar uma Terra Restaurada',
    purpose: 'Revisitar uma região restaurada após o retorno do Ciclo dos Sonhos e ver de perto como ela mudou.',
    observationMethod: 'Após concluir a história principal, explore ou observe ao menos 1 região restaurada.',
    simOnHint: 'Parta para qualquer região restaurada e investigue um ponto ou toque em “Observar região” na tela de expedição.',
    simOffHint: 'Visite qualquer região restaurada e conclua 1 investigação de ponto ou observação regional.',
    essayTemplate: {
      focus: 'Luz renovada e vitalidade viva em uma região restaurada',
      unknown: 'Quanto tempo leva para a renovação de uma terra ecoar nas regiões vizinhas ainda foge das minhas medidas.',
      nextInquiry: 'Que retrato mais amplo de Yumelia aparecerá quando eu revisitar todas as seis terras restauradas?'
    }
  },
  E02: {
    title: 'Papéis das Seis Regiões',
    purpose: 'Confirmar em campo após a restauração os seis papéis ligados: brotar, circular, guardar, ressoar, lembrar e renovar.',
    observationMethod: 'Revisite e observe todas as 6 regiões restauradas (da Floresta Estrela-Doce ao Parque) após concluir a história principal.',
    simOnHint: 'Visite cada uma das 6 regiões uma vez e registre uma investigação ou observação em cada.',
    simOffHint: 'Parta para todas as 6 regiões após a história principal e registre uma observação ou investigação em cada.',
    essayTemplate: {
      focus: 'O papel distinto que cada uma das seis regiões cumpre no Ciclo dos Sonhos',
      unknown: 'Ainda serão necessárias notas de longo prazo para ver como o Yumel entre as seis terras muda com horas e estações.',
      nextInquiry: 'Como a mesma paisagem muda de expressão entre dia, tarde e noite — ou na companhia de amigos diferentes?'
    }
  },
  E03: {
    title: 'Vida entre Horas Cambiantes',
    purpose: 'Comparar como paisagens e seres vivos respondem em diferentes períodos do dia e condições ambientais.',
    observationMethod: 'Observe regiões em 2+ períodos diferentes do dia após concluir a história principal, reunindo 3+ notas comparativas regionais.',
    simOnHint: 'Descanse na oficina para alternar entre Dia, Tarde e Noite enquanto visita e observa regiões.',
    simOffHint: 'Use Descanso para mudar o horário e reúna 3+ registros regionais de expedição ou observação em ao menos 2 períodos.',
    essayTemplate: {
      focus: 'Como regiões e Toymel respondem às mudanças de hora e ambiente',
      unknown: 'Ver que formas novas os ecossistemas de Yumelia podem florescer nos próximos anos calmos é uma alegria guardada para o amanhã.',
      nextInquiry: 'Será que não só a terra, mas a própria memória viva guarda cada mudança gentil?'
    }
  },
  M01: {
    title: 'Vida Desperta dos Sonhos',
    purpose: 'Refletir sobre o instante em que um Núcleo de Sonho desperta de um brinquedo adormecido e o que vem depois desse primeiro sopro.',
    observationMethod: 'Ao revisitar seus registros de despertar e o Álbum de Memórias, realize 1+ observação pós-jogo na oficina, restauração, despertar ou cuidado.',
    simOnHint: 'Observe companheiros na oficina, restaure ou desperte um brinquedo, ou passe um momento cuidando de um amigo.',
    simOffHint: 'Após a história principal, conclua 1 observação na oficina, cuidado, restauração ou despertar.',
    essayTemplate: {
      focus: 'Núcleos de Sonho guardados em brinquedos e o sentido do primeiro despertar',
      unknown: 'Quanto tempo um brinquedo esquecido dormiu — e que sonhos quietos guardou antes de acordar — nenhum instrumento consegue medir.',
      nextInquiry: 'Como as experiências e lembranças reunidas depois do despertar continuam vivendo dentro de cada companheiro?'
    }
  },
  M02: {
    title: 'Continuidade da Vivência e da Memória',
    purpose: 'Seguir passos reais no Álbum de Memórias e nas notas de pesquisa para confirmar que as lembranças permanecem mesmo quando formas e dias mudam.',
    observationMethod: 'Reúna 3+ registros pós-jogo entre memórias, expedições, cuidados e observações para documentar a continuidade (evolução e Fusão Onírica são opcionais).',
    simOnHint: 'Entradas no Álbum de Memórias junto a 3+ registros pós-jogo de expedição, cuidado ou observação concluem este estudo.',
    simOffHint: 'Reúna 3+ registros pós-jogo entre expedições, cuidados, observações ou entradas no Álbum de Memórias.',
    essayTemplate: {
      focus: 'Experiências acumuladas e continuidade intacta registradas no Álbum de Memórias',
      unknown: 'Incontáveis tardes calmas e pequenos gestos nunca escritos certamente seguem vivos no coração dos nossos companheiros também.',
      nextInquiry: 'Como essas memórias queridas passam adiante em novos crescimentos e começos?'
    }
  },
  M03: {
    title: 'Herança e Novos Começos',
    purpose: 'Resumir como a memória inspira sonhos futuros enquanto companheiros crescem, acolhem novos amigos e entram em novos capítulos.',
    observationMethod: 'Ao lado de um grupo de 5+ companheiros (ou 12+ espécies no Grimório), reúna 4+ registros pós-jogo entre despertar, cuidado, evolução, fusão ou observação.',
    simOnHint: 'Acolher novos companheiros, cuidar, evoluir, fazer Fusão Onírica e observar com paciência contribuem todos.',
    simOffHint: 'Fusão Onírica e evoluções específicas não são obrigatórias — 5+ companheiros (ou 12+ espécies) e 4 registros pós-jogo bastam.',
    essayTemplate: {
      focus: 'Herança viva da memória e páginas abertas esperando novos sonhos',
      unknown: 'Espero continuar observando em silêncio os instantes em que uma memória herdada floresce num sonho inteiramente novo.',
      nextInquiry: 'Se a memória viva faz nascer os sonhos de amanhã, então todo o ciclo de Yumelia também está vivo.'
    }
  },
  C01: {
    title: 'Um Mundo Onde os Sonhos Fluem',
    purpose: 'Confirmar em visitas pós-restauração que o Yumel voltou a circular livremente entre as seis regiões conectadas.',
    observationMethod: 'Observe 2+ regiões após concluir a história principal e registre como suas correntes de sonhos se sustentam mutuamente.',
    simOnHint: 'Visite e observe 2 ou mais regiões restauradas para mapear como o Ciclo dos Sonhos flui entre elas.',
    simOffHint: 'Explore e observe 2+ regiões restauradas após concluir a história principal.',
    essayTemplate: {
      focus: 'O Ciclo dos Sonhos restaurado ligando todas as seis regiões do mundo',
      unknown: 'Que novos ritmos o Ciclo dos Sonhos estabilizado traçará nos próximos anos acabou de começar a se revelar.',
      nextInquiry: 'Como essa circulação mundial se entrelaça não apenas aos mecanismos, mas aos Toymel que vivem nela?'
    }
  },
  C02: {
    title: 'Vida e Mundo Entrelaçados',
    purpose: 'Confirmar que individualidade, dons e circulação regional não são fios separados, mas um único círculo que se sustenta.',
    observationMethod: 'Ligando achados de Vida (L01), Dons (A01) e Ciclo (C01), reúna 6+ observações pós-jogo entre múltiplas áreas.',
    simOnHint: 'Combine observações na oficina, expedições regionais e dons de exploração para registrar 6+ notas.',
    simOffHint: 'Combine expedições, cuidados e observações na oficina para 6+ registros pós-jogo.',
    essayTemplate: {
      focus: 'O elo de mão dupla entre companheiros vivos e o Ciclo dos Sonhos do mundo',
      unknown: 'Até onde viaja, pelas terras distantes, o cuidado gentil dado numa pequena oficina ainda é impossível medir.',
      nextInquiry: 'Quando todas as seis áreas de estudo se unirem em um único livro, que futuro aparecerá à frente?'
    }
  },
  C03: {
    title: 'Um Novo Ciclo dos Sonhos',
    purpose: 'Unir os estudos fundamentais e aplicados das seis áreas para completar os Estudos de Convivência da própria Titi, além das margens de Celestia.',
    observationMethod: 'Conclua todas as 12 tarefas fundamentais e aplicadas (L01–02, A01–02, S01–02, E01–02, M01–02, C01–02) e reúna 8+ registros pós-jogo.',
    simOnHint: 'Termine os estudos fundamentais e aplicados das 6 áreas e compile suas observações para concluir esta síntese.',
    simOffHint: 'Independentemente da simulação, concluir os 12 estudos base mais 8+ registros pós-jogo libera a conclusão.',
    essayTemplate: {
      focus: 'Passar da preservação herdada para um Ciclo dos Sonhos vivo cultivado junto aos companheiros',
      unknown: 'Um livro concluído nunca é linha de chegada — é apenas o capítulo de abertura acolhendo sonhos ainda por nascer.',
      nextInquiry: 'Que pequena pergunta chamará minha atenção a seguir, e que cenas descobriremos juntos?'
    }
  }
});

export const PHENOMENA_PT_BR = Object.freeze({
  lab_starlight: {
    name: 'Brisa Estelar da Oficina',
    desc: 'Respondendo ao brilho gentil, pequenos grãos de luz estelar flutuaram pela oficina.',
    hint: 'Pode surgir na Oficina Estelar quando vários companheiros passam tempo juntos e a energia onírica se eleva.',
    studyNote: 'Um fenômeno em que a presença serena dos companheiros na oficina se reúne em poeira estelar visível e flutuante.'
  },
  lab_harmony: {
    name: 'Ressonância Musical',
    desc: 'O canto suave e a caixinha de música antiga se harmonizaram, soltando notas luminosas no ar.',
    hint: 'Tende a ressoar ao cuidar dos companheiros na Oficina Estelar, especialmente com dons de Canto ou Oráculo.',
    studyNote: 'A ressonância vocal se une à caixinha de música antiga da oficina, enchendo o ar de tranquilidade sem palavras.'
  },
  lab_crystal_glow: {
    name: 'Halo Suave de Gemas',
    desc: 'Os instrumentos arcanos e o prato de gemas ressoaram, tecendo um halo prismático suave.',
    hint: 'Um halo macio pode brilhar durante despertares ou evoluções, ou quando companheiros de Luz e Arcano se reúnem na oficina.',
    studyNote: 'A ressonância dos cristais e a Chave Coração Mágica entram em equilíbrio calmo, deixando um halo ouro-rosa na oficina.'
  },
  lab_dream_mist: {
    name: 'Brilho Cor de Sonho',
    desc: 'Respondendo ao clima sereno dos companheiros, uma névoa pastel de luz onírica deslizou pela sala.',
    hint: 'Cintila como névoa suave ao descansar ou relaxar na oficina junto a companheiros de Oráculo ou Luz.',
    studyNote: 'Partículas finas de Yumel se dissolvem no ar tranquilo da oficina, deixando o próprio silêncio levemente luminoso.'
  },
  pollen_glimmer: {
    name: 'Brilho do Pólen Doce',
    desc: 'Pólen dourado adocicado ergueu-se suavemente das flores-de-açúcar pelo ar da floresta.',
    hint: 'Pode flutuar pela Floresta Estrela-Doce durante expedições ou observações com companheiros de Faro ou Luz.',
    studyNote: 'A vitalidade criadora das flores-de-açúcar responde à presença de um Toymel, espalhando esporos luminosos pela clareira.'
  },
  starfall: {
    name: 'Chuva de Estrelinhas',
    desc: 'Grãos claros de poeira estelar desceram sem pressa do céu aberto.',
    hint: 'Pode ser vista na Floresta Estrela-Doce, no Mar de Nuvens Algodão ou no Parque ao viajar com companheiros de Luz, Voo ou Oráculo.',
    studyNote: 'Partículas altas de Yumel descem como estrelas cadentes mansas, nutrindo em silêncio os sonhos lá embaixo.'
  },
  cloud_rainbow: {
    name: 'Arco-Íris de Algodão',
    desc: 'Um delicado arco de luz em sete cores flutuou mansamente sobre o mar de nuvens.',
    hint: 'Pode se arquear sobre o Mar de Nuvens Algodão ao explorar com companheiros de Voo ou Luz.',
    studyNote: 'Correntes carregadas de sonhos do mar de nuvens embalam a luz do sol, moldando-a em delicada ponte de arco-íris.'
  },
  crystal_resonance: {
    name: 'Ressonância do Pilar Cristal',
    desc: 'Os pilares de cristal da gruta trocaram ondas límpidas e sonoras de luz safira.',
    hint: 'Pode ressoar na Gruta das Gemas ao explorar com companheiros de Luz, Arcano ou coleta.',
    studyNote: 'Memórias e Yumel guardados nos cristais da gruta respondem aos dons dos companheiros em luz harmônica clara e fresca.'
  },
  singing_bubbles: {
    name: 'Bolhas Cantoras de Soda',
    desc: 'Bolhas peroladas subiram à superfície do lago tilintando com pequenas notas musicais.',
    hint: 'Podem subir pelo Lago Soda das Sereias ao explorar com companheiros de Canto ou Nado.',
    studyNote: 'A ressonância natural do lago mistura-se às vozes e ao movimento dos companheiros, erguendo melodias em bolhas cintilantes.'
  },
  moonlight_bloom: {
    name: 'Floração à Luz Lunar',
    desc: 'Flores-da-lua prateadas se abriram juntas, soltando um brilho silencioso de lembranças queridas.',
    hint: 'Pode florescer no Jardim Coelho Lunar ao explorar com companheiros de Oráculo ou Luz.',
    studyNote: 'O Yumel rico em memórias do jardim ao luar responde à luz serena, iluminando pétalas como bênção silenciosa.'
  },
  dream_carousel: {
    name: 'Valsa Estelar do Carrossel',
    desc: 'Poeira estelar morna girou do carrossel e das lâmpadas antigas por todo o parque.',
    hint: 'Pode girar pelo Parque dos Sonhos Esquecidos ao explorar com companheiros de Arcano, Luz, Canto ou Oráculo.',
    studyNote: 'O fluxo renovado da Grande Mola dos Sonhos percorre o parque, fazendo luzes mornas valsarem pela memória.'
  },
  dream_halo: {
    name: 'Halo dos Sonhos',
    desc: 'Correntes ressonantes de Yumel traçaram um anel iridescente suave pelo ar.',
    hint: 'Pode surgir na Gruta das Gemas, no Lago Soda das Sereias ou no Jardim Coelho Lunar com companheiros de Oráculo, Luz ou Canto.',
    studyNote: 'Onde guarda, ressonância e memória se cruzam suavemente, um anel luminoso de harmonia se forma no céu.'
  }
});

export const ACHIEVEMENTS_PT_BR = Object.freeze({
  ach_01_new_researcher: {
    title: 'Jovem Pesquisadora',
    name: 'Alvorecer de Nova Pesquisa',
    desc: 'Concluiu o Arco I pós-jogo “Uma Nova Manhã na Oficina” e iniciou os Estudos Avançados próprios.'
  },
  ach_02_life_observer: {
    title: 'Observadora da Vida',
    name: 'Estudo de Vida e Individualidade',
    desc: 'Concluiu todas as 3 tarefas avançadas de Vida e Individualidade (L01–L03).'
  },
  ach_03_ability_tuner: {
    title: 'Afinadora de Dons',
    name: 'Estudo de Dons e Ressonância',
    desc: 'Concluiu todas as 3 tarefas avançadas de Dons e Ressonância (A01–A03).'
  },
  ach_04_bond_keeper: {
    title: 'Guardiã dos Laços',
    name: 'Estudo de Amizade e Convivência',
    desc: 'Concluiu todas as 3 tarefas avançadas de Amizade e Convivência (S01–S03).'
  },
  ach_05_six_dreams_traveler: {
    title: 'Viajante dos Seis Sonhos',
    name: 'Estudo de Regiões e Ecologia',
    desc: 'Concluiu todas as 3 tarefas avançadas de Regiões e Ecologia (E01–E03).'
  },
  ach_06_memory_weaver: {
    title: 'Tecelã de Memórias',
    name: 'Estudo de Sonhos e Memória',
    desc: 'Concluiu todas as 3 tarefas avançadas de Sonhos e Memória (M01–M03).'
  },
  ach_07_circulation_knower: {
    title: 'Guardiã do Ciclo Onírico',
    name: 'Estudo do Ciclo dos Sonhos',
    desc: 'Concluiu todas as 3 tarefas avançadas de O Ciclo dos Sonhos (C01–C03).'
  },
  ach_08_first_phenomenon: {
    title: 'Primeiro Lampejo Mágico',
    name: 'Primeiro Fenômeno Mágico Observado',
    desc: 'Observou e registrou a primeira entrada no Guia de Fenômenos Mágicos.'
  },
  ach_09_phenomenon_observer: {
    title: 'Observadora da Magia Viva',
    name: 'Descobridora de Maravilhas',
    desc: 'Observou e catalogou 4 ou mais fenômenos distintos no Guia de Fenômenos Mágicos.'
  },
  ach_10_comparative_researcher: {
    title: 'Naturalista Comparativa',
    name: 'Pesquisa Comparativa Estabelecida',
    desc: 'Registrou uma observação comparativa significativa entre companheiros, horários ou locais diferentes.'
  },
  ach_11_six_regions_record: {
    title: 'Cronista das Seis Regiões',
    name: 'Levantamento Pós-Restauração das Seis Regiões',
    desc: 'Revisitou e observou todas as seis regiões restauradas e concluiu “Papéis das Seis Regiões” (E02).'
  },
  ach_12_memory_researcher: {
    title: 'Estudiosa de Lembranças',
    name: 'Ponte entre Memória e Estudo',
    desc: 'Concluiu “Continuidade da Vivência e da Memória” (M02) baseada em memórias reais registradas.'
  },
  ach_13_dream_naturalist: {
    title: 'Naturalista dos Sonhos',
    name: 'Grimório Toymel Completo',
    desc: 'Descobriu e registrou todas as 32 espécies oficiais de Toymel.'
  },
  ach_14_symbiosis_researcher: {
    title: 'Estudiosa da Convivência',
    name: 'Domínio dos Estudos Avançados de Convivência',
    desc: 'Concluiu todas as 18 tarefas de Estudos Avançados nas 6 áreas e 3 etapas.'
  },
  ach_15_future_research: {
    title: 'Pesquisadora do Amanhã',
    name: 'Rumo aos Sonhos Ainda por Nascer',
    desc: 'Concluiu o evento culminante pós-jogo “Sonhos Ainda por Nascer”.'
  }
});
