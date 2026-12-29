/* ==========================================================================
   SPANISH STORY LOCALIZATION — VER.3.2 WORKSHOP DAILY EVENTS (48 EVENTS)
   16 Full Optional Daily Episodes + 32 Ambient Observation Vignettes
   ========================================================================== */

const ambEs = ({title, locationPhase = 'day', line, titiLine}) => ({
  title,
  summary: line,
  albumSummary: line,
  ambientLine: line,
  locationLabel: 'Taller Estelar · Instante sereno',
  steps: {
    s1: {
      label:
        locationPhase === 'night'
          ? 'Taller Estelar · Estampa nocturna'
          : locationPhase === 'evening'
            ? 'Taller Estelar · Estampa al ocaso'
            : 'Taller Estelar · Pequeño cotidiano'
    },
    s4: {title, text: line},
    s5: {text: titiLine}
  }
});

export const STORIES_DAILY_ES = {
  // PART A: 16 FULL OPTIONAL WORKSHOP DAILY EPISODES
  daily_ep_01_belljar_dust: {
    title: 'Niebla estelar en la campana de vidrio',
    summary: 'Bajo el sol de mediodía, {{focus.name}} observa remolinos de polvo estelar dentro de la cúpula.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Campana de vidrio'},
      s4: { text: 'El sol del mediodía iluminó la campana de vidrio, alzando la arena estelar como una suave nevada. {{focus.name}} se acercó al cristal siguiendo cada estela diminuta.' },
      s5: { text: '«Qué bonito, ¿verdad, {{focus.name}}? Aunque la cúpula sea pequeña, en cuanto la toca el sol parece todo un pequeño universo.»' }
    }
  },
  daily_ep_02_workbench_ink: {
    title: 'Siguiendo la pluma en la mesa',
    summary: 'Encantado por la punta móvil de la pluma de Titi, {{focus.name}} la observa mientras escribe.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Mesa de estudio'},
      s4: { text: 'Con cada línea que Titi escribía en su cuaderno, la pluma se balanceaba suave. Cuidando mucho de no rozar el tintero, {{focus.name}} seguía solo el vaivén.' },
      s5: { text: '«Jeje, te llama la atención, ¿no? Cuando termine esta página jugaremos un ratito con una pluma limpia sin tinta.»' }
    }
  },
  daily_ep_03_cushion_afternoon: {
    title: 'Siesta de tarde en el cojín de terciopelo',
    summary: '{{focus.name}} se acurruca satisfecho sobre el mullido cojín de terciopelo.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Cojín de terciopelo'},
      s4: { text: 'Tras acomodar el centro del cojín de terciopelo a su gusto, {{focus.name}} se hizo un ovillo acogedor. Una calma dulce envolvió toda la tarde en el taller.' },
      s5: { text: '«Dulces sueños, {{focus.name}}. Hoy no tenemos prisa por ir a ningún lado, así que duerme cuanto quieras.»' }
    }
  },
  daily_ep_04_toyshelf_memory: {
    title: 'Un saludo tranquilo en el estante',
    summary: '{{focus.name}} contempla con ternura los juguetes dormidos alineados en el estante.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Estante de juguetes'},
      s4: { text: 'Deteniéndose ante el estante repleto de peluches antiguos y juguetes de cuerda, {{focus.name}} soltó un sonido suave, como saludando a viejos amigos.' },
      s5: { text: '«¿Saludabas a los juguetes que siguen soñando allá arriba? Ojalá algún día despierte otro amigo nuevo para acompañarnos.»' }
    }
  },
  daily_ep_05_musicbox_evening: {
    title: 'La caja musical al atardecer',
    summary: 'Bajo la luz ámbar de la tarde, {{focus.name}} escucha con atención el tintineo musical.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Caja musical'},
      s4: { text: 'Al teñir el ocaso la sala y levantarse la tapa de la caja musical, {{focus.name}} se sentó justo al lado meciéndose despacio al son de las notas claras.' },
      s5: { text: '«La caja musical siempre suena un poquito más nostálgica al atardecer que a mediodía. ¿A ti también te gusta esta melodía, {{focus.name}}?»' }
    }
  },
  daily_ep_06_window_prism: {
    title: 'Baldosas de vitral de siete colores',
    summary: '{{focus.name}} salta juguetón de un parche de luz de vitral a otro por el suelo.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Vitral'},
      s4: { text: 'Al dibujarse formas violetas y doradas sobre las tablas del suelo, {{focus.name}} saltó con esmero de un recuadro luminoso a otro sin salirse de los colores.' },
      s5: { text: '«¡Es como una rayuela hecha de sol! Qué preciosos se ven los colores brillando sobre tu pelaje, {{focus.name}}.»' }
    }
  },
  daily_ep_07_apparatus_hum: {
    title: 'El murmullo suave del destilador',
    summary: '{{focus.name}} sigue las gotas luminosas que suben y bajan por los tubos en espiral.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Destilador arcano'},
      s4: { text: 'Cada vez que una gota pálida de magia subía y bajaba por el tubo de vidrio, la mirada de {{focus.name}} la seguía hasta soltar un sonido alegre por su ritmo cálido.' },
      s5: { text: '«El destilador funciona de maravilla hoy. Quizá sea porque le hiciste una inspección tan minuciosa, {{focus.name}}.»' }
    }
  },
  daily_ep_08_crystal_dish_sort: {
    title: 'Buscando destellos en el plato de gemas',
    summary: 'Entre los fragmentos del plato de gemas, {{focus.name}} escoge el destello más vivo.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Plato de gemas'},
      s4: { text: 'Ante el plato lleno de fragmentos cristalinos, {{focus.name}} se acercó a una gema de brillo suave inclinando la cabeza para ver cambiar sus reflejos.' },
      s5: { text: '«¡Elegiste una preciosa! Qué listo eres al notar cómo destella un color distinto desde cada ángulo.»' }
    }
  },
  daily_ep_09_lantern_night: {
    title: 'Luz de farol y calma nocturna',
    summary: 'Junto al farol de la noche, {{focus.name}} y Titi cierran el día con serenidad.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Farol nocturno'},
      s4: { text: 'El farol tendió un círculo suave de luz ámbar en el suelo. {{focus.name}} se sentó prolijamente en el borde escuchando la quietud de la noche.' },
      s5: { text: '«Gracias por otro día maravilloso, {{focus.name}}. Cuando se enciende el farol, el taller parece un barquito acogedor navegando entre estrellas.»' }
    }
  },
  daily_ep_10_titi_spot_greet: {
    title: 'Un saludo a los pies de Titi',
    summary: '{{focus.name}} trota hasta Titi solo para compartir su buen ánimo del día.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Junto a Titi'},
      s4: { text: 'Mientras Titi guardaba sus herramientas, {{focus.name}} trotó justo a su lado y la miró desde abajo con un sonido brillante.' },
      s5: { text: '«¿Qué pasa, {{focus.name}}? ¿Solo viniste a saludarme? Qué alegría me das, gracias.»' }
    }
  },
  daily_ep_11_evening_tea: {
    title: 'Orden al ocaso y un bocado dulce',
    summary: 'Tras recoger la mesa al atardecer, Titi y {{focus.name}} comparten una merienda tranquila.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Mesa al atardecer'},
      s4: { text: 'Mientras el sol poniente pintaba de naranja la mesa, Titi puso un platito con trocitos de caramelo y los ojos de {{focus.name}} se iluminaron al instante.' },
      s5: { text: '«Tomarse un respiro al caer la tarde también es importante, ¿verdad? Hoy te esforzaste mucho, {{focus.name}}.»' }
    }
  },
  daily_ep_12_night_stargaze: {
    title: 'Vitral a la luz de la luna',
    summary: 'Bajo el vitral iluminado por la luna, {{focus.name}} se baña en luz azul plateada.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Suelo bajo la luna'},
      s4: { text: 'Un dibujo índigo profundo, totalmente distinto al del día, se extendía por el suelo. {{focus.name}} se sentó justo en el centro mirando en calma hacia el cielo nocturno.' },
      s5: { text: '«Asombra cuánto cambia la misma ventana del día a la noche. Contigo aquí, {{focus.name}}, el taller nunca se siente solo al oscurecer.»' }
    }
  },
  daily_ep_13_evening_cushion: {
    title: 'Dormitando al atardecer',
    summary: 'Envuelto en la suave luz del ocaso, {{focus.name}} parpadea soñoliento sobre el cojín.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Cojín al atardecer'},
      s4: { text: 'Apoyando la barbilla sobre el cojín tibio por el sol, {{focus.name}} miraba a Titi moverse por el taller con ojos adormilados y felices.' },
      s5: { text: '«Pronto caerá la noche. Pasemos el resto de la tarde con toda tranquilidad.»' }
    }
  },
  daily_ep_14_night_musicbox: {
    title: 'Caja musical de estrellas',
    summary: 'La melodía nocturna de la caja musical conduce suavemente a {{focus.name}} hacia los sueños.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Caja musical nocturna'},
      s4: { text: 'Al compás de los engranajes lentos de la caja musical, la respiración de {{focus.name}} se volvió serena mientras las notas se disolvían en la noche.' },
      s5: { text: '«Qué melodía tan dulce… Apuesto a que antes de que acabe ya estarás dormido.»' }
    }
  },
  daily_ep_15_day_apparatus_bubble: {
    title: 'La burbuja del destilador',
    summary: 'Una burbuja luminosa estalla en el matraz, dando a {{focus.name}} un adorable sobresalto.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Destilador arcano'},
      s4: { text: 'Con un suave chasquido estalló una burbuja de luz dentro del matraz. {{focus.name}} dio un saltito y luego volvió a mirar el vidrio como pidiendo otra.' },
      s5: { text: '«¿Te asustaste un poquito? Y aun así sigues mirando sin retroceder: ¡qué valiente pequeño investigador!»' }
    }
  },
  daily_ep_16_morning_clean: {
    title: 'Aire matinal y brisa fresca',
    summary: 'Al abrirse las ventanas del taller, {{focus.name}} respira la brisa fresca de la mañana.',
    locationLabel: 'Taller Estelar · Cotidiano',
    steps: {
      s1: {label: 'Taller Estelar · Ventana abierta'},
      s4: { text: 'Al entrar una brisa limpia junto con el sol matinal, {{focus.name}} alzó el hocico hacia el cielo dejando que el viento le acariciara el pelaje.' },
      s5: { text: '«¿Verdad que se siente deliciosa esta brisa, {{focus.name}}? Qué lindo día nos espera hoy.»' }
    }
  },

  // PART B: 32 AMBIENT SHORT OBSERVATION VIGNETTES
  daily_amb_01: ambEs({
    title: 'Reflejos en la cúpula',
    locationPhase: 'day',
    line: '{{focus.name}} observa curioso su propio reflejo centelleando sobre la campana de vidrio.',
    titiLine: '«Jeje, parece que hubiera otro amiguito justo al otro lado del cristal.»'
  }),
  daily_amb_02: ambEs({
    title: 'Ocaso ámbar en la cúpula',
    locationPhase: 'evening',
    line: 'Junto a la cúpula que atrapa el atardecer, {{focus.name}} mira flotar motitas doradas en su interior.',
    titiLine: '«Al atardecer la cúpula brilla como ámbar tibio… da tanta calma.»'
  }),
  daily_amb_03: ambEs({
    title: 'Frasco de arena estelar',
    locationPhase: 'night',
    line: 'En el taller en penumbra, {{focus.name}} se acerca al suave brillo estelar dentro de la cúpula.',
    titiLine: '«Es igual que un planetario en miniatura, ¿verdad, {{focus.name}}?»'
  }),
  daily_amb_04: ambEs({
    title: 'Ayudante del mapa',
    locationPhase: 'day',
    line: 'Para que el mapa abierto no vuelva a enrollarse, {{focus.name}} se sentó prolijamente en una esquina.',
    titiLine: '«¡Gracias! Eres el pisapapeles más adorable que podría pedir.»'
  }),
  daily_amb_05: ambEs({
    title: 'Revisión del tintero',
    locationPhase: 'evening',
    line: '{{focus.name}} olfateó con cuidado el tintero tapado y asintió satisfecho.',
    titiLine: '«¿Comprobando que la tapa esté bien cerrada? Qué ayudante tan atento.»'
  }),
  daily_amb_06: ambEs({
    title: 'Guardián del cuaderno nocturno',
    locationPhase: 'night',
    line: 'En el borde de la luz de la lámpara sobre el cuaderno, {{focus.name}} dormita en paz.',
    titiLine: '«Recojo todo en un momento; dulces sueños.»'
  }),
  daily_amb_07: ambEs({
    title: 'Probando la suavidad del cojín',
    locationPhase: 'day',
    line: '{{focus.name}} amasó el cojín suavemente para probar su mullidez y se estiró feliz.',
    titiLine: '«¡Se ve comodísimo y bien esponjoso!»'
  }),
  daily_amb_08: ambEs({
    title: 'Esquina del cojín',
    locationPhase: 'evening',
    line: 'En el borde tibio del cojín bañado por el sol, {{focus.name}} cabecea de sueño.',
    titiLine: '«Siempre sabes exactamente dónde está el lugar más cálido.»'
  }),
  daily_amb_09: ambEs({
    title: 'Hecho ovillo por la noche',
    locationPhase: 'night',
    line: 'Justo en el centro del cojín de terciopelo, {{focus.name}} duerme acurrucado como una bolita.',
    titiLine: '«Que esta noche te traiga los sueños más dulces.»'
  }),
  daily_amb_10: ambEs({
    title: 'Mirando hacia el estante',
    locationPhase: 'day',
    line: '{{focus.name}} mira atento la fila superior del estante de juguetes, curioso por lo que guarda.',
    titiLine: '«¿Te llamó la atención alguno de los juguetes antiguos?»'
  }),
  daily_amb_11: ambEs({
    title: 'Saludo al pasar',
    locationPhase: 'evening',
    line: 'Cada vez que pasa frente al estante de juguetes, {{focus.name}} agita suavemente la cola o las alas.',
    titiLine: '«Parece que saludaras a viejos amigos allí arriba.»'
  }),
  daily_amb_12: ambEs({
    title: 'Vela tranquila bajo el estante',
    locationPhase: 'night',
    line: 'Bajo el estante oscuro de juguetes, {{focus.name}} escucha en silencio la sala quieta.',
    titiLine: '«Contigo vigilando, todos los juguetes de arriba pueden dormir tranquilos.»'
  }),
  daily_amb_13: ambEs({
    title: 'Compás de caja musical',
    locationPhase: 'day',
    line: 'Ante la caja musical, {{focus.name}} ladea la cabeza suavemente al ritmo del tintineo.',
    titiLine: '«¿Esa es tu canción favorita?»'
  }),
  daily_amb_14: ambEs({
    title: 'Ecos de la tarde',
    locationPhase: 'evening',
    line: '{{focus.name}} permaneció quietecito escuchando hasta que se apagó la última nota de la caja musical.',
    titiLine: '«Escuchas con tanta atención hasta la última nota.»'
  }),
  daily_amb_15: ambEs({
    title: 'Ritmo de nana nocturna',
    locationPhase: 'night',
    line: 'Justo al lado de la caja musical, {{focus.name}} descansa con ojos cerrados y gesto sereno.',
    titiLine: '«Como una cuna tejida con notas suaves.»'
  }),
  daily_amb_16: ambEs({
    title: 'Baño de luz solar',
    locationPhase: 'day',
    line: 'Dentro de una mancha clara de sol del vitral, {{focus.name}} entrecierra los ojos feliz al calorcito.',
    titiLine: '«Seguro que ahora mismo hueles a sol tibio.»'
  }),
  daily_amb_17: ambEs({
    title: 'Cristal carmesí',
    locationPhase: 'evening',
    line: 'En la ventana teñida por el ocaso, {{focus.name}} contempla desfilar las nubes despacio.',
    titiLine: '«Uno podría quedarse mirando el cielo de la tarde para siempre, ¿verdad?»'
  }),
  daily_amb_18: ambEs({
    title: 'Silueta a la luz lunar',
    locationPhase: 'night',
    line: 'Junto a la ventana bañada en luz lunar azulada, la silueta de {{focus.name}} brilla con un borde plateado.',
    titiLine: '«Pareces salido directamente de un libro ilustrado.»'
  }),
  daily_amb_19: ambEs({
    title: 'Observando los tubos de vidrio',
    locationPhase: 'day',
    line: '{{focus.name}} mira atento subir las gotitas de luz por los tubos del destilador.',
    titiLine: '«¡Te ves igual que un verdadero ayudante de investigación, {{focus.name}}!»'
  }),
  daily_amb_20: ambEs({
    title: 'Calorcito del destilador',
    locationPhase: 'evening',
    line: 'Cerca del destilador suavemente tibio, {{focus.name}} descansa en tranquila comodidad.',
    titiLine: '«Tiene justo el calorcito perfecto, ¿verdad?»'
  }),
  daily_amb_21: ambEs({
    title: 'Resplandor suave nocturno',
    locationPhase: 'night',
    line: 'Ante la luz nocturna que late suave en el aparato, {{focus.name}} hace compañía silenciosa.',
    titiLine: '«Más sereno que un reloj… parece el latido tranquilo del taller.»'
  }),
  daily_amb_22: ambEs({
    title: 'Destellos del plato cristalino',
    locationPhase: 'day',
    line: '{{focus.name}} persigue juguetón los reflejitos que saltan de las gemas del plato.',
    titiLine: '«¡Mira cómo bailan esos destellitos por el techo!»'
  }),
  daily_amb_23: ambEs({
    title: 'Ocaso en el plato de gemas',
    locationPhase: 'evening',
    line: 'Ante el plato de gemas dorado por el atardecer, {{focus.name}} contempla fascinado su brillo.',
    titiLine: '«Parece un cofre del tesoro en miniatura.»'
  }),
  daily_amb_24: ambEs({
    title: 'Un plato lleno de estrellas',
    locationPhase: 'night',
    line: '{{focus.name}} mira suavemente el plato de gemas colmado de reflejos lunares.',
    titiLine: '«Los cristales brillan mucho más suaves de noche, ¿verdad?»'
  }),
  daily_amb_25: ambEs({
    title: 'Revisando el farol apagado',
    locationPhase: 'day',
    line: '{{focus.name}} mira el farol apagado de día como preguntándose cuándo volverá su luz.',
    titiLine: '«Lo encenderemos de nuevo en cuanto caiga la tarde.»'
  }),
  daily_amb_26: ambEs({
    title: 'El instante del farol',
    locationPhase: 'evening',
    line: 'En cuanto parpadeó la llama del farol, {{focus.name}} dio un saltito de alegría.',
    titiLine: '«Ese primer destello siempre es el instante más acogedor del día.»'
  }),
  daily_amb_27: ambEs({
    title: 'Dentro del anillo de luz',
    locationPhase: 'night',
    line: 'Dentro del círculo de luz del farol nocturno, {{focus.name}} se acicala tranquilo y confiado.',
    titiLine: '«Descansa muy bien esta noche, {{focus.name}}.»'
  }),
  daily_amb_28: ambEs({
    title: 'Una vuelta alrededor de Titi',
    locationPhase: 'day',
    line: '{{focus.name}} dio una vuelta alegre alrededor de los pies de Titi con un saludo animado.',
    titiLine: '«¡Buenos días! Hoy estás rebosante de energía.»'
  }),
  daily_amb_29: ambEs({
    title: 'Saludo al caer la tarde',
    locationPhase: 'evening',
    line: 'Al llegar el atardecer, {{focus.name}} trotó junto a Titi y la miró con dulzura.',
    titiLine: '«Hoy estuvo lleno de pequeños instantes bonitos, ¿verdad, {{focus.name}}?»'
  }),
  daily_amb_30: ambEs({
    title: 'Un roce de buenas noches',
    locationPhase: 'night',
    line: '{{focus.name}} rozó suavemente el borde del abrigo de Titi antes de irse a su camita.',
    titiLine: '«Buenas noches. Hasta mañana.»'
  }),
  daily_amb_31: ambEs({
    title: 'Motitas en el rayo de sol',
    locationPhase: 'day',
    line: '{{focus.name}} mira maravillado las motas flotando en un rayo de sol como si fueran polvo estelar.',
    titiLine: '«Hasta una sala familiar parece mágica cuando la luz la toca justo así.»'
  }),
  daily_amb_32: ambEs({
    title: 'Un gran estiramiento',
    locationPhase: 'day',
    line: 'Junto al cojín, {{focus.name}} se da un largo y gustoso estiramiento.',
    titiLine: '«¡Qué estiramiento tan bueno! Me alegra tanto que te sientas como en casa en el taller.»'
  })
};
