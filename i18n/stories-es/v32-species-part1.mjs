/* ==========================================================================
   SPANISH STORY LOCALIZATION — SPECIES STORIES PART 1 (16 SPECIES, 36 EVENTS)
   ========================================================================== */

export const STORIES_SPECIES_PART1_ES = {
  // 1. por: Poruru (3)
  sp_por_01_starlight_breath: {
    title: 'Aliento de un cristal estelar',
    summary: 'En el taller al atardecer, Titi observa a Poruru pulsar con suavidad el cristal estelar de su pecho.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Ventana al atardecer' },
      s4: { text: 'En el taller en penumbra antes de encender las lámparas, el cristal estelar transparente en el pecho de {{focus.name}} empezó a brillar con un suave dorado.' },
      s5: { text: '«¡Piruru…!»' },
      s6: { text: 'Moviendo el broche estelar de su oreja, {{focus.name}} bajó suavemente su propia intensidad para alumbrar solo el suelo alrededor de sus patitas.' },
      s7: { text: '«Oh… ¡bajas el brillo para no deslumbrar! Aunque tu luz despierta sola en la oscuridad, tú eliges con qué dulzura alumbrar.»' },
      s8: { title: 'Nota de campo · Poruru', text: 'Poruru guarda luz onírica en el cristal estelar de su pecho, pero cuándo y cuánto brilla depende del ánimo y la delicadeza de cada individuo.' }
    }
  },
  sp_por_02_shadow_lantern: {
    title: 'Luz guía entre las sombras',
    summary: 'Cuando un botón de nácar rueda bajo un estante, Poruru presta su luz estelar para hallarlo.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Bajo la mesa de costura' },
      s4: { text: 'Un pequeño botón de nácar rodó desde el costurero y se perdió en lo hondo de la sombra bajo la librería.' },
      s5: { text: '«Mmm, quizá necesite traer un farol para verlo ahí abajo…»' },
      s6: { text: 'Justo entonces, {{focus.name}} bajó de un saltito de la mesa con las orejas atentas y se asomó a la rendija estrecha bajo el estante.' },
      s7: { text: '«¡Piruru! ¡Piru!»' },
      s9: { text: 'Su cola de lazo fugaz se meció proyectando un haz suave que dibujó el contorno del botón. {{focus.name}} lo empujó despacio hacia fuera con una patita.' },
      s10: { text: '«¡Gracias, {{focus.name}}! Las notas de la abuela llamaban a Poruru “guía para amigos perdidos”, ¡qué confiable eres!»' }
    }
  },
  sp_por_03_ribbon_tail_dance: {
    title: 'Arco de un lazo estelar',
    summary: 'Bajo el tragaluz estrellado, Poruru compara su brillo con el cielo nocturno mientras mece la cola.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Tragaluz nocturno' },
      s4: { text: 'Mientras la luz de las estrellas bajaba por el tragaluz, {{focus.name}} se sentó en el alféizar mirando el cielo en silencio con sus grandes ojos azul violeta.' },
      s5: { text: '«Piru… ruuu ✧»' },
      s6: {
        options: {
          quiet: 'Sentarse en silencio a su lado mirando el mismo cielo',
          prism: 'Hacer rodar una canica de vidrio cerca para mezclar su luz'
        }
      },
      c_quiet: { text: 'Cuando Titi se sentó junto a él, {{focus.name}} apoyó la punta de su cola de lazo sobre su manga en serena calma.' },
      c_prism: { text: 'La canica de vidrio dividió la luz estelar de {{focus.name}} en siete colores y pintó un pequeño mapa celeste en el techo. {{focus.name}} agitó las orejas encantado.' },
      join: { text: '«La luz de Poruru se parece a las estrellas, pero la tuya tiene un tono y un compás solo tuyos, {{focus.name}}. Sigue brillando con la intensidad que te haga feliz.»' }
    }
  },

  // 2. pap: Papillon (3)
  sp_pap_01_wind_key: {
    title: 'Llave de corazón movida por la brisa',
    summary: 'Respondiendo a la brisa de la ventana, la llave de cuerda de Papillon gira sola con alegría.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Ventana abierta' },
      s4: { text: 'Cuando una brisa dulce entró por la ventana, la llave dorada en forma de corazón en el lomo de {{focus.name}} empezó a girar sola con brío.' },
      s5: { text: '«¡Pafu, guau! ♪»' },
      s6: { text: 'Sin que ninguna mano le diera cuerda, sus alas translúcidas de mariposa se abrieron destellando y elevaron a {{focus.name}} en un giro ligero sobre la mesa.' },
      s7: { text: '«Ya veo… Cuando eras un juguete alguien tenía que darte cuerda. Ahora la haces girar con tu propia alegría, {{focus.name}}.»' },
      s8: { title: 'Nota de campo · Papillon', text: 'La llave de Papillon no gira por orden, sino al compás de la brisa y de su ánimo. Hasta la inclinación de sus orejas al viento cambia en cada individuo.' }
    }
  },
  sp_pap_02_ribbon_chase: {
    title: 'Juego con pelusas y lazos',
    summary: 'Rodeando una pelusa flotante en el rayo de sol, Papillon la guía suavemente hasta la palma de Titi.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Rayo de sol vespertino' },
      s4: { text: 'Cuando una hebra de pelusa flotó hacia arriba en el rayo de sol, los ojos melocotón de {{focus.name}} brillaron mientras trazaba un giro limpio en el aire.' },
      s5: { text: '«¡Guau! ¡Pafu-pafu! ♪»' },
      s6: { text: 'Sin atraparla del todo, {{focus.name}} impulsó la pelusa más alto con remolinos juguetones y luego la condujo despacio hasta posarse en la palma de Titi.' },
      s7: { text: '«¡Vaya, me la trajiste para enseñármela! No solo persigues el viento: ¡juegas a la par con él!»' },
      s8: { text: '«¡Pafu-uuun! ♪»' }
    }
  },
  sp_pap_03_cloud_breeze: {
    title: 'Veleta sobre las nubes',
    summary: 'Sintiendo corrientes lejanas, Papillon observa desde una viga alta antes de bajar junto a Titi.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Vientos hacia el Mar de Nubes Algodón' },
      s4: { text: 'Posado sobre una viga alta de madera, {{focus.name}} inclinó sus largas orejas caídas como una veleta mirando pasar nubes lejanas.' },
      s5: { text: '«Pafu… kuu…»' },
      s6: { text: 'Tras mirar un rato el horizonte, {{focus.name}} revoloteó hasta el hombro de Titi y rozó suavemente su mejilla tibia con confianza.' },
      s7: { text: '«El deseo de volar hacia cielos lejanos y la paz de saber que tu hogar está aquí: llevar ambas cosas hace tan ligeras tus alas, {{focus.name}}.»' }
    }
  },

  // 3. mel: Meloro (3)
  sp_mel_01_heart_musicbox: {
    title: 'Compases de una caja corazón',
    summary: 'En el taller tranquilo, Meloro improvisa su propia cadencia dulce junto a una caja musical antigua.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Junto a la caja musical' },
      s4: { text: 'Ante la vieja caja musical, {{focus.name}} inclinó sus orejas redondas con atención. Pronto brotaron notas claras como campanillas desde la caja corazón de su pecho.' },
      s5: { text: '«Melooo… la-la ♪»' },
      s6: { text: 'En lugar de repetir la melodía fija de la caja, su canto se abrió hacia una armonía cálida e inesperada completamente suya.' },
      s7: { text: '«¡No es la misma canción…! Según el aire y cómo te sientes, tu melodía cambia poco a poco.»' },
      s8: { title: 'Nota de campo · Meloro', text: 'Meloro traduce ondas sutiles de sueños cercanos en música mediante su caja musical; sin atarse a una partitura, cada uno teje su propia cadencia.' }
    }
  },
  sp_mel_02_lullaby_stitch: {
    title: 'Nana para apuntes nocturnos',
    summary: 'Mientras Titi escribe hasta tarde, Meloro entona una nana sin prisa a su lado.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Escritorio nocturno' },
      s4: { text: 'Bajo la lámpara nocturna, mientras Titi seguía escribiendo observaciones, {{focus.name}} se acercó con pasos callados junto a su codo.' },
      s5: { text: '«Melo… melooo… ♪»' },
      s6: { text: 'Su suave pelaje lavanda se meció despacio mientras una nana serena y pausada tintineaba desde su pecho.' },
      s7: { text: '«Jeje… Casi parece que me dijeras “es hora de descansar un poco”. Sin insistir, logras que toda la tensión se vaya de mis hombros.»' },
      s8: { text: 'En cuanto Titi dejó la pluma, {{focus.name}} entrecerró satisfecho sus ojos rosados y se acurrucó en la esquina del cojín.' }
    }
  },
  sp_mel_03_gold_embroidery: {
    title: 'Bordado dorado y armonía del taller',
    summary: 'Escuchando cada sonido suave del taller, Meloro teje un tarareo dulce para acompañarlos.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Alfombra junto a la ventana' },
      s4: { text: 'El murmullo del destilador, la brisa en el cristal, el tintineo de los frascos… {{focus.name}} sumaba un suave tarareo a cada pequeño sonido.' },
      s5: { text: '«¡Melo, la-la! ♪»' },
      s6: { text: '«¡Has convertido todo el taller en una pequeña orquesta! No cantas solo para calmar a los demás: de verdad amas escuchar cada sonido.»' }
    }
  },

  // 4. cot: Cottonlabi (2)
  sp_cot_01_sweet_nose: {
    title: 'Colita mullida y aroma dulce',
    summary: 'Moviendo su pequeña nariz, Cottonlabi olfatea un cristal de azúcar perdido bajo el estante.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Estante de materiales' },
      s4: { text: '{{focus.name}}, que hacía un momento parecía dormido en el cojín, movió de pronto una orejita corta con atención.' },
      s5: { text: '«Mofu… ¡snif, snif!»' },
      s6: { text: 'Su cuerpo redondo y rosado caminó directo bajo el estante de materiales y dio golpecitos suaves a un Cristal de Azúcar caído bajo un papel.' },
      s7: { text: '«¡Asombroso! Incluso cuando pareces totalmente relajado, tu nariz jamás deja pasar un aroma dulce.»' }
    }
  },
  sp_cot_02_flower_root_nap: {
    title: 'Bordado floral bajo el sol',
    summary: 'Recordando el aroma de las flores del bosque, Cottonlabi se estira en un rayo de vidriera.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Recuerdos del Bosque Dulceestrella' },
      s4: { text: 'Allí donde la luz de colores de la vidriera bañaba el suelo, {{focus.name}} se dejó caer de lado recibiendo la calidez sobre sus bordados florales blancos.' },
      s5: { text: '«Mofuuu… ♪»' },
      s6: { text: '«¿Este rayo de sol se siente tan a gusto como descansar junto a las raíces con musgo del bosque? Esa es la cara de la dicha sin prisa.»' }
    }
  },

  // 5. ber: Berriche (2)
  sp_ber_01_berry_fragrance: {
    title: 'Cola de fresa y círculo aromático',
    summary: 'Berriche arregla sus volantes ante un frasco de vidrio llenando la sala de dulce aroma a baya.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Vitrina' },
      s4: { text: 'Mirando su reflejo en un frasco de cristal claro, {{focus.name}} ahuecó con esmero su cuello blanco plisado y las hojitas de sus orejas.' },
      s5: { text: '«¡Churu! ♪»' },
      s6: { text: 'Cada balanceo de su cola de gema carmesí soltaba una fragancia fresca y dulce como fresas mezcladas con flores de azúcar.' },
      s7: { text: '«Mm, ¡qué aroma tan rico! Ya sabes bien cómo llevar tu perfume favorito alegra todo el ánimo.»' }
    }
  },
  sp_ber_02_whimsical_gift: {
    title: 'Un pétalo prensado por capricho',
    summary: 'Berriche escoge el pétalo más vistoso y lo deja ordenadamente en la esquina del cuaderno de Titi.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Mesa de estudio' },
      s4: { text: 'Tras revisar cada pétalo caído junto al florero, {{focus.name}} tomó el más luminoso en la boca y saltó directo al escritorio.' },
      s5: { text: '«¡Churun!»' },
      s6: { text: 'Dejando el pétalo bien puesto al margen del cuaderno de Titi, {{focus.name}} agitó la cola con aire digno y trotó de vuelta hacia la ventana.' },
      s7: { text: '«Jeje, ¿un poquito tímido? Gracias, {{focus.name}}, lo usaré como marcapáginas de hoy.»' }
    }
  },

  // 6. lun: Lunarie (2)
  sp_lun_01_moon_ear_listen: {
    title: 'Orejas crecientes atentas a ecos',
    summary: 'En una tarde de luna, la piedra lunar de Lunarie destella con calma velando por el taller.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Ventana de luna' },
      s4: { text: 'Luz plateada de luna cayó sobre el largo pelaje claro de {{focus.name}}, haciendo relucir la piedra lunar de su frente como ondas serenas en el agua.' },
      s5: { text: '«Luuu… mm.»' },
      s6: { text: 'Sus orejas de media luna se movieron despacio mientras su velo lila flotaba quieto, como velando los sueños de amigos dormidos sin perturbar ninguno.' },
      s7: { text: '«El Oráculo no es fisgonear en absoluto, ¿verdad? Es una luz serena que se queda cerca y susurra: “todo está bien”.»' }
    }
  },
  sp_lun_02_pearl_silence: {
    title: 'Horas calladas de perla y rocío',
    summary: 'Recordando el Jardín Conejo Lunar, Lunarie contempla en paz la luna reflejada en una pila de agua.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Recuerdos del Jardín Conejo Lunar · Estanque de Plata' },
      s4: { text: 'Cuando la luna asomó en el cuenco de vidrio, {{focus.name}} se inclinó despacio sin hacer sonar sus perlas y miró la quietud plateada.' },
      s5: { text: '«Luuu… ✧»' },
      s6: { text: 'Volviéndose hacia Titi con serena paz, tocó el agua con una patita dibujando un suave anillo mientras la noche se calmaba.' },
      s7: { text: '«Compartir una velada tan silenciosa contigo parece el mayor lujo del mundo, {{focus.name}}.»' }
    }
  },

  // 7. pri: Prismel (2)
  sp_pri_01_rainbow_wake: {
    title: 'Arcoíris tras las alas',
    summary: 'Planeando por la luz de la vidriera, Prismel deja una delgada estela de siete colores en la sala.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Altillo' },
      s5: { text: 'Al cortar sus alas de aurora un rayo de sol, una delicada cinta de siete colores permaneció suspendida tras {{focus.name}} en el aire.' },
      s6: { text: '«¡Priiiin! ✧»' },
      s7: { text: 'La gema corazón flotante en su pecho dio un giro grácil mientras {{focus.name}} se posaba en la viga más alta para mirar abajo.' },
      s8: { text: '«¡Qué maravilla…! No es un arcoíris atrapado en vitrina, sino uno que nace cada vez que vuelas libre, {{focus.name}}.»' }
    }
  },
  sp_pri_02_prism_high_perch: {
    title: 'Descenso desde la viga alta',
    summary: 'Aficionado a las alturas, Prismel baja en suave espiral para compartir luz prismática junto a Titi.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Cielos altos llenos de luz' },
      s4: { text: '{{focus.name}}, que solía reposar en lo más alto de los estantes, bajó hoy en suave espiral hasta flotar al alcance de la mano de Titi.' },
      s5: { text: '«Priii… mm ♪»' },
      s6: { text: 'Sus largas orejas iridiscentes rozaron su mano mientras su cola de lazo pintaba diminutos prismas sobre los frascos del escritorio.' },
      s7: { text: '«¡Bajaste a saludarme! Tanto la libertad de las alturas como el descanso sereno aquí abajo son tuyos, {{focus.name}}.»' }
    }
  },

  // 8. ete: Eternalabi (3)
  sp_ete_01_starry_window: {
    title: 'Un pequeño cielo estrellado dentro',
    summary: 'Dentro de la ventanita de Eternalabi gira con calma una nebulosa azul noche y dorada.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Ventana de estrellas' },
      s5: { text: 'En lo hondo de la ventana cristalina en el pecho de {{focus.name}}, una diminuta nebulosa azul noche y oro giraba despacio como una respiración serena.' },
      s6: { text: '«Eruu… ✧»' },
      s7: { text: 'Su cola —de agujas de reloj y estrellas fugaces— trazó un arco callado volviendo polvo de estrellas hasta las motas del aire.' },
      s8: { text: '«Así que este es el “Conejo Guardamemorias” del que escribió la abuela… Pero no encierras el pasado: lo abrigas mientras caminas adelante.»' }
    }
  },
  sp_ete_02_clock_tail_rhythm: {
    title: 'Agujas que no se detienen',
    summary: 'La corona estelar de Eternalabi gira en suave armonía con el reloj de pared del taller.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Recuerdos de un reloj estrellado' },
      s4: { text: 'Siguiendo el vaivén pausado del péndulo de pared, la corona estelar que flotaba sobre {{focus.name}} comenzó a girar con serenidad.' },
      s5: { text: '«Eruuun… ✧»' },
      s6: { text: '«Aunque el tiempo avance, los recuerdos queridos no se borran; por eso podemos dar el siguiente paso sin miedo. Al mirarte lo siento muy hondo, {{focus.name}}.»' }
    }
  },
  sp_ete_03_gentle_crown: {
    title: 'Corona estelar y carrete de madera',
    summary: 'El sereno Eternalabi muestra su lado juguetón empujando un viejo carrete de madera por la alfombra.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Estante de juguetes' },
      s4: { text: 'Pese a su porte sereno, {{focus.name}} se detuvo en el estante más bajo, empujó con la nariz un viejo carrete de madera y lo vio rodar alegre por la alfombra.' },
      s5: { text: '«¡Eruu! ♪»' },
      s6: { text: '«Jeje… Pueden llamar legendaria a tu especie, pero aquí delante eres un compañero vivo que disfruta los juegos sencillos.»' }
    }
  },

  // 9. mia: Myalotte (2)
  sp_mia_01_box_explorer: {
    title: 'Pequeño explorador de cajas vacías',
    summary: 'Zambulléndose de cabeza en una caja, Myalotte recupera un carrete perdido de Hilo de Plata.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Junto a la caja de suministros' },
      s4: { text: 'Con un tintineo alegre de su cascabel, solo una cola color té con leche quedó asomando tiesa fuera de la caja vacía.' },
      s5: { text: '«¡Myaro! ¡Mya!»' },
      s6: { text: 'Asomando de nuevo con sus lazos desparejados dando saltitos, {{focus.name}} empujó un carrete de Hilo de Plata con su almohadilla en forma de flor.' },
      s7: { text: '«¡Oh, el Hilo de Plata que estaba buscando! Pareces travieso, pero siempre encuentras tesoros escondidos.»' }
    }
  },
  sp_mia_02_stitch_pride: {
    title: 'Puntadas de memoria',
    summary: 'Cuando Titi acaricia las costuras del costado de Myalotte, responde con un cálido ronroneo.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Cojín de terciopelo' },
      s4: { text: 'Haciendo una pausa al acicalarse, {{focus.name}} lamió con cuidado las puntadas finas de su costado antes de apoyarse tibio contra la rodilla de Titi.' },
      s5: { text: '«Myarooo… rrr-rrr…»' },
      s6: { text: '«Esas puntadas muestran con cuánto cariño te sostuvieron una vez. Y ahora forman parte de tu propio pelaje tibio.»' }
    }
  },

  // 10. noa: Noiril (2)
  sp_noa_01_velvet_shadow: {
    title: 'Ojos dorados en la ventana nocturna',
    summary: 'Apreciando su espacio callado, Noiril contempla la noche desde la sombra del estante.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Ventana nocturna' },
      s4: { text: 'Desde la sombra de un estante alto fuera del halo de la lámpara, dos ojos color oro lunar parpadearon serenos mientras la cola estrellada de {{focus.name}} rozaba el aire fresco.' },
      s5: { text: '«Noa…»' },
      s6: { text: '«No hace falta que te acerques si prefieres quedarte ahí. Tu rato silencioso mirando la noche es importante para ti, {{focus.name}}.»' },
      s7: { text: 'Al sonreír Titi sin invadir su sitio, {{focus.name}} agitó apenas su cuello de encaje plateado y respondió con un parpadeo lento y confiado.' }
    }
  },
  sp_noa_02_secret_trace: {
    title: 'Encaje plateado y un pequeño secreto',
    summary: 'Compartiendo confianza callada, Noiril hace rodar una chispa de polvo estelar desde su rincón para Titi.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Rincón de la librería' },
      s4: { text: 'Desde el rincón tranquilo de la librería donde le gustaba descansar solo, {{focus.name}} hizo rodar despacio un grano brillante de arena estelar hasta el zapato de Titi.' },
      s5: { text: '«Noa… ♪»' },
      s6: { text: '«¿Me compartes un tesoro que encontraste? Aunque te quedes callado en tu rincón, siempre cuidas de todos aquí.»' }
    }
  },

  // 11. mim: Mimolette (2)
  sp_mim_01_bloom_melody: {
    title: 'Notas de un capullo que abre',
    summary: 'Al abrirse una flor en la ventana, la caja de pétalo de Mimolette entona un acorde alegre.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Macetas de la ventana' },
      s4: { text: 'En el instante en que un capullo en el alféizar separó sus pétalos, la caja musical en forma de pétalo en el pecho de {{focus.name}} sonó con un acorde vivaz.' },
      s5: { text: '«¡Mimo! ¡La-la-la! ♪»' },
      s6: { text: 'Balanceando su corona de mimosa, {{focus.name}} dio unos pasitos alegres con su pelaje crema rebotando al sol.' },
      s7: { text: '«¡Convertiste en canción el pequeño temblor de una flor al abrirse! Gracias a ti oímos la primavera dentro de la sala.»' }
    }
  },
  sp_mim_02_sunny_waltz: {
    title: 'Pequeño vals al atardecer',
    summary: 'Habitualmente vivaz, Mimolette suaviza su canto en un tierno tarareo cuando el ocaso tiñe el suelo.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Suelo al atardecer' },
      s4: { text: 'Aunque cantó alegre toda la tarde, al bañar el ámbar del ocaso el suelo, {{focus.name}} meció su lazo verde lima y pasó a un tarareo dulce y callado.' },
      s5: { text: '«Mimooo… hmm-hmm ♪»' },
      s6: { text: '«No solo eres alegre: eliges justo la música que le va a cada hora. Qué oído tan delicado tienes.»' }
    }
  },

  // 12. vel: Bell Puff (2)
  sp_vel_01_bell_wingbeat: {
    title: 'Aleteo y campanita en la cabeza',
    summary: 'Redondito como algodón de azúcar, Bell Puff tintinea suave al volar en la corriente del taller.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Bajo el tragaluz' },
      s4: { text: 'Tilin, tilin. Acompañado por un campanilleo limpio, el esponjoso {{focus.name}} batió sus alas de nube con alegría sobre la sala.' },
      s5: { text: '«¡Chirin, pafu! ♪»' },
      s6: { text: 'Apenas aterrizó, se hizo una bolita mullida sobre el cojín escondiendo su piquito amarillo entre las plumas.' },
      s7: { text: '«¡Digno pájaro del Mar de Nubes! Cuando la brisa está de buen humor, hasta tu campanita suena más saltarina.»' }
    }
  },
  sp_vel_02_cloud_nap_chime: {
    title: 'Siesta de nube redondita',
    summary: 'La pequeña llave en el vientre de Bell Puff reposa al compás de su respiración tranquila.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Vientos del Mar de Nubes Algodón' },
      s4: { text: 'Cuando Titi acarició con cuidado su plumaje mullido sin golpear la campanita de su cabeza, {{focus.name}} soltó un único y confiado tintineo.' },
      s5: { text: '«Pafuuu… tilin…»' },
      s6: { text: '«Pareces despreocupado, pero siempre eliges exactamente el rincón donde te sientes más seguro para acurrucarte.»' }
    }
  },

  // 13. arc: Arquill (2)
  sp_arc_01_star_feather: {
    title: 'Luz estelar en la punta de las alas',
    summary: 'Arquill recoge sol junto a la ventana y planea abajo para dejar un brillo suave en un rincón oscuro.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Estantería alta' },
      s5: { text: 'Desplegando las alas en lo alto de la librería, {{focus.name}} atrapó la luz hasta que las puntas de cristal estelar de sus plumas brillaron en oro puro.' },
      s6: { text: '«¡Kyurii! ✧»' },
      s7: { text: 'Dejando una estela con sus largas plumas de cola, planeó suave hasta el rincón sombrío de almacén depositando allí un halo sereno de luz.' },
      s8: { text: '«Traer luz recogida de lo alto hacia los rincones oscuros… Tienes ojos que ven lejos y un corazón muy bondadoso.»' }
    }
  },
  sp_arc_02_tail_comet: {
    title: 'Descanso para ojos que ven lejos',
    summary: 'Audaz en las expediciones, Arquill se relaja en silencio junto al farol cálido de casa.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Junto al farol' },
      s4: { text: 'Bajo el fulgor tibio del farol, {{focus.name}} se acicaló despacio una a una sus plumas celestes y doradas.' },
      s5: { text: '«Kyuru…»' },
      s6: { text: '«Vuelas con tanta decisión en el cielo abierto, pero aquí incluso la punta de tus alas descansa. Reposa todo lo que quieras antes del próximo viaje.»' }
    }
  },

  // 14. gem: Gemina (2)
  sp_gem_01_crystal_tuning: {
    title: 'Orejas de cristal y destilador',
    summary: 'Captando una leve vibración en el Destilador Arcano, Gemina lo afina con suavidad.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Destilador Arcano' },
      s4: { text: 'En el instante en que un serpentín de vidrio del Destilador Arcano emitió un leve temblor, las largas orejas de cristal de {{focus.name}} giraron directo al sonido.' },
      s5: { text: '«¡Kyuin, kon!»' },
      s6: { text: 'Con un toque delicado de su cola de varita estelar en el broche, el temblor cesó y la luz limpia de Yumel volvió a fluir pareja.' },
      s7: { text: '«¡Vaya…! Detectaste el desajuste y lo afinaste antes siquiera de que yo lo notara. ¿El flujo mágico suena como música en tus orejas?»' }
    }
  },
  sp_gem_02_gem_row: {
    title: 'Filas ordenadas en la bandeja de gemas',
    summary: 'El metódico Gemina alinea fragmentos de cristal por color y brillo solo para verlos relucir.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Bandeja de Gemas' },
      s4: { text: 'Ante la Bandeja de Gemas, el zorro cristalino rosa pálido {{focus.name}} ordenó esquirlas de cuarzo en una fila impecable de menor a mayor.' },
      s5: { text: '«¡Kon! ♪»' },
      s6: { text: '«¡Qué bonito…! No es solo orden: disfrutas viendo cómo se reflejan entre sí todos esos destellos, ¿verdad?»' }
    }
  },

  // 15. gran: Granitte (2)
  sp_gran_01_gentle_strength: {
    title: 'Fuerza amable de cristal menta',
    summary: 'Tras mover sin esfuerzo una caja pesada, Granitte rodea con cuidado un solo pétalo caído.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Rincón de suministros' },
      s4: { text: 'Al ver a Titi intentar mover un cajón pesado lleno de metal arcano, {{focus.name}} trotó hasta él, apoyó su cuerno de cristal y lo deslizó sin esfuerzo contra la pared.' },
      s5: { text: '«¡Guran! ¡Brrru!»' },
      s6: { text: 'Al ver una diminuta flor prensada en el suelo al volver, {{focus.name}} desvió con esmero sus patas firmes dando un amplio rodeo para no pisarla.' },
      s7: { text: '«Tan fuerte y a la vez tan cuidadoso de no rozar ni la flor más pequeña. ¡Esa dulzura es lo más genial de ti, {{focus.name}}!»' }
    }
  },
  sp_gran_02_steady_steps: {
    title: 'Articulaciones doradas y paso firme',
    summary: 'El ritmo pausado y constante de Granitte llena a Titi de serena confianza.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Recuerdos de la Gruta de Gemas' },
      s4: { text: 'Ya fuera cargando materiales pesados o patrullando el taller, el paso de {{focus.name}} nunca vacilaba, con sus cristales verde menta brillando en calma.' },
      s5: { text: '«¡Brrru! ♪»' },
      s6: { text: '«No hace falta correr para ser confiable. Tener un compañero que camina tan firme a nuestro lado hace que todo parezca seguro.»' }
    }
  },

  // 16. coro: Coropapi (2)
  sp_coro_01_heart_nose_share: {
    title: 'Nariz de corazón y bayas compartidas',
    summary: 'Al hallar una nuez dulce del bosque, Coropapi la rueda a los pies de Titi antes de probarla.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Junto a la cesta' },
      s4: { text: 'Al ver una nuez dulce que rodó fuera de la cesta, {{focus.name}} agitó la cola entusiasmado haciendo saltar los pétalos de su lomo.' },
      s5: { text: '«¡Koro! ¡Guau, guau!»' },
      s6: { text: 'En vez de comérsela solo, acercó la golosina hasta el zapato de Titi con su nariz en forma de corazón y miró arriba feliz.' },
      s7: { text: '«Con lo mucho que te gustan los bocados dulces, ¡siempre quieres compartir la alegría primero! Ven, partámosla a medias.»' }
    }
  },
  sp_coro_02_petal_sprint: {
    title: 'Orejas de hoja en patrulla alegre',
    summary: 'Tras dar alegres vueltas por el taller, Coropapi se acurruca feliz para una merecida siesta.',
    locationLabel: 'Taller Estelar',
    steps: {
      s1: { label: 'Taller Estelar · Alfombra' },
      s4: { text: 'Tras dar tres alegres carreras por todo el taller con sus orejas bordadas de hojas al viento, {{focus.name}} resopló contento y se dejó caer sobre el cojín.' },
      s5: { text: '«Korooo… guau ♪»' },
      s6: { text: '«¡Jugar con todo el corazón y luego descansar con todo el corazón! Solo tenerte aquí vuelve más alegre todo el taller, {{focus.name}}.»' }
    }
  }
};
