/* ==========================================================================
   ENGLISH STORY LOCALIZATION — VER.3.2 EMERGENT STORY TEMPLATES (36 EVENTS)
   Preserves all {{emergent.*}} and {{focus.*}} dynamic template slots.
   ========================================================================== */

export const STORIES_EMERGENT_EN = {
  // 1-3: Lab Magical Phenomenon (phenomenon:lab)
  em_01_lab_phenomenon_glow: {
    title: '{{emergent.phenomenonName}} in the Workshop',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Afterglow of Magic'},
      s5: {text: '{{emergent.leadLine}}'},
      s6: {
        title: 'Observed Phenomenon · {{emergent.phenomenonName}}',
        text: '{{emergent.summary}} {{emergent.causeLine}}'
      },
      s7: {
        text: '“{{emergent.toneLine}} Nobody commanded this to happen—it’s a glow born naturally from everyday life in our workshop.”'
      }
    }
  },
  em_02_lab_phenomenon_harmony: {
    title: 'A Little Resonance Sung by Daily Life',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Resonating Room'},
      s4: {text: '{{emergent.leadLine}}'},
      s5: {
        text: '{{emergent.causeLine}} The gentle presence of {{emergent.phenomenonName}} filled every corner of the room.'
      },
      s6: {
        text: '“{{emergent.toneLine}} All our little everyday moments add up to magic this tender.”'
      }
    }
  },
  em_03_lab_phenomenon_causal: {
    title: 'A Miracle Grown from One Small Act',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Record of Ripples'},
      s5: {text: '{{emergent.causeLine}}'},
      s6: {
        text: 'From that modest beginning, {{emergent.phenomenonName}} blossomed quietly inside the workshop.'
      },
      s7: {
        text: '“{{emergent.toneLine}} Unexpected threads linking together like this can only happen in a truly living world.”'
      }
    }
  },

  // 4-6: Region Magical Phenomenon (phenomenon:region)
  em_04_region_phenomenon_wonder: {
    title: '{{emergent.phenomenonName}} Over {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Field Notes · {{emergent.placeName}}'},
      s5: {text: '{{emergent.leadLine}}'},
      s6: {
        title: 'Regional Phenomenon · {{emergent.phenomenonName}}',
        text: '{{emergent.summary}} {{emergent.causeLine}}'
      },
      s7: {
        text: '“{{emergent.toneLine}} It feels as though {{emergent.placeName}} itself answered the steps we walked together.”'
      }
    }
  },
  em_05_region_phenomenon_echo: {
    title: 'Afterglow Carried Home from Afar',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Looking Back'},
      s4: {
        text: 'Even after returning to the workshop, the memory of {{emergent.phenomenonName}} observed in {{emergent.placeName}} lingered warmly beside {{emergent.actorNames}}.'
      },
      s5: {text: '{{emergent.causeLine}}'},
      s6: {
        text: '“{{emergent.toneLine}} When the season turns, let’s travel back and visit that place again.”'
      }
    }
  },
  em_06_region_phenomenon_archive: {
    title: '{{emergent.phenomenonName}} Preserved in the Notes',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Archived Observation'},
      s3: {title: 'Preserved Phenomenon Note', text: '{{emergent.summary}}'},
      s4: {
        text: '“Even when tiny details fade with time, the unmistakable memory of seeing that light in {{emergent.placeName}} stays right here.”'
      }
    }
  },

  // 7-9: Social First Meeting (social:first_meeting)
  em_07_social_first_hello: {
    title: 'First Hello Between {{emergent.actorNames}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · First Meeting'},
      s4: {text: '{{emergent.leadLine}}'},
      s5: {text: '{{emergent.summary}}'},
      s6: {
        text: '“{{emergent.toneLine}} Let’s watch gently and see what kind of friendship grows from here.”'
      }
    }
  },
  em_08_social_first_cautious: {
    title: 'A Gentle, Unhurried Introduction',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Quiet Meeting'},
      s4: {
        text: 'Rather than rushing closer, {{emergent.actorNames}} took their time sensing each other’s presence as they met for the first time.'
      },
      s5: {
        text: '“There’s no rush at all. A meeting that honors each other’s pace is a lovely way to begin.”'
      }
    }
  },
  em_09_social_first_spark: {
    title: 'A Small Sign of Kindred Spirits',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Lively Greeting'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {
        text: '“{{emergent.toneLine}} You only just met, yet there’s already such a cheerful rhythm between you.”'
      }
    }
  },

  // 10-12: Social Milestone (social:milestone)
  em_10_social_milestone_bond: {
    title: 'A Milestone in a Growing Bond',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Friendship Milestone'},
      s5: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s6: {text: '{{emergent.causeLine}}'},
      s7: {
        text: '“{{emergent.toneLine}} Because you nurtured this bond in your own time, it’s as natural as it is strong.”'
      }
    }
  },
  em_11_social_milestone_quiet: {
    title: 'Side by Side Without a Word',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Quiet Trust'},
      s4: {
        text: 'You could tell from the calm comfort between {{emergent.actorNames}} that genuine trust had quietly taken root.'
      },
      s5: {
        text: '“{{emergent.toneLine}} Seeing warm friendships bloom in every corner of the workshop makes me so happy.”'
      }
    }
  },
  em_12_social_milestone_archive: {
    title: 'Tracing the Footsteps of Friendship',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Memory Record'},
      s3: {title: 'Kept Memory of Friendship', text: '{{emergent.summary}}'},
      s4: {
        text: '“Reading back through our daily notes reminds me that every bond here grew out of their own genuine days together.”'
      }
    }
  },

  // 13-15: Pet Awakened (pet:awakened)
  em_13_awaken_welcome: {
    title: 'The Day a New Heartbeat Lit',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Awakening Record'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {
        text: '“{{emergent.toneLine}} I’ll make sure the very moment you first opened your eyes stays safely in our album.”'
      }
    }
  },
  em_14_awaken_first_look: {
    title: 'First Look Around Stardust Workshop',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · New Companion'},
      s4: {
        text: 'Having just awakened, {{emergent.actorNames}} gazed curiously at the workshop’s windows and shelves. From that moment on, a brand-new story uniquely their own began.'
      },
      s5: {
        text: '“I wonder what favorite things you’ll discover here. No need to hurry—let’s enjoy our days together slowly.”'
      }
    }
  },
  em_15_awaken_quiet_breath: {
    title: 'Memory of a Quiet First Blink',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Gentle Awakening'},
      s4: {
        text: '{{emergent.summary}} Surrounded by calm light, a tiny new life took its very first breath.'
      },
      s5: {
        text: '“Even the quiet hush of the day we met is a treasure I want to keep forever.”'
      }
    }
  },

  // 16-18: Pet Evolved (pet:evolved)
  em_16_evolved_continuity: {
    title: 'An Evolution Grown from Shared Days',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Memory of Evolution'},
      s5: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s6: {
        text: '“{{emergent.toneLine}} Even though your form has blossomed, every memory we walked through together is still woven right inside you.”'
      }
    }
  },
  em_17_evolved_new_stride: {
    title: 'Trying Out a Brand-New Stride',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · After Growth'},
      s4: {
        text: 'Newly evolved, {{emergent.actorNames}} took a leisurely lap around the workshop to test their new form and glow, then came right back to Titi just as before.'
      },
      s5: {
        text: '“Growing and changing isn’t something sad at all—it’s a bright future unfolding right before our eyes.”'
      }
    }
  },
  em_18_evolved_archive: {
    title: 'Record of a Growing Milestone',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Growth Record'},
      s3: {title: 'Evolution Note', text: '{{emergent.summary}}'},
      s4: {
        text: '“Let’s never forget how brightly the workshop shone on that day.”'
      }
    }
  },

  // 19-21: Pet Fused (pet:fused)
  em_19_fused_new_life: {
    title: 'A Brand-New Life Born of Two Dreams',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Dream Fusion Birth'},
      s5: {
        text: '{{emergent.summary}} Not a continuation of anyone else’s memories, an altogether new individual has arrived in Stardust Workshop.'
      },
      s6: {
        text: '“{{emergent.toneLine}} From page one onward, let’s build memories that belong solely to you.”'
      }
    }
  },
  em_20_fused_first_wonder: {
    title: 'The Workshop Through Brand-New Eyes',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · First Steps'},
      s4: {
        text: 'Born through Dream Fusion, {{emergent.actorNames}} explored the sunlit window and humming shelves at a pace all their own.'
      },
      s5: {
        text: '“There’s no need to compare yourself to anyone. Let’s discover everything {{focus.name}} loves, one day at a time.”'
      }
    }
  },
  em_21_fused_archive: {
    title: 'Birth Chronicle of Interwoven Dreams',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Birth Record'},
      s3: {title: 'Dream Fusion Record', text: '{{emergent.summary}}'},
      s4: {
        text: '“Let’s carefully record the miracle of distinct dreams harmonizing to welcome a brand-new life.”'
      }
    }
  },

  // 22-24: Region First Visit & Restored
  em_22_region_first_step: {
    title: 'The Day We Stepped into {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: '{{emergent.placeName}} · First Expedition'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {
        text: '“{{emergent.toneLine}} The quiet thrill of meeting a brand-new landscape never truly fades.”'
      }
    }
  },
  em_23_region_restored_celebration: {
    title: 'Dreams Returning to {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: '{{emergent.placeName}} · Restoration Record'},
      s5: {text: '{{emergent.summary}} {{emergent.causeLine}}'},
      s6: {
        text: '“{{emergent.toneLine}} The light we rekindled alongside {{emergent.actorNames}} is still circulating through that land even now.”'
      }
    }
  },
  em_24_region_restored_afterglow: {
    title: 'Afterglow of a Restored Region',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Regional Archive'},
      s3: {title: 'Footsteps of Restoration', text: '{{emergent.summary}}'},
      s4: {
        text: '“Every dream path we carefully restored one by one now sustains the entire world.”'
      }
    }
  },

  // 25-27: Skill Reaction in Region (region:skill_reaction)
  em_25_skill_reaction_harmony: {
    title: 'An Ecosystem Moment in {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: '{{emergent.placeName}} · Ecological Response'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {
        text: '“{{emergent.toneLine}} Seeing a companion’s gift harmonize with a region’s nature like that is truly wonderful.”'
      }
    }
  },
  em_26_skill_reaction_causal: {
    title: 'A Shift Awakened by a Special Gift',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Ecology Note'},
      s4: {text: '{{emergent.causeLine}} {{emergent.summary}}'},
      s5: {
        text: '“It’s fascinating how the very face of the world shifts depending on which companions walk beside you.”'
      }
    }
  },
  em_27_skill_reaction_note: {
    title: 'Notes on Wind, Light, and Abilities',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Research Desk'},
      s3: {title: 'Companion Abilities & Ecology', text: '{{emergent.summary}}'},
      s4: {
        text: '“I’d love to stroll through {{emergent.placeName}} again with all sorts of different companions.”'
      }
    }
  },

  // 28-30: Expedition Toy Found & Wildlife Meet
  em_28_toy_found_keepsake: {
    title: 'A Sleeping Toy Found in {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Discovered Toy'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {
        text: '“{{emergent.toneLine}} I’m so glad we found a toy that someone once treasured so deeply.”'
      }
    }
  },
  em_29_wildlife_meet_gentle: {
    title: 'Encountering Wild Kin in {{emergent.placeName}}',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: '{{emergent.placeName}} · Field Observation'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {
        text: '“{{emergent.toneLine}} Seeing the wild Toymel living so freely out there really puts my heart at ease.”'
      }
    }
  },
  em_30_expedition_memory_pair: {
    title: 'A Little Wonder Brought Home',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Travel Tales'},
      s4: {
        text: 'As if recalling what happened in {{emergent.placeName}}, {{emergent.actorNames}} swayed happily back in the workshop.'
      },
      s5: {
        text: '“Reliving the little wonders we discovered on the road once we’re back home is one of the best parts of traveling.”'
      }
    }
  },

  // 31-33: Contest Won (contest:won)
  em_31_contest_applause: {
    title: 'Quiet Pride After the Spotlight',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Celebratory Afternoon'},
      s5: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s6: {
        text: '“{{emergent.toneLine}} More than any prize, seeing {{focus.name}} shine and enjoy themselves makes me happiest of all.”'
      }
    }
  },
  em_32_contest_relaxed: {
    title: 'Back to the Favorite Cushion After Applause',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Rest'},
      s4: {
        text: 'Even after a dazzling turn on stage, {{focus.name}} returned to the workshop and melted right back onto the cushion as usual.'
      },
      s5: {
        text: '“Wonderful job today! Take all the extra rest you’d like.”'
      }
    }
  },
  em_33_contest_archive: {
    title: 'Keepsake Page of a Shining Day',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Keepsake Album'},
      s3: {title: 'Showcase Memory', text: '{{emergent.summary}}'},
      s4: {
        text: '“Let’s tuck this shining moment on stage right into our cherished keepsakes.”'
      }
    }
  },

  // 34-36: Causal Action Origin & General Chain
  em_34_causal_ripple: {
    title: 'Ripples from One Small Gesture',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Small Beginning'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '{{emergent.causeLine}}'},
      s6: {
        text: '“{{emergent.toneLine}} One casual, gentle gesture quietly reaches out and shapes what comes next.”'
      }
    }
  },
  em_35_causal_chain_story: {
    title: 'An Interwoven Day in the Workshop',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Thread of Moments'},
      s4: {
        text: '{{emergent.causeLine}} Inside the workshop, an unscripted chain of little moments breathes with a life of its own.'
      },
      s5: {
        text: '“Wondering what lovely coincidence might blossom next makes me look forward to tomorrow.”'
      }
    }
  },
  em_36_causal_archive_fallback: {
    title: 'A Bookmark Kept Across Time',
    summary: '{{emergent.summary}}',
    locationLabel: 'Stardust Workshop · Emergent Record',
    steps: {
      s1: {label: 'Stardust Workshop · Archive Bookmark'},
      s3: {title: 'Preserved Event Record', text: '{{emergent.summary}}'},
      s4: {
        text: '“Even when fine details drift away, having a true bookmark of what happened lets us recall that warmth anytime we wish.”'
      }
    }
  }
};
