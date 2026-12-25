/* ==========================================================================
   ENGLISH STORY LOCALIZATION — ACT 1 (PROLOGUE, CH.1, CH.2 — 19 EVENTS)
   ========================================================================== */

export const STORIES_ACT1_EN = {
  /* ------------------------------------------------------------------------
     Prologue: A Little Key and Sleeping Toys (ch0 — 7 events)
     ------------------------------------------------------------------------ */
  ch0_01_grandmothers_letter: {
    title: "Grandma's Letter and the Heart Key",
    locationLabel: 'Path Before Stardust Workshop · Dusk',
    steps: {
      c0_01_1: {
        text: 'Roughly a year after her kind grandmother, Celestia, passed away peacefully, all that remained in Titi’s hands were a single sealed envelope and a small Enchanted Heart Key.'
      },
      c0_01_2: {
        text: '“The world of toys and dreams Grandma used to tell me about… So there really is a door this key can open.”'
      },
      c0_01_3: {
        title: 'A Letter from Celestia',
        text: '“Dearest Titi,\nIf you still wish to mend old toys, please use this key to visit my workshop.\nWaiting inside are little dreams still hoping for someone to find them.\nWhether or not you carry on my research is entirely your choice.\nChoose with your own eyes what you wish to cherish. — Celestia”'
      },
      c0_01_4: {
        text: 'Closing her fingers around the key, Titi listened quietly to her own heart.',
        options: {
          stories: 'I want to see the continuation of Grandma’s fairy tales for myself',
          repair: 'I want to gently mend the sleeping toys once more'
        }
      },
      c0_01_br_a: {
        text: '“Those stories about the stardust workshop she told me over and over when I was little… I just know there are sights waiting beyond this door I’ve never even imagined.”'
      },
      c0_01_br_b: {
        text: '“Whenever I mend a frayed seam or wind a halted spring, it always feels like the toy breathes a quiet sigh of relief… I want to see what lies beyond that moment here.”'
      },
      c0_01_end: {
        text: 'As she slipped the Enchanted Heart Key into the lock of the weathered wooden door, a soft glow of starlight spilled through the narrow seam.'
      }
    }
  },

  ch0_02_workshop_door: {
    title: 'Door to Stardust Workshop',
    locationLabel: 'Stardust Workshop',
    steps: {
      c0_02_1: {
        text: '“So this is the workshop I inherited… The lamps are still glowing.”'
      },
      c0_02_2: {
        text: 'Beneath the starlight, Titi turned the Enchanted Heart Key and pushed the door open. Unlike the hush of the ordinary town behind her, the air inside held the sweet scent of stardust and a gentle warmth.'
      },
      c0_02_3: {
        text: '“Whoa… It’s so much bigger inside than it looked from the road! And outside the window—a forest and clouds in colors I’ve never seen before!”'
      },
      c0_02_4: {
        text: 'Antique sewing tools, winding keys, and tiny vials of star sand stood in tidy rows along the shelves. The workshop breathed softly, as if it had been waiting for someone to return.'
      }
    }
  },

  ch0_03_three_sleeping_toys: {
    title: 'Three Sleeping Toys and the Research Notes',
    locationLabel: 'Stardust Workshop · Research Desk',
    steps: {
      c0_03_1: {
        text: '“‘Within every cherished toy rests a Dream Core’… These are the notes left behind by the previous researcher.”'
      },
      c0_03_2: {
        title: 'From the Foundational Notes of Stardust Workshop',
        text: '“When Yumel—the gentle energy of dreams—fills the air in calm abundance, the Dream Core slumbering within a cherished toy awakens as a new life: a Toymel. To restore a toy is not to lock it in the past, but to lend a hand so it may walk through dreams once more.”'
      },
      c0_03_3: {
        text: 'Three small toys rested upon the desk: a plush rabbit, a clockwork pup, and a little bear music box. With the dreamlight grown dim, all three lay in a deep, quiet sleep.'
      },
      c0_03_4: {
        text: '“Let’s start by mending one of them. Together with you, maybe we can bring the light back to the forest, too.”'
      },
      c0_03_5: {
        text: 'As Titi reached toward the workbench, the Enchanted Heart Key at her chest grew gently warm. First, it was time to choose which sleeping toy to awaken.'
      }
    }
  },

  ch0_04_before_first_repair: {
    title: 'The First Toy on the Workbench',
    locationLabel: 'Stardust Workshop · Repair Bench',
    steps: {
      c0_04_1: {
        text: 'Titi laid her chosen {{starterToy.name}} gently upon the soft cloth spread across the repair bench.'
      },
      c0_04_por: {
        text: '“Once I mend the loose stitches on these ears, I’m sure a tiny light like a star will wake up inside. No rushing—nice and careful.”'
      },
      c0_04_pap: {
        text: '“Looks like a bit of dust settled into the tiny gears. Let’s tune the mainspring so you can move as lightly as fluttering wings.”'
      },
      c0_04_mel: {
        text: '“The music box comb is still spotless inside. Once I mend the frayed ribbon and seam, I bet your gentle melody will ring out again.”'
      },
      c0_04_common: {
        text: '“Everything I need is right here on the desk. Once the mending is done, let’s turn the key at the arcane workbench.”'
      }
    }
  },

  ch0_05_first_awakening: {
    title: 'First Awakening',
    locationLabel: 'Stardust Workshop · Arcane Workbench',
    steps: {
      c0_05_1: {
        text: 'As the pale light of the ritual circle unfurled, the small silhouette on the workbench blinked slowly open. No longer a motionless keepsake—it was a living being with warmth and breath of its own.'
      },
      c0_05_por: {
        text: '{{starter.name}} stared in wide-eyed wonder at the soft starlight spilling from the tips of its ears, flexing its tiny paws again and again as if discovering a quiet miracle.'
      },
      c0_05_por_2: {
        text: '“Whoa… It’s not like lamplight at all—it’s so warm and clear. That light is coming straight from inside you.”'
      },
      c0_05_pap: {
        text: '{{starter.name}} gave its small wings an eager test flutter, turning bright, curious eyes toward the starlit sky stretching beyond the windowpane.'
      },
      c0_05_pap_2: {
        text: '“Already curious about the world outside? You used to be clockwork, and now you’re feeling the breeze all on your own.”'
      },
      c0_05_mel: {
        text: '{{starter.name}} hummed a delicate music-box phrase from deep in its chest, listening with delight as the workshop lamps and glass vials chimed softly in reply.'
      },
      c0_05_mel_2: {
        text: '“What a lovely sound… You’re not just repeating an old tune—you’re singing along to the room you just woke up in.”'
      },
      c0_05_greet: {
        text: '“Nice to meet you. I’m Titi. You’re safe here, I promise.”'
      },
      c0_05_react: {
        text: '{{starter.name}} nudged Titi’s outstretched fingertip and let out a soft, reassured chime. In that quiet moment, a sleeping toy began to live a time all its own.'
      }
    }
  },

  ch0_06_workshop_new_life: {
    title: 'A New Life in Stardust Workshop',
    locationLabel: 'Stardust Workshop',
    steps: {
      c0_06_1: {
        text: 'Hopping down from the workbench, {{starter.name}} began exploring the workshop without waiting for a single command, taking in the warm lamps and cozy scents all on its own.'
      },
      c0_06_sim_on: {
        text: '“Hehe, looks like every corner caught your eye. Nap wherever you like, play whenever you feel like it—you can live at your own pace here.”'
      },
      c0_06_sim_off: {
        text: '“It’s so calm and cozy in here. Whenever we’re tired we can rest together, and once we’re ready, let’s go see the world outside.”'
      },
      c0_06_2: {
        text: 'For now, the other two toys remained peacefully asleep upon the storage shelf. Once the forest grew lively again, their turn to awaken would surely come.'
      }
    }
  },

  ch0_07_forest_investigation_lead: {
    title: 'Clues Leading to Sugarstar Forest',
    locationLabel: 'Stardust Workshop',
    steps: {
      c0_07_1: {
        text: 'Tucked into a notebook at the edge of the desk was a ribbon bookmark left by Celestia. Beside it lay a short memo about the region nearest the workshop: Sugarstar Forest.'
      },
      c0_07_2: {
        title: "Celestia's Desk Memo",
        text: '“The sugarflowers of Sugarstar Forest have begun wilting easily over the past few years. Check the state of Sugarflower Spring deep in the woods, and observe both local materials and the wild Toymel.”'
      },
      c0_07_3: {
        text: '“The forest flowers are losing their strength… Hey, {{starter.name}}, once we’re ready, want to head out and check on Sugarstar Forest together?”'
      },
      c0_07_4: {
        text: 'And so began the research days of Titi and her very first companion. First up: setting out from the workshop to explore Sugarstar Forest.'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Chapter 1: Dreams Lit in Sugarflowers (ch1 — 6 events)
     ------------------------------------------------------------------------ */
  ch1_01_forest_arrival: {
    title: 'Into Sugarstar Forest',
    locationLabel: 'Sugarstar Forest · Workshop Trailhead',
    steps: {
      c1_01_1: {
        text: 'Beyond the workshop’s back door, a narrow trail wound beneath sweet-scented trees. Yet the sugarflowers lining the path looked pale, their petals drooping low.'
      },
      c1_01_2: {
        text: '“So this is Sugarstar Forest… It’s so pretty, yet the dappled sunlight feels just a little bit lonely.”'
      },
      c1_01_3: {
        text: '“Don’t push yourself too hard, {{leader.name}}. Let’s gather materials, watch the forest closely, and make our way toward Sugarflower Spring.”'
      }
    }
  },

  ch1_02_fading_sugar_light: {
    title: 'Dimming Dreamlight',
    locationLabel: 'Sugarstar Forest',
    steps: {
      c1_02_1: {
        text: 'When Titi touched the stem of a wilting sugarflower, the soil beneath it was cool and moist. This wasn’t simple thirst—the pale dreamlight dwelling within the petals themselves was fading away.'
      },
      c1_02_2: {
        text: 'Titi opened her research notebook and jotted down her very first hypothesis.',
        options: {
          flow: 'Maybe the stream of dreams reaching the forest has grown thin',
          balance: 'Maybe the balance between the forest creatures and the spring has shifted'
        }
      },
      c1_02_br_a: {
        text: '“If there’s plenty of water and they’re still drooping, then what’s missing must be dream energy—Yumel. Checking the spring deeper in should give us a clue.”'
      },
      c1_02_br_b: {
        text: '“It’s not just the flowers—the whole rhythm of the forest feels slowed down. Let’s keep an eye on the wild Toymel and the spring together.”'
      },
      c1_02_end: {
        text: 'With every small observation she recorded, Titi’s eyes grew less like those of an apprentice mender and more like those of a true researcher.'
      }
    }
  },

  ch1_03_wild_toimel_encounter: {
    title: 'Wild Companions of the Woods',
    locationLabel: 'Sugarstar Forest · Sheep-Shaded Grove',
    steps: {
      c1_03_1: {
        text: 'Deep in the sweet-scented shade of the leaves, a small silhouette bobbed gently. This wasn’t a companion awakened in the workshop—it was a wild {{wild.name}}, born naturally from the dreams of the forest.'
      },
      c1_03_2: {
        text: 'As Titi and her companions watched quietly from a respectful distance, the wild {{wild.name}} nibbled a forest berry, circled gently around a drooping blossom, and hopped lightly back into the shade.'
      },
      c1_03_3: {
        text: '“I didn’t awaken them at all, yet they’re living whole lives of their own right here in the woods.”'
      },
      c1_03_4: {
        text: '“Right, {{leader.name}}? Toymel aren’t anyone’s tools—they’re living beings who feel and choose for themselves. If the forest regains its warmth, these little ones will live even more freely.”'
      }
    }
  },

  ch1_04_sugar_spring_research: {
    title: 'Trouble at Sugarflower Spring',
    locationLabel: 'Sugarstar Forest · Sugarflower Spring',
    steps: {
      c1_04_1: {
        text: 'Nestled in the heart of the woods, Sugarflower Spring held clear, still water—yet the crystal cradle at its center stood empty and hushed.'
      },
      c1_04_2: {
        text: '“So this is the spring that nurtures the forest’s dreams. Comparing it with my notes, the missing crystal has weakened the cycle that generates Yumel.”'
      },
      c1_04_3: {
        text: '“{{helper.name}}, once we’ve finished our forest surveys and gathered a Sugar Crystal, let’s bring the light back to this spring together.”'
      }
    }
  },

  ch1_05_spring_repair_reserved: {
    title: 'A Faint Spark in the Spring',
    locationLabel: 'Sugarstar Forest · Sugarflower Spring',
    steps: {
      c1_05_1: {
        text: 'Setting a Sugar Crystal into the heart of the spring, Titi tuned the basin gently with {{helper.name}}’s help. From beneath the ripples, a single warm drop of golden light drifted upward.'
      },
      c1_05_2: {
        text: '“A warm response came back! It’s only just taken hold, though—let’s head safely back to the workshop and finalize our tuning record.”'
      }
    }
  },

  ch1_06_forest_restored: {
    title: 'Dreams Lit in Sugarflowers',
    locationLabel: 'Sugarstar Forest · Stardust Workshop',
    steps: {
      c1_06_1: {
        text: 'The moment Titi returned safely to Stardust Workshop and completed her tuning log for the spring, every sugarflower beyond the window burst into a soft, luminous bloom.'
      },
      c1_06_2: {
        text: '“Warm dreamlight is spilling right out of the blossoms…!”'
      },
      c1_06_3: {
        text: 'Bathed in the returning glow, wild Toymel darted playfully among the petals, and the whole forest seemed to draw a deep, relieved breath.'
      },
      c1_06_phen: {
        text: 'High above the canopy, a luminous magical phenomenon shimmered softly in answer to the returning Yumel, tracing bright pathways through the breeze.'
      },
      c1_06_4: {
        text: '“Look, {{leader.name}}! The dreamlight born in the forest is drifting gently up into the sky… Wait—it breaks off somewhere up among the clouds.”'
      },
      c1_06_5: {
        text: '“I want to know where that light is supposed to travel. Next, let’s go investigate Marshmallow Cloudsea!”'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Chapter 2: Beyond the Rainbow (ch2 — 6 events)
     ------------------------------------------------------------------------ */
  ch2_01_cloud_arrival: {
    title: 'At the Cloud Pier',
    locationLabel: 'Marshmallow Cloudsea · Cloud Pier',
    steps: {
      c2_01_1: {
        text: 'Soft white billows stretched underfoot across Marshmallow Cloudsea. The pale light rising from the forest lost its way mid-sky here, scattering into fine drifting mist.'
      },
      c2_01_2: {
        text: '“Whoa, even way up in the sky the breeze feels so warm… Look, though—that rainbow snaps off right in the middle.”'
      },
      c2_01_3: {
        text: 'At the broken tip of the rainbow, tiny cloud songbirds rested their wings, gazing quietly across the open sky they could no longer cross.'
      }
    }
  },

  ch2_02_broken_rainbow: {
    title: 'Severed Wind Paths',
    locationLabel: 'Marshmallow Cloudsea',
    steps: {
      c2_02_1: {
        text: 'Measuring the breeze rushing through the rift in the clouds, Titi saw that the wind itself was still alive—only the rainbow bridge that carried dream particles had been cut short.'
      },
      c2_02_2: {
        text: '“The dreams born in the forest used to ride these winds and rainbows out to other regions. No wonder the places beyond aren’t receiving any light when the path stops here…”'
      }
    }
  },

  ch2_03_flight_discovery: {
    title: 'Horizons Opened by Wings',
    locationLabel: 'Marshmallow Cloudsea',
    steps: {
      c2_03_1: {
        text: 'To scout past the cloud rift, {{helper.name}} read the shifting air currents gracefully, surveying a distant ridge Titi could never have reached alone before returning to her side.'
      },
      c2_03_2: {
        text: '“Because there are companions who can travel so far, we get to discover sights we never would have known on our own.”'
      },
      c2_03_3: {
        text: 'Watching her companion and the cloudsea birds ride the breeze so freely, a quiet thought crossed Titi’s mind.',
        options: {
          trust: 'They must be happier moving on their own strength than kept locked safely in the workshop',
          together: 'Even when they fly far away, knowing they have a home to return to is what brings peace'
        }
      },
      c2_03_br_a: {
        text: '“Maybe protecting someone doesn’t mean keeping them tethered by your side forever. I want us to have a bond where I can trust their strengths and cheer them on.”'
      },
      c2_03_br_b: {
        text: '“Yes. Soaring wherever their heart leads, and coming back with an ‘I’m home’ to share the sights they found—how wonderful if Stardust Workshop can be that kind of place.”'
      },
      c2_03_end: {
        text: 'Living beings with different gifts moving freely, yet supporting one another as companions—the seed of that harmony quietly took root in Titi’s heart.'
      }
    }
  },

  ch2_04_tuning_similarity: {
    title: 'The Rainbow Loom and Workshop Craft',
    locationLabel: 'Marshmallow Cloudsea · Rainbow Loom',
    steps: {
      c2_04_1: {
        text: 'Deep in the Cloudsea stood the Rainbow Loom. The moment Titi examined the tuning dial and etched gears inside, she caught her breath.'
      },
      c2_04_2: {
        text: '“Wait a second… This tuning mechanism uses the exact same resonance theory as the workshop’s arcane bench—and my Enchanted Heart Key!”'
      },
      c2_04_3: {
        text: 'When she held the Heart Key close, the loom’s resonance needle quivered faintly in reply. The regional mechanisms of Yumelia and her grandmother’s workshop were undeniably linked.'
      },
      c2_04_4: {
        text: '“Did Grandma study this sky mechanism too, back then…? First, let’s mend the loom with Rainbow Dewdrops and Cloud Fluff.”'
      }
    }
  },

  ch2_05_loom_repair_reserved: {
    title: 'Threads of Light Rewoven',
    locationLabel: 'Marshmallow Cloudsea · Rainbow Loom',
    steps: {
      c2_05_1: {
        text: 'Placing Rainbow Dewdrops and Cloud Fluff into the loom, Titi harmonized the wind dial alongside {{helper.name}}. Seven slender threads of light began stretching out across the open sky.'
      },
      c2_05_2: {
        text: '“It’s starting to connect! Let’s bring these tuning notes back to the workshop and stabilize the rainbow for good.”'
      }
    }
  },

  ch2_06_cloud_restored: {
    title: 'Winds Reaching Beyond the Rainbow',
    locationLabel: 'Marshmallow Cloudsea · Stardust Workshop',
    steps: {
      c2_06_1: {
        text: 'Once the Rainbow Loom’s tuning log was finalized in the workshop, a sweeping rainbow bridge blazed back to life across the Cloudsea, and the little cloud birds took wing in joyous arcs.'
      },
      c2_06_2: {
        text: '“The rainbow reaches all the way to where they fly. Those little ones won’t lose their way anymore.”'
      },
      c2_06_3: {
        text: '“Dreams born in the forest travel out across the Cloudsea’s rainbow… Following where the light descends, it looks like it dips deep underground—into Jewelglow Caverns.”'
      },
      c2_06_4: {
        text: '“Let’s go see what happens to the dreamlight once it reaches the caverns. I bet the next piece of Grandma’s research is waiting down there, too.”'
      }
    }
  }
};
