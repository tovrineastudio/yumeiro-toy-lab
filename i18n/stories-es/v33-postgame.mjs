/* ==========================================================================
   SPANISH STORY LOCALIZATION — VER.3.3 POST-GAME STORY (ARCS 1–6 — 20 EVENTS)
   ========================================================================== */

export const STORIES_POSTGAME_ES = {
  /* ------------------------------------------------------------------------
     Arco 1: Una nueva mañana en el taller (pg_arc1 — 3 events)
     ------------------------------------------------------------------------ */
  pg_01_01_new_morning: {
    title: 'Una nueva mañana',
    locationLabel: 'Taller Estelar · Nueva mañana',
    summary: 'En el Taller Estelar tras regresar el Ciclo de Sueños, Titi saluda una mañana serena más allá del fin de su encargo.',
    steps: {
      pg1_1_1: {
        bgLabel: 'Taller Estelar',
        text: 'Desde que la luz onírica volvió a recorrer las seis regiones, los rayos matutinos que entraban por la ventana del Taller Estelar traían un matiz más cálido y suave.'
      },
      pg1_1_2: {
        text: '«Buenos días, {{leader.name}}… ¿No sientes hoy el aire más ligero que de costumbre?»'
      },
      pg1_1_3: {
        text: 'Sobre la mesa, {{leader.name}} movió satisfecho sus orejas y alas, acercando el hocico a las tenues motas de Yumel que entraban desde afuera.'
      },
      pg1_1_4: {
        text: '«Cuando terminamos de restaurar desde el Bosque Dulceestrella hasta la Feria, una pequeña parte de mí se preguntó si mi tarea aquí había concluido.»'
      },
      pg1_1_5: {
        text: '«¡Pero qué equivocada estaba! Todos siguen desperezándose, inventando juegos y viviendo aquí, y el propio mundo respira hoy con un compás recién estrenado.»'
      },
      pg1_1_6: {
        text: 'La mañana posterior a una gran labor no era un final, sino un comienzo sereno. En una esquina del escritorio reposaba un diario de investigación nuevo, aún sin abrir.'
      }
    }
  },

  pg_01_02_blank_research_page: {
    title: 'Una página en blanco',
    locationLabel: 'Taller Estelar · Mesa de estudio',
    summary: 'Titi abre una página limpia, iniciando estudios nacidos no del deber, sino de su propia curiosidad.',
    steps: {
      pg1_2_1: {
        text: 'Junto a su gastado cuaderno, Titi abrió un nuevo volumen encuadernado en cuero: páginas de pergamino en blanco sin una sola gota de tinta.'
      },
      pg1_2_2: {
        text: '«Hasta ahora siempre perseguía una meta urgente: “debo restaurar los sueños detenidos” o “necesito seguir las notas de la abuela”.»'
      },
      pg1_2_3: {
        text: '«Desde hoy nadie me mete prisa por escribir nada. Todo lo que me haga preguntarme “¿por qué?” o “¡quiero saber más!” podré anotarlo con mis propias palabras.»'
      },
      pg1_2_4: {
        text: 'Sosteniendo la pluma sobre el pergamino, Titi pensó en el deseo que quería confiar a la primera línea.',
        options: {
          wonder: 'Quiero descubrir todas las pequeñas maravillas de mis compañeros',
          world: 'Quiero observar cómo sigue creciendo nuestro mundo restaurado'
        }
      },
      pg1_2_br_a: {
        text: '«¡Sí! Cada pequeña costumbre y sentir que hace únicos a {{leader.name}} y a los demás: atesoremos y anotemos cada hallazgo uno por uno.»'
      },
      pg1_2_br_b: {
        text: '«¡Sí! Ver cómo las seis regiones despiertas y las vidas que las habitan resuenan entre sí: quiero presenciarlo con mis propios ojos.»'
      },
      pg1_2_5: {
        title: 'Primera línea del nuevo diario',
        text: '«Estudios de Convivencia: Nuevo capítulo — Registro de preguntas nuevas descubiertas junto a mis compañeros, más allá de los sueños heredados.»'
      }
    }
  },

  pg_01_03_small_question: {
    title: 'Desde una pequeña pregunta',
    locationLabel: 'Taller Estelar',
    summary: 'Se abren tres nuevos caminos en el diario: Estudios avanzados, Guía de Fenómenos Mágicos y Observación libre.',
    steps: {
      pg1_3_1: {
        text: '«Ya que empezamos de cero, me gustaría ordenar nuestras próximas observaciones en seis campos claros.»'
      },
      pg1_3_2: {
        text: '«Vida e Individualidad, Dones y Resonancia, Amistad y Convivencia, Regiones y Ecología, Sueños y Memoria, y Ciclo de Sueños: ¡seis puertas para explorar a nuestro ritmo!»'
      },
      pg1_3_3: {
        text: 'Titi reservó además páginas para una Guía de Fenómenos Mágicos —donde anotar los prodigios brillantes del taller y las regiones— y márgenes de Observación libre para hallazgos imprevistos.'
      },
      pg1_3_4: {
        text: '«Sin ninguna prisa. Paseando con {{leader.name}} y todos, fijándonos en los detalles y comparando notas: ¡podremos ordenarlo todo en Estudios dentro del Diario!»'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Arco 2: Continuar la investigación heredada (pg_arc2 — 3 events)
     ------------------------------------------------------------------------ */
  pg_02_01_grandmothers_margin: {
    title: 'Los márgenes de la abuela',
    locationLabel: 'Taller Estelar · Estante de archivo',
    summary: 'Al releer los cuadernos de Celestia, Titi nota espacios en blanco dejados a propósito al final de cada capítulo.',
    steps: {
      pg2_1_1: {
        text: 'Mientras esbozaba sus nuevos estudios, Titi bajó con cuidado los viejos volúmenes de Celestia y volvió a pasar sus páginas.'
      },
      pg2_1_2: {
        text: '«Vaya… Antes no me había fijado, pero la abuela dejó un espacio en blanco al final de absolutamente cada capítulo.»'
      },
      pg2_1_3: {
        speaker: 'Notas de Celestia',
        title: 'Archivo de preservación · Nota al margen',
        text: '«Preservar es solo un refugio para resguardar la vida y la memoria durante una tormenta. Cuando los sueños vuelvan a circular, alguien con ojos más frescos que los míos escribirá las páginas que siguen.»'
      },
      pg2_1_4: {
        text: '«Así que era por eso… La abuela nunca pensó que sus cuadernos fueran la última palabra.»'
      },
      pg2_1_5: {
        text: 'Lo que Celestia había dejado no era una respuesta cerrada, sino márgenes abiertos que invitaban a la siguiente investigadora a mirar de nuevo con ojos propios.'
      }
    }
  },

  pg_02_02_questions_not_answers: {
    title: 'Preguntas, no respuestas',
    locationLabel: 'Taller Estelar · Escritorio nocturno',
    summary: 'Releyendo las notas de su abuela como hipótesis, Titi decide heredar preguntas en lugar de respuestas fijas.',
    steps: {
      pg2_2_1: {
        bgLabel: 'Taller Estelar · Noche',
        text: 'Bajo la cálida luz de la lámpara, Titi colocó los antiguos registros de Celestia junto a sus primeros apuntes de estudio avanzado.'
      },
      pg2_2_2: {
        text: '«Oye, {{leader.name}}… En la época de la abuela los sueños se escapaban, así que “cómo mantenerlos a salvo” tenía que ir primero.»'
      },
      pg2_2_3: {
        text: '«Por eso no basta con copiar sus antiguas conclusiones para la Yumelia de hoy. Quiero leer sus notas como queridas hipótesis y comprobarlas de nuevo junto a mis compañeros.»'
      },
      pg2_2_4: {
        text: '«Incluso si hallamos resultados distintos ahora, eso no significa que la abuela se equivocara: significa que el mundo avanzó de verdad.»'
      },
      pg2_2_5: {
        text: 'Sobre la mesa, {{leader.name}} dejó escapar un suave tintineo como un asentimiento. Heredar un estudio no era repetir el pasado, sino sostener la pregunta con manos propias.'
      }
    }
  },

  pg_02_03_my_observation_log: {
    title: 'Mi propio cuaderno de campo',
    locationLabel: 'Taller Estelar',
    summary: 'Tras reunir varios estudios avanzados, Titi halla su propia voz como investigadora junto a la de su abuela.',
    steps: {
      pg2_3_1: {
        text: 'Tras varios estudios avanzados, el nuevo diario de Titi se había vuelto agradablemente grueso con marcapáginas, bocetos y notas sueltas.'
      },
      pg2_3_2: {
        text: '«¡Mira, {{leader.name}}! Cuando alineo “lo que observé”, “lo que destacó al comparar” y “lo que sigue siendo misterio”, ¡no dejan de brotar nuevas preguntas!»'
      },
      pg2_3_3: {
        text: '«La letra de la abuela era siempre serena y recta, mientras mi cuaderno está lleno de huellitas y rodeos… Pero quizá justo eso lo convierte en mi investigación.»'
      },
      pg2_3_4: {
        text: 'No perseguir la sombra de nadie, sino reunir apuntes sinceros caminando junto a sus compañeros: esa confianza fue el viento que la llevó de vuelta por las seis regiones.'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Arco 3: Volver a los seis sueños (pg_arc3 — 6 events)
     ------------------------------------------------------------------------ */
  pg_03_01_sugar_flowers_again: {
    title: 'Flores de azúcar renacidas',
    locationLabel: 'Bosque Dulceestrella · Fuente Flor de Azúcar',
    summary: 'Al volver al Bosque Dulceestrella restaurado, Titi comprueba que el brotar de los sueños florece de nuevo.',
    steps: {
      pg3_1_1: {
        bgLabel: 'Bosque Dulceestrella',
        text: 'Al adentrarse de nuevo en el Bosque Dulceestrella, Titi encontró las flores antes caídas meciéndose vivaces, sosteniendo gotitas de luz como rocío matinal.'
      },
      pg3_1_2: {
        text: '«Vaya… ¡Todo el bosque huele completamente distinto a nuestra primera visita! No solo dulce, sino fresco y vivo, como brotes recién nacidos.»'
      },
      pg3_1_3: {
        text: 'Cuando {{leader.name}} se detuvo junto a la fuente, diminutas burbujas de luz subieron del agua clara y se fundieron con suavidad en los pétalos.'
      },
      pg3_1_4: {
        text: '«Este es de verdad el lugar donde nacen y crecen los sueños. No repiten las mismas flores sin más: cada día brotan colores nuevos. ¡Anotémoslo bien!»'
      },
      pg3_1_5: {
        title: 'Nota regional · Bosque Dulceestrella',
        text: 'Papel: Nacimiento y crecimiento de sueños. La Fuente Flor de Azúcar mana Yumel con constancia, nutriendo flores y Toymel silvestres.'
      }
    }
  },

  pg_03_02_what_rainbow_carries: {
    title: 'Lo que lleva el arcoíris',
    locationLabel: 'Mar de Nubes Algodón · Telar del Arcoíris',
    summary: 'De vuelta en el Mar de Nubes Algodón, Titi observa cómo vientos y arcoíris reparten sueños por toda Yumelia.',
    steps: {
      pg3_2_1: {
        bgLabel: 'Mar de Nubes Algodón',
        text: 'Por el cielo del Mar de Nubes Algodón se tendían arcos luminosos de arcoíris enlazando suavemente las islas de nubes flotantes.'
      },
      pg3_2_2: {
        text: '«Cuando el Telar del Arcoíris estaba parado, todo el cielo de allá se sentía tan callado… ¡Ahora parece que el propio viento lleva cintas de color!»'
      },
      pg3_2_3: {
        text: 'Mientras {{leader.name}} entrecerraba los ojos feliz ante la brisa, suaves haces de luz venidos del bosque se abrían sobre las nubes rumbo a cumbres y lagos lejanos.'
      },
      pg3_2_4: {
        text: '«No acapararlo en un solo lugar, sino entregarlo donde hace falta: esa es la vocación de este cielo. Como un puente amable que lleva un sueño hasta alguien lejano.»'
      },
      pg3_2_5: {
        title: 'Nota regional · Mar de Nubes Algodón',
        text: 'Papel: Transporte y entrega de sueños. Las corrientes nacidas del Telar del Arcoíris reparten el Yumel de manera equilibrada por toda Yumelia.'
      }
    }
  },

  pg_03_03_crystals_holding_light: {
    title: 'Cristales que acunan la luz',
    locationLabel: 'Gruta de Gemas · Pilar de Cristal',
    summary: 'Al volver a la Gruta de Gemas, Titi contempla resguardo y liberación suave conviviendo en armonía.',
    steps: {
      pg3_3_1: {
        bgLabel: 'Gruta de Gemas',
        text: 'El pilar de cristal que antes permanecía helado en silencio ahora respiraba despacio, acogiendo la luz sobrante y devolviendo un suave resplandor por la galería.'
      },
      pg3_3_2: {
        text: '«Cuando leí por primera vez los apuntes de preservación de la abuela aquí, recuerdo haberme preguntado si “guardar” y “encerrar” eran lo mismo.»'
      },
      pg3_3_3: {
        text: 'Al acercarse {{leader.name}} al pilar tallado, una luz tenue latió en el cristal puro y respondió con un diminuto tañido cristalino.'
      },
      pg3_3_4: {
        text: '«Hoy los cristales cuentan otra historia. Resguardan recuerdos queridos sin romperlos, pero comparten su luz cuando el mundo la necesita. Proteger y dejar fluir sí pueden ir juntos.»'
      },
      pg3_3_5: {
        title: 'Nota regional · Gruta de Gemas',
        text: 'Papel: Resguardo y liberación serena. Los cristales amortiguan el Yumel excedente y lo liberan poco a poco en horas calmas o zonas necesitadas.'
      }
    }
  },

  pg_03_04_overlapping_songs: {
    title: 'Cantos que se superponen',
    locationLabel: 'Lago Soda de Sirenas · Escenario Caracola',
    summary: 'De vuelta en el Lago Soda de Sirenas, Titi escucha voces y dones distintos entretejer una rica armonía.',
    steps: {
      pg3_4_1: {
        bgLabel: 'Lago Soda de Sirenas',
        text: 'Finas burbujas de soda subían sin pausa del agua clara mientras melodías suaves se superponían como ondas brillantes en torno al Escenario Caracola.'
      },
      pg3_4_2: {
        text: '«¡Escucha con atención, {{leader.name}}! No es una sola canción: el agua, la brisa, las voces de los compañeros silvestres… ¡Cada voz tiene un tono distinto y ninguna choca!»'
      },
      pg3_4_3: {
        text: 'Cuando {{leader.name}} sumó una nota suave, las ondas destellaron un instante en oro, fundiéndose con un eco dulce llegado tras las rocas lejanas.'
      },
      pg3_4_4: {
        text: '«Nadie tiene que ser idéntico. Atributos distintos, talentos distintos, corazones distintos: justo por ser diferentes, encontrarnos crea un acorde nuevo.»'
      },
      pg3_4_5: {
        title: 'Nota regional · Lago Soda de Sirenas',
        text: 'Papel: Resonancia y diversidad. Corrientes distintas de Yumel y voces vivas se superponen sin discordia, tejiendo armonías más ricas.'
      }
    }
  },

  pg_03_05_dreams_from_memory: {
    title: 'Sueños nacidos del recuerdo',
    locationLabel: 'Jardín Conejo Lunar · Reloj Lunar',
    summary: 'Al volver al Jardín Conejo Lunar, Titi ve cómo la memoria bendice el futuro en lugar de atarlo al pasado.',
    steps: {
      pg3_5_1: {
        bgLabel: 'Jardín Conejo Lunar',
        text: 'Alrededor del Reloj Lunar en marcha serena, pálidas flores lunares abrían sus pétalos bañando el jardín en calma luz de plata.'
      },
      pg3_5_2: {
        text: '«Todavía recuerdo cómo se me encogió el pecho la noche en que escuché aquí el Eco de Sueño de la abuela.»'
      },
      pg3_5_3: {
        text: '«Pero viendo girar ahora el Reloj Lunar, por fin lo comprendo. Los recuerdos no son cadenas que nos retenían en el pasado.»'
      },
      pg3_5_4: {
        text: 'Junto a las patas de {{leader.name}}, un brote nuevo se alzaba despacio junto a un pétalo caído: la tierra tocada por la luna pasada nutría en silencio la siguiente floración.'
      },
      pg3_5_5: {
        text: '«Porque alguien atesoró un recuerdo, un sueño enteramente nuevo puede echar raíces justo encima… Abuela, he recibido de verdad lo que me confiaste.»'
      },
      pg3_5_6: {
        title: 'Nota regional · Jardín Conejo Lunar',
        text: 'Papel: Memoria y legado. Bajo el Reloj Lunar en marcha, los recuerdos no son quietud, sino tierra fértil donde brotan los sueños del mañana.'
      }
    }
  },

  pg_03_06_turning_mainspring: {
    title: 'El resorte que sigue girando',
    locationLabel: 'Feria de Sueños Olvidados · Gran Resorte de los Sueños',
    summary: 'De vuelta en la Feria de Sueños Olvidados, Titi contempla la síntesis y el renacer que unen las seis regiones.',
    steps: {
      pg3_6_1: {
        bgLabel: 'Feria de Sueños Olvidados',
        text: 'Los faroles de la noria trazaban arcos lentos en el cielo nocturno mientras el vals del carrusel marcaba el pulso constante del Gran Resorte de los Sueños.'
      },
      pg3_6_2: {
        text: '«¡De verdad sigue girando! Ya nadie tiene que darle cuerda a la fuerza: las luces de las seis regiones se sostienen entre sí y mantienen vivo el resorte.»'
      },
      pg3_6_3: {
        text: 'Por los engranajes en marcha fluían el dulzor del bosque, los arcoíris de las nubes, la luz de la gruta, la melodía del lago y la luna del jardín fundidos en un solo cauce.'
      },
      pg3_6_4: {
        text: '«Este lugar llamado “olvidado” ya no es un final, sino una estación hacia nuevos comienzos. ¡Anotemos fielmente este ciclo vivo en nuestro libro!»'
      },
      pg3_6_5: {
        title: 'Nota regional · Feria de Sueños Olvidados',
        text: 'Papel: Síntesis y renacer. Corrientes distintas de cinco regiones confluyen en el Gran Resorte y regresan al mundo cerrando el ciclo vivo de Yumelia.'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Arco 4: Pequeñas vidas, grandes hallazgos (pg_arc4 — 3 events)
     ------------------------------------------------------------------------ */
  pg_04_01_nameless_individuality: {
    title: 'Individualidad sin etiqueta',
    locationLabel: 'Taller Estelar · Banco de observación',
    summary: 'Titi reflexiona sobre cómo las costumbres y el recorrido de cada Toymel superan cualquier ficha de catálogo.',
    steps: {
      pg4_1_1: {
        bgLabel: 'Taller Estelar',
        text: 'Mientras redactaba notas para Vida e Individualidad, Titi dejó la pluma suspendida mirando a sus compañeros moverse en libertad por el taller.'
      },
      pg4_1_same_species: {
        text: '«Jeje, ¿no es asombroso? ¡Incluso compañeros de la misma especie en el Grimorio tienen rincones favoritos y gestos de sorpresa totalmente distintos!»'
      },
      pg4_1_same_2: {
        text: 'Aunque compartían la misma forma de orejas o alas, los senderos recorridos y las horas vividas habían esculpido a cada uno en un ser inconfundible.'
      },
      pg4_1_distinct_individuals: {
        text: '«El Grimorio enumera rasgos y atributos de especie, pero al mirarte, {{leader.name}}, siento que esas líneas apenas cuentan la mitad de quién eres de verdad.»'
      },
      pg4_1_dist_2: {
        text: 'Los {{petCount}} compañeros que compartían hoy el Taller Estelar llevaban cada uno sus pequeñas manías e historias propias, sin importar su especie.'
      },
      pg4_1_common: {
        text: '«El nombre de la especie es solo la puerta de entrada. Lo que importa es mirar al compañero que tienes delante: riendo, descansando y viviendo hoy.»'
      },
      pg4_1_end_note: {
        title: 'Nota de campo · Vida e Individualidad',
        text: 'Ningún Toymel cabe entero en una ficha. El día en que despertó, los cuidados recibidos y los rincones que elige cultivan una individualidad irrepetible.'
      }
    }
  },

  pg_04_02_light_beyond_one: {
    title: 'Luz más allá de una sola fuerza',
    locationLabel: 'Taller Estelar · Mesa de afinación',
    summary: 'Titi ahonda en su comprensión de la resonancia: cómo dones complementarios armonizan entre sí y con la naturaleza.',
    steps: {
      pg4_2_1: {
        text: 'Extendiendo sus apuntes de Dones y Resonancia, Titi recorrió con el dedo el registro de cada talento compartido por sus compañeros en expedición.'
      },
      pg4_2_2: {
        text: '«Vuelo, Nado, Luz, Canto, Fuerza, Arcano… Cada don es maravilloso por sí solo. ¡Tu {{leader.skill}}, {{leader.name}}, nos ha ayudado más veces de las que puedo contar!»'
      },
      pg4_2_3: {
        text: '«Pero en nuestros viajes noté algo aún más hermoso: cuando un don abre camino y un compañero con otro talento se sitúa a su lado, la luz y el aire responden con más calidez.»'
      },
      pg4_2_4: {
        text: 'No era solo suplir carencias: una resonancia nueva nacía únicamente al encontrarse naturalezas distintas. Era la prueba viva vislumbrada en el Lago Soda de Sirenas.'
      },
      pg4_2_5: {
        text: '«No “qué don es más fuerte”, sino “cómo caminar juntos para resonar con el mundo”. ¡Esa es una de las respuestas que buscaba mi investigación!»'
      }
    }
  },

  pg_04_03_living_together: {
    title: 'Qué significa compartir hogar',
    locationLabel: 'Taller Estelar · Tarde',
    summary: 'Más allá de investigadora y objeto de estudio, Titi atesora el calor de compartir el Taller Estelar como hogar.',
    steps: {
      pg4_3_1: {
        bgLabel: 'Taller Estelar · Velada reunida',
        text: 'Cálidas lámparas se encendieron por el Taller Estelar al volver de una expedición. En bancos y cojines, los compañeros descansaban a su manera.'
      },
      pg4_3_sim_friends: {
        text: '«Mira: {{friendPair.a.name}} y {{friendPair.b.name}} se acurrucaron a descansar juntos con tanta naturalidad… sin que yo se lo pidiera nunca.»'
      },
      pg4_3_sim_2: {
        text: 'Sin una sola palabra, igualaban su compás, respetaban el espacio ajeno y compartían los rincones donde se sentían más seguros.'
      },
      pg4_3_party_bond: {
        text: '«Ya sea tomando aliento en plena expedición o estirándonos de vuelta en el taller, tener cerca a {{partyNames}} siempre entibia toda la estancia.»'
      },
      pg4_3_party_2: {
        text: 'Caminar juntos, mirar los mismos horizontes y volver bajo el mismo techo: esa calma repetida tejía una confianza más honda que cualquier discurso.'
      },
      pg4_3_common: {
        text: '«Este no es solo un laboratorio para estudiar Toymel, ¿verdad? Es nuestro hogar: un sitio para vivir juntos y recibir el mañana.»'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Arco 5: Cuando los recuerdos se vuelven sueños (pg_arc5 — 3 events)
     ------------------------------------------------------------------------ */
  pg_05_01_first_page: {
    title: 'La primera página',
    locationLabel: 'Taller Estelar · Álbum de Recuerdos',
    summary: 'Abriendo la primera página del Álbum de Recuerdos, Titi evoca el día en que la vida latió en un juguete dormido.',
    steps: {
      pg5_1_1: {
        text: 'Para ordenar sus apuntes de Sueños y Memoria, Titi abrió con suavidad el Álbum de Recuerdos de su escritorio por la primera página.'
      },
      pg5_1_verified: {
        text: '«Aquel primer día, el instante en que {{starter.name}} despertó en el Taller Estelar… Sentir ese pequeño latido en mis manos fue lo que me dio valor para recorrer toda Yumelia.»'
      },
      pg5_1_common_fallback: {
        text: '«Aquel primer día, el instante en que mi primer compañero despertó en el Taller Estelar… Sentir ese pequeño latido en mis manos me dio valor para recorrer Yumelia.»'
      },
      pg5_1_after: {
        text: '«Al repasar las páginas, los comienzos son siempre tan pequeños y suaves. Remendar un solo juguete con mimo, acercar la mano a su Núcleo de Sueño: todo nació de ese paso sereno.»'
      },
      pg5_1_end_nar: {
        text: 'Intacta frente al tiempo, aquella primera página seguía arrojando suave luz sobre la raíz de cada encuentro posterior.'
      }
    }
  },

  pg_05_02_changing_form_continuing_memory: {
    title: 'Formas que cambian, memoria intacta',
    locationLabel: 'Taller Estelar · Álbum de Recuerdos',
    summary: 'Ya sea en el crecimiento cotidiano o en la evolución, Titi confirma que los recuerdos vividos perduran sin romperse.',
    steps: {
      pg5_2_1: {
        text: 'Pasando hoja tras hoja del álbum, Titi siguió huellas de expediciones, tardes de cuidado y todas las pequeñas maneras en que sus compañeros habían crecido.'
      },
      pg5_2_transformed: {
        text: '«Incluso cuando un compañero adopta una nueva forma o entra en un nuevo sueño, cada día compartido antes, cada nombre llamado y cada cielo visto siguen ahí, intactos.»'
      },
      pg5_2_steady_growth: {
        text: '«Incluso sin cambios vistosos, ver a {{leader.name}} y a todos volverse un poquito más firmes cada día quedó escrito fielmente en cada página de este álbum.»'
      },
      pg5_2_common: {
        text: '«No congelar el pasado para protegerlo, sino llevar nuestros recuerdos adelante sin dejar de ser libres para crecer: esa es la fuerza de un sueño vivo.»'
      },
      pg5_2_note: {
        title: 'Nota de campo · Sueños y Memoria',
        text: 'La memoria no se opone al cambio. Aunque evolucionen las formas y los días, la experiencia reunida sigue respirando tibia en cada nueva mañana.'
      }
    }
  },

  pg_05_03_blank_pages_ahead: {
    title: 'Páginas blancas por delante',
    locationLabel: 'Taller Estelar · Asiento junto a la ventana',
    summary: 'Contemplando las páginas en blanco del álbum, Titi acoge con alegría los recuerdos que aún están por llegar.',
    steps: {
      pg5_3_1: {
        bgLabel: 'Taller Estelar · Noche estrellada',
        text: 'Junto a la ventana estrellada, Titi rozó con las yemas de los dedos las páginas limpias que aguardaban tras la última anotación del Álbum de Recuerdos.'
      },
      pg5_3_2: {
        text: '«Ya hemos caminado tanto, y aun así quedan muchísimas páginas en blanco esperando al final del álbum.»'
      },
      pg5_3_3: {
        text: '«Antes sentía algo de melancolía ante el espacio vacío, temiendo haber olvidado algo. Ya no: estas hojas blancas están reservadas para amigos por conocer y recuerdos de mañana.»'
      },
      pg5_3_4: {
        text: 'Un corazón que atesoraba los recuerdos y un corazón ilusionado por las páginas en blanco: al unirse ambos, los estudios de Titi estaban listos para dar su primer gran fruto.'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Arco 6: Mis estudios sobre sueños vivos (pg_arc6 — 2 culmination events)
     ------------------------------------------------------------------------ */
  pg_06_01_little_symbiosis_monograph: {
    title: 'Pequeño Tratado de Convivencia',
    locationLabel: 'Taller Estelar · Mesa de estudio',
    summary: 'Reuniendo los seis campos y Un nuevo ciclo de sueños, Titi encuaderna su primera obra: Pequeño Tratado de Convivencia.',
    steps: {
      pg6_1_1: {
        bgLabel: 'Taller Estelar',
        text: 'La mañana en que quedaron completos los seis campos y su estudio final, Un nuevo ciclo de sueños, Titi pasó una cinta por los pergaminos reunidos y encuadernó su primer libro.'
      },
      pg6_1_2: {
        text: '«¡Está terminado…! Pequeño Tratado de Convivencia, Volumen Uno. Escrito junto a {{partyNames}} y todos los del taller: ¡mi primer libro de investigación!»'
      },
      pg6_1_3: {
        text: 'Entre sus tapas se entrelazaban en las palabras sinceras de Titi la individualidad viva, los dones resonantes, la calma cotidiana, las seis regiones, la memoria intacta y el ciclo renovado.'
      },
      pg6_1_4: {
        title: 'Prólogo · Pequeño Tratado de Convivencia',
        text: '«Los sueños no están hechos para encerrarse bajo un solo guardián; circulan cuando vidas y tierras diversas se acercan, resuenan y transmiten su memoria. Aquí consta el inicio de ese camino, vivido junto a mis compañeros. — Titi Merlette»'
      },
      pg6_1_5: {
        text: '«Pongámoslo justo al lado del archivo de la abuela. Ahora sí siento que he escrito la verdadera continuación del estudio que me confió, con mis propias manos.»'
      }
    }
  },

  pg_06_02_dreams_yet_to_be_born: {
    title: 'Sueños aún por nacer',
    locationLabel: 'Taller Estelar · Ventana matinal',
    summary: 'Colocando su libro junto a los archivos de Celestia, Titi y sus compañeros caminan hacia días sin fin de descubrimiento.',
    steps: {
      pg6_2_1: {
        bgLabel: 'Taller Estelar · Sueños aún por nacer',
        text: 'La luz suave de la mañana iluminaba dos libros juntos en el estante: el Archivo de Preservación de Celestia y el Pequeño Tratado de Convivencia de Titi.'
      },
      pg6_2_2: {
        text: '«¿Sabes por qué escribí “Volumen Uno” en la portada, {{leader.name}}? Porque jamás quise que esta fuera la última página.»'
      },
      pg6_2_3: {
        text: '«Toymel que aún no conocemos, fenómenos mágicos jamás vistos, paisajes familiares con otro rostro al caer la tarde o la noche… Yumelia aún guarda tantas maravillas.»'
      },
      pg6_2_4: {
        text: 'Apoyando los dedos suavemente sobre la Llave Corazón Mágica, Titi dirigió una cálida sonrisa a sus compañeros.',
        options: {
          observe_more: 'Sigamos observando cada nueva maravilla junto a nuestros compañeros',
          live_warmly: 'Sigamos tejiendo días serenos y alegres aquí en el taller'
        }
      },
      pg6_2_br_a: {
        text: '«¡Sí! Mientras no se apague la curiosidad, nuestros viajes y estudios seguirán siempre adelante. ¡Qué ilusión ver qué descubrimos ahora!»'
      },
      pg6_2_br_b: {
        text: '«¡Sí! Sin prisas ni carreras: cada día sereno que pasamos sonriendo juntos aquí ya es el sueño más dulce de todos.»'
      },
      pg6_2_5: {
        text: 'Tras la puerta del taller, la amplia Yumelia resplandecía bajo el ciclo giratorio de seis sueños. El sueño heredado por Titi había florecido en uno propio, recibiendo a todos los sueños aún por nacer.'
      },
      pg6_2_6: {
        text: '«Vamos, {{leader.name}}, ¿salimos hoy también? ¡Vayamos al encuentro de los sueños que esperan nacer!»'
      }
    }
  }
};
