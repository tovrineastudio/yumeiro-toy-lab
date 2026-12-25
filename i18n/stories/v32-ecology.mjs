/* ==========================================================================
   ENGLISH STORY LOCALIZATION — VER.3.2 6-REGION ECOLOGY STORIES (36 EVENTS)
   6 Regions × 6 Ecological Vignettes
   ========================================================================== */

export const STORIES_ECOLOGY_EN = {
  // ========================================================================
  // REGION 0: KONPEITO FOREST (6)
  // ========================================================================
  eco_r0_01_wilting_sugar: {
    title: 'Whispers of the Wilting Sugarblooms',
    summary: 'In Konpeito Forest before restoration, observe the faint sweet scent and remaining motes of light.',
    steps: {
      s1: {label: 'Konpeito Forest · Konpeito Field'},
      s4: {
        text: 'When {{leader.name}} peered gently around the roots of a drooping sugarbloom, a tiny star crystal buried in the soil flickered softly, not yet extinguished.'
      },
      s5: {
        text: '“The forest’s dreams haven’t vanished… Down in the roots, they’re simply waiting for the day they can circulate again.”'
      }
    }
  },
  eco_r0_02_wild_shade: {
    title: 'Little Residents of Lamb’s Shade',
    summary: 'Quietly watch wild Cottonlabi and Mialot going about their lives beneath the sweet leaves.',
    steps: {
      s1: {label: 'Konpeito Forest · Lamb’s Shade'},
      s3: {label: 'Wild Cottonlabi'},
      s4: {
        text: 'Deep in the fragrant shade, a wild Cottonlabi carefully gathered fallen sugar berries, touched noses with a passing Mialot, and hopped lightly back into the foliage.'
      },
      s5: {
        text: '“Even beyond the workshop, the forest’s creatures look out for one another in their own gentle way.”'
      }
    }
  },
  eco_r0_03_scent_and_light: {
    title: 'Buds Answering Scent and Light',
    summary: 'At the presence of a companion skilled in Keen Scent or Glow, the forest’s closed buds tremble.',
    steps: {
      s1: {label: 'Konpeito Forest · Dim Flower Field'},
      s4: {
        text: 'As {{helper.name}} let the gentle aura of {{helper.skill}} drift outward, closed sugarbloom buds tucked beneath the leaves shivered softly, as if tickled awake.'
      },
      s5: {
        text: '“Even the forest blossoms answer {{helper.name}}’s gift! It’s like watching living things share a quiet conversation.”'
      }
    }
  },
  eco_r0_04_blooming_spring: {
    title: 'Light Spilling from the Sugarbloom Spring',
    summary: 'In the restored Konpeito Forest, savor the full-bloom sugarblooms and circulating dappled light.',
    steps: {
      s1: {label: 'Konpeito Forest · Sugarbloom Spring'},
      s5: {
        text: 'Beside the restored spring, warm dreamlight spilled endlessly from blooming sugarbloom petals, bouncing like sugar stars around {{leader.name}}’s feet.'
      },
      s6: {
        text: '“It’s so bright it hardly feels like the same forest we first entered. Best of all, the woods are circulating light all on their own now.”'
      }
    }
  },
  eco_r0_05_cotton_bench_rest: {
    title: 'Sweet Breeze at the Cottoncloud Bench',
    summary: 'At the forest’s resting bench, pause with your companion amid the returning seasonal fragrance.',
    steps: {
      s1: {label: 'Konpeito Forest · Cottoncloud Bench'},
      s4: {
        text: 'Resting on the Cottoncloud Bench, a breeze carrying sweet sugar pollen drifted past, and {{leader.name}} narrowed their eyes in deep comfort.'
      },
      s5: {
        text: '“No matter how far we travel across other regions, coming back to this forest always feels like taking a deep breath.”'
      }
    }
  },
  eco_r0_06_pollen_phenomenon: {
    title: 'Shimmer of a Forest Phenomenon',
    summary: 'Witness an active magical phenomenon unfolding across Konpeito Forest alongside your companion.',
    steps: {
      s1: {label: 'Konpeito Forest · Phenomenon Observation'},
      s5: {
        text: 'Countless motes of sun-dappled light rose into the air at once, wrapping the entire forest in soft dream mist. {{leader.name}} looked up in wonder and let out a delighted chime.'
      },
      s6: {
        text: '“Whoa… The whole forest ecosystem is resonating! Moments like this are why I could never stop researching.”'
      }
    }
  },

  // ========================================================================
  // REGION 1: MARSHMALLOW CLOUDSEA (6)
  // ========================================================================
  eco_r1_01_broken_arc: {
    title: 'At the Edge of the Broken Rainbow',
    summary: 'In the unrestored Marshmallow Cloudsea, watch the clouds and sky birds waiting for the wind.',
    steps: {
      s1: {label: 'Marshmallow Cloudsea · Cloud Pier'},
      s4: {
        text: 'Beyond the pier, the rainbow bridge broke off abruptly, leaving wisps of cotton cloud swirling as if lost. {{leader.name}} turned into the wind and called out softly toward the distant sky.'
      },
      s5: {
        text: '“Once the sky paths are whole again, the little flyers of this cloudsea will be able to travel so much farther.”'
      }
    }
  },
  eco_r1_02_wild_birds: {
    title: 'Resting Wings on Weathervane Bluff',
    summary: 'Watch wild Bell Puff and Arcquil share the air currents while resting their wings.',
    steps: {
      s1: {label: 'Marshmallow Cloudsea · Weathervane Bluff'},
      s3: {label: 'Wild Bell Puff'},
      s4: {
        text: 'Atop a billowing cloud, a round Bell Puff chimed its bell, and an Arcquil circling overhead answered with a ribbon of light. The bluff felt like a tiny wayside inn for travelers of the sky.'
      },
      s5: {
        text: '“Using the wind currents as signposts, the sky birds have their own quiet agreements up here.”'
      }
    }
  },
  eco_r1_03_flight_updraft: {
    title: 'Updrafts and the Signal of Wings',
    summary: 'A companion with the Flight ability rides the cloudsea’s updrafts with effortless grace.',
    steps: {
      s1: {label: 'Marshmallow Cloudsea · Wind Gap'},
      s4: {
        text: 'As {{helper.name}} entrusted themselves lightly to the breeze, tufts of cotton cloud spiraled upward, revealing the safest crossing path at a single glance.'
      },
      s5: {
        text: '“The secret isn’t fighting the wind—it’s befriending it! Having you along makes the whole sky feel closer, {{helper.name}}.”'
      }
    }
  },
  eco_r1_04_restored_rainbow: {
    title: 'Rainbow Bridge to the Cloud Horizon',
    summary: 'In the restored Marshmallow Cloudsea, watch cloud birds cross beneath the reborn rainbow arch.',
    steps: {
      s1: {label: 'Marshmallow Cloudsea · Rainbow Loom'},
      s5: {
        text: 'From the loom, a seven-colored rainbow curved gracefully to distant cloud islands. {{leader.name}} watched happily as sky birds crossed the bridge, trailing delicate bell chimes behind them.'
      },
      s6: {
        text: '“No one has to lose their way up here anymore. With the sky paths open again, the whole cloudsea feels alive.”'
      }
    }
  },
  eco_r1_05_fluffy_cloud_drift: {
    title: 'A White Afternoon on Billowing Clouds',
    summary: 'In the cloudsea’s gentle restored currents, enjoy the springy warmth of freshly rising clouds.',
    steps: {
      s1: {label: 'Marshmallow Cloudsea · Billowing Cloud'},
      s4: {
        text: 'Fresh tufts of cloud bubbled up softly underfoot, and {{leader.name}} sank into the plush white cushion before bouncing back up in pure delight.'
      },
      s5: {
        text: '“When the flow of dreams returns, even the clouds themselves grow fluffier.”'
      }
    }
  },
  eco_r1_06_rainbow_phenomenon: {
    title: 'A Rare Phenomenon Across the Cloudsea',
    summary: 'Take in the breathtaking sight of a live magical phenomenon unfolding over Marshmallow Cloudsea.',
    steps: {
      s1: {label: 'Marshmallow Cloudsea · Phenomenon Observation'},
      s5: {
        text: 'A radiant halo of light pierced through the cloud layers, tinting the surrounding cotton clouds in shimmering pearl. {{leader.name}} gazed skyward with wide, enchanted eyes.'
      },
      s6: {
        text: '“That light looks like the sky itself is singing…! Let’s make sure we save this in both my notebook and the album.”'
      }
    }
  },

  // ========================================================================
  // REGION 2: JEWEL CRYSTAL CAVERN (6)
  // ========================================================================
  eco_r2_01_silent_pillars: {
    title: 'Listening to the Silent Crystal Pillar',
    summary: 'Inside the dimmed cavern, listen for the faint resonance still sleeping deep within the crystal.',
    steps: {
      s1: {label: 'Jewel Crystal Cavern · Azure Entrance'},
      s4: {
        text: 'When {{leader.name}} stepped close to the cool, silent crystal pillar, a faint chime—like glass marbles gently touching—echoed up from deep underground.'
      },
      s5: {
        text: '“Even though it looks sealed shut from the outside, it’s still ready to let light pass through once more.”'
      }
    }
  },
  eco_r2_02_wild_crystals: {
    title: 'Jewels of the Echoing Hollow',
    summary: 'Spot wild Gemina and Granit quietly tending the cavern passages together.',
    steps: {
      s1: {label: 'Jewel Crystal Cavern · Echoing Hollow'},
      s3: {label: 'Wild Gemina'},
      s4: {
        text: 'Granit lifted fallen crystal shards with effortless care while Gemina adjusted the angle of light with the tip of its tail. Deep inside the cavern lived a calm, meticulous community.'
      },
      s5: {
        text: '“Even when nobody is watching, they take such loving care of their home.”'
      }
    }
  },
  eco_r2_03_magic_resonance: {
    title: 'Magic and Might Along the Crystal Gate',
    summary: 'A companion gifted in Magic Craft, Strength, or Glow draws pure resonance from the cavern walls.',
    steps: {
      s1: {label: 'Jewel Crystal Cavern · Interlocking Crystal Gate'},
      s4: {
        text: 'As {{helper.name}}’s {{helper.skill}} brushed against the crystalline wall, a clear bell-like echo rippled in a chain all the way into the deeper chambers.'
      },
      s5: {
        text: '“It’s as if the whole cavern is one giant musical instrument, {{helper.name}}!”'
      }
    }
  },
  eco_r2_04_lit_cavern: {
    title: 'A Cavern Aglow Like Glass Marbles',
    summary: 'In the restored Jewel Crystal Cavern, marvel at light passing gracefully from pillar to pillar.',
    steps: {
      s1: {label: 'Jewel Crystal Cavern · Crystal Pillar'},
      s5: {
        text: 'Light kindled in a single pillar leapt to the neighboring crystal, painting a star chart of sapphire and gold across the cavern ceiling. {{leader.name}} gazed up in quiet awe.'
      },
      s6: {
        text: '“Hoarding light only leaves things dark, but when pillars pass it to one another, the whole cavern shines.”'
      }
    }
  },
  eco_r2_05_quiet_water_room: {
    title: 'Clear Spring of the Stillwater Chamber',
    summary: 'Beside the cavern’s sparkling spring, unwind with your companion after a long journey.',
    steps: {
      s1: {label: 'Jewel Crystal Cavern · Stillwater Chamber'},
      s4: {
        text: 'In the Stillwater Chamber mirrored with azure light, they listened to the steady trickle of the spring while {{leader.name}} blinked peacefully at the shimmering surface.'
      },
      s5: {
        text: '“The air is cool down here, yet somehow this chamber feels so warm and welcoming.”'
      }
    }
  },
  eco_r2_06_crystal_phenomenon: {
    title: 'When Every Azure Crystal Sings Together',
    summary: 'Witness an active crystal-resonance phenomenon ringing through the cavern with your companion.',
    steps: {
      s1: {label: 'Jewel Crystal Cavern · Phenomenon Observation'},
      s5: {
        text: 'Every crystal pillar chimed a pure chord in unison, sending motes of light drifting down from the ceiling like glowing snow. {{leader.name}} lifted their shining eyes to catch the radiance.'
      },
      s6: {
        text: '“The crystals are calling out to each other…! Even this world beneath the earth is truly alive.”'
      }
    }
  },

  // ========================================================================
  // REGION 3: MERMAID SODA LAKE (6)
  // ========================================================================
  eco_r3_01_sunken_bubbles: {
    title: 'Old Songs Rising in Bubbles',
    summary: 'At unrestored Mermaid Soda Lake, listen to pearlescent bubbles rising from the lakebed.',
    steps: {
      s1: {label: 'Mermaid Soda Lake · Bubble Beach'},
      s4: {
        text: 'Each time a pearlescent bubble popped along the shore, a fragile fragment of melody drifted into the breeze. {{leader.name}} watched the water and gave a gentle call.'
      },
      s5: {
        text: '“The songs of the sunken toys are still breathing under the water. We’ll link every last note back together.”'
      }
    }
  },
  eco_r3_02_wild_lake_friends: {
    title: 'Bubble Play in the Mermaid Corridor',
    summary: 'Watch wild Mershell and Sodarium weave rings of sparkling bubbles across the surface.',
    steps: {
      s1: {label: 'Mermaid Soda Lake · Mermaid Corridor'},
      s3: {label: 'Wild Sodarium'},
      s4: {
        text: 'Around a Mershell gliding over the clear lake, a Sodarium looped gracefully, trailing star-shaped bubbles behind it. The shoreline shimmered with sounds like soft laughter.'
      },
      s5: {
        text: '“So different in form, yet they share the same lake in such joyful harmony.”'
      }
    }
  },
  eco_r3_03_swim_and_song: {
    title: 'Ripples Answering Swim and Song',
    summary: 'A companion gifted in Swim or Song shares a sparkling exchange with the lake’s shallows.',
    steps: {
      s1: {label: 'Mermaid Soda Lake · Soda Shallows'},
      s4: {
        text: 'When {{helper.name}} sent the resonance of {{helper.skill}} across the lake, the shells resting along the bottom answered all at once with rising columns of tiny bubbles.'
      },
      s5: {
        text: '“Amazing—the whole lake just answered back to {{helper.name}}!”'
      }
    }
  },
  eco_r3_04_shell_chorus: {
    title: 'The Seashell Stage Where the Lake Sings',
    summary: 'At the restored Mermaid Soda Lake, bask in the reborn chorus of shells across the water.',
    steps: {
      s1: {label: 'Mermaid Soda Lake · Seashell Stage'},
      s5: {
        text: 'Pure harmonies poured from the Seashell Stage across the surface, inspiring even the smallest shells along the bank to chime in. {{leader.name}} swayed contentedly to the music.'
      },
      s6: {
        text: '“It’s never just one voice—it’s all those bubbles and shells weaving together that makes the chorus so gentle.”'
      }
    }
  },
  eco_r3_05_floating_leaf_rest: {
    title: 'Ripples by the Floating-Leaf Rest',
    summary: 'Swaying on gentle ripples, enjoy the lake’s crystal-clear reflections beside your companion.',
    steps: {
      s1: {label: 'Mermaid Soda Lake · Floating-Leaf Rest'},
      s4: {
        text: 'Peering down from the floating leaf, colorful pebbles and pearl bubbles caught the sunlight beneath the surface. {{leader.name}} tapped the water gently to watch the rings widen.'
      },
      s5: {
        text: '“Being able to pause by a lake this serene between journeys feels like such a gift.”'
      }
    }
  },
  eco_r3_06_bubble_phenomenon: {
    title: 'When Singing Bubbles Ascend the Sky',
    summary: 'Observe a live magical phenomenon rising from the shimmering waters of Mermaid Soda Lake.',
    steps: {
      s1: {label: 'Mermaid Soda Lake · Phenomenon Observation'},
      s5: {
        text: 'Countless glowing bubbles lifted from the lake, singing delicate notes as they climbed until water and sky seemed to melt into one. {{leader.name}} gently watched a shining bubble drift upward.'
      },
      s6: {
        text: '“Whoa, every single bubble is singing its own note…! I never want to forget this sight.”'
      }
    }
  },

  // ========================================================================
  // REGION 4: MOONBUNNY GARDEN (6)
  // ========================================================================
  eco_r4_01_sleeping_petals: {
    title: 'Stillness of the Moon-Waiting Flowerbed',
    summary: 'In unrestored Moonbunny Garden, sense the faint heartbeat inside buds awaiting the moon.',
    steps: {
      s1: {label: 'Moonbunny Garden · Slumbering Flowerbed'},
      s4: {
        text: 'As {{leader.name}} leaned gently toward a closed bud in the Slumbering Flowerbed, a silver drop of dream dew shimmered faintly inside its folded petals.'
      },
      s5: {
        text: '“They haven’t forgotten how to bloom—they’re simply keeping their memories safe until the moon rises again.”'
      }
    }
  },
  eco_r4_02_wild_moon_dance: {
    title: 'A Moment at the Moonbunny Waltz',
    summary: 'Beside the Silver Pond, wild Lunarie and Noiryl quietly keep watch over drifting dream fragments.',
    steps: {
      s1: {label: 'Moonbunny Garden · Moonbunny Waltz'},
      s3: {label: 'Wild Lunarie'},
      s4: {
        text: 'By the Silver Pond, a wild Lunarie swayed its crescent ears while a Noiryl perched atop the nearby hedge, keeping silent watch with calm golden eyes.'
      },
      s5: {
        text: '“Neither of them makes a sound, yet you can feel how deeply they trust one another.”'
      }
    }
  },
  eco_r4_03_dream_reading_path: {
    title: 'A Path Opened by the Sleeping Hedge',
    summary: 'Guided by a companion’s Dream Reading or Glow, the moonlit lane parts serenely before you.',
    steps: {
      s1: {label: 'Moonbunny Garden · Sleeping Hedge'},
      s4: {
        text: 'When {{helper.name}}’s {{helper.skill}} brushed the silver dew, the tangled branches of the hedge parted smoothly to either side, revealing the straight laurel path beyond.'
      },
      s5: {
        text: '“Instead of forcing the way open, you matched the garden’s dream pace—and it welcomed us right through, {{helper.name}}.”'
      }
    }
  },
  eco_r4_04_moon_clock_bloom: {
    title: 'Memories Blooming by the Moon Clock',
    summary: 'In restored Moonbunny Garden, witness moonflowers opening in chorus with the turning Moon Clock.',
    steps: {
      s1: {label: 'Moonbunny Garden · Moon Clock'},
      s5: {
        text: 'As the restored Moon Clock pointed toward the moon’s place in the sky, moonflowers across the entire garden unfurled in a spill of silver light. {{leader.name}} breathed in the soft fragrance.'
      },
      s6: {
        text: '“Flowers that hold memories blooming each night, then resting each morning… The garden’s true rhythm has returned.”'
      }
    }
  },
  eco_r4_05_star_bench_twilight: {
    title: 'Waiting for Dusk on the Stargazer Bench',
    summary: 'Welcome the quiet crossing from twilight into moonlit night beside your companion.',
    steps: {
      s1: {label: 'Moonbunny Garden · Stargazer Bench'},
      s4: {
        text: 'As the sky deepened from violet into midnight blue, cool motes of light began rising one by one from the flowerbeds. {{leader.name}} sat quietly at Titi’s side, watching the shift.'
      },
      s5: {
        text: '“I never knew the brief hour between day and night could feel this tender.”'
      }
    }
  },
  eco_r4_06_moon_phenomenon: {
    title: 'Moonflowers and Silver Mist',
    summary: 'Pause in quiet awe before a live magical phenomenon blooming in Moonbunny Garden.',
    steps: {
      s1: {label: 'Moonbunny Garden · Phenomenon Observation'},
      s5: {
        text: 'Silver radiance lifted from the petals into the night sky, weaving a luminous curtain between the pond’s reflection and the stars. {{leader.name}} leaned softly toward the glow.'
      },
      s6: {
        text: '“It looks like the garden’s dreams are drifting gently back up to the stars… What a breathtaking phenomenon.”'
      }
    }
  },

  // ========================================================================
  // REGION 5: FORGOTTEN DREAMLAND (6)
  // ========================================================================
  eco_r5_01_faded_gate: {
    title: 'Quiet Memories at the Faded Gate',
    summary: 'In the unrestored Dreamland, see the gentle light still tended by nameless toy guardians.',
    steps: {
      s1: {label: 'Forgotten Dreamland · Faded Main Gate'},
      s4: {
        text: 'Beyond the rusted gate, a single small bulb flickered steadily without going out. Unafraid, {{leader.name}} stepped gently forward to look up at the warm glow.'
      },
      s5: {
        text: '“This isn’t simply a sad place. The kindness someone never wanted to forget is still shining right here.”'
      }
    }
  },
  eco_r5_02_wild_keepers: {
    title: 'Guardians of the Carousel Watchhouse',
    summary: 'Witness wild Tokibell and Reine Memoria faithfully tending the memories of the past.',
    steps: {
      s1: {label: 'Forgotten Dreamland · Carousel Watchhouse'},
      s3: {label: 'Wild Tokibell'},
      s4: {
        text: 'A Tokibell brushed dust from a halted wooden horse with its wing while a Reine Memoria tuned an antique music box using hovering gears. Their quiet devotion to old memories was proud and tender.'
      },
      s5: {
        text: '“You’ve been protecting this place all along, haven’t you? From now on, instead of locking it away, let’s welcome fresh air through together.”'
      }
    }
  },
  eco_r5_03_gears_and_song: {
    title: 'Companions’ Gifts Reaching Halted Gears',
    summary: 'A companion’s ability sends a gentle pulse through the Dreamland’s ancient clockwork.',
    steps: {
      s1: {label: 'Forgotten Dreamland · Clocktower of Memory'},
      s4: {
        text: 'As {{helper.name}} let {{helper.skill}} resonate softly, the frozen blades of the Ferris wheel creaked faintly and a thread of starlight darted into the clocktower’s keyhole.'
      },
      s5: {
        text: '“It answered! No matter how long a gear has stood still, together we can help it turn again.”'
      }
    }
  },
  eco_r5_04_turning_carousel: {
    title: 'The Carousel You Can Always Return To',
    summary: 'In the restored Dreamland, watch the gently turning carousel and the circulating dream currents.',
    steps: {
      s1: {label: 'Forgotten Dreamland · Grand Dream Mainspring'},
      s5: {
        text: 'The Grand Mainspring turned at a graceful, unhurried pace as the park’s lanterns blended with dream breezes arriving from all five regions. {{leader.name}} leapt playfully through a ring of light.'
      },
      s6: {
        text: '“Dreams that were once locked away can now travel to any sky—and always find their way home. Grandma’s wish has finally found its true shape.”'
      }
    }
  },
  eco_r5_05_open_park_stroll: {
    title: 'Memory Stalls and a Fresh Breeze',
    summary: 'Stroll through the renewed Dreamland with your companion, where past and present meet warmly.',
    steps: {
      s1: {label: 'Forgotten Dreamland · Memory Stalls'},
      s4: {
        text: 'Pennants along the once-lonely stalls fluttered brightly in a pleasant breeze, and {{leader.name}} chirped happily while watching the ribbons dance.'
      },
      s5: {
        text: '“Protecting memories doesn’t mean freezing tomorrow in place. Let’s come back to visit here as many times as we like.”'
      }
    }
  },
  eco_r5_06_carousel_phenomenon: {
    title: 'The Moment the Phantom Carousel Glows',
    summary: 'Stand enchanted beside your companion as a live magical phenomenon illuminates Dreamland.',
    steps: {
      s1: {label: 'Forgotten Dreamland · Phenomenon Observation'},
      s5: {
        text: 'A seven-colored halo bloomed above the Grand Mainspring, showering the entire park in chimes like falling starlight. {{leader.name}}’s eyes sparkled with quiet wonder.'
      },
      s6: {
        text: '“It feels like the whole world is giving us its blessing…! I’ll never forget today.”'
      }
    }
  }
};
