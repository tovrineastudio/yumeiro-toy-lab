/* ==========================================================================
   BRAZILIAN PORTUGUESE STORY LOCALIZATION — ACT 1 (PROLOGUE, CH.1, CH.2 — 19 EVENTS)
   ========================================================================== */

export const STORIES_ACT1_PT_BR = {
  /* ------------------------------------------------------------------------
     Prologue: A Little Key and Sleeping Toys (ch0 — 7 events)
     ------------------------------------------------------------------------ */
  ch0_01_grandmothers_letter: {
    title: 'A Carta da Vovó e a Chave Coração',
    locationLabel: 'Caminho da Oficina Estelar · Entardecer',
    steps: {
      c0_01_1: {
        text: 'Cerca de um ano depois de sua gentil avó, Celestia, partir em paz, tudo o que restava nas mãos de Titi era um único envelope selado e uma pequena Chave Coração Mágica.'
      },
      c0_01_2: {
        text: '“O mundo de brinquedos e sonhos que a vovó sempre me contava… Então existe mesmo uma porta que esta chave pode abrir.”'
      },
      c0_01_3: {
        title: 'Uma Carta de Celestia',
        text: '“Querida Titi,\nSe você ainda tem vontade de consertar brinquedos antigos, use esta chave para visitar a minha oficina.\nLá dentro esperam pequenos sonhos que ainda torcem para alguém encontrá-los.\nSe vai continuar a minha pesquisa ou não, a escolha é toda sua.\nEscolha com os seus próprios olhos o que deseja cuidar com carinho. — Celestia”'
      },
      c0_01_4: {
        text: 'Apertando a chave suavemente entre os dedos, Titi escutou em silêncio o próprio coração.',
        options: {
          stories: 'Quero ver com meus próprios olhos a continuação das histórias da vovó',
          repair: 'Quero consertar com carinho os brinquedos adormecidos mais uma vez'
        }
      },
      c0_01_br_a: {
        text: '“Aquelas histórias sobre a oficina de poeira estelar que ela me contava tantas vezes quando eu era pequena… Tenho certeza de que além desta porta existem paisagens que eu nem consigo imaginar.”'
      },
      c0_01_br_b: {
        text: '“Sempre que costuro um ponto solto ou dou corda em uma mola parada, parece que o brinquedo solta um suspiro baixinho de alívio… Quero ver o que existe além desse momento aqui.”'
      },
      c0_01_end: {
        text: 'Quando ela encaixou a Chave Coração Mágica na fechadura da antiga porta de madeira, um brilho suave de luz estelar escapou pela fresta.'
      }
    }
  },

  ch0_02_workshop_door: {
    title: 'A Porta da Oficina Estelar',
    locationLabel: 'Oficina Estelar',
    steps: {
      c0_02_1: {
        text: '“Então esta é a oficina que eu herdei… As luminárias ainda estão acesas.”'
      },
      c0_02_2: {
        text: 'Sob a luz das estrelas, Titi girou a Chave Coração Mágica e empurrou a porta. Diferente do silêncio da cidade comum que ficou para trás, o ar ali dentro trazia um perfume doce de poeira estelar e um aconchego suave.'
      },
      c0_02_3: {
        text: '“Nossa… Aqui dentro é muito maior do que parecia da estrada! E lá fora pela janela — uma floresta e nuvens de cores que eu nunca vi na vida!”'
      },
      c0_02_4: {
        text: 'Ferramentas antigas de costura, chaves de corda e vidrinhos de areia estelar estavam alinhados com cuidado nas prateleiras. A oficina respirava mansinha, como se esperasse alguém voltar.'
      }
    }
  },

  ch0_03_three_sleeping_toys: {
    title: 'Três Brinquedos Adormecidos e o Caderno de Pesquisa',
    locationLabel: 'Oficina Estelar · Mesa de Pesquisa',
    steps: {
      c0_03_1: {
        text: '“‘Dentro de todo brinquedo amado repousa um Núcleo de Sonho’… Estas são as anotações deixadas pela pesquisadora anterior.”'
      },
      c0_03_2: {
        title: 'Dos Registros Fundamentais da Oficina Estelar',
        text: '“Quando o Yumel — a energia gentil dos sonhos — preenche o ar com calma abundância, o Núcleo de Sonho adormecido em um brinquedo querido desperta como uma nova vida: um Toymel. Restaurar um brinquedo não é prendê-lo ao passado, mas estender a mão para que volte a caminhar pelos sonhos.”'
      },
      c0_03_3: {
        text: 'Três pequenos brinquedos repousavam sobre a mesa: um coelho de pelúcia, um cachorrinho de corda e uma pequena caixinha de música de ursinho. Com a luz dos sonhos enfraquecida, os três dormiam um sono profundo e sereno.'
      },
      c0_03_4: {
        text: '“Vamos começar consertando um deles. Junto com você, talvez a gente consiga devolver a luz para a floresta também.”'
      },
      c0_03_5: {
        text: 'Quando Titi estendeu a mão para a bancada, a Chave Coração Mágica junto ao seu peito ficou suavemente morna. Primeiro, era hora de escolher qual brinquedo adormecido despertar.'
      }
    }
  },

  ch0_04_before_first_repair: {
    title: 'O Primeiro Brinquedo na Bancada',
    locationLabel: 'Oficina Estelar · Bancada de Reparo',
    steps: {
      c0_04_1: {
        text: 'Titi acomodou seu escolhido {{starterToy.name}} com delicadeza sobre o pano macio estendido na bancada de reparo.'
      },
      c0_04_por: {
        text: '“Quando eu costurar os pontinhos soltos destas orelhas, tenho certeza de que uma luzinha como uma estrela vai acordar lá dentro. Sem pressa — bem devagar e com cuidado.”'
      },
      c0_04_pap: {
        text: '“Parece que entrou um pouco de poeira nas engrenagens pequeninas. Vamos ajustar a mola principal para você se mover leve como asas batendo.”'
      },
      c0_04_mel: {
        text: '“O pente da caixinha de música ainda está impecável por dentro. Assim que eu consertar a fita desfiada e a costura, aposto que a sua melodia gentil vai tocar de novo.”'
      },
      c0_04_common: {
        text: '“Tudo de que preciso está bem aqui na mesa. Quando o reparo terminar, vamos girar a chave na bancada arcana.”'
      }
    }
  },

  ch0_05_first_awakening: {
    title: 'Primeiro Despertar',
    locationLabel: 'Oficina Estelar · Bancada Arcana',
    steps: {
      c0_05_1: {
        text: 'Conforme a luz pálida do círculo ritual se abriu, a pequena silhueta sobre a bancada piscou devagar. Não era mais uma lembrança imóvel — era um ser vivo com calor e respiração próprios.'
      },
      c0_05_por: {
        text: '{{starter.name}} olhou encantado para a luz estelar suave que escorria das pontas de suas orelhas, abrindo e fechando as patinhas várias vezes como quem descobre um pequeno milagre.'
      },
      c0_05_por_2: {
        text: '“Nossa… Não é nada igual à luz de luminária — é tão quentinha e clara. Esse brilho está vindo direto de dentro de você.”'
      },
      c0_05_pap: {
        text: '{{starter.name}} testou suas pequenas asas num bater animado, voltando os olhinhos brilhantes e curiosos para o céu estrelado que se estendia além da janela.'
      },
      c0_05_pap_2: {
        text: '“Já curioso com o mundo lá fora? Antes você funcionava a corda, e agora sente a brisa por conta própria.”'
      },
      c0_05_mel: {
        text: '{{starter.name}} entoou uma frase delicada de caixinha de música vinda do fundo do peito, ouvindo encantado enquanto as luminárias e os frascos de vidro da oficina retiniram baixinho em resposta.'
      },
      c0_05_mel_2: {
        text: '“Que som mais lindo… Você não está só repetindo uma melodia antiga — está cantando junto com o quarto onde acabou de acordar.”'
      },
      c0_05_greet: {
        text: '“Prazer em conhecer você. Eu sou a Titi. Aqui você está em segurança, eu prometo.”'
      },
      c0_05_react: {
        text: '{{starter.name}} encostou o focinho de leve na ponta do dedo estendido de Titi e soltou um tilintar suave e tranquilo. Naquele instante calmo, um brinquedo adormecido começou a viver um tempo só seu.'
      }
    }
  },

  ch0_06_workshop_new_life: {
    title: 'Uma Nova Vida na Oficina Estelar',
    locationLabel: 'Oficina Estelar',
    steps: {
      c0_06_1: {
        text: 'Saltando da bancada, {{starter.name}} começou a explorar a oficina sem esperar nenhum comando, descobrindo as luminárias quentinhas e os aromas aconchegantes por conta própria.'
      },
      c0_06_sim_on: {
        text: '“Hehe, parece que cada cantinho chamou a sua atenção. Tire cochilos onde quiser, brinque quando der vontade — aqui você pode viver no seu próprio ritmo.”'
      },
      c0_06_sim_off: {
        text: '“Aqui dentro é tão calmo e aconchegante. Quando cansarmos a gente descansa junto, e assim que estivermos prontos, vamos conhecer o mundo lá fora.”'
      },
      c0_06_2: {
        text: 'Por enquanto, os outros dois brinquedos continuavam dormindo em paz na prateleira. Quando a floresta voltasse a ficar cheia de vida, certamente chegaria a vez deles de despertar.'
      }
    }
  },

  ch0_07_forest_investigation_lead: {
    title: 'Pistas Rumo à Floresta Estrela-Doce',
    locationLabel: 'Oficina Estelar',
    steps: {
      c0_07_1: {
        text: 'Preso em um caderno na beira da mesa havia um marcador de fita deixado por Celestia. Ao lado dele, um breve bilhete falava sobre a região mais próxima da oficina: a Floresta Estrela-Doce.'
      },
      c0_07_2: {
        title: 'Bilhete de Mesa de Celestia',
        text: '“As flores-de-açúcar da Floresta Estrela-Doce passaram a murchar com facilidade nos últimos anos. Verifique o estado da Fonte Flor-de-Açúcar no fundo da mata e observe tanto os materiais locais quanto os Toymel silvestres.”'
      },
      c0_07_3: {
        text: '“As flores da floresta estão perdendo força… Ei, {{starter.name}}, quando estivermos prontos, vamos sair juntos para ver como está a Floresta Estrela-Doce?”'
      },
      c0_07_4: {
        text: 'E assim começaram os dias de pesquisa de Titi e seu primeiro companheiro. Primeiro passo: partir da oficina para explorar a Floresta Estrela-Doce.'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Chapter 1: Dreams Lit in Sugarflowers (ch1 — 6 events)
     ------------------------------------------------------------------------ */
  ch1_01_forest_arrival: {
    title: 'Rumo à Floresta Estrela-Doce',
    locationLabel: 'Floresta Estrela-Doce · Trilha da Oficina',
    steps: {
      c1_01_1: {
        text: 'Além da porta dos fundos da oficina, uma trilha estreita serpenteava sob árvores de aroma doce. Ainda assim, as flores-de-açúcar à beira do caminho pareciam pálidas, com as pétalas caídas.'
      },
      c1_01_2: {
        text: '“Então esta é a Floresta Estrela-Doce… É tão bonita, mas a luz entre as folhas parece um pouquinho solitária.”'
      },
      c1_01_3: {
        text: '“Não se esforce demais, {{leader.name}}. Vamos coletar materiais, observar a floresta com atenção e seguir até a Fonte Flor-de-Açúcar.”'
      }
    }
  },

  ch1_02_fading_sugar_light: {
    title: 'Luz de Sonho Enfraquecida',
    locationLabel: 'Floresta Estrela-Doce',
    steps: {
      c1_02_1: {
        text: 'Quando Titi tocou o caule de uma flor-de-açúcar murcha, a terra embaixo dela estava fresca e úmida. Não era simples sede — a luz pálida de sonho que morava nas pétalas é que estava se apagando.'
      },
      c1_02_2: {
        text: 'Titi abriu seu caderno de pesquisa e anotou sua primeira hipótese.',
        options: {
          flow: 'Talvez o fluxo de sonhos que chega à floresta tenha ficado fino demais',
          balance: 'Talvez o equilíbrio entre os seres da floresta e a fonte tenha se alterado'
        }
      },
      c1_02_br_a: {
        text: '“Se há bastante água e mesmo assim elas estão murchando, então o que falta é a energia dos sonhos — o Yumel. Verificar a fonte mais adiante deve nos dar uma pista.”'
      },
      c1_02_br_b: {
        text: '“Não são só as flores — o ritmo inteiro da floresta parece lento. Vamos observar os Toymel silvestres e a fonte juntos.”'
      },
      c1_02_end: {
        text: 'A cada pequena observação anotada, o olhar de Titi ia ficando menos de aprendiz de consertos e mais de uma verdadeira pesquisadora.'
      }
    }
  },

  ch1_03_wild_toimel_encounter: {
    title: 'Companheiros Silvestres da Mata',
    locationLabel: 'Floresta Estrela-Doce · Bosque Ovelha-Nuvem',
    steps: {
      c1_03_1: {
        text: 'No fundo da sombra perfumada das folhas, uma pequena silhueta balançou de leve. Não era um companheiro desperto na oficina — era um {{wild.name}} silvestre, nascido naturalmente dos sonhos da floresta.'
      },
      c1_03_2: {
        text: 'Enquanto Titi e seus companheiros observavam em silêncio, mantendo distância respeitosa, o {{wild.name}} silvestre mordiscou uma frutinha da mata, deu uma volta gentil ao redor de uma flor caída e saltitou leve de volta para a sombra.'
      },
      c1_03_3: {
        text: '“Eu nem despertei esses pequeninos, mas eles vivem vidas inteiras por conta própria bem aqui no meio da mata.”'
      },
      c1_03_4: {
        text: '“Não é, {{leader.name}}? Os Toymel não são ferramentas de ninguém — são seres vivos que sentem e escolhem por si mesmos. Se a floresta recuperar o calor, esses pequeninos vão viver com ainda mais liberdade.”'
      }
    }
  },

  ch1_04_sugar_spring_research: {
    title: 'Anomalia na Fonte Flor-de-Açúcar',
    locationLabel: 'Floresta Estrela-Doce · Fonte Flor-de-Açúcar',
    steps: {
      c1_04_1: {
        text: 'Aninhada no coração da mata, a Fonte Flor-de-Açúcar guardava água límpida e parada — porém o berço de cristal no centro estava vazio e silencioso.'
      },
      c1_04_2: {
        text: '“Então esta é a fonte que nutre os sonhos da floresta. Comparando com as minhas anotações, a falta do cristal enfraqueceu o ciclo que gera o Yumel.”'
      },
      c1_04_3: {
        text: '“{{helper.name}}, assim que terminarmos os estudos da floresta e reunirmos um Cristal de Açúcar, vamos devolver a luz para esta fonte juntos.”'
      }
    }
  },

  ch1_05_spring_repair_reserved: {
    title: 'Uma Pequena Faísca na Fonte',
    locationLabel: 'Floresta Estrela-Doce · Fonte Flor-de-Açúcar',
    steps: {
      c1_05_1: {
        text: 'Acomodando um Cristal de Açúcar no coração da fonte, Titi afinou a bacia com delicadeza com a ajuda de {{helper.name}}. De sob as ondulações, uma única gota morna de luz dourada flutuou para cima.'
      },
      c1_05_2: {
        text: '“Uma resposta quentinha voltou! Mas ainda acabou de firmar — vamos voltar em segurança para a oficina e concluir o registro do ajuste.”'
      }
    }
  },

  ch1_06_forest_restored: {
    title: 'Sonhos Acesos nas Flores-de-Açúcar',
    locationLabel: 'Floresta Estrela-Doce · Oficina Estelar',
    steps: {
      c1_06_1: {
        text: 'No instante em que Titi retornou em segurança à Oficina Estelar e concluiu o registro de afinação da fonte, todas as flores-de-açúcar além da janela desabrocharam num brilho suave e luminoso.'
      },
      c1_06_2: {
        text: '“Uma luz quentinha de sonho está transbordando direto das flores…!”'
      },
      c1_06_3: {
        text: 'Banhados pelo brilho que retornava, Toymel silvestres saltitaram alegres entre as pétalas, e a floresta inteira pareceu soltar um longo suspiro aliviado.'
      },
      c1_06_phen: {
        text: 'No alto das copas, um fenômeno mágico luminoso cintilou de leve em resposta ao Yumel que voltava, traçando trilhas brilhantes pela brisa.'
      },
      c1_06_4: {
        text: '“Olha, {{leader.name}}! A luz de sonho nascida na floresta está subindo devagarinho para o céu… Espera — ela se interrompe em algum lugar lá entre as nuvens.”'
      },
      c1_06_5: {
        text: '“Quero descobrir para onde essa luz deveria viajar. Agora vamos investigar o Mar de Nuvens Algodão!”'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Chapter 2: Beyond the Rainbow (ch2 — 6 events)
     ------------------------------------------------------------------------ */
  ch2_01_cloud_arrival: {
    title: 'No Cais das Nuvens',
    locationLabel: 'Mar de Nuvens Algodão · Cais das Nuvens',
    steps: {
      c2_01_1: {
        text: 'Ondas brancas e macias se estendiam sob os pés por todo o Mar de Nuvens Algodão. A luz pálida que subia da floresta perdia o rumo no meio do céu, espalhando-se em uma névoa fina à deriva.'
      },
      c2_01_2: {
        text: '“Nossa, mesmo tão alto no céu a brisa é quentinha… Olha só, aquele arco-íris se parte bem no meio.”'
      },
      c2_01_3: {
        text: 'Na ponta quebrada do arco-íris, pequenos passarinhos das nuvens descansavam as asas, mirando em silêncio o céu aberto que já não podiam atravessar.'
      }
    }
  },

  ch2_02_broken_rainbow: {
    title: 'Caminhos de Vento Partidos',
    locationLabel: 'Mar de Nuvens Algodão',
    steps: {
      c2_02_1: {
        text: 'Medindo a brisa que corria pela fenda nas nuvens, Titi percebeu que o vento em si continuava vivo — apenas a ponte de arco-íris que carregava as partículas de sonho havia se rompido.'
      },
      c2_02_2: {
        text: '“Os sonhos nascidos na floresta pegavam carona nesses ventos e arco-íris até outras regiões. Não admira que os lugares adiante não recebam luz se o caminho termina aqui…”'
      }
    }
  },

  ch2_03_flight_discovery: {
    title: 'Horizontes Abertos por Asas',
    locationLabel: 'Mar de Nuvens Algodão',
    steps: {
      c2_03_1: {
        text: 'Para explorar além da fenda de nuvens, {{helper.name}} leu com graça as correntes de ar mutáveis, observando uma colina distante que Titi jamais alcançaria sozinha antes de retornar ao seu lado.'
      },
      c2_03_2: {
        text: '“Por termos companheiros capazes de viajar tão longe, conseguimos descobrir paisagens que nunca conheceríamos sozinhos.”'
      },
      c2_03_3: {
        text: 'Observando seu companheiro e os pássaros das nuvens deslizarem livres na brisa, um pensamento sereno passou pela cabeça de Titi.',
        options: {
          trust: 'Eles devem ser mais felizes agindo com a própria força do que guardados na oficina',
          together: 'Mesmo voando longe, saber que têm um lar para onde voltar é o que traz paz'
        }
      },
      c2_03_br_a: {
        text: '“Talvez proteger alguém não seja mantê-lo preso ao nosso lado para sempre. Quero construir um laço em que eu confie nos dons deles e torça por eles.”'
      },
      c2_03_br_b: {
        text: '“Sim. Voar para onde o coração mandar e voltar dizendo ‘cheguei’ para contar o que viu — que maravilha seria se a Oficina Estelar pudesse ser esse tipo de lar.”'
      },
      c2_03_end: {
        text: 'Seres vivos com dons diferentes movendo-se em liberdade e ainda assim apoiando uns aos outros como companheiros — a semente dessa harmonia brotou mansinha no coração de Titi.'
      }
    }
  },

  ch2_04_tuning_similarity: {
    title: 'O Tear do Arco-Íris e a Arte da Oficina',
    locationLabel: 'Mar de Nuvens Algodão · Tear do Arco-Íris',
    steps: {
      c2_04_1: {
        text: 'No fundo do Mar de Nuvens erguia-se o Tear do Arco-Íris. No instante em que Titi examinou o mostrador de afinação e as engrenagens gravadas em seu interior, ela prendeu a respiração.'
      },
      c2_04_2: {
        text: '“Espera um segundo… Esse mecanismo de afinação usa exatamente a mesma teoria de ressonância da bancada arcana da oficina — e da minha Chave Coração Mágica!”'
      },
      c2_04_3: {
        text: 'Quando ela aproximou a Chave Coração, a agulha de ressonância do tear tremeu de leve em resposta. Os mecanismos regionais de Yumelia e a oficina de sua avó estavam sem dúvida conectados.'
      },
      c2_04_4: {
        text: '“Será que a vovó também estudou esse mecanismo do céu naquela época…? Primeiro, vamos consertar o tear com Gotas de Arco-Íris e Plumas de Nuvem.”'
      }
    }
  },

  ch2_05_loom_repair_reserved: {
    title: 'Fios de Luz Retecidos',
    locationLabel: 'Mar de Nuvens Algodão · Tear do Arco-Íris',
    steps: {
      c2_05_1: {
        text: 'Colocando Gotas de Arco-Íris e Plumas de Nuvem no tear, Titi harmonizou o mostrador de vento junto com {{helper.name}}. Sete fios finos de luz começaram a se estender pelo céu aberto.'
      },
      c2_05_2: {
        text: '“Está começando a se conectar! Vamos levar estas anotações de ajuste de volta para a oficina e estabilizar o arco-íris de vez.”'
      }
    }
  },

  ch2_06_cloud_restored: {
    title: 'Ventos Além do Arco-Íris',
    locationLabel: 'Mar de Nuvens Algodão · Oficina Estelar',
    steps: {
      c2_06_1: {
        text: 'Assim que o registro de afinação do Tear do Arco-Íris foi finalizado na oficina, uma grande ponte de arco-íris reacendeu pelo Mar de Nuvens, e os passarinhos alçaram voo em arcos alegres.'
      },
      c2_06_2: {
        text: '“O arco-íris alcança todo o caminho até onde eles voam. Esses pequeninos não vão mais se perder.”'
      },
      c2_06_3: {
        text: '“Os sonhos nascidos na floresta viajam pelo arco-íris do Mar de Nuvens… Seguindo onde a luz desce, parece que ela mergulha fundo no subsolo — dentro da Gruta das Gemas.”'
      },
      c2_06_4: {
        text: '“Vamos ver o que acontece com a luz dos sonhos quando ela chega às cavernas. Aposto que a próxima parte da pesquisa da vovó também está esperando lá embaixo.”'
      }
    }
  }
};
