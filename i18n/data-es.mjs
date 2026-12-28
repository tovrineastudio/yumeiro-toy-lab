/* ==========================================================================
   YUMEIRO TOY LAB — COMPLETE SPANISH GAME DATA OVERLAY (Ver.4.1)
   - Localizes all read-only formal game data (`data.mjs`, `formal-data.mjs`,
     `research.mjs`), chapters, archives, story asset captions, 32-species lore,
     18 advanced research tasks, 12 magical phenomena, and 15 achievements
     WITHOUT mutating any Ver.2.1 core master file.
   - Tone: Fantasía acogedora × Juguetes antiguos × Magia viva (Español neutro).
   ========================================================================== */

export const SPECIES_DATA_ES = Object.freeze({
  por: {
    appearance: 'Un pequeño conejo de pelaje blanco suave, orejas rosadas, grandes ojos azul violeta, broches dorados de estrella en las orejas y una cola de lazo fugaz. Un pequeño cristal estelar brilla en su pecho.',
    personality: 'Muy curioso, aunque algo tímido',
    ecology: 'Ilumina caminos en penumbra y guía con suavidad a los compañeros que se desorientan.',
    behaviorTendencies: ['Observar objetos brillantes', 'Descansar cerca de Titi', 'Explorar rincones tenues']
  },
  pap: {
    appearance: 'Un dulce perrito de pelaje crema y celeste, largas orejas caídas, ojos melocotón, alas translúcidas de mariposa y una llave de cuerda dorada con forma de corazón.',
    personality: 'Alegre y muy cariñoso',
    ecology: 'Se desliza sobre brisas suaves persiguiendo pelusas flotantes y lazos con entusiasmo.',
    behaviorTendencies: ['Volar', 'Invitar a jugar', 'Acompañar a Titi de cerca']
  },
  mel: {
    appearance: 'Un osito color lavanda pálido de orejas redondas, ojos rosados, delicados bordados dorados y una caja musical con forma de corazón en el pecho.',
    personality: 'Amable y protector',
    ecology: 'Entona suaves nanas para los compañeros a los que les cuesta conciliar el sueño.',
    behaviorTendencies: ['Cantar', 'Descansar junto a amigos', 'Escuchar juguetes musicales']
  },
  cot: {
    appearance: 'Un conejito mullido color algodón de azúcar, de orejas cortas y caídas, pequeños bordados florales blancos y una colita esponjosa.',
    personality: 'Tranquilo y cuidadoso',
    ecology: 'Descansa entre raíces mullidas y sigue aromas dulces para hallar materiales ocultos.',
    behaviorTendencies: ['Rastrear aromas', 'Dormir la siesta', 'Admirar flores']
  },
  ber: {
    appearance: 'Un conejo rosa fresa con ojos color rubí, orejas con hojitas en las puntas, cuello blanco plisado y una cola de cristal en forma de baya.',
    personality: 'Coqueto y caprichoso',
    ecology: 'Reúne la fragancia de frutas y flores, dejando a su paso un delicado aroma dulce.',
    behaviorTendencies: ['Recoger flores', 'Admirar adornos', 'Curiosear sobre sus compañeros']
  },
  lun: {
    appearance: 'Un conejo de largo pelaje blanco plateado, orejas curvadas como media luna, velo lavanda translúcido, perlas y una piedra lunar en la frente.',
    personality: 'Sereno y reflexivo',
    ecology: 'Percibe fragmentos de sueños que flotan en silencio alrededor de quienes duermen.',
    behaviorTendencies: ['Contemplar la luna', 'Velar a amigos dormidos', 'Descansar en calma']
  },
  pri: {
    appearance: 'Un conejo angelical blanco nacarado con orejas iridiscentes, alas tejidas de aurora, una gema corazón flotante y una cola de siete colores.',
    personality: 'Grácil y de espíritu libre',
    ecology: 'Atrae la luz hacia sus alas y traza sutiles arcos de arcoíris allí por donde vuela.',
    behaviorTendencies: ['Posarse en lo alto', 'Volar bajo el sol', 'Buscar objetos iridiscentes']
  },
  ete: {
    appearance: 'Un legendario conejo blanco lechoso con destellos azul noche y oro, corona estelar, ventanita cristalina con un cielo nocturno en el pecho y cola de agujas y estrellas fugaces.',
    personality: 'Sereno y profundamente compasivo',
    ecology: 'Resguarda recuerdos olvidados convirtiéndolos en delicados cristales de ensueño.',
    behaviorTendencies: ['Velar por sus compañeros', 'Contemplar las estrellas', 'Flotar suavemente']
  },
  mia: {
    appearance: 'Un gatito color té con leche de lazos desparejados, almohadillas en forma de flor, collar con cascabel y puntadas artesanales a la vista.',
    personality: 'Curioso y travieso con ternura',
    ecology: 'Descubre materiales escondidos en rincones sombríos y entre la hierba enredada.',
    behaviorTendencies: ['Buscar materiales', 'Meterse en cajas', 'Perseguir objetos que ruedan']
  },
  noa: {
    appearance: 'Un gatito de terciopelo violeta medianoche con ojos dorados como la luna, cuello de encaje plateado y larga cola bordada con polvo de estrellas.',
    personality: 'Callado y enigmático',
    ecology: 'Descubre huellas olvidadas de sueños que permanecen ocultas en la quietud nocturna.',
    behaviorTendencies: ['Descansar en sombras suaves', 'Mirar desde la ventana', 'Explorar sin ruido']
  },
  mim: {
    appearance: 'Un osito color crema mantequilla con corona de mimosa, lazo verde lima, ojos ámbar y un mecanismo musical con forma de pétalo.',
    personality: 'Alegre y conversador',
    ecology: 'Transforma el sutil temblor onírico de las flores al abrirse en melodías luminosas.',
    behaviorTendencies: ['Cantar', 'Recoger flores', 'Bailar junto a sus amigos']
  },
  vel: {
    appearance: 'Un pajarito redondo y blanco como algodón de azúcar, pico amarillo pálido, alas de nube, campanita en la cabeza y llave de cuerda en el vientre.',
    personality: 'Despreocupado y sociable',
    ecology: 'Planea entre nubes mullidas haciendo tintinear su campanita con cada aleteo.',
    behaviorTendencies: ['Volar', 'Acurrucarse a dormir', 'Responder a los sonidos']
  },
  arc: {
    appearance: 'Un pequeño pájaro de plumaje celeste y dorado, puntas de cristal estelar en las alas y largas plumas en la cola como una estrella fugaz.',
    personality: 'Aventurero y muy concentrado',
    ecology: 'Recoge luz de los cielos altos y la lleva hasta los senderos sumidos en sombra.',
    behaviorTendencies: ['Posarse en cornisas altas', 'Reunir luz estelar', 'Observar vuelos']
  },
  gem: {
    appearance: 'Un pequeño zorro de gema rosa pálido con grandes orejas de cristal claro, cola terminada en varita estelar y broche arcano dorado al cuello.',
    personality: 'Analítico y metódico',
    ecology: 'Percibe los cambios en las corrientes de Yumel y destaca afinando instrumentos arcanos.',
    behaviorTendencies: ['Examinar mecanismos', 'Ordenar gemas', 'Recorrer rutas precisas']
  },
  gran: {
    appearance: 'Un sólido unicornio de gema verde menta de patas firmes, cuerno de cristal tallado y detalles dorados en las articulaciones.',
    personality: 'Sincero y trabajador',
    ecology: 'Carga pesos grandes con serenidad y ayuda a despejar o reconstruir senderos caídos.',
    behaviorTendencies: ['Revisar objetos pesados', 'Ayudar a compañeros', 'Caminar a paso firme']
  },
  mer: {
    appearance: 'Una pequeña muñeca sirena de rostro de porcelana, rizos aguamarina, adornos de perla, corpiño de concha y cola translúcida de pez.',
    personality: 'Bondadosa y cercana',
    ecology: 'Reúne burbujas de sueño de la superficie del agua para guiar a sus amigos por lagos calmos.',
    behaviorTendencies: ['Nadar', 'Observar burbujas', 'Admirar perlas']
  },
  ros: {
    appearance: 'Una muñeca hada de rostro de porcelana, rizos rosados, vestido de pétalos superpuestos y delicadas alas semejantes a encaje.',
    personality: 'Orgullosa pero sensible',
    ecology: 'Teje los sueños que duermen dentro de los pétalos en melodías limpias y cristalinas.',
    behaviorTendencies: ['Cantar ante las flores', 'Acomodar sus lazos', 'Bailar']
  },
  sod: {
    appearance: 'Un pequeño delfín de cuerpo redondo y transparente lleno de soda chispeante, con burbujas estelares dentro, conchitas y aletas verde mar.',
    personality: 'Vivaz y juguetón',
    ecology: 'Nada con libertad por aguas cristalinas creando aros de burbujas relucientes para jugar.',
    behaviorTendencies: ['Nadar', 'Perseguir burbujas', 'Girar alegre junto a amigos']
  },
  opal: {
    appearance: 'Una criatura translúcida parecida a una medusa de ópalo lechoso, con luz arcoíris en su campana, filamentos perlados y tentáculos como cintas.',
    personality: 'Callado y profundamente curioso',
    ecology: 'Hace visibles las corrientes ocultas de Yumel como ondas cambiantes de luz opalescente.',
    behaviorTendencies: ['Flotar', 'Estudiar cristales', 'Observar aparatos arcanos']
  },
  mira: {
    appearance: 'Un ave blanca como la nieve fundida con un espejo de mano plateado; el cristal en su dorso refleja luz estelar entre alas de encaje y plumas.',
    personality: 'Modesto y observador',
    ecology: 'Refleja en su espejo los sueños cercanos y los recuerdos que perduran en el aire.',
    behaviorTendencies: ['Planear en silencio', 'Mirar espejos', 'Velar por sus amigos']
  },
  cres: {
    appearance: 'Un cervatillo blanco que porta un marco de espejo lunar de plata en el lomo, estrella dorada en la frente, perlas y filigranas en las patas.',
    personality: 'Elegante y pausado',
    ecology: 'Recorre jardines iluminados por la luna vertiendo la suave luz que guarda en su espejo.',
    behaviorTendencies: ['Caminar despacio', 'Contemplar la luna', 'Emitir luz suave']
  },
  tock: {
    appearance: 'Un pequeño ser con forma de búho nacido de un reloj antiguo: cuerpo redondo de latón, esfera en el pecho, ojos de gema, alas de cuerda y patas firmes.',
    personality: 'Puntual y muy confiable',
    ecology: 'Otorga ritmo estable a los flujos oníricos y devuelve la marcha a grandes mecanismos detenidos.',
    behaviorTendencies: ['Vigilar relojes', 'Revisar engranajes grandes', 'Patrullar con calma']
  },
  reine: {
    appearance: 'Una pequeña reina que une muñeca musical y reloj celeste: rostro de porcelana, cabello dorado pálido, vestido de amatistas, corona de agujas y aureola de engranajes.',
    personality: 'Sosegada y amante del saber',
    ecology: 'Ordena memorias oníricas enredadas y estabiliza complejos mecanismos arcanos.',
    behaviorTendencies: ['Estudiar instrumentos', 'Flotar con serenidad', 'Cuidar a sus compañeros']
  },
  coro: {
    appearance: 'Un cachorrito redondo color melocotón y crema con pétalos en el lomo, hojas bordadas en las orejas y nariz con forma de corazón.',
    personality: 'Enérgico y amante de los dulces',
    ecology: 'Mueve la cola entusiasmado para avisar en cuanto huele un material fragante.',
    behaviorTendencies: ['Trotar por ahí', 'Olfatear materiales', 'Jugar con compañeros']
  },
  pors: {
    appearance: 'Conservando el pelaje blanco y broches estelares de Poruru, ahora luce orejas altas, patas ágiles, cola bifurcada como estela meteórica y un gran cristal rodeado de arcos dorados.',
    personality: 'Valiente y rebosante de curiosidad',
    ecology: 'Ilumina amplios espacios para que sus compañeros vean cada paso con claridad.',
    behaviorTendencies: ['Adentrarse en zonas oscuras', 'Guiar a compañeros', 'Reunir luz']
  },
  pord: {
    appearance: 'Un degradado crepuscular tiñe su pelaje blanco; sus orejas se curvan en media luna, su cola se abre en cintas estrelladas y su cristal une luna y estrella.',
    personality: 'Reflexivo y muy atento',
    ecology: 'Lee recuerdos silenciosos guardados en lo profundo de los sueños flotantes.',
    behaviorTendencies: ['Escuchar sueños ajenos', 'Descansar en paz', 'Contemplar la noche']
  },
  pape: {
    appearance: 'Con la sonrisa viva de Papillon, sus patas son más ágiles, sus alas de mariposa crecieron en plumas color nube y una gema iridiscente reluce en su llave.',
    personality: 'Valeroso y de gran corazón',
    ecology: 'Guía con seguridad a sus compañeros por corrientes altas gracias a su vuelo firme.',
    behaviorTendencies: ['Volar', 'Invitar a jugar', 'Explorar lugares altos']
  },
  mele: {
    appearance: 'Un osito lavanda crecido cuya caja musical floreció en un teclado joya de varios niveles; sus orejas curvas como gramófonos lucen notas y volantes de concierto.',
    personality: 'Cariñoso y muy expresivo',
    ecology: 'Entrelaza varias melodías de sueño para serenar los corazones cansados.',
    behaviorTendencies: ['Cantar', 'Responder a la música', 'Velar por sus compañeros']
  },
  miae: {
    appearance: 'Un gato color té con leche crecido, pecho cubierto de pelaje en pétalos, frondosa cola florida, orejas algo más largas y corona de flores al cuello.',
    personality: 'Curioso y atento con los más pequeños',
    ecology: 'Distingue fragancias superpuestas para encontrar hasta los materiales más esquivos.',
    behaviorTendencies: ['Explorar', 'Inspeccionar cajas', 'Jugar con compañeros']
  },
  geme: {
    appearance: 'Un zorro de cristal crecido con circuitos arcanos luminosos en orejas y patas, mecanismo labrado en el pecho y cola ramificada en cristales de aurora flotantes.',
    personality: 'Sereno y apasionado por el estudio',
    ecology: 'Desentraña y reordena complejas corrientes de Yumel con precisión natural.',
    behaviorTendencies: ['Estudiar aparatos arcanos', 'Alinear cristales', 'Observar cambios de luz']
  },
  fusea: {
    appearance: 'Un pequeño pegaso formado de pelaje nevado y gemas arcoíris, coronado por un cuerno estelar, alas delicadas y una cola como cintas de aurora.',
    personality: 'Libre y perspicaz',
    ecology: 'Combina luz estelar y sueños llevados por el viento para trazar senderos luminosos.',
    behaviorTendencies: ['Flotar', 'Estudiar la luz', 'Examinar aparatos arcanos']
  },
  fuseb: {
    appearance: 'Un pequeño dragón marino nacarado de escamas aguamarina y plata, aletas en media luna, larga cola de cinta y una gema espejo en la frente.',
    personality: 'Sereno y misterioso',
    ecology: 'Lee recuerdos reflejados sobre el agua y los conserva dentro de burbujas lunares.',
    behaviorTendencies: ['Nadar en silencio', 'Estudiar reflejos', 'Bañarse en luz lunar']
  }
});

