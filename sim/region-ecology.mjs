/* ==========================================================================
   YUMEIRO TOY LAB Ver.3.0.1 — 6-Region Dynamic Ecology, Dream Circulation,
   All 8 Formal Skills × 6 Regions Interaction Engine & Diverse Wildlife
   Fixes YTL-006: couples all 8 formal skills & multi-skill synergies across
   all 6 regions for the full expedition party (never leader-only), diversifies
   wildlife spawns within each area's formal pool, and keeps Ver.2.1 economy
   strictly untouched.
   ========================================================================== */

import { species } from '../data.mjs';
import { ECOLOGY_BOUNDS, SIM_LIMITS } from './simulation-config.mjs';
import { SeededRandom, hashString } from './simulation-clock.mjs';
import {
  getLang,
  locAreaName,
  locSpeciesName,
  locAttr,
  locSkill,
  displayPetName
} from '../i18n/index.mjs';
import { SIM_EN } from '../i18n/sim-en.mjs';
import { SIM_ES } from '../i18n/sim-es.mjs';
import { SIM_PT_BR } from '../i18n/sim-pt-br.mjs';
import { SIM_ZH_TW } from '../i18n/sim-zh-tw.mjs';
import { SIM_KO_KR } from '../i18n/sim-ko-kr.mjs';

const REGION_META_EN = {
  0: {
    signatureLabel: 'Sugarflower Bloom',
    atmosphere: {
      day: 'A sun-dappled forest drifting with sweet pollen',
      evening: 'A sunset woodland where sugarflowers gleam softly',
      night: 'A quiet grove dusted in falling starlight'
    }
  },
  1: {
    signatureLabel: 'Rainbow Clarity',
    atmosphere: {
      day: 'A skyway of cotton clouds and prismatic breezes',
      evening: 'A quiet sea of rose clouds stirred by soft feathers',
      night: 'A cloud sea drifting with nebula-like motes of light'
    }
  },
  2: {
    signatureLabel: 'Crystal Resonance',
    atmosphere: {
      day: 'A quiet cavern pulsing with clear blue crystal light',
      evening: 'A crystalline grotto bathed in violet reflections',
      night: 'Singing crystal pillars echoing softly in the dark'
    }
  },
  3: {
    signatureLabel: 'Shell Harmony',
    atmosphere: {
      day: 'Pearly shallows sparkling under bright sunlight',
      evening: 'A coral-tinted lakeshore shimmering with evening ripples',
      night: 'A moonlit lake where luminous bubbles rise to song'
    }
  },
  4: {
    signatureLabel: 'Moonbloom Radiance',
    atmosphere: {
      day: 'A hush of closed buds slumbering in pale light',
      evening: 'A twilight garden where silver buds begin to unfurl',
      night: 'A silver garden aglow with Moonblooms in full flower'
    }
  },
  5: {
    signatureLabel: 'Dream Illumination',
    atmosphere: {
      day: 'A nostalgic plaza drifting with quiet echoes of joy',
      evening: 'A twilight park where vintage lamps flicker back to life',
      night: 'A star-garlanded carousel turning gently through the night'
    }
  }
};

const REACTION_TEXT_EN = {
  forest_glow: { label: 'Sun-Dappled Sugarlight', text: 'Shaded sugarflowers unfurled in response to the gentle glow, releasing golden pollen.' },
  forest_sniff: { label: 'Sweet Pollen Trail', text: 'Following the sweet scent of konpeito, the party uncovered a hidden bed of blossoms.' },
  forest_sing: { label: 'Gentle Woodland Melody', text: 'Drawn by the soft melody, wild Toymel peeked shyly out from beneath the boughs.' },
  forest_fly: { label: 'Canopy Star-Mote Glide', text: 'Gliding through the high branches shook loose a shower of drifting starlight.' },
  forest_strength: { label: 'Clearing the Blossom Patch', text: 'Gently moving fallen twigs let fresh light reach the tiny sugarflower buds below.' },
  forest_magic: { label: 'Nectar Yumel Ripple', text: 'Softly gathering the sweet ambient Yumel calmed and brightened the forest air.' },
  forest_swim: { label: 'Morning-Dew Brook', text: 'Ripples across the sugar-dew stream sent a cool, refreshing breeze through the grove.' },
  forest_divine: { label: 'Whispers of Old Rings', text: 'Quietly read the gentle dreams resting inside the ancient tree rings.' },
  clouds_fly: { label: 'Updraft Cloud Play', text: 'Riding a warm updraft parted the mist and called forth a soft rainbow arc.' },
  clouds_glow: { label: 'Cloud-Prism Shimmer', text: 'Gentle light refracted through cloud droplets, painting the skyway in seven colors.' },
  clouds_sing: { label: 'Sky-Wind Harmony', text: 'A clear song drifted across the clouds, answered by soft wingbeats in the distance.' },
  clouds_divine: { label: 'Cloud-Drift Divination', text: 'Sensed the distant currents of dreams shifting in the drifting cloud patterns.' },
  clouds_magic: { label: 'Cloud-Spiral Weave', text: 'Wove drifting cloud motes with gentle Yumel, tinting the path with rainbow light.' },
  clouds_sniff: { label: 'Vanilla Mist Trail', text: 'Followed a sweet, vanilla-like breeze to a lush pocket of cloud mist.' },
  clouds_swim: { label: 'Dew-Cloud Swell', text: 'Playful mist droplets thickened the shimmer of the rainbow halo.' },
  clouds_strength: { label: 'Springy Cloud-Path', text: 'Bounced the fluffy cloudbanks into a cozy, easy path for the whole party.' },
  cavern_glow: { label: 'Prism Pillar Reflection', text: 'Warm light bounced from crystal to crystal, filling the cavern with a blue sea of stars.' },
  cavern_magic: { label: 'Gem-Vein Tuning', text: 'Harmonized the Yumel frequencies of the crystal pillars into a clear, ringing chord.' },
  cavern_strength: { label: 'Crystal Chime Alignment', text: 'Carefully steadying a large crystal shard sent a pure bell-like chime echoing through the cave.' },
  cavern_sing: { label: 'Subterranean Echo', text: 'A song echoed among the crystal arches, catching the curiosity of hidden crystal Toymel.' },
  cavern_divine: { label: 'Crystal Memory Reading', text: 'Gently read old fragments of dreams sleeping inside the clear crystal facets.' },
  cavern_sniff: { label: 'Mineral-Dew Scent', text: 'Traced the crisp mineral scent to a pure, glowing vein of crystals.' },
  cavern_swim: { label: 'Cavern Spring Shimmer', text: 'Soft ripples in the underground pool set the crystal reflections dancing.' },
  cavern_fly: { label: 'Stalactite Corridor Glide', text: 'Weaved lightly among the ceiling crystals, stirring loose motes of blue light.' },
  lake_swim: { label: 'Pearl-Bubble Swim', text: 'Glided smoothly through the sparkling soda water, trailing ribbons of pearly bubbles.' },
  lake_sing: { label: 'Singing Shell Duet', text: 'Lakeside shells answered the melody, sending musical bubbles popping to the surface.' },
  lake_magic: { label: 'Soda-Bubble Light Rings', text: 'Infused the rising bubbles with soft Yumel until the water glowed like stained glass.' },
  lake_glow: { label: 'Starlight Beneath the Ripples', text: 'Pearl shells on the lakebed gleamed softly, brightening the clear shallows.' },
  lake_divine: { label: 'Water-Mirror Dreams', text: 'Read gentle memories shimmering across the calm surface of the lake.' },
  lake_fly: { label: 'Skimming the Fizz', text: 'Skimmed lightly above the waves, kicking up a glittering spray of soda mist.' },
  lake_sniff: { label: 'Crisp Soda Spring', text: 'Followed the bright, effervescent scent to a fresh bubbling spring.' },
  lake_strength: { label: 'Coral Cove Arrangement', text: 'Gently shifted smooth stones to shape a sheltered cove where bubbles swirl softly.' },
  moon_divine: { label: 'Moonbloom Awakening Note', text: 'Listening gently to the dreams inside the buds coaxed silver petals open.' },
  moon_glow: { label: 'Silver-Moon Dewlight', text: 'Soft radiance swept across the garden, making every dewdrop shine silver.' },
  moon_sing: { label: 'Moonlit Lullaby Harmony', text: 'A hush of lullaby wrapped the garden, reassuring shy Moonbloom companions.' },
  moon_sniff: { label: 'Night-Fragrant Moondew', text: 'Followed the faint silver fragrance to a cluster of buds ready to bloom.' },
  moon_magic: { label: 'Moonshadow Dew Weave', text: 'Guided moonlit Yumel across the petals, tracing a soft halo above the garden.' },
  moon_fly: { label: 'Silver Pollen Breeze', text: 'Drifted silently above the flowerbeds, scattering shimmering silver pollen.' },
  moon_swim: { label: 'Moon-Spring Ripples', text: 'Rippled the garden spring so clear moonlight shimmered across the flowers.' },
  moon_strength: { label: 'Garden Lantern Reset', text: 'Gently righted a leaning stone lantern, restoring calm along the garden path.' },
  park_magic: { label: 'Vintage Lamp Rekindling', text: 'Warm Yumel flowed through the slumbering carousel circuits, flickering antique bulbs awake.' },
  park_divine: { label: 'Echoes of Forgotten Joy', text: 'Followed nostalgic echoes of laughter, stirring the park’s dream cycle back to life.' },
  park_strength: { label: 'Clockwork Gear Nudge', text: 'A gentle turn of a stalled mainspring sent a comforting rhythmic hum across the plaza.' },
  park_sing: { label: 'Parade Melody Encore', text: 'Old music boxes and garlands answered the cheerful parade tune in unison.' },
  park_glow: { label: 'Star-Arch Illumination', text: 'The plaza’s star garlands caught the glow, sending faint stardust into the night sky.' },
  park_fly: { label: 'Ferris-Wheel Glide', text: 'Circled lightly around the grand arches and gondolas, waking sleepy star-lamps.' },
  park_sniff: { label: 'Sweet Stall Memories', text: 'Caught a nostalgic trace of spun sugar and star-candies lingering in the plaza.' },
  park_swim: { label: 'Stardust Fountain Ripples', text: 'Stirred clear ripples in the quiet fountain basin, filling the square with reflections.' },
  syn_forest_bloom: { label: 'Sugarflower & Starlight Resonance', text: 'Sweet fragrance and gentle light intertwined, making the forest sugarflowers shimmer all at once!' },
  syn_clouds_prism: { label: 'Cloud-Sea Prism Bridge', text: 'Soaring wings and warm radiance crossed paths, arching a vivid rainbow across the cloud sea!' },
  syn_cavern_choir: { label: 'Crystal Pillar Prism Choir', text: 'Light and Yumel tuning resonated together until every crystal pillar sang in shimmering harmony!' },
  syn_lake_aria: { label: 'Mermaid Lake Bubble Waltz', text: 'Graceful swimming and clear song blended, lifting chimes of luminous bubbles across the lake!' },
  syn_moon_bloom: { label: 'Moonbloom Full-Flower Resonance', text: 'Dream Divination and soft light met, unfurling silver Moonblooms across the entire garden!' },
  syn_park_parade: { label: 'Dream Park Stardust Parade', text: 'Arcane lamps and cheerful song echoed together as stardust swirled around the carousel!' },
  syn_park_clockwork: { label: 'Clockwork Light Revival', text: 'A sturdy turn of the gears and warm Yumel brought the vintage rides gently back to motion!' }
};

const REGION_META_ES = {
  0: {
    signatureLabel: 'Floración Dulce',
    atmosphere: {
      day: 'Un bosque de claros soleados donde flota polen dulce',
      evening: 'Un bosquecillo al ocaso donde destellan las flores de azúcar',
      night: 'Una arboleda serena salpicada de polvo estelar'
    }
  },
  1: {
    signatureLabel: 'Claridad del Arcoíris',
    atmosphere: {
      day: 'Un cielo de nubes suaves y brisas prismáticas',
      evening: 'Un mar calmo de nubes rosadas mecido por plumas',
      night: 'Un mar de nubes donde flotan chispas de nebulosa'
    }
  },
  2: {
    signatureLabel: 'Resonancia Cristalina',
    atmosphere: {
      day: 'Una gruta serena que pulsa con luz azul cristalina',
      evening: 'Una caverna de gemas bañada en reflejos violeta',
      night: 'Pilares de cristal cantores resonando en la penumbra'
    }
  },
  3: {
    signatureLabel: 'Armonía de Caracolas',
    atmosphere: {
      day: 'Aguas perladas centelleando bajo el sol',
      evening: 'Orillas color coral brillando con ondas del ocaso',
      night: 'Un lago lunar donde suben burbujas luminosas al cantar'
    }
  },
  4: {
    signatureLabel: 'Resplandor Lunar',
    atmosphere: {
      day: 'Quietud de capullos dormidos bajo una luz pálida',
      evening: 'Jardín del ocaso donde empiezan a abrirse flores de plata',
      night: 'Jardín plateado resplandeciente con Flores de Luna en flor'
    }
  },
  5: {
    signatureLabel: 'Iluminación Onírica',
    atmosphere: {
      day: 'Una plaza nostálgica con suaves ecos de alegría',
      evening: 'Una feria crepuscular donde vuelven a encenderse los faroles',
      night: 'Un carrusel coronado de estrellas girando con calma'
    }
  }
};

