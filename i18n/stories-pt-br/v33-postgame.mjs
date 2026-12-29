/* ==========================================================================
   BRAZILIAN PORTUGUESE STORY LOCALIZATION — VER.3.3 POST-GAME STORY (ARCS 1–6 — 20 EVENTS)
   ========================================================================== */

export const STORIES_POSTGAME_PT_BR = {
  /* ------------------------------------------------------------------------
     Arc 1: A New Morning at the Workshop (pg_arc1 — 3 events)
     ------------------------------------------------------------------------ */
  pg_01_01_new_morning: {
    title: 'Uma Nova Manhã',
    locationLabel: 'Oficina Estelar · Uma Nova Manhã',
    summary: 'Na Oficina Estelar após o retorno do Ciclo dos Sonhos, Titi saúda uma manhã serena além do fim de sua missão.',
    steps: {
      pg1_1_1: {
        bgLabel: 'Oficina Estelar',
        text: 'Desde que a luz dos sonhos voltou a circular pelas seis regiões, os raios da manhã que entravam pela janela da Oficina Estelar traziam um tom mais suave e quentinho.'
      },
      pg1_1_2: {
        text: '“Bom dia, {{leader.name}}… O ar não parece mais leve do que o normal hoje?”'
      },
      pg1_1_3: {
        text: 'Sobre a bancada, {{leader.name}} mexeu contente as orelhas e as asas, aproximando o focinho das partículas pálidas de Yumel que entravam flutuando lá de fora.'
      },
      pg1_1_4: {
        text: '“Quando terminamos de restaurar todos os lugares, da Floresta Estrela-Doce ao Parque, uma partezinha de mim se perguntou se o meu trabalho aqui tinha acabado.”'
      },
      pg1_1_5: {
        text: '“Mas não era nada disso! Todo mundo continua se espreguiçando, inventando novas brincadeiras e vivendo bem aqui — e o próprio mundo está respirando em um ritmo novinho hoje.”'
      },
      pg1_1_6: {
        text: 'A manhã seguinte a uma grande missão não era um fim, mas um começo tranquilo. Repousando no canto da mesa havia um diário de pesquisa novinho, ainda fechado.'
      }
    }
  },

  pg_01_02_blank_research_page: {
    title: 'Uma Página de Pesquisa em Branco',
    locationLabel: 'Oficina Estelar · Mesa de Pesquisa',
    summary: 'Titi abre uma página em branco impecável, iniciando estudos nascidos não do dever, mas da própria curiosidade.',
    steps: {
      pg1_2_1: {
        text: 'Ao lado de seu caderno bem gasto, Titi abriu um volume novo encadernado em couro — folhas de pergaminho em branco que ainda não tinham recebido uma única gota de tinta.'
      },
      pg1_2_2: {
        text: '“Até agora, eu estava sempre correndo atrás de um objetivo urgente — ‘preciso restaurar os sonhos parados’ ou ‘preciso seguir os registros da vovó’.”'
      },
      pg1_2_3: {
        text: '“De hoje em diante, ninguém está me apressando para escrever nada. Tudo o que me fizer perguntar ‘por quê?’ ou ‘quero saber mais!’ — posso registrar com as minhas próprias palavras.”'
      },
      pg1_2_4: {
        text: 'Segurando a pena sobre o pergaminho, Titi pensou no desejo que queria colocar na primeira linha.',
        options: {
          wonder: 'Quero descobrir todos os pequenos encantos nos meus companheiros',
          world: 'Quero acompanhar como o nosso mundo restaurado continua crescendo'
        }
      },
      pg1_2_br_a: {
        text: '“Sim! Cada pequeno hábito e sentimento que torna {{leader.name}} e todos os outros sutilmente únicos — vamos valorizar e registrar cada pequena descoberta uma a uma.”'
      },
      pg1_2_br_b: {
        text: '“Sim! Observar como as seis regiões despertas e as vidas dentro delas ressoam umas com as outras — quero testemunhar isso com os meus próprios olhos.”'
      },
      pg1_2_5: {
        title: 'Linha Inicial do Novo Diário de Pesquisa',
        text: '“Estudos de Convivência: Novo Capítulo — Um registro de novas perguntas descobertas ao lado dos meus companheiros, além dos sonhos que herdei.”'
      }
    }
  },

  pg_01_03_small_question: {
    title: 'A Partir de Uma Pequena Pergunta',
    locationLabel: 'Oficina Estelar',
    summary: 'Três novos caminhos de descoberta se abrem no diário: Estudos Avançados, o Guia de Fenômenos Mágicos e a Observação Livre.',
    steps: {
      pg1_3_1: {
        text: '“Já que estamos começando uma nova fase, gostaria de organizar nossas próximas observações em seis campos bem claros.”'
      },
      pg1_3_2: {
        text: '“Vida e Individualidade, Dons e Ressonância, Amizade e Convivência, Regiões e Ecossistemas, Sonhos e Memória, e o Ciclo dos Sonhos — seis portas para explorar no nosso ritmo!”'
      },
      pg1_3_3: {
        text: 'Titi também reservou páginas para o Guia de Fenômenos Mágicos — para anotar os prodígios cintilantes que surgem na oficina e nas regiões — além de margens de Observação Livre para descobertas espontâneas.'
      },
      pg1_3_4: {
        text: '“Não há pressa nenhuma. Caminhando com {{leader.name}} e todos os outros, reparando nos detalhes e comparando anotações — podemos organizar nossas descobertas quando quisermos em Estudos Avançados no Diário de Pesquisa!”'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Arc 2: Continuing the Inherited Research (pg_arc2 — 3 events)
     ------------------------------------------------------------------------ */
  pg_02_01_grandmothers_margin: {
    title: 'Margens Deixadas pela Vovó',
    locationLabel: 'Oficina Estelar · Prateleira de Arquivos',
    summary: 'Relendo os cadernos antigos de Celestia, Titi percebe margens em branco deixadas de propósito no final de cada capítulo.',
    steps: {
      pg2_1_1: {
        text: 'Enquanto planejava seus novos estudos, Titi tirou com cuidado os antigos volumes de pesquisa de Celestia da prateleira e começou a folheá-los de novo.'
      },
      pg2_1_2: {
        text: '“Ué… Eu nunca tinha reparado quando li antes, mas a vovó deixou um espacinho em branco bem no final de cada capítulo.”'
      },
      pg2_1_3: {
        speaker: 'Das Notas Antigas de Celestia',
        title: 'Arquivos de Preservação · Nota Final na Margem',
        text: '“A preservação é apenas um abrigo para proteger a vida e a memória durante uma tempestade. Quando os sonhos voltarem a circular, alguém que enxergue os seres vivos com olhos mais frescos que os meus certamente escreverá as páginas seguintes.”'
      },
      pg2_1_4: {
        text: '“Então era por isso… A vovó nunca achou que os cadernos dela fossem a palavra final.”'
      },
      pg2_1_5: {
        text: 'O que Celestia havia deixado para trás não era uma resposta fechada, mas margens abertas convidando uma futura pesquisadora a olhar de novo com os próprios olhos.'
      }
    }
  },

  pg_02_02_questions_not_answers: {
    title: 'Perguntas, Não Respostas',
    locationLabel: 'Oficina Estelar · Mesa Noturna',
    summary: 'Relendo as anotações da avó como hipóteses, Titi decide herdar perguntas em vez de respostas prontas.',
    steps: {
      pg2_2_1: {
        bgLabel: 'Oficina Estelar · Noite',
        text: 'Sob a luz suave do abajur, Titi colocou os registros antigos de Celestia lado a lado com suas próprias primeiras anotações de estudo avançado.'
      },
      pg2_2_2: {
        text: '“Ei, {{leader.name}}… Na época da vovó, os sonhos estavam escapando, então ‘como mantê-los seguros’ precisava vir primeiro.”'
      },
      pg2_2_3: {
        text: '“Por isso, só copiar as conclusões antigas dela não basta para a Yumelia de hoje. Quero ler as anotações dela como hipóteses queridas e testá-las de novo ao lado dos meus companheiros.”'
      },
      pg2_2_4: {
        text: '“Mesmo que a gente encontre resultados diferentes agora, isso não quer dizer que a vovó estava errada — quer dizer que o mundo realmente seguiu em frente.”'
      },
      pg2_2_5: {
        text: 'Sobre a mesa, {{leader.name}} soltou um tilintar suave como quem concorda de leve. Herdar uma pesquisa não era repetir o passado; era acolher a pergunta nas próprias mãos.'
      }
    }
  },

  pg_02_03_my_observation_log: {
    title: 'Meu Próprio Caderno de Observações',
    locationLabel: 'Oficina Estelar',
    summary: 'Depois de reunir vários estudos avançados, Titi encontra sua própria voz como pesquisadora ao lado da avó.',
    steps: {
      pg2_3_1: {
        text: 'Após diversos estudos avançados, o novo diário de Titi havia ficado agradavelmente encorpado com marcadores, pequenos esboços e tiras de pergaminho encaixadas entre as páginas.'
      },
      pg2_3_2: {
        text: '“Olha, {{leader.name}}! Quando eu alinho ‘o que observei’, ‘o que se destacou ao comparar’ e ‘o que ainda é um mistério’, novas perguntas continuam borbulhando sem parar!”'
      },
      pg2_3_3: {
        text: '“A letra da vovó era sempre calma e retinha, enquanto o meu caderno está cheio de patinhas e pequenos desvios… Mesmo assim, talvez seja exatamente isso que faz dele a minha pesquisa.”'
      },
      pg2_3_4: {
        text: 'Sem perseguir a sombra de outra pessoa, mas reunindo registros sinceros caminhados lado a lado com seus companheiros — essa confiança virou o vento que a levou de volta às seis regiões.'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Arc 3: Revisiting the Six Turning Dreams (pg_arc3 — 6 events)
     ------------------------------------------------------------------------ */
  pg_03_01_sugar_flowers_again: {
    title: 'Flores-de-Açúcar Desabrochando Outra Vez',
    locationLabel: 'Floresta Estrela-Doce · Fonte Flor-de-Açúcar',
    summary: 'Revisitando a Floresta Estrela-Doce restaurada, Titi confirma que o nascimento e o crescimento dos sonhos prosperam novamente.',
    steps: {
      pg3_1_1: {
        bgLabel: 'Floresta Estrela-Doce',
        text: 'Voltando à Floresta Estrela-Doce, Titi encontrou as flores-de-açúcar antes caídas balançando com vigor, embalando gotinhas de luz como orvalho matinal em cada pétala.'
      },
      pg3_1_2: {
        text: '“Nossa… A floresta inteira tem um cheiro totalmente diferente da nossa primeira visita! Não só doce — fresco e vivo, como brotos novinhos!”'
      },
      pg3_1_3: {
        text: 'Quando {{leader.name}} parou na beira da fonte, pequenas bolhas de luz subiram da água límpida e se fundiram suavemente às flores que balançavam.'
      },
      pg3_1_4: {
        text: '“Este realmente é o lugar onde os sonhos nascem e crescem. Não são só as mesmas flores abrindo de novo — cores novinhas estão brotando todos os dias. Vamos anotar isso com cuidado!”'
      },
      pg3_1_5: {
        title: 'Nota de Campo Regional · Floresta Estrela-Doce',
        text: 'Papel: Nascimento e Crescimento dos Sonhos. A Fonte Flor-de-Açúcar restaurada jorra Yumel de forma constante, nutrindo tanto a flora da mata quanto os Toymel silvestres.'
      }
    }
  },

  pg_03_02_what_rainbow_carries: {
    title: 'O Que o Arco-Íris Carrega',
    locationLabel: 'Mar de Nuvens Algodão · Tear do Arco-Íris',
    summary: 'Revisitando o Mar de Nuvens Algodão, Titi observa os ventos e arco-íris levando e partilhando sonhos por Yumelia.',
    steps: {
      pg3_2_1: {
        bgLabel: 'Mar de Nuvens Algodão',
        text: 'Pelo céu do Mar de Nuvens Algodão estendiam-se arcos luminosos de arco-íris, ligando com suavidade as ilhas de nuvens flutuantes entre si.'
      },
      pg3_2_2: {
        text: '“Quando o Tear do Arco-Íris estava parado, o céu inteiro adiante parecia tão silencioso… Agora parece que o próprio vento carrega fitas coloridas!”'
      },
      pg3_2_3: {
        text: 'Enquanto {{leader.name}} fechava os olhos de leve apreciando a brisa, faixas suaves de luz vindas da floresta se ramificavam com graça pelo Mar de Nuvens, seguindo rumo a picos e lagos distantes.'
      },
      pg3_2_4: {
        text: '“Não acumular num só lugar, mas partilhar onde quer que faça falta — essa é a vocação deste céu. Como uma ponte gentil levando um sonho adiante até alguém lá longe.”'
      },
      pg3_2_5: {
        title: 'Nota de Campo Regional · Mar de Nuvens Algodão',
        text: 'Papel: Transporte e Distribuição dos Sonhos. As correntes de ar que irradiam do Tear do Arco-Íris entregam Yumel com equilíbrio por todas as regiões de Yumelia.'
      }
    }
  },

  pg_03_03_crystals_holding_light: {
    title: 'Cristais Embalando a Luz',
    locationLabel: 'Gruta das Gemas · Pilar de Cristal',
    summary: 'Revisitando a Gruta das Gemas, Titi testemunha a guarda e a liberação gentil funcionando em harmonia tranquila.',
    steps: {
      pg3_3_1: {
        bgLabel: 'Gruta das Gemas',
        text: 'O pilar de cristal que antes permanecia congelado em silêncio agora respirava mansinho — absorvendo a luz excedente e devolvendo um brilho constante pelas profundezas da gruta.'
      },
      pg3_3_2: {
        text: '“Quando li as anotações de preservação da vovó aqui pela primeira vez, lembro de me preocupar se ‘guardar’ e ‘trancar’ eram a mesma coisa.”'
      },
      pg3_3_3: {
        text: 'Quando {{leader.name}} se inclinou perto do pilar facetado, uma luz pálida pulsou dentro da pedra límpida e respondeu com um pequeno tilintar cristalino.'
      },
      pg3_3_4: {
        text: '“Os cristais hoje contam uma história diferente. Guardam memórias queridas em segurança sem quebrá-las, mas partilham sua luz sempre que o mundo precisa. Proteger e deixar fluir podem mesmo viver lado a lado.”'
      },
      pg3_3_5: {
        title: 'Nota de Campo Regional · Gruta das Gemas',
        text: 'Papel: Guarda e Liberação Gentil. Os aglomerados de cristal acolhem o excesso de Yumel e o liberam aos poucos nas horas calmas ou onde a energia diminui.'
      }
    }
  },

  pg_03_04_overlapping_songs: {
    title: 'Canções que se Sobrepõem',
    locationLabel: 'Lago Soda das Sereias · Palco Concha',
    summary: 'Revisitando o Lago Soda das Sereias, Titi ouve vozes e dons diferentes tecendo uma rica harmonia.',
    steps: {
      pg3_4_1: {
        bgLabel: 'Lago Soda das Sereias',
        text: 'Finas bolhas de soda subiam sem cessar da água límpida, enquanto melodias suaves se sobrepunham como ondas brilhantes ao redor do Palco Concha.'
      },
      pg3_4_2: {
        text: '“Escuta com atenção, {{leader.name}}! Não é uma canção só — a água, a brisa, o chamado dos companheiros silvestres… Cada voz tem um tom diferente, e nenhuma destoa!”'
      },
      pg3_4_3: {
        text: 'Quando {{leader.name}} somou uma nota baixinha própria, as ondas faiscaram por um instante em dourado, mesclando-se sem esforço a um tilintar em resposta vindo de trás de pedras distantes.'
      },
      pg3_4_4: {
        text: '“Ninguém precisa ser igual. Atributos diferentes, talentos diferentes, corações diferentes — justamente porque somos diferentes, o encontro cria um acorde novinho.”'
      },
      pg3_4_5: {
        title: 'Nota de Campo Regional · Lago Soda das Sereias',
        text: 'Papel: Ressonância e Diversidade. Correntes distintas de Yumel e vozes vivas se sobrepõem sem conflito, tecendo juntas uma harmonia mais rica.'
      }
    }
  },

  pg_03_05_dreams_from_memory: {
    title: 'Sonhos Nascidos da Memória',
    locationLabel: 'Jardim Coelho Lunar · Relógio Lunar',
    summary: 'Revisitando o Jardim Coelho Lunar, Titi vê como a memória abençoa o futuro em vez de prendê-lo ao passado.',
    steps: {
      pg3_5_1: {
        bgLabel: 'Jardim Coelho Lunar',
        text: 'Ao redor do Relógio Lunar que batia firme, flores-da-lua pálidas abriram suas pétalas, preenchendo o jardim com uma luz prateada e tranquila.'
      },
      pg3_5_2: {
        text: '“Ainda lembro como o meu peito apertou na noite em que ouvi o Eco de Sonho da vovó bem aqui.”'
      },
      pg3_5_3: {
        text: '“Mas vendo o Relógio Lunar continuar girando agora, eu finalmente entendi. As memórias não são correntes puxando a gente para trás, para o passado.”'
      },
      pg3_5_4: {
        text: 'Perto das patinhas de {{leader.name}}, um botão novo se erguia devagar ao lado de uma pétala antiga caída — o solo tocado pelo luar passado nutrindo em silêncio a flor da próxima estação.'
      },
      pg3_5_5: {
        text: '“Porque alguém guardou uma memória com carinho, um sonho novinho pode criar raízes bem acima dela… Vovó, eu realmente recebi o que você deixou.”'
      },
      pg3_5_6: {
        title: 'Nota de Campo Regional · Jardim Coelho Lunar',
        text: 'Papel: Memória e Herança. Sob o Relógio Lunar em movimento, as memórias passadas servem não como imobilidade, mas como solo fértil de onde brotam os sonhos do amanhã.'
      }
    }
  },

  pg_03_06_turning_mainspring: {
    title: 'A Mola que Nunca Para de Girar',
    locationLabel: 'Parque dos Sonhos Esquecidos · Grande Mola dos Sonhos',
    summary: 'Revisitando o Parque dos Sonhos Esquecidos, Titi testemunha a integração e renovação que unem as seis regiões.',
    steps: {
      pg3_6_1: {
        bgLabel: 'Parque dos Sonhos Esquecidos',
        text: 'As lanternas da roda-gigante traçavam arcos lentos pelo céu noturno, enquanto a valsa suave do carrossel acompanhava o pulsar constante da Grande Mola dos Sonhos.'
      },
      pg3_6_2: {
        text: '“Ela realmente continua girando! Ninguém precisa mais dar corda à força — a luz das seis regiões se apoia mutuamente e mantém a mola em movimento sozinha.”'
      },
      pg3_6_3: {
        text: 'Pelas engrenagens girando fluíam o brilho doce da floresta, o arco-íris do Mar de Nuvens, a radiância da gruta, a melodia do lago e o luar do jardim — fundindo-se perfeitamente em uma só corrente luminosa.'
      },
      pg3_6_4: {
        text: '“Este lugar chamado ‘esquecido’ não é mais um fim — é uma parada para novos começos. Vamos registrar fielmente este ciclo vivo no nosso livro!”'
      },
      pg3_6_5: {
        title: 'Nota de Campo Regional · Parque dos Sonhos Esquecidos',
        text: 'Papel: Integração e Renovação. Correntes distintas de sonhos das cinco regiões se unem na Grande Mola dos Sonhos e retornam ao mundo, completando o ciclo vivo de Yumelia.'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Arc 4: Small Lives, Great Discoveries (pg_arc4 — 3 events)
     ------------------------------------------------------------------------ */
  pg_04_01_nameless_individuality: {
    title: 'Individualidade Além de Qualquer Rótulo',
    locationLabel: 'Oficina Estelar · Bancada de Observação',
    summary: 'Titi reflete sobre como os hábitos e a trajetória de cada Toymel vão muito além de qualquer ficha de enciclopédia.',
    steps: {
      pg4_1_1: {
        bgLabel: 'Oficina Estelar',
        text: 'Enquanto escrevia notas para Vida e Individualidade, Titi parou com a caneta suspensa no ar, observando seus companheiros circularem livres pela oficina.'
      },
      pg4_1_same_species: {
        text: '“Hehe, não é incrível? Mesmo companheiros listados exatamente sob a mesma espécie no Grimório têm cantinhos favoritos e manias completamente diferentes!”'
      },
      pg4_1_same_2: {
        text: 'Embora compartilhassem o mesmo formato de orelhas ou asas, os caminhos que haviam percorrido e as horas vividas haviam moldado cada um em um indivíduo inconfundível.'
      },
      pg4_1_distinct_individuals: {
        text: '“O Grimório lista traços e atributos da espécie, mas olhando para {{leader.name}}, sinto que aquelas notas mal capturam metade de quem você realmente é.”'
      },
      pg4_1_dist_2: {
        text: 'Todos os {{petCount}} companheiros que dividiam a Oficina Estelar hoje carregavam seus próprios pequenos hábitos e histórias, fosse qual fosse a espécie.'
      },
      pg4_1_common: {
        text: '“O nome de uma espécie é só a porta de entrada. O que realmente importa é olhar para o companheiro bem na sua frente — rindo, cochilando e vivendo hoje.”'
      },
      pg4_1_end_note: {
        title: 'Nota de Observação · Vida e Individualidade',
        text: 'Nenhum Toymel cabe por inteiro em uma ficha de catálogo. O dia em que despertou, o cuidado recebido e os cantos de que passa a gostar cultivam uma individualidade sem cópia.'
      }
    }
  },

  pg_04_02_light_beyond_one: {
    title: 'Luz Além de Uma Só Força',
    locationLabel: 'Oficina Estelar · Mesa de Afinação',
    summary: 'Titi aprofunda seu entendimento sobre a ressonância — como dons complementares se harmonizam entre si e com a natureza.',
    steps: {
      pg4_2_1: {
        text: 'Espalhando suas notas de Dons e Ressonância, Titi deslizou o dedo pelos registros de cada talento que seus companheiros haviam partilhado nas expedições.'
      },
      pg4_2_2: {
        text: '“Voo, Nado, Luz, Canto, Força, Arcano… Cada talento é maravilhoso por si só. O dom de {{leader.skill}} de {{leader.name}} já nos ajudou mais vezes do que consigo contar!”'
      },
      pg4_2_3: {
        text: '“Mas nas nossas jornadas notei algo ainda mais bonito: quando um talento abre um caminho e um companheiro com um dom diferente caminha ao lado, a luz e o ar ao redor respondem com ainda mais calor.”'
      },
      pg4_2_4: {
        text: 'Não era apenas suprir o que faltava ao outro — uma nova ressonância despertava somente quando naturezas diferentes se encontravam. Era a prova viva da harmonia vislumbrada pela primeira vez no Lago Soda das Sereias.'
      },
      pg4_2_5: {
        text: '“Não ‘qual dom é o mais forte’, e sim ‘como podemos caminhar lado a lado para ressoar com o mundo?’ Essa é uma das verdadeiras respostas que eu queria encontrar na minha pesquisa!”'
      }
    }
  },

  pg_04_03_living_together: {
    title: 'O Que Significa Dividir um Lar',
    locationLabel: 'Oficina Estelar · Entardecer',
    summary: 'Olhando além de pesquisadora e objeto de estudo, Titi valoriza o aconchego calmo de companheiros que dividem a Oficina Estelar como lar.',
    steps: {
      pg4_3_1: {
        bgLabel: 'Oficina Estelar · Reunião ao Entardecer',
        text: 'Luminárias quentinhas se acenderam pela Oficina Estelar após uma expedição. Acomodados em bancos e almofadas, os companheiros relaxavam cada um do seu jeito aconchegante.'
      },
      pg4_3_sim_friends: {
        text: '“Olha — {{friendPair.a.name}} e {{friendPair.b.name}} estão enroscadinhos descansando juntos tão naturalmente… sem eu nunca pedir.”'
      },
      pg4_3_sim_2: {
        text: 'Sem uma única palavra, acertavam o passo um do outro, respeitavam o espaço alheio e dividiam os cantos onde se sentiam mais seguros.'
      },
      pg4_3_party_bond: {
        text: '“Seja recuperando o fôlego no meio de uma expedição ou se espreguiçando de volta à oficina, ter {{partyNames}} por perto sempre aquece o quarto inteiro.”'
      },
      pg4_3_party_2: {
        text: 'Caminhar juntos, partilhar os mesmos horizontes, voltar sob o mesmo teto — essas repetições tranquilas construíam uma confiança mais funda do que qualquer palavra.'
      },
      pg4_3_common: {
        text: '“Aqui não é só um laboratório para estudar os Toymel, não é? É o nosso lar — um lugar para viver lado a lado e receber o amanhã juntos.”'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Arc 5: When Memories Become Dreams (pg_arc5 — 3 events)
     ------------------------------------------------------------------------ */
  pg_05_01_first_page: {
    title: 'A Primeira Página de Todas',
    locationLabel: 'Oficina Estelar · Álbum de Memórias',
    summary: 'Abrindo a primeira página do Álbum de Memórias, Titi recorda o dia em que a vida despertou pela primeira vez em um brinquedo adormecido.',
    steps: {
      pg5_1_1: {
        text: 'Para organizar suas notas de Sonhos e Memória, Titi abriu delicadamente o Álbum de Memórias sobre a mesa bem na primeira página.'
      },
      pg5_1_verified: {
        text: '“Aquele primeiro dia, no instante em que {{starter.name}} acordou na Oficina Estelar… Sentir aquela batidinha minúscula nas minhas mãos foi o que me deu coragem para caminhar por toda Yumelia.”'
      },
      pg5_1_common_fallback: {
        text: '“Aquele primeiro dia, no instante em que o meu primeiro companheiro acordou na Oficina Estelar… Sentir aquela batidinha minúscula nas minhas mãos foi o que me deu coragem para caminhar por toda Yumelia.”'
      },
      pg5_1_after: {
        text: '“Folheando as páginas para trás, os começos são sempre tão pequenos e gentis. Consertar um único brinquedo com cuidado, aproximar a mão do seu Núcleo de Sonho — tudo começou daquele passo tranquilo.”'
      },
      pg5_1_end_nar: {
        text: 'Sem desbotar com o tempo, aquela página inicial ainda lançava uma luz suave sobre as raízes de cada encontro que viera depois.'
      }
    }
  },

  pg_05_02_changing_form_continuing_memory: {
    title: 'Formas que Mudam, Memórias Intactas',
    locationLabel: 'Oficina Estelar · Álbum de Memórias',
    summary: 'Seja no crescimento diário tranquilo ou na evolução radiante, Titi confirma que as memórias vividas permanecem sem se partir.',
    steps: {
      pg5_2_1: {
        text: 'Virando página após página do álbum, Titi acompanhou trilhas de expedições, dias tranquilos de cuidado e todas as pequenas maneiras pelas quais seus companheiros haviam crescido.'
      },
      pg5_2_transformed: {
        text: '“Mesmo quando um companheiro ganha uma nova forma ou assume um jeito novinho de sonhar — cada dia que passamos antes, cada nome que chamamos, cada céu que dividimos continua bem ali, intacto.”'
      },
      pg5_2_steady_growth: {
        text: '“Mesmo sem mudanças chamativas, ver {{leader.name}} e todo mundo ficarem um pouquinho mais firmes a cada dia está escrito com fidelidade em todas as páginas deste álbum.”'
      },
      pg5_2_common: {
        text: '“Não congelar o passado para protegê-lo, mas levar nossas memórias adiante continuando livres para crescer — essa é a verdadeira força de um sonho vivo.”'
      },
      pg5_2_note: {
        title: 'Nota de Observação · Sonhos e Memória',
        text: 'A memória não resiste à mudança. Mesmo quando formas e rotinas evoluem, a experiência acumulada continua respirando aquecida dentro de cada novo dia.'
      }
    }
  },

  pg_05_03_blank_pages_ahead: {
    title: 'Páginas em Branco Ainda Adiante',
    locationLabel: 'Oficina Estelar · Assento da Janela',
    summary: 'Olhando para as muitas páginas em branco restantes no álbum, Titi acolhe a alegria das memórias que ainda virão.',
    steps: {
      pg5_3_1: {
        bgLabel: 'Oficina Estelar · Noite Estrelada',
        text: 'Junto à janela estrelada, Titi deslizou as pontas dos dedos pelas páginas em branco impecáveis que aguardavam depois do registro mais recente do Álbum de Memórias.'
      },
      pg5_3_2: {
        text: '“Nós já caminhamos tanto, e ainda existem tantas páginas em branco esperando no final do álbum.”'
      },
      pg5_3_3: {
        text: '“Antes eu sentia um apertozinho quando via espaço vazio, com medo de ter esquecido algo. Agora não — estas páginas em branco estão reservadas para companheiros que ainda não conhecemos e memórias que vão florescer amanhã.”'
      },
      pg5_3_4: {
        text: 'Um coração que valorizava as memórias passadas e um coração animado com as páginas vazias adiante — quando ambos se uniram, os estudos de Titi estavam prontos para dar seu primeiro grande fruto.'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Arc 6: My Dream Research (pg_arc6 — 2 culmination events)
     ------------------------------------------------------------------------ */
  pg_06_01_little_symbiosis_monograph: {
    title: 'Pequeno Tratado de Convivência',
    locationLabel: 'Oficina Estelar · Mesa de Pesquisa',
    summary: 'Unindo observações dos seis campos a Um Novo Ciclo dos Sonhos, Titi encaderna sua primeira obra, Pequeno Tratado de Convivência.',
    steps: {
      pg6_1_1: {
        bgLabel: 'Oficina Estelar',
        text: 'Na manhã em que as observações dos seis campos e seu estudo culminante, Um Novo Ciclo dos Sonhos, ficaram completos, Titi passou uma fita pelos pergaminhos reunidos e encadernou seu primeiro livro.'
      },
      pg6_1_2: {
        text: '“Está pronto…! Pequeno Tratado de Convivência — Volume Um. Escrito junto com {{partyNames}} e todo mundo na oficina — o meu primeiro livro de pesquisa!”'
      },
      pg6_1_3: {
        text: 'Entre suas capas, individualidade viva, talentos em ressonância, aconchego do dia a dia, os papéis das seis regiões, memória intacta e o Ciclo dos Sonhos renovado foram tecidos nas palavras sinceras de Titi.'
      },
      pg6_1_4: {
        title: 'Prefácio · Pequeno Tratado de Convivência',
        text: '“Sonhos não existem para ficar trancados por um único guardião; eles circulam quando vidas e terras diversas se aproximam, ressoam e levam a memória adiante. O que segue é o registro desse começo, testemunhado ao lado dos meus companheiros. — Titi Merlette”'
      },
      pg6_1_5: {
        text: '“Vamos colocá-lo bem ao lado dos arquivos de preservação da vovó. Agora finalmente sinto que escrevi a verdadeira continuação da pesquisa que ela deixou — com as minhas próprias mãos.”'
      }
    }
  },

  pg_06_02_dreams_yet_to_be_born: {
    title: 'Sonhos que Ainda Vão Nascer',
    locationLabel: 'Oficina Estelar · Janela da Manhã',
    summary: 'Guardando o Pequeno Tratado de Convivência ao lado dos arquivos de Celestia, Titi e seus companheiros seguem serenos para dias livres de descobertas.',
    steps: {
      pg6_2_1: {
        bgLabel: 'Oficina Estelar · Sonhos que Ainda Vão Nascer',
        text: 'A luz macia do sol matinal atravessou a janela iluminando dois volumes lado a lado na estante: os Arquivos de Preservação de Celestia e o Pequeno Tratado de Convivência de Titi.'
      },
      pg6_2_2: {
        text: '“Sabe por que eu escrevi ‘Volume Um’ na capa, {{leader.name}}? Porque eu nunca quis que esta fosse a página final.”'
      },
      pg6_2_3: {
        text: '“Toymel que ainda não conhecemos, fenômenos mágicos que nunca vimos, paisagens conhecidas vestindo rostos novos ao entardecer ou à noite — Yumelia ainda guarda tantas maravilhas.”'
      },
      pg6_2_4: {
        text: 'Apoiando os dedos com suavidade na Chave Coração Mágica, Titi virou um sorriso caloroso para seus companheiros.',
        options: {
          observe_more: 'Vamos continuar observando cada nova maravilha com nossos companheiros',
          live_warmly: 'Vamos continuar tecendo dias calmos e alegres aqui nesta oficina'
        }
      },
      pg6_2_br_a: {
        text: '“Sim! Enquanto a curiosidade não secar, nossas jornadas e nossos estudos vão seguir para sempre. Mal posso esperar para ver o que vamos descobrir depois!”'
      },
      pg6_2_br_b: {
        text: '“Sim! Sem pressa, sem corrida — cada dia calmo que passamos sorrindo juntos aqui já é o sonho mais doce de todos.”'
      },
      pg6_2_5: {
        text: 'Além da porta da oficina, a ampla Yumelia se estendia luminosa sob o ciclo giratório dos seis sonhos. O sonho que Titi herdara florescera em um sonho só seu, acolhendo em paz cada novo sonho que ainda vai nascer.'
      },
      pg6_2_6: {
        text: '“Vamos, {{leader.name}} — vamos sair hoje também? Vamos encontrar os sonhos esperando para nascer!”'
      }
    }
  }
};
