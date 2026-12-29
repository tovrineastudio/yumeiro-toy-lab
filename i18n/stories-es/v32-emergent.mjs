/* ==========================================================================
   SPANISH STORY LOCALIZATION — VER.3.2 EMERGENT STORY TEMPLATES (36 EVENTS)
   Preserves all {{emergent.*}} and {{focus.*}} dynamic template slots.
   ========================================================================== */

export const STORIES_EMERGENT_ES = {
  // 1-3: Lab Magical Phenomenon (phenomenon:lab)
  em_01_lab_phenomenon_glow: {
    title: '{{emergent.phenomenonName}} en el taller',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Estela de magia'},
      s5: {text: '{{emergent.leadLine}}'},
      s6: {
        title: 'Fenómeno observado · {{emergent.phenomenonName}}',
        text: '{{emergent.summary}} {{emergent.causeLine}}'
      },
      s7: { text: '«{{emergent.toneLine}} Nadie ordenó que ocurriera: es un brillo nacido de forma natural del día a día en nuestro taller.»' }
    }
  },
  em_02_lab_phenomenon_harmony: {
    title: 'Pequeña resonancia de la vida diaria',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Sala en resonancia'},
      s4: {text: '{{emergent.leadLine}}'},
      s5: { text: '{{emergent.causeLine}} La suave presencia de {{emergent.phenomenonName}} colmó cada rincón de la sala.' },
      s6: { text: '«{{emergent.toneLine}} Todos nuestros pequeños momentos diarios se suman en una magia tan tierna.»' }
    }
  },
  em_03_lab_phenomenon_causal: {
    title: 'Un milagro nacido de un pequeño gesto',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Registro de ondas'},
      s5: {text: '{{emergent.causeLine}}'},
      s6: { text: 'Desde ese modesto comienzo, {{emergent.phenomenonName}} floreció en calma dentro del taller.' },
      s7: { text: '«{{emergent.toneLine}} Que hilos inesperados se enlacen así solo puede pasar en un mundo vivo de verdad.»' }
    }
  },

  // 4-6: Region Magical Phenomenon (phenomenon:region)
  em_04_region_phenomenon_wonder: {
    title: '{{emergent.phenomenonName}} sobre {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Notas de campo · {{emergent.placeName}}'},
      s5: {text: '{{emergent.leadLine}}'},
      s6: {
        title: 'Fenómeno regional · {{emergent.phenomenonName}}',
        text: '{{emergent.summary}} {{emergent.causeLine}}'
      },
      s7: { text: '«{{emergent.toneLine}} Parece como si {{emergent.placeName}} mismo hubiera respondido a los pasos que dimos juntos.»' }
    }
  },
  em_05_region_phenomenon_echo: {
    title: 'Resplandor traído desde lejos',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Recuerdo del viaje'},
      s4: { text: 'Incluso tras volver al taller, el recuerdo de {{emergent.phenomenonName}} visto en {{emergent.placeName}} permaneció cálido junto a {{emergent.actorNames}}.' },
      s5: {text: '{{emergent.causeLine}}'},
      s6: { text: '«{{emergent.toneLine}} Cuando cambie la estación, volvamos a visitar aquel lugar.»' }
    }
  },
  em_06_region_phenomenon_archive: {
    title: '{{emergent.phenomenonName}} guardado en las notas',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Observación archivada'},
      s3: {title: 'Nota de fenómeno conservada', text: '{{emergent.summary}}'},
      s4: { text: '«Aunque los detalles pequeños se difuminen con el tiempo, la certeza de haber visto aquella luz en {{emergent.placeName}} sigue aquí.»' }
    }
  },

  // 7-9: Social First Meeting (social:first_meeting)
  em_07_social_first_hello: {
    title: 'Primer saludo entre {{emergent.actorNames}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Primer encuentro'},
      s4: {text: '{{emergent.leadLine}}'},
      s5: {text: '{{emergent.summary}}'},
      s6: { text: '«{{emergent.toneLine}} Observemos con calma qué clase de amistad nace desde hoy.»' }
    }
  },
  em_08_social_first_cautious: {
    title: 'Una presentación suave y sin prisas',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Encuentro tranquilo'},
      s4: { text: 'Sin apresurarse a acercarse, {{emergent.actorNames}} se tomaron su tiempo para sentir la presencia del otro en su primer encuentro.' },
      s5: { text: '«No hay ninguna prisa. Un encuentro que respeta el paso de cada uno es una manera preciosa de empezar.»' }
    }
  },
  em_09_social_first_spark: {
    title: 'Señal de almas afines',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Saludo animado'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: { text: '«{{emergent.toneLine}} Acaban de conocerse y ya comparten un ritmo tan alegre.»' }
    }
  },

  // 10-12: Social Milestone (social:milestone)
  em_10_social_milestone_bond: {
    title: 'Un hito en un lazo creciente',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Hito de amistad'},
      s5: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s6: {text: '{{emergent.causeLine}}'},
      s7: { text: '«{{emergent.toneLine}} Como cultivaron este lazo a su propio ritmo, es tan natural como firme.»' }
    }
  },
  em_11_social_milestone_quiet: {
    title: 'Lado a lado sin decir palabra',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Confianza serena'},
      s4: { text: 'En la calma cómoda entre {{emergent.actorNames}} se notaba que una confianza genuina había echado raíces.' },
      s5: { text: '«{{emergent.toneLine}} Ver florecer amistades cálidas en cada rincón del taller me hace tan feliz.»' }
    }
  },
  em_12_social_milestone_archive: {
    title: 'Siguiendo las huellas de la amistad',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Registro de recuerdos'},
      s3: {title: 'Recuerdo de amistad guardado', text: '{{emergent.summary}}'},
      s4: { text: '«Releer nuestras notas diarias me recuerda que cada lazo aquí brotó de sus verdaderos días compartidos.»' }
    }
  },

  // 13-15: Pet Awakened (pet:awakened)
  em_13_awaken_welcome: {
    title: 'El día que se encendió un latido nuevo',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Registro de despertar'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: { text: '«{{emergent.toneLine}} Me aseguraré de guardar en nuestro álbum el instante exacto en que abriste los ojos.»' }
    }
  },
  em_14_awaken_first_look: {
    title: 'Primera mirada al Taller Estelar',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Nuevo compañero'},
      s4: { text: 'Recién despierto, {{emergent.actorNames}} contempló curioso las ventanas y estantes del taller. Desde aquel instante comenzó una historia totalmente suya.' },
      s5: { text: '«Me pregunto qué cosas favoritas descubrirás aquí. Sin prisa: disfrutemos despacio nuestros días juntos.»' }
    }
  },
  em_15_awaken_quiet_breath: {
    title: 'Recuerdo de un primer parpadeo',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Despertar suave'},
      s4: { text: '{{emergent.summary}} Envuelta en luz serena, una pequeña vida nueva dio su primer respiro.' },
      s5: { text: '«Hasta la quietud del día en que nos conocimos es un tesoro que quiero conservar para siempre.»' }
    }
  },

  // 16-18: Pet Evolved (pet:evolved)
  em_16_evolved_continuity: {
    title: 'Una evolución nacida de días juntos',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Recuerdo de evolución'},
      s5: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s6: { text: '«{{emergent.toneLine}} Aunque tu forma haya florecido, cada recuerdo que recorrimos juntos sigue tejido dentro de ti.»' }
    }
  },
  em_17_evolved_new_stride: {
    title: 'Estrenando un paso nuevo',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Tras crecer'},
      s4: { text: 'Recién evolucionado, {{emergent.actorNames}} dio un paseo tranquilo por el taller probando su nueva forma y brillo, y volvió luego junto a Titi como siempre.' },
      s5: { text: '«Crecer y cambiar no tiene nada de triste: es un futuro luminoso abriéndose ante nuestros ojos.»' }
    }
  },
  em_18_evolved_archive: {
    title: 'Registro de un paso de crecimiento',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Registro de crecimiento'},
      s3: {title: 'Nota de evolución', text: '{{emergent.summary}}'},
      s4: { text: '«Nunca olvidemos cuánto brilló el taller aquel día.»' }
    }
  },

  // 19-21: Pet Fused (pet:fused)
  em_19_fused_new_life: {
    title: 'Una vida nueva nacida de dos sueños',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Nacimiento por Fusión Onírica'},
      s5: { text: '{{emergent.summary}} No como continuación de recuerdos ajenos, un individuo totalmente nuevo ha llegado al Taller Estelar.' },
      s6: { text: '«{{emergent.toneLine}} Desde la primera página en adelante, construyamos recuerdos que te pertenezcan solo a ti.»' }
    }
  },
  em_20_fused_first_wonder: {
    title: 'El taller visto con ojos nuevos',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Primeros pasos'},
      s4: { text: 'Nacido por Fusión Onírica, {{emergent.actorNames}} exploró la ventana soleada y los estantes a un ritmo enteramente propio.' },
      s5: { text: '«No hace falta compararte con nadie. Descubramos todo lo que ama {{focus.name}}, un día a la vez.»' }
    }
  },
  em_21_fused_archive: {
    title: 'Crónica de sueños entrelazados',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Registro de nacimiento'},
      s3: {title: 'Registro de Fusión Onírica', text: '{{emergent.summary}}'},
      s4: { text: '«Anotemos con esmero el milagro de dos sueños distintos armonizando para dar bienvenida a una vida nueva.»' }
    }
  },

  // 22-24: Region First Visit & Restored
  em_22_region_first_step: {
    title: 'El día que entramos en {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: '{{emergent.placeName}} · Primera expedición'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: { text: '«{{emergent.toneLine}} La emoción serena de conocer un paisaje nuevo nunca se apaga de verdad.»' }
    }
  },
  em_23_region_restored_celebration: {
    title: 'Los sueños regresan a {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: '{{emergent.placeName}} · Registro de restauración'},
      s5: {text: '{{emergent.summary}} {{emergent.causeLine}}'},
      s6: { text: '«{{emergent.toneLine}} La luz que encendimos junto a {{emergent.actorNames}} sigue circulando por esa tierra aún hoy.»' }
    }
  },
  em_24_region_restored_afterglow: {
    title: 'Estela de una región restaurada',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Archivo regional'},
      s3: {title: 'Huellas de restauración', text: '{{emergent.summary}}'},
      s4: { text: '«Cada camino de sueños que restauramos uno por uno ahora sostiene al mundo entero.»' }
    }
  },

  // 25-27: Skill Reaction in Region (region:skill_reaction)
  em_25_skill_reaction_harmony: {
    title: 'Instante vivo en {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: '{{emergent.placeName}} · Respuesta ecológica'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: { text: '«{{emergent.toneLine}} Ver el don de un compañero armonizar así con la naturaleza de la región es maravilloso.»' }
    }
  },
  em_26_skill_reaction_causal: {
    title: 'Un cambio despertado por un don',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Nota ecológica'},
      s4: {text: '{{emergent.causeLine}} {{emergent.summary}}'},
      s5: { text: '«Es fascinante cómo cambia el rostro del mundo según qué compañeros caminen a tu lado.»' }
    }
  },
  em_27_skill_reaction_note: {
    title: 'Apuntes sobre viento, luz y dones',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Mesa de estudio'},
      s3: {title: 'Dones y ecología', text: '{{emergent.summary}}'},
      s4: { text: '«Me encantaría volver a pasear por {{emergent.placeName}} junto a toda clase de compañeros distintos.»' }
    }
  },

  // 28-30: Expedition Toy Found & Wildlife Meet
  em_28_toy_found_keepsake: {
    title: 'Un juguete dormido en {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Juguete hallado'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: { text: '«{{emergent.toneLine}} Qué alegría haber encontrado un juguete al que alguien quiso tanto un día.»' }
    }
  },
  em_29_wildlife_meet_gentle: {
    title: 'Encuentro silvestre en {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: '{{emergent.placeName}} · Observación de campo'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: { text: '«{{emergent.toneLine}} Ver a los Toymel silvestres vivir tan libres allá afuera me tranquiliza el corazón.»' }
    }
  },
  em_30_expedition_memory_pair: {
    title: 'Pequeña maravilla traída a casa',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Relatos de viaje'},
      s4: { text: 'Como recordando lo vivido en {{emergent.placeName}}, {{emergent.actorNames}} se mecían alegres ya de vuelta en el taller.' },
      s5: { text: '«Revivir en casa las pequeñas maravillas del camino es una de las mejores partes de viajar.»' }
    }
  },

  // 31-33: Contest Won (contest:won)
  em_31_contest_applause: {
    title: 'Orgullo sereno tras el escenario',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Tarde de celebración'},
      s5: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s6: { text: '«{{emergent.toneLine}} Más que cualquier premio, ver a {{focus.name}} brillar y disfrutar me hace la más feliz.»' }
    }
  },
  em_32_contest_relaxed: {
    title: 'Al cojín favorito tras los aplausos',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Descanso'},
      s4: { text: 'Incluso tras lucirse en el escenario, {{focus.name}} volvió al taller y se derritió de inmediato en su cojín de siempre.' },
      s5: { text: '«¡Estuviste maravilloso hoy! Descansa todo lo que te apetezca.»' }
    }
  },
  em_33_contest_archive: {
    title: 'Página recuerdo de un día brillante',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Álbum de recuerdos'},
      s3: {title: 'Recuerdo de muestra', text: '{{emergent.summary}}'},
      s4: { text: '«Guardemos este momento brillante en el escenario entre nuestros recuerdos más queridos.»' }
    }
  },

  // 34-36: Causal Action Origin & General Chain
  em_34_causal_ripple: {
    title: 'Ondas de un pequeño gesto',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Pequeño comienzo'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '{{emergent.causeLine}}'},
      s6: { text: '«{{emergent.toneLine}} Un solo gesto amable y sencillo alcanza suavemente lo que viene después.»' }
    }
  },
  em_35_causal_chain_story: {
    title: 'Un día tejido en el taller',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Hilo de instantes'},
      s4: { text: '{{emergent.causeLine}} Dentro del taller, una cadena espontánea de pequeños momentos respira con vida propia.' },
      s5: { text: '«Preguntarme qué linda coincidencia florecerá luego me hace esperar el mañana con ilusión.»' }
    }
  },
  em_36_causal_archive_fallback: {
    title: 'Un marcapáginas guardado en el tiempo',
    summary: '{{emergent.summary}}',
    locationLabel: 'Taller Estelar · Crónica viva',
    steps: {
      s1: {label: 'Taller Estelar · Marcapáginas de archivo'},
      s3: {title: 'Registro conservado', text: '{{emergent.summary}}'},
      s4: { text: '«Aunque se desvanezcan los pequeños detalles, conservar una señal real de lo ocurrido nos permite revivir su calidez cuando queramos.»' }
    }
  }
};