export const SPECIES_LORE_ES = Object.freeze({
  por: {
    habitat: 'Taller Estelar · Claros soleados del Bosque Dulceestrella',
    cry: '¡Piruru!',
    speciesTrait: 'Guarda suave luz onírica en su cristal estelar para alumbrar senderos en penumbra y mesas de trabajo nocturnas.',
    individualNote: 'Aunque la especie suele ser cautelosa, algunos individuos se asoman sin miedo a los rincones oscuros o juegan cambiando el matiz de su brillo.',
    celestiaNote: '«Quienes se convierten en primera luz notan hasta las sombras más pequeñas. Siéntate a su lado sin prisa y elegirán su propio resplandor.»'
  },
  pap: {
    habitat: 'Taller Estelar · Crestas ventosas del Mar de Nubes Algodón',
    cry: '¡Pafu, guau! ♪',
    speciesTrait: 'Cuando su llave de corazón armoniza con la brisa, sus alas translúcidas baten y lo elevan tan ligero como un vilano.',
    individualNote: 'La mayoría adora perseguir el viento, pero hay espíritus contemplativos que prefieren mirar las nubes desde un estante alto.',
    celestiaNote: '«Una llave de cuerda no existe para girar por orden. Cuando llega una brisa feliz, gira al compás de su propio corazón.»'
  },
  mel: {
    habitat: 'Taller Estelar · Junto a cojines suaves y cajas musicales',
    cry: 'Meloo... ♪',
    speciesTrait: 'Su caja musical en forma de corazón percibe las ondas de sueños cercanos y las vuelve nanas cálidas y acordes serenos.',
    individualNote: 'Suele cuidar de los demás, aunque los individuos de alma artesana también disfrutan tejiendo melodías calladas a solas.',
    celestiaNote: '«Ninguna canción suena exactamente igual dos veces. Su compás cambia un poco según la luz y el viento que ese compañero vio hoy.»'
  },
  cot: {
    habitat: 'Bosque Dulceestrella · Bajo las raíces de las flores de azúcar',
    cry: 'Mofuu...',
    speciesTrait: 'Impregna su pelaje de algodón con fragancias florales y olfatea bayas dulces e hilos finos escondidos bajo el musgo.',
    individualNote: 'Suele moverse sin prisa, pero algunos salen disparados con asombrosa rapidez en cuanto captan su aroma favorito.',
    celestiaNote: '«Aunque parezca profundamente dormido, su pequeña nariz nunca deja de contar las estaciones del bosque.»'
  },
  ber: {
    habitat: 'Bosque Dulceestrella · Matorrales de bayas dulces',
    cry: '¡Churu! ♪',
    speciesTrait: 'Su cola de gema fresa atrapa el aroma de frutas y flores, envolviendo el aire a su alrededor en un círculo dulce y sutil.',
    individualNote: 'Famoso por cuidar sus lazos, muchos individuos acomodan en silencio el moño de un compañero con inesperada ternura.',
    celestiaNote: '«Arreglarse no es solo para que otros miren. Es una pequeña magia para mantener alegre el propio ánimo.»'
  },
  lun: {
    habitat: 'Jardín Conejo Lunar · Orillas del Estanque de Plata',
    cry: 'Luu... mm',
    speciesTrait: 'Con orejas de media luna y piedra lunar en la frente, escucha en silencio fragmentos de sueños y memorias junto a quienes descansan.',
    individualNote: 'Sereno por naturaleza, pero algunos muestran una chispa inocente persiguiendo ondas en el estanque o admirando un aroma nuevo.',
    celestiaNote: '«Leer un sueño nunca es husmear. Es escuchar despacio para que un sueño errante recuerde el camino a casa.»'
  },
  pri: {
    habitat: 'Corrientes altas del Mar de Nubes Algodón · Ventanas soleadas',
    cry: '¡Priin! ✧',
    speciesTrait: 'Refracta la luz solar a través de sus alas de aurora y su cola irisada, dejando un fugaz arcoíris en cada vuelo.',
    individualNote: 'Amante libre del cielo abierto, aunque los más cariñosos suelen trazar círculos suaves cerca del hombro de un amigo de confianza.',
    celestiaNote: '«Si atrapas un arcoíris, se apaga. Sigue siendo hermoso precisamente porque Prismel pinta uno nuevo en cada vuelo.»'
  },
  ete: {
    habitat: 'Feria de Sueños Olvidados · Bajo cielos estrellados',
    cry: 'Eruu... ✧',
    speciesTrait: 'Un Toymel legendario cuya ventanita en el pecho guarda un pequeño cielo nocturno, cristalizando memorias olvidadas para que no se pierdan.',
    individualNote: 'Sereno y digno, aunque cada individuo guarda un lado juguetón y suele entrecerrar los ojos con ternura ante pequeños recuerdos antiguos.',
    celestiaNote: '«El conejo guardamemorias no despierta para atarnos al pasado, sino para abrigar los días queridos mientras ilumina el siguiente paso.»'
  },
  mia: {
    habitat: 'Claros de hierba del Bosque Dulceestrella · Cajas vacías del taller',
    cry: '¡Myaro!',
    speciesTrait: 'Con lazos distintos y almohadillas florales, usa su fino olfato para hallar materiales que rodaron a rendijas y cajas polvorientas.',
    individualNote: 'Las travesuras amables abundan, aunque los más tranquilos pasan tardes enteras tomando el sol en un rincón de la estantería.',
    celestiaNote: '«Una puntada gastada solo prueba viejos juegos. Remiéndala con mimo y la lucirán como un mapa del tesoro recién estrenado.»'
  },
  noa: {
    habitat: 'Sombras lunares del Jardín Conejo Lunar · Ventanas del taller',
    cry: 'Noaa...',
    speciesTrait: 'Se funde con el aire nocturno en terciopelo violeta y polvo estelar, percibiendo huellas de sueños ocultas en el silencio.',
    individualNote: 'Al principio prefiere la calma a solas, pero cuando nace la confianza se sienta sin ruido junto a un amigo a compartir su ventana favorita.',
    celestiaNote: '«Un compañero que atesora su tiempo a solas no aparta a nadie: simplemente está puliendo su propia estrella silenciosa.»'
  },
  mim: {
    habitat: 'Parterres del Bosque Dulceestrella · Mesas soleadas del taller',
    cry: '¡Mimo, la-la! ♪',
    speciesTrait: 'Luce corona de mimosa y caja musical de pétalo, convirtiendo el temblor de los capullos al abrirse en cantos alegres.',
    individualNote: 'Muchos mantienen un ritmo vivaz y charlatán, mientras los más apacibles ofrecen solo un dulce tarareo al caer la tarde.',
    celestiaNote: '«El oído humano no oye abrirse una flor. Pero cuando Mimolette canta, toda la sala se llena de calor primaveral.»'
  },
  vel: {
    habitat: 'Mar de Nubes Algodón · Nido de Espuma',
    cry: '¡Chirin, pafu!',
    speciesTrait: 'Planea entre nubes esponjosas como una bolita blanca, haciendo sonar con claridad la campanita de su cabeza al batir las alas.',
    individualNote: 'Suele ser sociable y ligero, aunque los más meticulosos prueban con calma cada ráfaga antes de emprender el vuelo.',
    celestiaNote: '«Los días en que la campanita de Bell Puff suena clara y ligera, los vientos del mar de nubes también son amables.»'
  },
  arc: {
    habitat: 'Crestas altas del Mar de Nubes Algodón · Bajo el cielo estrellado',
    cry: '¡Kyurii! ✧',
    speciesTrait: 'Recoge luz estelar de las alturas con sus alas de cristal y la lleva como estrella fugaz hacia grutas y senderos oscuros.',
    individualNote: 'Aventurero concentrado al aire libre, pero en el taller algunos se vuelven caseros relajados que se acicalan junto a una lámpara cálida.',
    celestiaNote: '«Un ave pequeña que conoce los cielos más altos y aun así baja a iluminar una senda oscura: en ese contraste vive la ternura.»'
  },
  gem: {
    habitat: 'Gruta de Gemas · Junto al destilador arcano',
    cry: '¡Kyuin, kon!',
    speciesTrait: 'Escucha sutiles ondas de Yumel con sus orejas de cristal claro y ajusta engranajes y circuitos con la punta de su cola.',
    individualNote: 'Metódico por costumbre, pero algunos se vuelven encantadoramente infantiles en cuanto encuentran esquirlas bonitas para alinear por color.',
    celestiaNote: '«A veces toca un instrumento con más suavidad que yo. Más allá de la teoría, escucha la respiración del propio cristal.»'
  },
  gran: {
    habitat: 'Gruta de Gemas · Cerca del Portón de Cristal',
    cry: '¡Guran, brrr!',
    speciesTrait: 'Guarda una firmeza admirable en su cuerpo de gema menta, sosteniendo piedras pesadas y pilares agrietados con gran cuidado.',
    individualNote: 'Sincero e incansable, pero muchos muestran delicadeza callada y dan un largo rodeo solo para no rozar una florecilla.',
    celestiaNote: '«La fuerza no existe para apartar a otros. Granitte me enseñó que sirve para mantener firme el camino de un amigo.»'
  },
  mer: {
    habitat: 'Lago Soda de Sirenas · Orilla Burbujeante',
    cry: 'Pururu... ♪',
    speciesTrait: 'Se desliza por aguas claras con su cola translúcida, reuniendo burbujas de sueño como farolillos suaves para los viajeros.',
    individualNote: 'Cálida y afectuosa con sus amigos, aunque una chispa curiosa brilla en ella cada vez que una concha rara destella en el fondo.',
    celestiaNote: '«Merchelle convierte la soledad de los juguetes sumergidos en una cuna suave de canto y burbujas brillantes.»'
  },
  ros: {
    habitat: 'Orillas del Lago Soda de Sirenas · Ventanas cubiertas de pétalos',
    cry: 'Rosee... ♪',
    speciesTrait: 'Se mece con su vestido de pétalos y alas de encaje, tejiendo los sueños que flotan en las flores en un canto cristalino.',
    individualNote: 'Conocida por su porte orgulloso, pero ante la mirada de un amigo querido pliega sus alas con timidez entrañable.',
    celestiaNote: '«Sentir orgullo por la belleza nunca equivale a mirar por encima del hombro. Roselica canta con la franqueza de una rosa al abrirse.»'
  },
  sod: {
    habitat: 'Lago Soda de Sirenas · Aguas de Soda',
    cry: '¡Shuwa, kyuru!',
    speciesTrait: 'Burbujas estelares de soda danzan en su cuerpo redondo y transparente, centelleando con más fuerza cuanto más se emociona.',
    individualNote: 'La mayoría ama dar volteretas alegres en el agua, mientras los más tranquilos comparan en calma sus burbujas con el cristal soleado.',
    celestiaNote: '«Justo porque las burbujas chispeantes desaparecen en un parpadeo, nos recuerdan lo luminoso que es este instante.»'
  },
  opal: {
    habitat: 'Aguas hondas del Lago Soda de Sirenas · Junto a la bandeja de gemas',
    cry: 'Powaaan... ✧',
    speciesTrait: 'Muestra la densidad oculta del Yumel y las corrientes oníricas como cintas arcoíris dentro de su campana de ópalo lechoso.',
    individualNote: 'Observador sereno, aunque muchos mecen sus filamentos perlados a modo de saludo cada vez que un compañero se acerca.',
    celestiaNote: '«Con más precisión que cualquier medidor, Opalyun muestra la dulzura del aire de una sala mediante colores cambiantes.»'
  },
  mira: {
    habitat: 'Jardín Conejo Lunar · Sobre el Estanque de Plata',
    cry: 'Miraa...',
    speciesTrait: 'Vuela sin ruido con alas de encaje plateado, atrapando luz estelar y fugaces destellos de sueños en su dorso espejo.',
    individualNote: 'Observador discreto, aunque los más traviesos inclinan su espejo para que Titi también pueda asomarse a una escena encantadora.',
    celestiaNote: '«Un espejo nunca miente, pero sí puede elegir su ángulo. Miraneige siempre parece encontrar el más amable.»'
  },
  cres: {
    habitat: 'Jardín Conejo Lunar · Senderos de laurel',
    cry: 'Sereeenn... ✧',
    speciesTrait: 'Guarda luz de luna en su espejo plateado creciente y deja una estela silenciosa de plata por donde camina de noche.',
    individualNote: 'Elegante y pausado, pero con quienes confía inclina su estrella frontal dorada en un saludo cálido y callado.',
    celestiaNote: '«El jardín nocturno no da miedo. La luz lunar que lleva Selenetia alumbra el sendero sin despertar a ninguna flor dormida.»'
  },
  tock: {
    habitat: 'Feria de Sueños Olvidados · Junto a la Torre del Reloj Vivo',
    cry: '¡Kachi, huu!',
    speciesTrait: 'Late con ritmo exacto en su pecho de latón, prestando compás y firmeza para poner en marcha grandes mecanismos detenidos.',
    individualNote: 'Confiable y puntual en su labor, aunque en tardes tranquilas algunos se acurrucan a dormir sin mirar las agujas ni una vez.',
    celestiaNote: '«La fuerza sola no basta para reanudar un reloj detenido. Hace falta un latido que crea en el siguiente segundo.»'
  },
  reine: {
    habitat: 'Feria de Sueños Olvidados · Torre del Reloj Vivo',
    cry: 'Reine... ✧',
    speciesTrait: 'Dirige engranajes flotantes bajo su corona de agujas, desenredando memorias anudadas y calmando complejos mecanismos arcanos.',
    individualNote: 'Sosegada y erudita, aunque muchas miran las pequeñas cajas musicales y a los amigos juguetones del taller con honda ternura.',
    celestiaNote: '«No para encerrar los recuerdos, sino para devolverlos al ciclo: los engranajes de Reine Memoria siempre trazan un círculo abierto.»'
  },
  coro: {
    habitat: 'Bosque Dulceestrella · Prados florales hacia el Mar de Nubes',
    cry: '¡Koro, guau guau!',
    speciesTrait: 'Con pétalos en el lomo y nariz de corazón, agita la cola entera cada vez que huele un dulce o un material poco común.',
    individualNote: 'Alegre y goloso, pero los más atentos suelen acercar con el hocico una baya recién hallada a un amigo antes de probarla.',
    celestiaNote: '«Como Coropapi nunca se guarda un hallazgo feliz solo para sí, las risas se reúnen a su alrededor como la luz del sol.»'
  },
  pors: {
    habitat: 'Taller Estelar · Grutas en sombra y senderos estrellados',
    cry: '¡Stella, piruru! ✧',
    speciesTrait: 'Forma crecida de un Poruru cuya Magia floreció; su gran cristal estelar y cola meteórica iluminan largos tramos para guiar a todos.',
    individualNote: 'La evolución conserva los recuerdos y costumbres del mismo individuo: ver a un amigo antes tímido abrir paso con su luz conmueve.',
    celestiaNote: '«Aunque su resplandor se vuelva grandioso, nunca olvida su primer destello pequeño. Eso es crecer de verdad.»'
  },
  pord: {
    habitat: 'Ventanas del Taller Estelar · Jardín Conejo Lunar',
    cry: 'Nocta... piruu',
    speciesTrait: 'Forma crecida de un Poruru cuyo Intelecto maduró; sus orejas crecientes y cristal lunestelar leen recuerdos callados en los sueños.',
    individualNote: 'Conserva cada hábito y rincón favorito de sus días como Poruru, ahora con una serenidad más clara y honda que nunca.',
    celestiaNote: '«Un Poruru que eligió no solo brillar, sino escuchar, ganando la sabiduría de sentirse en paz en la quietud de la noche.»'
  },
  pape: {
    habitat: 'Mar de Nubes Algodón · Vigas altas del Taller Estelar',
    cry: '¡Ciel, guafuun! ♪',
    speciesTrait: 'Forma crecida de un Papillon fortalecido en Vitalidad; sus alas de nube y llave prisma guían con firmeza entre vientos vivos.',
    individualNote: 'Aún persigue lazos con alegría de cachorro, pero ahora resguarda del viento cruzado a los amigos vacilantes con calma segura.',
    celestiaNote: '«Capaz de volar muy alto y aun así mirar atrás para igualar el paso de todos: prueba de un corazón que ama el cielo de verdad.»'
  },
  mele: {
    habitat: 'Taller Estelar · Escenario Caracola y parterres',
    cry: 'Caaan... meloo ♪',
    speciesTrait: 'Forma crecida de un Meloro cuyo Encanto floreció; sus teclas joya y orejas curvas trenzan varias melodías oníricas en armonía.',
    individualNote: 'Sobre las nanas sencillas de sus primeros días, sus acordes entrelazan ahora el recuerdo de cada amigo hallado en el camino.',
    celestiaNote: '«Una sola melodía se volvió rica armonía porque dedicó mucho tiempo a escuchar de cerca tantas voces distintas.»'
  },
  miae: {
    habitat: 'Bosque Dulceestrella · Estantes y macetas del taller',
    cry: '¡Myaruru! ♪',
    speciesTrait: 'Forma crecida de un Myalotte fortalecido en Fuerza; agitando su cola florida distingue aromas superpuestos para hallar materiales raros.',
    individualNote: 'Su amor gatuno por las cajas vacías nunca se borra, ahora acompañado de una dulzura ágil hacia los compañeros más jóvenes.',
    celestiaNote: '«Incluso tras florecer esbelto como una flor, sigue comprobando si todavía cabe dentro de su caja favorita.»'
  },
  geme: {
    habitat: 'Gruta de Gemas · Destilador arcano',
    cry: '¡Aurora, kyuin! ✧',
    speciesTrait: 'Forma crecida de un Gemina enriquecido por Magia y experiencia; sus cristales de aurora y circuitos luminosos reordenan corrientes de Yumel.',
    individualNote: 'Mantiene la curiosidad metódica de su juventud, pero aprende a amar no solo el orden exacto, sino el brillo vivo fuera de todo plano.',
    celestiaNote: '«La elegancia nítida de un plano y la chispa libre de la vida: Gem Aurora aprende a querer ambas cosas.»'
  },
  fusea: {
    habitat: 'Tragaluces del Taller Estelar · Cielos bañados de arcoíris',
    cry: '¡Polka, sharan! ✧',
    speciesTrait: 'Un Toymel pegaso completamente nuevo e independiente, despertado donde resuenan sueños de Estrella y Nube, trazando sendas de aurora.',
    individualNote: 'En lugar de heredar los recuerdos o la identidad de quienes prestaron su resonancia, comienza su propia vida única desde el primer día.',
    celestiaNote: '«Lo que florece donde dos sueños se encuentran nunca reemplaza a ninguno: es una nueva vida con nombre propio.»'
  },
  fuseb: {
    habitat: 'Lago Soda de Sirenas bajo la luna · Pilas calmas del taller',
    cry: 'Sirene... ♪',
    speciesTrait: 'Un dragón marino nacarado totalmente nuevo e independiente, nacido donde resuenan Agua y Sueño, guardando reflejos en burbujas lunares.',
    individualNote: 'Despierta como un individuo único que explora el taller con ojos nuevos y teje sus primeros recuerdos por sí mismo.',
    celestiaNote: '«Cuando la luna reposa sobre el agua, el agua no copia a la luna: crea una escena única de esa noche. Así nace Sirene Luna.»'
  }
});

