/* ==========================================================================
   BRAZILIAN PORTUGUESE STORY LOCALIZATION — ACT 2 (CH.3, CH.4, CH.5 — 22 EVENTS)
   ========================================================================== */

export const STORIES_ACT2_PT_BR = {
  /* ------------------------------------------------------------------------
     Chapter 3: Memories Sleeping in Crystal (ch3 — 7 events)
     ------------------------------------------------------------------------ */
  ch3_01_cavern_arrival: {
    title: 'Na Entrada da Mina Azul',
    locationLabel: 'Gruta das Gemas · Entrada da Mina Azul',
    steps: {
      c3_01_1: {
        text: 'Um ar fresco e cristalino soprava pela Gruta das Gemas. As facetas penduradas no teto abobadado mantinham suas formas luminosas, mas a câmara inteira parecia mergulhada em um sono profundo.'
      },
      c3_01_2: {
        text: '“Então esta é a gruta onde os sonhos se reúnem. Cuidado onde pisa enquanto entramos, {{leader.name}}.”'
      }
    }
  },

  ch3_02_silent_crystals: {
    title: 'Cristais Guardando Sua Luz',
    locationLabel: 'Gruta das Gemas',
    steps: {
      c3_02_1: {
        text: 'Quando Titi aproximou uma luz suave de uma face de cristal rachada, viu antiga luz de sonho concentrada densamente no interior. Os cristais não estavam vazios — estavam cheios até a borda, sem conseguir liberar seu brilho.'
      },
      c3_02_2: {
        text: '“Que estranho… A gruta está tão escura, mas há bastante Yumel dormindo bem dentro do coração dos cristais. Por que ele não alcança o lado de fora?”'
      }
    }
  },

  ch3_03_crystal_flow_research: {
    title: 'Redes de Cristal e Condutos de Yumel',
    locationLabel: 'Gruta das Gemas · Portão de Cristal',
    steps: {
      c3_03_1: {
        text: 'Seguindo os veios de cristal e os condutos de Yumel junto com {{helper.name}}, Titi descobriu que, enquanto os portões de entrada estavam abertos, todas as saídas feitas para devolver luz com suavidade ao mundo haviam sido lacradas.'
      },
      c3_03_2: {
        text: '“Obrigada, {{helper.name}} — agora o mecanismo inteiro faz sentido. Os cristais não estavam quebrados; foram ajustados de propósito para reter tudo lá dentro.”'
      }
    }
  },

  ch3_04_celestia_storage_notes: {
    title: 'Anotações de Preservação de Celestia',
    locationLabel: 'Gruta das Gemas',
    steps: {
      c3_04_1: {
        text: 'Dentro de um estojo vedado contra a umidade ao lado dos pilares de cristal havia um manuscrito encadernado com o mesmo emblema da Oficina Estelar. A caligrafia caprichada e firme era inconfundivelmente a de sua avó.'
      },
      c3_04_2: {
        title: 'Registro de Pesquisa da Gruta — Celestia',
        portraitRightName: 'Celestia (Registro Passado)',
        text: '“Devido ao envelhecimento dos mecanismos de circulação, foi detectado um vazamento severo de Yumel pelas regiões. Sem intervenção, até os Núcleos de Sonho dentro de brinquedos esquecidos se apagariam. Ajustei os pilares de cristal para armazenar temporariamente os sonhos que escapam. Contudo, recalibrar os condutos de liberação será essencial antes que essa energia possa voltar a fluir em segurança.”'
      },
      c3_04_3: {
        text: '“A vovó abrigou aqui embaixo os sonhos que estavam desaparecendo para que não sumissem… Mas por que o conduto de liberação ficou inacabado?”'
      }
    }
  },

  ch3_05_storage_vs_circulation: {
    title: 'Preservar e Deixar Fluir',
    locationLabel: 'Gruta das Gemas · Pilar de Cristal Silencioso',
    steps: {
      c3_05_1: {
        text: 'No coração da gruta erguia-se o Pilar de Cristal Silencioso. Sobrepostas em suas faces vítreas estavam ecos de memórias queridas junto a faixas calmas de Yumel adormecido.'
      },
      c3_05_2: {
        text: '“Os sonhos nunca desapareceram. Estão bem aqui — apenas isolados dos lugares que precisam deles.”'
      },
      c3_05_choice: {
        text: 'Diante da luz selada do pilar, Titi ponderou o que realmente significava proteger algo — e o que significava deixá-lo circular.',
        options: {
          preserve: 'Guardar as memórias antigas intactas e seguras também é muito importante',
          circulate: 'Em vez de trancar tudo aqui, quero que essa luz volte a fluir para o mundo vivo'
        }
      },
      c3_05_br_a: {
        text: '“Verdade… Não posso simplesmente desmanchar sem cuidado os fragmentos de memória que a vovó lutou tanto para proteger aqui. Vamos achar um jeito de manter esses ecos intactos.”'
      },
      c3_05_br_b: {
        text: '“Sim. Se a luz ficar presa aqui para sempre, a floresta e o Mar de Nuvens vão ficar solitários outra vez. Vamos abrir o fluxo devagarinho sem ferir nenhuma memória.”'
      },
      c3_05_3: {
        text: '“Além disso, não precisamos gastar as memórias em si! Podemos deixar os ecos de memória descansando em paz no cristal e devolver suavemente ao ciclo apenas o Yumel que transborda.”'
      },
      c3_05_4: {
        text: 'Preservar memórias e deixar a energia circular eram coisas diferentes. Passar a luz ao futuro sem apagar o passado — guardando essa certeza tranquila, Titi se voltou para consertar o pilar.'
      }
    }
  },

  ch3_06_pillar_repair_reserved: {
    title: 'Um Pulso Voltando ao Pilar',
    locationLabel: 'Gruta das Gemas · Pilar de Cristal Silencioso',
    steps: {
      c3_06_1: {
        text: 'Encaixando um Cristal Luminoso no berço do pilar, Titi abriu devagar a válvula de liberação com a ajuda de {{helper.name}}. Uma luz azul-clara começou a pulsar suavemente pelo núcleo.'
      },
      c3_06_2: {
        text: '“Está começando a fluir com calma! Vamos levar este ajuste equilibrado de volta para a oficina e concluir a configuração.”'
      }
    }
  },

  ch3_07_cavern_restored: {
    title: 'Brilho Como Bolinhas de Gude Queridas',
    locationLabel: 'Gruta das Gemas · Oficina Estelar',
    steps: {
      c3_07_1: {
        text: 'Com o Pilar de Cristal Silencioso completamente restaurado, um brilho sereno preencheu a gruta. Sem perturbar uma única memória adormecida, uma corrente calma de Yumel brotou das profundezas.'
      },
      c3_07_2: {
        text: '“Cada cristal parece uma bolinha de gude de vidro que alguém guardou com muito carinho há muito tempo.”'
      },
      c3_07_3: {
        text: '“Nascida na floresta, levada pelo Mar de Nuvens, guardada com cuidado na gruta… Agora a luz segue por nascentes subterrâneas direto até o Lago Soda das Sereias.”'
      },
      c3_07_4: {
        text: '“Vamos ver como todos esses tipos diferentes de sonhos ressoam juntos no lago.”'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Chapter 4: The Lake Where Two Dreams Resonate (ch4 — 7 events)
     ------------------------------------------------------------------------ */
  ch4_01_lake_arrival: {
    title: 'Silêncio na Margem Borbulhante',
    locationLabel: 'Lago Soda das Sereias · Margem Borbulhante',
    steps: {
      c4_01_1: {
        text: 'Bolhas peroladas estouravam suavemente ao longo da beira do Lago Soda das Sereias. Das profundezas límpidas subiam notas espalhadas — como trechos de uma canção antiga — flutuando uma por uma antes de se calarem.'
      },
      c4_01_2: {
        text: '“Que lago encantador… Ainda assim, as ondas soam um pouco nostálgicas. Cada nota toca sozinha, sem se tecer em um acorde ainda.”'
      }
    }
  },

  ch4_02_quiet_waters: {
    title: 'Mecanismos Submersos e Melodias Partidas',
    locationLabel: 'Lago Soda das Sereias',
    steps: {
      c4_02_1: {
        text: 'Espiando os tubos de ressonância submersos a partir das águas rasas, Titi viu que cada concha e válvula de corrente estava intacta — mas a placa de afinação feita para unir as melodias permanecia muda.'
      },
      c4_02_2: {
        text: '“Aqui, os sonhos da floresta, das nuvens e da gruta viram vozes diferentes e se misturam. Vamos estudar tanto os mecanismos submersos quanto as conchas cantoras.”'
      }
    }
  },

  ch4_03_shell_resonance_study: {
    title: 'Ressonância Levada pelas Conchas',
    locationLabel: 'Lago Soda das Sereias · Claustro das Sereias',
    steps: {
      c4_03_1: {
        text: 'Quando {{helper.name}} respondeu às conchas da margem com seu próprio dom, as bolhas pela superfície tremeram em resposta, enviando uma harmonia inesperadamente calorosa deslizando sobre o lago.'
      },
      c4_03_2: {
        text: '“Você ouviu isso?! Não era sobre repetir a mesma nota exata — quando tons diferentes e forças diferentes se encontram, o lago inteiro responde!”'
      }
    }
  },

  ch4_04_symbiosis_research: {
    title: 'Alvorecer dos Estudos de Convivência',
    locationLabel: 'Lago Soda das Sereias',
    steps: {
      c4_04_1: {
        text: '“Lugares que uma única voz jamais alcançaria se abrem quando sons diferentes se sobrepõem.”'
      },
      c4_04_friend: {
        text: 'Titi se lembrou de repente dos dias tranquilos na Oficina Estelar, vendo {{friendPair.petA.name}} e {{friendPair.petB.name}} se aproximarem naturalmente até se tornarem “{{friendPair.label}}”.'
      },
      c4_04_common_note: {
        text: 'As lembranças de seus companheiros — cada qual com atributos e dons distintos, apoiando-se em cada expedição — se sobrepuseram sem esforço ao acorde que nascia do lago.'
      },
      c4_04_2: {
        text: '“Ninguém precisa ser moldado igual ao outro. Vidas diferentes ressoando entre si e com o mundo ao redor para dar vida a novos sonhos… Quero registrar isso como o meu próprio campo: Estudos de Convivência.”'
      }
    }
  },

  ch4_05_tuning_trace: {
    title: 'Vestígios de um Grande Selo',
    locationLabel: 'Lago Soda das Sereias · Palco Concha',
    steps: {
      c4_05_1: {
        text: 'Guardado atrás do Palco Concha dentro de um cilindro à prova d’água havia um registro de observação mais antigo. Suas páginas falavam de um evento muito maior do que simples desgaste do tempo.'
      },
      c4_05_2: {
        title: 'Registro de Observação do Lago (Letra de Celestia)',
        text: '“Logo após o selamento em grande escala dos condutos de sonhos do mundo, a ressonância no Lago Soda caiu drasticamente. O vazamento foi contido, mas o preço de cortar fluxos de sonhos que se cruzam é pesado demais. Os registros completos foram arquivados no Jardim Coelho Lunar.”'
      },
      c4_05_3: {
        text: '“Um selamento em grande escala…? Não eram apenas engrenagens envelhecidas na gruta — alguém interrompeu o fluxo de propósito. E se a vovó sabia disso e guardou os registros completos no jardim…”'
      },
      c4_05_4: {
        text: '“Não vamos tirar conclusões antes de ver com nossos próprios olhos. Primeiro, vamos consertar o Palco Concha e devolver a canção ao lago.”'
      }
    }
  },

  ch4_06_stage_repair_reserved: {
    title: 'Harmonia Voltando às Águas',
    locationLabel: 'Lago Soda das Sereias · Palco Concha',
    steps: {
      c4_06_1: {
        text: 'Devolvendo Conchas Cantoras e Pérolas ao palco, Titi deixou a ressonância límpida de {{helper.name}} atravessá-las. Pelo lago inteiro, bolhas cintilantes começaram a marcar um ritmo alegre.'
      },
      c4_06_2: {
        text: '“Que acorde radiante…! Vamos voltar em segurança para a Oficina Estelar e firmar essa ressonância de vez.”'
      }
    }
  },

  ch4_07_lake_restored: {
    title: 'Coro de Todo o Lago',
    locationLabel: 'Lago Soda das Sereias · Oficina Estelar',
    steps: {
      c4_07_1: {
        text: 'Com o Palco Concha oficialmente restaurado, sonhos de todos os matizes se entrelaçaram em um coro luminoso ecoando sobre as águas.'
      },
      c4_07_2: {
        text: '“O lago inteiro está cantando junto com a melodia dos brinquedos submersos.”'
      },
      c4_07_3: {
        text: '“O próximo destino é o Jardim Coelho Lunar… o lugar das flores-da-lua e da memória onde a vovó guardou seus registros. Algumas flores só abrem à noite, então vamos ficar atentos à hora do dia quando explorarmos.”'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Chapter 5: The Moonclock and Grandma's Letter (ch5 — 8 events)
     ------------------------------------------------------------------------ */
  ch5_01_garden_arrival: {
    title: 'Pelo Portão de Loureiro',
    locationLabel: 'Jardim Coelho Lunar · Portão de Loureiro',
    steps: {
      c5_01_1: {
        text: 'Uma quietude prateada banhava o Jardim Coelho Lunar — o santuário onde ecos de sonhos passados descansavam mansinhos, esperando o girar do tempo para levá-los adiante.'
      },
      c5_01_2: {
        text: '“O ar parece tão limpo e sereno… Os registros dizem que as flores-da-lua florescem à noite, então vamos observar como o jardim muda entre o dia e a noite, {{leader.name}}.”'
      }
    }
  },

  ch5_02_moonflowers_and_night: {
    title: 'Flores-da-Lua e Memórias da Noite',
    locationLabel: 'Jardim Coelho Lunar · Canteiro Adormecido',
    steps: {
      c5_02_1: {
        text: 'Somente sob o toque silencioso da noite os botões de flor-da-lua se abrem, embalando fragmentos de sonhos antigos — Ecos de Sonho — como gotas de orvalho prateado.'
      },
      c5_02_2: {
        text: '“Então o Oráculo não prevê o futuro — ele lê os ecos de sonhos passados guardados aqui e o fluxo do presente. Como o Relógio Lunar parou, todo esse ritmo saiu de compasso.”'
      }
    }
  },

  ch5_03_moonclock_structure: {
    title: 'Estrutura do Relógio Lunar Parado',
    locationLabel: 'Jardim Coelho Lunar · Relógio Lunar Parado',
    steps: {
      c5_03_1: {
        text: 'No fundo do jardim erguia-se o alto Relógio Lunar. Seus ponteiros esguios haviam congelado bem diante de uma fechadura entalhada com sulcos idênticos aos da Chave Coração Mágica até no menor detalhe.'
      },
      c5_03_2: {
        text: '“Esta fechadura… Tem exatamente o mesmo formato da minha Chave Coração Mágica. A vovó deve ter vindo até aqui com esta chave…”'
      }
    }
  },

  ch5_04_celestia_dream_echo: {
    title: 'Um Eco de Sonho ao Luar',
    locationLabel: 'Jardim Coelho Lunar',
    steps: {
      c5_04_1: {
        text: 'No instante em que Titi leu o registro noturno dos sonhos, o orvalho sobre as flores-da-lua cintilou e uma voz conhecida flutuou mansinha no ar. Não era um espírito vivo — apenas um Eco de Sonho, uma lembrança falada impressa no jardim há muito tempo.'
      },
      c5_04_2: {
        speaker: 'Eco de Sonho de Celestia',
        portraitRightName: 'Celestia (Eco de Sonho)',
        text: '“…Para que estes pequeninos nunca mais percam seus sonhos, não tenho escolha senão interromper o fluxo por enquanto.”'
      },
      c5_04_3: {
        text: '“Vovó…?! Não — é um Eco de Sonho deixado por uma lembrança antiga… Palavras que ela sussurrou sozinha para si mesma, naquela época.”'
      },
      c5_04_4: {
        speaker: 'Eco de Sonho de Celestia',
        text: '“…Me desculpem. Eu sei que selar os caminhos dificulta o nascimento de novos sonhos. Mesmo assim, é melhor do que ver vocês desaparecerem… Preciso achar um jeito de restaurar o fluxo — eu prometo.”'
      },
      c5_04_5: {
        text: 'Sem responder a nenhuma pergunta, as partículas prateadas se dissolveram suavemente de volta nas pétalas — deixando apenas a sinceridade dolorida daquela voz trêmula pesando no coração de Titi.'
      }
    }
  },

  ch5_05_truth_of_great_seal: {
    title: 'A Verdade do Grande Selo Onírico',
    locationLabel: 'Jardim Coelho Lunar',
    steps: {
      c5_05_1: {
        text: 'Quando Titi comparou as palavras do eco com o registro de pesquisa guardado na base do Relógio Lunar, todas as pistas espalhadas enfim se uniram em uma única linha.'
      },
      c5_05_2: {
        title: 'Registro de Celestia: Sobre o Grande Selo Onírico',
        portraitRightName: 'Celestia (Registro de Pesquisa)',
        text: '“O Yumel começou a vazar rapidamente dos mecanismos de circulação envelhecidos, enfraquecendo os Núcleos de Sonho tanto dos brinquedos esquecidos quanto dos Toymel. Como medida de emergência, usei a Chave Coração Mágica para fechar cada conduto regional — o que passei a chamar de Grande Selo Onírico.”'
      },
      c5_05_3: {
        title: 'Registro de Celestia (Continuação)',
        text: '“Com essa medida, incontáveis sonhos que se apagavam foram preservados. Porém, quanto mais o selo durava, mais a geração e a ressonância de sonhos do mundo murchavam. Consertar os dispositivos sozinhos não basta — e antes que eu conclua um método seguro de restauração, o meu próprio tempo está acabando.”'
      },
      c5_05_4: {
        text: '“Foi a vovó quem parou o fluxo de sonhos do mundo… Mas não porque quisesse ferir Yumelia. Ela fez aquela escolha dolorosa para impedir que os brinquedos e os Toymel que estavam se apagando desaparecessem…”'
      }
    }
  },

  ch5_06_titi_conflict: {
    title: 'O Desejo de Proteger, a Coragem de Abrir',
    locationLabel: 'Jardim Coelho Lunar',
    steps: {
      c5_06_1: {
        text: 'Titi fechou os dedos com força em volta da Chave Coração Mágica junto ao peito. Ao seu lado, o calor tranquilo de {{leader.name}} apertou seu coração ainda mais.'
      },
      c5_06_2: {
        text: '“Sinceramente, eu entendo como a vovó se sentiu… Se eu visse a luz de {{leader.name}} começando a se apagar bem na minha frente, talvez eu também tentasse selar tudo só para manter você em segurança.”'
      },
      c5_06_3: {
        text: 'Exatamente por entender, Titi buscou em silêncio a sua própria resposta.',
        options: {
          empathy: 'Porque a vovó os protegeu naquela época, eu pude conhecer meus companheiros hoje',
          forward: 'Quero encontrar um jeito novo de protegê-los — sem precisar trancá-los'
        }
      },
      c5_06_br_a: {
        text: '“Sim… Porque a vovó segurou aqueles sonhos que se apagavam com toda a sua força, os pequeninos da Oficina Estelar puderam acordar hoje. Eu nunca quero negar esse carinho.”'
      },
      c5_06_br_b: {
        text: '“Cuidar com carinho de uma vida e deixá-la viver em liberdade podem caminhar juntos. A floresta, o Mar de Nuvens, a gruta, o lago — meus companheiros me mostraram isso a cada passo.”'
      },
      c5_06_end: {
        text: '“Vamos consertar o Relógio Lunar e ler o restante das notas de restauração da vovó. Ela escreveu na carta que eu podia escolher por mim mesma — então esta pesquisa agora é escolha minha.”'
      }
    }
  },

  ch5_07_moonclock_repair_reserved: {
    title: 'Os Ponteiros da Lua Voltam a se Mover',
    locationLabel: 'Jardim Coelho Lunar · Relógio Lunar Parado',
    steps: {
      c5_07_1: {
        text: 'Oferecendo uma Flor-da-Lua e Orvalho Noturno ao mostrador, Titi girou a Chave Coração Mágica junto com {{helper.name}}. Com um tilintar prateado e límpido, os ponteiros parados do Relógio Lunar começaram a girar.'
      },
      c5_07_2: {
        text: '“A luz da chave e o luar do jardim estão se misturando… Vamos voltar depressa para a oficina e concluir o registro de afinação do Relógio Lunar!”'
      }
    }
  },

  ch5_08_garden_restored: {
    title: 'A Mesma Luz da Chave e o Destino Final',
    locationLabel: 'Jardim Coelho Lunar · Oficina Estelar',
    steps: {
      c5_08_1: {
        text: 'Com o Relógio Lunar oficialmente restaurado, o giro tranquilo do tempo voltou ao Jardim Coelho Lunar. Ecos de Sonho emaranhados se organizaram suavemente, destrancando o índice selado dos estudos de restauração de Celestia.'
      },
      c5_08_2: {
        text: '“Os sonhos que dormiam dentro das flores acordaram. Eles brilham com a mesmíssima luz da chave da oficina.”'
      },
      c5_08_3: {
        text: '“Agora que todos os cinco mecanismos regionais foram restaurados, podemos religar o regulador central em segurança… Nosso destino final é o Parque dos Sonhos Esquecidos.”'
      },
      c5_08_4: {
        text: '“Não estamos apenas continuando o trabalho da vovó. Confiando na força viva que descobrimos juntos, vamos reconectar o Ciclo dos Sonhos do mundo mais uma vez!”'
      }
    }
  }
};
