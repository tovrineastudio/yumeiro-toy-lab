/* ==========================================================================
   SPANISH STORY LOCALIZATION — ACT 1 (PROLOGUE, CH.1, CH.2 — 19 EVENTS)
   ========================================================================== */

export const STORIES_ACT1_ES = {
  /* ------------------------------------------------------------------------
     Prólogo: Una llave pequeña y juguetes dormidos (ch0 — 7 events)
     ------------------------------------------------------------------------ */
  ch0_01_grandmothers_letter: {
    title: 'La carta de la abuela y la Llave Corazón',
    locationLabel: 'Camino al Taller Estelar · Tarde',
    steps: {
      c0_01_1: {
        text: 'Casi un año después de que su amable abuela, Celestia, partiera en paz, lo único que quedó en manos de Titi fueron un sobre lacrado y una pequeña Llave Corazón Mágica.'
      },
      c0_01_2: {
        text: '«El mundo de juguetes y sueños del que me hablaba la abuela… Así que de verdad existe una puerta que esta llave puede abrir.»'
      },
      c0_01_3: {
        title: 'Una carta de Celestia',
        text: '«Querida Titi:\nSi aún deseas seguir remendando juguetes antiguos, usa esta llave para visitar mi taller.\nAllí dentro siguen aguardando pequeños sueños a que alguien los encuentre.\nSi decides continuar o no mi investigación queda enteramente en tus manos.\nElige con tus propios ojos aquello que quieras atesorar. — Celestia»'
      },
      c0_01_4: {
        text: 'Apretando con suavidad la llave entre los dedos, Titi escuchó en silencio su propio corazón.',
        options: {
          stories: 'Quiero ver por mí misma cómo siguen los cuentos de la abuela',
          repair: 'Quiero volver a remendar con mimo a los juguetes dormidos'
        }
      },
      c0_01_br_a: {
        text: '«Esas historias sobre el taller de estrellas que me contaba una y otra vez de niña… Sé que tras esta puerta aguardan paisajes que ni siquiera imagino.»'
      },
      c0_01_br_b: {
        text: '«Cada vez que coso una costura gastada o doy cuerda a un resorte parado, siento como si el juguete diera un suspiro de alivio… Quiero ver qué hay más allá de ese instante.»'
      },
      c0_01_end: {
        text: 'Al deslizar la Llave Corazón Mágica en la cerradura de la gastada puerta de madera, un suave resplandor estelar se coló por la rendija.'
      }
    }
  },

  ch0_02_workshop_door: {
    title: 'La puerta del Taller Estelar',
    locationLabel: 'Taller Estelar',
    steps: {
      c0_02_1: {
        text: '«Así que este es el taller que heredé… Las lámparas siguen encendidas.»'
      },
      c0_02_2: {
        text: 'Bajo la luz de las estrellas, Titi giró la Llave Corazón Mágica y empujó la puerta. Frente al silencio del pueblo a su espalda, el aire interior guardaba el dulce aroma del polvo estelar y una calma tibia.'
      },
      c0_02_3: {
        text: '«¡Vaya…! Por dentro es muchísimo más amplio de lo que parecía desde el camino. Y tras la ventana se ven un bosque y nubes de colores que jamás había visto.»'
      },
      c0_02_4: {
        text: 'Útiles antiguos de costura, llaves de cuerda y frasquitos de arena estelar reposaban ordenados en los estantes. El taller respiraba despacio, como si hubiera esperado a que alguien regresara.'
      }
    }
  },

  ch0_03_three_sleeping_toys: {
    title: 'Tres juguetes dormidos y el diario',
    locationLabel: 'Taller Estelar · Mesa de estudio',
    steps: {
      c0_03_1: {
        text: '«“Dentro de cada juguete querido reposa un Núcleo de Sueño”… Estas son las notas que dejó la anterior investigadora.»'
      },
      c0_03_2: {
        title: 'De los apuntes fundacionales del Taller Estelar',
        text: '«Cuando el Yumel —la suave energía de los sueños— colma el aire con serena abundancia, el Núcleo de Sueño dormido en un juguete querido despierta como una nueva vida: un Toymel. Restaurar un juguete no es encerrarlo en el pasado, sino tenderle la mano para que vuelva a caminar por los sueños.»'
      },
      c0_03_3: {
        text: 'Tres pequeños juguetes descansaban sobre la mesa: un conejo de peluche, un perrito de cuerda y un osito caja musical. Con la luz onírica apagada, los tres dormían un sueño profundo y callado.'
      },
      c0_03_4: {
        text: '«Empecemos remendando a uno de ellos. Quizá, contigo a mi lado, también logremos devolver la luz al bosque.»'
      },
      c0_03_5: {
        text: 'Al acercar Titi las manos a la mesa de trabajo, la Llave Corazón Mágica en su pecho se entibió con dulzura. Primero debía elegir a qué juguete dormido despertar.'
      }
    }
  },

  ch0_04_before_first_repair: {
    title: 'El primer juguete en la mesa',
    locationLabel: 'Taller Estelar · Banco de restauración',
    steps: {
      c0_04_1: {
        text: 'Titi depositó suavemente a su {{starterToy.name}} elegido sobre el paño mullido extendido en el banco de restauración.'
      },
      c0_04_por: {
        text: '«En cuanto cosa estas puntadas sueltas en las orejas, seguro que despierta una lucecita como una estrella. Sin prisa y con mucho cuidado.»'
      },
      c0_04_pap: {
        text: '«Parece que se coló algo de polvo en los engranajes pequeños. Vamos a ajustar el resorte para que puedas moverte tan ligero como unas alas.»'
      },
      c0_04_mel: {
        text: '«El peine de la caja musical sigue impecable por dentro. En cuanto remiende el lazo y la costura, seguro volverá a sonar tu melodía suave.»'
      },
      c0_04_common: {
        text: '«Todo lo que necesito está aquí sobre la mesa. Cuando termine el arreglo, giremos la llave en la mesa arcana.»'
      }
    }
  },

  ch0_05_first_awakening: {
    title: 'Primer despertar',
    locationLabel: 'Taller Estelar · Mesa arcana',
    steps: {
      c0_05_1: {
        text: 'Al desplegarse la luz pálida del círculo ritual, la pequeña silueta sobre la mesa parpadeó despacio. Ya no era un recuerdo inmóvil, sino un ser vivo con calor y aliento propios.'
      },
      c0_05_por: {
        text: '{{starter.name}} contempló con ojos muy abiertos la suave luz estelar que brotaba de la punta de sus orejas, moviendo una y otra vez sus patitas como si descubriera un pequeño milagro.'
      },
      c0_05_por_2: {
        text: '«Vaya… No se parece nada a la luz de una lámpara; es tan cálida y limpia. Esa luz nace desde tu propio interior.»'
      },
      c0_05_pap: {
        text: '{{starter.name}} probó a agitar con entusiasmo sus alitas, volviendo sus ojos brillantes y curiosos hacia el cielo estrellado tras el cristal.'
      },
      c0_05_pap_2: {
        text: '«¿Ya te da curiosidad el mundo de afuera? Antes eras un juguete de cuerda y ahora sientes la brisa por ti mismo.»'
      },
      c0_05_mel: {
        text: '{{starter.name}} tarareó una delicada frase de caja musical desde el pecho, escuchando encantado cómo las lámparas y frascos del taller tintineaban en respuesta.'
      },
      c0_05_mel_2: {
        text: '«Qué sonido tan hermoso… No repites una vieja melodía sin más; estás cantando a dúo con la habitación donde acabas de despertar.»'
      },
      c0_05_greet: {
        text: '«Encantada de conocerte. Soy Titi. Aquí estás a salvo, te lo prometo.»'
      },
      c0_05_react: {
        text: '{{starter.name}} rozó la yema extendida de Titi y dejó escapar un tintineo sereno y confiado. En ese instante tranquilo, un juguete dormido comenzó a vivir su propio tiempo.'
      }
    }
  },

  ch0_06_workshop_new_life: {
    title: 'Una nueva vida en el Taller Estelar',
    locationLabel: 'Taller Estelar',
    steps: {
      c0_06_1: {
        text: 'Bajando de un saltito de la mesa, {{starter.name}} comenzó a curiosear por el taller sin esperar ninguna orden, descubriendo por sí solo las lámparas cálidas y los aromas dulces.'
      },
      c0_06_sim_on: {
        text: '«Jeje, parece que cada rincón te llama la atención. Echa una siesta donde quieras y juega cuando te apetezca; aquí puedes vivir a tu propio ritmo.»'
      },
      c0_06_sim_off: {
        text: '«Qué paz y qué calidez se sienten aquí dentro. Cuando nos cansemos descansaremos juntos, y en cuanto estemos listos saldremos a ver el mundo exterior.»'
      },
      c0_06_2: {
        text: 'Por ahora, los otros dos juguetes seguían durmiendo en paz sobre la estantería. Cuando el bosque recuperara su alegría, seguro llegaría también su turno de despertar.'
      }
    }
  },

  ch0_07_forest_investigation_lead: {
    title: 'Pistas hacia el Bosque Dulceestrella',
    locationLabel: 'Taller Estelar',
    steps: {
      c0_07_1: {
        text: 'Asomando de un cuaderno al borde del escritorio había una cinta marcapáginas dejada por Celestia. Junto a ella reposaba una nota breve sobre la región más cercana: el Bosque Dulceestrella.'
      },
      c0_07_2: {
        title: 'Nota de escritorio de Celestia',
        text: '«En los últimos años las flores de azúcar del Bosque Dulceestrella se marchitan con facilidad. Revisa el estado de la Fuente Flor de Azúcar en lo hondo del bosque y observa tanto los materiales como a los Toymel silvestres.»'
      },
      c0_07_3: {
        text: '«Las flores del bosque están perdiendo fuerza… Oye, {{starter.name}}, cuando nos preparemos, ¿vamos juntos a echar un vistazo al Bosque Dulceestrella?»'
      },
      c0_07_4: {
        text: 'Así comenzaron los días de estudio de Titi y su primer compañero. Primero tocaba salir del taller y explorar el Bosque Dulceestrella.'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Capítulo 1: Sueños sobre flores de azúcar (ch1 — 6 events)
     ------------------------------------------------------------------------ */
  ch1_01_forest_arrival: {
    title: 'Hacia el Bosque Dulceestrella',
    locationLabel: 'Bosque Dulceestrella · Sendero del Taller',
    steps: {
      c1_01_1: {
        text: 'Tras la puerta trasera del taller, un sendero estrecho serpenteaba bajo árboles de aroma dulce. Sin embargo, las flores de azúcar a los lados lucían pálidas, con los pétalos caídos.'
      },
      c1_01_2: {
        text: '«Así que este es el Bosque Dulceestrella… Es precioso, aunque la luz filtrada entre las hojas se siente un poquito solitaria.»'
      },
      c1_01_3: {
        text: '«No te exijas de más, {{leader.name}}. Recojamos materiales, observemos el bosque con calma y avancemos hacia la Fuente Flor de Azúcar.»'
      }
    }
  },

  ch1_02_fading_sugar_light: {
    title: 'Luz de ensueño que se apaga',
    locationLabel: 'Bosque Dulceestrella',
    steps: {
      c1_02_1: {
        text: 'Al rozar Titi el tallo de una flor marchita, la tierra bajo ella seguía fresca y húmeda. No era simple sed: la suave luz onírica que habitaba los pétalos se estaba apagando.'
      },
      c1_02_2: {
        text: 'Titi abrió su cuaderno de campo y anotó su primera hipótesis.',
        options: {
          flow: 'Quizá la corriente de sueños que llega al bosque se ha vuelto tenue',
          balance: 'Quizá el equilibrio entre los seres del bosque y la fuente ha cambiado'
        }
      },
      c1_02_br_a: {
        text: '«Si tienen agua suficiente y aun así decaen, lo que falta debe ser energía de sueños: Yumel. Revisar la fuente en el interior nos dará una pista.»'
      },
      c1_02_br_b: {
        text: '«No son solo las flores: todo el compás del bosque parece haberse frenado. Observemos juntos a los Toymel silvestres y la fuente.»'
      },
      c1_02_end: {
        text: 'Con cada pequeña observación anotada, la mirada de Titi se parecía cada vez menos a la de una aprendiz y más a la de una verdadera investigadora.'
      }
    }
  },

  ch1_03_wild_toimel_encounter: {
    title: 'Compañeros silvestres del bosque',
    locationLabel: 'Bosque Dulceestrella · Arboleda Nuboveja',
    steps: {
      c1_03_1: {
        text: 'En la sombra fragante de la arboleda, una pequeña silueta se balanceaba con suavidad. No era un compañero despertado en el taller, sino un {{wild.name}} silvestre nacido de los sueños del propio bosque.'
      },
      c1_03_2: {
        text: 'Mientras Titi y sus compañeros observaban en silencio a distancia respetuosa, el {{wild.name}} silvestre mordisqueó una baya, rodeó despacio una flor caída y volvió de un brinco a la sombra.'
      },
      c1_03_3: {
        text: '«Yo no los desperté, y aun así viven su propia vida plena aquí mismo entre los árboles.»'
      },
      c1_03_4: {
        text: '«¿Verdad, {{leader.name}}? Los Toymel no son herramientas de nadie: son seres vivos que sienten y eligen por sí mismos. Si el bosque recobra su calidez, estos pequeños vivirán aún más libres.»'
      }
    }
  },

  ch1_04_sugar_spring_research: {
    title: 'Contratiempo en la Fuente Flor de Azúcar',
    locationLabel: 'Bosque Dulceestrella · Fuente Flor de Azúcar',
    steps: {
      c1_04_1: {
        text: 'En el corazón del bosque, la Fuente Flor de Azúcar guardaba agua limpia y quieta, pero el cuenco de cristal en su centro yacía vacío y mudo.'
      },
      c1_04_2: {
        text: '«Así que esta es la fuente que nutre los sueños del bosque. Comparándola con mis notas, la falta del cristal debilitó el ciclo que genera el Yumel.»'
      },
      c1_04_3: {
        text: '«{{helper.name}}, cuando terminemos los estudios del bosque y tengamos un Cristal de Azúcar, devolvamos juntos la luz a esta fuente.»'
      }
    }
  },

  ch1_05_spring_repair_reserved: {
    title: 'Una chispa tenue en la fuente',
    locationLabel: 'Bosque Dulceestrella · Fuente Flor de Azúcar',
    steps: {
      c1_05_1: {
        text: 'Colocando un Cristal de Azúcar en el corazón de la fuente, Titi afinó la pila con ayuda de {{helper.name}}. Desde el fondo del agua brotó hacia arriba una cálida gota de luz dorada.'
      },
      c1_05_2: {
        text: '«¡Hubo una respuesta cálida! Aunque apenas acaba de prender: volvamos a salvo al taller para fijar el registro de ajuste.»'
      }
    }
  },

  ch1_06_forest_restored: {
    title: 'Sueños sobre flores de azúcar',
    locationLabel: 'Bosque Dulceestrella · Taller Estelar',
    steps: {
      c1_06_1: {
        text: 'En cuanto Titi regresó a salvo al Taller Estelar y cerró su registro de afinación, todas las flores de azúcar tras la ventana se abrieron en un suave resplandor luminoso.'
      },
      c1_06_2: {
        text: '«¡Una cálida luz de sueños brota de las flores al abrirse…!»'
      },
      c1_06_3: {
        text: 'Bañados por la luz recobrada, los Toymel silvestres corretearon juguetones entre los pétalos, y todo el bosque pareció exhalar un hondo suspiro de alivio.'
      },
      c1_06_phen: {
        text: 'Sobre las copas, un fenómeno mágico luminoso centelleó en respuesta al Yumel renacido, dibujando estelas claras en la brisa.'
      },
      c1_06_4: {
        text: '«¡Mira, {{leader.name}}! La luz onírica nacida en el bosque sube despacio hacia el cielo… Espera, se corta en algún punto entre las nubes.»'
      },
      c1_06_5: {
        text: '«Quiero saber adónde debería viajar esa luz. ¡A continuación, vayamos a investigar el Mar de Nubes Algodón!»'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Capítulo 2: Más allá del arcoíris (ch2 — 6 events)
     ------------------------------------------------------------------------ */
  ch2_01_cloud_arrival: {
    title: 'En el Muelle de Nubes',
    locationLabel: 'Mar de Nubes Algodón · Muelle de Nubes',
    steps: {
      c2_01_1: {
        text: 'Suaves oleadas blancas se extendían bajo sus pies por el Mar de Nubes Algodón. La tenue luz que ascendía del bosque perdía aquí su rumbo, disolviéndose en fina bruma.'
      },
      c2_01_2: {
        text: '«Vaya, incluso tan alto en el cielo la brisa es tibia… Pero mira: ese arcoíris se corta justo por la mitad.»'
      },
      c2_01_3: {
        text: 'En el extremo roto del arcoíris, pequeños pájaros de nube descansaban las alas mirando en silencio el cielo abierto que ya no podían cruzar.'
      }
    }
  },

  ch2_02_broken_rainbow: {
    title: 'Sendas de viento cortadas',
    locationLabel: 'Mar de Nubes Algodón',
    steps: {
      c2_02_1: {
        text: 'Midiendo la brisa que cruzaba la grieta entre las nubes, Titi comprobó que el viento seguía vivo; solo el puente arcoíris que transportaba partículas de sueño se había interrumpido.'
      },
      c2_02_2: {
        text: '«Los sueños nacidos en el bosque solían viajar por estos vientos y arcoíris hacia otras regiones. Con razón las tierras siguientes no reciben luz si el camino se corta aquí…»'
      }
    }
  },

  ch2_03_flight_discovery: {
    title: 'Horizontes que abren las alas',
    locationLabel: 'Mar de Nubes Algodón',
    steps: {
      c2_03_1: {
        text: 'Para explorar más allá de la grieta de nubes, {{helper.name}} leyó con gracia las corrientes de aire, inspeccionó una colina lejana que Titi jamás habría alcanzado sola y volvió a su lado.'
      },
      c2_03_2: {
        text: '«Gracias a compañeros capaces de llegar tan lejos, descubrimos paisajes que solos nunca habríamos conocido.»'
      },
      c2_03_3: {
        text: 'Contemplando a su compañero y a las aves deslizarse tan libres por la brisa, un pensamiento sereno cruzó la mente de Titi.',
        options: {
          trust: 'Seguro son más felices moviéndose con sus propias fuerzas que encerrados en el taller',
          together: 'Incluso si vuelan lejos, saber que tienen un hogar al que volver es lo que da paz'
        }
      },
      c2_03_br_a: {
        text: '«Quizá proteger a alguien no significa retenerlo atado a tu lado siempre. Quiero un lazo donde pueda confiar en sus dones y animarlos.»'
      },
      c2_03_br_b: {
        text: '«Sí. Volar adonde les dicte el corazón y regresar con un “ya volví” para contar lo que vieron… Qué hermoso si el Taller Estelar puede ser ese lugar.»'
      },
      c2_03_end: {
        text: 'Seres vivos con dones distintos moviéndose en libertad y apoyándose como compañeros: la semilla de esa armonía echó raíces en silencio en el corazón de Titi.'
      }
    }
  },

  ch2_04_tuning_similarity: {
    title: 'El Telar del Arcoíris y el arte del taller',
    locationLabel: 'Mar de Nubes Algodón · Telar del Arcoíris',
    steps: {
      c2_04_1: {
        text: 'En lo hondo del Mar de Nubes se alzaba el Telar del Arcoíris. En cuanto Titi examinó el dial de ajuste y los engranajes grabados, contuvo el aliento.'
      },
      c2_04_2: {
        text: '«Un momento… ¡Este mecanismo usa exactamente la misma teoría de resonancia que la mesa arcana del taller y mi Llave Corazón Mágica!»'
      },
      c2_04_3: {
        text: 'Al acercar la Llave Corazón, la aguja de resonancia del telar vibró suavemente en respuesta. Los mecanismos regionales de Yumelia y el taller de su abuela estaban unidos sin lugar a duda.'
      },
      c2_04_4: {
        text: '«¿La abuela también estudió este mecanismo celeste en su día…? Primero, arreglemos el telar con Gotas de Arcoíris y Vellón de Nube.»'
      }
    }
  },

  ch2_05_loom_repair_reserved: {
    title: 'Hilos de luz retejidos',
    locationLabel: 'Mar de Nubes Algodón · Telar del Arcoíris',
    steps: {
      c2_05_1: {
        text: 'Colocando Gotas de Arcoíris y Vellón de Nube en el telar, Titi afinó el dial de viento junto a {{helper.name}}. Siete finos hilos de luz comenzaron a tenderse por el cielo abierto.'
      },
      c2_05_2: {
        text: '«¡Está empezando a unirse! Llevemos estos apuntes de ajuste de vuelta al taller para estabilizar el arcoíris por completo.»'
      }
    }
  },

  ch2_06_cloud_restored: {
    title: 'Vientos más allá del arcoíris',
    locationLabel: 'Mar de Nubes Algodón · Taller Estelar',
    steps: {
      c2_06_1: {
        text: 'En cuanto se cerró el registro del Telar del Arcoíris en el taller, un amplio puente irisado volvió a encenderse sobre el Mar de Nubes y las pequeñas aves despegaron trazando arcos felices.'
      },
      c2_06_2: {
        text: '«El arcoíris llega tan lejos como alcanzan sus alas. Esos pequeños ya nunca perderán el rumbo.»'
      },
      c2_06_3: {
        text: '«Los sueños nacidos en el bosque viajan por el arcoíris del Mar de Nubes… Siguiendo adónde baja la luz, parece sumergirse bajo tierra, hacia la Gruta de Gemas.»'
      },
      c2_06_4: {
        text: '«Vamos a ver qué ocurre con la luz onírica cuando llega a la gruta. Seguro allí abajo también nos espera la siguiente pista del estudio de la abuela.»'
      }
    }
  }
};