export const TOY_DATA_ES = Object.freeze({
  rabbit: {
    appearance: 'Un antiguo conejo de peluche blanco con adornos de estrella en las orejas, lazo rosa pálido y una pequeña ventana de gema en el pecho.',
    discoveryText: 'Un conejo de peluche blanco con broches estelares, lazo rosado y ventanita de gema en el pecho. Al sostenerlo se siente el leve pulso de un sueño dormido.'
  },
  pup: {
    appearance: 'Un perrito de cuerda color crema con alas translúcidas de mariposa, llave dorada y lazo celeste.',
    discoveryText: 'Un perrito de cuerda crema con alas de mariposa, llave dorada y lazo celeste. Al sostenerlo se siente el leve pulso de un sueño dormido.'
  },
  bear: {
    appearance: 'Un osito caja musical color lavanda con mecanismo de corazón en el pecho y delicados bordados dorados.',
    discoveryText: 'Un osito caja musical lavanda con mecanismo de corazón y bordados de oro. Al sostenerlo se siente el leve pulso de un sueño dormido.'
  },
  cat: {
    appearance: 'Un gatito de peluche color té con leche con collar de cascabel, lazos distintos y puntadas hechas a mano.',
    discoveryText: 'Un gatito de peluche té con leche con cascabel, lazos desparejados y delicado bordado. Al sostenerlo se siente el leve pulso de un sueño dormido.'
  },
  bird: {
    appearance: 'Un pajarito de juguete blanco y celeste suave como porcelana, con detalles dorados y pequeña llave en el vientre.',
    discoveryText: 'Un pajarito blanco y celeste parecido a la porcelana con plumaje dorado y llave en el vientre. Al sostenerlo se siente el leve pulso de un sueño dormido.'
  },
  wand: {
    appearance: 'Una varita mágica rosada coronada por una gema estelar transparente, filigrana dorada y un pequeño lazo.',
    discoveryText: 'Una varita rosada con gema de estrella clara, filigrana de oro y pequeño lazo. Al sostenerlo se siente el leve pulso de un sueño dormido.'
  },
  doll: {
    appearance: 'Una muñeca antigua de rostro de porcelana, rizos aguamarina y delicado vestido con forma de conchas marinas.',
    discoveryText: 'Una muñeca antigua de porcelana bisque, rizos aguamarina y vestido de caracolas. Al sostenerlo se siente el leve pulso de un sueño dormido.'
  },
  globe: {
    appearance: 'Una esfera de vidrio transparente con conchas, perlas, agua azul y burbujas estelares sobre una base blanca y dorada.',
    discoveryText: 'Una bola de nieve clara que guarda conchas, perlas, agua azul y burbujas de estrella sobre base blanca y oro. Al sostenerlo se siente un sueño dormido.'
  },
  mirror: {
    appearance: 'Un espejo de mano adornado con media luna de plata, perlas y amatistas; un tenue cielo estrellado brilla en su cristal.',
    discoveryText: 'Un espejo de mano con media luna plateada, perlas y gemas violetas que refleja estrellas tenues. Al sostenerlo se siente el pulso de un sueño dormido.'
  },
  clock: {
    appearance: 'Un reloj de mesa blanco y dorado con pequeña figurita, esfera clara, engranajes de latón y gemas violetas.',
    discoveryText: 'Un reloj de mesa blanco y oro con figurita diminuta, esfera clara, engranajes de latón y gemas violetas. Al sostenerlo se siente un sueño dormido.'
  },
  royal: {
    appearance: 'Un antiguo conejo blanco lechoso con pequeña corona, lazo estrellado, reloj celeste detenido y ventana de gema en el pecho.',
    discoveryText: 'Un conejo antiguo blanco lechoso con corona, lazo estelar, reloj celeste detenido y ventana clara. Al sostenerlo se siente el pulso de un sueño dormido.'
  }
});

