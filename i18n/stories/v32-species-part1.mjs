/* ==========================================================================
   ENGLISH STORY LOCALIZATION — SPECIES STORIES PART 1 (16 SPECIES, 36 EVENTS)
   ========================================================================== */

export const STORIES_SPECIES_PART1_EN = {
  // 1. por: Poruru (3)
  sp_por_01_starlight_breath: {
    title: 'Breath of a Tiny Star Crystal',
    summary: 'In the dusk-lit workshop, Titi watches Poruru softly pulse the star crystal on its chest.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Dusk Window' },
      s4: { text: 'In the dim workshop before the lamps were lit, the clear star crystal on {{focus.name}}’s chest began to glow a pale, gentle gold.' },
      s5: { text: '“Piruru…!”' },
      s6: { text: 'Wiggling the star charm near its ear, {{focus.name}} softly dimmed its own brightness so it lit only the floor right around its paws.' },
      s7: { text: '“Oh… you’re dialing it down so it isn’t too bright! Even though your light wakes up naturally in the dark, you choose how softly to shine.”' },
      s8: { title: 'Field Note · Poruru', text: 'Poruru store dreamlight within the star crystals on their chests—yet when and how brightly they shine is guided by each individual’s mood and gentleness.' }
    }
  },
  sp_por_02_shadow_lantern: {
    title: 'A Guiding Light in the Shadows',
    summary: 'When a pearl button rolls under a shelf, Poruru lends its own starlight to find it.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Beneath the Sewing Desk' },
      s4: { text: 'A tiny pearl button tumbled from the sewing box and vanished deep into the shadow beneath the bookcase.' },
      s5: { text: '“Hmm, I might need to fetch a lantern to spot it down there…”' },
      s6: { text: 'Just then, {{focus.name}} hopped down from the desk, ears perked carefully, and peered into the narrow gap beneath the shelf.' },
      s7: { text: '“Piruru! Piru!”' },
      s9: { text: 'Its shooting-star ribbon tail swayed, casting a gentle beam that outlined the pearl button. {{focus.name}} nudged it softly back out with one tiny paw.' },
      s10: { text: '“Thank you, {{focus.name}}! Grandma’s notes called Poruru ‘a guidepost for lost friends’—you really are dependable!”' }
    }
  },
  sp_por_03_ribbon_tail_dance: {
    title: 'Arc of a Shooting-Star Ribbon',
    summary: 'Beneath the starry skylight, Poruru compares its own glow to the night sky while swaying its tail.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Night Skylight' },
      s4: { text: 'As starlight poured down through the skylight, {{focus.name}} sat by the sill, gazing quietly up at the heavens with wide indigo-violet eyes.' },
      s5: { text: '“Piru… ruuu ✧”' },
      s6: {
        options: {
          quiet: 'Sit quietly beside it and gaze up at the same sky',
          prism: 'Roll a small glass marble nearby to mingle its light'
        }
      },
      c_quiet: { text: 'As Titi sat down beside it, {{focus.name}} rested the tip of its ribbon tail gently against her sleeve in quiet comfort.' },
      c_prism: { text: 'The glass marble split {{focus.name}}’s starlight into seven hues, scattering a tiny star chart across the ceiling. {{focus.name}} bounced its ears in delight.' },
      join: { text: '“Poruru’s light may resemble the stars, yet yours has a hue and rhythm all its own, {{focus.name}}. Keep shining at whatever brightness feels right to you.”' }
    }
  },

  // 2. pap: Papillon (3)
  sp_pap_01_wind_key: {
    title: 'A Heart-Shaped Key Wound by the Wind',
    summary: 'In answer to a breeze through the window, Papillon’s wind-up key begins spinning all on its own.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Open Window' },
      s4: { text: 'When a sweet breeze drifted through the casement window, the golden heart-shaped wind-up key on {{focus.name}}’s back clicked briskly to life.' },
      s5: { text: '“Paff, arf! ♪”' },
      s6: { text: 'Though no hand had wound it, its translucent butterfly wings unfurled with a shimmer, lifting {{focus.name}} in a breezy loop above the desk.' },
      s7: { text: '“I see… Back when you were a toy, someone had to wind your key. Now you spin it with your own joy, {{focus.name}}.”' },
      s8: { title: 'Field Note · Papillon', text: 'A Papillon’s wind-up key turns not on command, but with the breeze and its own rising spirits. Even the tilt of its floppy ears catching the wind differs from companion to companion.' }
    }
  },
  sp_pap_02_ribbon_chase: {
    title: 'Tag with Fluff and Ribbons',
    summary: 'Circling a drifting tuft of fluff in the afternoon sunbeam, Papillon guides it gently onto Titi’s palm.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Afternoon Sunbeam' },
      s4: { text: 'When a single wisp of fluff floated upward through a sunbeam, {{focus.name}}’s peach-pink eyes sparkled as it spun a crisp loop midair.' },
      s5: { text: '“Arf! Paff-paff! ♪”' },
      s6: { text: 'Never quite catching it, {{focus.name}} lofted the fluff higher on playful eddies of wind—then gently steered it down to rest right on Titi’s palm.' },
      s7: { text: '“Whoa, you brought it over to show me? You don’t just chase the wind—you play right alongside it!”' },
      s8: { text: '“Paff-uuun! ♪”' }
    }
  },
  sp_pap_03_cloud_breeze: {
    title: 'Signpost Above the Clouds',
    summary: 'Sensing distant cloud currents, Papillon surveys the workshop from a high beam before descending to Titi.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Winds Facing Marshmallow Cloudsea' },
      s4: { text: 'Perched atop a high wooden beam, {{focus.name}} tilted its long floppy ears like a weathervane, watching distant clouds drift across the sky.' },
      s5: { text: '“Paff… koo…”' },
      s6: { text: 'After gazing into the distance awhile, {{focus.name}} fluttered down to Titi’s shoulder and brushed its warm cheek reassuringly against hers.' },
      s7: { text: '“The wish to soar across far-off skies, and the peace of knowing home is right here—carrying both is what makes your wings so light, {{focus.name}}.”' }
    }
  },

  // 3. mel: Meloro (3)
  sp_mel_01_heart_musicbox: {
    title: 'Beats Caught by a Heart Music Box',
    summary: 'In the quiet workshop, Meloro improvises its own gentle cadence beside an antique music box.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Beside the Music Box' },
      s4: { text: 'Before the antique music box, {{focus.name}} tilted its small round ears attentively. Soon, clear chime-like notes drifted from the heart-shaped music box on its chest.' },
      s5: { text: '“Melooo… la-la ♪”' },
      s6: { text: 'Rather than echoing the box’s fixed melody, its tune wandered into a warm, unexpected harmony all its own.' },
      s7: { text: '“It’s not the same song…! Depending on the air and how you feel, your melody changes bit by bit!”' },
      s8: { title: 'Field Note · Meloro', text: 'Meloro translate subtle ripples of nearby dreams into music through their chest music boxes—never bound to one score, each weaves its own gentle cadence.' }
    }
  },
  sp_mel_02_lullaby_stitch: {
    title: 'A Lullaby for Late-Night Notes',
    summary: 'While Titi writes late into the night, Meloro plays an unhurried lullaby by her side.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Night Research Desk' },
      s4: { text: 'Beneath the night lamp, as Titi kept writing her observations, {{focus.name}} padded softly up beside her elbow.' },
      s5: { text: '“Melo… melooo… ♪”' },
      s6: { text: 'Its soft lavender fur swayed gently as an unhurried, soothing lullaby chimed from its chest.' },
      s7: { text: '“Hehe… It almost sounds like you’re saying ‘time for a little rest.’ Never pushy, yet all the tension melts right out of my shoulders.”' },
      s8: { text: 'The moment Titi set down her pen, {{focus.name}} narrowed its rose-colored eyes contentedly and curled up at the edge of the cushion.' }
    }
  },
  sp_mel_03_gold_embroidery: {
    title: 'Golden Stitches and Workshop Harmony',
    summary: 'Listening to every gentle sound in the workshop, Meloro weaves a soft hum to join them.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Window Rug' },
      s4: { text: 'The soft hiss of the distiller, wind brushing the glass, tiny clinks from the bottle shelf—{{focus.name}} tucked a delicate hum into every single sound.' },
      s5: { text: '“Melo, la-la! ♪”' },
      s6: { text: '“You’ve turned the whole workshop into an ensemble! You don’t just sing to soothe others—you genuinely love listening to sound itself.”' }
    }
  },

  // 4. cot: Cottonlabi (2)
  sp_cot_01_sweet_nose: {
    title: 'Fluffy Tail and a Sweet Scent',
    summary: 'Twitching its tiny nose, Cottonlabi sniffs out a stray sugar crystal tucked under the shelf.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Material Shelf' },
      s4: { text: '{{focus.name}}, who looked fast asleep on the cushion just moments ago, suddenly gave one short floppy ear a brisk twitch.' },
      s5: { text: '“Moff… sniff-sniff!”' },
      s6: { text: 'Its round rosy body toddled straight beneath the material shelf, gently tapping a stray bit of sugar crystal tucked under a paper wrapper.' },
      s7: { text: '“Amazing! Even when you look totally relaxed, your nose never misses a sweet scent!”' }
    }
  },
  sp_cot_02_flower_root_nap: {
    title: 'Tiny Flower Stitches in a Sunbeam',
    summary: 'Recalling the scent of forest blossoms, Cottonlabi stretches out in a warm stained-glass sunbeam.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Memories of Sugarstar Forest' },
      s4: { text: 'Where colored light from the stained glass pooled across the floor, {{focus.name}} flopped happily onto its side, catching the warmth across its white floral embroidery.' },
      s5: { text: '“Moffuuu… ♪”' },
      s6: { text: '“Does this sunbeam feel just as cozy as resting by the mossy roots in the forest? That’s the face of unhurried bliss.”' }
    }
  },

  // 5. ber: Berriche (2)
  sp_ber_01_berry_fragrance: {
    title: 'Berry-Gem Tail and a Ring of Scent',
    summary: 'Berriche grooms its frills beside a glass jar, filling the room with a sweet berry aroma.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Display Shelf' },
      s4: { text: 'Peering at its own reflection in a clear glass jar, {{focus.name}} meticulously fluffed its white chest frill and leaf-tipped ears.' },
      s5: { text: '“Churu! ♪”' },
      s6: { text: 'Each sway of its crimson gem tail released a crisp, sweet fragrance like fresh berries mingled with sugarflowers.' },
      s7: { text: '“Mm, what a lovely scent! You already know how wearing your favorite fragrance can brighten the whole mood.”' }
    }
  },
  sp_ber_02_whimsical_gift: {
    title: 'A Whimsical Pressed Blossom',
    summary: 'Berriche selects a bright petal and tucks it neatly onto the corner of Titi’s notebook.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Research Desk' },
      s4: { text: 'After inspecting every fallen petal beside the vase, {{focus.name}} picked up the brightest one in its mouth and hopped right onto the desk.' },
      s5: { text: '“Churun!”' },
      s6: { text: 'Setting the petal neatly on the margin of Titi’s notebook, {{focus.name}} gave its tail a dignified flick and darted back to the windowsill.' },
      s7: { text: '“Hehe, feeling a bit shy? Thank you, {{focus.name}}—I’ll use it as my bookmark for today’s page.”' }
    }
  },

  // 6. lun: Lunarie (2)
  sp_lun_01_moon_ear_listen: {
    title: 'Crescent Ears Listening to Dream Echoes',
    summary: 'On a moonlit evening, Lunarie’s moonstone flickers softly as it watches over the workshop.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Moonlit Window' },
      s4: { text: 'Silver moonlight spilled across {{focus.name}}’s long pale fur, making the moonstone on its brow shimmer like quiet ripples on water.' },
      s5: { text: '“Luuu… mm.”' },
      s6: { text: 'Its crescent-curved ears shifted gently while its lilac veil floated in the still air—as if watching over sleeping companions’ dreams without disturbing a single one.' },
      s7: { text: '“Dream-Reading isn’t about prying at all, is it? It’s a quiet glow that stays close and whispers, ‘Everything is all right.’”' }
    }
  },
  sp_lun_02_pearl_silence: {
    title: 'Quiet Hours of Pearl and Moondew',
    summary: 'Recalling Moonhare Garden, Lunarie gazes calmly at the moon’s reflection in a water basin.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Memories of Moonhare Garden · Silver Pond' },
      s4: { text: 'When the moon appeared in the glass water bowl, {{focus.name}} leaned close—careful not to clink its pearl ornaments—and gazed into the silver stillness.' },
      s5: { text: '“Luuu… ✧”' },
      s6: { text: 'Looking back at Titi with quiet satisfaction, it tapped the surface gently with one paw, sending a soft ring across the water as the night eased into calm.' },
      s7: { text: '“Sharing a quiet evening together like this feels like the loveliest luxury, {{focus.name}}.”' }
    }
  },

  // 7. pri: Prismel (2)
  sp_pri_01_rainbow_wake: {
    title: 'A Rainbow Left Behind by Wings',
    summary: 'Gliding through stained-glass light, Prismel trails a slender seven-colored arc across the room.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Loft' },
      s5: { text: 'As its aurora-sheen wings sliced through a shaft of sunlight, a delicate ribbon of seven colors lingered behind {{focus.name}} in midair.' },
      s6: { text: '“Priiing! ✧”' },
      s7: { text: 'The floating heart gem at its chest gave a graceful spin as {{focus.name}} alighted upon the highest rafter to gaze down.' },
      s8: { text: '“So gorgeous…! Not a rainbow caught and put on display, but one born every time you fly freely, {{focus.name}}.”' }
    }
  },
  sp_pri_02_prism_high_perch: {
    title: 'Down from the High Perch',
    summary: 'Usually fond of high beams, Prismel spirals gently down to share prism light at Titi’s side.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'High Skies Filled with Light' },
      s4: { text: '{{focus.name}}, who usually rested high atop the shelves, spiraled softly downward today until it hovered right within Titi’s reach.' },
      s5: { text: '“Priii… mm ♪”' },
      s6: { text: 'Its long rainbow-sheen ears brushed lightly against her hand as its ribbon tail cast tiny prisms across the jars on the desk.' },
      s7: { text: '“You came all the way down to visit! Both the freedom of the high sky and quiet rests down here belong to you, {{focus.name}}.”' }
    }
  },

  // 8. ete: Eternalabi (3)
  sp_ete_01_starry_window: {
    title: 'A Tiny Starry Sky Within',
    summary: 'Inside Eternalabi’s chest gem window, a calm nebula of gold and midnight blue turns softly.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Stargazing Window' },
      s5: { text: 'Deep within the transparent jewel window on {{focus.name}}’s chest, a tiny midnight-and-gold nebula turned slowly like a gentle breath.' },
      s6: { text: '“Eteru… ✧”' },
      s7: { text: 'Its tail—shaped like clock hands and shooting stars—traced a quiet arc, turning even floating dust motes into stardust.' },
      s8: { text: '“So this is the ‘Memory-Keeping Rabbit’ Grandma wrote of… Yet you don’t lock the past away—you cradle it warmly as you walk forward.”' }
    }
  },
  sp_ete_02_clock_tail_rhythm: {
    title: 'Hands That Never Halt',
    summary: 'Eternalabi’s starry halo turns in gentle harmony with the workshop wall clock.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Memories of a Starlit Clock' },
      s4: { text: 'Keeping gentle pace with the swinging pendulum of the wall clock, the starry crown floating above {{focus.name}} began to revolve slowly.' },
      s5: { text: '“Eteruun… ✧”' },
      s6: { text: '“Even as time moves onward, cherished memories never fade—that’s why we can step forward without fear. Watching you makes me feel that deep down, {{focus.name}}.”' }
    }
  },
  sp_ete_03_gentle_crown: {
    title: 'A Starry Halo and a Wooden Spool',
    summary: 'The serene Eternalabi reveals a playful side, nudging an old wooden thread spool across the floor.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Toy Shelf' },
      s4: { text: 'For all its serene majesty, {{focus.name}} paused by the lowest shelf, nudged an old wooden thread spool with its nose, and watched it roll merrily across the rug.' },
      s5: { text: '“Eteru! ♪”' },
      s6: { text: '“Hehe… Folks may call your species fabled, yet right here in front of me, you’re a living companion who enjoys simple little games.”' }
    }
  },

  // 9. mia: Myalotte (2)
  sp_mia_01_box_explorer: {
    title: 'Little Explorer of Empty Boxes',
    summary: 'Diving headfirst into a supply crate, Myalotte uncovers a missing spool of silver thread.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Beside the Supply Box' },
      s4: { text: 'With a bright jingle of its collar bell, only a milk-tea-colored tail stayed sticking straight up out of the empty packing crate.' },
      s5: { text: '“Myaro! Mya!”' },
      s6: { text: 'Popping back out with its mismatched ear ribbons bouncing proudly, {{focus.name}} patted a spool of silver thread forward with a blossom-shaped paw pad.' },
      s7: { text: '“Oh! The silver thread I’ve been looking for! You may look mischievous, yet you always uncover hidden treasures.”' }
    }
  },
  sp_mia_02_stitch_pride: {
    title: 'Badges of Stitched Memory',
    summary: 'When Titi gently strokes the plush seams along Myalotte’s side, it answers with a cozy purr.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Velvet Cushion' },
      s4: { text: 'Pausing mid-groom, {{focus.name}} licked neatly along the fine stitching on its flank before leaning warmly against Titi’s knee.' },
      s5: { text: '“Myarooo… purr-purr…”' },
      s6: { text: '“Those stitches show how lovingly someone once held you. And now they’re part of your own warm coat.”' }
    }
  },

  // 10. noa: Noiril (2)
  sp_noa_01_velvet_shadow: {
    title: 'Golden Eyes at the Night Window',
    summary: 'Treasuring quiet space, Noiril watches the night air from the shadowed shelf.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Night Window' },
      s4: { text: 'From the shadow of a high shelf beyond the lamplight, twin moon-gold eyes blinked calmly while {{focus.name}}’s stardust-stitched tail brushed the cool night air.' },
      s5: { text: '“Noa…”' },
      s6: { text: '“No need to come over if you’d rather stay right there. Quiet time watching the night is important to you, {{focus.name}}.”' },
      s7: { text: 'When Titi smiled without intruding, {{focus.name}} fluttered its silver lace collar ever so slightly and replied with a slow, trusting blink.' }
    }
  },
  sp_noa_02_secret_trace: {
    title: 'Silver Lace and a Little Secret',
    summary: 'Sharing quiet trust, Noiril rolls a tiny shard of star sand out from its favorite nook for Titi.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Bookcase Nook' },
      s4: { text: 'From the quiet bookcase corner where it liked to rest alone, {{focus.name}} gently rolled a gleaming grain of star sand right up to Titi’s shoe.' },
      s5: { text: '“Noa… ♪”' },
      s6: { text: '“You’re sharing a treasure you found? Even when you stay quiet in your corner, you’re always looking out for everyone here.”' }
    }
  },

  // 11. mim: Mimolette (2)
  sp_mim_01_bloom_melody: {
    title: 'Notes of an Opening Bud',
    summary: 'The moment a potted bud unfurls by the window, Mimolette’s petal music box chimes a bright chord.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Window Flowerpots' },
      s4: { text: 'The instant a bud on the sill parted its petals, the petal-shaped music box on {{focus.name}}’s chest rang out with a cheerful, springy triad.' },
      s5: { text: '“Mimo! La-la-la! ♪”' },
      s6: { text: 'Bobbing its mimosa flower crown, {{focus.name}} danced a few lively steps, its buttercream coat bouncing in the sunlight.' },
      s7: { text: '“You turned the tiny tremble of a blooming flower into a song! Thanks to you, we can hear spring itself right here in the room.”' }
    }
  },
  sp_mim_02_sunny_waltz: {
    title: 'A Little Waltz in the Sunset',
    summary: 'Usually lively, Mimolette softens its tune into a tender hum as twilight colors the floor.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Sunset Floor' },
      s4: { text: 'Though it had sung brightly all afternoon, as amber sunset washed across the floor, {{focus.name}} swayed its spring-green ribbon and shifted into a soft, hushed hum.' },
      s5: { text: '“Mimooo… hmm-hmm ♪”' },
      s6: { text: '“You aren’t just cheerful—you choose the exact music that fits the hour. What gentle ears you have.”' }
    }
  },

  // 12. vel: Bell Puff (2)
  sp_vel_01_bell_wingbeat: {
    title: 'Wingbeats and a Crown Bell',
    summary: 'Round as cotton candy, Bell Puff chimes softly as it rides the workshop draft.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Beneath the Skylight' },
      s4: { text: 'Ting-a-ling, ting-a-ling. Accompanied by a bright little chime, cotton-round {{focus.name}} flapped its cloud-shaped wings merrily overhead.' },
      s5: { text: '“Chime, puff! ♪”' },
      s6: { text: 'No sooner had it landed than it tucked right into a fluffy ball on the cushion, burying its pale yellow beak in its feathers.' },
      s7: { text: '“Spoken like a true bird of the Cloudsea—whenever the breeze is in a good mood, even your bell sounds extra bouncy!”' }
    }
  },
  sp_vel_02_cloud_nap_chime: {
    title: 'A Round Cloud’s Catnap',
    summary: 'Bell Puff’s tiny belly key rests quietly in rhythm with its soft, cozy breathing.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Winds of Marshmallow Cloudsea' },
      s4: { text: 'When Titi carefully stroked its downy feathers without bumping the bell atop its head, {{focus.name}} let out a single soft, reassured chime.' },
      s5: { text: '“Puffuuu… ting…”' },
      s6: { text: '“You look carefree, yet you always pick the exact spot where you feel safest to curl up.”' }
    }
  },

  // 13. arc: Arquill (2)
  sp_arc_01_star_feather: {
    title: 'Starlight Carried on Wingtips',
    summary: 'Arquill gathers sunlight by the window and glides down to leave a gentle glow by a dim shelf.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · High Bookshelf' },
      s5: { text: 'Spreading its wings atop the tall bookcase, {{focus.name}} caught the light until the star-crystal tips of its feathers gleamed pure gold.' },
      s6: { text: '“Kyurii! ✧”' },
      s7: { text: 'Trailing long comet-like tail plumes, it glided smoothly down to the dim storage nook, leaving a soft pool of starlight behind.' },
      s8: { text: '“Bringing light gathered from above down into shadowed corners… You have both far-seeing eyes and a deeply kind heart.”' }
    }
  },
  sp_arc_02_tail_comet: {
    title: 'Rest for Far-Seeing Eyes',
    summary: 'Dashing out on expeditions, Arquill unwinds quietly beside the warm lantern back home.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Beside the Lantern' },
      s4: { text: 'By the lantern’s mellow glow, {{focus.name}} carefully preened its sky-blue and golden feathers one by one.' },
      s5: { text: '“Kyuru…”' },
      s6: { text: '“You fly so boldly out in the sky, yet right here even your wingtips look relaxed. Rest as much as you like before our next journey.”' }
    }
  },

  // 14. gem: Gemina (2)
  sp_gem_01_crystal_tuning: {
    title: 'Crystal Ears and the Distiller',
    summary: 'Catching a faint vibration in the Arcane Distiller, Gemina gently tunes it back into harmony.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Arcane Distiller' },
      s4: { text: 'The moment a glass coil on the Arcane Distiller gave the faintest rattle, {{focus.name}}’s tall crystal ears snapped directly toward the sound.' },
      s5: { text: '“Kyuing, kon!”' },
      s6: { text: 'With one delicate tap of its star-wand tail against the clasp, the tremor vanished and clear Yumel light flowed smoothly again.' },
      s7: { text: '“Whoa…! You caught the imbalance and tuned it before I even noticed! Does the flow of magic sound like music to your ears?”' }
    }
  },
  sp_gem_02_gem_row: {
    title: 'Neat Rows in the Crystal Dish',
    summary: 'Methodical Gemina arranges crystal shards by hue and brightness just to watch them gleam.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Crystal Dish' },
      s4: { text: 'Before the Crystal Dish, pale rose crystal-fox {{focus.name}} nudged quartz shards into an orderly line from smallest to largest.' },
      s5: { text: '“Kon! ♪”' },
      s6: { text: '“How lovely…! It’s not just tidiness—you enjoy watching all the little glints reflect off one another, don’t you?”' }
    }
  },

  // 15. gran: Granitte (2)
  sp_gran_01_gentle_strength: {
    title: 'Gentle Might of Mint Crystal',
    summary: 'After shifting a heavy crate effortlessly, Granitte steps wide around a single fallen petal.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Supply Corner' },
      s4: { text: 'Seeing Titi try to shift a heavy wooden crate packed with alloy, {{focus.name}} toddled over, pressed its crystal horn gently against the side, and slid it smoothly to the wall.' },
      s5: { text: '“Grann! Brrru!”' },
      s6: { text: 'Spotting a tiny pressed flower on the floor on its way back, {{focus.name}} carefully steered its stout little legs in a wide detour around it.' },
      s7: { text: '“So strong, yet so careful not to bruise even the tiniest blossom. That gentleness is the coolest part about you, {{focus.name}}!”' }
    }
  },
  sp_gran_02_steady_steps: {
    title: 'Golden Joints and Unhurried Steps',
    summary: 'Granitte’s steady, unhurried pace fills Titi with quiet reassurance.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Memories of Jewelglow Caverns' },
      s4: { text: 'Whether carrying heavy materials or simply patrolling the workshop, {{focus.name}}’s stride never wavered, its mint-green crystals glowing calmly.' },
      s5: { text: '“Brrru! ♪”' },
      s6: { text: '“You don’t need to rush to be dependable. Having a companion who walks steadily beside us makes everything feel safe.”' }
    }
  },

  // 16. coro: Coropapi (2)
  sp_coro_01_heart_nose_share: {
    title: 'Heart-Shaped Nose and Shared Berries',
    summary: 'Finding a sweet woodland nut, Coropapi rolls it straight to Titi’s feet to share before taking a bite.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Beside the Basket' },
      s4: { text: 'Spotting a sweet nut that rolled out of the basket, {{focus.name}} wagged its tail enthusiastically, bobbing the petal trim along its back.' },
      s5: { text: '“Koro! Arf-arf!”' },
      s6: { text: 'Instead of gobbling it up alone, it nudged the treat right up to Titi’s shoe with its heart-shaped nose and looked up brightly.' },
      s7: { text: '“For someone who loves snacks so much, you always want to share the joy first! Come on, let’s split it half and half.”' }
    }
  },
  sp_coro_02_petal_sprint: {
    title: 'Leaf Ears on a Lively Patrol',
    summary: 'After zooming happily around the workshop, Coropapi curls up contentedly for a well-earned nap.',
    locationLabel: 'Stardust Workshop',
    steps: {
      s1: { label: 'Stardust Workshop · Rug' },
      s4: { text: 'After darting three lively laps around the workshop with its leaf-stitched ears fluttering, {{focus.name}} let out a happy puff and flopped right onto the cushion.' },
      s5: { text: '“Korooo… arf ♪”' },
      s6: { text: '“Play with all your heart, then rest with all your heart! Just having you here makes the whole workshop feel bouncy, {{focus.name}}.”' }
    }
  }
};
