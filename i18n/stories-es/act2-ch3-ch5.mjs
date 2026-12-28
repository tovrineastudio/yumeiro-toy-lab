/* ==========================================================================
   SPANISH STORY LOCALIZATION — ACT 2 (CH.3, CH.4, CH.5 — 22 EVENTS)
   ========================================================================== */

export const STORIES_ACT2_ES = {
  /* ------------------------------------------------------------------------
     Capítulo 3: Recuerdos dormidos en cristal (ch3 — 7 events)
     ------------------------------------------------------------------------ */
  ch3_01_cavern_arrival: {
    title: 'En la Boca de Mina Azul',
    locationLabel: 'Gruta de Gemas · Boca de Mina Azul',
    steps: {
      c3_01_1: {
        text: 'Un aire fresco y limpio recorría la Gruta de Gemas. Las facetas que colgaban de la bóveda conservaban sus formas luminosas, pero toda la galería descansaba en un sueño hondo y callado.'
      },
      c3_01_2: {
        text: '«Así que esta es la gruta donde se reúnen los sueños. Cuida dónde pisas al adentrarnos, {{leader.name}}.»'
      }
    }
  },

  ch3_02_silent_crystals: {
    title: 'Cristales que retienen su luz',
    locationLabel: 'Gruta de Gemas',
    steps: {
      c3_02_1: {
        text: 'Cuando Titi acercó una luz suave a una faceta rota, vio antigua luz onírica comprimida en su núcleo. Los cristales no estaban vacíos: rebosaban de brillo, incapaces de soltarlo.'
      },
      c3_02_2: {
        text: '«Qué extraño… La gruta está tan oscura y, sin embargo, hay muchísimo Yumel dormido dentro de los cristales. ¿Por qué no sale al exterior?»'
      }
    }
  },

  ch3_03_crystal_flow_research: {
    title: 'Redes cristalinas y conductos de Yumel',
    locationLabel: 'Gruta de Gemas · Portón de Cristal',
    steps: {
      c3_03_1: {
        text: 'Siguiendo las vetas de cristal y los conductos de Yumel junto a {{helper.name}}, Titi descubrió que, aunque las compuertas de entrada estaban abiertas, todas las salidas hacia el mundo habían sido selladas.'
      },
      c3_03_2: {
        text: '«Gracias, {{helper.name}}, ahora entiendo todo el mecanismo. Los cristales no estaban rotos: fueron ajustados a propósito para retenerlo todo dentro.»'
      }
    }
  },

  ch3_04_celestia_storage_notes: {
    title: 'Apuntes de preservación de Celestia',
    locationLabel: 'Gruta de Gemas',
    steps: {
      c3_04_1: {
        text: 'Dentro de un estuche hermético junto a los pilares descansaba un cuaderno encuadernado con el mismo emblema del Taller Estelar. Su letra clara y serena era sin duda la de su abuela.'
      },
      c3_04_2: {
        title: 'Diario de Celestia en la gruta',
        portraitRightName: 'Celestia (Registro pasado)',
        text: '«Debido al envejecimiento de los mecanismos de circulación, se ha detectado una grave fuga de Yumel en las regiones. Sin remedio, hasta los Núcleos de Sueño de los juguetes olvidados se apagarán. He ajustado los pilares de cristal para resguardar temporalmente los sueños que escapan. No obstante, será esencial recalibrar los conductos de salida antes de que esta energía pueda volver a fluir a salvo.»'
      },
      c3_04_3: {
        text: '«La abuela resguardó aquí abajo los sueños que se apagaban para impedir que desaparecieran… Pero ¿por qué quedó sin terminar el conducto de salida?»'
      }
    }
  },

  ch3_05_storage_vs_circulation: {
    title: 'Conservar y dejar fluir',
    locationLabel: 'Gruta de Gemas · Pilar de Cristal Mudo',
    steps: {
      c3_05_1: {
        text: 'En el corazón de la gruta se alzaba el Pilar de Cristal Mudo. A través de sus facetas vítreas se superponían ecos de recuerdos queridos junto a serenas franjas de Yumel dormido.'
      },
      c3_05_2: {
        text: '«Los sueños nunca desaparecieron. Siguen aquí, solo que aislados de los lugares que los necesitan.»'
      },
      c3_05_choice: {
        text: 'Frente a la luz sellada del pilar, Titi sopesó qué significaba de verdad proteger algo y qué significaba dejarlo circular.',
        options: {
          preserve: 'Mantener a salvo e intactos los recuerdos antiguos también importa mucho',
          circulate: 'En lugar de encerrarlo todo, quiero que esta luz vuelva al mundo vivo'
        }
      },
      c3_05_br_a: {
        text: '«Claro… No puedo deshacer sin cuidado los fragmentos de memoria que la abuela tanto se esforzó por resguardar. Busquemos cómo dejar intactos esos ecos.»'
      },
      c3_05_br_b: {
        text: '«Sí. Si la luz se queda encerrada aquí para siempre, el bosque y el Mar de Nubes volverán a quedarse solos. Abramos el flujo con suavidad sin dañar ningún recuerdo.»'
      },
      c3_05_3: {
        text: '«¡Además, no hace falta gastar los recuerdos en sí! Podemos dejar los ecos de memoria reposando a salvo en el cristal y devolver al ciclo solo el Yumel que rebosa.»'
      },
      c3_05_4: {
        text: 'Conservar recuerdos y dejar circular energía eran cosas distintas. Entregar luz al futuro sin borrar el pasado: con esa certeza serena, Titi se dispuso a reparar el pilar.'
      }
    }
  },

  ch3_06_pillar_repair_reserved: {
    title: 'Un pulso que vuelve al pilar',
    locationLabel: 'Gruta de Gemas · Pilar de Cristal Mudo',
    steps: {
      c3_06_1: {
        text: 'Colocando un Cristal Luminoso en el lecho del pilar, Titi abrió con tacto la válvula de salida junto a {{helper.name}}. Una limpia luz azulada comenzó a latir despacio desde el núcleo.'
      },
      c3_06_2: {
        text: '«¡Empieza a fluir con suavidad! Llevemos este ajuste equilibrado al taller para terminarlo bien.»'
      }
    }
  },

  ch3_07_cavern_restored: {
    title: 'Brillo como canicas atesoradas',
    locationLabel: 'Gruta de Gemas · Taller Estelar',
    steps: {
      c3_07_1: {
        text: 'Con el Pilar de Cristal Mudo restaurado, un suave fulgor inundó la gruta. Sin perturbar un solo recuerdo dormido, una serena corriente de Yumel manó desde las profundidades.'
      },
      c3_07_2: {
        text: '«Cada cristal brilla como una canica de vidrio que alguien atesoró hace mucho.»'
      },
      c3_07_3: {
        text: '«Nacida en el bosque, llevada por el Mar de Nubes, resguardada con calma en la gruta… Ahora la luz viaja por manantiales subterráneos directo hacia el Lago Soda de Sirenas.»'
      },
      c3_07_4: {
        text: '«Vayamos a ver cómo resuenan juntos todos estos sueños distintos en el lago.»'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Capítulo 4: El lago donde dos sueños resuenan (ch4 — 7 events)
     ------------------------------------------------------------------------ */
  ch4_01_lake_arrival: {
    title: 'Quietud en la Orilla Burbujeante',
    locationLabel: 'Lago Soda de Sirenas · Orilla Burbujeante',
    steps: {
      c4_01_1: {
        text: 'Burbujas nacaradas estallaban despacio en la orilla del Lago Soda de Sirenas. De las aguas claras subían notas sueltas, como fragmentos de una vieja canción que se apagaban una tras otra.'
      },
      c4_01_2: {
        text: '«Qué lago tan precioso… Aun así, las olas suenan algo nostálgicas. Cada nota suena sola, sin enlazarse todavía en un acorde.»'
      }
    }
  },

  ch4_02_quiet_waters: {
    title: 'Mecanismos sumergidos y melodías rotas',
    locationLabel: 'Lago Soda de Sirenas',
    steps: {
      c4_02_1: {
        text: 'Asomándose a los tubos de resonancia sumergidos desde las aguas someras, Titi vio cada caracola y válvula intactas, pero la placa afinadora encargada de unir las melodías yacía en silencio.'
      },
      c4_02_2: {
        text: '«Aquí los sueños del bosque, las nubes y la gruta se vuelven voces distintas y se mezclan. Estudiemos tanto los mecanismos sumergidos como las caracolas cantoras.»'
      }
    }
  },

  ch4_03_shell_resonance_study: {
    title: 'Resonancia en las caracolas',
    locationLabel: 'Lago Soda de Sirenas · Claustro de Sirenas',
    steps: {
      c4_03_1: {
        text: 'Cuando {{helper.name}} respondió con su don a las caracolas de la orilla, las burbujas de toda el agua vibraron al compás, extendiendo una armonía inesperadamente cálida por el lago.'
      },
      c4_03_2: {
        text: '«¿Oíste eso?! No se trataba de repetir exactamente la misma nota: cuando tonos y talentos distintos se encuentran, todo el lago responde a la vez.»'
      }
    }
  },

  ch4_04_symbiosis_research: {
    title: 'Albor de los Estudios de Convivencia',
    locationLabel: 'Lago Soda de Sirenas',
    steps: {
      c4_04_1: {
        text: '«Lugares adonde una sola voz jamás llegaría se abren enseguida cuando sonidos distintos se superponen.»'
      },
      c4_04_friend: {
        text: 'De pronto, Titi recordó los días serenos en el Taller Estelar viendo a {{friendPair.petA.name}} y {{friendPair.petB.name}} acercarse con naturalidad hasta volverse «{{friendPair.label}}».'
      },
      c4_04_common_note: {
        text: 'Los recuerdos de sus compañeros —cada uno con atributos y dones distintos, apoyándose en cada expedición— se fundieron con el acorde que nacía en el lago.'
      },
      c4_04_2: {
        text: '«Nadie necesita encajar en el mismo molde. Vidas distintas resonando entre sí y con el mundo para dar a luz nuevos sueños… Quiero registrar esto como mi propio campo: Estudios de Convivencia.»'
      }
    }
  },

  ch4_05_tuning_trace: {
    title: 'Huellas de un gran sellado',
    locationLabel: 'Lago Soda de Sirenas · Escenario Caracola',
    steps: {
      c4_05_1: {
        text: 'Escondido tras el Escenario Caracola dentro de un cilindro estanco descansaba un diario antiguo. Sus líneas hablaban de un suceso mucho mayor que el simple paso del tiempo.'
      },
      c4_05_2: {
        title: 'Nota del lago (letra de Celestia)',
        text: '«Inmediatamente después del sellado a gran escala de los conductos oníricos del mundo, la resonancia en el Lago Soda cayó bruscamente. La fuga se detuvo, pero el coste de cortar el cruce de sueños es demasiado alto. Los registros completos se han guardado en el Jardín Conejo Lunar.»'
      },
      c4_05_3: {
        text: '«¿Un sellado a gran escala…? No era solo maquinaria vieja en la gruta: alguien detuvo el flujo a propósito. Y si la abuela lo sabía y guardó el archivo completo en el jardín…»'
      },
      c4_05_4: {
        text: '«No saquemos conclusiones antes de verlo con nuestros ojos. Primero, restauremos el Escenario Caracola y devolvamos su canto al lago.»'
      }
    }
  },

  ch4_06_stage_repair_reserved: {
    title: 'Armonía que vuelve al agua',
    locationLabel: 'Lago Soda de Sirenas · Escenario Caracola',
    steps: {
      c4_06_1: {
        text: 'Devolviendo Caracolas Cantoras y Perlas al escenario, Titi dejó fluir a través de ellas la limpia resonancia de {{helper.name}}. Por todo el lago, burbujas brillantes empezaron a marcar un alegre compás.'
      },
      c4_06_2: {
        text: '«¡Qué acorde tan radiante…! Volvamos a salvo al Taller Estelar para afianzar esta resonancia.»'
      }
    }
  },

  ch4_07_lake_restored: {
    title: 'Coro de todo el lago',
    locationLabel: 'Lago Soda de Sirenas · Taller Estelar',
    steps: {
      c4_07_1: {
        text: 'Con el Escenario Caracola restaurado formalmente, sueños de todos los colores se trenzaron en un coro luminoso que resonó sobre el agua.'
      },
      c4_07_2: {
        text: '«Todo el lago canta al compás de la melodía de los juguetes sumergidos.»'
      },
      c4_07_3: {
        text: '«El siguiente lugar es el Jardín Conejo Lunar… el jardín de flores lunares y memoria donde la abuela guardó sus diarios. Algunas flores solo se abren de noche, así que fijémonos bien en la hora al explorar.»'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Capítulo 5: El Reloj Lunar y la carta de la abuela (ch5 — 8 events)
     ------------------------------------------------------------------------ */
  ch5_01_garden_arrival: {
    title: 'Tras la Puerta de Laurel',
    locationLabel: 'Jardín Conejo Lunar · Puerta de Laurel',
    steps: {
      c5_01_1: {
        text: 'Una calma plateada envolvía el Jardín Conejo Lunar, el santuario donde los ecos de sueños pasados reposaban con dulzura esperando a que el giro del tiempo los entregara adelante.'
      },
      c5_01_2: {
        text: '«El aire es tan limpio y sereno… Los registros dicen que las flores lunares se abren de noche, así que observemos cómo cambia el jardín entre el día y la noche, {{leader.name}}.»'
      }
    }
  },

  ch5_02_moonflowers_and_night: {
    title: 'Flores de luna y memorias nocturnas',
    locationLabel: 'Jardín Conejo Lunar · Parterre Dormido',
    steps: {
      c5_02_1: {
        text: 'Solo bajo el roce callado de la noche se abren los capullos lunares, acunando fragmentos de sueños antiguos —Ecos de Sueño— como gotas de rocío de plata.'
      },
      c5_02_2: {
        text: '«Así que el Oráculo no predice el futuro: lee los ecos de sueños pasados que reposan aquí y el pulso del presente. Al pararse el Reloj Lunar, todo ese compás se desafinó.»'
      }
    }
  },

  ch5_03_moonclock_structure: {
    title: 'Anatomía del Reloj Lunar detenido',
    locationLabel: 'Jardín Conejo Lunar · Reloj Lunar Detenido',
    steps: {
      c5_03_1: {
        text: 'En el fondo del jardín se alzaba el esbelto Reloj Lunar. Sus finas agujas yacían inmóviles justo frente a una cerradura cuyas muescas coincidían al milímetro con la Llave Corazón Mágica.'
      },
      c5_03_2: {
        text: '«Esta cerradura… Tiene exactamente la misma forma que mi Llave Corazón Mágica. La abuela debió de venir hasta aquí con esta misma llave…»'
      }
    }
  },

  ch5_04_celestia_dream_echo: {
    title: 'Un Eco de Sueño bajo la luna',
    locationLabel: 'Jardín Conejo Lunar',
    steps: {
      c5_04_1: {
        text: 'En cuanto Titi leyó el registro nocturno, el rocío sobre las flores lunares destelló y una voz familiar flotó suavemente en el aire. No era un espíritu vivo, sino un Eco de Sueño: una memoria hablada impresa en el jardín años atrás.'
      },
      c5_04_2: {
        speaker: 'Eco de Sueño de Celestia',
        portraitRightName: 'Celestia (Eco de Sueño)',
        text: '«…Para que estos pequeños no vuelvan a perder sus sueños, no tengo más remedio que detener el flujo por ahora.»'
      },
      c5_04_3: {
        text: '«¿Abuela…?! No, es un Eco de Sueño dejado por un viejo recuerdo… Palabras que susurró sola aquella noche.»'
      },
      c5_04_4: {
        speaker: 'Eco de Sueño de Celestia',
        text: '«…Lo siento. Sé que sellar los caminos dificulta que broten sueños nuevos. Aun así, prefiero eso a verlos desaparecer… Encontraré la forma de devolver el flujo, lo prometo.»'
      },
      c5_04_5: {
        text: 'Sin responder a ninguna pregunta, las motas de plata se disolvieron despacio entre los pétalos, dejando solo la honda sinceridad de aquella voz temblorosa en el pecho de Titi.'
      }
    }
  },

  ch5_05_truth_of_great_seal: {
    title: 'La verdad del Gran Sello Onírico',
    locationLabel: 'Jardín Conejo Lunar',
    steps: {
      c5_05_1: {
        text: 'Cuando Titi comparó las palabras del eco con el informe guardado en la base del Reloj Lunar, todas las pistas dispersas se unieron al fin en una sola línea.'
      },
      c5_05_2: {
        title: 'Registro de Celestia: Sobre el Gran Sello Onírico',
        portraitRightName: 'Celestia (Registro de estudio)',
        text: '«El Yumel empezó a escapar deprisa por los mecanismos envejecidos, debilitando los Núcleos de Sueño de juguetes olvidados y Toymel por igual. Como salvaguarda urgente, usé la Llave Corazón Mágica para cerrar cada conducto regional: lo que llegué a llamar El Gran Sello Onírico.»'
      },
      c5_05_3: {
        title: 'Registro de Celestia (continuación)',
        text: '«Gracias a esta medida se salvaron incontables sueños que se apagaban. Pero cuanto más duró el sello, más se marchitaron el brotar y la resonancia del mundo. Reparar los aparatos no basta, y antes de lograr un método seguro para restaurarlo, mi propio tiempo se acorta.»'
      },
      c5_05_4: {
        text: '«Fue la abuela quien detuvo el flujo de sueños del mundo… Pero no para dañar Yumelia. Tomó esa decisión dolorosa para evitar que los juguetes y Toymel se apagaran para siempre…»'
      }
    }
  },

  ch5_06_titi_conflict: {
    title: 'El deseo de proteger y el valor de abrir',
    locationLabel: 'Jardín Conejo Lunar',
    steps: {
      c5_06_1: {
        text: 'Titi cerró los dedos con fuerza sobre la Llave Corazón Mágica en su pecho. A su lado, el calor sereno de {{leader.name}} hizo que el corazón le doliera aún más.'
      },
      c5_06_2: {
        text: '«La verdad es que entiendo cómo se sintió la abuela… Si viera apagarse la luz de {{leader.name}} delante de mis ojos, yo también habría intentado sellarlo todo con tal de mantenerte a salvo.»'
      },
      c5_06_3: {
        text: 'Precisamente porque la comprendía, Titi buscó en silencio su propia respuesta.',
        options: {
          empathy: 'Gracias a que la abuela los protegió entonces, hoy pude conocer a mis compañeros',
          forward: 'Quiero hallar una forma nueva de protegerlos que no tenga que encerrarlos'
        }
      },
      c5_06_br_a: {
        text: '«Sí… Porque la abuela sostuvo con todas sus fuerzas esos sueños que se apagaban, hoy pudieron despertar los pequeños del Taller Estelar. Jamás negaré esa bondad.»'
      },
      c5_06_br_b: {
        text: '«Cuidar con cariño a un ser y dejarlo vivir con libertad pueden ir de la mano. El bosque, el Mar de Nubes, la gruta y el lago: mis compañeros me lo enseñaron en cada paso.»'
      },
      c5_06_end: {
        text: '«Restauremos el Reloj Lunar y leamos el resto de los apuntes de la abuela. En su carta escribió que podía elegir por mí misma: desde ahora, esta investigación es mi propia elección.»'
      }
    }
  },

  ch5_07_moonclock_repair_reserved: {
    title: 'Las agujas lunares vuelven a moverse',
    locationLabel: 'Jardín Conejo Lunar · Reloj Lunar Detenido',
    steps: {
      c5_07_1: {
        text: 'Ofreciendo una Flor de Luna y Rocío Nocturno a la esfera, Titi giró la Llave Corazón Mágica junto a {{helper.name}}. Con un claro tañido plateado, las agujas detenidas echaron a andar.'
      },
      c5_07_2: {
        text: '«La luz de la llave y la luz lunar del jardín se están fundiendo… ¡Volvamos rápido al taller para cerrar el registro del Reloj Lunar!»'
      }
    }
  },

  ch5_08_garden_restored: {
    title: 'La misma luz de la llave y el destino final',
    locationLabel: 'Jardín Conejo Lunar · Taller Estelar',
    steps: {
      c5_08_1: {
        text: 'Con el Reloj Lunar restaurado formalmente, un sereno girar del tiempo regresó al Jardín Conejo Lunar. Los Ecos de Sueño enredados se ordenaron suavemente y desbloquearon el índice sellado de Celestia.'
      },
      c5_08_2: {
        text: '«Los sueños dormidos dentro de las flores han despertado. Brillan con exactamente la misma luz que la llave del taller.»'
      },
      c5_08_3: {
        text: '«Ahora que los cinco mecanismos regionales están restaurados, podemos reactivar con seguridad el regulador central… Nuestro destino final es la Feria de Sueños Olvidados.»'
      },
      c5_08_4: {
        text: '«No solo continuamos la labor de la abuela. Confiando en la fuerza viva que descubrimos juntos, ¡volvamos a conectar el Ciclo de Sueños del mundo!»'
      }
    }
  }
};