export const MATERIAL_DATA_ES = Object.freeze({
  cotton:      { appearance: 'Suaves copos blancos y rosados', desc: 'Suaves copos blancos y rosados de algodón onírico.' },
  thread:      { appearance: 'Un carrete nacarado de hilo fino', desc: 'Un carrete nacarado de delicado hilo de costura.' },
  silver:      { appearance: 'Fino hilo arcano de brillo plateado', desc: 'Fino hilo arcano con un suave destello de plata.' },
  dust:        { appearance: 'Diminutas motas doradas en forma de estrella', desc: 'Diminutas motas doradas de luz estelar.' },
  sugar:       { appearance: 'Cristales rosados y blancos como terrones', desc: 'Terrones cristalinos de azúcar rosa y blanco.' },
  berry:       { appearance: 'Gema roja translúcida en forma de baya', desc: 'Una gema carmesí translúcida con forma de dulce fresa.' },
  gear:        { appearance: 'Un delicado engranaje dorado en miniatura', desc: 'Un pequeño engranaje dorado labrado con precisión.' },
  fluff:       { appearance: 'Ligero vellón celeste de nube', desc: 'Mechones celestes de esponjoso vellón de nube.' },
  rain:        { appearance: 'Gema gota transparente que refracta siete colores', desc: 'Una gota cristalina que reparte suave luz de arcoíris.' },
  feather:     { appearance: 'Cristal blanco translúcido en forma de pluma', desc: 'Un cristal blanco translúcido tallado como una pluma.' },
  wind:        { appearance: 'Engranaje aguamarina grabado con espirales de brisa', desc: 'Un engranaje aguamarina con relieves de viento ligero.' },
  quartz:      { appearance: 'Un cristal transparente de múltiples facetas', desc: 'Un cuarzo incoloro, limpio y multifacetado.' },
  metal:       { appearance: 'Aleación arcana con lustre de oro y plata', desc: 'Una brillante aleación arcana que mezcla oro y plata.' },
  glow:        { appearance: 'Cristal dorado que irradia luz cálida desde dentro', desc: 'Un cristal dorado que despide dulce calidez interior.' },
  chip:        { appearance: 'Fragmentos irregulares de cristal rosa y violeta', desc: 'Esquirlas irregulares de cristal rosado y amatista.' },
  pearl:       { appearance: 'Una perla redonda, lisa y blanco lechoso', desc: 'Una perla redonda y suave de brillo blanco lechoso.' },
  foam:        { appearance: 'Cristal esférico aguamarina como una burbuja', desc: 'Un cristal aguamarina con forma de burbuja detenida.' },
  aqua:        { appearance: 'Cristal gota color verde mar', desc: 'Una gema gota con tonos azul verdoso de mar.' },
  shell:       { appearance: 'Concha rosada con interior nacarado iridiscente', desc: 'Una caracola rosada revestida de nácar iridiscente.' },
  moon:        { appearance: 'Flor nocturna de pétalos plateados y centro dorado', desc: 'Una flor nocturna de pétalos plata y corazón de oro.' },
  moonpearl:   { appearance: 'Perla plata violeta que refleja luz lunar', desc: 'Una perla plata violeta que atrapa con suavidad la luna.' },
  dew:         { appearance: 'Gota clara color amatista de rocío nocturno', desc: 'Una gota translúcida y violeta de rocío crepuscular.' },
  pollen:      { appearance: 'Polen floral dorado pálido y luminiscente', desc: 'Polen dorado pálido que brilla suavemente con sueños.' },
  phantom:     { appearance: 'Un engranaje violeta translúcido', desc: 'Un engranaje violeta translúcido que tiembla como un recuerdo.' },
  eternal:     { appearance: 'Cristal claro que guarda luz estelar y de relojería', desc: 'Un cristal puro con un pequeño cielo estrellado y luz de reloj.' },
  heart:       { appearance: 'Gema en forma de corazón de siete colores', desc: 'Una gema corazón que resplandece con luz iridiscente.' },
  angel:       { appearance: 'Pluma etérea que brilla en nácar y oro', desc: 'Una pluma de ensueño con reflejos nacarados y dorados.' },
  dreamthread: { appearance: 'Hilo arcano reluciente en siete colores', desc: 'Hilo arcano tejido con luz de siete matices.' },
  star:        { appearance: 'Gema dorada tallada en forma de estrella', desc: 'Una piedra preciosa dorada con facetas de estrella.' },
  prism:       { appearance: 'Cristal claro que divide la luz en siete tonos', desc: 'Un cristal transparente que abre la luz en suave espectro.' },
  cloth:       { appearance: 'Tela arcana blanca tejida con hilo de plata', desc: 'Fina tela blanca de restauración tejida con hilo plateado.' }
});

