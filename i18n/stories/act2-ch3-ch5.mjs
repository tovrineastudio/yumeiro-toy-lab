/* ==========================================================================
   ENGLISH STORY LOCALIZATION — ACT 2 (CH.3, CH.4, CH.5 — 22 EVENTS)
   ========================================================================== */

export const STORIES_ACT2_EN = {
  /* ------------------------------------------------------------------------
     Chapter 3: Memories Sleeping in Crystal (ch3 — 7 events)
     ------------------------------------------------------------------------ */
  ch3_01_cavern_arrival: {
    title: 'At the Azure Mine Mouth',
    locationLabel: 'Jewelglow Caverns · Azure Mine Mouth',
    steps: {
      c3_01_1: {
        text: 'Cool, crystal-clear air drifted through Jewelglow Caverns. The facets hanging from the vaulted ceiling kept their luminous shapes, yet the whole chamber felt hushed in a deep slumber.'
      },
      c3_01_2: {
        text: '“So this is the cavern where dreams gather. Watch your step as we head in, {{leader.name}}.”'
      }
    }
  },

  ch3_02_silent_crystals: {
    title: 'Crystals Holding Their Light',
    locationLabel: 'Jewelglow Caverns',
    steps: {
      c3_02_1: {
        text: 'When Titi held a soft light to a fractured crystal face, she saw old dreamlight packed densely inside its core. The crystals weren’t empty—they were brimming, unable to release their glow.'
      },
      c3_02_2: {
        text: '“How strange… The caverns are so dim, yet there’s plenty of Yumel sleeping right inside the crystal hearts. Why isn’t it reaching the outside?”'
      }
    }
  },

  ch3_03_crystal_flow_research: {
    title: 'Crystal Lattices and Yumel Conduits',
    locationLabel: 'Jewelglow Caverns · Interlocking Crystal Gate',
    steps: {
      c3_03_1: {
        text: 'Tracing the crystal veins and Yumel conduits alongside {{helper.name}}, Titi discovered that while the intake gates stood open, every outlet meant to return light gently to the world had been sealed shut.'
      },
      c3_03_2: {
        text: '“Thank you, {{helper.name}}—now the whole mechanism makes sense. The crystals weren’t broken; they were deliberately tuned to hold everything inside.”'
      }
    }
  },

  ch3_04_celestia_storage_notes: {
    title: "Celestia's Preservation Notes",
    locationLabel: 'Jewelglow Caverns',
    steps: {
      c3_04_1: {
        text: 'Inside a moisture-sealed case beside the crystal pillars lay a bound manuscript bearing the same emblem as Stardust Workshop. Its neat, deliberate handwriting was unmistakably her grandmother’s.'
      },
      c3_04_2: {
        title: "Celestia's Cavern Survey Log",
        portraitRightName: 'Celestia (Past Record)',
        text: '“Due to aging circulation mechanisms, severe Yumel leakage has been detected across the regions. Left unchecked, even the Dream Cores within forgotten toys will fade away. I have adjusted the crystal pillars to store the escaping dreams temporarily. However, recalibrating the release conduits will be essential before this energy can safely flow again.”'
      },
      c3_04_3: {
        text: '“Grandma sheltered the fading dreams down here to keep them from disappearing… But why was the release conduit left unfinished?”'
      }
    }
  },

  ch3_05_storage_vs_circulation: {
    title: 'To Preserve, and to Let Flow',
    locationLabel: 'Jewelglow Caverns · Silent Crystal Pillar',
    steps: {
      c3_05_1: {
        text: 'At the heart of the caverns rose the Silent Crystal Pillar. Layered across its glassy facets were echoes of cherished memories alongside quiet bands of sleeping Yumel.'
      },
      c3_05_2: {
        text: '“The dreams never vanished. They’re right here—just cut off from the places that need them.”'
      },
      c3_05_choice: {
        text: 'Standing before the sealed light of the pillar, Titi weighed what it truly meant to protect something—and what it meant to let it circulate.',
        options: {
          preserve: 'Keeping old memories safe and unbroken truly matters too',
          circulate: 'Instead of locking it all away, I want this light to flow back to the living world'
        }
      },
      c3_05_br_a: {
        text: '“Right… I can’t just recklessly unravel the memory fragments Grandma worked so hard to shelter here. Let’s find a way to keep those echoes intact.”'
      },
      c3_05_br_b: {
        text: '“Yes. If the light stays trapped in here forever, the forest and Cloudsea will grow lonely all over again. Let’s gently open the flow without harming a single memory.”'
      },
      c3_05_3: {
        text: '“Besides, we don’t have to burn up the memories themselves! We can leave the memory echoes resting safely in the crystal, and only return the overflowing Yumel gently to the cycle.”'
      },
      c3_05_4: {
        text: 'Preserving memories and letting energy circulate were two different things. Passing light to the future without erasing the past—holding that quiet certainty, Titi turned to mend the pillar.'
      }
    }
  },

  ch3_06_pillar_repair_reserved: {
    title: 'A Pulse Returning to the Pillar',
    locationLabel: 'Jewelglow Caverns · Silent Crystal Pillar',
    steps: {
      c3_06_1: {
        text: 'Setting a Luminous Crystal into the pillar’s cradle, Titi eased open the release valve with {{helper.name}}’s help. A clear azure light began pulsing softly through the core.'
      },
      c3_06_2: {
        text: '“It’s starting to flow smoothly! Let’s bring this balanced tuning back to the workshop and finish setting it in place.”'
      }
    }
  },

  ch3_07_cavern_restored: {
    title: 'Glow Like Cherished Glass Marbles',
    locationLabel: 'Jewelglow Caverns · Stardust Workshop',
    steps: {
      c3_07_1: {
        text: 'With the Silent Crystal Pillar fully restored, a gentle radiance filled the caverns. Without disturbing a single sleeping memory, a calm stream of Yumel welled up from the depths.'
      },
      c3_07_2: {
        text: '“Every single crystal looks like a glass marble someone cherished long ago.”'
      },
      c3_07_3: {
        text: '“Born in the forest, carried across the Cloudsea, stored gently in the caverns… Next, the light flows through underground springs straight into Mermaid’s Soda Lake.”'
      },
      c3_07_4: {
        text: '“Let’s go see how all these different kinds of dreams resonate together in the lake.”'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Chapter 4: The Lake Where Two Dreams Resonate (ch4 — 7 events)
     ------------------------------------------------------------------------ */
  ch4_01_lake_arrival: {
    title: 'Hush Along Bubble Shore',
    locationLabel: "Mermaid's Soda Lake · Bubble Shore",
    steps: {
      c4_01_1: {
        text: 'Pearlescent bubbles popped softly along the edge of Mermaid’s Soda Lake. From the clear depths rose scattered notes—like fragments of an old song—drifting up one by one before fading.'
      },
      c4_01_2: {
        text: '“What a lovely lake… Still, the waves sound a little wistful. Every note is ringing on its own, without weaving into a chord yet.”'
      }
    }
  },

  ch4_02_quiet_waters: {
    title: 'Submerged Mechanisms and Broken Melodies',
    locationLabel: "Mermaid's Soda Lake",
    steps: {
      c4_02_1: {
        text: 'Peering down at the underwater resonance pipes from the shallows, Titi found every shell and current valve intact—yet the tuning plate meant to pass melodies between them lay silent.'
      },
      c4_02_2: {
        text: '“Here, dreams from the forest, the clouds, and the caverns all become different voices and blend together. Let’s study both the underwater mechanisms and the singing shells.”'
      }
    }
  },

  ch4_03_shell_resonance_study: {
    title: 'Resonance Carried by Shells',
    locationLabel: "Mermaid's Soda Lake · Mermaid Cloister",
    steps: {
      c4_03_1: {
        text: 'When {{helper.name}} echoed the waterside shells with its own gift, bubbles across the water trembled in reply, sending an unexpectedly warm harmony gliding across the lake.'
      },
      c4_03_2: {
        text: '“Did you hear that?! It wasn’t about repeating the exact same note—when different pitches and different strengths meet, the whole lake answers back!”'
      }
    }
  },

  ch4_04_symbiosis_research: {
    title: 'Dawn of Studies in Living Harmony',
    locationLabel: "Mermaid's Soda Lake",
    steps: {
      c4_04_1: {
        text: '“Places a single voice could never reach open right up when different sounds overlap.”'
      },
      c4_04_friend: {
        text: 'Titi suddenly recalled the gentle days back in Stardust Workshop, watching {{friendPair.petA.name}} and {{friendPair.petB.name}} naturally draw close until they became “{{friendPair.label}}.”'
      },
      c4_04_common_note: {
        text: 'Memories of her companions—each with different attributes and abilities, supporting one another through every expedition—overlapped seamlessly with the lake’s rising chord.'
      },
      c4_04_2: {
        text: '“Nobody needs to be reshaped into the same mold. Different lives resonating with one another and with the world around them to birth new dreams… I want to record this as my own field: Studies in Living Harmony.”'
      }
    }
  },

  ch4_05_tuning_trace: {
    title: 'Traces of a Grand Seal',
    locationLabel: "Mermaid's Soda Lake · Seashell Stage",
    steps: {
      c4_05_1: {
        text: 'Tucked behind the Seashell Stage inside a watertight cylinder lay an older observation log. Its entries spoke of an event far larger than simple age or wear.'
      },
      c4_05_2: {
        title: "Lakeside Observation Log (Celestia's Hand)",
        text: '“Immediately following the large-scale sealing of the world’s dream conduits, resonance across Soda Lake declined sharply. Leakage was halted, yet the cost of severing intersecting dream streams is far too heavy. Full records have been archived in Moonhare Garden.”'
      },
      c4_05_3: {
        text: '“A large-scale sealing…? It wasn’t only aging machinery in the caverns—someone deliberately shut down the flow. And if Grandma knew about it and hid the full records in the garden…”'
      },
      c4_05_4: {
        text: '“Let’s not jump to conclusions before we see for ourselves. First, let’s mend the Seashell Stage and bring the lake’s song back.”'
      }
    }
  },

  ch4_06_stage_repair_reserved: {
    title: 'Returning Waterside Harmony',
    locationLabel: "Mermaid's Soda Lake · Seashell Stage",
    steps: {
      c4_06_1: {
        text: 'Returning Singing Shells and Pearls to the stage, Titi let {{helper.name}}’s clear resonance carry through them. Across the lake, shimmering bubbles began tapping out a lively rhythm.'
      },
      c4_06_2: {
        text: '“What a radiant chord…! Let’s head safely back to Stardust Workshop and anchor this resonance for good.”'
      }
    }
  },

  ch4_07_lake_restored: {
    title: 'Chorus of the Whole Lake',
    locationLabel: "Mermaid's Soda Lake · Stardust Workshop",
    steps: {
      c4_07_1: {
        text: 'With the Seashell Stage formally restored, dreams of every hue braided together into a luminous chorus echoing across the water.'
      },
      c4_07_2: {
        text: '“The whole lake is singing along with the melody of the sunken toys.”'
      },
      c4_07_3: {
        text: '“Next is Moonhare Garden… the place of moonflowers and memory where Grandma stored her records. Some blossoms only open at night, so let’s pay close attention to the time of day when we explore.”'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Chapter 5: The Moonclock and Grandma's Letter (ch5 — 8 events)
     ------------------------------------------------------------------------ */
  ch5_01_garden_arrival: {
    title: 'Through the Laurel Gate',
    locationLabel: 'Moonhare Garden · Laurel Gate',
    steps: {
      c5_01_1: {
        text: 'A quiet silver hush bathed Moonhare Garden—the sanctuary where echoes of past dreams rested gently, waiting for the turning of time to pass them onward.'
      },
      c5_01_2: {
        text: '“The air feels so crisp and still… The records say moonflowers bloom at night, so let’s observe how the garden changes between day and night, {{leader.name}}.”'
      }
    }
  },

  ch5_02_moonflowers_and_night: {
    title: 'Moonflowers and Night Memories',
    locationLabel: 'Moonhare Garden · Slumbering Flowerbed',
    steps: {
      c5_02_1: {
        text: 'Only under night’s quiet touch do the moonflower buds unfold, cradling fragments of older dreams—Dream Echoes—like drops of silver dew.'
      },
      c5_02_2: {
        text: '“So Dream-Reading doesn’t prophesy the future—it reads the echoes of past dreams resting here and the flow of the present. Because the Moonclock stopped, that whole rhythm fell out of tune.”'
      }
    }
  },

  ch5_03_moonclock_structure: {
    title: 'Anatomy of the Halted Moonclock',
    locationLabel: 'Moonhare Garden · Halted Moonclock',
    steps: {
      c5_03_1: {
        text: 'Deep in the garden stood the tall Moonclock. Its slender hands had frozen directly before a keyhole carved with grooves matching the Enchanted Heart Key down to the finest notch.'
      },
      c5_03_2: {
        text: '“This keyhole… It’s the exact same shape as my Enchanted Heart Key. Grandma must have come all the way here with this key…”'
      }
    }
  },

  ch5_04_celestia_dream_echo: {
    title: 'A Dream Echo in the Moonlight',
    locationLabel: 'Moonhare Garden',
    steps: {
      c5_04_1: {
        text: 'The moment Titi read the night’s dream log, dew upon the moonflowers shimmered and a familiar voice drifted softly into the air. Not a living spirit—merely a Dream Echo, a spoken memory imprinted upon the garden long ago.'
      },
      c5_04_2: {
        speaker: "Celestia's Dream Echo",
        portraitRightName: 'Celestia (Dream Echo)',
        text: '“…So these little ones never lose their dreams again, I have no choice but to halt the flow for now.”'
      },
      c5_04_3: {
        text: '“Grandma…?! No—it’s a Dream Echo left behind by an old memory… Words she whispered to herself all alone, back then.”'
      },
      c5_04_4: {
        speaker: "Celestia's Dream Echo",
        text: '“…I’m sorry. I know sealing the paths makes it harder for new dreams to grow. Still, better that than watching you vanish… I must find a way to restore the flow—I promise.”'
      },
      c5_04_5: {
        text: 'Without answering any question, the silver motes dissolved gently back into the petals—leaving only the aching sincerity of that trembling voice resting heavy in Titi’s heart.'
      }
    }
  },

  ch5_05_truth_of_great_seal: {
    title: 'Truth of The Great Dreamseal',
    locationLabel: 'Moonhare Garden',
    steps: {
      c5_05_1: {
        text: 'When Titi compared the echo’s words with the research record tucked inside the Moonclock’s base, every scattered clue at last joined into a single line.'
      },
      c5_05_2: {
        title: "Celestia's Record: On The Great Dreamseal",
        portraitRightName: 'Celestia (Research Record)',
        text: '“Yumel began draining rapidly from the aging circulation mechanisms, weakening the Dream Cores of forgotten toys and Toymel alike. As an emergency safeguard, I used the Enchanted Heart Key to close each regional conduit—what I came to call The Great Dreamseal.”'
      },
      c5_05_3: {
        title: "Celestia's Record (Continued)",
        text: '“Through this measure, countless fading dreams were preserved. Yet the longer the seal endured, the more the world’s dream generation and resonance withered. Mending the devices alone is not enough—and before I can complete a safe restoration method, my own time is running short.”'
      },
      c5_05_4: {
        text: '“It was Grandma who stopped the world’s dream flow… Not because she wanted to hurt Yumelia, though. She made that heartbreaking choice to keep the fading toys and Toymel from disappearing…”'
      }
    }
  },

  ch5_06_titi_conflict: {
    title: 'The Wish to Protect, the Courage to Open',
    locationLabel: 'Moonhare Garden',
    steps: {
      c5_06_1: {
        text: 'Titi closed her fingers tightly around the Enchanted Heart Key at her chest. Beside her, {{leader.name}}’s quiet warmth made her heart ache all the more.'
      },
      c5_06_2: {
        text: '“Honestly, I understand how Grandma felt… If I watched {{leader.name}}’s light starting to fade right in front of me, I might have tried to seal everything away just to keep you safe, too.”'
      },
      c5_06_3: {
        text: 'Precisely because she understood, Titi searched quietly for her own answer.',
        options: {
          empathy: 'Because Grandma protected them back then, I was able to meet my companions today',
          forward: 'I want us to find a new way to protect them—one that doesn’t lock them away'
        }
      },
      c5_06_br_a: {
        text: '“Yes… Because Grandma held onto those fading dreams with all her might, the little ones in Stardust Workshop could wake up today. I never want to reject that kindness.”'
      },
      c5_06_br_b: {
        text: '“Cherishing a life and giving it the freedom to grow can go hand in hand. The forest, the Cloudsea, the caverns, the lake—my companions showed me that every step of the way.”'
      },
      c5_06_end: {
        text: '“Let’s mend the Moonclock and read the rest of Grandma’s restoration notes. She wrote in her letter that I could choose for myself—so this research is my own choice now.”'
      }
    }
  },

  ch5_07_moonclock_repair_reserved: {
    title: 'Hands of the Moon Stirring Again',
    locationLabel: 'Moonhare Garden · Halted Moonclock',
    steps: {
      c5_07_1: {
        text: 'Offering a Moonflower and Night Dew to the clockface, Titi turned the Enchanted Heart Key together with {{helper.name}}. With a clear, silver chime, the halted hands of the Moonclock began to turn.'
      },
      c5_07_2: {
        text: '“The light of the key and the garden’s moonlight are blending together… Let’s hurry back to the workshop and complete the Moonclock’s tuning record!”'
      }
    }
  },

  ch5_08_garden_restored: {
    title: 'The Same Light as the Key, and the Final Destination',
    locationLabel: 'Moonhare Garden · Stardust Workshop',
    steps: {
      c5_08_1: {
        text: 'With the Moonclock formally restored, a calm turning of time returned to Moonhare Garden. Tangled Dream Echoes settled gently into order, unlocking the sealed index of Celestia’s restoration studies.'
      },
      c5_08_2: {
        text: '“The dreams sleeping inside the flowers have woken up. They shine with the exact same light as the workshop key.”'
      },
      c5_08_3: {
        text: '“Now that all five regional mechanisms are restored, we can safely restart the central regulator… Our final destination is the Amusement Park of Forgotten Dreams.”'
      },
      c5_08_4: {
        text: '“We’re not only carrying on Grandma’s work. Trusting the living strength we’ve discovered together, let’s reconnect the world’s Dream Cycle once more!”'
      }
    }
  }
};
