/* ==========================================================================
   BRAZILIAN PORTUGUESE STORY LOCALIZATION — VER.3.2 EMERGENT STORY TEMPLATES (36 EVENTS)
   Preserves all {{emergent.*}} and {{focus.*}} dynamic template slots.
   ========================================================================== */

export const STORIES_EMERGENT_PT_BR = {
  // 1-3: Lab Magical Phenomenon (phenomenon:lab)
  em_01_lab_phenomenon_glow: {
    title: '{{emergent.phenomenonName}} na Oficina',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Rastro de Magia'},
      s5: {text: '{{emergent.leadLine}}'},
      s6: {
        title: 'Fenômeno observado · {{emergent.phenomenonName}}',
        text: '{{emergent.summary}} {{emergent.causeLine}}'
      },
      s7: { text: '“{{emergent.toneLine}} Ninguém mandou acontecer — é um brilho nascido naturalmente do dia a dia da nossa oficina.”' }
    }
  },
  em_02_lab_phenomenon_harmony: {
    title: 'Pequena Ressonância do Cotidiano',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Sala em Ressonância'},
      s4: {text: '{{emergent.leadLine}}'},
      s5: { text: '{{emergent.causeLine}} A presença suave de {{emergent.phenomenonName}} encheu cada cantinho da sala.' },
      s6: { text: '“{{emergent.toneLine}} Todos os nossos pequenos momentos diários se somam numa magia tão terna.”' }
    }
  },
  em_03_lab_phenomenon_causal: {
    title: 'Um Milagre Nascido de um Pequeno Gesto',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Registro de Ondas'},
      s5: {text: '{{emergent.causeLine}}'},
      s6: { text: 'A partir daquele começo simples, {{emergent.phenomenonName}} floresceu em paz dentro da oficina.' },
      s7: { text: '“{{emergent.toneLine}} Fios inesperados se encontrarem assim só pode acontecer num mundo vivo de verdade.”' }
    }
  },

  // 4-6: Region Magical Phenomenon (phenomenon:region)
  em_04_region_phenomenon_wonder: {
    title: '{{emergent.phenomenonName}} sobre {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Notas de Campo · {{emergent.placeName}}'},
      s5: {text: '{{emergent.leadLine}}'},
      s6: {
        title: 'Fenômeno regional · {{emergent.phenomenonName}}',
        text: '{{emergent.summary}} {{emergent.causeLine}}'
      },
      s7: { text: '“{{emergent.toneLine}} Parece que {{emergent.placeName}} respondeu aos passos que caminhamos juntos.”' }
    }
  },
  em_05_region_phenomenon_echo: {
    title: 'Brilho Trazido de Longe',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Lembrança da Viagem'},
      s4: { text: 'Mesmo depois de voltar à oficina, a memória de {{emergent.phenomenonName}} vista em {{emergent.placeName}} ficou morna ao lado de {{emergent.actorNames}}.' },
      s5: {text: '{{emergent.causeLine}}'},
      s6: { text: '“{{emergent.toneLine}} Quando a estação mudar, vamos voltar para visitar aquele lugar.”' }
    }
  },
  em_06_region_phenomenon_archive: {
    title: '{{emergent.phenomenonName}} Guardado nas Notas',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Observação Arquivada'},
      s3: {title: 'Nota de Fenômeno Preservada', text: '{{emergent.summary}}'},
      s4: { text: '“Mesmo quando detalhes pequeninos se apagam com o tempo, a lembrança clara de ter visto aquela luz em {{emergent.placeName}} fica aqui.”' }
    }
  },

  // 7-9: Social First Meeting (social:first_meeting)
  em_07_social_first_hello: {
    title: 'Primeiro Oi entre {{emergent.actorNames}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Primeiro Encontro'},
      s4: {text: '{{emergent.leadLine}}'},
      s5: {text: '{{emergent.summary}}'},
      s6: { text: '“{{emergent.toneLine}} Vamos acompanhar com carinho que tipo de amizade nasce a partir de hoje.”' }
    }
  },
  em_08_social_first_cautious: {
    title: 'Uma Apresentação Calma e Sem Pressa',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Encontro Tranquilo'},
      s4: { text: 'Sem correr para chegar perto, {{emergent.actorNames}} levaram o tempo que precisavam para sentir a presença um do outro no primeiro encontro.' },
      s5: { text: '“Não há pressa nenhuma. Um encontro que respeita o ritmo de cada um é um jeito lindo de começar.”' }
    }
  },
  em_09_social_first_spark: {
    title: 'Sinal de Almas Afinadas',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Cumprimento Animado'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: { text: '“{{emergent.toneLine}} Vocês acabaram de se conhecer e já têm um ritmo tão alegre juntos.”' }
    }
  },

  // 10-12: Social Milestone (social:milestone)
  em_10_social_milestone_bond: {
    title: 'Um Marco num Laço que Cresce',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Marco de Amizade'},
      s5: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s6: {text: '{{emergent.causeLine}}'},
      s7: { text: '“{{emergent.toneLine}} Como vocês cultivaram esse vínculo no próprio tempo, ele é tão natural quanto firme.”' }
    }
  },
  em_11_social_milestone_quiet: {
    title: 'Lado a Lado sem Precisar de Palavras',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Confiança Serena'},
      s4: { text: 'Pela tranquilidade confortável entre {{emergent.actorNames}}, dava para ver que uma confiança verdadeira havia criado raiz.' },
      s5: { text: '“{{emergent.toneLine}} Ver amizades quentinhas florescerem em cada canto da oficina me faz tão feliz.”' }
    }
  },
  em_12_social_milestone_archive: {
    title: 'Seguindo as Pegadas da Amizade',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Registro de Memórias'},
      s3: {title: 'Memória de Amizade Guardada', text: '{{emergent.summary}}'},
      s4: { text: '“Reler nossas anotações diárias me lembra que cada laço aqui nasceu de dias reais vividos juntos.”' }
    }
  },

  // 13-15: Pet Awakened (pet:awakened)
  em_13_awaken_welcome: {
    title: 'O Dia em que um Novo Coração Bateu',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Registro de Despertar'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: { text: '“{{emergent.toneLine}} Vou guardar direitinho no nosso álbum o instante exato em que você abriu os olhos.”' }
    }
  },
  em_14_awaken_first_look: {
    title: 'Primeiro Olhar na Oficina Estelar',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Novo Companheiro'},
      s4: { text: 'Recém-desperto, {{emergent.actorNames}} observou curioso as janelas e prateleiras da oficina. A partir dali começou uma história inteiramente sua.' },
      s5: { text: '“Que coisas favoritas será que você vai descobrir aqui? Sem pressa — vamos aproveitar nossos dias juntos devagar.”' }
    }
  },
  em_15_awaken_quiet_breath: {
    title: 'Memória de um Primeiro Piscar',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Despertar Suave'},
      s4: { text: '{{emergent.summary}} Envolta em luz serena, uma pequena vida nova deu seu primeiro suspiro.' },
      s5: { text: '“Até o silêncio calmo do dia em que nos conhecemos é um tesouro que quero guardar para sempre.”' }
    }
  },

  // 16-18: Pet Evolved (pet:evolved)
  em_16_evolved_continuity: {
    title: 'Uma Evolução Nascida de Dias Juntos',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Memória de Evolução'},
      s5: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s6: { text: '“{{emergent.toneLine}} Mesmo que sua forma tenha florescido, cada lembrança que vivemos juntos segue tecida dentro de você.”' }
    }
  },
  em_17_evolved_new_stride: {
    title: 'Testando um Novo Passo',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Após Crescer'},
      s4: { text: 'Recém-evoluído, {{emergent.actorNames}} deu uma volta tranquila pela oficina testando a nova forma e o brilho, e logo voltou para Titi igualzinho antes.' },
      s5: { text: '“Crescer e mudar não tem nada de triste — é um futuro radiante se abrindo diante dos nossos olhos.”' }
    }
  },
  em_18_evolved_archive: {
    title: 'Registro de um Marco de Crescimento',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Registro de Crescimento'},
      s3: {title: 'Nota de Evolução', text: '{{emergent.summary}}'},
      s4: { text: '“Nunca vamos esquecer o quanto a oficina brilhou naquele dia.”' }
    }
  },

  // 19-21: Pet Fused (pet:fused)
  em_19_fused_new_life: {
    title: 'Uma Nova Vida Nascida de Dois Sonhos',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Nascimento por Fusão Onírica'},
      s5: { text: '{{emergent.summary}} Não como continuação de memórias alheias, um indivíduo inteiramente novo chegou à Oficina Estelar.' },
      s6: { text: '“{{emergent.toneLine}} Da página um em diante, vamos construir lembranças que pertençam só a você.”' }
    }
  },
  em_20_fused_first_wonder: {
    title: 'A Oficina por Olhos Novos',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Primeiros Passos'},
      s4: { text: 'Nascido pela Fusão Onírica, {{emergent.actorNames}} explorou a janela ensolarada e as estantes num ritmo inteiramente seu.' },
      s5: { text: '“Não precisa se comparar com ninguém. Vamos descobrir tudo o que {{focus.name}} ama, um dia de cada vez.”' }
    }
  },
  em_21_fused_archive: {
    title: 'Crônica de Sonhos Entrelaçados',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Registro de Nascimento'},
      s3: {title: 'Registro de Fusão Onírica', text: '{{emergent.summary}}'},
      s4: { text: '“Vamos registrar com carinho o milagre de sonhos distintos se harmonizando para acolher uma vida nova.”' }
    }
  },

  // 22-24: Region First Visit & Restored
  em_22_region_first_step: {
    title: 'O Dia em que Entramos em {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: '{{emergent.placeName}} · Primeira Expedição'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: { text: '“{{emergent.toneLine}} A emoção serena de conhecer uma paisagem nova nunca se apaga de verdade.”' }
    }
  },
  em_23_region_restored_celebration: {
    title: 'Os Sonhos Voltam a {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: '{{emergent.placeName}} · Registro de Restauração'},
      s5: {text: '{{emergent.summary}} {{emergent.causeLine}}'},
      s6: { text: '“{{emergent.toneLine}} A luz que reacendemos junto com {{emergent.actorNames}} continua circulando por aquela terra até hoje.”' }
    }
  },
  em_24_region_restored_afterglow: {
    title: 'Rastro de uma Região Restaurada',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Arquivo Regional'},
      s3: {title: 'Pegadas da Restauração', text: '{{emergent.summary}}'},
      s4: { text: '“Cada caminho de sonhos que restauramos um por um agora sustenta o mundo inteiro.”' }
    }
  },

  // 25-27: Skill Reaction in Region (region:skill_reaction)
  em_25_skill_reaction_harmony: {
    title: 'Instante Vivo em {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: '{{emergent.placeName}} · Resposta Ecológica'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: { text: '“{{emergent.toneLine}} Ver o dom de um companheiro harmonizar assim com a natureza da região é maravilhoso.”' }
    }
  },
  em_26_skill_reaction_causal: {
    title: 'Uma Mudança Desperta por um Dom',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Nota Ecológica'},
      s4: {text: '{{emergent.causeLine}} {{emergent.summary}}'},
      s5: { text: '“É fascinante como o rosto do mundo muda conforme quais companheiros caminham ao nosso lado.”' }
    }
  },
  em_27_skill_reaction_note: {
    title: 'Notas sobre Vento, Luz e Dons',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Bancada de Pesquisa'},
      s3: {title: 'Dons e Ecologia', text: '{{emergent.summary}}'},
      s4: { text: '“Quero passear por {{emergent.placeName}} de novo com todo tipo de companheiros diferentes.”' }
    }
  },

  // 28-30: Expedition Toy Found & Wildlife Meet
  em_28_toy_found_keepsake: {
    title: 'Um Brinquedo Adormecido em {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Brinquedo Encontrado'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: { text: '“{{emergent.toneLine}} Que alegria ter encontrado um brinquedo que alguém já guardou com tanto amor.”' }
    }
  },
  em_29_wildlife_meet_gentle: {
    title: 'Encontro Silvestre em {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: '{{emergent.placeName}} · Observação de Campo'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: { text: '“{{emergent.toneLine}} Ver os Toymel silvestres vivendo tão livres lá fora acalma meu coração.”' }
    }
  },
  em_30_expedition_memory_pair: {
    title: 'Pequena Maravilha Trazida para Casa',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Histórias de Viagem'},
      s4: { text: 'Como se lembrassem do que aconteceu em {{emergent.placeName}}, {{emergent.actorNames}} balançavam alegres de volta na oficina.' },
      s5: { text: '“Reviver em casa as pequenas maravilhas da estrada é uma das melhores partes de viajar.”' }
    }
  },

  // 31-33: Contest Won (contest:won)
  em_31_contest_applause: {
    title: 'Orgulho Sereno Depois do Palco',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Tarde de Festa'},
      s5: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s6: { text: '“{{emergent.toneLine}} Mais do que qualquer prêmio, ver {{focus.name}} brilhar e se divertir me deixa a mais feliz.”' }
    }
  },
  em_32_contest_relaxed: {
    title: 'De Volta à Almofada Após os Aplausos',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Descanso'},
      s4: { text: 'Mesmo depois de brilhar no palco, {{focus.name}} voltou para a oficina e se derreteu na almofada de sempre.' },
      s5: { text: '“Você foi incrível hoje! Descanse todo o tempinho extra que quiser.”' }
    }
  },
  em_33_contest_archive: {
    title: 'Página Lembrança de um Dia Radiante',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Álbum de Memórias'},
      s3: {title: 'Memória da Mostra', text: '{{emergent.summary}}'},
      s4: { text: '“Vamos guardar esse momento brilhante no palco entre nossas lembranças mais queridas.”' }
    }
  },

  // 34-36: Causal Action Origin & General Chain
  em_34_causal_ripple: {
    title: 'Ondas de um Pequeno Gesto',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Pequeno Começo'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '{{emergent.causeLine}}'},
      s6: { text: '“{{emergent.toneLine}} Um único gesto gentil e despretensioso alcança suavemente o que vem depois.”' }
    }
  },
  em_35_causal_chain_story: {
    title: 'Um Dia Entrelaçado na Oficina',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Fio de Instantes'},
      s4: { text: '{{emergent.causeLine}} Dentro da oficina, uma corrente espontânea de pequenos instantes respira com vida própria.' },
      s5: { text: '“Ficar imaginando que coincidência linda vai florescer a seguir me faz ansiar pelo amanhã.”' }
    }
  },
  em_36_causal_archive_fallback: {
    title: 'Um Marcador Guardado no Tempo',
    summary: '{{emergent.summary}}',
    locationLabel: 'Oficina Estelar · Crônica Viva',
    steps: {
      s1: {label: 'Oficina Estelar · Marcador de Arquivo'},
      s3: {title: 'Registro Preservado', text: '{{emergent.summary}}'},
      s4: { text: '“Mesmo quando detalhes miúdos se perdem, guardar um marcador verdadeiro do que aconteceu nos deixa reviver esse calor quando quisermos.”' }
    }
  }
};