export const AREA_DATA_ES = Object.freeze({
  0: {
    subtitle: 'Las flores de azúcar se marchitan y los claros pierden su brillo.',
    goal: 'Hacer florecer las flores de azúcar',
    line: '¡Una cálida luz de sueños brota de las flores al abrirse...!',
    maintenance: 'Observación floral y colecta onírica',
    nodes: {
      start:  'La entrada del bosque. Busquemos suministros para llevar al taller.',
      gather: 'Aquí se pueden recoger frutos estelares y útiles de costura.',
      toy:    'Bajo hojas caídas descansa un cofre atado con un lazo.',
      dark:   'Busca escritos ocultos entre las flores marchitas.',
      bridge: 'Cruza el arroyo somero o tiende un puente con ramas caídas.',
      wild:   'Toymel silvestres descansan bajo las hojas de aroma dulce.',
      rest:   'Haz una pausa envuelto en una fragancia dulce y serena.',
      goal:   'Devuelve un Cristal de Azúcar para reavivar la luz en las flores.'
    }
  },
  1: {
    subtitle: 'Pequeñas aves descansan las alas bajo un arcoíris roto.',
    goal: 'Restaurar el arcoíris roto',
    line: 'El arcoíris llega tan lejos como alcanzan sus alas. Ya nunca perderán el rumbo.',
    maintenance: 'Reajuste de la corriente arcoíris',
    nodes: {
      start:  'Un muelle de madera que flota suavemente sobre la brisa.',
      gather: 'Ligero vellón de nube y plumas delicadas se juntan al paso.',
      bridge: 'Vuela sobre la brecha o lee la brisa para saltar de nube en nube.',
      rest:   'Un mirador sereno donde brotan nubes frescas desde abajo.',
      wild:   'Pequeños pájaros cantores buscan la mitad perdida del arcoíris.',
      toy:    'Un juguete tranquilo duerme aquí con las alas bien plegadas.',
      goal:   'Usa Gotas de Arcoíris y Vellón de Nube para retejer el puente celeste.'
    }
  },
  2: {
    subtitle: 'Pilares de cristal apagados se alzan en lo hondo de la tierra.',
    goal: 'Devolver la luz a los pilares',
    line: 'Cada cristal brilla como una canica de vidrio que alguien atesoró.',
    maintenance: 'Estudio de resonancia cristalina',
    nodes: {
      start:  'Una brisa fresca subterránea asoma desde la entrada de la gruta.',
      gather: 'Láminas finas de cuarzo claro pueden recogerse en la veta.',
      wild:   'Compañeros silvestres se reúnen siguiendo tenues destellos de cristal.',
      gate:   'Alinea el patrón arcano con magia o equilibra el peso del cristal.',
      toy:    'Una varita antigua descansa aquí trazando líneas tenues de luz.',
      rest:   'El suave murmullo del agua de manantial disipa el cansancio.',
      goal:   'Devuelve un Cristal Luminoso para llenar de luz toda la gruta.'
    }
  },
  3: {
    subtitle: 'Los cantos de juguetes sumergidos suben en burbujas brillantes.',
    goal: 'Restaurar el coro de caracolas',
    line: 'Todo el lago canta al compás de la melodía de los juguetes sumergidos.',
    maintenance: 'Afinación de melodías marinas',
    nodes: {
      start:  'Burbujas nacaradas estallan suavemente junto a la orilla.',
      gather: 'Se pueden reunir materiales a lo largo de las aguas chispeantes.',
      dive:   'Bucea por un atajo o forma peldaños de burbuja con una caracola cantora.',
      wild:   'Responde con suavidad a las dulces voces que llegan del agua.',
      toy:    'Una muñeca de porcelana duerme a salvo en una cuna de caracolas.',
      rest:   'Siéntate sobre un amplio nenúfar flotante para tomar aliento.',
      goal:   'Devuelve el canto a las caracolas para que la música recorra el lago.'
    }
  },
  4: {
    subtitle: 'Hasta que sale la luna, las flores de memoria duermen en calma.',
    goal: 'Poner en hora el Reloj Lunar',
    line: 'Los sueños dentro de las flores despertaron: brillan igual que la llave del taller.',
    maintenance: 'Observación del ciclo lunar',
    nodes: {
      start:  'Los senderos del jardín cambian despacio bajo la luz lunar.',
      gather: 'Recoge Polen de Sueño de día; la Flor de Luna y el Rocío brotan de noche.',
      rest:   'Un banco tranquilo para descansar aguardando el ocaso y la luna.',
      gate:   'Lee los sueños dormidos para pasar o estudia la magia floral.',
      toy:    'Toma con cuidado un recuerdo olvidado reflejado en el agua plateada.',
      wild:   'Los compañeros silvestres se reúnen solo de noche para compartir destellos.',
      goal:   'Coloca una Flor de Luna y Rocío Nocturno para alinear el reloj con la luna.'
    }
  },
  5: {
    subtitle: 'La última luz espera más allá del carrusel detenido.',
    goal: 'Restaurar el Ciclo de Sueños',
    line: 'Ella selló los sueños para proteger a los juguetes olvidados. Desde ahora, los sueños podrán volver a casa, estén donde estén.',
    maintenance: 'Cuidado del Ciclo de Sueños',
    nodes: {
      start:  'Una muñeca de etiqueta borrada vela en silencio junto al portal.',
      gather: 'Aquí perduran materiales impregnados de recuerdos entrañables de la feria.',
      toy:    'Un último juguete dormido descansa en el teatro de títeres en calma.',
      stage1: 'Encaja los engranajes en su sitio para despertar la turbina onírica.',
      wild:   'Los compañeros que se reúnen aquí aún cuidan los recuerdos de Celestia.',
      stage2: 'Cuando llega la luz desde la noria, aparece la cerradura que dejó Celestia.',
      rest:   'Toma un respiro tranquilo junto al cálido fulgor del carrusel.',
      goal:   'Tras despertar ambos hitos, reconecta el ciclo con un Cristal Onírico Eterno.'
    }
  }
});

export const MISSIONS_ES = Object.freeze({
  bond:    { title: 'Primer despertar', desc: 'Da la bienvenida a tu primer compañero Toymel.' },
  toy:     { title: 'Recuerdos perdidos', desc: 'Trae 1 tipo de juguete prototipo de una expedición.' },
  friend:  { title: 'Amigos del taller', desc: 'Registra 2 especies de Toymel en tu Grimorio.' },
  ability: { title: 'Pequeñas maravillas', desc: 'Usa dones de exploración 3 veces.' },
  growth:  { title: 'Crónica de crecimiento', desc: 'Acompaña a 1 Toymel en su evolución.' },
  study:   { title: 'Herbario de materiales', desc: 'Reúne 15 tipos distintos de materiales.' },
  zone0:   { title: 'Flores de azúcar vivas', desc: 'Restaura el Bosque Dulceestrella y vuelve al taller.' },
  zone1:   { title: 'Arcoíris restaurado', desc: 'Restaura el Mar de Nubes Algodón y vuelve al taller.' },
  zone2:   { title: 'Luz en los pilares', desc: 'Restaura la Gruta de Gemas y vuelve al taller.' },
  zone3:   { title: 'Coro de caracolas', desc: 'Restaura el Lago Soda de Sirenas y vuelve al taller.' },
  zone4:   { title: 'Reloj Lunar en marcha', desc: 'Restaura el Jardín Conejo Lunar y vuelve al taller.' },
  zone5:   { title: 'Ciclo de Sueños vivo', desc: 'Restaura la Feria de Sueños Olvidados y vuelve al taller.' }
});

export const CHAPTERS_ES = Object.freeze({
  ch0: {
    actTitle: 'Acto I: Encuentros y hallazgos',
    code: 'Prólogo',
    title: 'Una llave pequeña y juguetes dormidos',
    stageName: 'Taller Estelar',
    theme: 'Comienzos · Encuentros · Chispa de vida',
    summary: 'Con la carta de su abuela Celestia y la Llave Corazón Mágica en mano, Titi entra al Taller Estelar y despierta a su primer Toymel.'
  },
  ch1: {
    actTitle: 'Acto I: Encuentros y hallazgos',
    code: 'Capítulo 1',
    title: 'Sueños sobre flores de azúcar',
    stageName: 'Bosque Dulceestrella',
    theme: 'Nacimiento · Convivir con el entorno · Primera esperanza',
    summary: 'En el Bosque Dulceestrella, cuna del brotar onírico, conocer Toymel silvestres y restaurar la fuente revela cómo vida y tierra se sostienen mutuamente.'
  },
  ch2: {
    actTitle: 'Acto I: Encuentros y hallazgos',
    code: 'Capítulo 2',
    title: 'Más allá del arcoíris',
    stageName: 'Mar de Nubes Algodón',
    theme: 'Libertad · Partida · Valor de dones distintos',
    summary: 'Sobre el Mar de Nubes Algodón, reparar el Telar del Arcoíris revela un arte común que une el taller con los grandes mecanismos del mundo.'
  },
  ch3: {
    actTitle: 'Acto II: Estudio y verdad',
    code: 'Capítulo 3',
    title: 'Recuerdos dormidos en cristal',
    stageName: 'Gruta de Gemas',
    theme: 'Guardar y compartir sueños · Memoria · Dudas serenas',
    summary: 'En lo hondo de la Gruta de Gemas, Titi halla notas de preservación de Celestia y reflexiona sobre guardar los sueños o dejarlos fluir.'
  },
  ch4: {
    actTitle: 'Acto II: Estudio y verdad',
    code: 'Capítulo 4',
    title: 'El lago donde dos sueños resuenan',
    stageName: 'Lago Soda de Sirenas',
    theme: 'Resonancia · Amistad · Armonía en la diversidad',
    summary: 'En el Lago Soda de Sirenas, la armonía de dones combinados siembra los Estudios de Convivencia y revela huellas de un antiguo reajuste.'
  },
  ch5: {
    actTitle: 'Acto II: Estudio y verdad',
    code: 'Capítulo 5',
    title: 'El Reloj Lunar y la carta de la abuela',
    stageName: 'Jardín Conejo Lunar',
    theme: 'Memoria · Legado · Comprender el pasado',
    summary: 'En el Jardín Conejo Lunar, Titi encuentra el Eco de Sueño de Celestia, descubre la verdad del Gran Sello Onírico y elige su propio camino.'
  },
  ch6: {
    actTitle: 'Acto III: Legado y renacer',
    code: 'Capítulo final',
    title: 'Feria de Sueños Olvidados',
    stageName: 'Feria de Sueños Olvidados',
    theme: 'Síntesis · Legado · Elección · Renacer',
    summary: 'Reuniendo los hallazgos de cinco tierras, Titi restaura la noria, la Torre del Reloj Vivo y el Gran Resorte para renovar el Ciclo de Sueños.'
  },
  ch7: {
    actTitle: 'Acto III: Legado y renacer',
    code: 'Epílogo',
    title: 'Sueños aún por nacer',
    stageName: 'Feria restaurada y Taller Estelar',
    theme: 'Futuro · Legado · Nuevo capítulo de estudio',
    summary: 'En un mundo donde los sueños vuelven a circular libres, Titi atesora recuerdos con sus compañeros y abre una nueva etapa en el Taller Estelar.'
  },
  life_species: {
    actTitle: 'Relatos de sueños y vida',
    code: 'Especies',
    title: 'Apuntes sobre 32 especies de Toymel',
    stageName: 'Taller Estelar y Yumelia',
    theme: 'Origen · Dones · Ecología · Carácter',
    summary: 'Historias de luz, melodía, viento, flores, cristales y sueños propias de cada una de las 32 especies de Toymel.'
  },
  life_individual: {
    actTitle: 'Relatos de sueños y vida',
    code: 'Individuos',
    title: 'Carácter y senda de cada compañero',
    stageName: 'Taller Estelar',
    theme: 'Temperamento · Gustos · Vivencia · Continuidad',
    summary: 'Incluso dentro de la misma especie, cada Toymel vive una pequeña vida irrepetible moldeada por su carácter y sus recuerdos.'
  },
  life_friendship: {
    actTitle: 'Relatos de sueños y vida',
    code: 'Lazos',
    title: 'Amistad y confianza con Titi',
    stageName: 'Taller Estelar y expediciones',
    theme: 'Compañía · Confianza mutua',
    summary: 'Relatos apacibles de afecto que florece mediante juegos, viajes compartidos y tardes sin prisa.'
  },
  life_daily: {
    actTitle: 'Relatos de sueños y vida',
    code: 'Día a día',
    title: 'Días serenos en el Taller Estelar',
    stageName: 'Taller Estelar',
    theme: 'Vida cotidiana · Rincones del taller · Horas calmas',
    summary: 'Escenas tranquilas de los Toymel disfrutando de su rutina natural entre investigaciones y paseos.'
  },
  life_ecology: {
    actTitle: 'Relatos de sueños y vida',
    code: 'Ecología',
    title: 'Toymel silvestres y paisajes vivos',
    stageName: 'Las seis regiones de Yumelia',
    theme: 'Convivencia · Observación silvestre · Renacer',
    summary: 'Retratos vivos de las seis regiones de Yumelia y los Toymel silvestres que participan en el Ciclo de Sueños.'
  },
  life_emergent: {
    actTitle: 'Relatos de sueños y vida',
    code: 'Crónicas',
    title: 'Relatos tejidos de momentos reales',
    stageName: 'Taller Estelar y Yumelia',
    theme: 'Vivencias compartidas · Magia viva · Causalidad',
    summary: 'Anécdotas únicas tejidas directamente a partir de los momentos, amistades y fenómenos registrados en tu taller.'
  },
  pg_arc1: {
    actTitle: 'Poshistoria: Sueños aún por nacer',
    code: 'Arco I',
    title: 'Una nueva mañana en el taller',
    stageName: 'Taller Estelar',
    theme: 'Mañana serena tras el renacer · Indagación propia',
    summary: 'En el Taller Estelar renovado, Titi abre una página nueva: no como fin de un deber, sino como inicio de preguntas verdaderamente suyas.'
  },
  pg_arc2: {
    actTitle: 'Poshistoria: Sueños aún por nacer',
    code: 'Arco II',
    title: 'Continuar la investigación heredada',
    stageName: 'Taller Estelar · Estante de archivo',
    theme: 'Márgenes de la abuela · Heredar preguntas',
    summary: 'Al releer los diarios y cartas de Celestia, Titi no hereda respuestas cerradas sino preguntas abiertas, y comienza su propio diario.'
  },
  pg_arc3: {
    actTitle: 'Poshistoria: Sueños aún por nacer',
    code: 'Arco III',
    title: 'Volver a los seis sueños',
    stageName: 'Las seis regiones de Yumelia',
    theme: 'Regreso a tierras restauradas · Renacer vivo',
    summary: 'Recorriendo de nuevo desde el Bosque Dulceestrella hasta la Feria, Titi contempla cómo respira otra vez cada región.'
  },
  pg_arc4: {
    actTitle: 'Poshistoria: Sueños aún por nacer',
    code: 'Arco IV',
    title: 'Pequeñas vidas, grandes hallazgos',
    stageName: 'Taller Estelar y Yumelia',
    theme: 'Individualidad · Dones en resonancia · Vida compartida',
    summary: 'A través de caracteres propios, dones que resuenan y días tranquilos juntos, Titi descubre el corazón de la convivencia.'
  },
  pg_arc5: {
    actTitle: 'Poshistoria: Sueños aún por nacer',
    code: 'Arco V',
    title: 'Cuando los recuerdos se vuelven sueños',
    stageName: 'Taller Estelar · Álbum de Recuerdos',
    theme: 'Memoria viva · Crecimiento · Páginas abiertas',
    summary: 'Al pasar las páginas del Álbum de Recuerdos, Titi ve cómo los días queridos nutren suavemente los sueños que aún esperan florecer.'
  },
  pg_arc6: {
    actTitle: 'Poshistoria: Sueños aún por nacer',
    code: 'Arco VI',
    title: 'Mis estudios sobre sueños vivos',
    stageName: 'Taller Estelar',
    theme: 'Pequeño Tratado de Convivencia · Sueños aún por nacer',
    summary: 'Reuniendo observaciones de los seis campos en el Pequeño Tratado de Convivencia, Titi y sus compañeros caminan hacia días por escribir.'
  }
});

