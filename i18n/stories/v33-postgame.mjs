/* ==========================================================================
   ENGLISH STORY LOCALIZATION — VER.3.3 POST-GAME STORY (ARCS 1–6 — 20 EVENTS)
   ========================================================================== */

export const STORIES_POSTGAME_EN = {
  /* ------------------------------------------------------------------------
     Arc 1: A New Morning at the Workshop (pg_arc1 — 3 events)
     ------------------------------------------------------------------------ */
  pg_01_01_new_morning: {
    title: 'A New Morning',
    locationLabel: 'Stardust Workshop · A New Morning',
    summary: 'In Stardust Workshop after the Dream Cycle returns, Titi greets a peaceful morning beyond the end of her mission.',
    steps: {
      pg1_1_1: {
        bgLabel: 'Stardust Workshop',
        text: 'Ever since the dreamlight began circling all six regions again, the morning rays slipping through Stardust Workshop’s window carried a gentler, warmer tint.'
      },
      pg1_1_2: {
        text: '“Good morning, {{leader.name}}… Doesn’t the air feel lighter than usual today?”'
      },
      pg1_1_3: {
        text: 'Atop the workbench, {{leader.name}} twitched its ears and wings contentedly, nudging its nose toward the pale motes of Yumel drifting in from outside.'
      },
      pg1_1_4: {
        text: '“When we finished restoring every place from Sugarstar Forest to the Amusement Park, a small part of me wondered if my job here was finished.”'
      },
      pg1_1_5: {
        text: '“That wasn’t true at all, though! Everyone is still stretching, inventing new games, and living right here—and the world itself is breathing to a brand-new rhythm today.”'
      },
      pg1_1_6: {
        text: 'The morning after a great mission was not an ending, but a quiet beginning. Resting at the corner of the desk lay a brand-new research journal, still unopened.'
      }
    }
  },

  pg_01_02_blank_research_page: {
    title: 'A Blank Research Page',
    locationLabel: 'Stardust Workshop · Research Desk',
    summary: 'Titi opens a crisp blank page, beginning studies born not from duty, but from her own curiosity.',
    steps: {
      pg1_2_1: {
        text: 'Beside her well-worn notebook, Titi laid open a fresh leather-bound volume—blank parchment pages untouched by a single drop of ink.'
      },
      pg1_2_2: {
        text: '“Until now, I was always chasing an urgent goal—‘I have to restore the halted dreams,’ or ‘I need to follow Grandma’s records.’”'
      },
      pg1_2_3: {
        text: '“From today on, nobody is rushing me to write anything. Whatever makes me wonder ‘why?’ or ‘I want to know more!’—I can write it down in my own words.”'
      },
      pg1_2_4: {
        text: 'Poising her quill above the parchment, Titi thought about the wish she wanted to pour into the very first line.',
        options: {
          wonder: 'I want to discover all the little wonders in my companions',
          world: 'I want to watch how our restored world continues to grow'
        }
      },
      pg1_2_br_a: {
        text: '“Yes! Every tiny habit and feeling that makes {{leader.name}} and everyone else subtly unique—let’s treasure and record each little wonder one by one.”'
      },
      pg1_2_br_b: {
        text: '“Yes! Watching how the six reawakened regions and the lives within them resonate with one another—I want to witness it with my own eyes.”'
      },
      pg1_2_5: {
        title: 'Opening Line of the New Research Journal',
        text: '“Studies in Living Harmony: New Chapter — A record of fresh questions discovered alongside my companions, beyond the dreams I inherited.”'
      }
    }
  },

  pg_01_03_small_question: {
    title: 'From One Small Question',
    locationLabel: 'Stardust Workshop',
    summary: 'Three new paths of discovery open in the journal: Advanced Studies, the Magical Phenomena Compendium, and Free Observation.',
    steps: {
      pg1_3_1: {
        text: '“Since we’re starting fresh, I’d like to organize our upcoming observations into six clear fields.”'
      },
      pg1_3_2: {
        text: '“Life & Individuality, Abilities & Resonance, Friendship & Shared Life, Regions & Ecosystems, Dreams & Memory, and The Dream Cycle—six doorways to explore at our own pace!”'
      },
      pg1_3_3: {
        text: 'Titi also set aside pages for a Magical Phenomena Compendium—to record the shimmering wonders that appear in the workshop and regions—plus Free Observation margins for unscripted discoveries.'
      },
      pg1_3_4: {
        text: '“No need to hurry at all. Walking with {{leader.name}} and everyone, noticing things, comparing notes—we can organize our findings anytime under Advanced Studies in the Research Journal!”'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Arc 2: Continuing the Inherited Research (pg_arc2 — 3 events)
     ------------------------------------------------------------------------ */
  pg_02_01_grandmothers_margin: {
    title: 'Margins Left by Grandma',
    locationLabel: 'Stardust Workshop · Archive Shelf',
    summary: 'Rereading Celestia’s existing notebooks, Titi notices intentional white margins left open at the end of every chapter.',
    steps: {
      pg2_1_1: {
        text: 'While outlining her new studies, Titi gently lifted Celestia’s old research volumes from the shelf and began turning their pages anew.'
      },
      pg2_1_2: {
        text: '“Huh… I never noticed when I read these before, but Grandma left a little blank space at the very end of every single chapter.”'
      },
      pg2_1_3: {
        speaker: "From Celestia's Existing Notes",
        title: 'Preservation Archives · Closing Margin Note',
        text: '“Preservation is merely a shelter to guard life and memory through a storm. When dreams circulate once more, someone who sees living beings with fresher eyes than mine will surely write the pages that follow.”'
      },
      pg2_1_4: {
        text: '“So that’s why… Grandma never thought her notebooks were the finished word.”'
      },
      pg2_1_5: {
        text: 'What Celestia had left behind was not a rigid answer, but open margins inviting a future researcher to look again with her own eyes.'
      }
    }
  },

  pg_02_02_questions_not_answers: {
    title: 'Questions, Not Answers',
    locationLabel: 'Stardust Workshop · Night Desk',
    summary: 'Reframing her grandmother’s notes as hypotheses, Titi resolves to inherit questions rather than fixed answers.',
    steps: {
      pg2_2_1: {
        bgLabel: 'Stardust Workshop · Night',
        text: 'Beneath the soft glow of the desk lamp, Titi laid Celestia’s old records side by side with her own first advanced study notes.'
      },
      pg2_2_2: {
        text: '“Hey, {{leader.name}}… Back in Grandma’s era, dreams were slipping away, so ‘how to keep them safe’ had to come first.”'
      },
      pg2_2_3: {
        text: '“That’s why simply copying her old conclusions isn’t enough for the Yumelia of today. I want to read her notes as cherished hypotheses, and test them anew beside my companions.”'
      },
      pg2_2_4: {
        text: '“Even if we find different results now, that doesn’t mean Grandma was wrong—it means the world truly moved forward.”'
      },
      pg2_2_5: {
        text: 'On the desk, {{leader.name}} gave a soft chime like a gentle nod. Inheriting research didn’t mean repeating the past; it meant cradling the question in one’s own hands.'
      }
    }
  },

  pg_02_03_my_observation_log: {
    title: 'My Own Observation Log',
    locationLabel: 'Stardust Workshop',
    summary: 'After compiling several advanced studies, Titi finds her own voice as a researcher alongside her grandmother’s.',
    steps: {
      pg2_3_1: {
        text: 'After several advanced studies, Titi’s new journal had grown pleasantly thick with bookmarks, little sketches, and tucked-in slips of parchment.'
      },
      pg2_3_2: {
        text: '“Look, {{leader.name}}! When I line up ‘what I observed,’ ‘what stood out when I compared,’ and ‘what’s still a mystery,’ new questions just keep bubbling up!”'
      },
      pg2_3_3: {
        text: '“Grandma’s handwriting was always calm and straight, while my notebook is packed with paw prints and little detours… Still, maybe that’s what makes it my research.”'
      },
      pg2_3_4: {
        text: 'Not chasing someone else’s shadow, but gathering honest records walked side by side with her companions—that confidence became the wind carrying her back out across all six regions.'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Arc 3: Revisiting the Six Turning Dreams (pg_arc3 — 6 events)
     ------------------------------------------------------------------------ */
  pg_03_01_sugar_flowers_again: {
    title: 'Sugarflowers Blooming Anew',
    locationLabel: 'Sugarstar Forest · Sugarflower Spring',
    summary: 'Revisiting the restored Sugarstar Forest, Titi confirms that the birth and growth of dreams are thriving again.',
    steps: {
      pg3_1_1: {
        bgLabel: 'Sugarstar Forest',
        text: 'Stepping back into Sugarstar Forest, Titi found the once-drooping sugarflowers swaying briskly, cradling droplets of light like morning dew along every petal.'
      },
      pg3_1_2: {
        text: '“Whoa… The whole forest smells completely different from our first visit! Not just sweet—fresh and lively, like brand-new sprouts!”'
      },
      pg3_1_3: {
        text: 'When {{leader.name}} paused by the spring’s edge, tiny bubbles of light drifted upward from the clear water and melted gently into the swaying blossoms.'
      },
      pg3_1_4: {
        text: '“This really is the place where dreams are born and grow. Not just the same flowers blooming on repeat—brand-new colors are budding every single day. Let’s write this down carefully!”'
      },
      pg3_1_5: {
        title: 'Regional Field Note · Sugarstar Forest',
        text: 'Role: Birth & Growth of Dreams. The restored Sugarflower Spring steadily wells with Yumel, nourishing forest flora and wild Toymel alike.'
      }
    }
  },

  pg_03_02_what_rainbow_carries: {
    title: 'What the Rainbow Carries',
    locationLabel: 'Marshmallow Cloudsea · Rainbow Loom',
    summary: 'Revisiting Marshmallow Cloudsea, Titi observes the winds and rainbows carrying and sharing dreams across Yumelia.',
    steps: {
      pg3_2_1: {
        bgLabel: 'Marshmallow Cloudsea',
        text: 'Across the sky of Marshmallow Cloudsea stretched luminous arcs of rainbow, gently linking the drifting cloud islands together.'
      },
      pg3_2_2: {
        text: '“When the Rainbow Loom was halted, the whole sky beyond felt so hushed… Now it looks like the wind itself is carrying ribbons of color!”'
      },
      pg3_2_3: {
        text: 'As {{leader.name}} squinted happily into the passing breeze, soft bands of light arriving from the forest branched gracefully across the Cloudsea, drifting toward distant peaks and lakes.'
      },
      pg3_2_4: {
        text: '“Not hoarding it in one spot, but sharing it wherever it’s needed—that’s this sky’s calling. Like a gentle bridge carrying one dream onward to someone far away.”'
      },
      pg3_2_5: {
        title: 'Regional Field Note · Marshmallow Cloudsea',
        text: 'Role: Transport & Distribution of Dreams. Air currents radiating from the Rainbow Loom deliver Yumel evenly across every region of Yumelia.'
      }
    }
  },

  pg_03_03_crystals_holding_light: {
    title: 'Crystals Cradling Light',
    locationLabel: 'Jewelglow Caverns · Crystal Pillar',
    summary: 'Revisiting Jewelglow Caverns, Titi witnesses storage and gentle release working in quiet harmony.',
    steps: {
      pg3_3_1: {
        bgLabel: 'Jewelglow Caverns',
        text: 'The crystal pillar that once stood frozen in silence now breathed softly—drawing in surplus light, then releasing a steady shimmer back through the cavern depths.'
      },
      pg3_3_2: {
        text: '“When I first read Grandma’s preservation notes here, I remember worrying whether ‘saving’ and ‘locking away’ were the same thing.”'
      },
      pg3_3_3: {
        text: 'As {{leader.name}} leaned close to the faceted pillar, pale light pulsed within the clear stone and answered with a tiny, crystalline chime.'
      },
      pg3_3_4: {
        text: '“The crystals today tell a different story. They hold cherished memories safely without breaking them, yet share their light whenever the world needs it. Guarding and letting flow really can live side by side.”'
      },
      pg3_3_5: {
        title: 'Regional Field Note · Jewelglow Caverns',
        text: 'Role: Storage & Gentle Release. The crystal clusters cushion surplus Yumel and release it gradually during quieter hours or wherever energy runs low.'
      }
    }
  },

  pg_03_04_overlapping_songs: {
    title: 'Overlapping Songs',
    locationLabel: "Mermaid's Soda Lake · Seashell Stage",
    summary: 'Revisiting Mermaid’s Soda Lake, Titi listens to different voices and abilities weaving into rich harmony.',
    steps: {
      pg3_4_1: {
        bgLabel: "Mermaid's Soda Lake",
        text: 'Fine soda bubbles rose endlessly from the clear water, while soft melodies overlapped like shimmering ripples around the Seashell Stage.'
      },
      pg3_4_2: {
        text: '“Listen closely, {{leader.name}}! It’s not just one song—the water, the breeze, the wild companions’ calls… Every voice has a different pitch, yet none of them clash!”'
      },
      pg3_4_3: {
        text: 'When {{leader.name}} added a soft note of its own, the ripples flashed briefly gold, blending effortlessly with an answering chime from behind distant rocks.'
      },
      pg3_4_4: {
        text: '“Nobody has to be identical. Different attributes, different talents, different hearts—precisely because we’re different, meeting creates a brand-new chord.”'
      },
      pg3_4_5: {
        title: "Regional Field Note · Mermaid's Soda Lake",
        text: 'Role: Resonance & Diversity. Distinct currents of Yumel and living voices overlap without discord, weaving richer harmony together.'
      }
    }
  },

  pg_03_05_dreams_from_memory: {
    title: 'Dreams Grown from Memory',
    locationLabel: 'Moonhare Garden · Moonclock',
    summary: 'Revisiting Moonhare Garden, Titi sees how memory blesses the future rather than binding it to the past.',
    steps: {
      pg3_5_1: {
        bgLabel: 'Moonhare Garden',
        text: 'Around the steadily ticking Moonclock, pale moonflowers unfolded their petals, filling the garden with calm, silver evening light.'
      },
      pg3_5_2: {
        text: '“I still remember how tight my chest felt the night I heard Grandma’s Dream Echo right here.”'
      },
      pg3_5_3: {
        text: '“Yet watching the Moonclock keep turning now, I finally understand. Memories aren’t chains pulling us backward into the past.”'
      },
      pg3_5_4: {
        text: 'Near {{leader.name}}’s paws, a fresh bud was lifting slowly beside an older fallen petal—the soil kissed by past moonlight quietly raising the next season’s bloom.'
      },
      pg3_5_5: {
        text: '“Because someone treasured a memory, a brand-new dream can take root right above it… Grandma, I’ve truly received what you passed down.”'
      },
      pg3_5_6: {
        title: 'Regional Field Note · Moonhare Garden',
        text: 'Role: Memory & Inheritance. Beneath the turning Moonclock, past memories serve not as stillness, but as rich soil from which tomorrow’s dreams sprout.'
      }
    }
  },

  pg_03_06_turning_mainspring: {
    title: 'The Ever-Turning Mainspring',
    locationLabel: 'Amusement Park of Forgotten Dreams · The Grand Dream Mainspring',
    summary: 'Revisiting the Amusement Park of Forgotten Dreams, Titi witnesses the integration and renewal uniting all six regions.',
    steps: {
      pg3_6_1: {
        bgLabel: 'Amusement Park of Forgotten Dreams',
        text: 'Lanterns on the Ferris wheel traced slow arcs across the night sky, while the carousel’s soft waltz kept time with the steady heartbeat of The Grand Dream Mainspring.'
      },
      pg3_6_2: {
        text: '“It really is still turning! Nobody has to force it wound anymore—the light from all six regions supports each other and keeps the mainspring moving on its own.”'
      },
      pg3_6_3: {
        text: 'Through the turning gears flowed sweet forest glow, Cloudsea rainbows, cavern radiance, lakeside melody, and garden moonlight—blending seamlessly into one luminous stream.'
      },
      pg3_6_4: {
        text: '“This place called ‘forgotten’ isn’t an ending anymore—it’s a waypoint for new beginnings. Let’s record this living cycle faithfully in our book!”'
      },
      pg3_6_5: {
        title: 'Regional Field Note · Amusement Park of Forgotten Dreams',
        text: 'Role: Integration & Renewal. Distinct dream currents from five regions unite at The Grand Dream Mainspring and return outward, completing Yumelia’s living cycle.'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Arc 4: Small Lives, Great Discoveries (pg_arc4 — 3 events)
     ------------------------------------------------------------------------ */
  pg_04_01_nameless_individuality: {
    title: 'Individuality Beyond Any Label',
    locationLabel: 'Stardust Workshop · Observation Bench',
    summary: 'Titi reflects on how each individual Toymel’s habits and journey stretch far beyond any encyclopedia category.',
    steps: {
      pg4_1_1: {
        bgLabel: 'Stardust Workshop',
        text: 'While writing notes for Life & Individuality, Titi paused with her pen hovering in midair, watching her companions move freely around the workshop.'
      },
      pg4_1_same_species: {
        text: '“Hehe, isn’t it amazing? Even companions listed under the exact same species in the Compendium have totally different favorite spots and little startled quirks!”'
      },
      pg4_1_same_2: {
        text: 'Though they shared the same shape of ears or wings, the paths they had walked and the hours they had lived had sculpted each one into an unmistakable individual.'
      },
      pg4_1_distinct_individuals: {
        text: '“The Compendium lists species traits and attributes, yet watching {{leader.name}}, I feel like those notes barely capture half of who you really are.”'
      },
      pg4_1_dist_2: {
        text: 'All {{petCount}} companions sharing Stardust Workshop today carried their own distinct little habits and stories, no matter their species.'
      },
      pg4_1_common: {
        text: '“A species name is only the front door. What truly matters is seeing the companion right in front of you—laughing, napping, and living today.”'
      },
      pg4_1_end_note: {
        title: 'Observation Note · Life & Individuality',
        text: 'No Toymel fits neatly inside a catalog entry. The day they awakened, the care they received, and the corners they grow fond of nurture an individuality with no duplicate.'
      }
    }
  },

  pg_04_02_light_beyond_one: {
    title: 'Light Beyond a Single Strength',
    locationLabel: 'Stardust Workshop · Tuning Table',
    summary: 'Titi deepens her understanding of resonance—how complementary abilities harmonize with one another and with nature.',
    steps: {
      pg4_2_1: {
        text: 'Spreading out her Abilities & Resonance notes, Titi traced her finger along the records of every gift her companions had shared on expeditions.'
      },
      pg4_2_2: {
        text: '“Flight, Swim, Glow, Song, Might, Arcane Craft… Every talent is wonderful all by itself. {{leader.name}}’s {{leader.skill}} has helped us out more times than I can count!”'
      },
      pg4_2_3: {
        text: '“Yet out on our journeys, I noticed something even lovelier: when one talent opens a path and a companion with a different gift steps beside them, the light and air around us answer even more warmly.”'
      },
      pg4_2_4: {
        text: 'Not merely filling in what another lacked—a fresh resonance awakened only when different natures met. That was the living proof of harmony first glimpsed at Mermaid’s Soda Lake.'
      },
      pg4_2_5: {
        text: '“Not ‘which ability is strongest,’ but ‘how can we walk beside one another to resonate with the world?’ That’s one of the true answers I wanted my research to find!”'
      }
    }
  },

  pg_04_03_living_together: {
    title: 'What It Means to Share a Home',
    locationLabel: 'Stardust Workshop · Dusk',
    summary: 'Looking past researcher and subject, Titi cherishes the quiet warmth of companions sharing Stardust Workshop as home.',
    steps: {
      pg4_3_1: {
        bgLabel: 'Stardust Workshop · Evening Gathering',
        text: 'Warm lamps flickered on across Stardust Workshop after an expedition. Perched on benches and cushions, the companions unwound in their own cozy ways.'
      },
      pg4_3_sim_friends: {
        text: '“Look—{{friendPair.a.name}} and {{friendPair.b.name}} are curled up resting together so naturally… without me ever asking them to.”'
      },
      pg4_3_sim_2: {
        text: 'Without a single spoken word, they matched each other’s pace, respected each other’s space, and shared the corners where they felt safest.'
      },
      pg4_3_party_bond: {
        text: '“Whether we’re catching our breath mid-expedition or stretching out back at the workshop, having {{partyNames}} close by always warms the whole room.”'
      },
      pg4_3_party_2: {
        text: 'Walking together, sharing the same horizons, returning beneath the same roof—those quiet repetitions built a trust deeper than any words.'
      },
      pg4_3_common: {
        text: '“This isn’t just a laboratory for studying Toymel, is it? It’s our home—a place to live side by side and greet tomorrow together.”'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Arc 5: When Memories Become Dreams (pg_arc5 — 3 events)
     ------------------------------------------------------------------------ */
  pg_05_01_first_page: {
    title: 'The Very First Page',
    locationLabel: 'Stardust Workshop · Memory Album',
    summary: 'Opening the first page of the Memory Album, Titi remembers the day life first stirred within a sleeping toy.',
    steps: {
      pg5_1_1: {
        text: 'To organize her notes for Dreams & Memory, Titi gently opened the Memory Album on her desk to its very first page.'
      },
      pg5_1_verified: {
        text: '“That first day, the moment {{starter.name}} woke up in Stardust Workshop… Feeling that tiny heartbeat in my palms is what gave me the courage to walk across all of Yumelia.”'
      },
      pg5_1_common_fallback: {
        text: '“That first day, the moment my first companion woke up in Stardust Workshop… Feeling that tiny heartbeat in my palms is what gave me the courage to walk across all of Yumelia.”'
      },
      pg5_1_after: {
        text: '“Looking back through the pages, beginnings are always so small and gentle. Mending a single toy with care, resting a hand near its Dream Core—everything started from that one quiet step.”'
      },
      pg5_1_end_nar: {
        text: 'Unfaded by time, that opening page still cast a soft light across the roots of every encounter that had followed.'
      }
    }
  },

  pg_05_02_changing_form_continuing_memory: {
    title: 'Changing Forms, Unbroken Memories',
    locationLabel: 'Stardust Workshop · Memory Album',
    summary: 'Whether through gentle daily growth or radiant evolution, Titi confirms that lived memories endure without breaking.',
    steps: {
      pg5_2_1: {
        text: 'Turning page after page of the album, Titi followed trails of expeditions, quiet days of care, and all the small ways her companions had grown.'
      },
      pg5_2_transformed: {
        text: '“Even when a companion takes on a new form or steps into a brand-new shape of dream—every day we spent before, every name we called, every sky we shared stays right there, unbroken.”'
      },
      pg5_2_steady_growth: {
        text: '“Even without flashy changes, watching {{leader.name}} and everyone grow a little steadier each day is written faithfully across every page of this album.”'
      },
      pg5_2_common: {
        text: '“Not freezing the past in place to protect it, but carrying our memories forward while still being free to grow—that’s the true strength of a living dream.”'
      },
      pg5_2_note: {
        title: 'Observation Note · Dreams & Memory',
        text: 'Memory does not resist change. Even as forms and daily rhythms evolve, accumulated experience continues to breathe warmly inside every new day.'
      }
    }
  },

  pg_05_03_blank_pages_ahead: {
    title: 'White Pages Still Ahead',
    locationLabel: 'Stardust Workshop · Window Seat',
    summary: 'Gazing at the many blank pages remaining in her album, Titi welcomes the joy of memories yet to come.',
    steps: {
      pg5_3_1: {
        bgLabel: 'Stardust Workshop · Starry Night',
        text: 'By the starlit window, Titi brushed her fingertips gently across the crisp blank pages waiting beyond the latest entry in her Memory Album.'
      },
      pg5_3_2: {
        text: '“We’ve walked so far already, yet there are still so many blank pages waiting at the back of the album.”'
      },
      pg5_3_3: {
        text: '“I used to feel a little wistful when I saw empty space, worrying I’d forgotten something. Not anymore—these white pages are reserved for companions we haven’t met yet, and memories waiting to bloom tomorrow.”'
      },
      pg5_3_4: {
        text: 'A heart that treasured past memories and a heart excited by empty pages ahead—when both stood together, Titi’s studies were ready to bear their first great fruit.'
      }
    }
  },

  /* ------------------------------------------------------------------------
     Arc 6: My Dream Research (pg_arc6 — 2 culmination events)
     ------------------------------------------------------------------------ */
  pg_06_01_little_symbiosis_monograph: {
    title: 'A Little Book of Living Harmony',
    locationLabel: 'Stardust Workshop · Research Desk',
    summary: 'Uniting observations from all six fields with A New Dream Cycle, Titi binds her very first monograph, A Little Book of Living Harmony.',
    steps: {
      pg6_1_1: {
        bgLabel: 'Stardust Workshop',
        text: 'On the morning when observations from all six fields and her capstone study, A New Dream Cycle, lay complete, Titi threaded a ribbon through the gathered parchment and bound her very first book.'
      },
      pg6_1_2: {
        text: '“It’s finished…! A Little Book of Living Harmony—Volume One. Written together with {{partyNames}} and everyone in the workshop—my very first research book!”'
      },
      pg6_1_3: {
        text: 'Between its covers, living individuality, resonating talents, shared daily warmth, the roles of six regions, unbroken memory, and the renewed Dream Cycle were woven together in Titi’s own heartfelt words.'
      },
      pg6_1_4: {
        title: 'Preface · A Little Book of Living Harmony',
        text: '“Dreams are not meant to be locked away by a single guardian; they circulate when diverse lives and lands draw close, resonate, and pass memory onward. What follows is the record of that beginning, witnessed beside my companions. — Titi Merlette”'
      },
      pg6_1_5: {
        text: '“Let’s place it right beside Grandma’s preservation archives. Now I finally feel like I’ve written the true continuation of the research she left me—with my own hands.”'
      }
    }
  },

  pg_06_02_dreams_yet_to_be_born: {
    title: 'Dreams Yet to Be Born',
    locationLabel: 'Stardust Workshop · Morning Window',
    summary: 'Shelving A Little Book of Living Harmony beside Celestia’s archives, Titi and her companions step warmly into endless days of free discovery.',
    steps: {
      pg6_2_1: {
        bgLabel: 'Stardust Workshop · Dreams Yet to Be Born',
        text: 'Soft morning sunlight poured through the window across two volumes standing side by side on the shelf: Celestia’s Preservation Archives and Titi’s A Little Book of Living Harmony.'
      },
      pg6_2_2: {
        text: '“You know why I wrote ‘Volume One’ on the cover, {{leader.name}}? Because I never wanted this to be the final page.”'
      },
      pg6_2_3: {
        text: '“Toymel we haven’t met yet, magical phenomena we’ve never glimpsed, familiar landscapes wearing brand-new faces at dusk or night—Yumelia still holds so many wonders.”'
      },
      pg6_2_4: {
        text: 'Resting her fingers gently on the Enchanted Heart Key, Titi turned a warm smile toward her companions.',
        options: {
          observe_more: 'Let’s keep observing every new wonder together with our companions',
          live_warmly: 'Let’s keep weaving peaceful, joyful days here in this workshop'
        }
      },
      pg6_2_br_a: {
        text: '“Yes! As long as curiosity never runs dry, our journeys and our studies will keep going forever. I can’t wait to see what we discover next!”'
      },
      pg6_2_br_b: {
        text: '“Yes! No rushing, no racing—every peaceful day we spend smiling together here is already the sweetest dream of all.”'
      },
      pg6_2_5: {
        text: 'Beyond the workshop door, wide Yumelia stretched bright beneath the turning cycle of six dreams. The dream Titi inherited had blossomed into a dream all her own, quietly welcoming every new dream yet to be born.'
      },
      pg6_2_6: {
        text: '“Come on, {{leader.name}}—shall we head out today too? Let’s go meet the dreams waiting to be born!”'
      }
    }
  }
};