const REGION_META_PT_BR = {
  0: {
    signatureLabel: 'Floração Doce',
    atmosphere: {
      day: 'Uma floresta de sol filtrado onde flutua pólen doce',
      evening: 'Um bosque ao entardecer onde flores-de-açúcar cintilam',
      night: 'Um arvoredo sereno polvilhado de poeira estelar'
    }
  },
  1: {
    signatureLabel: 'Clareza do Arco-Íris',
    atmosphere: {
      day: 'Um caminho no céu de nuvens macias e brisas prismáticas',
      evening: 'Um mar calmo de nuvens rosadas embalado por plumas',
      night: 'Um mar de nuvens onde flutuam faíscas de nebulosa'
    }
  },
  2: {
    signatureLabel: 'Ressonância Cristalina',
    atmosphere: {
      day: 'Uma gruta serena pulsando em luz azul cristalina',
      evening: 'Uma caverna de gemas banhada em reflexos violeta',
      night: 'Pilares de cristal cantando baixinho na penumbra'
    }
  },
  3: {
    signatureLabel: 'Harmonia das Conchas',
    atmosphere: {
      day: 'Águas peroladas cintilando sob o sol claro',
      evening: 'Margens cor de coral brilhando com ondas do entardecer',
      night: 'Um lago ao luar onde bolhas luminosas sobem cantando'
    }
  },
  4: {
    signatureLabel: 'Brilho Lunar',
    atmosphere: {
      day: 'Quietude de botões adormecidos sob luz pálida',
      evening: 'Jardim ao crepúsculo onde botões prateados começam a abrir',
      night: 'Jardim prateado reluzindo com Flores-da-Lua em plena flor'
    }
  },
  5: {
    signatureLabel: 'Iluminação Onírica',
    atmosphere: {
      day: 'Uma praça nostálgica com ecos suaves de alegria',
      evening: 'Um parque ao entardecer onde luminárias antigas reacendem',
      night: 'Um carrossel enfeitado de estrelas girando mansinho'
    }
  }
};

const REACTION_TEXT_ES = {
  forest_glow: { label: 'Luz Dulce entre Hojas', text: 'Las flores en sombra se abrieron ante el brillo suave, soltando polen dorado.' },
  forest_sniff: { label: 'Sendero de Polen Dulce', text: 'Siguiendo el aroma dulce, el grupo descubrió un rincón oculto lleno de flores.' },
  forest_sing: { label: 'Melodía Suave del Bosque', text: 'Atraídos por la canción, Toymel silvestres asomaron con timidez entre las ramas.' },
  forest_fly: { label: 'Vuelo entre Copas', text: 'Planear entre las ramas altas desprendió una lluvia suave de destellos.' },
  forest_strength: { label: 'Despeje del Parterre', text: 'Apartar con cuidado las ramas caídas dejó entrar luz fresca a los brotes.' },
  forest_magic: { label: 'Onda de Yumel Dulce', text: 'Reunir el Yumel dulce del aire serenó e iluminó el ambiente del bosque.' },
  forest_swim: { label: 'Arroyo de Rocío', text: 'Las ondas del arroyo dulce enviaron una brisa fresca por la arboleda.' },
  forest_divine: { label: 'Susurros de los Anillos', text: 'Leyeron en calma los dulces sueños dormidos en los troncos antiguos.' },
  clouds_fly: { label: 'Juego en la Corriente', text: 'Remontar una brisa cálida abrió la niebla y evocó un suave arcoíris.' },
  clouds_glow: { label: 'Prisma de Nubes', text: 'La luz suave se reflejó en las gotitas y tiñó el cielo de siete colores.' },
  clouds_sing: { label: 'Armonía del Viento', text: 'Un canto claro viajó por las nubes y obtuvo suaves aleteos como respuesta.' },
  clouds_divine: { label: 'Oráculo entre Nubes', text: 'Sintieron las corrientes lejanas de sueños cambiando en las formas del cielo.' },
  clouds_magic: { label: 'Tejido de Espiral', text: 'Entrelazaron motas de nube con Yumel, pintando el sendero de arcoíris.' },
  clouds_sniff: { label: 'Brisa de Vainilla', text: 'Siguieron una brisa dulce hasta un mullido bolsillo de niebla luminosa.' },
  clouds_swim: { label: 'Oleaje de Rocío', text: 'Las gotitas juguetonas avivaron el destello del halo de arcoíris.' },
  clouds_strength: { label: 'Camino Mullido', text: 'Acomodaron los bancos de nube formando un paso firme y cómodo.' },
  cavern_glow: { label: 'Reflejo de Pilares', text: 'La luz cálida rebotó de cristal en cristal, creando un mar azul de estrellas.' },
  cavern_magic: { label: 'Afinación de Vetas', text: 'Armonizaron el Yumel de los pilares en un acorde límpido y vibrante.' },
  cavern_strength: { label: 'Alineación Sonora', text: 'Enderezar con cuidado un gran cristal hizo resonar una nota de campana.' },
  cavern_sing: { label: 'Eco Subterráneo', text: 'La canción resonó entre los arcos, despertando la curiosidad de Toymel ocultos.' },
  cavern_divine: { label: 'Lectura de Gemas', text: 'Leyeron con delicadeza antiguos fragmentos de sueños en las facetas.' },
  cavern_sniff: { label: 'Aroma Mineral', text: 'Siguieron el fresco aroma mineral hasta una veta pura y brillante.' },
  cavern_swim: { label: 'Destello de Manantial', text: 'Las ondas del estanque subterráneo hicieron danzar los reflejos.' },
  cavern_fly: { label: 'Vuelo entre Estalactitas', text: 'Planearon ágiles por el techo, soltando chispas de luz azul.' },
  lake_swim: { label: 'Nado de Burbujas', text: 'Deslizaron con gracia por el agua chispeante dejando estelas perladas.' },
  lake_sing: { label: 'Dúo de Caracolas', text: 'Las caracolas de la orilla respondieron al canto con burbujas musicales.' },
  lake_magic: { label: 'Aros de Luz Soda', text: 'Llenaron las burbujas de Yumel hasta que el agua brilló como vitral.' },
  lake_glow: { label: 'Estrellas bajo el Agua', text: 'Las conchas perladas del fondo resplandecieron iluminando las aguas claras.' },
  lake_divine: { label: 'Espejo de Sueños', text: 'Leyeron suaves recuerdos reflejados sobre la superficie serena del lago.' },
  lake_fly: { label: 'Rasante sobre la Espuma', text: 'Rozaron las olas levantando un rocío brillante de burbujas.' },
  lake_sniff: { label: 'Manantial Chispeante', text: 'Siguieron el fresco aroma efervescente hasta una fuente burbujeante.' },
  lake_strength: { label: 'Cala de Corales', text: 'Ordenaron piedras lisas creando una cala tranquila donde giran burbujas.' },
  moon_divine: { label: 'Despertar Floral Lunar', text: 'Escuchar los sueños en los capullos animó a abrirse a los pétalos de plata.' },
  moon_glow: { label: 'Rocío Plateado', text: 'Un brillo suave cruzó el jardín haciendo centellear cada gota de rocío.' },
  moon_sing: { label: 'Nana Bajo la Luna', text: 'Una nana serena envolvió el jardín, calmando a los compañeros tímidos.' },
  moon_sniff: { label: 'Perfume Nocturno', text: 'Siguieron la fragancia plateada hasta un racimo de capullos por abrir.' },
  moon_magic: { label: 'Tejido de Sombra Lunar', text: 'Guiaron el Yumel lunar sobre los pétalos trazando un halo suave.' },
  moon_fly: { label: 'Brisa de Polen Plata', text: 'Planearon en silencio sobre los parterres esparciendo polen plateado.' },
  moon_swim: { label: 'Ondas de Fuente Lunar', text: 'Agitaron la fuente haciendo bailar el claro de luna sobre las flores.' },
  moon_strength: { label: 'Farol Enderezado', text: 'Enderezaron con cuidado un farol de piedra devolviendo la calma al sendero.' },
  park_magic: { label: 'Faroles Reavivados', text: 'Yumel cálido recorrió los circuitos del carrusel encendiendo viejas bombillas.' },
  park_divine: { label: 'Ecos de Alegría', text: 'Siguieron ecos nostálgicos de risas, reavivando el pulso onírico del parque.' },
  park_strength: { label: 'Impulso de Engranajes', text: 'Un giro suave a un resorte detenido envió un zumbido rítmico por la plaza.' },
  park_sing: { label: 'Bis del Desfile', text: 'Cajas musicales y guirnaldas respondieron al unísono a la alegre melodía.' },
  park_glow: { label: 'Arco de Estrellas', text: 'Las guirnaldas de la plaza captaron el brillo lanzando polvo estelar al cielo.' },
  park_fly: { label: 'Vuelo por la Noria', text: 'Rodearon los grandes arcos y cabinas despertando farolillos dormidos.' },
  park_sniff: { label: 'Recuerdo de Dulces', text: 'Captaron un rastro nostálgico de algodón de azúcar y caramelos estelares.' },
  park_swim: { label: 'Fuente de Polvo Estelar', text: 'Crearon ondas claras en la fuente llenando la plaza de reflejos.' },
  syn_forest_bloom: { label: 'Resonancia de Flor y Estrella', text: 'El aroma dulce y la luz se entrelazaron haciendo brillar todas las flores del bosque.' },
  syn_clouds_prism: { label: 'Puente Prisma del Cielo', text: 'Alas y luz cálida se cruzaron dibujando un vivo arcoíris sobre las nubes.' },
  syn_cavern_choir: { label: 'Coro de Pilares Cristal', text: 'Luz y afinación resonaron juntas hasta hacer cantar todos los pilares.' },
  syn_lake_aria: { label: 'Vals de Burbujas del Lago', text: 'Nado elegante y canto claro elevaron una sinfonía de burbujas luminosas.' },
  syn_moon_bloom: { label: 'Floración Lunar Plena', text: 'Oráculo y luz suave se unieron abriendo Flores de Luna por todo el jardín.' },
  syn_park_parade: { label: 'Desfile Estelar del Parque', text: 'Faroles arcanos y canto alegre hicieron girar polvo estelar en el carrusel.' },
  syn_park_clockwork: { label: 'Despertar Mecánico de Luz', text: 'Fuerza serena y Yumel cálido devolvieron el movimiento a las atracciones.' }
};