export const CELESTIA_ARCHIVES_ES = Object.freeze({
  arc_letter_key: {
    title: 'Carta de la abuela y Llave Corazón Mágica',
    excerpt: '«Si alguna vez deseas seguir reparando juguetes antiguos, toma esta llave y visita el taller. Allí aún aguardan pequeños sueños a que alguien los encuentre. Si decides continuar mi estudio o no, queda enteramente en tus manos.»'
  },
  arc_dream_core: {
    title: 'Fundamentos del taller: Núcleos de Sueño y Yumel',
    excerpt: '«Un juguete querido guarda un Núcleo de Sueño en su interior. Cuando el Yumel —la suave energía de los sueños— lo colma con calma, ese núcleo despierta en una nueva vida: un Toymel. No es un arte para copiar el pasado, sino para abrir una puerta a un pequeño futuro.»'
  },
  arc_crystal_storage: {
    title: 'Diario de preservación de Celestia (Gruta)',
    excerpt: '«Confirmada fuga anómala de Yumel en los conductos envejecidos. Logré resguardar sueños que se apagaban dentro de los pilares de cristal para evitar su pérdida. Sin embargo, encerrados en cristal no nutren la tierra. Debo rediseñar una vía segura para liberarlos.»'
  },
  arc_lake_resonance: {
    title: 'Nota del lago: Gran ajuste y eco atenuado',
    excerpt: '«Justo tras el gran ajuste de sellado en los conductos oníricos, la resonancia de las caracolas en el Lago Soda cayó bruscamente. La edad sola no basta para explicarlo. El coste de detener el encuentro entre sueños distintos fue mucho mayor de lo temido.»'
  },
  arc_great_seal_truth: {
    title: 'Diario del Jardín Lunar: El Gran Sello Onírico',
    excerpt: '«Antes de que los Núcleos de Sueño de juguetes olvidados y Toymel se agotaran, cerré las corrientes de cada región: una medida de urgencia que quizá llamen El Gran Sello Onírico. Sin duda se salvaron sueños. Pero tras conductos cerrados no brotan sueños nuevos. Debo hallar cómo reabrirlos a salvo.»'
  },
  arc_final_research_log: {
    title: 'Torre del Reloj Vivo: Último diario de Celestia',
    excerpt: '«Para proteger los sueños que quedaban, detuve la corriente. Entonces creí que era necesario. Pero conservar sueños y permitir que sigan naciendo no es lo mismo. Para restaurar el ciclo debemos comprender no solo los mecanismos, sino la fuerza viva de quienes habitan aquí. Quien me suceda, use mis notas no como respuesta, sino como punto de partida.»'
  },
  arc_titi_new_era: {
    title: 'Diario de Titi: Albor de una Nueva Era de Sueños',
    excerpt: '«Confirmado el renacer del Ciclo de Sueños. El equilibrio vivo de cada región merecerá observación constante en los años venideros. Incluso Toymel de la misma especie eligen sendas distintas y tejen lazos nuevos cada día. Quedan tantos sueños por conocer en este mundo, y por eso mi estudio no termina aquí.»'
  }
});

export const STORY_ASSET_ALT_ES = Object.freeze({
  'celestia-portrait': 'Celestia Merlette (retrato de sus años de estudio)',
  'celestia-echo': 'Eco de Sueño de Celestia (huella luminosa de memoria bajo la luna)',
  'item-celestia-letter': 'Carta lacrada de Celestia y Llave Corazón Mágica',
  'item-celestia-journal': 'Antiguo diario de investigación en cuero de Celestia',
  'item-memory-album': 'Álbum de Recuerdos del Taller Estelar',
  'event-great-seal': 'Recuerdo del Gran Sello Onírico (luz de llave plateada cerrando suavemente el ciclo)',
  'event-dream-spring': 'El Gran Resorte de los Sueños reconectando las luces de las seis regiones',
  'event-workshop-gathering': 'Una cálida tarde reunidos en el Taller Estelar',
  'scene-lab-night': 'Taller Estelar de noche (ventana estrellada y farolillos encendidos)',
  'titi-thoughtful': 'Titi Merlette (pensativa)',
  'titi-determined': 'Titi Merlette (decidida)',
  'titi-surprised': 'Titi Merlette (sorprendida)',
  'titi-gentle': 'Titi Merlette (sonrisa suave)',
  'item-titi-monograph': 'Monografía de Titi, Pequeño Tratado de Convivencia',
  'event-postgame-future': 'Sueños aún por nacer (dos libros de estudio a la luz de la mañana en el Taller Estelar)',
  'ui-icon-story': 'Icono del Diario de Estudio'
});

export const RESEARCH_FIELDS_ES = Object.freeze({
  L: {
    name: 'Vida e Individualidad',
    subtitle: 'Especies · Rasgos propios · Crecer con la vivencia',
    description: 'Observar la diversidad de especies Toymel, el carácter propio que distingue incluso a individuos iguales y cómo las vivencias cotidianas los moldean.'
  },
  A: {
    name: 'Dones y Resonancia',
    subtitle: 'Naturaleza · Talentos complementarios · Armonía',
    description: 'Explorar cómo los dones de los Toymel responden a los paisajes vivos y qué posibilidades nacen cuando talentos distintos se unen.'
  },
  S: {
    name: 'Amistad y Convivencia',
    subtitle: 'Tiempo juntos · Apoyo mutuo · Lazos hondos',
    description: 'Observar cómo los compañeros comparten espacios, se cuidan entre sí y construyen confianza duradera en el taller y en ruta.'
  },
  E: {
    name: 'Regiones y Ecología',
    subtitle: 'Seis tierras renacidas · Roles vivos · Horas cambiantes',
    description: 'Estudiar el papel único de cada región restaurada en el Ciclo de Sueños y cómo la vida responde al cambio de horas y entorno.'
  },
  M: {
    name: 'Sueños y Memoria',
    subtitle: 'Despertar · Continuidad · Legado',
    description: 'Seguir cómo despiertan los Núcleos de Sueño, cómo perduran los recuerdos al crecer y cómo las vivencias queridas nutren sueños futuros.'
  },
  C: {
    name: 'Ciclo de Sueños',
    subtitle: 'Seis tierras unidas · Vida y mundo · Nuevo ciclo',
    description: 'Sintetizar cómo las seis regiones de Yumelia y los Toymel vivos se sostienen entre sí para formar un Ciclo de Sueños renovado.'
  }
});

export const TIER_LABELS_ES = Object.freeze({
  basic: 'Básico',
  applied: 'Aplicado',
  synthesis: 'Síntesis'
});

