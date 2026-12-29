/* ==========================================================================
   BRAZILIAN PORTUGUESE STORY LOCALIZATION — SPECIES STORIES PART 1 (16 SPECIES, 36 EVENTS)
   ========================================================================== */

export const STORIES_SPECIES_PART1_PT_BR = {
  // 1. por: Poruru (3)
  sp_por_01_starlight_breath: {
    title: 'Respiração de uma Estrelinha de Cristal',
    summary: 'Na oficina ao entardecer, Titi observa Poruru pulsar suavemente o cristal estelar no peito.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Janela do Entardecer' },
      s4: { text: 'Na oficina em penumbra antes de as luminárias acenderem, o cristal estelar límpido no peito de {{focus.name}} começou a brilhar em um dourado suave e pálido.' },
      s5: { text: '“Piruru…!”' },
      s6: { text: 'Mexendo o pingente de estrela perto da orelha, {{focus.name}} reduziu baixinho o próprio brilho até iluminar apenas o chão bem ao redor das patinhas.' },
      s7: { text: '“Ah… você está diminuindo a luz para não ofuscar! Mesmo que o seu brilho acorde naturalmente no escuro, é você quem escolhe o quão suave quer brilhar.”' },
      s8: { title: 'Nota de Campo · Poruru', text: 'Os Poruru guardam luz de sonho nos cristais estelares do peito — mas quando e o quanto brilham depende do humor e da delicadeza de cada indivíduo.' }
    }
  },
  sp_por_02_shadow_lantern: {
    title: 'Uma Luz Guia nas Sombras',
    summary: 'Quando um botão de pérola rola sob uma prateleira, Poruru empresta sua luz estelar para achá-lo.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Sob a Mesa de Costura' },
      s4: { text: 'Um pequeno botão de pérola escapou da caixa de costura e sumiu lá no fundo da sombra embaixo da estante.' },
      s5: { text: '“Hmm, acho que vou precisar pegar uma lanterna para enxergar lá embaixo…”' },
      s6: { text: 'Bem nessa hora, {{focus.name}} saltou da mesa, com as orelhas atentas, e espiou a fresta estreita embaixo da prateleira.' },
      s7: { text: '“Piruru! Piru!”' },
      s9: { text: 'Sua cauda de fita estrela-cadente balançou, projetando um facho gentil que contornou o botão de pérola. {{focus.name}} o empurrou mansinho de volta para fora com uma patinha.' },
      s10: { text: '“Obrigada, {{focus.name}}! As notas da vovó chamavam os Poruru de ‘farol para amigos perdidos’ — você é mesmo confiável!”' }
    }
  },
  sp_por_03_ribbon_tail_dance: {
    title: 'Arco de uma Fita Estrela-Cadente',
    summary: 'Sob a claraboia estrelada, Poruru compara seu próprio brilho ao céu noturno enquanto balança a cauda.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Claraboia Noturna' },
      s4: { text: 'Enquanto a luz das estrelas descia pela claraboia, {{focus.name}} sentou-se no parapeito, contemplando o céu em silêncio com grandes olhos índigo-violeta.' },
      s5: { text: '“Piru… ruuu ✧”' },
      s6: {
        options: {
          quiet: 'Sentar em silêncio ao lado dele e olhar o mesmo céu',
          prism: 'Rolar uma pequena bolinha de gude por perto para misturar a luz'
        }
      },
      c_quiet: { text: 'Quando Titi se sentou ao seu lado, {{focus.name}} encostou com carinho a ponta da cauda de fita na manga dela em sereno conforto.' },
      c_prism: { text: 'A bolinha de gude dividiu a luz estelar de {{focus.name}} em sete cores, espalhando um pequeno mapa celeste pelo teto. {{focus.name}} sacudiu as orelhas encantado.' },
      join: { text: '“A luz dos Poruru pode lembrar as estrelas, mas a sua tem uma cor e um ritmo só seus, {{focus.name}}. Continue brilhando na intensidade que lhe fizer bem.”' }
    }
  },

  // 2. pap: Papillon (3)
  sp_pap_01_wind_key: {
    title: 'Uma Chave em Coração Movida pelo Vento',
    summary: 'Em resposta à brisa da janela, a chave de corda de Papillon começa a girar sozinha.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Janela Aberta' },
      s4: { text: 'Quando uma brisa doce entrou pela janela aberta, a chave de corda dourada em forma de coração nas costas de {{focus.name}} deu um estalo animado e começou a girar.' },
      s5: { text: '“Paff, au! ♪”' },
      s6: { text: 'Embora nenhuma mão a tivesse girado, suas asas translúcidas de borboleta se abriram cintilando, erguendo {{focus.name}} numa volta leve acima da mesa.' },
      s7: { text: '“Entendi… Quando você era um brinquedo, alguém precisava dar corda na sua chave. Agora você gira ela com a sua própria alegria, {{focus.name}}.”' },
      s8: { title: 'Nota de Campo · Papillon', text: 'A chave de corda de um Papillon não gira por ordem, mas com a brisa e o próprio entusiasmo. Até a inclinação das orelhas caídas ao sentir o vento varia de companheiro para companheiro.' }
    }
  },
  sp_pap_02_ribbon_chase: {
    title: 'Pega-Pega de Pluma e Fitas',
    summary: 'Rodopiando em torno de uma pluma no feixe de sol da tarde, Papillon a guia suavemente até a palma de Titi.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Sol da Tarde' },
      s4: { text: 'Quando um fiapinho de pluma subiu por um raio de sol, os olhos cor de pêssego de {{focus.name}} faiscaram enquanto ele dava uma pirueta ágil no ar.' },
      s5: { text: '“Au! Paff-paff! ♪”' },
      s6: { text: 'Sem jamais prendê-la, {{focus.name}} ergueu a pluma mais alto em redemoinhos brincalhões de vento — e depois a conduziu suavemente para pousar bem na palma de Titi.' },
      s7: { text: '“Nossa, você trouxe para me mostrar? Você não corre só atrás do vento — você brinca junto com ele!”' },
      s8: { text: '“Paff-uuun! ♪”' }
    }
  },
  sp_pap_03_cloud_breeze: {
    title: 'Sinalizador Acima das Nuvens',
    summary: 'Sentindo correntes distantes de nuvens, Papillon observa a oficina de uma viga alta antes de descer até Titi.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Ventos Voltados ao Mar de Nuvens Algodão' },
      s4: { text: 'Empoleirado em uma viga alta de madeira, {{focus.name}} inclinou suas longas orelhas caídas como um cata-vento, observando nuvens distantes cruzarem o céu.' },
      s5: { text: '“Paff… cuu…”' },
      s6: { text: 'Depois de fitar o horizonte por um instante, {{focus.name}} planou até o ombro de Titi e encostou a bochecha quentinha na dela com tranquilidade.' },
      s7: { text: '“A vontade de voar por céus distantes e a paz de saber que o lar está bem aqui — carregar os dois é o que deixa suas asas tão leves, {{focus.name}}.”' }
    }
  },

  // 3. mel: Meloro (3)
  sp_mel_01_heart_musicbox: {
    title: 'Compassos Captados pela Caixinha Coração',
    summary: 'Na oficina silenciosa, Meloro improvisa uma cadência suave ao lado de uma caixinha de música antiga.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Ao Lado da Caixinha de Música' },
      s4: { text: 'Diante da caixinha de música antiga, {{focus.name}} inclinou atentamente as orelhinhas redondas. Logo, notas límpidas como sininhos fluíram da caixinha em forma de coração no seu peito.' },
      s5: { text: '“Melooo… la-la ♪”' },
      s6: { text: 'Em vez de repetir a melodia fixa da caixa, sua canção passeou por uma harmonia calorosa e inesperada só sua.' },
      s7: { text: '“Não é a mesma música…! Dependendo do ar e de como você se sente, a sua melodia muda aos pouquinhos!”' },
      s8: { title: 'Nota de Campo · Meloro', text: 'Os Meloro traduzem pequenas ondas dos sonhos próximos em música pela caixinha no peito — sem ficarem presos a uma única partitura, cada um tece sua cadência gentil.' }
    }
  },
  sp_mel_02_lullaby_stitch: {
    title: 'Canção de Ninar para Notas Noturnas',
    summary: 'Enquanto Titi escreve até tarde da noite, Meloro toca uma canção de ninar tranquila ao seu lado.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Mesa de Pesquisa à Noite' },
      s4: { text: 'Sob a luminária noturna, enquanto Titi continuava escrevendo suas observações, {{focus.name}} se aproximou mansinho junto ao cotovelo dela.' },
      s5: { text: '“Melo… melooo… ♪”' },
      s6: { text: 'Sua pelagem lavanda macia balançou de leve enquanto uma canção de ninar calma e acolhedora tocava em seu peito.' },
      s7: { text: '“Hehe… Quase parece que você está dizendo ‘hora de descansar um pouquinho’. Sem nunca insistir, você faz toda a tensão derreter dos meus ombros.”' },
      s8: { text: 'No instante em que Titi pousou a caneta, {{focus.name}} fechou contente os olhinhos rosados e se enroscou na ponta da almofada.' }
    }
  },
  sp_mel_03_gold_embroidery: {
    title: 'Pontos Dourados e Harmonia da Oficina',
    summary: 'Ouvindo cada som gentil da oficina, Meloro tece um cantarolar suave para acompanhá-los.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Tapete da Janela' },
      s4: { text: 'O chiado baixo do destilador, o vento roçando o vidro, os tilintares miúdos da prateleira de frascos — {{focus.name}} encaixava um murmúrio delicado em cada som.' },
      s5: { text: '“Melo, la-la! ♪”' },
      s6: { text: '“Você transformou a oficina inteira em uma orquestra! Você não canta só para acalmar os outros — você realmente ama escutar o próprio som.”' }
    }
  },

  // 4. cot: Cottonlabi (2)
  sp_cot_01_sweet_nose: {
    title: 'Cauda Fofinha e Perfume Doce',
    summary: 'Mexendo o narizinho, Cottonlabi fareja um cristal de açúcar perdido embaixo da prateleira.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Prateleira de Materiais' },
      s4: { text: '{{focus.name}}, que parecia dormir pesado na almofada segundos antes, de repente deu um sacudão esperto em uma das orelhas curtas e caídas.' },
      s5: { text: '“Moff… snif-snif!”' },
      s6: { text: 'Seu corpinho rosado e redondo trotou direto para baixo da prateleira de materiais, cutucando de leve um pedacinho perdido de cristal de açúcar sob um papel.' },
      s7: { text: '“Incrível! Mesmo quando parece totalmente relaxado, o seu nariz nunca perde um cheirinho doce!”' }
    }
  },
  sp_cot_02_flower_root_nap: {
    title: 'Bordados de Flor num Raio de Sol',
    summary: 'Lembrando do perfume das flores da floresta, Cottonlabi se estica em um raio de sol de vitral quentinho.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Memórias da Floresta Estrela-Doce' },
      s4: { text: 'Onde a luz colorida do vitral formava uma poça no chão, {{focus.name}} deitou feliz de ladinho, recebendo o calor sobre o bordado branco de flores.' },
      s5: { text: '“Moffuuu… ♪”' },
      s6: { text: '“Esse raio de sol é tão gostoso quanto descansar perto das raízes fofas da floresta? Que carinha de paz sem pressa.”' }
    }
  },

  // 5. ber: Berriche (2)
  sp_ber_01_berry_fragrance: {
    title: 'Cauda de Morango e Círculo de Perfume',
    summary: 'Berriche ajeita seus babados ao lado de um frasco de vidro, perfumando o quarto com aroma doce de frutas vermelhas.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Prateleira de Exposição' },
      s4: { text: 'Olhando o próprio reflexo num frasco de vidro límpido, {{focus.name}} afofou com capricho o babado branco no peito e as orelhinhas com pontas de folha.' },
      s5: { text: '“Churu! ♪”' },
      s6: { text: 'Cada balanço da sua cauda de gema carmesim soltava um perfume fresco e doce como morangos maduros misturados a flores-de-açúcar.' },
      s7: { text: '“Hum, que cheirinho delicioso! Você já sabe como usar o seu perfume favorito ilumina o astral inteiro.”' }
    }
  },
  sp_ber_02_whimsical_gift: {
    title: 'Uma Flor Prensada Caprichosa',
    summary: 'Berriche escolhe uma pétala vistosa e a encaixa direitinho no canto do caderno de Titi.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Mesa de Pesquisa' },
      s4: { text: 'Depois de inspecionar todas as pétalas caídas perto do vaso, {{focus.name}} pegou a mais brilhante na boquinha e saltou direto para a mesa.' },
      s5: { text: '“Churun!”' },
      s6: { text: 'Ajeitando a pétala bem certinha na margem do caderno de Titi, {{focus.name}} deu uma sacudida elegante na cauda e correu de volta para o parapeito.' },
      s7: { text: '“Hehe, ficou com um pouquinho de vergonha? Obrigada, {{focus.name}} — vou usar como marcador da página de hoje.”' }
    }
  },

  // 6. lun: Lunarie (2)
  sp_lun_01_moon_ear_listen: {
    title: 'Orelhas Crescentes Ouvindo Ecos de Sonho',
    summary: 'Em uma noite de luar, a pedra da lua de Lunarie cintila baixinho enquanto ele vela pela oficina.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Janela ao Luar' },
      s4: { text: 'O luar prateado derramou-se sobre a longa pelagem clara de {{focus.name}}, fazendo a pedra da lua em sua testa cintilar como ondas quietas na água.' },
      s5: { text: '“Luuu… hum.”' },
      s6: { text: 'Suas orelhas curvadas em meia-lua se mexeram de leve enquanto seu véu lilás flutuava no ar parado — como quem vela pelos sonhos dos companheiros adormecidos sem acordar ninguém.' },
      s7: { text: '“O Oráculo não é sobre bisbilhotar, não é? É um brilho calmo que fica por perto sussurrando ‘está tudo bem’.”' }
    }
  },
  sp_lun_02_pearl_silence: {
    title: 'Horas Calmas de Pérola e Orvalho Lunar',
    summary: 'Lembrando do Jardim Coelho Lunar, Lunarie contempla sereno o reflexo da lua em uma bacia de água.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Memórias do Jardim Coelho Lunar · Lago de Prata' },
      s4: { text: 'Quando a lua apareceu na tigela de vidro com água, {{focus.name}} inclinou-se perto — com cuidado para não fazer seus enfeites de pérola tilintarem — e fitou a quietude prateada.' },
      s5: { text: '“Luuu… ✧”' },
      s6: { text: 'Olhando de volta para Titi com tranquila satisfação, tocou a superfície de leve com uma patinha, espalhando um anel suave pela água enquanto a noite acalmava.' },
      s7: { text: '“Dividir uma noite silenciosa assim com você parece o luxo mais gostoso do mundo, {{focus.name}}.”' }
    }
  },

  // 7. pri: Prismel (2)
  sp_pri_01_rainbow_wake: {
    title: 'Um Arco-Íris Deixado pelas Asas',
    summary: 'Planando pela luz do vitral, Prismel deixa um fino arco de sete cores flutuando pelo quarto.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Mezanino' },
      s5: { text: 'Quando suas asas com brilho de aurora cortaram um raio de sol, uma fita delicada de sete cores permaneceu flutuando no ar atrás de {{focus.name}}.' },
      s6: { text: '“Priiing! ✧”' },
      s7: { text: 'A gema de coração flutuante em seu peito deu um giro gracioso quando {{focus.name}} pousou na viga mais alta para olhar para baixo.' },
      s8: { text: '“Tão deslumbrante…! Não é um arco-íris preso em vitrine, mas um que nasce toda vez que você voa livre, {{focus.name}}.”' }
    }
  },
  sp_pri_02_prism_high_perch: {
    title: 'Descendo do Poleiro Alto',
    summary: 'Sempre fã das vigas altas, Prismel desce em espiral suave para partilhar luz prismática ao lado de Titi.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Céus Altos Cheios de Luz' },
      s4: { text: '{{focus.name}}, que costumava descansar lá no alto das prateleiras, desceu hoje em uma espiral macia até pairar bem ao alcance de Titi.' },
      s5: { text: '“Priii… hum ♪”' },
      s6: { text: 'Suas longas orelhas de brilho arco-íris roçaram de leve a mão dela enquanto sua cauda de fita projetava pequenos prismas nos frascos da mesa.' },
      s7: { text: '“Você desceu até aqui para fazer visita! Tanto a liberdade do céu alto quanto o descanso calmo aqui embaixo são seus, {{focus.name}}.”' }
    }
  },

  // 8. ete: Eternalabi (3)
  sp_ete_01_starry_window: {
    title: 'Um Pequeno Céu Estrelado por Dentro',
    summary: 'Dentro da janela de gema no peito de Eternalabi, uma nebulosa calma de ouro e azul-noite gira devagar.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Janela das Estrelas' },
      s5: { text: 'Bem fundo na janela transparente de joia no peito de {{focus.name}}, uma minúscula nebulosa azul-noite e dourada girava devagar como uma respiração serena.' },
      s6: { text: '“Eteru… ✧”' },
      s7: { text: 'Sua cauda — moldada como ponteiros de relógio e estrelas cadentes — traçou um arco silencioso, transformando até os grãozinhos de poeira no ar em poeira estelar.' },
      s8: { text: '“Então este é o ‘Coelho Guardião de Memórias’ de que a vovó escreveu… Mas você não tranca o passado — você o embala com carinho enquanto caminha adiante.”' }
    }
  },
  sp_ete_02_clock_tail_rhythm: {
    title: 'Ponteiros que Nunca Param',
    summary: 'O halo estelar de Eternalabi gira em harmonia gentil com o relógio de parede da oficina.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Memórias de um Relógio Estrelado' },
      s4: { text: 'Acompanhando com suavidade o pêndulo do relógio de parede, a coroa estelar flutuando acima de {{focus.name}} começou a girar lentamente.' },
      s5: { text: '“Eteruun… ✧”' },
      s6: { text: '“Mesmo com o tempo avançando, as memórias queridas nunca desbotam — é por isso que podemos dar o próximo passo sem medo. Olhar para você me faz sentir isso lá no fundo, {{focus.name}}.”' }
    }
  },
  sp_ete_03_gentle_crown: {
    title: 'Um Halo Estelar e um Carretel de Madeira',
    summary: 'O sereno Eternalabi revela um lado brincalhão, empurrando um velho carretel de madeira pelo chão.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Prateleira de Brinquedos' },
      s4: { text: 'Com toda a sua majestade serena, {{focus.name}} parou junto à prateleira mais baixa, cutucou um velho carretel de linha de madeira com o focinho e o viu rolar alegre pelo tapete.' },
      s5: { text: '“Eteru! ♪”' },
      s6: { text: '“Hehe… Podem até chamar a sua espécie de lendária, mas bem aqui na minha frente você é um companheiro vivo que adora brincadeiras simples.”' }
    }
  },

  // 9. mia: Myalotte (2)
  sp_mia_01_box_explorer: {
    title: 'Pequeno Explorador de Caixas Vazias',
    summary: 'Mergulhando de cabeça em uma caixa de suprimentos, Myalotte encontra um carretel de fio de prata sumido.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Perto da Caixa de Suprimentos' },
      s4: { text: 'Com um tinido alegre do guizo na coleira, só uma cauda cor de chá com leite ficou apontando para cima saindo da caixa vazia.' },
      s5: { text: '“Myaro! Mya!”' },
      s6: { text: 'Saltando para fora com os laços diferentes das orelhas balançando orgulhosos, {{focus.name}} empurrou um carretel de fio de prata com sua almofadinha em forma de flor.' },
      s7: { text: '“Ah! O fio de prata que eu estava procurando! Você pode até ter cara de arteiro, mas sempre descobre tesouros escondidos.”' }
    }
  },
  sp_mia_02_stitch_pride: {
    title: 'Marcas de Memória Costurada',
    summary: 'Quando Titi acaricia com carinho as costuras de pelúcia no flanco de Myalotte, ele responde com um ronronar gostoso.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Almofada de Veludo' },
      s4: { text: 'Parando no meio da limpeza, {{focus.name}} lambeu com capricho as costuras finas em seu flanco antes de se encostar quentinho no joelho de Titi.' },
      s5: { text: '“Myarooo… ronrom…”' },
      s6: { text: '“Esses pontinhos mostram o quanto alguém um dia segurou você com amor. E agora fazem parte do seu próprio pelo quentinho.”' }
    }
  },

  // 10. noa: Noiril (2)
  sp_noa_01_velvet_shadow: {
    title: 'Olhos Dourados na Janela Noturna',
    summary: 'Valorizando o silêncio, Noiril observa o ar da noite da prateleira à meia-luz.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Janela Noturna' },
      s4: { text: 'Na sombra de uma prateleira alta além do alcance do abajur, dois olhos dourados como a lua piscaram serenos enquanto a cauda bordada de estrelas de {{focus.name}} roçava o ar fresco da noite.' },
      s5: { text: '“Noa…”' },
      s6: { text: '“Não precisa vir até aqui se preferir ficar aí. Esse tempo calmo observando a noite é importante para você, {{focus.name}}.”' },
      s7: { text: 'Quando Titi sorriu sem invadir seu espaço, {{focus.name}} agitou de leve a gola de renda prateada e respondeu com uma piscada lenta e confiante.' }
    }
  },
  sp_noa_02_secret_trace: {
    title: 'Renda Prateada e um Pequeno Segredo',
    summary: 'Partilhando confiança silenciosa, Noiril rola um grãozinho de areia estelar do seu canto favorito até Titi.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Cantinho da Estante' },
      s4: { text: 'Do cantinho calmo da estante onde gostava de descansar sozinho, {{focus.name}} rolou mansinho um grão reluzente de areia estelar bem até o sapato de Titi.' },
      s5: { text: '“Noa… ♪”' },
      s6: { text: '“Está dividindo comigo um tesouro que achou? Mesmo quando fica quietinho no seu canto, você está sempre cuidando de todo mundo aqui.”' }
    }
  },

  // 11. mim: Mimolette (2)
  sp_mim_01_bloom_melody: {
    title: 'Notas de um Botão se Abrindo',
    summary: 'No instante em que um botão no vaso se abre junto à janela, a caixinha de pétalas de Mimolette toca um acorde alegre.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Vasos da Janela' },
      s4: { text: 'No segundo em que um botão no parapeito abriu suas pétalas, a caixinha de música em forma de pétala no peito de {{focus.name}} soou em uma tríade alegre e primaveril.' },
      s5: { text: '“Mimo! La-la-la! ♪”' },
      s6: { text: 'Balançando a coroa de flores de mimosa, {{focus.name}} ensaiou uns passinhos animados, com sua pelagem creme saltitando ao sol.' },
      s7: { text: '“Você transformou o tremor pequenino de uma flor desabrochando em canção! Graças a você, dá para ouvir a própria primavera bem aqui no quarto.”' }
    }
  },
  sp_mim_02_sunny_waltz: {
    title: 'Pequena Valsa ao Pôr do Sol',
    summary: 'Sempre animado, Mimolette suaviza sua melodia num murmúrio terno quando o entardecer tinge o chão.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Chão ao Pôr do Sol' },
      s4: { text: 'Embora tivesse cantado animado a tarde toda, quando o pôr do sol âmbar banhou o chão, {{focus.name}} balançou a fita verde-primavera e mudou para um murmúrio doce e sereno.' },
      s5: { text: '“Mimooo… hum-hum ♪”' },
      s6: { text: '“Você não é só alegre — você escolhe exatamente a música que combina com a hora do dia. Que ouvidos gentis você tem.”' }
    }
  },

  // 12. vel: Bell Puff (2)
  sp_vel_01_bell_wingbeat: {
    title: 'Bater de Asas e Sininho na Cabeça',
    summary: 'Redondinho como algodão-doce, Bell Puff tilinta baixinho ao surfar a corrente de ar da oficina.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Sob a Claraboia' },
      s4: { text: 'Tlim-tlim, tlim-tlim. Acompanhado de um tilintar clarinho, o redondinho {{focus.name}} bateu alegremente suas asas em forma de nuvem lá no alto.' },
      s5: { text: '“Tlim, puff! ♪”' },
      s6: { text: 'Mal pousou e já se encolheu numa bolinha fofa sobre a almofada, escondendo o biquinho amarelo-claro entre as penas.' },
      s7: { text: '“Bem coisa de um passarinho do Mar de Nuvens — quando a brisa está de bom humor, até o seu sininho soa ainda mais saltitante!”' }
    }
  },
  sp_vel_02_cloud_nap_chime: {
    title: 'Cochilo de Nuvem Redondinha',
    summary: 'A chavinha na barriga de Bell Puff descansa calma no ritmo da sua respiração aconchegante.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Ventos do Mar de Nuvens Algodão' },
      s4: { text: 'Quando Titi acariciou com cuidado suas peninhas macias sem esbarrar no sino no alto da cabeça, {{focus.name}} soltou um único tilintar baixo e tranquilo.' },
      s5: { text: '“Puffuuu… tlim…”' },
      s6: { text: '“Você parece despreocupado, mas sempre escolhe exatamente o cantinho onde se sente mais seguro para se enroscar.”' }
    }
  },

  // 13. arc: Arquill (2)
  sp_arc_01_star_feather: {
    title: 'Luz Estelar nas Pontas das Asas',
    summary: 'Arquill colhe a luz do sol perto da janela e plana para baixo deixando um brilho suave junto a uma prateleira escura.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Estante Alta' },
      s5: { text: 'Abrindo as asas no alto da estante, {{focus.name}} colheu a claridade até as pontas de cristal estelar das suas penas reluzirem em ouro puro.' },
      s6: { text: '“Kyurii! ✧”' },
      s7: { text: 'Arrastando longas plumas de cauda como um cometa, ele planou suave até o canto sombrio de armazenamento, deixando ali uma poça macia de luz estelar.' },
      s8: { text: '“Trazer a luz colhida lá do alto para os cantinhos escuros… Você tem olhos que enxergam longe e um coração muito generoso.”' }
    }
  },
  sp_arc_02_tail_comet: {
    title: 'Descanso para Olhos que Enxergam Longe',
    summary: 'Arrojado nas expedições, Arquill relaxa tranquilo ao lado da lanterna quentinha de volta em casa.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Ao Lado da Lanterna' },
      s4: { text: 'À luz mansa da lanterna, {{focus.name}} alisou com paciência, uma por uma, suas penas azul-celeste e douradas.' },
      s5: { text: '“Kyuru…”' },
      s6: { text: '“Você voa tão destemido lá fora no céu, mas bem aqui até as pontas das suas asas parecem relaxadas. Descanse o quanto quiser antes da próxima viagem.”' }
    }
  },

  // 14. gem: Gemina (2)
  sp_gem_01_crystal_tuning: {
    title: 'Orelhas de Cristal e o Destilador',
    summary: 'Percebendo uma leve vibração no Destilador Arcano, Gemina o afina suavemente de volta à harmonia.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Destilador Arcano' },
      s4: { text: 'No instante em que uma serpentina de vidro do Destilador Arcano deu o menor estremecimento, as longas orelhas de cristal de {{focus.name}} apontaram direto para o som.' },
      s5: { text: '“Kyuing, kon!”' },
      s6: { text: 'Com um toque delicado de sua cauda em forma de varinha estelar na trava, o tremor sumiu e a luz límpida de Yumel voltou a fluir serena.' },
      s7: { text: '“Uau…! Você percebeu o descompasso e afinou antes mesmo de eu notar! O fluxo de magia soa como música para os seus ouvidos?”' }
    }
  },
  sp_gem_02_gem_row: {
    title: 'Fileiras Certinhas no Prato de Cristal',
    summary: 'Meticuloso, Gemina organiza lascas de cristal por cor e brilho só para vê-las reluzir.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Prato de Cristal' },
      s4: { text: 'Diante do Prato de Cristal, a raposinha de cristal rosa-claro {{focus.name}} alinhou pedacinhos de quartzo em ordem certinha, do menor ao maior.' },
      s5: { text: '“Kon! ♪”' },
      s6: { text: '“Que graça…! Não é só capricho — você adora ver todos os brilhinhos refletindo uns nos outros, não é?”' }
    }
  },

  // 15. gran: Granitte (2)
  sp_gran_01_gentle_strength: {
    title: 'Força Gentil de Cristal Menta',
    summary: 'Depois de mover uma caixa pesada sem esforço, Granitte dá uma volta larga para não pisar numa pétala caída.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Canto de Suprimentos' },
      s4: { text: 'Vendo Titi tentar arrastar um caixote pesado cheio de metal arcano, {{focus.name}} trotou até lá, encostou de leve o chifre de cristal na lateral e o deslizou mansinho até a parede.' },
      s5: { text: '“Grann! Brrru!”' },
      s6: { text: 'Ao avistar uma pequena flor prensada no chão na volta, {{focus.name}} desviou cuidadosamente suas patinhas firmes num arco bem largo ao redor dela.' },
      s7: { text: '“Tão forte, e ainda assim tão cuidadoso para não machucar nem a menor florzinha. Essa delicadeza é o que há de mais admirável em você, {{focus.name}}!”' }
    }
  },
  sp_gran_02_steady_steps: {
    title: 'Juntas Douradas e Passos Tranquilos',
    summary: 'O passo firme e sem pressa de Granitte enche Titi de tranquila confiança.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Memórias da Gruta das Gemas' },
      s4: { text: 'Fosse carregando materiais pesados ou apenas rondando a oficina, o passo de {{focus.name}} nunca vacilava, com seus cristais verde-menta brilhando serenos.' },
      s5: { text: '“Brrru! ♪”' },
      s6: { text: '“Não precisa correr para ser confiável. Ter um companheiro que caminha firme ao nosso lado faz tudo parecer seguro.”' }
    }
  },

  // 16. coro: Coropapi (2)
  sp_coro_01_heart_nose_share: {
    title: 'Narizinho de Coração e Frutinhas Divididas',
    summary: 'Achando uma castanha doce da mata, Coropapi a rola direto aos pés de Titi para dividir antes de morder.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Perto da Cesta' },
      s4: { text: 'Avistando uma castanha doce que rolou da cesta, {{focus.name}} abanou a cauda com entusiasmo, balançando o detalhe de pétalas nas costas.' },
      s5: { text: '“Koro! Au-au!”' },
      s6: { text: 'Em vez de devorá-la sozinho, empurrou o petisco bem até o sapato de Titi com seu focinho em forma de coração e olhou para cima radiante.' },
      s7: { text: '“Para quem ama tanto lanchinhos, você sempre quer dividir a alegria primeiro! Vem cá, vamos partir meio a meio.”' }
    }
  },
  sp_coro_02_petal_sprint: {
    title: 'Orelhas de Folha em Ronda Animada',
    summary: 'Depois de correr feliz pela oficina, Coropapi se enrosca satisfeito para um cochilo merecido.',
    locationLabel: 'Oficina Estelar',
    steps: {
      s1: { label: 'Oficina Estelar · Tapete' },
      s4: { text: 'Depois de dar três voltas animadas pela oficina com as orelhas bordadas de folhas esvoaçando, {{focus.name}} soltou um suspiro contente e se jogou direto na almofada.' },
      s5: { text: '“Korooo… au ♪”' },
      s6: { text: '“Brincar com todo o coração e descansar com todo o coração! Só ter você aqui já deixa a oficina inteira mais leve, {{focus.name}}.”' }
    }
  }
};