const REACTION_TEXT_PT_BR = {
  forest_glow: { label: 'Luz Doce entre Folhas', text: 'As flores na sombra se abriram diante do brilho suave, soltando pólen dourado.' },
  forest_sniff: { label: 'Trilha de Pólen Doce', text: 'Seguindo o aroma doce, o grupo descobriu um cantinho escondido cheio de flores.' },
  forest_sing: { label: 'Melodia Suave da Mata', text: 'Atraídos pela canção, Toymel silvestres espiaram tímidos por entre os galhos.' },
  forest_fly: { label: 'Voo pelas Copas', text: 'Planar entre os galhos altos soltou uma chuvinha suave de faíscas estelares.' },
  forest_strength: { label: 'Clareira Desimpedida', text: 'Afastar com cuidado os galhos caídos deixou a luz alcançar os botões.' },
  forest_magic: { label: 'Onda de Yumel Doce', text: 'Reunir o Yumel doce no ar acalmou e iluminou o clima da floresta.' },
  forest_swim: { label: 'Riacho de Orvalho', text: 'Ondinhas no riacho doce enviaram uma brisa fresca pelo bosque.' },
  forest_divine: { label: 'Sussurros dos Anéis', text: 'Leram em paz os sonhos suaves adormecidos nos troncos antigos.' },
  clouds_fly: { label: 'Brincadeira na Brisa', text: 'Subir numa corrente morna abriu a névoa e chamou um arco-íris suave.' },
  clouds_glow: { label: 'Prisma das Nuvens', text: 'A luz gentil refletiu nas gotículas e pintou o caminho no céu de sete cores.' },
  clouds_sing: { label: 'Harmonia do Vento', text: 'Um canto claro atravessou as nuvens e ganhou bateres de asas em resposta.' },
  clouds_divine: { label: 'Oráculo das Nuvens', text: 'Sentiram correntes distantes de sonhos mudando nos desenhos do céu.' },
  clouds_magic: { label: 'Trama em Espiral', text: 'Teceram partículas de nuvem com Yumel, tingindo a trilha de arco-íris.' },
  clouds_sniff: { label: 'Brisa de Baunilha', text: 'Seguiram uma brisa adocicada até um bolsão macio de névoa luminosa.' },
  clouds_swim: { label: 'Ondas de Orvalho', text: 'Gotículas brincalhonas intensificaram o brilho do halo de arco-íris.' },
  clouds_strength: { label: 'Caminho Macio', text: 'Ajeitaram os bancos de nuvem formando uma passagem firme e confortável.' },
  cavern_glow: { label: 'Reflexo dos Pilares', text: 'A luz quente ricocheteou de cristal em cristal, criando um mar azul de estrelas.' },
  cavern_magic: { label: 'Afinação dos Veios', text: 'Harmonizaram o Yumel dos pilares em um acorde claro e vibrante.' },
  cavern_strength: { label: 'Alinhamento Sonoro', text: 'Firmar com cuidado um grande cristal fez ecoar uma nota pura de sino.' },
  cavern_sing: { label: 'Eco Subterrâneo', text: 'A canção ecoou pelos arcos, despertando a curiosidade de Toymel escondidos.' },
  cavern_divine: { label: 'Leitura das Gemas', text: 'Leram com delicadeza antigos fragmentos de sonhos nas facetas.' },
  cavern_sniff: { label: 'Aroma Mineral', text: 'Seguiram o perfume mineral fresco até um veio puro e reluzente.' },
  cavern_swim: { label: 'Brilho da Nascente', text: 'Ondinhas no lago subterrâneo fizeram dançar os reflexos dos cristais.' },
  cavern_fly: { label: 'Voo entre Estalactites', text: 'Planaram leves pelo teto, soltando faíscas de luz azul.' },
  lake_swim: { label: 'Nado de Bolhas', text: 'Deslizaram leves pela água borbulhante deixando trilhas peroladas.' },
  lake_sing: { label: 'Dueto das Conchas', text: 'As conchas da margem responderam à canção com bolhas musicais.' },
  lake_magic: { label: 'Anéis de Luz Soda', text: 'Encheram as bolhas de Yumel até a água brilhar como vitral.' },
  lake_glow: { label: 'Estrelas sob as Ondas', text: 'Conchas peroladas no fundo cintilaram iluminando as águas rasas.' },
  lake_divine: { label: 'Espelho de Sonhos', text: 'Leram lembranças suaves cintilando na superfície calma do lago.' },
  lake_fly: { label: 'Rasante na Espuma', text: 'Roçaram as ondas levantando uma névoa cintilante de bolhinhas.' },
  lake_sniff: { label: 'Nascente Borbulhante', text: 'Seguiram o aroma fresco efervescente até uma fonte viva de bolhas.' },
  lake_strength: { label: 'Enseada de Corais', text: 'Ajeitaram pedras lisas moldando uma enseada calma onde bolhas giram.' },
  moon_divine: { label: 'Despertar da Flor-da-Lua', text: 'Ouvir os sonhos nos botões incentivou as pétalas prateadas a abrir.' },
  moon_glow: { label: 'Orvalho Prateado', text: 'Um brilho suave percorreu o jardim fazendo cada gotinha reluzir prata.' },
  moon_sing: { label: 'Canção ao Luar', text: 'Uma canção de ninar envolveu o jardim, tranquilizando companheiros tímidos.' },
  moon_sniff: { label: 'Perfume Noturno', text: 'Seguiram o perfume prateado até um ramo de botões prestes a florescer.' },
  moon_magic: { label: 'Trama de Sombra Lunar', text: 'Guiaram o Yumel lunar sobre as pétalas desenhando um halo suave.' },
  moon_fly: { label: 'Brisa de Pólen Prata', text: 'Planaram sem ruído sobre os canteiros espalhando pólen prateado.' },
  moon_swim: { label: 'Ondas da Fonte Lunar', text: 'Agitaram a fonte fazendo o luar dançar sobre as flores.' },
  moon_strength: { label: 'Lanterna Alinhada', text: 'Endireitaram com carinho uma lanterna de pedra devolvendo calma à trilha.' },
  park_magic: { label: 'Luminárias Reacesas', text: 'Yumel quentinho percorreu os circuitos do carrossel acendendo lâmpadas antigas.' },
  park_divine: { label: 'Ecos de Alegria', text: 'Seguiram ecos nostálgicos de risos, despertando o pulso onírico do parque.' },
  park_strength: { label: 'Impulso das Engrenagens', text: 'Um giro suave numa mola parada espalhou um zumbido ritmado pela praça.' },
  park_sing: { label: 'Bis do Desfile', text: 'Caixinhas de música e guirlandas responderam juntas à melodia alegre.' },
  park_glow: { label: 'Arco de Estrelas', text: 'As guirlandas da praça captaram o brilho soltando poeira estelar ao céu.' },
  park_fly: { label: 'Voo pela Roda-Gigante', text: 'Contornaram os grandes arcos e cabines despertando luminárias adormecidas.' },
  park_sniff: { label: 'Memória de Doces', text: 'Sentiram um traço nostálgico de algodão-doce e balas estelares.' },
  park_swim: { label: 'Fonte de Poeira Estelar', text: 'Criaram ondinhas claras na fonte enchendo a praça de reflexos.' },
  syn_forest_bloom: { label: 'Ressonância de Flor e Estrela', text: 'Aroma doce e luz suave se entrelaçaram fazendo todas as flores brilharem.' },
  syn_clouds_prism: { label: 'Ponte Prisma do Céu', text: 'Asas e luz cálida se cruzaram desenhando um arco-íris vivo sobre as nuvens.' },
  syn_cavern_choir: { label: 'Coro dos Pilares Cristal', text: 'Luz e afinação ressoaram juntas até todos os pilares cantarem em harmonia.' },
  syn_lake_aria: { label: 'Valsa das Bolhas do Lago', text: 'Nado gracioso e canto claro ergueram uma sinfonia de bolhas luminosas.' },
  syn_moon_bloom: { label: 'Floração Lunar Plena', text: 'Oráculo e luz suave se encontraram abrindo Flores-da-Lua por todo o jardim.' },
  syn_park_parade: { label: 'Desfile Estelar do Parque', text: 'Luminárias arcanas e canto alegre fizeram poeira estelar girar no carrossel.' },
  syn_park_clockwork: { label: 'Despertar Mecânico de Luz', text: 'Força serena e Yumel cálido devolveram movimento suave às atrações.' }
};

const REGION_META_ZH_TW = {
  0: {
    signatureLabel: '砂糖花開花度',
    atmosphere: {
      day: '樹影斑駁、飄散著香甜花粉的森林',
      evening: '暮色中砂糖花微微閃耀的林間',
      night: '星屑輕輕灑落花瓣的靜謐森林'
    }
  },
  1: {
    signatureLabel: '彩虹明亮度',
    atmosphere: {
      day: '綿雲與七彩微風流淌的空中之路',
      evening: '茜色雲層間羽絨飛舞的靜謐雲海',
      night: '如星雲般飄浮著微光粒子的雲海'
    }
  },
  2: {
    signatureLabel: '結晶共鳴度',
    atmosphere: {
      day: '澄澈藍晶靜靜脈動的地底洞窟',
      evening: '紫羅蘭色折射光流轉的結晶洞穴',
      night: '寶石結晶柱如歌唱般共鳴的洞窟'
    }
  },
  3: {
    signatureLabel: '歌唱貝殼迴響',
    atmosphere: {
      day: '珍珠色氣泡在陽光下閃耀的淺灘',
      evening: '湖面隨晚霞漾起淡珊瑚色波紋的湖畔',
      night: '氣泡隨著歌聲閃閃發亮的月夜湖泊'
    }
  },
  4: {
    signatureLabel: '月光花開花度',
    atmosphere: {
      day: '花苞輕闔、在淡光中靜靜沉睡的花園',
      evening: '銀色花苞悄悄綻放的薄暮花園',
      night: '月光花盛開閃耀的銀白世界'
    }
  },
  5: {
    signatureLabel: '夢之燈火循環',
    atmosphere: {
      day: '飄盪著溫和歡樂殘響的懷舊廣場',
      evening: '古老燈飾逐一重新亮起的黃昏遊樂園',
      night: '星飾與旋轉木馬流轉夢境的夜色遊樂園'
    }
  }
};

const REACTION_TEXT_ZH_TW = {
  forest_glow: { label: '樹影間的砂糖微光', text: '林蔭下的砂糖花回應溫柔的光芒悄悄綻放，金色的花粉隨風飄舞。' },
  forest_sniff: { label: '香甜花粉的指引', text: '循著森林中飄散的金平糖甜香，發現了一處隱密的花叢。' },
  forest_sing: { label: '林間小徑的溫柔旋律', text: '受到輕柔歌聲吸引，躲在樹蔭下的野生托伊梅爾悄悄探出頭來。' },
  forest_fly: { label: '樹冠星粒滑翔', text: '輕盈地掠過高枝，將停留在樹梢上的星光微粒灑落森林。' },
  forest_strength: { label: '整理花圃小徑', text: '溫柔地挪開散落的枯枝，讓陽光重新照進底下的小小砂糖花苞。' },
  forest_magic: { label: '花蜜夢露微瀾', text: '輕輕匯聚空氣中甜美的夢露，讓森林的氣息變得更加祥和明亮。' },
  forest_swim: { label: '朝露小溪漫遊', text: '在凝聚砂糖露的小溪漾起波紋，為林間帶來陣陣清涼微風。' },
  forest_divine: { label: '古樹年輪的低語', text: '靜靜傾聽並解讀了沉睡在古老年輪裡的溫柔夢境。' },
  clouds_fly: { label: '綿雲氣流嬉戲', text: '乘著溫暖的上升氣流穿梭雲層，喚出一道柔和的彩虹弧光。' },
  clouds_glow: { label: '雲間稜鏡微光', text: '柔和光芒穿透雲滴折射，將空中之路染成七彩斑斕。' },
  clouds_sing: { label: '空風和聲', text: '清澈的歌聲飄過雲海，遠方綿雲中傳來輕巧的振翅聲回應。' },
  clouds_divine: { label: '雲紋夢占', text: '從流動的雲朵形狀中，感受到了天際彼端夢之潮流的脈動。' },
  clouds_magic: { label: '綿雲漩渦編織', text: '以溫柔夢露編織蓬鬆的雲粒，為腳下雲徑添上彩虹光澤。' },
  clouds_sniff: { label: '香草雲霧尋蹤', text: '循著宛如香草般香甜的雲霧微風，找到了豐沛的雲霧層。' },
  clouds_swim: { label: '露珠雲湧', text: '在飄浮的雲霧水珠間嬉戲，讓彩虹光環更加澄澈濃郁。' },
  clouds_strength: { label: '蓬鬆雲道整理', text: '活力滿滿地踩實彈潤的綿雲，為夥伴們整出好走的雲間小路。' },
  cavern_glow: { label: '結晶柱多重折射', text: '柔和光芒在寶石柱間層層反射，洞窟深處映出一片藍色星海。' },
  cavern_magic: { label: '寶石脈夢露調律', text: '輕輕調和結晶彼此的夢露波長，奏出清澈共鳴的波動。' },
  cavern_strength: { label: '水晶清音校準', text: '細心扶正大型結晶碎片，洞窟內迴盪起如鐘聲般清透的鳴響。' },
  cavern_sing: { label: '地底結晶迴音', text: '歌聲在結晶拱頂間迴盪，吸引了潛藏深處的寶石托伊梅爾。' },
  cavern_divine: { label: '結晶記憶解讀', text: '溫柔地讀懂了封印在澄澈結晶切面裡的古老夢之片段。' },
  cavern_sniff: { label: '礦露氣息尋蹤', text: '循著清涼澄淨的礦石氣息，找到了一道純淨發光的結晶脈。' },
  cavern_swim: { label: '地底泉影微瀾', text: '輕觸洞窟清澈的地下泉水，讓結晶倒影隨波光搖曳起舞。' },
  cavern_fly: { label: '鐘乳結晶迴廊滑翔', text: '輕巧穿梭在洞頂結晶群之間，搖落點點藍色微光粒子。' },
  lake_swim: { label: '珍珠氣泡輕泳', text: '優雅地穿梭於清澈的汽水湖中，帶起成串珍珠色的氣泡絲帶。' },
  lake_sing: { label: '歌唱貝殼二重奏', text: '湖畔的貝殼隨著歌聲齊鳴，如音符般的氣泡紛紛升上水面。' },
  lake_magic: { label: '汽水泡光環', text: '將柔和夢露注入上升的氣泡，讓湖面閃耀如彩繪玻璃般璀璨。' },
  lake_glow: { label: '波光下的星影', text: '湖底的珍珠貝被溫柔光芒映照，讓澄澈淺灘泛起微光。' },
  lake_divine: { label: '水鏡映夢', text: '從平靜水鏡上浮現的夢境波紋中，感受到沉睡湖底的溫柔記憶。' },
  lake_fly: { label: '掠水汽泡滑翔', text: '貼近水面輕盈掠過，揚起閃亮清爽的汽水微霧。' },
  lake_sniff: { label: '清爽汽水湧泉', text: '循著清新跳躍的汽水香氣，發現了一處生機勃勃的湧泉點。' },
  lake_strength: { label: '珊瑚小灣整備', text: '輕輕排列淺灘圓石，整理出一處氣泡舒緩流轉的小海灣。' },
  moon_divine: { label: '月光花記憶綻放', text: '靜靜貼近花苞中的夢境記憶，引領銀色花瓣緩緩舒展。' },
  moon_glow: { label: '銀月花露微光', text: '柔和光輝灑滿花園，讓每一滴花露都綻放出銀色光彩。' },
  moon_sing: { label: '月夜搖籃和聲', text: '靜謐的搖籃曲輕柔包覆花園，讓害羞的月兔夥伴安心靠近。' },
  moon_sniff: { label: '夜香月露尋芳', text: '循著月光花淡淡的銀色馨香，找到了即將滿開的花叢。' },
  moon_magic: { label: '月影露華編織', text: '引導花瓣上的月光夢露緩緩流轉，在花園上空勾勒出柔和光環。' },
  moon_fly: { label: '銀粉夜風輕舞', text: '無聲地飛掠花田上方，將閃耀的銀色花粉輕輕播撒開來。' },
  moon_swim: { label: '月映泉波', text: '在花園的賞月小泉漾起漣漪，將澄澈月色倒映於群花之間。' },
  moon_strength: { label: '花壇石燈扶正', text: '溫柔地扶正略微傾斜的小石燈籠，讓花園小徑恢復寧靜整齊。' },
  park_magic: { label: '復古燈飾重燃', text: '溫暖夢露流過沉睡的旋轉木馬迴路，古老燈泡逐一閃爍甦醒。' },
  park_divine: { label: '遺忘歡樂的殘響', text: '循著懷舊的笑聲殘響，重新喚醒了遊樂園裡的夢之循環。' },
  park_strength: { label: '發條齒輪輕推', text: '溫柔轉動停滯的發條齒輪，廣場響起令人安心的規律運轉聲。' },
  park_sing: { label: '遊行旋律安可', text: '古老音樂盒與星飾花環齊聲呼應，奏起歡快的遊行樂曲。' },
  park_glow: { label: '星辰拱門點燈', text: '廣場的星飾花環承接微光，向夜空灑出細碎的星塵光輝。' },
  park_fly: { label: '摩天輪滑翔巡禮', text: '輕盈繞過巨大的拱門與車廂，喚醒了沉睡的星星提燈。' },
  park_sniff: { label: '甜點攤位的記憶', text: '捕捉到廣場間殘留的棉花糖與星星糖懷舊甜香。' },
  park_swim: { label: '星塵噴泉波紋', text: '在靜謐的噴泉池中激起清澈漣漪，讓廣場盈滿閃耀倒影。' },
  syn_forest_bloom: { label: '砂糖花與星光共鳴', text: '香甜花香與溫柔光芒交織，整片森林的砂糖花一齊閃耀綻放！' },
  syn_clouds_prism: { label: '雲海稜鏡之橋', text: '飛翔的羽翼與溫暖光輝交會，在雲海上空架起鮮明絢麗的彩虹！' },
  syn_cavern_choir: { label: '結晶柱稜鏡合唱', text: '光芒與夢露調律彼此共鳴，整座洞窟的結晶柱齊聲奏出澄澈和聲！' },
  syn_lake_aria: { label: '人魚湖氣泡圓舞曲', text: '優雅泳姿與清澈歌聲融合，點點發光氣泡如樂音般飛舞全湖！' },
  syn_moon_bloom: { label: '月光花滿開共鳴', text: '夢占與柔和光芒交會，銀白色的月光花在整座花園盛大綻放！' },
  syn_park_parade: { label: '夢境遊樂園星塵遊行', text: '魔導燈飾與歡快歌聲相互呼應，星塵環繞旋轉木馬翩然起舞！' },
  syn_park_clockwork: { label: '發條光輝重啟', text: '沉穩的推力與溫暖夢露交融，讓懷舊遊樂設施再度輕柔轉動！' }
};