export const ADVANCED_RESEARCH_TASKS_ES = Object.freeze({
  L01: {
    title: 'Las mil formas de la vida',
    purpose: 'Observar la rica variedad de formas, atributos y conductas entre distintas especies de Toymel.',
    observationMethod: 'Acoge varias especies (6+ en Grimorio o 2+ compañeros) y anota una observación tras la historia principal.',
    simOnHint: 'Saluda a los compañeros en el taller, sal de expedición o pulsa «Observar» en el diario.',
    simOffHint: 'Cuida de un Toymel, explora con él o usa el botón «Observar» para anotar un registro.',
    essayTemplate: {
      focus: 'Formas, atributos y dones propios de cada especie',
      unknown: 'Las especies aún por conocer y los matices sutiles de sus gestos según la estación guardan muchos misterios.',
      nextInquiry: 'Cuando compañeros de la misma especie o de distintos viajes conviven, ¿qué diferencias personales asoman?'
    }
  },
  L02: {
    title: 'Cada compañero es único',
    purpose: 'Centrarse en el temperamento, gustos y recorrido de cada individuo para registrar por qué ningún Toymel es igual a otro.',
    observationMethod: 'Tras completar la historia, observa, cuida o explora con 2+ compañeros distintos (o dos de la misma especie) y compara rasgos.',
    simOnHint: 'Saluda a dos o más compañeros en el taller, o cuida y viaja con varios individuos para reunir apuntes.',
    simOffHint: 'Cuida o lleva a 2+ compañeros distintos en expedición para registrar sus respuestas únicas.',
    essayTemplate: {
      focus: 'Reacciones, talentos y preferencias irrepetibles de cada individuo',
      unknown: 'Queda abierta la pregunta de cuánto carácter nace al despertar y cuánto florece en los días posteriores.',
      nextInquiry: '¿Cómo profundizan los días compartidos el carácter propio de un compañero?'
    }
  },
  L03: {
    title: 'Carácter forjado por la vivencia',
    purpose: 'Resumir cómo expediciones, cuidados, concursos y días en el taller moldean la individualidad de cada compañero.',
    observationMethod: 'Con un compañero curtido (Nv. 5+ o Vínculo 5+), reúne 3+ registros posteriores entre observación, cuidado y expedición.',
    simOnHint: 'Cuidados, expediciones, observaciones en el taller y relatos individuales con un compañero crecido suman naturalmente.',
    simOffHint: 'Completa 3+ cuidados, expediciones u observaciones con un compañero de Nv. 5+ o Vínculo 5+.',
    essayTemplate: {
      focus: 'Cómo las vivencias cotidianas y el crecimiento ahondan el carácter',
      unknown: 'Por qué dos compañeros viven la misma tarde y guardan impresiones tan distintas merece estudiarse toda la vida.',
      nextInquiry: 'Cuando individuos distintos unen sus dones entre sí, ¿qué clase de resonancia despierta?'
    }
  },
  A01: {
    title: 'Dones en diálogo con el entorno',
    purpose: 'Confirmar cómo los dones de exploración responden y armonizan con los paisajes restaurados de Yumelia.',
    observationMethod: 'En expediciones tras la historia principal, usa 2+ dones distintos para abrir pasos, investigar mecanismos o recolectar.',
    simOnHint: 'Viaja con compañeros de 2+ dones distintos y úsalos en puntos de expedición (observar solo en el taller no cuenta).',
    simOffHint: 'Usa 2+ dones de exploración distintos durante expediciones en pasos, estudios o colecta con dones.',
    essayTemplate: {
      focus: 'Cómo cada don Toymel responde a los elementos vivos de una región',
      unknown: 'Cómo usan sus dones de forma distinta en tierras serenas frente a tierras heridas merece más estudio.',
      nextInquiry: 'Cuando dos dones distintos actúan juntos, ¿cómo responde el paisaje alrededor?'
    }
  },
  A02: {
    title: 'Fuerzas que se complementan',
    purpose: 'Documentar cómo compañeros con dones diferentes se apoyan y complementan en el campo.',
    observationMethod: 'Forma un grupo de 2+ compañeros con dones distintos y registra 2+ expediciones u observaciones usando 2+ dones.',
    simOnHint: 'Lleva dos veces a 2+ compañeros con dones distintos en expediciones u observaciones.',
    simOffHint: 'Explora con 2+ compañeros de dones distintos y completa 2 estudios de puntos u observaciones.',
    essayTemplate: {
      focus: 'El apoyo mutuo que nace al combinar dones complementarios',
      unknown: 'Solo he vislumbrado una fracción de las combinaciones capaces de crear la armonía más suave.',
      nextInquiry: '¿Qué fenómenos nuevos pueden surgir cuando varios dones resuenan a la vez?'
    }
  },
  A03: {
    title: 'Horizontes de la resonancia',
    purpose: 'Explorar cómo la cooperación y la resonancia ambiental llegan donde ningún don podría llegar solo.',
    observationMethod: 'Tras la historia principal, observa o aplica 3+ dones distintos y reúne 3+ registros de cooperación o fenómenos mágicos.',
    simOnHint: 'Expediciones de 3 compañeros, usar 3+ dones distintos y observar fenómenos mágicos contribuyen.',
    simOffHint: 'Explora y observa 3+ veces con compañeros que cubran al menos 3 dones de exploración distintos.',
    essayTemplate: {
      focus: 'El alcance creciente de múltiples dones resonando al unísono',
      unknown: 'La diferencia entre cooperar a propósito y la resonancia espontánea que surge jugando sigue siendo un bello misterio.',
      nextInquiry: '¿Será que la confianza y la convivencia sostienen de verdad esa resonancia?'
    }
  },
  S01: {
    title: 'Tiempo compartido juntos',
    purpose: 'Observar la base cotidiana de varios Toymel compartiendo espacio con calma en el taller y en ruta.',
    observationMethod: 'Con 2+ compañeros, completa 2+ expediciones, cuidados, saludos en el taller u observaciones tras la historia.',
    simOnHint: 'Saludos en el taller, expediciones en grupo, cuidados y observaciones reúnen notas con suavidad.',
    simOffHint: 'Con 2+ compañeros en el taller, completa 2 expediciones en grupo, cuidados u observaciones.',
    essayTemplate: {
      focus: 'Espacios compartidos y calma serena entre compañeros del taller',
      unknown: 'Por qué unos compañeros se serenan con solo sentarse cerca mientras otros encienden juegos alegres se aclarará con el tiempo.',
      nextInquiry: 'Al acumular días juntos, ¿cómo empiezan los compañeros a cuidarse unos a otros?'
    }
  },
  S02: {
    title: 'Compañeros que se apoyan',
    purpose: 'Observar cómo los Toymel se cuidan entre sí cooperando en expediciones y acompañándose en casa.',
    observationMethod: 'Registra 2+ regresos de expediciones con 2+ compañeros, o registros de cuidado, descanso e interacción.',
    simOnHint: 'Regresar de expediciones con 2+ compañeros, interacciones en el taller y notas de amistad suman.',
    simOffHint: 'Regresa de una expedición con 2+ compañeros, o cuida y da descanso a varios compañeros.',
    essayTemplate: {
      focus: 'Cuidado mutuo observado tanto en el camino como en días calmos del taller',
      unknown: 'Sin palabras humanas, sigue siendo maravilloso ver cómo perciben al instante el cansancio o la alegría de un amigo.',
      nextInquiry: '¿Cómo maduran a lo largo de las estaciones las relaciones basadas en el apoyo mutuo?'
    }
  },
  S03: {
    title: 'Cómo maduran los lazos',
    purpose: 'Registrar cómo la confianza con Titi y la amistad entre Toymel se ahondan paso a paso en lo cotidiano.',
    observationMethod: 'Con compañeros unidos (dos con Vínculo 4+ o uno con Vínculo 8+), reúne 4+ registros de convivencia tras la historia.',
    simOnHint: 'Cultiva vínculos mientras reúnes 4+ registros de expediciones, cuidados, saludos o amistades.',
    simOffHint: 'Sube Vínculo cuidando o explorando y reúne 4+ registros de actividades compartidas u observaciones.',
    essayTemplate: {
      focus: 'Profundización gradual de la confianza y la compañía al convivir',
      unknown: 'Ver cómo un compañero recién despierto se integra despacio a un círculo ya unido revelará otra forma de ternura.',
      nextInquiry: '¿La calma armoniosa de nuestro taller se extiende también hacia los paisajes de Yumelia?'
    }
  },
  E01: {
    title: 'Observar una tierra renacida',
    purpose: 'Volver a una región restaurada tras el regreso del Ciclo de Sueños y comprobar de primera mano cómo cambió.',
    observationMethod: 'Tras completar la historia principal, explora u observa al menos 1 región restaurada.',
    simOnHint: 'Viaja a cualquier región restaurada e investiga un punto o pulsa «Observar región» en expedición.',
    simOffHint: 'Visita cualquier región restaurada y completa 1 estudio de punto u observación regional.',
    essayTemplate: {
      focus: 'Luz renovada y vitalidad viva en una región restaurada',
      unknown: 'Cuánto tarda el renacer de una tierra en reflejarse en las regiones vecinas aún escapa a mis mediciones.',
      nextInquiry: '¿Qué gran retrato de Yumelia aparecerá al recorrer de nuevo las seis tierras restauradas?'
    }
  },
  E02: {
    title: 'El papel de las seis regiones',
    purpose: 'Confirmar en campo los seis papeles enlazados: brotar, viajar, guardar, resonar, recordar y renovar.',
    observationMethod: 'Vuelve a visitar y observar las 6 regiones restauradas (del Bosque Dulceestrella a la Feria) tras la historia.',
    simOnHint: 'Visita cada una de las 6 regiones una vez y anota un estudio u observación en cada una.',
    simOffHint: 'Sal hacia las 6 regiones tras completar la historia y registra una observación o estudio en cada una.',
    essayTemplate: {
      focus: 'El papel singular que cumple cada una de las seis regiones en el Ciclo de Sueños',
      unknown: 'Aún se necesitan apuntes largos para ver cómo cambia el Yumel entre las seis tierras según horas y estaciones.',
      nextInquiry: '¿Cómo cambia un mismo paisaje entre día, tarde y noche, o según qué compañeros nos acompañen?'
    }
  },
  E03: {
    title: 'Vida entre horas cambiantes',
    purpose: 'Comparar cómo responden paisajes y seres vivos en distintos momentos del día y condiciones.',
    observationMethod: 'Observa regiones en 2+ momentos distintos del día tras la historia, reuniendo 3+ notas comparativas.',
    simOnHint: 'Descansa en el taller para alternar entre Día, Tarde y Noche mientras visitas y observas regiones.',
    simOffHint: 'Usa Descanso para cambiar la hora del día y reúne 3+ registros regionales en al menos 2 franjas.',
    essayTemplate: {
      focus: 'Cómo regiones y Toymel responden al paso de las horas y al entorno',
      unknown: 'Ver qué nuevas formas florecerán en los ecosistemas de Yumelia con los años será una alegría para el mañana.',
      nextInquiry: '¿Será que no solo la tierra, sino la memoria viva misma guarda cada suave cambio?'
    }
  },
  M01: {
    title: 'Vida nacida de los sueños',
    purpose: 'Reflexionar sobre el instante en que un Núcleo de Sueño despierta de un juguete dormido y lo que sigue.',
    observationMethod: 'Revisando tus registros y el Álbum de Recuerdos, realiza 1+ observación, restauración, despertar o cuidado.',
    simOnHint: 'Observa compañeros en el taller, restaura o despierta un juguete, o dedica un rato a cuidar a un amigo.',
    simOffHint: 'Tras la historia principal, completa 1 observación en el taller, cuidado, restauración o despertar.',
    essayTemplate: {
      focus: 'Los Núcleos de Sueño dentro de los juguetes y el sentido del primer despertar',
      unknown: 'Cuánto tiempo durmió un juguete olvidado y qué sueños callados guardó no lo mide ningún aparato.',
      nextInquiry: '¿Cómo siguen viviendo dentro de cada compañero las vivencias y recuerdos tras despertar?'
    }
  },
  M02: {
    title: 'Continuidad de vivencia y memoria',
    purpose: 'Seguir huellas reales en el Álbum y notas de estudio para confirmar que los recuerdos perduran al cambiar los días.',
    observationMethod: 'Reúne 3+ registros tras la historia entre recuerdos, expediciones, cuidados y observaciones (evolución/fusión opcionales).',
    simOnHint: 'Entradas del Álbum junto con 3+ registros posteriores de expedición, cuidado u observación completan este estudio.',
    simOffHint: 'Reúne 3+ registros posteriores entre expediciones, cuidados, observaciones o entradas del Álbum.',
    essayTemplate: {
      focus: 'Vivencias acumuladas y continuidad intacta recogidas en el Álbum de Recuerdos',
      unknown: 'Innumerables tardes serenas y gestos jamás escritos siguen sin duda muy vivos en el corazón de nuestros amigos.',
      nextInquiry: '¿Cómo pasan estos recuerdos queridos hacia nuevos crecimientos y comienzos?'
    }
  },
  M03: {
    title: 'Legado y nuevos comienzos',
    purpose: 'Resumir cómo la memoria inspira sueños futuros mientras los compañeros crecen y acogen nuevas amistades.',
    observationMethod: 'Con un círculo de 5+ compañeros (o 12+ especies en Grimorio), reúne 4+ registros de despertar, cuidado, evolución, fusión u observación.',
    simOnHint: 'Acoger nuevos compañeros, cuidar, evolucionar, realizar Fusión Onírica y observar suman por igual.',
    simOffHint: 'No se exige Fusión Onírica ni evoluciones concretas: bastan 5+ compañeros (o 12+ especies) y 4 registros.',
    essayTemplate: {
      focus: 'Herencia viva de la memoria y páginas abiertas a nuevos sueños',
      unknown: 'Deseo seguir observando en calma los instantes en que un recuerdo heredado florece en un sueño enteramente nuevo.',
      nextInquiry: 'Si la memoria viva da luz a los sueños de mañana, todo el ciclo de Yumelia también está vivo.'
    }
  },
  C01: {
    title: 'Un mundo donde fluyen los sueños',
    purpose: 'Comprobar en visitas tras la restauración que el Yumel vuelve a circular libremente entre las seis regiones.',
    observationMethod: 'Observa 2+ regiones tras completar la historia principal y anota cómo se sostienen sus corrientes.',
    simOnHint: 'Visita y observa 2 o más regiones restauradas para trazar cómo fluye el Ciclo de Sueños entre ellas.',
    simOffHint: 'Explora y observa 2+ regiones restauradas tras completar la historia principal.',
    essayTemplate: {
      focus: 'El Ciclo de Sueños restaurado que vuelve a enlazar las seis regiones',
      unknown: 'Qué ritmos nuevos dibujará este ciclo estabilizado en los próximos años apenas acaba de comenzar.',
      nextInquiry: '¿Cómo se entrelaza esta circulación no solo con los mecanismos, sino con los Toymel que viven en ella?'
    }
  },
  C02: {
    title: 'Vida y mundo entrelazados',
    purpose: 'Confirmar que individualidad, dones y circulación regional no son hilos sueltos, sino un mismo círculo vivo.',
    observationMethod: 'Uniendo hallazgos de Vida (L01), Dones (A01) y Ciclo (C01), reúne 6+ observaciones en varios campos.',
    simOnHint: 'Combina observaciones en el taller, expediciones regionales y dones de exploración hasta reunir 6+ apuntes.',
    simOffHint: 'Combina expediciones, cuidados y observaciones del taller hasta sumar 6+ registros.',
    essayTemplate: {
      focus: 'El lazo recíproco entre los compañeros vivos y el Ciclo de Sueños del mundo',
      unknown: 'Hasta dónde viaja por tierras lejanas el cariño suave que nace en un pequeño taller aún no puede medirse.',
      nextInquiry: 'Cuando los seis campos se reúnan en un solo libro, ¿qué futuro aparecerá ante nuestros ojos?'
    }
  },
  C03: {
    title: 'Un nuevo ciclo de sueños',
    purpose: 'Unir los estudios básicos y aplicados de los seis campos para culminar los Estudios de Convivencia de Titi.',
    observationMethod: 'Completa las 12 tareas básicas y aplicadas (L01–02, A01–02, S01–02, E01–02, M01–02, C01–02) y reúne 8+ registros.',
    simOnHint: 'Termina los estudios básicos y aplicados de los 6 campos y reúne tus observaciones para cerrar la síntesis.',
    simOffHint: 'Sin depender de la simulación, completar los 12 estudios troncales y 8+ registros desbloquea el cierre.',
    essayTemplate: {
      focus: 'Pasar de la preservación heredada a un Ciclo de Sueños vivo cuidado junto a nuestros compañeros',
      unknown: 'Un libro terminado nunca es una meta final: solo el primer capítulo que recibe sueños aún por nacer.',
      nextInquiry: '¿Qué pequeña pregunta llamará ahora mi atención, y qué paisajes descubriremos juntos?'
    }
  }
});

