/* ==========================================================================
   SPANISH STORY LOCALIZATION — VER.3.2 6-REGION ECOLOGY STORIES (36 EVENTS)
   6 Regions × 6 Ecological Vignettes
   ========================================================================== */

export const STORIES_ECOLOGY_ES = {
  // REGION 0: BOSQUE DULCEESTRELLA (6)
  eco_r0_01_wilting_sugar: {
    title: 'Susurros de las flores de azúcar',
    summary: 'En el Bosque Dulceestrella antes de restaurarlo, percibe el dulce aroma y las chispas que resisten.',
    steps: {
      s1: {label: 'Bosque Dulceestrella · Prado Dulceestrella'},
      s4: { text: 'Cuando {{leader.name}} se asomó suavemente a las raíces de una flor marchita, un diminuto cristal estelar enterrado parpadeó aún encendido.' },
      s5: { text: '«Los sueños del bosque no se han apagado… Bajo las raíces solo esperan el día de volver a circular.»' }
    }
  },
  eco_r0_02_wild_shade: {
    title: 'Pequeños vecinos de Arboleda Nuboveja',
    summary: 'Observa en silencio a Cottonlabi y Myalotte silvestres viviendo bajo las hojas dulces.',
    steps: {
      s1: {label: 'Bosque Dulceestrella · Arboleda Nuboveja'},
      s3: {label: 'Cottonlabi silvestre'},
      s4: { text: 'En la sombra perfumada, un Cottonlabi silvestre recogió bayas de azúcar caídas, rozó el hocico con un Myalotte que pasaba y volvió ágil entre las hojas.' },
      s5: { text: '«Incluso fuera del taller, las criaturas del bosque cuidan unas de otras a su manera tan gentil.»' }
    }
  },
  eco_r0_03_scent_and_light: {
    title: 'Capullos que responden a luz y olfato',
    summary: 'Ante un compañero hábil en Olfato o Luz, los capullos cerrados del bosque se estremecen.',
    steps: {
      s1: {label: 'Bosque Dulceestrella · Claro en Penumbra'},
      s4: { text: 'Al dejar {{helper.name}} fluir el aura suave de {{helper.skill}}, los capullos cerrados bajo las hojas vibraron dulcemente como si despertaran.' },
      s5: { text: '«¡Hasta las flores del bosque responden al don de {{helper.name}}! Parece una charla silenciosa entre seres vivos.»' }
    }
  },
  eco_r0_04_blooming_spring: {
    title: 'Luz que brota de la Fuente Flor de Azúcar',
    summary: 'En el Bosque Dulceestrella restaurado, disfruta de las flores abiertas y la luz viva.',
    steps: {
      s1: {label: 'Bosque Dulceestrella · Fuente Flor de Azúcar'},
      s5: { text: 'Junto a la fuente restaurada, luz tibia de sueños brotaba sin cesar de los pétalos abiertos, rebotando como estrellas dulces junto a los pies de {{leader.name}}.' },
      s6: { text: '«Brilla tanto que cuesta creer que sea el mismo bosque al que entramos al inicio. Lo mejor es que ya hace circular su luz por sí mismo.»' }
    }
  },
  eco_r0_05_cotton_bench_rest: {
    title: 'Brisa dulce en el Banco de Algodón',
    summary: 'En el banco de descanso del bosque, haz una pausa con tu compañero entre el aroma recobrado.',
    steps: {
      s1: {label: 'Bosque Dulceestrella · Banco de Algodón'},
      s4: { text: 'Descansando en el Banco de Algodón, pasó una brisa cargada de polen dulce y {{leader.name}} entrecerró los ojos con hondo alivio.' },
      s5: { text: '«Por lejos que viajemos por otras regiones, regresar a este bosque siempre se siente como respirar hondo.»' }
    }
  },
  eco_r0_06_pollen_phenomenon: {
    title: 'Destello de un fenómeno del bosque',
    summary: 'Presencia un fenómeno mágico vivo desplegándose en el Bosque Dulceestrella junto a tu compañero.',
    steps: {
      s1: {label: 'Bosque Dulceestrella · Observación de fenómeno'},
      s5: { text: 'Incontables motas luminosas se alzaron a la vez envolviendo todo el bosque en suave niebla onírica. {{leader.name}} miró arriba maravillado y soltó un sonido alegre.' },
      s6: { text: '«¡Vaya… todo el ecosistema del bosque está resonando! Momentos así explican por qué nunca podría dejar de investigar.»' }
    }
  },

  // REGION 1: MAR DE NUBES ALGODÓN (6)
  eco_r1_01_broken_arc: {
    title: 'Al borde del arcoíris roto',
    summary: 'En el Mar de Nubes Algodón sin restaurar, observa nubes y aves del cielo esperando el viento.',
    steps: {
      s1: {label: 'Mar de Nubes Algodón · Muelle de Nubes'},
      s4: { text: 'Más allá del muelle, el puente del arcoíris se cortaba de golpe dejando jirones de nube girando perdidos. {{leader.name}} miró al viento y llamó suave hacia el cielo.' },
      s5: { text: '«Cuando los caminos del cielo sanen, los pequeños voladores de estas nubes podrán viajar muchísimo más lejos.»' }
    }
  },
  eco_r1_02_wild_birds: {
    title: 'Alas en reposo en Colina Veleta',
    summary: 'Observa a Bell Puff y Arquill silvestres compartir corrientes de aire descansando sus alas.',
    steps: {
      s1: {label: 'Mar de Nubes Algodón · Colina Veleta'},
      s3: {label: 'Bell Puff silvestre'},
      s4: { text: 'Sobre una nube mullida, un redondo Bell Puff hizo sonar su campanilla y un Arquill en vuelo respondió con una cinta de luz: la colina parecía una posada para viajeros alados.' },
      s5: { text: '«Usando las corrientes de viento como señales, las aves del cielo tienen sus propios acuerdos allá arriba.»' }
    }
  },
  eco_r1_03_flight_updraft: {
    title: 'Corrientes ascendentes y señal de alas',
    summary: 'Un compañero con el don Vuelo aprovecha las corrientes del mar de nubes con gracia natural.',
    steps: {
      s1: {label: 'Mar de Nubes Algodón · Grieta de Viento'},
      s4: { text: 'Al entregarse {{helper.name}} suavemente a la brisa, copos de nube giraron hacia arriba revelando de un vistazo el paso más seguro.' },
      s5: { text: '«¡El secreto no es pelear contra el viento, sino hacerse su amigo! Contigo el cielo entero se siente más cerca, {{helper.name}}.»' }
    }
  },
  eco_r1_04_restored_rainbow: {
    title: 'Puente arcoíris hacia el horizonte',
    summary: 'En el Mar de Nubes Algodón restaurado, mira a las aves cruzar bajo el arcoíris renacido.',
    steps: {
      s1: {label: 'Mar de Nubes Algodón · Telar del Arcoíris'},
      s5: { text: 'Desde el telar, un arcoíris de siete colores se tendió hasta islas lejanas de nube. {{leader.name}} vio feliz a las aves cruzar dejando atrás finos tintineos.' },
      s6: { text: '«Ya nadie tiene por qué perderse aquí arriba. Con los caminos del cielo abiertos, todo el mar de nubes respira.»' }
    }
  },
  eco_r1_05_fluffy_cloud_drift: {
    title: 'Tarde blanca sobre nubes mullidas',
    summary: 'En las corrientes restauradas, disfruta la tibieza elástica de las nubes recién brotadas.',
    steps: {
      s1: {label: 'Mar de Nubes Algodón · Banco de Nube Mullida'},
      s4: { text: 'Nuevos copos de nube brotaron bajo sus pasos, y {{leader.name}} se hundió en el cojín blanco antes de rebotar encantado.' },
      s5: { text: '«Cuando regresa el flujo de los sueños, hasta las propias nubes se vuelven más esponjosas.»' }
    }
  },
  eco_r1_06_rainbow_phenomenon: {
    title: 'Un fenómeno singular sobre las nubes',
    summary: 'Contempla un fenómeno mágico desplegándose sobre el Mar de Nubes Algodón.',
    steps: {
      s1: {label: 'Mar de Nubes Algodón · Observación de fenómeno'},
      s5: { text: 'Un halo radiante atravesó las nubes tiñendo el algodón celeste de brillo perlado. {{leader.name}} miró el cielo con ojos abiertos y fascinados.' },
      s6: { text: '«Esa luz parece como si el propio cielo cantara… ¡Guardémoslo tanto en mi cuaderno como en el álbum!»' }
    }
  },

  // REGION 2: GRUTA DE GEMAS (6)
  eco_r2_01_silent_pillars: {
    title: 'Escuchando el Pilar de Cristal Mudo',
    summary: 'En la gruta apagada, escucha la tenue resonancia que aún duerme dentro del cristal.',
    steps: {
      s1: {label: 'Gruta de Gemas · Boca de Mina Azul'},
      s4: { text: 'Al acercarse {{leader.name}} al pilar frío y mudo, un tintineo leve —como canicas de vidrio rozándose— ascendió desde lo hondo de la tierra.' },
      s5: { text: '«Aunque por fuera parezca sellado, sigue listo para dejar pasar la luz una vez más.»' }
    }
  },
  eco_r2_02_wild_crystals: {
    title: 'Gemas de la Caverna del Eco',
    summary: 'Descubre a Gemina y Granitte silvestres cuidando en calma los pasajes de la gruta.',
    steps: {
      s1: {label: 'Gruta de Gemas · Caverna del Eco'},
      s3: {label: 'Gemina silvestre'},
      s4: { text: 'Granitte levantaba fragmentos caídos con cuidado sereno mientras Gemina ajustaba el ángulo de la luz con la punta de su cola. En la gruta vivía una comunidad meticulosa y calma.' },
      s5: { text: '«Aunque nadie los mire, cuidan su hogar con muchísimo esmero.»' }
    }
  },
  eco_r2_03_magic_resonance: {
    title: 'Magia y fuerza junto al Portón de Cristal',
    summary: 'Un compañero con Arcano, Fuerza o Luz arranca una resonancia pura de los muros.',
    steps: {
      s1: {label: 'Gruta de Gemas · Portón de Cristal'},
      s4: { text: 'Al rozar el {{helper.skill}} de {{helper.name}} el muro cristalino, un eco límpido como campana corrió en cadena hasta las salas profundas.' },
      s5: { text: '«¡Es como si toda la gruta fuera un enorme instrumento musical, {{helper.name}}!»' }
    }
  },
  eco_r2_04_lit_cavern: {
    title: 'Una gruta luminosa como canicas de vidrio',
    summary: 'En la Gruta de Gemas restaurada, maravíllate al ver la luz viajar de pilar en pilar.',
    steps: {
      s1: {label: 'Gruta de Gemas · Pilar de Cristal'},
      s5: { text: 'La luz encendida en un pilar saltó al cristal vecino pintando un mapa celeste de zafiro y oro en el techo. {{leader.name}} alzó la vista maravillado.' },
      s6: { text: '«Guardar la luz para uno solo deja oscuridad, pero cuando los pilares se la pasan unos a otros, brilla toda la gruta.»' }
    }
  },
  eco_r2_05_quiet_water_room: {
    title: 'Manantial claro de Aguas Quietas',
    summary: 'Junto al manantial centelleante de la gruta, descansa con tu compañero tras la marcha.',
    steps: {
      s1: {label: 'Gruta de Gemas · Sala de Aguas Quietas'},
      s4: { text: 'En la sala espejada de luz azulada escucharon el murmullo constante del manantial mientras {{leader.name}} parpadeaba sereno ante la superficie brillante.' },
      s5: { text: '«El aire aquí abajo es fresco, pero esta sala se siente tan cálida y acogedora.»' }
    }
  },
  eco_r2_06_crystal_phenomenon: {
    title: 'Cuando cantan juntos todos los cristales',
    summary: 'Presencia un fenómeno de resonancia cristalina vibrando por la gruta junto a tu compañero.',
    steps: {
      s1: {label: 'Gruta de Gemas · Observación de fenómeno'},
      s5: { text: 'Todos los pilares entonaron un acorde puro al unísono haciendo caer motas luminosas del techo como nieve brillante. {{leader.name}} alzó sus ojos chispeantes.' },
      s6: { text: '«¡Los cristales se llaman unos a otros…! Hasta este mundo bajo tierra está vivo de verdad.»' }
    }
  },

  // REGION 3: LAGO SODA DE SIRENAS (6)
  eco_r3_01_sunken_bubbles: {
    title: 'Viejas canciones subiendo en burbujas',
    summary: 'En el Lago Soda de Sirenas sin restaurar, escucha las burbujas perladas que suben del fondo.',
    steps: {
      s1: {label: 'Lago Soda de Sirenas · Orilla Burbujeante'},
      s4: { text: 'Cada vez que estallaba una burbuja perlada en la orilla, un fragmento delicado de melodía flotaba en la brisa. {{leader.name}} miró el agua y llamó suavemente.' },
      s5: { text: '«Las canciones de los juguetes hundidos siguen respirando bajo el agua. Volveremos a unir hasta la última nota.»' }
    }
  },
  eco_r3_02_wild_lake_friends: {
    title: 'Juegos de burbujas en el Claustro',
    summary: 'Mira a Merchelle y Sodarium silvestres tejer anillos de burbujas brillantes sobre el lago.',
    steps: {
      s1: {label: 'Lago Soda de Sirenas · Claustro de Sirenas'},
      s3: {label: 'Sodarium silvestre'},
      s4: { text: 'Alrededor de una Merchelle que se deslizaba por el agua clara, un Sodarium trazaba giros dejando burbujas estrelladas. La orilla centelleaba como risas suaves.' },
      s5: { text: '«Son tan distintos en forma, y sin embargo comparten el mismo lago en una armonía tan alegre.»' }
    }
  },
  eco_r3_03_swim_and_song: {
    title: 'Ondas que responden al nado y al canto',
    summary: 'Un compañero hábil en Nado o Canto comparte un diálogo chispeante con las aguas.',
    steps: {
      s1: {label: 'Lago Soda de Sirenas · Aguas de Soda'},
      s4: { text: 'Al enviar {{helper.name}} la resonancia de {{helper.skill}} sobre el lago, las caracolas del fondo respondieron a la vez con columnas ascendentes de burbujitas.' },
      s5: { text: '«¡Increíble, el lago entero acaba de contestarle a {{helper.name}}!»' }
    }
  },
  eco_r3_04_shell_chorus: {
    title: 'El Escenario Caracola donde canta el lago',
    summary: 'En el Lago Soda de Sirenas restaurado, disfruten del coro renacido de caracolas.',
    steps: {
      s1: {label: 'Lago Soda de Sirenas · Escenario Caracola'},
      s5: { text: 'Armonías limpias fluyeron desde el Escenario Caracola por toda la superficie, animando hasta a las conchitas de la orilla a sumarse. {{leader.name}} se mecía feliz.' },
      s6: { text: '«Nunca es una sola voz: todas esas burbujas y caracolas tejidas juntas hacen que el coro sea tan tierno.»' }
    }
  },
  eco_r3_05_floating_leaf_rest: {
    title: 'Ondas en el Refugio de Nenúfares',
    summary: 'Meciéndose en ondas suaves, disfruten los reflejos cristalinos del lago juntos.',
    steps: {
      s1: {label: 'Lago Soda de Sirenas · Refugio de Nenúfares'},
      s4: { text: 'Asomados desde el nenúfar, guijarros de colores y burbujas perladas atrapaban el sol bajo el agua. {{leader.name}} tocó la superficie para ver ensancharse los anillos.' },
      s5: { text: '«Poder detenerse junto a un lago tan sereno entre viajes se siente como un gran regalo.»' }
    }
  },
  eco_r3_06_bubble_phenomenon: {
    title: 'Cuando las burbujas cantoras suben al cielo',
    summary: 'Observa un fenómeno mágico ascender desde las aguas centelleantes del Lago Soda de Sirenas.',
    steps: {
      s1: {label: 'Lago Soda de Sirenas · Observación de fenómeno'},
      s5: { text: 'Incontables burbujas luminosas subieron del lago cantando notas delicadas hasta fundir agua y cielo en uno. {{leader.name}} siguió con dulzura una burbuja brillante.' },
      s6: { text: '«¡Guau, cada burbuja canta su propia nota…! Nunca quiero olvidar esta vista.»' }
    }
  },

  // REGION 4: JARDÍN CONEJO LUNAR (6)
  eco_r4_01_sleeping_petals: {
    title: 'Quietud del parterre que espera la luna',
    summary: 'En el Jardín Conejo Lunar sin restaurar, percibe el latido suave en los capullos cerrados.',
    steps: {
      s1: {label: 'Jardín Conejo Lunar · Parterre Dormido'},
      s4: { text: 'Al inclinarse {{leader.name}} hacia un capullo cerrado del Parterre Dormido, una gota plateada de rocío onírico brilló tenuemente entre sus pétalos.' },
      s5: { text: '«No olvidaron cómo florecer: solo guardan sus recuerdos a salvo hasta que la luna vuelva a salir.»' }
    }
  },
  eco_r4_02_wild_moon_dance: {
    title: 'Un instante en el Claro del Vals Lunar',
    summary: 'Junto al Estanque de Plata, Lunarie y Noiril silvestres velan por fragmentos de sueño.',
    steps: {
      s1: {label: 'Jardín Conejo Lunar · Claro del Vals Lunar'},
      s3: {label: 'Lunarie silvestre'},
      s4: { text: 'Junto al Estanque de Plata, un Lunarie silvestre mecía sus orejas en medialuna mientras un Noiril velaba en silencio desde el seto con serenos ojos dorados.' },
      s5: { text: '«Ninguno hace un solo ruido, pero se siente cuán profundamente confían uno en el otro.»' }
    }
  },
  eco_r4_03_dream_reading_path: {
    title: 'El paso abierto por el Seto Adormecido',
    summary: 'Guiados por el Oráculo o la Luz de un compañero, el sendero lunar se abre sereno ante ustedes.',
    steps: {
      s1: {label: 'Jardín Conejo Lunar · Seto Adormecido'},
      s4: { text: 'Cuando el {{helper.skill}} de {{helper.name}} rozó el rocío plateado, las ramas enredadas se apartaron suaves a ambos lados revelando el camino recto de laurel.' },
      s5: { text: '«En vez de forzar el paso, te acoplaste al ritmo del sueño del jardín y nos dio la bienvenida, {{helper.name}}.»' }
    }
  },
  eco_r4_04_moon_clock_bloom: {
    title: 'Recuerdos floreciendo ante el Reloj Lunar',
    summary: 'En el Jardín Conejo Lunar restaurado, mira abrirse las flores de luna con el reloj en marcha.',
    steps: {
      s1: {label: 'Jardín Conejo Lunar · Reloj Lunar'},
      s5: { text: 'Al señalar el Reloj Lunar restaurado la posición de la luna, las flores de luna del jardín entero se abrieron derramando luz de plata. {{leader.name}} aspiró su suave aroma.' },
      s6: { text: '«Flores de memoria que abren cada noche y descansan cada mañana… Volvió el verdadero ritmo del jardín.»' }
    }
  },
  eco_r4_05_star_bench_twilight: {
    title: 'Esperando el ocaso bajo estrellas',
    summary: 'Recibe el paso silencioso del crepúsculo a la noche lunar junto a tu compañero.',
    steps: {
      s1: {label: 'Jardín Conejo Lunar · Banco Bajo Estrellas'},
      s4: { text: 'Al oscurecerse el cielo de violeta a azul medianoche, frescas motas de luz empezaron a elevarse una a una desde los parterres. {{leader.name}} observaba sereno junto a Titi.' },
      s5: { text: '«Nunca supe que el breve instante entre el día y la noche pudiera sentirse tan tierno.»' }
    }
  },
  eco_r4_06_moon_phenomenon: {
    title: 'Flores de luna y bruma de plata',
    summary: 'Detente maravillado ante un fenómeno mágico vivo floreciendo en el Jardín Conejo Lunar.',
    steps: {
      s1: {label: 'Jardín Conejo Lunar · Observación de fenómeno'},
      s5: { text: 'Un fulgor plateado ascendió de los pétalos al cielo nocturno tejiendo una cortina luminosa entre el reflejo del estanque y las estrellas. {{leader.name}} se inclinó hacia la luz.' },
      s6: { text: '«Parece que los sueños del jardín regresan despacio hacia las estrellas… Qué fenómeno tan hermoso.»' }
    }
  },

  // REGION 5: FERIA DE SUEÑOS OLVIDADOS (6)
  eco_r5_01_faded_gate: {
    title: 'Recuerdos tranquilos en el Portal Descolorido',
    summary: 'En la feria sin restaurar, observa la luz suave que aún cuidan los guardianes de juguete.',
    steps: {
      s1: {label: 'Feria de Sueños Olvidados · Portal Descolorido'},
      s4: { text: 'Más allá del portón oxidado, una sola bombillita parpadeaba firme sin apagarse. Sin miedo, {{leader.name}} avanzó suave para mirar su calor.' },
      s5: { text: '«Este no es un lugar triste. El cariño que alguien nunca quiso olvidar sigue brillando justo aquí.»' }
    }
  },
  eco_r5_02_wild_keepers: {
    title: 'Guardianes de la Caseta del Carrusel',
    summary: 'Contempla a Tokibell y Reine Memoria silvestres cuidando fielmente los recuerdos del pasado.',
    steps: {
      s1: {label: 'Feria de Sueños Olvidados · Caseta del Carrusel'},
      s3: {label: 'Tokibell silvestre'},
      s4: { text: 'Un Tokibell sacudía el polvo de un caballito parado con su ala mientras una Reine Memoria afinaba una caja musical con engranajes flotantes. Su devoción era serena y tierna.' },
      s5: { text: '«Estuvieron protegiendo este lugar todo este tiempo, ¿verdad? Desde ahora, en lugar de encerrarlo, dejemos entrar aire fresco juntos.»' }
    }
  },
  eco_r5_03_gears_and_song: {
    title: 'Dones que alcanzan los engranajes parados',
    summary: 'El don de un compañero envía un pulso suave por la antigua relojería de la feria.',
    steps: {
      s1: {label: 'Feria de Sueños Olvidados · Torre del Reloj Vivo'},
      s4: { text: 'Al hacer resonar {{helper.name}} su {{helper.skill}}, las aspas quietas de la noria crujieron despacio y un hilo estelar entró en la cerradura de la torre.' },
      s5: { text: '«¡Respondió! Por mucho tiempo que un engranaje lleve detenido, juntos podemos ayudarle a girar otra vez.»' }
    }
  },
  eco_r5_04_turning_carousel: {
    title: 'El carrusel al que siempre puedes volver',
    summary: 'En la feria restaurada, contempla girar suavemente el carrusel y las corrientes de sueños.',
    steps: {
      s1: {label: 'Feria de Sueños Olvidados · Gran Resorte de los Sueños'},
      s5: { text: 'El Gran Resorte giraba sin prisas mientras los faroles de la feria se fundían con brisas llegadas de las otras cinco regiones. {{leader.name}} saltó feliz por un anillo de luz.' },
      s6: { text: '«Los sueños que un día se encerraron ya pueden viajar a cualquier cielo y volver siempre a casa. El deseo de la abuela por fin halló su verdadera forma.»' }
    }
  },
  eco_r5_05_open_park_stroll: {
    title: 'Puestos de recuerdos y brisa nueva',
    summary: 'Pasea por la feria renovada junto a tu compañero donde pasado y presente se encuentran.',
    steps: {
      s1: {label: 'Feria de Sueños Olvidados · Puesto de Recuerdos'},
      s4: { text: 'Los banderines de los puestos antes solitarios ondeaban alegres con una brisa grata, y {{leader.name}} canturreó feliz viendo bailar las cintas.' },
      s5: { text: '«Proteger recuerdos no significa congelar el mañana. Volvamos de visita aquí tantas veces como queramos.»' }
    }
  },
  eco_r5_06_carousel_phenomenon: {
    title: 'El instante en que brilla el carrusel',
    summary: 'Quédate maravillado junto a tu compañero cuando un fenómeno mágico ilumina toda la feria.',
    steps: {
      s1: {label: 'Feria de Sueños Olvidados · Observación de fenómeno'},
      s5: { text: 'Un halo de siete colores floreció sobre el Gran Resorte cubriendo toda la feria de tintineos como lluvia estelar. Los ojos de {{leader.name}} brillaban asombrados.' },
      s6: { text: '«¡Parece que el mundo entero nos estuviera bendiciendo…! Jamás olvidaré el día de hoy.»' }
    }
  }
};