const REGION_META_KO_KR = {
  0: {
    signatureLabel: '설탕꽃 개화도',
    atmosphere: {
      day: '나뭇잎 사이 햇살과 달콤한 꽃가루가 흩날리는 숲',
      evening: '노을빛 속에 설탕꽃이 은은히 반짝이는 숲길',
      night: '꽃잎 위로 별가루가 살며시 내려앉는 고요한 숲'
    }
  },
  1: {
    signatureLabel: '무지개 선명도',
    atmosphere: {
      day: '솜구름과 무지갯빛 산들바람이 흐르는 하늘길',
      evening: '노을빛 구름 사이로 부드러운 깃털이 춤추는 운해',
      night: '성운처럼 잔잔한 빛 알갱이가 떠다니는 밤의 운해'
    }
  },
  2: {
    signatureLabel: '결정 공명도',
    atmosphere: {
      day: '맑은 푸른 결정이 고요히 맥동하는 지하 동굴',
      evening: '보랏빛 굴절광이 벽면을 물들이는 결정 동굴',
      night: '보석 기둥들이 노래하듯 공명하는 밤의 동굴'
    }
  },
  3: {
    signatureLabel: '노래하는 조개의 울림',
    atmosphere: {
      day: '진줏빛 거품이 햇살에 반짝이는 맑은 여울',
      evening: '노을을 머금은 산호빛 물결이 잔잔히 일렁이는 호숫가',
      night: '노랫소리에 맞춰 빛나는 거품이 떠오르는 달밤의 호수'
    }
  },
  4: {
    signatureLabel: '월광화 개화도',
    atmosphere: {
      day: '꽃봉오리를 닫고 옅은 빛 속에 고요히 잠든 화원',
      evening: '은빛 꽃봉오리가 하나둘 피어나기 시작하는 황혼의 화원',
      night: '월광화가 만개해 눈부시게 빛나는 은빛 화원'
    }
  },
  5: {
    signatureLabel: '꿈의 등불 순환',
    atmosphere: {
      day: '그리운 기쁨의 잔향이 잔잔히 흐르는 옛 광장',
      evening: '오래된 전구들이 하나둘 다시 켜지는 황혼의 유원지',
      night: '별 장식과 회전목마가 꿈을 돌리는 밤의 유원지'
    }
  }
};

const REACTION_TEXT_KO_KR = {
  forest_glow: { label: '나뭇잎 사이 설탕 등불', text: '그늘 속 설탕꽃이 부드러운 빛에 화답해 피어나며 황금빛 꽃가루가 흩날렸다.' },
  forest_sniff: { label: '달콤한 꽃가루 길잡이', text: '숲에 흐르는 달콤한 별사탕 향기를 따라가 숨겨진 꽃밭을 발견했다.' },
  forest_sing: { label: '숲속 오솔길의 부드러운 선율', text: '다정한 노랫소리에 이끌려 수풀 그늘에 숨어 있던 야생 토이멜들이 살며시 고개를 내밀었다.' },
  forest_fly: { label: '나뭇가지 위 별빛 활공', text: '높은 나뭇가지 사이를 가볍게 날아오르자 가지 끝에 맺혀 있던 별빛 알갱이가 숲으로 쏟아졌다.' },
  forest_strength: { label: '꽃밭 오솔길 정돈', text: '떨어진 잔가지를 조심스레 치워 주자 아래에 숨어 있던 작은 설탕꽃 봉오리에 햇살이 닿았다.' },
  forest_magic: { label: '꽃꿀 유멜의 잔물결', text: '공기 중에 감도는 달콤한 유멜을 부드럽게 모아 숲의 기운을 평온하고 환하게 가다듬었다.' },
  forest_swim: { label: '아침 이슬 시냇물 나들이', text: '설탕 이슬이 고인 시냇물에 물결을 일으키자 숲 전체에 상쾌하고 시원한 바람이 퍼졌다.' },
  forest_divine: { label: '고목 나이테의 속삭임', text: '오래된 나무의 나이테 속에 잠든 다정한 꿈의 기운을 고요히 읽어 냈다.' },
  clouds_fly: { label: '솜구름 기류 놀이', text: '따뜻한 상승기류를 타고 구름 사이를 가르자 부드러운 무지개 호가 떠올랐다.' },
  clouds_glow: { label: '구름 사이 프리즘 광채', text: '부드러운 빛이 구름 물방울을 통과해 굴절되며 하늘길을 일곱 빛깔로 물들였다.' },
  clouds_sing: { label: '하늘바람 화음', text: '맑은 노랫소리가 운해 너머로 퍼지자 저 멀리 구름 속에서 가벼운 날갯짓 소리가 화답했다.' },
  clouds_divine: { label: '구름 무늬 꿈점', text: '흘러가는 구름의 결 속에서 하늘 너머 꿈의 조류가 움직이는 기운을 읽어 냈다.' },
  clouds_magic: { label: '솜구름 소용돌이 엮기', text: '포근한 구름 알갱이를 부드러운 유멜로 엮어 발밑 구름길에 무지갯빛 광택을 입혔다.' },
  clouds_sniff: { label: '바닐라 구름안개 추적', text: '바닐라처럼 달콤한 바람을 따라가 포근하고 풍부한 구름안개 층을 찾아냈다.' },
  clouds_swim: { label: '이슬구름 물결', text: '떠다니는 구름 물방울 사이를 유영하자 무지개 광륜이 한층 맑고 선명해졌다.' },
  clouds_strength: { label: '폭신한 구름길 다지기', text: '탄력 있는 솜구름을 힘차게 다져 동료들이 걷기 좋은 포근한 하늘길을 만들었다.' },
  cavern_glow: { label: '결정 기둥 다중 반사', text: '따뜻한 빛이 보석 기둥 사이를 거듭 반사하며 동굴 안을 푸른 별바다로 채웠다.' },
  cavern_magic: { label: '보석맥 유멜 조율', text: '결정 기둥들의 유멜 파장을 조화롭게 맞추자 맑고 청아한 화음이 울려 퍼졌다.' },
  cavern_strength: { label: '수정 종소리 정렬', text: '커다란 결정 조각을 조심스레 바로 세우자 동굴 전체에 종소리 같은 맑은 울림이 퍼졌다.' },
  cavern_sing: { label: '지하 결정 메아리', text: '노랫소리가 결정 아치 사이로 울려 퍼지자 숨어 있던 보석 토이멜들이 호기심을 보였다.' },
  cavern_divine: { label: '결정 기억 해독', text: '투명한 결정 단면에 깃든 옛 꿈의 조각들을 조심스레 읽어 냈다.' },
  cavern_sniff: { label: '광석 이슬 향기 추적', text: '청량하고 맑은 광석 향기를 따라 순수하게 빛나는 결정맥을 찾아냈다.' },
  cavern_swim: { label: '지하 샘물 반사 물결', text: '동굴의 맑은 지하 샘에 잔물결을 일으키자 결정의 반사광이 춤추듯 일렁였다.' },
  cavern_fly: { label: '종유석 회랑 활공', text: '천장의 결정 사이를 가볍게 누비며 푸른빛 알갱이를 살며시 흩뿌렸다.' },
  lake_swim: { label: '진주 거품 유영', text: '맑고 청량한 소다 호수를 우아하게 가르며 진줏빛 거품 리본을 수놓았다.' },
  lake_sing: { label: '노래하는 조개 이중창', text: '호숫가 조개들이 선율에 맞춰 화답하며 음표 같은 거품들이 수면 위로 떠올랐다.' },
  lake_magic: { label: '소다 거품 빛고리', text: '떠오르는 거품에 부드러운 유멜을 불어넣자 호수가 스테인드글라스처럼 영롱하게 빛났다.' },
  lake_glow: { label: '물결 아래 별빛', text: '호수 바닥의 진주조개가 은은한 빛을 머금어 맑은 여울을 환하게 비추었다.' },
  lake_divine: { label: '물거울에 비친 꿈', text: '잔잔한 호수 수면에 어린 꿈의 파문에서 호수에 잠든 다정한 기억을 읽어 냈다.' },
  lake_fly: { label: '탄산 물보라 활공', text: '수면 가까이 가볍게 스쳐 지나가며 반짝이고 상쾌한 소다 안개를 일으켰다.' },
  lake_sniff: { label: '청량한 소다 용천', text: '톡 쏘는 상쾌한 소다 향기를 따라 생기 넘치는 용천을 발견했다.' },
  lake_strength: { label: '산호 작은 만 정돈', text: '매끄러운 돌을 조심스레 정돈해 거품이 부드럽게 맴도는 아늑한 만을 만들었다.' },
  moon_divine: { label: '월광화 기억 개화', text: '꽃봉오리 속에 깃든 꿈의 기억에 귀 기울이자 은빛 꽃잎이 천천히 열렸다.' },
  moon_glow: { label: '은월 이슬빛', text: '부드러운 광채가 화원을 감싸자 풀잎의 이슬방울마다 은빛으로 반짝였다.' },
  moon_sing: { label: '달밤 자장가 화음', text: '고요한 자장가가 화원을 감싸 안아 수줍음 많은 월광화 동료들을 안심시켰다.' },
  moon_sniff: { label: '밤향기 월로 탐색', text: '은은한 은빛 꽃향기를 따라 막 피어나려는 꽃봉오리 군락을 찾아냈다.' },
  moon_magic: { label: '달그림자 이슬 엮기', text: '꽃잎 위 달빛 유멜을 부드럽게 이끌어 화원 위로 온화한 빛고리를 그렸다.' },
  moon_fly: { label: '은빛 꽃가루 밤바람', text: '화단 위를 소리 없이 날아오르며 영롱한 은빛 꽃가루를 사방에 흩뿌렸다.' },
  moon_swim: { label: '달빛 샘물 잔물결', text: '화원의 샘물에 잔물결을 일으켜 맑은 달빛이 꽃들 사이로 일렁이게 했다.' },
  moon_strength: { label: '화단 석등 바로 세우기', text: '살짝 기울어진 작은 석등을 정성껏 바로 세워 화원 길에 평온을 되찾았다.' },
  park_magic: { label: '옛 등불 재점화', text: '따뜻한 유멜이 잠든 회전목마 회로로 흘러들어 오래된 전구들이 하나둘 깨어났다.' },
  park_divine: { label: '잊혀진 기쁨의 잔향', text: '그리운 웃음소리의 잔향을 따라가며 유원지의 꿈 순환을 다시 일깨웠다.' },
  park_strength: { label: '태엽 톱니바퀴 밀어 주기', text: '멈춰 있던 태엽을 조심스레 돌려 주자 광장에 마음을 놓이게 하는 규칙적인 울림이 퍼졌다.' },
  park_sing: { label: '퍼레이드 선율 앙코르', text: '오래된 오르골과 별 장식이 경쾌한 퍼레이드 선율에 일제히 화답했다.' },
  park_glow: { label: '별 아치 점등', text: '광장의 별 장식이 빛을 머금어 밤하늘을 향해 잔잔한 별가루를 흩뿌렸다.' },
  park_fly: { label: '대관람차 활공 순례', text: '커다란 아치와 곤돌라 주위를 가볍게 선회하며 잠든 별 등불을 깨웠다.' },
  park_sniff: { label: '과자 가판대의 기억', text: '광장에 남아 있던 솜사탕과 별사탕의 그리운 달콤한 향기를 포착했다.' },
  park_swim: { label: '별가루 분수 물결', text: '고요한 분수대에 맑은 물결을 일으켜 광장을 반짝이는 빛 반사로 채웠다.' },
  syn_forest_bloom: { label: '설탕꽃과 별빛 공명', text: '달콤한 꽃향기와 부드러운 빛이 어우러져 숲 전체의 설탕꽃이 일제히 반짝이며 피어났다!' },
  syn_clouds_prism: { label: '운해 프리즘 다리', text: '비상하는 날개와 따뜻한 광채가 교차하며 운해 위로 선명한 무지개 다리가 걸렸다!' },
  syn_cavern_choir: { label: '결정 기둥 프리즘 합창', text: '빛과 유멜 조율이 함께 공명하자 동굴의 모든 결정 기둥이 맑은 화음으로 노래하기 시작했다!' },
  syn_lake_aria: { label: '인어 호수 거품 왈츠', text: '우아한 유영과 맑은 노래가 어우러져 빛나는 거품들이 악보처럼 호수 위로 날아올랐다!' },
  syn_moon_bloom: { label: '월광화 만개 공명', text: '꿈점과 부드러운 빛이 만나 화원 가득 은빛 월광화가 성대하게 피어났다!' },
  syn_park_parade: { label: '꿈의 유원지 별가루 퍼레이드', text: '마법 등불과 경쾌한 노랫소리가 어우러져 회전목마 주위로 별가루가 춤추듯 맴돌았다!' },
  syn_park_clockwork: { label: '태엽 광채 재가동', text: '든든한 힘과 따뜻한 유멜이 어우러져 그리운 놀이기구들이 다시 부드럽게 움직이기 시작했다!' }
};