export const PHENOMENA_ES = Object.freeze({
  lab_starlight: {
    name: 'Brisa de Polvo Estelar',
    desc: 'Respondiendo a un suave fulgor, diminutas motas estelares flotaron por el taller.',
    hint: 'Puede surgir en el Taller Estelar cuando varios compañeros conviven y crece la energía onírica.',
    studyNote: 'Fenómeno en el que la serena compañía dentro del taller se condensa en polvo estelar visible y flotante.'
  },
  lab_harmony: {
    name: 'Resonancia de Caja Musical',
    desc: 'Un canto suave y la antigua caja musical armonizaron, soltando motas de melodía.',
    hint: 'Suele resonar al cuidar compañeros en el Taller Estelar, sobre todo con dones de Canto u Oráculo.',
    studyNote: 'La voz armoniza con la vieja caja musical del taller, llenando la estancia de una calma reconfortante.'
  },
  lab_crystal_glow: {
    name: 'Halo Suave de Gemas',
    desc: 'Los instrumentos arcanos y la bandeja de gemas resonaron tejiendo un halo prismático.',
    hint: 'Puede brillar al despertar o evolucionar, o al reunirse compañeros de Luz y Arcano en el taller.',
    studyNote: 'La resonancia cristalina y la Llave Corazón Mágica hallan equilibrio, dejando un cálido halo rosado y oro.'
  },
  lab_dream_mist: {
    name: 'Resplandor de Ensueño',
    desc: 'Siguiendo la paz de los compañeros, una niebla pastel de luz onírica flotó en la sala.',
    hint: 'Brilla suavemente al descansar o relajarse en el taller junto a compañeros de Oráculo o Luz.',
    studyNote: 'Finas partículas de Yumel se disuelven en el aire tranquilo del taller, volviendo luminoso el silencio.'
  },
  pollen_glimmer: {
    name: 'Destello de Polen Dulce',
    desc: 'Polen dorado y dulce se elevó suavemente desde las flores de azúcar hacia el bosque.',
    hint: 'Puede flotar en el Bosque Dulceestrella al explorar u observar con compañeros de Olfato o Luz.',
    studyNote: 'La vitalidad generadora de las flores de azúcar responde a la presencia de los Toymel esparciendo destellos.'
  },
  starfall: {
    name: 'Lluvia de Destellos',
    desc: 'Pálidos granos de polvo estelar descendieron sin prisa desde el cielo abierto.',
    hint: 'Puede verse en el Bosque Dulceestrella, Mar de Nubes o la Feria con compañeros de Luz, Vuelo u Oráculo.',
    studyNote: 'Partículas altas de Yumel caen como suaves estrellas fugaces nutriendo en silencio los sueños de abajo.'
  },
  cloud_rainbow: {
    name: 'Arcoíris de Algodón',
    desc: 'Un delicado arco de luz de siete colores flotó sobre el mar de nubes.',
    hint: 'Puede trazarse sobre el Mar de Nubes Algodón al explorar con compañeros de Vuelo o Luz.',
    studyNote: 'Las corrientes oníricas del mar de nubes acunan la luz del sol y la modelan en un puente irisado.'
  },
  crystal_resonance: {
    name: 'Resonancia del Pilar Cristal',
    desc: 'Los pilares de cristal de la gruta intercambiaron claras ondas de luz zafiro.',
    hint: 'Puede resonar en la Gruta de Gemas al explorar con compañeros de Luz, Arcano o colecta.',
    studyNote: 'Los recuerdos y el Yumel guardados en los pilares responden a los dones con luz armónica clara y fresca.'
  },
  singing_bubbles: {
    name: 'Burbujas Cantoras',
    desc: 'Burbujas nacaradas subieron a la superficie del lago tintineando con notas musicales.',
    hint: 'Pueden brotar en el Lago Soda de Sirenas al explorar con compañeros de Canto o Nado.',
    studyNote: 'La resonancia del lago se mezcla con voces y brazadas, alzando melodías dentro de burbujas brillantes.'
  },
  moonlight_bloom: {
    name: 'Floración de Luz Lunar',
    desc: 'Las flores lunares de plata se abrieron al unísono soltando un sereno fulgor de memoria.',
    hint: 'Puede florecer en el Jardín Conejo Lunar al explorar con compañeros de Oráculo o Luz.',
    studyNote: 'El Yumel rico en memoria del jardín nocturno responde a la luz suave iluminando pétalos como bendición.'
  },
  dream_carousel: {
    name: 'Vals Estelar del Carrusel',
    desc: 'Cálido polvo estelar giró desde el carrusel y las lámparas antiguas por toda la feria.',
    hint: 'Puede girar en la Feria de Sueños Olvidados al explorar con dones de Arcano, Luz, Canto u Oráculo.',
    studyNote: 'El flujo renovado del Gran Resorte recorre la feria haciendo bailar luces cálidas entre recuerdos.'
  },
  dream_halo: {
    name: 'Halo de Sueños',
    desc: 'Corrientes resonantes de Yumel dibujaron un suave anillo iridiscente en el aire.',
    hint: 'Puede surgir en la Gruta de Gemas, Lago Soda o Jardín Lunar con dones de Oráculo, Luz o Canto.',
    studyNote: 'Donde se cruzan resguardo, resonancia y memoria, se forma en el cielo un anillo luminoso de armonía.'
  }
});

export const ACHIEVEMENTS_ES = Object.freeze({
  ach_01_new_researcher: {
    title: 'Joven Investigador',
    name: 'Albor de nuevo estudio',
    desc: 'Completaste el Arco I «Una nueva mañana en el taller» e iniciaste los estudios avanzados.'
  },
  ach_02_life_observer: {
    title: 'Observador de la Vida',
    name: 'Estudio de Vida e Individualidad',
    desc: 'Completaste las 3 tareas de Vida e Individualidad (L01–L03).'
  },
  ach_03_ability_tuner: {
    title: 'Afinador de Dones Suaves',
    name: 'Estudio de Dones y Resonancia',
    desc: 'Completaste las 3 tareas de Dones y Resonancia (A01–A03).'
  },
  ach_04_bond_keeper: {
    title: 'Guardián de los Lazos',
    name: 'Estudio de Amistad y Convivencia',
    desc: 'Completaste las 3 tareas de Amistad y Convivencia (S01–S03).'
  },
  ach_05_six_dreams_traveler: {
    title: 'Viajero de Seis Sueños',
    name: 'Estudio de Regiones y Ecología',
    desc: 'Completaste las 3 tareas de Regiones y Ecología (E01–E03).'
  },
  ach_06_memory_weaver: {
    title: 'Tejedor de Recuerdos',
    name: 'Estudio de Sueños y Memoria',
    desc: 'Completaste las 3 tareas de Sueños y Memoria (M01–M03).'
  },
  ach_07_circulation_knower: {
    title: 'Custodio del Ciclo Onírico',
    name: 'Estudio del Ciclo de Sueños',
    desc: 'Completaste las 3 tareas del Ciclo de Sueños (C01–C03).'
  },
  ach_08_first_phenomenon: {
    title: 'Primer Destello Mágico',
    name: 'Primer fenómeno mágico observado',
    desc: 'Observaste y registraste tu primera entrada en la Guía de Fenómenos Mágicos.'
  },
  ach_09_phenomenon_observer: {
    title: 'Observador de Magia Viva',
    name: 'Descubridor de prodigios',
    desc: 'Observaste y catalogaste 4 o más fenómenos distintos en la Guía de Fenómenos Mágicos.'
  },
  ach_10_comparative_researcher: {
    title: 'Naturalista Comparativo',
    name: 'Estudio comparativo logrado',
    desc: 'Registraste una observación comparativa entre distintos compañeros, horas o lugares.'
  },
  ach_11_six_regions_record: {
    title: 'Cronista de Seis Regiones',
    name: 'Recorrido por las seis regiones',
    desc: 'Volviste a observar las seis regiones restauradas y completaste «El papel de las seis regiones» (E02).'
  },
  ach_12_memory_researcher: {
    title: 'Estudioso de Recuerdos',
    name: 'Puente entre memoria y estudio',
    desc: 'Completaste «Continuidad de vivencia y memoria» (M02) apoyándote en recuerdos reales.'
  },
  ach_13_dream_naturalist: {
    title: 'Naturalista de los Sueños',
    name: 'Grimorio Toymel completo',
    desc: 'Descubriste y registraste las 32 especies oficiales de Toymel.'
  },
  ach_14_symbiosis_researcher: {
    title: 'Erudito de la Convivencia',
    name: 'Maestría en Estudios de Convivencia',
    desc: 'Completaste las 18 tareas de investigación avanzada en los 6 campos y 3 niveles.'
  },
  ach_15_future_research: {
    title: 'Investigador del Mañana',
    name: 'Hacia sueños aún por nacer',
    desc: 'Completaste el evento culminante «Sueños aún por nacer».'
  }
});
