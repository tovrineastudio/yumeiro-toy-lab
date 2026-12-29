/* ==========================================================================
   BRAZILIAN PORTUGUESE STORY LOCALIZATION — VER.3.2 WORKSHOP DAILY EVENTS (48 EVENTS)
   16 Full Optional Daily Episodes + 32 Ambient Observation Vignettes
   ========================================================================== */

const ambPtBr = ({title, locationPhase = 'day', line, titiLine}) => ({
  title,
  summary: line,
  albumSummary: line,
  ambientLine: line,
  locationLabel: 'Oficina Estelar · Instante sereno',
  steps: {
    s1: {
      label:
        locationPhase === 'night'
          ? 'Oficina Estelar · Cena noturna'
          : locationPhase === 'evening'
            ? 'Oficina Estelar · Cena ao entardecer'
            : 'Oficina Estelar · Pequeno cotidiano'
    },
    s4: {title, text: line},
    s5: {text: titiLine}
  }
});

export const STORIES_DAILY_PT_BR = {
  // PART A: 16 FULL OPTIONAL WORKSHOP DAILY EPISODES
  daily_ep_01_belljar_dust: {
    title: 'Névoa Estelar na Redoma de Vidro',
    summary: 'Sob o sol do meio-dia, {{focus.name}} observa poeira estelar girar dentro da redoma.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Redoma de Vidro'},
      s4: { text: 'O sol do meio-dia banhou a redoma de vidro, erguendo a areia estelar lá dentro como uma neve mansa. {{focus.name}} encostou perto do vidro seguindo cada rastro minúsculo.' },
      s5: { text: '“Lindo, né, {{focus.name}}? Mesmo sendo pequenina, assim que o sol toca a redoma ela parece um pequeno universo inteiro.”' }
    }
  },
  daily_ep_02_workbench_ink: {
    title: 'De Olho na Pena sobre a Mesa',
    summary: 'Encantado pela ponta balançando da pena da Titi, {{focus.name}} acompanha enquanto ela escreve.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Bancada de Pesquisa'},
      s4: { text: 'A cada linha que Titi escrevia no caderno, a pluma na ponta da pena balançava de leve. Tomando muito cuidado com o tinteiro, {{focus.name}} seguia só o vaivém da pena.' },
      s5: { text: '“Hehe, chama atenção, né? Assim que eu terminar esta página, a gente brinca um pouquinho com uma pena limpa sem tinta.”' }
    }
  },
  daily_ep_03_cushion_afternoon: {
    title: 'Cochilo da Tarde na Almofada de Veludo',
    summary: '{{focus.name}} se enrola feliz em cima da almofada macia de veludo.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Almofada de Veludo'},
      s4: { text: 'Depois de ajeitar o centro da almofada do jeitinho certo, {{focus.name}} virou uma bolinha aconchegante. Uma paz gostosa de tarde tomou conta da oficina.' },
      s5: { text: '“Bons sonhos, {{focus.name}}. Hoje não temos pressa nenhuma, então pode cochilar o quanto quiser.”' }
    }
  },
  daily_ep_04_toyshelf_memory: {
    title: 'Um Oi Quietinho na Estante',
    summary: '{{focus.name}} olha com ternura para os brinquedos adormecidos na estante da oficina.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Estante de Brinquedos'},
      s4: { text: 'Parando diante da estante cheia de pelúcias antigas e lembranças de corda, {{focus.name}} soltou um som suave e gentil, como se cumprimentasse velhos amigos.' },
      s5: { text: '“Estava dando oi para os brinquedos que ainda sonham lá em cima? Tomara que algum dia outro amiguinho acorde para ficar com a gente.”' }
    }
  },
  daily_ep_05_musicbox_evening: {
    title: 'A Caixinha de Música ao Entardecer',
    summary: 'Na luz âmbar da tarde, {{focus.name}} escuta atento o tilintar da caixinha de música.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Caixinha de Música'},
      s4: { text: 'Quando a luz do pôr do sol invadiu a sala e a tampa se abriu, {{focus.name}} sentou bem ao lado balançando de leve no compasso das notas limpas.' },
      s5: { text: '“A caixinha de música sempre soa um pouquinho mais nostálgica ao entardecer do que à tarde. Você também gosta dessa melodia, {{focus.name}}?”' }
    }
  },
  daily_ep_06_window_prism: {
    title: 'Ladrilhos de Vitral em Sete Cores',
    summary: '{{focus.name}} pula brincalhão de um quadrado de luz do vitral para outro no chão.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Vitral'},
      s4: { text: 'Quando desenhos violeta e dourados do vitral se espalharam pelas tábuas do chão, {{focus.name}} pulou com capricho de um quadrado luminoso ao outro sem sair das cores.' },
      s5: { text: '“Parece amarelinha feita de luz do sol! As cores brilhando no seu pelo ficam lindas, {{focus.name}}.”' }
    }
  },
  daily_ep_07_apparatus_hum: {
    title: 'O Murmúrio Manso do Alambique',
    summary: '{{focus.name}} observa gotinhas luminosas subindo e descendo pelos tubos em espiral.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Alambique Arcano'},
      s4: { text: 'Cada vez que uma gota clara de magia subia e descia no tubo de vidro, o olhar de {{focus.name}} acompanhava tudo até soltar um som contente pelo ritmo morno.' },
      s5: { text: '“O alambique está trabalhando direitinho hoje. Talvez seja porque você fez uma vistoria tão caprichada, {{focus.name}}.”' }
    }
  },
  daily_ep_08_crystal_dish_sort: {
    title: 'Caçando Brilhos no Prato de Gemas',
    summary: 'Entre os cacos do prato de gemas, {{focus.name}} escolhe o reflexo mais vivo.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Prato de Gemas'},
      s4: { text: 'Diante do prato cheio de estilhaços coloridos, {{focus.name}} se inclinou para uma gema de brilho suave virando a cabeça para ver os reflexos mudarem.' },
      s5: { text: '“Você achou uma lindíssima! Que esperto perceber como ela brilha de outra cor em cada ângulo.”' }
    }
  },
  daily_ep_09_lantern_night: {
    title: 'Luz de Lanterna e Silêncio Noturno',
    summary: 'Perto da lanterna da noite, {{focus.name}} e Titi encerram o dia em serenidade.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Lanterna Noturna'},
      s4: { text: 'A lanterna estendeu um círculo suave de luz âmbar no chão. {{focus.name}} sentou direitinho na beira da claridade escutando a calma da noite.' },
      s5: { text: '“Obrigada por mais um dia maravilhoso, {{focus.name}}. Quando a lanterna acende, a oficina inteira parece um barquinho acolhedor flutuando nas estrelas.”' }
    }
  },
  daily_ep_10_titi_spot_greet: {
    title: 'Um Oi aos Pés da Titi',
    summary: '{{focus.name}} trota até Titi só para dividir o bom humor do dia.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Perto da Titi'},
      s4: { text: 'Enquanto Titi guardava suas ferramentas, {{focus.name}} trotou bem até o lado dela e olhou para cima com um sonzinho radiante.' },
      s5: { text: '“O que foi, {{focus.name}}? Veio só dar um oi? Isso me deixa tão feliz — obrigada.”' }
    }
  },
  daily_ep_11_evening_tea: {
    title: 'Arrumação da Tarde e um Docinho',
    summary: 'Depois de arrumar tudo ao entardecer, Titi e {{focus.name}} fazem um lanchinho gostoso.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Mesa ao Entardecer'},
      s4: { text: 'Enquanto o pôr do sol pintava a bancada de laranja morno, Titi colocou um pires com balinhas de açúcar na mesa e os olhos de {{focus.name}} brilharam na hora.' },
      s5: { text: '“Fazer uma pausa no fim da tarde é importante, né? Você se esforçou bastante hoje, {{focus.name}}.”' }
    }
  },
  daily_ep_12_night_stargaze: {
    title: 'Vitral sob o Luar',
    summary: 'Sob o vitral banhado de luar, {{focus.name}} descansa na luz azul prateada.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Chão sob o Luar'},
      s4: { text: 'Um desenho azul-índigo profundo, bem diferente do dia, estendeu-se pelo chão. {{focus.name}} sentou bem no centro contemplando calmo o céu noturno.' },
      s5: { text: '“Impressiona como a mesma janela fica diferente de dia e de noite. Com você aqui, {{focus.name}}, a oficina nunca parece solitária depois que escurece.”' }
    }
  },
  daily_ep_13_evening_cushion: {
    title: 'Soneca do Pôr do Sol',
    summary: 'Envolto pela luz macia do entardecer, {{focus.name}} pisca sonolento na almofada.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Almofada ao Entardecer'},
      s4: { text: 'Apoiando o queixo na almofada aquecida pelo sol, {{focus.name}} observava Titi andar pela oficina com olhos sonolentos e tranquilos.' },
      s5: { text: '“Já vai anoitecer. Vamos levar o resto da tarde bem devagarinho.”' }
    }
  },
  daily_ep_14_night_musicbox: {
    title: 'Caixinha de Música das Estrelas',
    summary: 'A melodia noturna da caixinha de música embala {{focus.name}} suavemente rumo aos sonhos.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Caixinha de Música à Noite'},
      s4: { text: 'No compasso lento das engrenagens da caixinha, a respiração de {{focus.name}} ficou serena enquanto as notas macias se dissolviam na noite.' },
      s5: { text: '“Que melodia calma… Quando a música acabar, aposto que você já vai estar dormindo fundo.”' }
    }
  },
  daily_ep_15_day_apparatus_bubble: {
    title: 'A Bolha do Alambique',
    summary: 'Uma bolha luminosa estoura no frasco e dá em {{focus.name}} um sustinho fofo.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Alambique Arcano'},
      s4: { text: 'Com um estalinho suave, uma bolha grande de luz estourou no vidro. {{focus.name}} deu um pulinho — e logo voltou a encarar o frasco pedindo bis.' },
      s5: { text: '“Levou um sustinho? E continuou olhando sem recuar — esse é o meu pequeno pesquisador corajoso!”' }
    }
  },
  daily_ep_16_morning_clean: {
    title: 'Ar da Manhã e Brisa Fresca',
    summary: 'Quando as janelas da oficina se abrem, {{focus.name}} respira a brisa fresca da manhã.',
    locationLabel: 'Oficina Estelar · Cotidiano',
    steps: {
      s1: {label: 'Oficina Estelar · Janela Aberta'},
      s4: { text: 'Quando entrou uma brisa limpa junto com o sol da manhã, {{focus.name}} ergueu o focinho para o alto deixando o vento bagunçar seus pelos.' },
      s5: { text: '“Essa brisa não é uma delícia, {{focus.name}}? Que dia gostoso será que espera pela gente hoje?”' }
    }
  },

  // PART B: 32 AMBIENT SHORT OBSERVATION VIGNETTES
  daily_amb_01: ambPtBr({
    title: 'Reflexos na Redoma',
    locationPhase: 'day',
    line: '{{focus.name}} espia curioso o próprio reflexo cintilando na redoma de vidro.',
    titiLine: '“Hehe, parece até que tem outro amiguinho do outro lado do vidro.”'
  }),
  daily_amb_02: ambPtBr({
    title: 'Ocaso Âmbar na Redoma',
    locationPhase: 'evening',
    line: 'Perto da redoma que acolhe o pôr do sol, {{focus.name}} observa pontinhos dourados flutuando lá dentro.',
    titiLine: '“No fim da tarde a redoma brilha como âmbar morno — acalma tanto.”'
  }),
  daily_amb_03: ambPtBr({
    title: 'Vidro de Areia Estelar',
    locationPhase: 'night',
    line: 'Na oficina à meia-luz, {{focus.name}} chega perto do brilho estelar claro dentro da redoma.',
    titiLine: '“Parece um planetário em miniatura, né, {{focus.name}}?”'
  }),
  daily_amb_04: ambPtBr({
    title: 'Ajudante do Canto do Mapa',
    locationPhase: 'day',
    line: 'Para o mapa aberto não enrolar de novo, {{focus.name}} sentou direitinho bem na pontinha dele.',
    titiLine: '“Obrigada! Você é o peso de papel mais fofo que eu poderia pedir.”'
  }),
  daily_amb_05: ambPtBr({
    title: 'Vistoria do Tinteiro',
    locationPhase: 'evening',
    line: '{{focus.name}} cheirou com cuidado o tinteiro tampado e balançou a cabeça satisfeito.',
    titiLine: '“Conferindo se a tampa ficou bem fechada? Que ajudante atencioso.”'
  }),
  daily_amb_06: ambPtBr({
    title: 'Guardião do Caderno à Noite',
    locationPhase: 'night',
    line: 'Na beira da luz da luminária sobre o caderno de pesquisa, {{focus.name}} cochila em paz.',
    titiLine: '“Já vou guardar tudo num instantinho — bons sonhos.”'
  }),
  daily_amb_07: ambPtBr({
    title: 'Testando a Maciez da Almofada',
    locationPhase: 'day',
    line: '{{focus.name}} amassou de leve a almofada para testar a fofura e se espreguiçou todo feliz.',
    titiLine: '“Parece bem fofinha e confortável mesmo!”'
  }),
  daily_amb_08: ambPtBr({
    title: 'Cantinho da Almofada',
    locationPhase: 'evening',
    line: 'Na ponta aquecida pelo sol da almofada, {{focus.name}} pesca de sono devagarinho.',
    titiLine: '“Você sempre sabe direitinho onde fica o lugar mais quentinho.”'
  }),
  daily_amb_09: ambPtBr({
    title: 'Enroladinho para a Noite',
    locationPhase: 'night',
    line: 'Bem no meio da almofada de veludo, {{focus.name}} dorme enroladinho feito uma bola macia.',
    titiLine: '“Que esta noite te traga os sonhos mais doces.”'
  }),
  daily_amb_10: ambPtBr({
    title: 'Olhando para o Alto da Estante',
    locationPhase: 'day',
    line: '{{focus.name}} olha atento a prateleira de cima dos brinquedos, curioso com o que repousa lá.',
    titiLine: '“Algum dos brinquedos antigos chamou sua atenção?”'
  }),
  daily_amb_11: ambPtBr({
    title: 'Aceno de Passagem na Estante',
    locationPhase: 'evening',
    line: 'Cada vez que passa pela estante de brinquedos, {{focus.name}} abana de leve a cauda ou as asas.',
    titiLine: '“Parece que você está dando oi para velhos amigos lá em cima.”'
  }),
  daily_amb_12: ambPtBr({
    title: 'Vigia Quieto sob a Estante',
    locationPhase: 'night',
    line: 'Sob a estante escura de brinquedos, {{focus.name}} escuta em silêncio a sala calma.',
    titiLine: '“Com você vigiando, todos os brinquedos lá em cima dormem tranquilos também.”'
  }),
  daily_amb_13: ambPtBr({
    title: 'Ritmo da Caixinha de Música',
    locationPhase: 'day',
    line: 'Diante da caixinha de música, {{focus.name}} vira a cabeça suavemente no ritmo do tilintar.',
    titiLine: '“Essa é a sua música favorita?”'
  }),
  daily_amb_14: ambPtBr({
    title: 'Ecos da Tarde numa Nota',
    locationPhase: 'evening',
    line: '{{focus.name}} ficou bem quietinho escutando até o último som da caixinha de música sumir.',
    titiLine: '“Você escuta com tanta atenção, até a última notinha.”'
  }),
  daily_amb_15: ambPtBr({
    title: 'Compasso de Canção de Ninar',
    locationPhase: 'night',
    line: 'Bem ao lado da caixinha de música, {{focus.name}} descansa de olhos fechados e ar sereno.',
    titiLine: '“Como um berço tecido de notas macias.”'
  }),
  daily_amb_16: ambPtBr({
    title: 'Banho de Sol no Vitral',
    locationPhase: 'day',
    line: 'Dentro de uma poça clara de sol do vitral, {{focus.name}} fecha os olhos feliz no calorzinho.',
    titiLine: '“Aposto que agora mesmo você está com cheirinho de sol.”'
  }),
  daily_amb_17: ambPtBr({
    title: 'Vidraça Carmesim',
    locationPhase: 'evening',
    line: 'Na janela tingida pelo pôr do sol, {{focus.name}} observa nuvens deslizando devagar pelo céu.',
    titiLine: '“Dá vontade de ficar olhando o céu da tarde para sempre, né?”'
  }),
  daily_amb_18: ambPtBr({
    title: 'Silhueta ao Luar',
    locationPhase: 'night',
    line: 'Perto da janela banhada de luar azulado, o contorno de {{focus.name}} brilha com uma borda prateada.',
    titiLine: '“Parece até uma página saída direto de um livro de histórias.”'
  }),
  daily_amb_19: ambPtBr({
    title: 'Observação dos Tubos de Vidro',
    locationPhase: 'day',
    line: '{{focus.name}} olha animado as gotinhas de luz subindo pelos tubos do alambique.',
    titiLine: '“Está com toda cara de assistente de pesquisa, {{focus.name}}!”'
  }),
  daily_amb_20: ambPtBr({
    title: 'Calorzinho do Alambique',
    locationPhase: 'evening',
    line: 'Perto do alambique suavemente morno, {{focus.name}} relaxa em sossego.',
    titiLine: '“Na medida certinha de calor aconchegante, né?”'
  }),
  daily_amb_21: ambPtBr({
    title: 'Brilho Suave da Noite',
    locationPhase: 'night',
    line: 'Diante da luz noturna que pulsa devagar no aparelho, {{focus.name}} faz companhia em silêncio.',
    titiLine: '“Mais calmo que um relógio — parece o coração sereno da oficina.”'
  }),
  daily_amb_22: ambPtBr({
    title: 'Conferindo o Brilho dos Cristais',
    locationPhase: 'day',
    line: '{{focus.name}} persegue brincando os pontinhos de luz que saltam das gemas no prato.',
    titiLine: '“Olha esses brilhozinhos dançando no teto!”'
  }),
  daily_amb_23: ambPtBr({
    title: 'Pôr do Sol no Prato de Gemas',
    locationPhase: 'evening',
    line: 'Diante do prato de gemas dourado pelo ocaso, {{focus.name}} olha encantado em silêncio.',
    titiLine: '“Parece um baú de tesouro em miniatura.”'
  }),
  daily_amb_24: ambPtBr({
    title: 'Um Prato Cheio de Estrelas',
    locationPhase: 'night',
    line: '{{focus.name}} olha com calma o prato de gemas cheio de reflexos suaves do luar.',
    titiLine: '“Os cristais brilham bem mais macios à noite, né?”'
  }),
  daily_amb_25: ambPtBr({
    title: 'Olhando a Lanterna Apagada',
    locationPhase: 'day',
    line: '{{focus.name}} observa a lanterna apagada de dia como se perguntasse quando a luz volta.',
    titiLine: '“A gente acende de novo assim que a tarde chegar.”'
  }),
  daily_amb_26: ambPtBr({
    title: 'O Instante da Lanterna',
    locationPhase: 'evening',
    line: 'Assim que a chama da lanterna acendeu, {{focus.name}} deu um pulinho feliz.',
    titiLine: '“Esse primeiro brilho é sempre o momento mais gostoso do dia.”'
  }),
  daily_amb_27: ambPtBr({
    title: 'Dentro do Círculo de Luz',
    locationPhase: 'night',
    line: 'Dentro da roda de luz da lanterna noturna, {{focus.name}} se ajeita calmo e bem à vontade.',
    titiLine: '“Descanse bem hoje à noite, {{focus.name}}.”'
  }),
  daily_amb_28: ambPtBr({
    title: 'Uma Volta aos Pés da Titi',
    locationPhase: 'day',
    line: '{{focus.name}} deu uma volta alegre em torno dos pés da Titi com um cumprimento animado.',
    titiLine: '“Bom dia! Hoje você está cheio de disposição.”'
  }),
  daily_amb_29: ambPtBr({
    title: 'Oi de Fim de Tarde',
    locationPhase: 'evening',
    line: 'Quando o entardecer chegou, {{focus.name}} trotou até Titi e olhou com doçura para o rosto dela.',
    titiLine: '“Hoje foi cheio de pequenos momentos bonitos, né, {{focus.name}}?”'
  }),
  daily_amb_30: ambPtBr({
    title: 'Encostão de Boa Noite',
    locationPhase: 'night',
    line: '{{focus.name}} roçou de leve na barra do casaco da Titi antes de ir para a sua caminha.',
    titiLine: '“Boa noite. Até amanhã.”'
  }),
  daily_amb_31: ambPtBr({
    title: 'Poeirinhas no Raio de Sol',
    locationPhase: 'day',
    line: '{{focus.name}} olha maravilhado os pontinhos flutuando no sol como se fossem poeira estelar.',
    titiLine: '“Até uma sala conhecida parece mágica quando a luz bate desse jeito.”'
  }),
  daily_amb_32: ambPtBr({
    title: 'Uma Grande Espreguiçada',
    locationPhase: 'day',
    line: 'Perto da almofada, {{focus.name}} dá uma espreguiçada bem comprida e gostosa.',
    titiLine: '“Que espreguiçada boa! Fico tão feliz que você se sinta em casa na oficina.”'
  })
};