const clampEco = (v) => Math.round(Math.min(ECOLOGY_BOUNDS.max, Math.max(ECOLOGY_BOUNDS.min, Number(v) || 0)) * 10) / 10;

/**
 * 6 Formal Regions: unique ecological signatures, dream circulation links,
 * and lore-faithful wild Toimel rosters (strictly non-capturable).
 */
export const REGION_PROFILES = [
  {
    id: 0,
    key: 'forest',
    name: 'こんぺいとうの森',
    links: [1],
    signatureKey: 'sugarBloom',
    signatureLabel: '砂糖花の開花度',
    base: { dreamEnergy: 46, magicActivity: 42, envStability: 48, resourceVitality: 52, wildlifeActivity: 50, phenomenonTendency: 44, signature: 42 },
    restoredTarget: { dreamEnergy: 84, magicActivity: 80, envStability: 88, resourceVitality: 84, wildlifeActivity: 82, phenomenonTendency: 78, signature: 88 },
    wildlifePool: ['cot', 'mia', 'ber', 'por'],
    preferredPhase: 0,
    atmosphere: { day: '木漏れ日と甘い花粉が揺れる森', evening: '夕焼けに砂糖花がきらめく森', night: '星屑が花びらに降りそそぐ森' },
    phenomena: ['pollen_glimmer', 'starfall'],
    roamZone: { minX: 110, maxX: 520, minY: 165, maxY: 365 },
  },
  {
    id: 1,
    key: 'clouds',
    name: 'マシュマロ雲海',
    links: [0, 2],
    signatureKey: 'rainbowClarity',
    signatureLabel: '虹の輝き',
    base: { dreamEnergy: 44, magicActivity: 46, envStability: 42, resourceVitality: 48, wildlifeActivity: 48, phenomenonTendency: 50, signature: 34 },
    restoredTarget: { dreamEnergy: 86, magicActivity: 84, envStability: 86, resourceVitality: 82, wildlifeActivity: 84, phenomenonTendency: 82, signature: 90 },
    wildlifePool: ['vel', 'arc', 'pap', 'coro'],
    preferredPhase: 0,
    atmosphere: { day: '綿雲と虹色の風が流れる空の道', evening: '茜雲に羽根が舞う静かな雲海', night: '星雲のように光粒が漂う雲海' },
    phenomena: ['cloud_rainbow', 'starfall'],
    roamZone: { minX: 110, maxX: 520, minY: 145, maxY: 350 },
  },
  {
    id: 2,
    key: 'cavern',
    name: 'ジュエルクリスタル洞窟',
    links: [1, 3],
    signatureKey: 'crystalResonance',
    signatureLabel: '結晶の共鳴度',
    base: { dreamEnergy: 42, magicActivity: 50, envStability: 45, resourceVitality: 46, wildlifeActivity: 42, phenomenonTendency: 52, signature: 38 },
    restoredTarget: { dreamEnergy: 86, magicActivity: 90, envStability: 85, resourceVitality: 84, wildlifeActivity: 78, phenomenonTendency: 86, signature: 92 },
    wildlifePool: ['gem', 'gran', 'pri', 'opal'],
    preferredPhase: 2,
    atmosphere: { day: '澄んだ青晶が静かに脈打つ地底', evening: '紫色の反射光が広がる結晶洞', night: '宝石柱が歌うように共鳴する洞窟' },
    phenomena: ['crystal_resonance', 'dream_halo'],
    roamZone: { minX: 115, maxX: 520, minY: 160, maxY: 365 },
  },
  {
    id: 3,
    key: 'lake',
    name: '人魚のソーダ湖',
    links: [2, 4],
    signatureKey: 'shellHarmony',
    signatureLabel: '歌う貝殻の響き',
    base: { dreamEnergy: 46, magicActivity: 48, envStability: 46, resourceVitality: 50, wildlifeActivity: 48, phenomenonTendency: 48, signature: 36 },
    restoredTarget: { dreamEnergy: 88, magicActivity: 86, envStability: 88, resourceVitality: 86, wildlifeActivity: 86, phenomenonTendency: 84, signature: 92 },
    wildlifePool: ['mer', 'sod', 'mel', 'noa'],
    preferredPhase: 1,
    atmosphere: { day: '真珠色の泡が陽光を弾く浅瀬', evening: '淡い珊瑚色に水面が揺れる湖', night: '歌声に合わせて泡が光る夜の湖' },
    phenomena: ['singing_bubbles', 'dream_halo'],
    roamZone: { minX: 110, maxX: 520, minY: 170, maxY: 375 },
  },
  {
    id: 4,
    key: 'moon',
    name: '月うさぎの花園',
    links: [3, 5],
    signatureKey: 'moonBloom',
    signatureLabel: '月光花の開花度',
    base: { dreamEnergy: 48, magicActivity: 52, envStability: 44, resourceVitality: 46, wildlifeActivity: 44, phenomenonTendency: 54, signature: 36 },
    restoredTarget: { dreamEnergy: 90, magicActivity: 92, envStability: 88, resourceVitality: 84, wildlifeActivity: 84, phenomenonTendency: 88, signature: 94 },
    wildlifePool: ['lun', 'noa', 'cres', 'mira'],
    preferredPhase: 2,
    atmosphere: { day: '蕾を閉じて静かにまどろむ花園', evening: '銀色のつぼみがほころぶ薄明の花園', night: '月光花が満開に輝く銀世界' },
    phenomena: ['moonlight_bloom', 'dream_halo'],
    roamZone: { minX: 110, maxX: 520, minY: 165, maxY: 370 },
  },
  {
    id: 5,
    key: 'park',
    name: '忘れられた夢の遊園地',
    links: [4, 0],
    signatureKey: 'parkIllumination',
    signatureLabel: '夢の灯りと循環',
    base: { dreamEnergy: 38, magicActivity: 46, envStability: 38, resourceVitality: 44, wildlifeActivity: 40, phenomenonTendency: 50, signature: 28 },
    restoredTarget: { dreamEnergy: 94, magicActivity: 94, envStability: 92, resourceVitality: 90, wildlifeActivity: 90, phenomenonTendency: 92, signature: 96 },
    wildlifePool: ['tock', 'reine', 'ete', 'mim'],
    preferredPhase: 2,
    atmosphere: { day: '穏やかな記憶の残響が漂う広場', evening: '古い電飾がぽつりぽつりと灯る遊園地', night: '星飾りと回転木馬が夢を巡らせる遊園地' },
    phenomena: ['dream_carousel', 'starfall'],
    roamZone: { minX: 110, maxX: 520, minY: 160, maxY: 370 },
  },
];

/* ==========================================================================
   DATA-DRIVEN REGION × ALL 8 FORMAL SKILLS INTERACTION MATRIX (YTL-006)
   Covers all 8 formal skills: 発光, 飛行, 歌唱, 魔法操作, 嗅覚, 水泳, 怪力, 夢占い
   across all 6 formal regions + Multi-Skill Resonance Reactions.
   Strictly simulation-layer: never modifies Ver.2.1 loot/RP/stats/unlocks.
   ========================================================================== */

