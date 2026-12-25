/* ==========================================================================
   ENGLISH STORY LOCALIZATION — VER.3.2 WORKSHOP DAILY EVENTS (48 EVENTS)
   16 Full Optional Daily Episodes + 32 Ambient Observation Vignettes
   ========================================================================== */

const ambEn = ({title, locationPhase = 'day', line, titiLine}) => ({
  title,
  summary: line,
  albumSummary: line,
  ambientLine: line,
  locationLabel: 'Stardust Workshop · Quiet Moment',
  steps: {
    s1: {
      label:
        locationPhase === 'night'
          ? 'Stardust Workshop · Night Vignette'
          : locationPhase === 'evening'
            ? 'Stardust Workshop · Dusk Vignette'
            : 'Stardust Workshop · Little Everyday Moment'
    },
    s4: {title, text: line},
    s5: {text: titiLine}
  }
});

export const STORIES_DAILY_EN = {
  // ========================================================================
  // PART A: 16 FULL OPTIONAL WORKSHOP DAILY EPISODES
  // ========================================================================
  daily_ep_01_belljar_dust: {
    title: 'A Pocket of Star Mist in the Glass Dome',
    summary: 'In the midday sun, {{focus.name}} watches drifting star mist swirl inside the glass dome.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Glass Dome'},
      s4: {
        text: 'Midday sunlight poured into the glass dome, lifting the star sand within like a gentle flurry of snow. {{focus.name}} leaned close to the glass, following each tiny drifting trail.'
      },
      s5: {
        text: '“Pretty, isn’t it, {{focus.name}}? Even though the dome is small, the moment sunlight touches it, it looks like a whole little universe.”'
      }
    }
  },
  daily_ep_02_workbench_ink: {
    title: 'Quill-Watching at the Research Desk',
    summary: 'Enchanted by the swaying tip of Titi’s quill, {{focus.name}} keeps watch as she writes.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Research Desk'},
      s4: {
        text: 'With every line Titi wrote in her notebook, the feather at the tip of her quill bobbed softly. Taking great care not to bump the inkwell, {{focus.name}} tracked only the swaying plume.'
      },
      s5: {
        text: '“Hehe, catches your eye, doesn’t it? Once I finish this page, let’s play a little with a clean feather that has no ink on it.”'
      }
    }
  },
  daily_ep_03_cushion_afternoon: {
    title: 'An Afternoon Nap on the Velvet Cushion',
    summary: '{{focus.name}} curls up contentedly atop the plush velvet cushion.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Velvet Cushion'},
      s4: {
        text: 'After patting the center of the velvet cushion just right, {{focus.name}} curled into a cozy ball. A peaceful afternoon hush settled over the workshop.'
      },
      s5: {
        text: '“Sweet dreams, {{focus.name}}. There’s nowhere we have to rush today, so nap as long as you like.”'
      }
    }
  },
  daily_ep_04_toyshelf_memory: {
    title: 'A Quiet Hello at the Toy Shelf',
    summary: '{{focus.name}} gazes warmly up at the sleeping toys lined along the workshop shelf.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Toy Shelf'},
      s4: {
        text: 'Stopping in front of the shelf lined with antique plushies and clockwork keepsakes, {{focus.name}} let out a soft, gentle chirp, as if calling out to old friends.'
      },
      s5: {
        text: '“Were you saying hello to the toys still dreaming up there? I hope another new friend wakes up to join us someday.”'
      }
    }
  },
  daily_ep_05_musicbox_evening: {
    title: 'The Music Box at Dusk',
    summary: 'In the amber evening light, {{focus.name}} listens closely to the music box’s chime.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Music Box'},
      s4: {
        text: 'As sunset light spilled across the room and the music box lid lifted, {{focus.name}} sat right beside it, swaying gently in time with the clear high notes.'
      },
      s5: {
        text: '“The music box always sounds a little more nostalgic at dusk than in the afternoon. Do you like this melody too, {{focus.name}}?”'
      }
    }
  },
  daily_ep_06_window_prism: {
    title: 'Seven-Colored Stained-Glass Tiles',
    summary: '{{focus.name}} hops playfully from patch to patch of stained-glass light on the floor.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Stained Glass'},
      s4: {
        text: 'When violet and gold stained-glass patterns spilled onto the floorboards, {{focus.name}} hopped carefully from one glowing square to the next, trying not to step outside the colors.'
      },
      s5: {
        text: '“It’s like hopscotch made of sunlight! The colors shining across your coat look gorgeous, {{focus.name}}.”'
      }
    }
  },
  daily_ep_07_apparatus_hum: {
    title: 'The Gentle Hum of the Distillation Apparatus',
    summary: '{{focus.name}} watches glowing droplets rise and fall through the spiral glass tubes.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Distillation Apparatus'},
      s4: {
        text: 'Each time a pale drop of magic climbed and descended the coiled glass tube, {{focus.name}}’s gaze followed up and down. At last, satisfied by the apparatus’s warm rhythm, they gave a happy little sound.'
      },
      s5: {
        text: '“The distillation apparatus is running smoothly today. Maybe it’s because you gave it such a thorough inspection, {{focus.name}}.”'
      }
    }
  },
  daily_ep_08_crystal_dish_sort: {
    title: 'Hunting for Sparkles in the Crystal Dish',
    summary: 'From among the shards in the crystal dish, {{focus.name}} picks out the brightest glimmer.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Crystal Dish'},
      s4: {
        text: 'Before the dish brimming with colorful crystal shards, {{focus.name}} leaned close to one softly glowing gem, tilting their head to enjoy how its reflection shifted.'
      },
      s5: {
        text: '“You found a lovely one! Clever of you to notice how it flashes a different color from every angle.”'
      }
    }
  },
  daily_ep_09_lantern_night: {
    title: 'Lantern Glow and Late-Night Quiet',
    summary: 'Beside the evening lantern, {{focus.name}} and Titi bring the day to a peaceful close.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Night Lantern'},
      s4: {
        text: 'The lantern cast a soft pool of amber light across the floor. {{focus.name}} sat neatly at the edge of its glow, listening to the hush of the night.'
      },
      s5: {
        text: '“Thank you for another wonderful day, {{focus.name}}. Once the lantern is lit, the whole workshop feels as cozy as a little boat adrift in the stars.”'
      }
    }
  },
  daily_ep_10_titi_spot_greet: {
    title: 'A Little Greeting at Titi’s Feet',
    summary: '{{focus.name}} trots over to Titi just to share today’s good mood.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Beside Titi'},
      s4: {
        text: 'As Titi tidied away her tools, {{focus.name}} trotted right up beside her and looked up with a bright little chirp.'
      },
      s5: {
        text: '“What is it, {{focus.name}}? Did you just come over to say hi? That makes me so happy—thank you.”'
      }
    }
  },
  daily_ep_11_evening_tea: {
    title: 'Dusk Tidying and a Sweet Treat',
    summary: 'After evening cleanup, Titi and {{focus.name}} share a cozy little snack time.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Desk at Dusk'},
      s4: {
        text: 'As the setting sun painted the desk in warm orange, Titi set a tiny saucer with bits of sugar candy on the table, and {{focus.name}}’s eyes lit up with delight.'
      },
      s5: {
        text: '“Taking a breather at dusk is important, isn’t it? You worked hard today, {{focus.name}}.”'
      }
    }
  },
  daily_ep_12_night_stargaze: {
    title: 'Moonlit Stained Glass',
    summary: 'Beneath the moonlit stained glass, {{focus.name}} bathes in cool, silver-blue light.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Moonlit Floor'},
      s4: {
        text: 'A deep indigo pattern, wholly different from daytime, stretched across the floor. {{focus.name}} sat right in its center, gazing calmly up toward the night sky.'
      },
      s5: {
        text: '“It’s amazing how different the same window looks by day and by night. With you here, {{focus.name}}, the workshop never feels lonely after dark.”'
      }
    }
  },
  daily_ep_13_evening_cushion: {
    title: 'A Sunset Doze',
    summary: 'Wrapped in gentle dusk light, {{focus.name}} blinks sleepily on the cushion.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Cushion at Dusk'},
      s4: {
        text: 'Resting their chin on the sun-warmed cushion, {{focus.name}} watched Titi move about the workshop through drowsy, contented eyes.'
      },
      s5: {
        text: '“Night will be here soon. Let’s take it nice and slow for the rest of the evening.”'
      }
    }
  },
  daily_ep_14_night_musicbox: {
    title: 'Starfall Music Box',
    summary: 'The late-night melody of the music box gently carries {{focus.name}} toward dreams.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Night Music Box'},
      s4: {
        text: 'In time with the slowly turning gears of the music box, {{focus.name}}’s breathing grew calm and steady as soft notes dissolved into the night air.'
      },
      s5: {
        text: '“What a soothing melody… By the time this tune finishes, I bet you’ll be fast asleep.”'
      }
    }
  },
  daily_ep_15_day_apparatus_bubble: {
    title: 'The Midday Distillation Pop',
    summary: 'A single glowing bubble pops in the flask, giving {{focus.name}} an adorable little start.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Distillation Apparatus'},
      s4: {
        text: 'With a soft pop, a large bubble of light burst inside the flask. {{focus.name}} gave a tiny hop—then stared right back at the glass as if asking for an encore.'
      },
      s5: {
        text: '“Did that startle you? Still watching without backing away—that’s my brave little researcher!”'
      }
    }
  },
  daily_ep_16_morning_clean: {
    title: 'Morning Air and a Cool Breeze',
    summary: 'As the workshop windows open, {{focus.name}} breathes in the fresh morning breeze.',
    locationLabel: 'Stardust Workshop · Everyday Life',
    steps: {
      s1: {label: 'Stardust Workshop · Open Window'},
      s4: {
        text: 'When a crisp breeze swept in alongside the morning sun, {{focus.name}} lifted their nose toward the sky, letting the wind ruffle their coat.'
      },
      s5: {
        text: '“Doesn’t that breeze feel wonderful, {{focus.name}}? I wonder what kind of day awaits us.”'
      }
    }
  },

  // ========================================================================
  // PART B: 32 AMBIENT SHORT OBSERVATION VIGNETTES
  // ========================================================================
  daily_amb_01: ambEn({
    title: 'Reflections in the Dome',
    locationPhase: 'day',
    line: '{{focus.name}} is peering curiously at their own reflection shimmering on the glass dome.',
    titiLine: '“Hehe, it looks like there’s another friend right on the other side of the glass.”'
  }),
  daily_amb_02: ambEn({
    title: 'Amber Dusk in the Dome',
    locationPhase: 'evening',
    line: 'Beside the glass dome catching the sunset, {{focus.name}} watches tiny golden motes drift inside.',
    titiLine: '“At dusk the dome glows like warm amber—so calming.”'
  }),
  daily_amb_03: ambEn({
    title: 'Jar of Night Star Sand',
    locationPhase: 'night',
    line: 'In the dim workshop, {{focus.name}} leans close to the pale starlight glowing inside the glass dome.',
    titiLine: '“Just like a miniature planetarium, isn’t it, {{focus.name}}?”'
  }),
  daily_amb_04: ambEn({
    title: 'Helper of the Map Corner',
    locationPhase: 'day',
    line: 'So the unrolled map won’t curl back up, {{focus.name}} has perched neatly on its corner.',
    titiLine: '“Thank you! You’re the most adorable paperweight I could ask for.”'
  }),
  daily_amb_05: ambEn({
    title: 'Inkwell Inspection',
    locationPhase: 'evening',
    line: '{{focus.name}} gave the stoppered inkwell a careful sniff and nodded in approval.',
    titiLine: '“Checking to make sure the lid is tight? What a thoughtful helper.”'
  }),
  daily_amb_06: ambEn({
    title: 'Late-Night Notebook Guard',
    locationPhase: 'night',
    line: 'At the edge of the lamp’s glow over the research notebook, {{focus.name}} is dozing peacefully.',
    titiLine: '“I’ll tidy up in just a moment—sweet dreams.”'
  }),
  daily_amb_07: ambEn({
    title: 'Testing the Cushion Fluff',
    locationPhase: 'day',
    line: '{{focus.name}} kneaded the cushion gently to check its softness, then let out a big, happy stretch.',
    titiLine: '“Looks wonderfully plush and cozy!”'
  }),
  daily_amb_08: ambEn({
    title: 'Corner of the Cushion',
    locationPhase: 'evening',
    line: 'On the sun-warmed edge of the cushion, {{focus.name}} is gently nodding off.',
    titiLine: '“You always know right where the warmest spot is.”'
  }),
  daily_amb_09: ambEn({
    title: 'Curled Up for the Night',
    locationPhase: 'night',
    line: 'Right in the middle of the velvet cushion, {{focus.name}} sleeps curled into a cozy little ball.',
    titiLine: '“May tonight bring you the sweetest dreams.”'
  }),
  daily_amb_10: ambEn({
    title: 'Gazing Up at the Shelf',
    locationPhase: 'day',
    line: '{{focus.name}} is looking intently up at the top row of the toy shelf, curious about what rests there.',
    titiLine: '“Did one of the antique toys catch your eye?”'
  }),
  daily_amb_11: ambEn({
    title: 'A Passing Wave to the Shelf',
    locationPhase: 'evening',
    line: 'Each time {{focus.name}} passes the toy shelf, they give a soft flick of their tail or wings.',
    titiLine: '“It looks like you’re greeting old friends up there.”'
  }),
  daily_amb_12: ambEn({
    title: 'Quiet Watch Beneath the Shelf',
    locationPhase: 'night',
    line: 'Beneath the darkened toy shelf, {{focus.name}} listens quietly to the still room.',
    titiLine: '“With you keeping watch, all the toys up there can sleep easy too.”'
  }),
  daily_amb_13: ambEn({
    title: 'Little Music Box Beat',
    locationPhase: 'day',
    line: 'Before the music box, {{focus.name}} tilts their head gently in time with the tinkling rhythm.',
    titiLine: '“Is that your favorite tune?”'
  }),
  daily_amb_14: ambEn({
    title: 'Evening Echoes of a Note',
    locationPhase: 'evening',
    line: '{{focus.name}} stayed perfectly still, listening until the very last chime of the music box faded.',
    titiLine: '“You listen so carefully, right down to the final note.”'
  }),
  daily_amb_15: ambEn({
    title: 'Nighttime Lullaby Rhythm',
    locationPhase: 'night',
    line: 'Right beside the music box, {{focus.name}} rests with closed eyes and a serene expression.',
    titiLine: '“Like a cradle woven out of soft notes.”'
  }),
  daily_amb_16: ambEn({
    title: 'Basking in a Pool of Light',
    locationPhase: 'day',
    line: 'Inside a bright patch of stained-glass sunlight, {{focus.name}} squints happily in the warmth.',
    titiLine: '“Bet you smell just like warm sunshine right now.”'
  }),
  daily_amb_17: ambEn({
    title: 'Crimson Windowpane',
    locationPhase: 'evening',
    line: 'At the sunset-tinted window, {{focus.name}} watches clouds drift slowly across the sky.',
    titiLine: '“You could watch an evening sky forever, couldn’t you?”'
  }),
  daily_amb_18: ambEn({
    title: 'Moonlit Silhouette',
    locationPhase: 'night',
    line: 'By the window bathed in cool blue moonlight, {{focus.name}}’s outline glows with a silver rim.',
    titiLine: '“You look like a page lifted straight out of a storybook.”'
  }),
  daily_amb_19: ambEn({
    title: 'Glass-Tube Observation',
    locationPhase: 'day',
    line: '{{focus.name}} gazes eagerly up at the droplets of light drifting through the distillation tubes.',
    titiLine: '“Looking just like a proper research assistant, {{focus.name}}!”'
  }),
  daily_amb_20: ambEn({
    title: 'Warmth of the Apparatus',
    locationPhase: 'evening',
    line: 'Near the faintly warm distillation apparatus, {{focus.name}} lounges in quiet comfort.',
    titiLine: '“Just the right amount of cozy warmth, huh?”'
  }),
  daily_amb_21: ambEn({
    title: 'Soft Nighttime Glow',
    locationPhase: 'night',
    line: 'In front of the apparatus’s gently pulsing night light, {{focus.name}} keeps quiet company.',
    titiLine: '“Steadier than a clock—like the calm heartbeat of the workshop.”'
  }),
  daily_amb_22: ambEn({
    title: 'Checking the Crystal Sparkle',
    locationPhase: 'day',
    line: '{{focus.name}} playfully chases tiny glints of light bouncing off the shards in the crystal dish.',
    titiLine: '“Look at those little sparkles dancing across the ceiling!”'
  }),
  daily_amb_23: ambEn({
    title: 'Sunset in the Crystal Dish',
    locationPhase: 'evening',
    line: 'Before the crystal dish glowing gold in the sunset, {{focus.name}} gazes in quiet enchantment.',
    titiLine: '“Looks just like a tiny treasure chest.”'
  }),
  daily_amb_24: ambEn({
    title: 'A Dish Full of Starlight',
    locationPhase: 'night',
    line: '{{focus.name}} looks gently down into the crystal dish, brimming with soft reflected moonlight.',
    titiLine: '“Crystals shine so much more softly at night, don’t they?”'
  }),
  daily_amb_25: ambEn({
    title: 'Inspecting the Unlit Lantern',
    locationPhase: 'day',
    line: '{{focus.name}} gazes up at the unlit daytime lantern as if wondering when its glow will return.',
    titiLine: '“We’ll light it again as soon as evening comes.”'
  }),
  daily_amb_26: ambEn({
    title: 'The Moment of Lantern-Light',
    locationPhase: 'evening',
    line: 'The moment the lantern flickered to life, {{focus.name}} gave a happy little hop.',
    titiLine: '“That very first glow is always the warmest moment of the day.”'
  }),
  daily_amb_27: ambEn({
    title: 'Inside the Ring of Light',
    locationPhase: 'night',
    line: 'Within the round pool of night lantern light, {{focus.name}} grooms calmly, completely at ease.',
    titiLine: '“Rest well tonight, {{focus.name}}.”'
  }),
  daily_amb_28: ambEn({
    title: 'A Circle Around Titi’s Feet',
    locationPhase: 'day',
    line: '{{focus.name}} walked a cheerful circle around Titi’s feet and let out a bright greeting.',
    titiLine: '“Good morning! You’re full of energy today.”'
  }),
  daily_amb_29: ambEn({
    title: 'Evening Welcome-Home',
    locationPhase: 'evening',
    line: 'As dusk arrived, {{focus.name}} trotted up beside Titi and looked gently up at her face.',
    titiLine: '“Today was full of little moments, wasn’t it, {{focus.name}}?”'
  }),
  daily_amb_30: ambEn({
    title: 'A Goodnight Nudge',
    locationPhase: 'night',
    line: '{{focus.name}} brushed softly against the hem of Titi’s coat before padding off to their bed.',
    titiLine: '“Good night. See you tomorrow.”'
  }),
  daily_amb_31: ambEn({
    title: 'Sunbeam Dust Motes',
    locationPhase: 'day',
    line: '{{focus.name}} stares in wonder at tiny motes floating in a sunbeam, as if they were stardust.',
    titiLine: '“Even a familiar room looks magical when the light catches it just right.”'
  }),
  daily_amb_32: ambEn({
    title: 'A Cozy Full Stretch',
    locationPhase: 'day',
    line: 'Beside the cushion, {{focus.name}} lets out a long, luxuriously contented stretch.',
    titiLine: '“What a big stretch! I’m so glad you feel right at home in the workshop.”'
  })
};