export const REGION_SKILL_INTERACTIONS = {
  // 0: こんぺいとうの森
  0: {
    '発光': { id: 'forest_glow', label: '木漏れ日の砂糖灯り', primary: true, deltas: { signature: 3.2, magicActivity: 2.4, phenomenonTendency: 2.5 }, phenomenonId: 'pollen_glimmer', text: '木陰の砂糖花が淡い光に応えてほころび、金色の花粉がふわりと舞った。' },
    '嗅覚': { id: 'forest_sniff', label: '甘い花粉の道しるべ', primary: true, deltas: { resourceVitality: 3.0, signature: 2.6, wildlifeActivity: 2.0 }, phenomenonId: 'pollen_glimmer', text: '森に漂うこんぺいとうの甘い香りをたどり、隠れた花だまりを見つけた。' },
    '歌唱': { id: 'forest_sing', label: '森の小径のやさしい旋律', primary: true, deltas: { wildlifeActivity: 3.4, envStability: 2.2 }, phenomenonId: 'pollen_glimmer', text: '柔らかな歌声に誘われて、木陰の野生トイメルたちがそっと顔を出した。' },
    '飛行': { id: 'forest_fly', label: '樹冠の星粒みちびき', primary: false, deltas: { dreamEnergy: 2.0, phenomenonTendency: 2.2 }, phenomenonId: 'starfall', text: '枝先をふわりと舞い上がり、高い梢にたまった星粒を森へ落とした。' },
    '怪力': { id: 'forest_strength', label: '倒木わきの花畑おこし', primary: false, deltas: { envStability: 2.6, resourceVitality: 2.0 }, phenomenonId: null, text: '落ち枝をそっと整えると、下の小さな砂糖花のつぼみに光が届いた。' },
    '魔法操作': { id: 'forest_magic', label: '蜜の魔力ゆらぎ', primary: false, deltas: { magicActivity: 2.8, dreamEnergy: 1.8 }, phenomenonId: 'pollen_glimmer', text: '空気に満ちる甘い魔力をそっと束ね、森の気配を穏やかに整えた。' },
    '水泳': { id: 'forest_swim', label: '朝露の小川めぐり', primary: false, deltas: { envStability: 2.0, resourceVitality: 1.8 }, phenomenonId: null, text: '砂糖露のたまった小川に波紋を広げ、辺りに澄んだ涼風を運んだ。' },
    '夢占い': { id: 'forest_divine', label: '森の記憶ささやき', primary: false, deltas: { dreamEnergy: 2.5, magicActivity: 2.0 }, phenomenonId: 'starfall', text: '古い木の年輪に宿る優しい夢の気配を静かに読み取った。' },
  },
  // 1: マシュマロ雲海
  1: {
    '飛行': { id: 'clouds_fly', label: '綿雲の気流あそび', primary: true, deltas: { signature: 3.6, wildlifeActivity: 2.8, phenomenonTendency: 3.0 }, phenomenonId: 'cloud_rainbow', text: '柔らかな上昇気流に乗って雲の層を抜け、淡い虹の弧を呼び起こした。' },
    '発光': { id: 'clouds_glow', label: '雲間のプリズム反射', primary: true, deltas: { signature: 3.2, magicActivity: 2.6, phenomenonTendency: 2.8 }, phenomenonId: 'cloud_rainbow', text: '雲粒にやさしい光が差し込み、辺り一面が七色にきらめいた。' },
    '歌唱': { id: 'clouds_sing', label: '空の風に響くハーモニー', primary: true, deltas: { wildlifeActivity: 3.0, dreamEnergy: 2.4 }, phenomenonId: 'cloud_rainbow', text: '澄んだ歌声が雲海を渡り、遠くの綿雲から小さな羽音が応えた。' },
    '夢占い': { id: 'clouds_divine', label: '雲模様の夢よみ', primary: false, deltas: { dreamEnergy: 2.6, magicActivity: 2.2 }, phenomenonId: 'starfall', text: '流れゆく雲の形から、空の彼方に巡る夢の潮目を感じ取った。' },
    '魔法操作': { id: 'clouds_magic', label: '綿雲の渦づくり', primary: false, deltas: { magicActivity: 2.8, envStability: 2.0 }, phenomenonId: 'cloud_rainbow', text: 'ふわふわの雲粒を魔力でやさしく編み、足場に虹色の輝きを添えた。' },
    '嗅覚': { id: 'clouds_sniff', label: '甘い雲霧の香りさがし', primary: false, deltas: { resourceVitality: 2.4, wildlifeActivity: 1.8 }, phenomenonId: null, text: 'バニラのように甘い雲霧の流れを嗅ぎ分け、豊かな層を見つけた。' },
    '水泳': { id: 'clouds_swim', label: 'しずく雲のゆらぎ', primary: false, deltas: { signature: 2.2, envStability: 2.0 }, phenomenonId: 'cloud_rainbow', text: '霧のしずくと親しみ、柔らかな水蒸気が虹の光輪を濃くした。' },
    '怪力': { id: 'clouds_strength', label: 'ふかふか雲塊ならし', primary: false, deltas: { envStability: 2.6, wildlifeActivity: 1.6 }, phenomenonId: null, text: '弾む綿雲を元気に踏み固め、仲間たちが歩きやすい雲の道を作った。' },
  },
  // 2: ジュエルクリスタル洞窟
  2: {
    '発光': { id: 'cavern_glow', label: '結晶柱の多重反射', primary: true, deltas: { signature: 3.8, magicActivity: 3.0, phenomenonTendency: 3.2 }, phenomenonId: 'crystal_resonance', text: '柔らかな光が宝石柱を次々と反射し、洞窟の奥まで青い星海が広がった。' },
    '魔法操作': { id: 'cavern_magic', label: '宝石脈の魔力調律', primary: true, deltas: { magicActivity: 3.6, signature: 3.0, dreamEnergy: 2.4 }, phenomenonId: 'crystal_resonance', text: '結晶同士の魔力波長をそっと合わせ、澄んだ共鳴の波紋を生み出した。' },
    '怪力': { id: 'cavern_strength', label: '水晶の響きならし', primary: true, deltas: { signature: 2.8, envStability: 2.6, resourceVitality: 2.2 }, phenomenonId: 'crystal_resonance', text: '大きな結晶の欠片を優しく整えると、鐘のような澄んだ音が響き渡った。' },
    '歌唱': { id: 'cavern_sing', label: '地底結晶のエコー', primary: false, deltas: { signature: 2.6, wildlifeActivity: 2.4 }, phenomenonId: 'crystal_resonance', text: '洞窟に響く歌声が結晶を震わせ、奥に潜む宝石トイメルが興味を示した。' },
    '夢占い': { id: 'cavern_divine', label: '結晶記憶の透視', primary: false, deltas: { dreamEnergy: 3.0, magicActivity: 2.4 }, phenomenonId: 'dream_halo', text: '澄んだ結晶の奥に閉じ込められた古い夢の断片を優しく読み解いた。' },
    '嗅覚': { id: 'cavern_sniff', label: '鉱石露の気配たどり', primary: false, deltas: { resourceVitality: 2.8, envStability: 1.6 }, phenomenonId: null, text: 'ひんやりした鉱石の澄んだ匂いから、清らかな結晶脈を探り当てた。' },
    '水泳': { id: 'cavern_swim', label: '地底泉のきらめき', primary: false, deltas: { envStability: 2.4, resourceVitality: 2.0 }, phenomenonId: 'dream_halo', text: '洞窟の澄んだ地下水にそっと触れ、結晶の反射光を揺らめかせた。' },
    '飛行': { id: 'cavern_fly', label: '鍾乳結晶の回廊めぐり', primary: false, deltas: { wildlifeActivity: 2.2, phenomenonTendency: 2.0 }, phenomenonId: 'crystal_resonance', text: '天井の結晶群の間を軽やかに巡り、高い場所の光粒を揺らした。' },
  },
  // 3: 人魚のソーダ湖
  3: {
    '水泳': { id: 'lake_swim', label: '真珠泡のゆらめき泳ぎ', primary: true, deltas: { signature: 3.6, wildlifeActivity: 3.2, envStability: 2.6 }, phenomenonId: 'singing_bubbles', text: '澄んだソーダ水をしなやかに泳ぎ、真珠色の泡の帯が軽やかに舞い上がった。' },
    '歌唱': { id: 'lake_sing', label: '歌う貝殻との二重奏', primary: true, deltas: { signature: 3.8, phenomenonTendency: 3.2, wildlifeActivity: 3.0 }, phenomenonId: 'singing_bubbles', text: '湖畔の貝殻が歌声に呼応し、音符のような泡が水面へ弾け上がった。' },
    '魔法操作': { id: 'lake_magic', label: 'ソーダ泡の光の輪', primary: true, deltas: { magicActivity: 3.0, signature: 2.4, phenomenonTendency: 2.6 }, phenomenonId: 'singing_bubbles', text: '水面の泡に淡い魔力を宿らせ、虹色にきらめく光の泡を浮かべた。' },
    '発光': { id: 'lake_glow', label: '水面下の星影ゆらぎ', primary: false, deltas: { magicActivity: 2.4, dreamEnergy: 2.2 }, phenomenonId: 'dream_halo', text: '湖底の真珠貝が柔らかな光に照らされ、水面が淡く輝いた。' },
    '夢占い': { id: 'lake_divine', label: '水鏡の夢うつし', primary: false, deltas: { dreamEnergy: 2.8, magicActivity: 2.2 }, phenomenonId: 'dream_halo', text: '静かな水鏡に映る夢の波紋から、湖に眠る優しい記憶を感じ取った。' },
    '飛行': { id: 'lake_fly', label: 'しぶき越えの滑空', primary: false, deltas: { wildlifeActivity: 2.4, resourceVitality: 1.8 }, phenomenonId: 'singing_bubbles', text: '水面すれすれを軽やかに飛び、爽やかなソーダの飛沫をきらめかせた。' },
    '嗅覚': { id: 'lake_sniff', label: '爽やかソーダ潮の察知', primary: false, deltas: { resourceVitality: 2.6, envStability: 1.8 }, phenomenonId: null, text: 'はじけるソーダの爽やかな香りから、清らかな湧水ポイントを見つけた。' },
    '怪力': { id: 'lake_strength', label: '珊瑚岩の潮みち整え', primary: false, deltas: { envStability: 2.6, resourceVitality: 2.0 }, phenomenonId: null, text: '浅瀬の丸石をそっと並べ替え、泡が心地よく巡る小さな入り江を整えた。' },
  },
  // 4: 月うさぎの花園
  4: {
    '夢占い': { id: 'moon_divine', label: '月光花の記憶ひらく調べ', primary: true, deltas: { signature: 4.0, dreamEnergy: 3.4, phenomenonTendency: 3.4 }, phenomenonId: 'moonlight_bloom', text: '月光花のつぼみに宿る夢の記憶へそっと寄り添い、銀色の花びらが開いた。' },
    '発光': { id: 'moon_glow', label: '銀月と花の光めぐり', primary: true, deltas: { signature: 3.6, magicActivity: 3.0, phenomenonTendency: 3.0 }, phenomenonId: 'moonlight_bloom', text: '淡い光が花園に満ち、月光花の露が一斉に銀色の輝きを返した。' },
    '歌唱': { id: 'moon_sing', label: '月夜の子守歌ハーモニー', primary: true, deltas: { wildlifeActivity: 3.2, envStability: 2.6, dreamEnergy: 2.4 }, phenomenonId: 'moonlight_bloom', text: '静かな子守歌が花園を包み、月うさぎたちが安心して寄り添ってきた。' },
    '嗅覚': { id: 'moon_sniff', label: '夜香る月露の探索', primary: false, deltas: { resourceVitality: 2.8, signature: 2.4 }, phenomenonId: 'moonlight_bloom', text: '月光花がかすかに放つ銀の香りをたどり、満開に近い花群れを見つけた。' },
    '魔法操作': { id: 'moon_magic', label: '月影の露あつめ', primary: false, deltas: { magicActivity: 3.2, dreamEnergy: 2.4 }, phenomenonId: 'dream_halo', text: '花びらに降りた月光の魔力をそっと巡らせ、花園に淡い光輪を描いた。' },
    '飛行': { id: 'moon_fly', label: '月光粉の夜風めぐり', primary: false, deltas: { signature: 2.4, phenomenonTendency: 2.4 }, phenomenonId: 'moonlight_bloom', text: '花畑の上を静かに舞い、銀色の花粉を花園全体へそっと広げた。' },
    '水泳': { id: 'moon_swim', label: '月映えの泉ゆらし', primary: false, deltas: { envStability: 2.2, dreamEnergy: 2.0 }, phenomenonId: 'dream_halo', text: '花園の小さな月見泉に波紋を描き、澄んだ月影を花々へ反射させた。' },
    '怪力': { id: 'moon_strength', label: '花壇の石灯籠おこし', primary: false, deltas: { envStability: 2.6, resourceVitality: 1.8 }, phenomenonId: null, text: '傾いた小さな石灯籠をやさしく支え直し、花園の並木道が落ち着いた。' },
  },
  // 5: 忘れられた夢の遊園地
  5: {
    '魔法操作': { id: 'park_magic', label: '古い電飾の夢ともし', primary: true, deltas: { signature: 4.0, magicActivity: 3.4, phenomenonTendency: 3.2 }, phenomenonId: 'dream_carousel', text: '眠っていた回転木馬の回路へ柔らかな魔力が巡り、温かい電飾が灯り始めた。' },
    '夢占い': { id: 'park_divine', label: '忘れられた夢の呼び戻し', primary: true, deltas: { dreamEnergy: 3.8, signature: 3.4, phenomenonTendency: 3.0 }, phenomenonId: 'dream_carousel', text: '遊園地に残る懐かしい笑い声の記憶をたどり、夢の循環が息を吹き返した。' },
    '怪力': { id: 'park_strength', label: 'ぜんまい仕掛けのひと押し', primary: true, deltas: { envStability: 3.4, signature: 3.0, wildlifeActivity: 2.2 }, phenomenonId: 'dream_carousel', text: '止まっていたぜんまい歯車をやさしく回すと、広場に心地よい駆動音が響いた。' },
    '歌唱': { id: 'park_sing', label: 'パレード音楽の再演', primary: true, deltas: { wildlifeActivity: 3.4, signature: 3.0, dreamEnergy: 2.4 }, phenomenonId: 'dream_carousel', text: '楽しいパレードの旋律に合わせて、古いオルゴールと電飾が呼応した。' },
    '発光': { id: 'park_glow', label: '星飾りアーチの点灯', primary: false, deltas: { signature: 3.0, phenomenonTendency: 2.8 }, phenomenonId: 'starfall', text: '広場の星飾りが光を受けてきらめき、夜空へ淡い星屑が舞い上がった。' },
    '飛行': { id: 'park_fly', label: '観覧車ゴンドラめぐり', primary: false, deltas: { wildlifeActivity: 2.6, dreamEnergy: 2.2 }, phenomenonId: 'starfall', text: '高いアーチと観覧車の周りを軽やかに巡り、眠っていた星灯りを揺らした。' },
    '嗅覚': { id: 'park_sniff', label: '甘い屋台記憶のたどり', primary: false, deltas: { resourceVitality: 2.8, dreamEnergy: 2.0 }, phenomenonId: null, text: '懐かしい綿あめや星菓子の気配を感じ取り、広場のぬくもりを思い出した。' },
    '水泳': { id: 'park_swim', label: '星屑噴水のさざなみ', primary: false, deltas: { envStability: 2.4, magicActivity: 2.2 }, phenomenonId: 'dream_carousel', text: '止まっていた噴水の水盤に澄んだ波紋を広げ、光の反射が広場を彩った。' },
  },
};

/**
 * Multi-Skill Party Resonance Reactions (when 2+ accompanying pets hold complementary skills in a region).
 */
export const REGION_SYNERGY_REACTIONS = [
  { areaId: 0, skills: ['嗅覚', '発光'], id: 'syn_forest_bloom', label: '砂糖花と星灯りの共鳴', deltas: { signature: 4.5, dreamEnergy: 3.0, phenomenonTendency: 3.5 }, phenomenonId: 'pollen_glimmer', text: '甘い香りの道しるべと淡い光が重なり、森の砂糖花が一斉にきらめいた！' },
  { areaId: 1, skills: ['飛行', '発光'], id: 'syn_clouds_prism', label: '雲海プリズムの虹橋', deltas: { signature: 4.8, magicActivity: 3.2, phenomenonTendency: 3.8 }, phenomenonId: 'cloud_rainbow', text: '雲間を舞う翼とやさしい光が交差し、マシュマロ雲海に鮮やかな虹がかかった！' },
  { areaId: 2, skills: ['発光', '魔法操作'], id: 'syn_cavern_choir', label: '結晶柱のプリズム共鳴', deltas: { signature: 5.0, magicActivity: 4.0, phenomenonTendency: 4.0 }, phenomenonId: 'crystal_resonance', text: '光と魔力調律が響き合い、洞窟の結晶柱全体が美しい和音のように輝いた！' },
  { areaId: 3, skills: ['水泳', '歌唱'], id: 'syn_lake_aria', label: '人魚湖の泡と歌声の円舞', deltas: { signature: 4.8, wildlifeActivity: 4.0, phenomenonTendency: 3.8 }, phenomenonId: 'singing_bubbles', text: '水面の泳ぎと澄んだ歌声が溶け合い、湖いっぱいに音色の泡が舞い上がった！' },
  { areaId: 4, skills: ['夢占い', '発光'], id: 'syn_moon_bloom', label: '月光花の満開共鳴', deltas: { signature: 5.2, dreamEnergy: 4.2, phenomenonTendency: 4.0 }, phenomenonId: 'moonlight_bloom', text: '夢占いの調べと柔らかな光が重なり、銀色の月光花が一面に咲き誇った！' },
  { areaId: 5, skills: ['魔法操作', '歌唱'], id: 'syn_park_parade', label: '夢の遊園地・星屑パレード', deltas: { signature: 5.4, dreamEnergy: 4.4, wildlifeActivity: 3.8 }, phenomenonId: 'dream_carousel', text: '魔力の灯りと楽しい歌声が響き合い、遊園地の回転木馬に星屑が巡り出した！' },
  { areaId: 5, skills: ['魔法操作', '怪力'], id: 'syn_park_clockwork', label: 'ぜんまい仕掛けの光の再起動', deltas: { signature: 5.0, envStability: 4.2, magicActivity: 3.6 }, phenomenonId: 'dream_carousel', text: 'ぜんまいのひと押しと魔力の灯りが重なり、古い遊具たちが穏やかに動き出した！' },
];

export function createInitialEcology(doneAreas = []) {
  return REGION_PROFILES.map((prof) => {
    const restored = doneAreas.includes(prof.id);
    const src = restored ? prof.restoredTarget : prof.base;
    return {
      id: prof.id,
      dreamEnergy: src.dreamEnergy,
      magicActivity: src.magicActivity,
      envStability: src.envStability,
      resourceVitality: src.resourceVitality,
      wildlifeActivity: src.wildlifeActivity,
      phenomenonTendency: src.phenomenonTendency,
      signature: src.signature,
      restored,
      lastUpdatedTick: 0,
      observedPhenomenaCount: 0,
      wildlifeGreetCount: 0,
      observedSkillInteractions: [], // Recorded reaction IDs (YTL-006)
    };
  });
}

export function sanitizeEcology(raw, doneAreas = []) {
  const fresh = createInitialEcology(doneAreas);
  if (!Array.isArray(raw)) return fresh;
  return fresh.map((def, i) => {
    const r = raw[i];
    if (!r || typeof r !== 'object') return def;
    const restored = doneAreas.includes(i);
    return {
      id: i,
      dreamEnergy: clampEco(r.dreamEnergy ?? def.dreamEnergy),
      magicActivity: clampEco(r.magicActivity ?? def.magicActivity),
      envStability: clampEco(r.envStability ?? def.envStability),
      resourceVitality: clampEco(r.resourceVitality ?? def.resourceVitality),
      wildlifeActivity: clampEco(r.wildlifeActivity ?? def.wildlifeActivity),
      phenomenonTendency: clampEco(r.phenomenonTendency ?? def.phenomenonTendency),
      signature: clampEco(r.signature ?? def.signature),
      restored,
      lastUpdatedTick: Math.max(0, Math.floor(Number(r.lastUpdatedTick) || 0)),
      observedPhenomenaCount: Math.max(0, Math.floor(Number(r.observedPhenomenaCount) || 0)),
      wildlifeGreetCount: Math.max(0, Math.floor(Number(r.wildlifeGreetCount) || 0)),
      observedSkillInteractions: Array.isArray(r.observedSkillInteractions)
        ? [...new Set(r.observedSkillInteractions.filter((id) => typeof id === 'string'))].slice(0, 20)
        : [],
    };
  });
}

/**
 * Evaluate accompanying party skills, traits & multi-skill synergies against a region's ecology (YTL-006).
 * Strictly evaluates ALL accompanying pets (up to 3), independent of party slot order!
 * Applies gentle bounded sim-only ecology deltas; NEVER alters Ver.2.1 loot/RP/stats/unlocks.
 */
export function evaluatePartyRegionInteractions(areaId, partyPets, ecologyState, phase = 0, g = null, rng = null) {
  const prof = REGION_PROFILES[areaId];
  const table = REGION_SKILL_INTERACTIONS[areaId];
  if (!prof || !table || !ecologyState || !Array.isArray(partyPets) || !partyPets.length) {
    return null;
  }

  // Canonicalize party order by UID + skill fit so slot ordering [A,B] vs [B,A] gives consistent quality!
  const members = partyPets
    .map((pet) => {
      const sp = species[pet.id];
      const skill = sp?.skill || '';
      const def = table[skill] || null;
      const pers = g?.sim?.pets?.[String(pet.uid)]?.personality || null;
      const traitBoost = pers ? (pers.sensitivity * 0.4 + pers.curiosity * 0.35 + pers.focus * 0.25) : 0.5;
      return {
        pet,
        uid: pet.uid,
        speciesId: pet.id,
        name: pet.name,
        skill,
        attr: sp?.attr || '',
        def,
        primary: Boolean(def?.primary),
        fitScore: (def?.primary ? 1.0 : def ? 0.55 : 0) + traitBoost * 0.35,
      };
    })
    .filter((m) => m.def);

  if (!members.length) return null;

  // Check multi-skill synergy across the whole party (order-invariant!)
  const skillSet = new Set(members.map((m) => m.skill));
  const matchedSynergies = REGION_SYNERGY_REACTIONS.filter(
    (syn) => syn.areaId === areaId && syn.skills.every((sk) => skillSet.has(sk))
  );

  let selected = null;
  let isSynergy = false;
  let activeMembers = [];

  if (matchedSynergies.length > 0) {
    isSynergy = true;
    selected = matchedSynergies[0];
    // Pick the best-fitting pet for each required synergy skill, sorted canonically by skill order then UID
    activeMembers = selected.skills
      .map((sk) =>
        members
          .filter((m) => m.skill === sk)
          .sort((a, b) => b.fitScore - a.fitScore || a.uid - b.uid)[0]
      )
      .filter(Boolean);
  } else {
    // Pick highest fitScore (primary region skill beats secondary), tie-broken deterministically by UID
    const sorted = members.slice().sort((a, b) => b.fitScore - a.fitScore || a.uid - b.uid);
    const lead = sorted[0];
    selected = lead.def;
    activeMembers = [lead];
  }

  // Apply gentle bounded sim-layer ecological resonance (diminishing softly near 100)
  const phaseMult = prof.preferredPhase === phase ? 1.15 : 1.0;
  const appliedDeltas = {};
  for (const [k, rawDelta] of Object.entries(selected.deltas || {})) {
    if (typeof ecologyState[k] !== 'number') continue;
    const before = ecologyState[k];
    const headroom = Math.max(0.15, 1 - before / 105);
    const nextVal = clampEco(before + rawDelta * phaseMult * headroom);
    ecologyState[k] = nextVal;
    appliedDeltas[k] = Math.round((nextVal - before) * 10) / 10;
  }

  if (!Array.isArray(ecologyState.observedSkillInteractions)) {
    ecologyState.observedSkillInteractions = [];
  }
  const isFirstObservation = !ecologyState.observedSkillInteractions.includes(selected.id);
  if (isFirstObservation) {
    ecologyState.observedSkillInteractions.push(selected.id);
    if (ecologyState.observedSkillInteractions.length > 20) {
      ecologyState.observedSkillInteractions.shift();
    }
  }

  const activeUidSet = new Set(activeMembers.map((m) => m.uid));
  const participants = partyPets.map((p) => {
    const isAct = activeUidSet.has(p.uid);
    const role = activeMembers[0]?.uid === p.uid
      ? 'initiator'
      : isAct
        ? 'co_participant'
        : 'observer';
    return {
      uid: p.uid,
      speciesId: p.id,
      name: p.name,
      skill: species[p.id]?.skill || '',
      role,
    };
  });

  const lang = getLang();
  const joiner = lang === 'ja' ? 'と' : lang === 'ko-KR' ? ' · ' : lang === 'zh-TW' ? '與' : lang === 'es' ? ' y ' : lang === 'pt-BR' ? ' e ' : ' & ';
  const actorNames = activeMembers.map((m) => (lang !== 'ja' ? displayPetName(m.pet, lang) : m.name)).join(joiner);
  const skillsUsed = [...new Set(activeMembers.map((m) => m.skill))];
  const locReactionMap = lang === 'ko-KR' ? REACTION_TEXT_KO_KR : lang === 'zh-TW' ? REACTION_TEXT_ZH_TW : lang === 'es' ? REACTION_TEXT_ES : lang === 'pt-BR' ? REACTION_TEXT_PT_BR : lang === 'en' ? REACTION_TEXT_EN : null;
  const locReaction = locReactionMap ? locReactionMap[selected.id] : null;
  const displayLabel = locReaction?.label || selected.label;
  const displayText = lang === 'ja'
    ? `${actorNames}の${skillsUsed.join('×')}が響き、${selected.text}`
    : lang === 'ko-KR'
      ? `${actorNames}의 「${skillsUsed.map((sk) => locSkill(sk, 'ko-KR')).join('×')}」이(가) 공명하여 — ${locReaction?.text || selected.text}`
      : lang === 'zh-TW'
        ? `${actorNames}的「${skillsUsed.map((sk) => locSkill(sk, 'zh-TW')).join('×')}」彼此共鳴——${locReaction?.text || selected.text}`
        : lang === 'es'
          ? `${actorNames} resonó con ${skillsUsed.map((sk) => locSkill(sk, 'es')).join(' × ')} — ${locReaction?.text || selected.text}`
          : lang === 'pt-BR'
            ? `${actorNames} ressoou com ${skillsUsed.map((sk) => locSkill(sk, 'pt-BR')).join(' × ')} — ${locReaction?.text || selected.text}`
            : `${actorNames} resonated with ${skillsUsed.map((sk) => locSkill(sk, 'en')).join(' × ')} — ${locReaction?.text || selected.text}`;

  return {
    reactionId: selected.id,
    label: displayLabel,
    isSynergy,
    isPrimary: isSynergy || Boolean(selected.primary),
    isFirstObservation,
    areaId,
    areaName: lang !== 'ja' ? locAreaName(areaId, lang) : prof.name,
    initiatorUid: activeMembers[0]?.uid ?? null,
    activeUids: activeMembers.map((m) => m.uid),
    participants,
    skills: skillsUsed,
    phenomenonId: selected.phenomenonId || null,
    appliedDeltas,
    text: displayText,
    shortExtra: selected.label,
  };
}

/**
 * Event-driven ecology step triggered ONLY when formal in-game time (g.tick) advances
 * or a formal region restoration completes.
 * Bounded damped equilibrium guarantees zero runaway oscillation or NaN.
 */
export function updateRegionEcologyOnTick(ecologyList, g, rng = null) {
  if (!Array.isArray(ecologyList) || ecologyList.length !== REGION_PROFILES.length) return;
  const tick = g?.tick || 0;
  const phase = tick % 3;
  const done = g?.done || [];
  const pMod = ECOLOGY_BOUNDS.phaseModifiers[phase] || ECOLOGY_BOUNDS.phaseModifiers[0];

  const prevDream = ecologyList.map((e) => e.dreamEnergy);

  for (let i = 0; i < REGION_PROFILES.length; i++) {
    const prof = REGION_PROFILES[i];
    const st = ecologyList[i];
    st.restored = done.includes(i);
    const target = st.restored ? prof.restoredTarget : prof.base;

    let linkFlow = 0;
    for (const nbId of prof.links) {
      const diff = prevDream[nbId] - prevDream[i];
      if (diff > 0 && (done.includes(nbId) || nbId < i)) {
        linkFlow += diff * ECOLOGY_BOUNDS.circulationRate;
      }
    }
    const harmonyBonus = done.length >= 6 ? 6 : done.length * 0.9;

    const jitter = rng ? (rng.next() - 0.5) * 3.0 : 0;
    const phaseShift = prof.preferredPhase === phase ? 5.5 : (prof.id === 4 && phase === 0 ? -8 : 0);

    const pull = (cur, tgt, extra = 0) => clampEco(cur + (tgt + extra - cur) * 0.28 + jitter * 0.4);

    st.dreamEnergy = pull(st.dreamEnergy, target.dreamEnergy * pMod.dreamEnergy, linkFlow + harmonyBonus);
    st.magicActivity = pull(st.magicActivity, target.magicActivity * pMod.magicActivity, phaseShift + linkFlow * 0.5);
    st.envStability = pull(st.envStability, target.envStability, harmonyBonus * 0.6);
    st.resourceVitality = pull(st.resourceVitality, target.resourceVitality, (st.dreamEnergy - 50) * 0.12);
    st.wildlifeActivity = pull(st.wildlifeActivity, target.wildlifeActivity * pMod.wildlifeActivity, phaseShift * 0.8);
    st.phenomenonTendency = pull(st.phenomenonTendency, target.phenomenonTendency, (st.magicActivity - 50) * 0.22);
    st.signature = pull(st.signature, target.signature, phaseShift + (st.restored ? 4 : 0));
    st.lastUpdatedTick = tick;
  }
}

/**
 * Immediate ecological bloom when a region is formally restored on normal return.
 */
export function applyRegionRestoration(ecologyList, areaId, g) {
  const st = ecologyList?.[areaId];
  const prof = REGION_PROFILES[areaId];
  if (!st || !prof) return null;
  st.restored = true;
  st.dreamEnergy = clampEco(Math.max(st.dreamEnergy + ECOLOGY_BOUNDS.restoredBonus, prof.restoredTarget.dreamEnergy - 4));
  st.magicActivity = clampEco(Math.max(st.magicActivity + 22, prof.restoredTarget.magicActivity - 4));
  st.envStability = clampEco(Math.max(st.envStability + 24, prof.restoredTarget.envStability - 4));
  st.resourceVitality = clampEco(Math.max(st.resourceVitality + 18, prof.restoredTarget.resourceVitality - 4));
  st.wildlifeActivity = clampEco(Math.max(st.wildlifeActivity + 20, prof.restoredTarget.wildlifeActivity - 4));
  st.phenomenonTendency = clampEco(Math.max(st.phenomenonTendency + 20, prof.restoredTarget.phenomenonTendency - 4));
  st.signature = clampEco(prof.restoredTarget.signature);
  st.lastUpdatedTick = g?.tick || st.lastUpdatedTick;

  for (const nbId of prof.links) {
    const nb = ecologyList[nbId];
    if (nb) {
      nb.dreamEnergy = clampEco(nb.dreamEnergy + 8);
      nb.magicActivity = clampEco(nb.magicActivity + 5);
    }
  }
  return st;
}

/**
 * Friendly Japanese descriptive summary for UI integration.
 */
export function describeRegionEcology(ecologyState, phase = 0) {
  if (!ecologyState) return null;
  const prof = REGION_PROFILES[ecologyState.id];
  if (!prof) return null;
  const pKey = phase === 2 ? 'night' : phase === 1 ? 'evening' : 'day';
  const lang = getLang();
  if (lang !== 'ja') {
    const metaMap = lang === 'ko-KR' ? REGION_META_KO_KR : lang === 'zh-TW' ? REGION_META_ZH_TW : lang === 'es' ? REGION_META_ES : lang === 'pt-BR' ? REGION_META_PT_BR : REGION_META_EN;
    const simPack = lang === 'ko-KR' ? SIM_KO_KR : lang === 'zh-TW' ? SIM_ZH_TW : lang === 'es' ? SIM_ES : lang === 'pt-BR' ? SIM_PT_BR : SIM_EN;
    const meta = metaMap[ecologyState.id];
    const es = simPack.ecologyStatus;
    const energyLabel =
      ecologyState.dreamEnergy >= 80 ? es.dreamHigh
      : ecologyState.dreamEnergy >= 60 ? es.dreamMid
      : ecologyState.dreamEnergy >= 42 ? es.dreamLow
      : es.dreamRest;
    const wildLabel =
      ecologyState.wildlifeActivity >= 75 ? es.wildHigh
      : ecologyState.wildlifeActivity >= 50 ? es.wildMid
      : es.wildLow;
    const resourceLabel =
      ecologyState.resourceVitality >= 75 ? es.resHigh
      : ecologyState.resourceVitality >= 52 ? es.resMid
      : es.resLow;
    return {
      areaName: locAreaName(ecologyState.id, lang),
      atmosphere: meta?.atmosphere?.[pKey] || prof.atmosphere[pKey],
      signatureLabel: meta?.signatureLabel || prof.signatureLabel,
      signatureValue: Math.round(ecologyState.signature),
      energyLabel,
      wildLabel,
      resourceLabel,
      dreamEnergy: Math.round(ecologyState.dreamEnergy),
      magicActivity: Math.round(ecologyState.magicActivity),
      restored: ecologyState.restored,
      observedSkillCount: Array.isArray(ecologyState.observedSkillInteractions) ? ecologyState.observedSkillInteractions.length : 0,
    };
  }
  const energyLabel =
    ecologyState.dreamEnergy >= 80 ? '豊かに巡っている'
    : ecologyState.dreamEnergy >= 60 ? '穏やかに満ちている'
    : ecologyState.dreamEnergy >= 42 ? '静かに揺らいでいる'
    : '微かに眠っている';
  const wildLabel =
    ecologyState.wildlifeActivity >= 75 ? '活発に集っている'
    : ecologyState.wildlifeActivity >= 50 ? '気ままに過ごしている'
    : '木陰や奥で静かに休んでいる';
  const resourceLabel =
    ecologyState.resourceVitality >= 75 ? 'きらめきが豊か'
    : ecologyState.resourceVitality >= 52 ? '穏やかに息づいている'
    : '静かに力を蓄えている';

  return {
    areaName: prof.name,
    atmosphere: prof.atmosphere[pKey],
    signatureLabel: prof.signatureLabel,
    signatureValue: Math.round(ecologyState.signature),
    energyLabel,
    wildLabel,
    resourceLabel,
    dreamEnergy: Math.round(ecologyState.dreamEnergy),
    magicActivity: Math.round(ecologyState.magicActivity),
    restored: ecologyState.restored,
    observedSkillCount: Array.isArray(ecologyState.observedSkillInteractions) ? ecologyState.observedSkillInteractions.length : 0,
  };
}

/* ==========================================================================
   LIGHTWEIGHT WILDLIFE TOIMEL AGENTS (Expedition Visual Life)
   Fixes YTL-006 wildlife monotony: weighted sampling from each region's formal
   wildlifePool based on phase, restoration, ecology, party skills & seeded RNG.
   Strictly non-combat, non-capturable, separate from formal research unlock.
   ========================================================================== */

const WILD_ACTIONS = ['roam', 'rest', 'observe', 'react_env', 'social'];
const WILD_ACTION_TEXT = {
  roam: 'あたりを気ままに巡っている',
  rest: '心地よさそうにひと休みしている',
  observe: 'ティティたちの様子をそっと眺めている',
  react_env: '地域の夢の光にうっとり反応している',
  social: '近くの仲間と寄り添って挨拶している',
};

export class WildlifeController {
  constructor() {
    this.areaId = null;
    this.agents = [];
    this._seq = 0;
  }

  clear() {
    this.areaId = null;
    this.agents = [];
  }

  /**
   * Populate 1..3 lightweight wildlife agents appropriate for the active region,
   * phase, restoration, and party presence using weighted sampling without replacement.
   * Backward-compatible with legacy signature spawnForRegion(areaId, ecologyState, rng).
   */
  spawnForRegion(areaId, ecologyState, phaseOrRng = 0, maybeRng = null, opts = {}) {
    this.areaId = areaId;
    this.agents = [];
    const prof = REGION_PROFILES[areaId];
    if (!prof) return this.agents;

    let phase = 0;
    let rng = maybeRng;
    if (typeof phaseOrRng === 'number') {
      phase = phaseOrRng;
    } else if (phaseOrRng && typeof phaseOrRng.next === 'function') {
      rng = phaseOrRng;
      phase = 0;
    }

    const partyPets = Array.isArray(opts.partyPets) ? opts.partyPets : [];
    const localRng = rng || new SeededRandom(hashString(`wild:${areaId}:${phase}:${++this._seq}`));
    const actLevel = ecologyState?.wildlifeActivity ?? 50;
    const count = Math.min(
      SIM_LIMITS.maxWildlifeAgents,
      ecologyState?.restored ? 3 : actLevel >= 58 ? 2 : 1
    );

    const pool = prof.wildlifePool.filter((id) => species[id]);
    const zone = prof.roamZone;
    const partyAttrs = new Set(partyPets.map((p) => species[p.id]?.attr).filter(Boolean));
    const partySkills = new Set(partyPets.map((p) => species[p.id]?.skill).filter(Boolean));

    // Weighted sampling without replacement so initial wildlife species vary naturally!
    const remaining = pool.slice();
    const chosenIds = [];
    for (let i = 0; i < count && remaining.length > 0; i++) {
      const picked = localRng.weightedPick(remaining, (spId) => {
        const sp = species[spId];
        let w = 1.0;
        if (phase === 2 && (sp.attr === '星' || sp.attr === '夢' || sp.skill === '発光' || sp.skill === '夢占い')) w += 0.65;
        if (phase === 0 && (sp.attr === '花' || sp.attr === '雲' || sp.skill === '飛行' || sp.skill === '嗅覚')) w += 0.55;
        if (ecologyState?.restored && sp.rarity >= 3) w += 0.5;
        if (partyAttrs.has(sp.attr)) w += 0.35;
        if (partySkills.has('歌唱')) w += 0.25;
        return w;
      }) || remaining[0];
      chosenIds.push(picked);
      const idx = remaining.indexOf(picked);
      if (idx >= 0) remaining.splice(idx, 1);
    }

    for (let i = 0; i < chosenIds.length; i++) {
      const spId = chosenIds[i];
      const sp = species[spId];
      const x = localRng.range(zone.minX + 30, zone.maxX - 30);
      const y = localRng.range(zone.minY + 25, zone.maxY - 25);
      this.agents.push({
        id: `wild_${areaId}_${++this._seq}`,
        speciesId: spId,
        name: sp.name,
        skill: sp.skill,
        attr: sp.attr,
        x, y,
        tx: x, ty: y,
        facing: localRng.next() < 0.5 ? -1 : 1,
        action: i === 0 ? 'observe' : 'roam',
        actionUntil: 4 + localRng.range(1, 4),
        greeted: false,
        mood: 'calm',
        moodUntil: 0,
        phaseOffset: localRng.range(0, Math.PI * 2),
      });
    }
    return this.agents;
  }

  step(dtSec, simTime, ecologyState, rng) {
    if (!this.agents.length || this.areaId === null) return;
    const prof = REGION_PROFILES[this.areaId];
    if (!prof) return;
    const zone = prof.roamZone;

    for (const w of this.agents) {
      if (w.moodUntil > 0 && simTime >= w.moodUntil) {
        w.mood = 'calm';
        w.moodUntil = 0;
      }
      if (simTime >= w.actionUntil) {
        const nextAct = rng.pick(WILD_ACTIONS);
        w.action = nextAct;
        w.actionUntil = simTime + rng.range(4.5, 8.5);
        if (nextAct === 'roam' || nextAct === 'react_env') {
          w.tx = rng.range(zone.minX + 24, zone.maxX - 24);
          w.ty = rng.range(zone.minY + 20, zone.maxY - 20);
        } else if (nextAct === 'social' && this.agents.length > 1) {
          const other = this.agents.find((o) => o.id !== w.id);
          if (other) {
            w.tx = Math.min(zone.maxX - 20, Math.max(zone.minX + 20, other.x + (w.x < other.x ? -42 : 42)));
            w.ty = other.y;
          }
        }
      }

      if (w.action === 'roam' || w.action === 'social' || w.action === 'react_env') {
        const dx = w.tx - w.x;
        const dy = w.ty - w.y;
        const d = Math.hypot(dx, dy);
        if (d > 5) {
          const spd = w.skill === '飛行' ? 38 : 26;
          w.x += (dx / d) * spd * dtSec;
          w.y += (dy / d) * spd * dtSec;
          w.facing = dx < 0 ? -1 : 1;
        }
      }
    }
  }

  /**
   * Non-combat player interaction with a wildlife Toimel (evaluates ALL party pets, not leader-only!).
   * Strictly visual & memory-recording; never captures or grants formal loot/progress.
   */
  interact(wildId, partyPets, simTime) {
    const w = this.agents.find((a) => a.id === wildId);
    if (!w) return null;
    w.greeted = true;
    w.mood = 'happy';
    w.moodUntil = simTime + 6.0;
    w.action = 'observe';
    w.actionUntil = simTime + 5.0;

    const list = Array.isArray(partyPets) ? partyPets : [];
    const sameAttrPet = list.find((p) => species[p.id]?.attr === w.attr) || null;
    const singerPet = list.find((p) => species[p.id]?.skill === '歌唱') || null;
    const responder = sameAttrPet || singerPet || list[0] || null;

    const lang = getLang();
    let text = '';
    if (lang !== 'ja') {
      const wName = locSpeciesName(w.speciesId, lang);
      const wAttr = locAttr(w.attr, lang);
      const wSkill = locSkill(w.skill, lang);
      if (lang === 'ko-KR') {
        if (sameAttrPet) {
          text = `야생 ${wName}이(가) 같은 「${wAttr}」 기운을 지닌 ${displayPetName(sameAttrPet, 'ko-KR')}에게 반갑게 인사를 건넸다!`;
        } else if (singerPet) {
          text = `${displayPetName(singerPet, 'ko-KR')}의 다정한 노랫소리에 안심한 야생 ${wName}이(가) 곁에서 「${wSkill}」의 작은 빛을 보여 주었다!`;
        } else if (responder) {
          text = `야생 ${wName}이(가) ${displayPetName(responder, 'ko-KR')}와(과) 조용히 눈을 맞추고 「${wSkill}」의 은은한 빛을 나누어 주었다.`;
        } else {
          text = `야생 ${wName}이(가) 이쪽을 알아채고 다정하게 미소 짓듯 몸을 살랑였다.`;
        }
      } else if (lang === 'zh-TW') {
        if (sameAttrPet) {
          text = `野生的${wName}感應到${displayPetName(sameAttrPet, 'zh-TW')}身上相同的「${wAttr}」氣息，開心地回以招呼！`;
        } else if (singerPet) {
          text = `在${displayPetName(singerPet, 'zh-TW')}溫柔的歌聲安撫下，野生的${wName}在身旁展現了「${wSkill}」的點點微光！`;
        } else if (responder) {
          text = `野生的${wName}與${displayPetName(responder, 'zh-TW')}靜靜對視，並分享了一縷「${wSkill}」的微光。`;
        } else {
          text = `野生的${wName}注意到了你，如溫柔微笑般輕輕搖曳著身子。`;
        }
      } else if (lang === 'es') {
        if (sameAttrPet) {
          text = `Un ${wName} silvestre saludó feliz a ${displayPetName(sameAttrPet, 'es')}, sintiendo su aura afín de ${wAttr}.`;
        } else if (singerPet) {
          text = `Tranquilizado por el dulce canto de ${displayPetName(singerPet, 'es')}, el ${wName} silvestre mostró un destello de ${wSkill}.`;
        } else if (responder) {
          text = `El ${wName} silvestre cruzó una mirada serena con ${displayPetName(responder, 'es')} y compartió una chispa de ${wSkill}.`;
        } else {
          text = `El ${wName} silvestre notó tu presencia y se meció suavemente como si sonriera.`;
        }
      } else if (lang === 'pt-BR') {
        if (sameAttrPet) {
          text = `Um ${wName} silvestre cumprimentou feliz ${displayPetName(sameAttrPet, 'pt-BR')}, sentindo uma aura afim de ${wAttr}!`;
        } else if (singerPet) {
          text = `Tranquilizado pelo canto suave de ${displayPetName(singerPet, 'pt-BR')}, o ${wName} silvestre mostrou um brilho de ${wSkill}!`;
        } else if (responder) {
          text = `O ${wName} silvestre trocou um olhar calmo com ${displayPetName(responder, 'pt-BR')} e partilhou uma faísca de ${wSkill}.`;
        } else {
          text = `O ${wName} silvestre notou você e balançou de leve como se oferecesse um sorriso acolhedor.`;
        }
      } else if (sameAttrPet) {
        text = `A wild ${wName} greeted ${displayPetName(sameAttrPet, 'en')} happily, sensing a kindred ${wAttr} aura!`;
      } else if (singerPet) {
        text = `Reassured by ${displayPetName(singerPet, 'en')}’s gentle song, the wild ${wName} showed a tiny shimmer of ${wSkill}!`;
      } else if (responder) {
        text = `The wild ${wName} exchanged a quiet glance with ${displayPetName(responder, 'en')} and shared a soft spark of ${wSkill}.`;
      } else {
        text = `The wild ${wName} noticed you and swayed gently as if offering a warm smile.`;
      }
    } else if (sameAttrPet) {
      text = `野生の${w.name}が、同じ${w.attr}の気配を持つ${sameAttrPet.name}へ嬉しそうに挨拶を返した！`;
    } else if (singerPet) {
      text = `${singerPet.name}のやさしい歌声に安心して、野生の${w.name}がそばで${w.skill}の小さな光を見せてくれた！`;
    } else if (responder) {
      text = `野生の${w.name}が${responder.name}と見つめ合い、${w.skill}の小さな光を見せてくれた。`;
    } else {
      text = `野生の${w.name}がこちらに気づき、穏やかに微笑むように揺れている。`;
    }

    const simPack = lang === 'ko-KR' ? SIM_KO_KR : lang === 'zh-TW' ? SIM_ZH_TW : lang === 'es' ? SIM_ES : lang === 'pt-BR' ? SIM_PT_BR : SIM_EN;
    const defaultWildAct = lang === 'ko-KR' ? '평온한 한때를 보내고 있다' : lang === 'zh-TW' ? '正安寧平靜地度過片刻' : lang === 'es' ? 'Pasando un momento sereno' : lang === 'pt-BR' ? 'Passando um instante tranquilo' : 'Spending a peaceful moment';
    return {
      wild: w,
      text,
      actionLabel: lang !== 'ja'
        ? (simPack.wildActions[w.action] || defaultWildAct)
        : (WILD_ACTION_TEXT[w.action] || '穏やかに過ごしている'),
      sameAttr: Boolean(sameAttrPet),
      responderUid: responder?.uid ?? null,
    };
  }
}
