/* ==========================================================================
   YUMEIRO TOY LAB — COMPLETE ENGLISH GAME DATA OVERLAY (Ver.4.1)
   - Localizes all read-only formal game data (`data.mjs`, `formal-data.mjs`,
     `research.mjs`), chapters, archives, story asset captions, 32-species lore,
     18 advanced research tasks, 12 magical phenomena, and 15 achievements
     WITHOUT mutating any Ver.2.1 core master file.
   ========================================================================== */

export const SPECIES_DATA_EN = Object.freeze({
  por: {
    appearance: 'A small rabbit with pure white, downy fur, pale pink ears, wide blue-violet eyes, golden star ear ornaments, and a shooting-star ribbon tail. A tiny clear star crystal rests on its chest.',
    personality: 'Deeply curious, yet a little shy',
    ecology: 'Lights up dim paths and guides companions who have lost their way.',
    behaviorTendencies: ['Observing glowing objects', 'Resting near Titi', 'Investigating dim corners']
  },
  pap: {
    appearance: 'A gentle pup with soft cream and sky-blue fur, long floppy ears, peach-colored eyes, translucent butterfly wings, and a golden heart-shaped wind-up key.',
    personality: 'Lively and affectionate',
    ecology: 'Rides gentle breezes, happily chasing floating fluff and ribbons.',
    behaviorTendencies: ['Flying', 'Inviting others to play', 'Following alongside Titi']
  },
  mel: {
    appearance: 'A pale lavender teddy bear with round ears, rose-tinted eyes, golden embroidery, and a heart-shaped music box set into its chest.',
    personality: 'Gentle and caring',
    ecology: 'Plays soft lullabies for companions who struggle to fall asleep.',
    behaviorTendencies: ['Singing', 'Resting with companions', 'Listening to musical toys']
  },
  cot: {
    appearance: 'A plump, cotton-candy pink rabbit with short lop ears, tiny white floral embroidery, and a fluffy tuft of a tail.',
    personality: 'Easygoing and careful',
    ecology: 'Rests among soft roots and follows sweet scents to uncover hidden materials.',
    behaviorTendencies: ['Scent-tracking', 'Napping', 'Admiring flowers']
  },
  ber: {
    appearance: 'A strawberry-milk pink rabbit with ruby-gem eyes, leaf-tipped ears, a white ruffled collar, and a berry-shaped crystal tail.',
    personality: 'Fashion-conscious and whimsical',
    ecology: 'Gathers the fragrances of fruit and blossoms, leaving a faint sweet aroma in its wake.',
    behaviorTendencies: ['Gathering flowers', 'Admiring ornaments', 'Taking interest in companions']
  },
  lun: {
    appearance: 'A rabbit with long silver-white fur, crescent-curved ears, a sheer lavender veil, pearl accents, and a moonstone resting on its brow.',
    personality: 'Quiet and contemplative',
    ecology: 'Senses drifting fragments of dreams hovering around slumbering creatures.',
    behaviorTendencies: ['Watching the moon', 'Watching over sleeping friends', 'Resting in quiet nooks']
  },
  pri: {
    appearance: 'A pearlescent white angelic rabbit with iridescent translucent ears, aurora-woven wings, a floating heart gem, and a seven-hued ribbon tail.',
    personality: 'Graceful and free-spirited',
    ecology: 'Draws light into its wings, painting faint arcs of rainbow wherever it flies.',
    behaviorTendencies: ['Perching up high', 'Soaring through sunlight', 'Seeking iridescent objects']
  },
  ete: {
    appearance: 'A fabled milk-white rabbit patterned with midnight-blue and gold starlight, wearing a starry crown, a transparent chest window cradling a tiny night sky, and a tail blending clock hands with shooting stars.',
    personality: 'Serene and deeply compassionate',
    ecology: 'Preserves forgotten memories as delicate crystals of dream.',
    behaviorTendencies: ['Watching over companions', 'Gazing at the starry sky', 'Drifting gently in midair']
  },
  mia: {
    appearance: 'A milk-tea colored kitten with mismatched ribbons, flower-shaped paw pads, a belled collar, and visible plush stitching.',
    personality: 'Curious and playfully mischievous',
    ecology: 'Uncovers materials tucked away in shady nooks and tangled grass.',
    behaviorTendencies: ['Searching for materials', 'Slipping into boxes', 'Chasing rolling objects']
  },
  noa: {
    appearance: 'A deep midnight-violet velvet kitten with golden moon-like eyes, a silver lace collar, and a long tail embroidered with stardust.',
    personality: 'Quiet and secretive',
    ecology: 'Discovers forgotten traces of dreams hidden within the stillness of night.',
    behaviorTendencies: ['Resting in quiet shadows', 'Watching from windowsills', 'Exploring softly']
  },
  mim: {
    appearance: 'A buttercream teddy bear wearing a mimosa crown and lime-green ribbon, with amber eyes and a petal-shaped music box mechanism.',
    personality: 'Cheerful and chatty',
    ecology: 'Turns the subtle dream vibrations of opening blossoms into bright melodies.',
    behaviorTendencies: ['Singing', 'Gathering blossoms', 'Dancing beside companions']
  },
  vel: {
    appearance: 'A round, cotton-candy white songbird with a pale yellow beak, cloud-shaped wings, a tiny bell atop its head, and a clockwork key on its belly.',
    personality: 'Carefree and sociable',
    ecology: 'Glides between clouds, chiming like a tiny bell with every wingbeat.',
    behaviorTendencies: ['Flying', 'Curling up to nap', 'Responding to sounds']
  },
  arc: {
    appearance: 'A small bird with pale blue and golden plumage, star-crystal wingtips, and long tail feathers trailing like a shooting star.',
    personality: 'Adventurous and keenly focused',
    ecology: 'Gathers light from high skies and carries it down into shadowed places.',
    behaviorTendencies: ['Perching on high ledges', 'Collecting starlight', 'Watching things in flight']
  },
  gem: {
    appearance: 'A petite pale-pink gemstone fox with large clear-crystal ears, a tail tipped like a star wand, and a gilded arcane clasp at its neck.',
    personality: 'Analytical and methodical',
    ecology: 'Senses shifts in Yumel currents and excels at fine-tuning arcane instruments.',
    behaviorTendencies: ['Inspecting mechanisms', 'Arranging gemstones', 'Moving in tidy patterns']
  },
  gran: {
    appearance: 'A sturdy mint-green gemstone unicorn with compact limbs, a faceted crystal horn, and gilded joint accents.',
    personality: 'Earnest and hardworking',
    ecology: 'Carries heavy loads and helps clear or rebuild collapsed pathways.',
    behaviorTendencies: ['Examining heavy objects', 'Assisting companions', 'Walking at a steady pace']
  },
  mer: {
    appearance: 'A petite mermaid doll with porcelain features, pale aqua curls, pearl ornaments, a scalloped bodice, and a translucent fish tail.',
    personality: 'Kind-hearted and friendly',
    ecology: 'Gathers dream bubbles from the water surface to guide friends through calm lakes.',
    behaviorTendencies: ['Swimming', 'Watching bubbles', 'Admiring pearls']
  },
  ros: {
    appearance: 'A fairy doll with porcelain features, rose-tinted curls, a layered petal gown, and delicate lace-like wings.',
    personality: 'Proud yet sensitive',
    ecology: 'Weaves dreams resting inside flower petals into clear, soaring melodies.',
    behaviorTendencies: ['Singing before flowers', 'Tidying its ribbons', 'Dancing']
  },
  sod: {
    appearance: 'A small dolphin with a clear round body filled with sparkling soda, star-shaped bubbles floating inside, tiny seashells, and sea-green fins.',
    personality: 'Bright and playful',
    ecology: 'Darts freely through clear water, crafting rings of shimmering bubbles for fun.',
    behaviorTendencies: ['Swimming', 'Chasing bubbles', 'Circling playfully around friends']
  },
  opal: {
    appearance: 'A translucent jellyfish-like creature resembling milky opal, with rainbow light flowing inside its bell, pearled short tendrils, and ribbon-like trailing tentacles.',
    personality: 'Quiet and deeply inquisitive',
    ecology: 'Reveals unseen currents of Yumel as shifting ripples of opalescent color.',
    behaviorTendencies: ['Floating', 'Studying crystals', 'Observing arcane instruments']
  },
  mira: {
    appearance: 'A snow-white bird fused with a silver hand mirror; a round looking-glass on its back reflects faint starlight, framed by wings of silver lace and feathers.',
    personality: 'Modest and observant',
    ecology: 'Reflects nearby dreams and lingering memories across its mirrored surface.',
    behaviorTendencies: ['Drifting quietly', 'Gazing into mirrors', 'Watching over friends']
  },
  cres: {
    appearance: 'A white fawn carrying a crescent silver mirror frame across its back, with a golden star on its brow, pearl ear accents, and filigree leg ornaments.',
    personality: 'Graceful and measured',
    ecology: 'Walks moonlit gardens, shedding gentle moonlight stored within its silver mirror.',
    behaviorTendencies: ['Walking softly', 'Observing moonlight', 'Emitting soft light']
  },
  tock: {
    appearance: 'A small owl-like being awakened from an antique clock, with a round brass body, clock-face chest, jeweled eyes, wind-up wings, and sturdy legs built to support heavy mechanisms.',
    personality: 'Punctual and deeply dependable',
    ecology: 'Gives steady rhythm to dream currents and coaxes halted grand mechanisms back to life.',
    behaviorTendencies: ['Watching clocks', 'Inspecting heavy gears', 'Patrolling calmly']
  },
  reine: {
    appearance: 'A miniature queen uniting a music-box doll and a celestial clock: porcelain features, pale golden hair, an amethyst-studded gown, a crown of clock hands, and a halo of floating gears.',
    personality: 'Composed and devoted to knowledge',
    ecology: 'Orders tangled dream memories and stabilizes intricate arcane mechanisms.',
    behaviorTendencies: ['Studying instruments', 'Floating serenely', 'Watching over companions']
  },
  coro: {
    appearance: 'A round peach-and-cream puppy with petal ornaments across its back, embroidered leaves at its ear tips, and a heart-shaped nose.',
    personality: 'Energetic and fond of treats',
    ecology: 'Wags its tail excitedly to share the news whenever it scents a fragrant material.',
    behaviorTendencies: ['Trotting about', 'Sniffing out materials', 'Playing with companions']
  },
  pors: {
    appearance: 'Retaining Poruru’s white fur and star ear ornaments, it now stands with tall ears, strong hind legs, a tail forked like a meteor trail, and a large star crystal orbited by golden arcs.',
    personality: 'Brave and brimming with curiosity',
    ecology: 'Illuminates wide spaces so companions can see every step ahead.',
    behaviorTendencies: ['Venturing into dark spaces', 'Guiding companions', 'Gathering light']
  },
  pord: {
    appearance: 'A twilight-sky gradient sweeps across its white fur; its ears curve like crescent moons, its tail splits into translucent starry ribbons, and its chest crystal unites moon and star.',
    personality: 'Thoughtful and observant',
    ecology: 'Reads quiet memories tucked deep inside drifting dreams.',
    behaviorTendencies: ['Listening to companions’ dreams', 'Resting peacefully', 'Watching the night sky']
  },
  pape: {
    appearance: 'Keeping Papillon’s cheerful expression, its limbs have grown agile, its butterfly wings expanded into sculpted cloud-tinted pinions, and an iridescent gem gleams in its wind-up key.',
    personality: 'Courageous and warmhearted',
    ecology: 'Guides companions safely through high currents with steady, confident flight.',
    behaviorTendencies: ['Flying', 'Inviting friends to play', 'Exploring high perches']
  },
  mele: {
    appearance: 'A grown lavender bear whose chest music box has blossomed into a multi-tiered jeweled keyboard; its ears curve like phonograph horns, trimmed with musical notes and concert frills.',
    personality: 'Affectionate and deeply expressive',
    ecology: 'Braids multiple dream melodies together to soothe tired hearts.',
    behaviorTendencies: ['Singing', 'Responding to music', 'Watching over companions']
  },
  miae: {
    appearance: 'A grown milk-tea cat with petal-layered chest fur, a full blossom-cluster tail, slightly longer ears, and a floral wreath around its neck.',
    personality: 'Inquisitive and caring toward younger companions',
    ecology: 'Distinguishes layered fragrances to uncover even the most elusive materials.',
    behaviorTendencies: ['Exploring', 'Inspecting boxes', 'Playing with companions']
  },
  geme: {
    appearance: 'A grown crystal fox with glowing arcane circuits visible inside its ears and limbs, a sculpted chest mechanism, and a tail branching into floating aurora crystals.',
    personality: 'Composed and passionately studious',
    ecology: 'Unravels and reweaves intricate currents of Yumel with effortless precision.',
    behaviorTendencies: ['Studying arcane devices', 'Aligning crystals', 'Observing shifts in light']
  },
  fusea: {
    appearance: 'A petite pegasus shaped from snowy fur and rainbow gemstones, crowned with a star-shaped horn, delicate wings, and a tail like ribbons of aurora.',
    personality: 'Free-spirited and perceptive',
    ecology: 'Blends starlight and wind-borne dreams to trace luminous arcane paths.',
    behaviorTendencies: ['Floating', 'Studying light', 'Inspecting arcane instruments']
  },
  fuseb: {
    appearance: 'A pearlescent miniature sea-dragon with translucent aqua and silver scales, crescent fins, a long ribbon tail, and a mirror-like gem set on its brow.',
    personality: 'Serene and enigmatic',
    ecology: 'Reads memories reflected upon water and preserves them within moonlit bubbles.',
    behaviorTendencies: ['Swimming quietly', 'Studying reflections', 'Basking in moonlight']
  }
});

export const SPECIES_LORE_EN = Object.freeze({
  por: {
    habitat: 'Stardust Workshop · Sun-dappled trails of Sugarstar Forest',
    cry: 'Piruru!',
    speciesTrait: 'Stores gentle dreamlight inside its clear star crystal, casting a soft guiding glow across dim paths and late-night workbenches.',
    individualNote: 'Though cautious as a species, some individuals peer boldly into shadowy corners, while others delight in playfully shifting the tint of their light.',
    celestiaNote: '“Those who become a first light notice even the smallest shadows. Sit quietly beside them without hurrying, and they will choose their own brightness.”'
  },
  pap: {
    habitat: 'Stardust Workshop · Windward ridges of Marshmallow Cloudsea',
    cry: 'Pafu, arf! ♪',
    speciesTrait: 'When its heart-shaped wind-up key harmonizes with a breeze, its translucent butterfly wings flutter and lift it as lightly as dandelion fluff.',
    individualNote: 'Most love chasing the wind, yet quiet thinkers exist among them who prefer watching drifting clouds from a high shelf.',
    celestiaNote: '“A wind-up key is not meant to turn on command. When a joyful breeze arrives, it turns to the beat of its own heart.”'
  },
  mel: {
    habitat: 'Stardust Workshop · Beside soft cushions and music boxes',
    cry: 'Meloo... ♪',
    speciesTrait: 'Its heart-shaped music box senses ripples of nearby dreams and turns them into soothing lullabies and gentle chords.',
    individualNote: 'Known for looking after others, though artisan-spirited individuals are just as happy weaving quiet melodies on their own.',
    celestiaNote: '“No tune plays the exact same way twice. The tempo shifts ever so slightly with the light and wind that companion saw today.”'
  },
  cot: {
    habitat: 'Sugarstar Forest · Beneath the roots of sugarflowers',
    cry: 'Mofuu...',
    speciesTrait: 'Carries floral fragrance in its cotton-soft fur and sniffs out sweet berries and fine thread tucked beneath the moss.',
    individualNote: 'Usually unhurried, yet certain individuals dart with surprising speed the moment they catch their favorite scent.',
    celestiaNote: '“It may look fast asleep, yet its little nose never stops counting the seasons of the forest.”'
  },
  ber: {
    habitat: 'Sugarstar Forest · Sweet berry thickets',
    cry: 'Churu! ♪',
    speciesTrait: 'Its berry-gem tail captures the aroma of fruit and blossoms, wrapping the air around it in a delicate, sweet ring.',
    individualNote: 'While famously particular about its ribbons, many individuals quietly straighten a companion’s bow with unexpected tenderness.',
    celestiaNote: '“Dressing up is not solely for others to admire. It is a small magic for keeping one’s own spirits bright.”'
  },
  lun: {
    habitat: 'Moonhare Garden · Shores of the Silver Pond',
    cry: 'Luu... mm',
    speciesTrait: 'With crescent-curved ears and a brow moonstone, it listens silently to dream fragments and lingering memories drifting near sleepers.',
    individualNote: 'Thoughtful by nature, yet some show an innocent spark—chasing ripples across a moonlit pond or marveling at an unfamiliar scent.',
    celestiaNote: '“Dream-reading is never prying. It is simply listening softly so a wandering dream can remember its way home.”'
  },
  pri: {
    habitat: 'High currents of Marshmallow Cloudsea · Sunlit windowsills',
    cry: 'Priin ✧',
    speciesTrait: 'Refracts sunlight through aurora wings and a seven-hued tail, leaving a fleeting arc of rainbow behind every flight.',
    individualNote: 'Free-spirited lovers of open sky, though affectionate individuals often circle gently near a trusted friend’s shoulder.',
    celestiaNote: '“Trap a rainbow and it fades. It stays lovely precisely because Prismel paints a fresh one with every flight.”'
  },
  ete: {
    habitat: 'Amusement Park of Forgotten Dreams · Beneath starlit skies',
    cry: 'Eruu... ✧',
    speciesTrait: 'A fabled Toymel whose clear chest window holds a miniature starry sky, quietly crystallizing forgotten memories so they are never lost.',
    individualNote: 'Dignified and serene, yet each individual has its own playful side—often squinting fondly at tiny antique trinkets.',
    celestiaNote: '“The memory-keeping rabbit does not awaken to bind us to the past. It wakes to hold cherished days close while lighting the step ahead.”'
  },
  mia: {
    habitat: 'Grassy glades of Sugarstar Forest · Empty boxes in the workshop',
    cry: 'Myaro!',
    speciesTrait: 'With mismatched ribbons and blossom paw pads, it uses a keen nose to uncover materials rolled into narrow gaps and dusty boxes.',
    individualNote: 'Playful mischief is common, yet calm individuals are content to spend whole afternoons sunbathing in a quiet bookshelf corner.',
    celestiaNote: '“A frayed stitch is only proof of old play. Mend it gently, and they will show it off like a brand-new treasure map.”'
  },
  noa: {
    habitat: 'Moonlit shadows of Moonhare Garden · Workshop windowsills',
    cry: 'Noaa...',
    speciesTrait: 'Blends into evening air in midnight-violet velvet and stardust embroidery, sensing forgotten dream traces hidden in night’s hush.',
    individualNote: 'Prefers quiet solitude at first, yet once trust blooms, many will sit silently beside a friend and share their favorite windowsill.',
    celestiaNote: '“A companion who treasures time alone is not pushing others away—they are simply polishing their own quiet star.”'
  },
  mim: {
    habitat: 'Flowerbeds of Sugarstar Forest · Sunlit worktables',
    cry: 'Mimo, la-la! ♪',
    speciesTrait: 'Wears a mimosa crown and petal music box, transforming the faint dream tremor of blooming buds into cheerful song.',
    individualNote: 'Many keep up a lively, chatterbox rhythm, while gentler individuals offer only a soft hum as evening settles.',
    celestiaNote: '“Human ears cannot hear a flower open. Yet when Mimolette sings, the whole room fills with the warmth of spring.”'
  },
  vel: {
    habitat: 'Marshmallow Cloudsea · Fluffcloud Nest',
    cry: 'Chirin, pafu!',
    speciesTrait: 'Soars between billowing clouds in a round puff of white, chiming clearly with the tiny bell atop its crown as it flaps.',
    individualNote: 'Mostly breezy and sociable, though meticulous individuals carefully test every gust before taking wing.',
    celestiaNote: '“On days when Bell Puff’s bell rings light and clear, the cloudsea winds are gentle too. It tells us the mood of the sky.”'
  },
  arc: {
    habitat: 'High ridges of Marshmallow Cloudsea · Under open stars',
    cry: 'Kyurii! ✧',
    speciesTrait: 'Gathers starlight from upper skies with its star-crystal wingtips and carries it like a falling star into dark caverns and dusk trails.',
    individualNote: 'Focused adventurers outdoors, yet in the workshop some become relaxed homebodies who preen happily beside a warm lantern.',
    celestiaNote: '“A small bird that knows the highest skies still stoops to light a shadowed footpath. That contrast holds the tenderness of dreams.”'
  },
  gem: {
    habitat: 'Jewelglow Caverns · Near the arcane distillation apparatus',
    cry: 'Kyuin, kon!',
    speciesTrait: 'Listens for subtle ripples in Yumel through clear crystal ears and tunes intricate gears and circuits with its wand-tipped tail.',
    individualNote: 'Methodical by habit, yet some turn wonderfully childlike the moment they find pretty shards to line up by color.',
    celestiaNote: '“At times their touch on an instrument is gentler than mine. Beyond theory, they listen to the breathing of the crystal itself.”'
  },
  gran: {
    habitat: 'Jewelglow Caverns · Near interlocking crystal gates',
    cry: 'Guran, brrr!',
    speciesTrait: 'Holds remarkable steadiness inside its mint-green gemstone frame, bracing heavy stones and crumbling crystal pillars with care.',
    individualNote: 'Earnest and tireless, yet many display quiet delicacy—taking a long detour just to avoid brushing a tiny blossom.',
    celestiaNote: '“Strength is not for pushing others aside. Granitte taught me it exists to hold a friend’s path steady.”'
  },
  mer: {
    habitat: "Mermaid's Soda Lake · Bubble Shore",
    cry: 'Pururu... ♪',
    speciesTrait: 'Glides over clear water with a translucent fish tail, gathering dream bubbles into softly glowing lanterns for travelers.',
    individualNote: 'Warm and gentle with friends, though a spirited curiosity shines through whenever a rare shell glints on the lakebed.',
    celestiaNote: '“Merchelle turns the loneliness of sunken toys into a gentle cradle of song and shimmering bubbles.”'
  },
  ros: {
    habitat: "Shores of Mermaid's Soda Lake · Petal-strewn windowsills",
    cry: 'Rosee... ♪',
    speciesTrait: 'Sways in a gown of layered petals and lace wings, weaving the dreams held in drifting petals into a crystalline soprano.',
    individualNote: 'Known for poised pride, yet when meeting a cherished friend’s gaze, some shyly fold their wings with endearing charm.',
    celestiaNote: '“Taking pride in beauty is never the same as looking down on others. Roselica sings as plainly and honestly as a rose blooms.”'
  },
  sod: {
    habitat: "Mermaid's Soda Lake · Soda Shallows",
    cry: 'Shuwa, kyuru!',
    speciesTrait: 'Star-shaped soda bubbles dance inside its clear round body, sparkling all the brighter as its excitement grows.',
    individualNote: 'Most love exuberant loops through the water, while quieter individuals spend calm minutes comparing their bubbles to sunlit glass.',
    celestiaNote: '“Because sparkling bubbles vanish in a blink, they remind us how bright this very moment is.”'
  },
  opal: {
    habitat: "Deep waters of Mermaid's Soda Lake · Beside the workshop gem dish",
    cry: 'Powaaan... ✧',
    speciesTrait: 'Displays unseen Yumel density and shifting dream currents as rainbow ribbons gliding inside its milky-opal bell.',
    individualNote: 'A serene observer, yet many softly sway their pearled tendrils in greeting whenever a companion draws near.',
    celestiaNote: '“More accurately than any gauge, Opalyun shows the gentleness of a room’s air through shifting hues.”'
  },
  mira: {
    habitat: 'Moonhare Garden · Above the Silver Pond',
    cry: 'Miraa...',
    speciesTrait: 'Flies silently on silver-lace wings, its mirrored back catching soft starlight and fleeting glimpses of nearby dreams.',
    individualNote: 'Quietly observant, though mischievous individuals tilt their mirror so Titi can peek at a charming sight too.',
    celestiaNote: '“A mirror never lies, yet it may choose its angle. Miraneige always seems to find the kindest one.”'
  },
  cres: {
    habitat: 'Moonhare Garden · Laurel pathways',
    cry: 'Sereeenn... ✧',
    speciesTrait: 'Stores moonlight inside its crescent silver mirror and leaves a quiet ribbon of silver starlight wherever it steps by night.',
    individualNote: 'Graceful and measured, yet with those it trusts, it leans its golden brow star close in a warm, silent greeting.',
    celestiaNote: '“The night garden is nothing to fear. The moonlight Selenetia carries lights the footpath without waking a single sleeping flower.”'
  },
  tock: {
    habitat: 'Amusement Park of Forgotten Dreams · Near the Clocktower',
    cry: 'Kachi, hoo!',
    speciesTrait: 'Ticks with steady poise in its brass clock-face chest, imparting rhythm and strength to coax grand halted mechanisms back into motion.',
    individualNote: 'Dependable and exact at work, yet on quiet afternoons some curl up for a long nap without glancing at the hands once.',
    celestiaNote: '“Force alone cannot restart a stopped clock. It takes a heartbeat that believes in the next second.”'
  },
  reine: {
    habitat: 'Amusement Park of Forgotten Dreams · Clocktower of Memories',
    cry: 'Reine... ✧',
    speciesTrait: 'Guides floating gears beneath a crown of clock hands, untangling knotted dream memories and steadying intricate arcane works.',
    individualNote: 'Poised and scholarly, yet many watch the workshop’s tiny music boxes and playful friends with a warm, fond gaze.',
    celestiaNote: '“Not to lock memories away, but to return them to the cycle—Reine Memoria’s gears always trace an open circle.”'
  },
  coro: {
    habitat: 'Sugarstar Forest · Flower meadows bordering Marshmallow Cloudsea',
    cry: 'Koro, arf arf!',
    speciesTrait: 'With petal ornaments and a heart-shaped nose, it wags its whole tail whenever it scents a sweet treat or rare material.',
    individualNote: 'Cheerful and fond of snacks, yet thoughtful individuals often nudge a newly found berry over to a friend before tasting a bite.',
    celestiaNote: '“Because Coropapi never keeps a happy discovery to itself, laughter gathers around it like sunlight.”'
  },
  pors: {
    habitat: 'Stardust Workshop · Shadowed caverns and starlit trails',
    cry: 'Stella, piruru! ✧',
    speciesTrait: 'The grown form of a Poruru whose Magic has blossomed; its large star crystal and meteor tail light wide stretches to lead companions.',
    individualNote: 'Evolution preserves the very same individual’s memories and habits—watching a once-shy companion step forward to light the way is deeply moving.',
    celestiaNote: '“Even as its glow grows grand, it never forgets its first tiny flicker. That is what growth truly means.”'
  },
  pord: {
    habitat: 'Stardust Workshop windowsills · Moonhare Garden',
    cry: 'Nocta... piruu',
    speciesTrait: 'The grown form of a Poruru whose Intellect has deepened; crescent ears and a moon-star crystal read unspoken memories within dreams.',
    individualNote: 'Every cherished habit and favorite nook from its days as Poruru lives on, its quiet comfort now clearer and deeper than ever.',
    celestiaNote: '“A Poruru who chose not only to shine, but to listen—gaining the wisdom to feel at peace in the hush of night.”'
  },
  pape: {
    habitat: 'Marshmallow Cloudsea · High rafters of Stardust Workshop',
    cry: 'Ciel, wafuun! ♪',
    speciesTrait: 'The grown form of a Papillon strengthened by Stamina; sculpted cloud-wings and a prism key guide companions steadily through brisk winds.',
    individualNote: 'It still chases ribbons with puppyish joy, yet now shields wavering friends from crosswinds with calm reliability.',
    celestiaNote: '“Able to soar high yet still glancing back to match everyone’s pace—proof of a heart that truly loves the sky.”'
  },
  mele: {
    habitat: 'Stardust Workshop · Seashell Stage and flowerbeds',
    cry: 'Caaan... meloo ♪',
    speciesTrait: 'The grown form of a Meloro whose Charm has blossomed; jeweled keys and phonograph-curved ears braid multiple dream melodies into harmony.',
    individualNote: 'Built upon the simple lullabies of its early days, its chords now weave in memories of every friend met along the road.',
    celestiaNote: '“A single tune became rich harmony because it spent so long listening closely to so many voices.”'
  },
  miae: {
    habitat: 'Sugarstar Forest · Workshop shelves and flowerpots',
    cry: 'Myaruru! ♪',
    speciesTrait: 'The grown form of a Myalotte fortified by Strength; swaying its blossom-cluster tail, it sorts layered scents to uncover elusive materials.',
    individualNote: 'Its kittenish love of empty boxes and playful curiosity never fade, now paired with a supple gentleness toward younger companions.',
    celestiaNote: '“Even after blooming tall like a flower, it still checks whether it fits inside its favorite box.”'
  },
  geme: {
    habitat: 'Jewelglow Caverns · Arcane distillation apparatus',
    cry: 'Aurora, kyuin! ✧',
    speciesTrait: 'The grown form of a Gemina enriched by Magic and experience; floating aurora crystals and glowing circuits reweave intricate currents of Yumel.',
    individualNote: 'Keeping the methodical curiosity of its youth, it comes to cherish not only neat order, but the living shimmer beyond any blueprint.',
    celestiaNote: '“The crisp elegance of a blueprint and the uncalculated sparkle of life—Gem Aurora learns to love both.”'
  },
  fusea: {
    habitat: 'Skylights of Stardust Workshop · Rainbow-lit skies',
    cry: 'Polka, sharan! ✧',
    speciesTrait: 'A brand-new, independent pegasus Toymel awakened where Star and Cloud dreams resonate, tracing luminous wind-paths with its aurora tail.',
    individualNote: 'Rather than inheriting the memories or identity of the companions who lent their dream resonance, it begins its own unique life from day one.',
    celestiaNote: '“What blooms where two dreams meet is never a substitute for either—it is a new life bearing a name all its own.”'
  },
  fuseb: {
    habitat: "Moonlit Mermaid's Soda Lake · Quiet water basins of the workshop",
    cry: 'Sirene... ♪',
    speciesTrait: 'A brand-new, independent pearlescent sea-dragon awakened where Water and Dream resonate, sealing reflections of memory inside moonlit bubbles.',
    individualNote: 'Awakening as an individual wholly its own, it explores the workshop with fresh eyes and weaves its very first memories.',
    celestiaNote: '“When moonlight rests on water, the water is not a copy of the moon—it becomes a sight belonging to that night alone. Sirene Luna’s birth is much the same.”'
  }
});

export const TOY_DATA_EN = Object.freeze({
  rabbit: {
    appearance: 'A white antique plush rabbit with star ear ornaments, a pale pink ribbon, and a tiny gem window set into its chest.',
    discoveryText: 'A white antique plush rabbit with star ear ornaments, a pale pink ribbon, and a tiny gem window on its chest. Holding it reveals the faint pulse of a slumbering dream.'
  },
  pup: {
    appearance: 'A cream-colored clockwork pup with translucent butterfly wings, a golden wind-up key, and a sky-blue ribbon.',
    discoveryText: 'A cream-colored clockwork pup with butterfly wings, a golden wind-up key, and a sky-blue ribbon. Holding it reveals the faint pulse of a slumbering dream.'
  },
  bear: {
    appearance: 'A lavender teddy-bear music box with a heart-shaped musical mechanism on its chest and delicate gold embroidery.',
    discoveryText: 'A lavender teddy-bear music box with a heart-shaped musical mechanism and gold embroidery. Holding it reveals the faint pulse of a slumbering dream.'
  },
  cat: {
    appearance: 'A milk-tea plush kitten with a belled collar, mismatched ribbons, and careful hand-stitched details.',
    discoveryText: 'A milk-tea plush kitten with a belled collar, mismatched ribbons, and delicate embroidery. Holding it reveals the faint pulse of a slumbering dream.'
  },
  bird: {
    appearance: 'A porcelain-smooth white and sky-blue songbird toy with golden plumage trim and a small belly wind-up key.',
    discoveryText: 'A white and sky-blue porcelain-like songbird toy with golden feather accents and a belly wind-up key. Holding it reveals the faint pulse of a slumbering dream.'
  },
  wand: {
    appearance: 'A rose-tinted magic wand topped with a clear star-shaped gem, gilded filigree, and a tiny ribbon.',
    discoveryText: 'A rose-tinted magic wand crowned with a clear star gem, gold filigree, and a tiny ribbon. Holding it reveals the faint pulse of a slumbering dream.'
  },
  doll: {
    appearance: 'An antique doll with a porcelain face, pale aqua curls, and a delicate dress shaped like scalloped seashells.',
    discoveryText: 'An antique doll with a bisque porcelain face, pale aqua curls, and a seashell-inspired gown. Holding it reveals the faint pulse of a slumbering dream.'
  },
  globe: {
    appearance: 'A clear glass sphere sealing seashells, pearls, azure water, and star-shaped bubbles atop a white-and-gold pedestal.',
    discoveryText: 'A clear snow globe holding shells, pearls, blue water, and star bubbles on a white-and-gold base. Holding it reveals the faint pulse of a slumbering dream.'
  },
  mirror: {
    appearance: 'A hand mirror adorned with a silver crescent, pearls, and amethyst gems; a faint starry sky shimmers across its glass.',
    discoveryText: 'A hand mirror set with a silver crescent, pearls, and violet gems, reflecting a faint starry sky. Holding it reveals the faint pulse of a slumbering dream.'
  },
  clock: {
    appearance: 'A white-and-gold tabletop clock featuring a miniature figurine, clear dial, brass gears, and violet gemstones.',
    discoveryText: 'A white-and-gold tabletop clock with a tiny figurine, clear dial, brass gears, and violet gems. Holding it reveals the faint pulse of a slumbering dream.'
  },
  royal: {
    appearance: 'A milk-white antique rabbit adorned with a tiny crown, starry ribbon, halted celestial timepiece, and clear chest gem window.',
    discoveryText: 'A milk-white antique rabbit bearing a crown, starry ribbon, halted celestial clock, and clear gem window. Holding it reveals the faint pulse of a slumbering dream.'
  }
});

export const MATERIAL_DATA_EN = Object.freeze({
  cotton:      { appearance: 'Soft white and rose-pink tufts of fluff', desc: 'Soft white and rose-pink tufts of dream fluff.' },
  thread:      { appearance: 'A pearlescent spool of fine thread', desc: 'A pearlescent spool of fine sewing thread.' },
  silver:      { appearance: 'Slender arcane thread shimmering silver', desc: 'Slender arcane thread with a gentle silver sheen.' },
  dust:        { appearance: 'Tiny golden motes shaped like stars', desc: 'Tiny golden motes of starlight.' },
  sugar:       { appearance: 'Pink and white sugar-cube crystals', desc: 'Pink and white crystalline sugar cubes.' },
  berry:       { appearance: 'Translucent red berry-shaped gemstone', desc: 'A translucent crimson gem shaped like a sweet berry.' },
  gear:        { appearance: 'A delicate golden miniature gear', desc: 'A finely crafted miniature golden gear.' },
  fluff:       { appearance: 'Pale sky-blue wisps of cloud down', desc: 'Pale sky-blue wisps of airy cloud fluff.' },
  rain:        { appearance: 'A clear teardrop gem refracting seven hues', desc: 'A clear teardrop gem refracting soft rainbow light.' },
  feather:     { appearance: 'A translucent white crystal shaped like a feather', desc: 'A translucent white crystal delicately shaped like a feather.' },
  wind:        { appearance: 'An aqua gear etched with swirling wind motifs', desc: 'An aqua gear etched with airy wind swirls.' },
  quartz:      { appearance: 'A clear, multifaceted crystal', desc: 'A colorless, multifaceted transparent quartz crystal.' },
  metal:       { appearance: 'Arcane alloy gleaming in gold and silver', desc: 'A lustrous arcane alloy blending gold and silver.' },
  glow:        { appearance: 'A golden crystal radiating warm light from within', desc: 'A golden crystal radiating gentle warmth from within.' },
  chip:        { appearance: 'Irregular pink and violet crystal shards', desc: 'Irregular shards of rose and violet crystal.' },
  pearl:       { appearance: 'A smooth, milk-white round pearl', desc: 'A smooth, milk-white pearl.' },
  foam:        { appearance: 'A pale aqua spherical bubble crystal', desc: 'A pale aqua crystal shaped like a frozen bubble.' },
  aqua:        { appearance: 'A blue-green teardrop crystal', desc: 'A sea-tinted blue-green teardrop gem.' },
  shell:       { appearance: 'A rosy shell with an iridescent inner sheen', desc: 'A rosy seashell lined with iridescent mother-of-pearl.' },
  moon:        { appearance: 'A nocturnal blossom with silver-white petals and a golden heart', desc: 'A night-blooming flower with silver petals and a golden core.' },
  moonpearl:   { appearance: 'A silver-violet pearl reflecting moonlight', desc: 'A silver-violet pearl that softly catches the moon.' },
  dew:         { appearance: 'A clear violet droplet of twilight dew', desc: 'A clear, amethyst-tinted droplet of night dew.' },
  pollen:      { appearance: 'Pale golden luminescent flower pollen', desc: 'Pale golden pollen glowing softly with dreams.' },
  phantom:     { appearance: 'A translucent violet clockwork gear', desc: 'A translucent violet gear shimmering like a memory.' },
  eternal:     { appearance: 'A clear crystal holding starlight and clockwork glow inside', desc: 'A clear crystal cradling a tiny starry sky and clockwork light.' },
  heart:       { appearance: 'A heart-shaped gem gleaming in seven colors', desc: 'A heart-shaped gemstone glowing with iridescent light.' },
  angel:       { appearance: 'A dreamlike feather shimmering in pearl and gold', desc: 'An ethereal feather shimmering with pearl and gold.' },
  dreamthread: { appearance: 'Arcane thread gleaming with seven colors', desc: 'Arcane thread woven from seven-hued light.' },
  star:        { appearance: 'A golden star-shaped gemstone', desc: 'A golden gemstone faceted like a star.' },
  prism:       { appearance: 'A clear crystal that splits light into seven hues', desc: 'A transparent crystal that parts light into a gentle spectrum.' },
  cloth:       { appearance: 'White arcane fabric woven with silver thread', desc: 'Fine white mending cloth woven with silver arcane thread.' }
});

export const AREA_DATA_EN = Object.freeze({
  0: {
    subtitle: 'The sugarflowers are wilting, and the sunlit glades grow dim.',
    goal: 'Help the Sugarflowers Bloom',
    line: 'Warm dreamlight is spilling out from the blooming flowers...!',
    maintenance: 'Sugarflower Observation & Dream-Crystal Gathering',
    nodes: {
      start:  'The forest entrance. Let us look for supplies to bring back to the workshop.',
      gather: 'Star-shaped fruits and sewing supplies can be gathered here.',
      toy:    'Beneath fallen leaves rests a ribbon-wrapped treasure chest.',
      dark:   'Search for hidden writing tucked among the wilting blossoms.',
      bridge: 'Cross the shallow stream or make a bridge from fallen branches.',
      wild:   'Wild Toymel are resting beneath the sweet-scented leaves.',
      rest:   'Pause for a moment wrapped in a sweet, comforting fragrance.',
      goal:   'Return a Sugar Crystal to bring dreamlight back to the blossoms.'
    }
  },
  1: {
    subtitle: 'Small birds rest their wings beneath a broken rainbow.',
    goal: 'Restore the Broken Rainbow',
    line: 'The rainbow reaches as far as their wings can carry them. They will never lose their way again.',
    maintenance: 'Retuning the Rainbow Current',
    nodes: {
      start:  'A wooden pier drifting gently upon the breeze.',
      gather: 'Light cloud fluff and delicate feathers gather underfoot.',
      bridge: 'Fly across the gap, or read the breeze to step from cloud to cloud.',
      rest:   'A calm perch where fresh clouds billow gently from below.',
      wild:   'Little songbirds are searching for the missing half of the rainbow.',
      toy:    'A quiet toy sleeps here with its wings folded neatly.',
      goal:   'Use Rainbow Dewdrops and Cloud Fluff to reweave the sky path.'
    }
  },
  2: {
    subtitle: 'Dimmed crystal pillars stretch deep beneath the earth.',
    goal: 'Return Light to the Crystal Pillars',
    line: 'Every crystal glows like a glass marble someone once treasured.',
    maintenance: 'Crystal Resonance Study',
    nodes: {
      start:  'Cool subterranean air drifts softly from the cavern entrance.',
      gather: 'Thin flakes of clear quartz can be gathered along the seam.',
      wild:   'Wild companions gather here, following faint glints of crystal light.',
      gate:   'Align the arcane pattern with magic, or balance the crystal’s weight.',
      toy:    'An antique wand rests here, tracing faint lines of light.',
      rest:   'The soft murmur of spring water eases away fatigue.',
      goal:   'Return a Luminous Crystal to send light flowing through the whole cavern.'
    }
  },
  3: {
    subtitle: 'The songs of sunken toys rise to the surface as shimmering bubbles.',
    goal: 'Restore the Seashell Chorus',
    line: 'The whole lake is singing along with the sunken toys’ melody.',
    maintenance: 'Tuning the Seashell Melodies',
    nodes: {
      start:  'Pearlescent bubbles pop gently along the water’s edge.',
      gather: 'Materials can be collected right along the sparkling shallows.',
      dive:   'Dive for a shortcut, or craft a bubbly stepping-stone with a singing shell.',
      wild:   'Answer softly to the gentle voices drifting from across the water.',
      toy:    'A porcelain doll sleeps safely inside a cradle of shells.',
      rest:   'Sit upon a broad floating lilypad for a quiet breather.',
      goal:   'Return song to the shells so music echoes across the lake.'
    }
  },
  4: {
    subtitle: 'Until moonrise, the memory-bearing flowers rest in quiet slumber.',
    goal: 'Set the Moonclock',
    line: 'The dreams inside the flowers have woken up—it is the same glow as the workshop’s key.',
    maintenance: 'Observing the Moonlit Cycle',
    nodes: {
      start:  'The garden paths shift softly beneath the moonlight.',
      gather: 'Gather Dream Pollen by day; Moonflowers and Night Dew appear at night.',
      rest:   'A quiet bench for resting while awaiting dusk and moonrise.',
      gate:   'Read the sleeping dreams to pass, or study the floral magic.',
      toy:    'Reach gently for a forgotten keepsake reflected in the silver water.',
      wild:   'Wild companions gather only at night to share glimpses of dream shards.',
      goal:   'Place a Moonflower and Night Dew to align the clock with the moon.'
    }
  },
  5: {
    subtitle: 'The final light waits beyond the halted carousel.',
    goal: 'Restore the Dream Cycle',
    line: 'She sealed the dreams away to protect the forgotten toys. But now, those dreams are free to find their way home, wherever that may be.',
    maintenance: 'Tending the Dream Cycle',
    nodes: {
      start:  'A doll whose name tag has faded watches quietly beside the gate.',
      gather: 'Materials imbued with fond memories of the park linger here.',
      toy:    'A final sleeping toy rests upon the quiet puppet stage.',
      stage1: 'Fit the gears back into place to awaken the dream turbine.',
      wild:   'The companions who gather here still guard Celestia’s memories with care.',
      stage2: 'When light reaches from the Ferris wheel, the keyhole Celestia left appears.',
      rest:   'Take a quiet breath beside the warm glow of the carousel.',
      goal:   'After waking both landmarks, reconnect the cycle with an Eternal Dream Crystal.'
    }
  }
});

export const MISSIONS_EN = Object.freeze({
  bond:    { title: 'First Awakening', desc: 'Welcome your very first Toymel companion.' },
  toy:     { title: 'Lost Keepsakes', desc: 'Bring back 1 kind of prototype toy from an expedition.' },
  friend:  { title: 'Workshop Companions', desc: 'Record 2 Toymel species in your Compendium.' },
  ability: { title: 'Observing Small Wonders', desc: 'Use exploration abilities 3 times.' },
  growth:  { title: 'Chronicle of Growth', desc: 'Help 1 Toymel evolve.' },
  study:   { title: 'Material Specimen Book', desc: 'Collect 15 different kinds of materials.' },
  zone0:   { title: 'Help the Sugarflowers Bloom', desc: 'Restore Sugarstar Forest and return safely to the workshop.' },
  zone1:   { title: 'Restore the Broken Rainbow', desc: 'Restore Marshmallow Cloudsea and return safely to the workshop.' },
  zone2:   { title: 'Return Light to the Crystal Pillars', desc: 'Restore Jewelglow Caverns and return safely to the workshop.' },
  zone3:   { title: 'Restore the Seashell Chorus', desc: "Restore Mermaid's Soda Lake and return safely to the workshop." },
  zone4:   { title: 'Set the Moonclock', desc: 'Restore Moonhare Garden and return safely to the workshop.' },
  zone5:   { title: 'Restore the Dream Cycle', desc: 'Restore the Amusement Park of Forgotten Dreams and return to the workshop.' }
});

export const CHAPTERS_EN = Object.freeze({
  ch0: {
    actTitle: 'Act I: Encounters & Discovery',
    code: 'Prologue',
    title: 'A Small Key and Sleeping Toys',
    stageName: 'Stardust Workshop',
    theme: 'Beginnings · Encounters · The Spark of Life',
    summary: 'With her grandmother Celestia’s letter and the Enchanted Heart Key in hand, Titi enters Stardust Workshop and awakens her first Toymel.'
  },
  ch1: {
    actTitle: 'Act I: Encounters & Discovery',
    code: 'Chapter 1',
    title: 'Dreams Alight on Sugarflowers',
    stageName: 'Sugarstar Forest',
    theme: 'Birth of Life · Living with Nature · First Hope',
    summary: 'In Sugarstar Forest, cradle of dream growth, meeting wild Toymel and restoring the Sugarflower Spring reveals how life and land sustain one another.'
  },
  ch2: {
    actTitle: 'Act I: Encounters & Discovery',
    code: 'Chapter 2',
    title: 'Beyond the Rainbow',
    stageName: 'Marshmallow Cloudsea',
    theme: 'Freedom · Setting Out · Value of Different Gifts',
    summary: 'Across Marshmallow Cloudsea, carrier of dreams, repairing the broken Rainbow Loom uncovers a shared craft linking the workshop to the world’s grand mechanisms.'
  },
  ch3: {
    actTitle: 'Act II: Research & Truth',
    code: 'Chapter 3',
    title: 'Memories Asleep in Crystal',
    stageName: 'Jewelglow Caverns',
    theme: 'Storing & Sharing Dreams · Preserving Memory · Quiet Doubts',
    summary: 'Deep within Jewelglow Caverns, Titi finds Celestia’s preservation logs and begins to question the difference between storing dreams and letting them flow.'
  },
  ch4: {
    actTitle: 'Act II: Research & Truth',
    code: 'Chapter 4',
    title: 'The Lake Where Two Dreams Resonate',
    stageName: "Mermaid's Soda Lake",
    theme: 'Resonance · Friendship · Harmony in Diversity',
    summary: "At Mermaid's Soda Lake, the harmony of paired abilities plants the seed of Studies in Living Harmony—and uncovers traces of a great past tuning."
  },
  ch5: {
    actTitle: 'Act II: Research & Truth',
    code: 'Chapter 5',
    title: 'The Moonclock and Grandmother’s Letter',
    stageName: 'Moonhare Garden',
    theme: 'Memory · Inheritance · Understanding the Past',
    summary: 'In Moonhare Garden, Titi meets Celestia’s Dream Echo, learns the truth behind The Great Dreamseal, and chooses her own path as a researcher.'
  },
  ch6: {
    actTitle: 'Act III: Inheritance & Renewal',
    code: 'Final Chapter',
    title: 'Amusement Park of Forgotten Dreams',
    stageName: 'Amusement Park of Forgotten Dreams',
    theme: 'Synthesis · Inheritance · Choice · Renewal',
    summary: 'Uniting findings from all five lands, Titi restores the Ferris wheel, the Clocktower of Memories, and The Grand Dream Mainspring to renew the Dream Cycle.'
  },
  ch7: {
    actTitle: 'Act III: Inheritance & Renewal',
    code: 'Epilogue',
    title: 'Dreams Yet to Be Born',
    stageName: 'Restored Park & Stardust Workshop',
    theme: 'Future · Inheritance · A New Chapter of Research',
    summary: 'In a world where dreams flow freely again, Titi reflects on cherished memories with her companions and begins a new chapter at Stardust Workshop.'
  },
  // Life Story Chapters
  life_species: {
    actTitle: 'Tales of Dreams & Life',
    code: 'Species Tales',
    title: 'Field Notes on 32 Toymel Species',
    stageName: 'Stardust Workshop & Yumelia',
    theme: 'Origins · Abilities · Ecology · Character',
    summary: 'Stories of light, melody, wind, blossoms, crystals, and dreams unique to all 32 Toymel species.'
  },
  life_individual: {
    actTitle: 'Tales of Dreams & Life',
    code: 'Individual Tales',
    title: 'Each Companion’s Character & Path',
    stageName: 'Stardust Workshop',
    theme: 'Temperament · Preferences · Experience · Continuity',
    summary: 'Even within the same species, every Toymel lives a small, irreplaceable life shaped by its own temperament and memories.'
  },
  life_friendship: {
    actTitle: 'Tales of Dreams & Life',
    code: 'Bonds',
    title: 'Friendships & Trust with Titi',
    stageName: 'Stardust Workshop & Expeditions',
    theme: 'Companionship · Mutual Trust',
    summary: 'Quiet stories of relationships blossoming through play, shared journeys, and unhurried afternoons together.'
  },
  life_daily: {
    actTitle: 'Tales of Dreams & Life',
    code: 'Workshop Days',
    title: 'Gentle Days at Stardust Workshop',
    stageName: 'Stardust Workshop',
    theme: 'Daily Living · Workshop Nooks · Passing Hours',
    summary: 'Unhurried glimpses of the Toymel enjoying their natural daily routines between research and travels.'
  },
  life_ecology: {
    actTitle: 'Tales of Dreams & Life',
    code: 'Ecology',
    title: 'Wild Toymel & Living Landscapes',
    stageName: 'The Six Regions of Yumelia',
    theme: 'Living Harmony · Wild Observation · Renewal',
    summary: 'Living portraits of Yumelia’s six regions and the wild Toymel who share in the Dream Cycle.'
  },
  life_emergent: {
    actTitle: 'Tales of Dreams & Life',
    code: 'Living Chronicles',
    title: 'Stories Woven from Real Moments',
    stageName: 'Stardust Workshop & Yumelia',
    theme: 'Shared Experiences · Living Magic · Causality',
    summary: 'Unique anecdotes woven directly from the real moments, friendships, and phenomena recorded in your workshop.'
  },
  // Post-Game Arcs (Ver.3.3)
  pg_arc1: {
    actTitle: 'Post-Game: Dreams Yet to Be Born',
    code: 'Arc I',
    title: 'A New Morning at the Workshop',
    stageName: 'Stardust Workshop',
    theme: 'A Quiet Morning After Renewal · Self-Guided Inquiry',
    summary: 'In the restored Stardust Workshop, Titi opens a fresh page—not as the end of a duty, but as the beginning of questions truly her own.'
  },
  pg_arc2: {
    actTitle: 'Post-Game: Dreams Yet to Be Born',
    code: 'Arc II',
    title: 'Continuing Inherited Research',
    stageName: 'Stardust Workshop · Archive Shelf',
    theme: 'Grandmother’s Margins · Inheriting Questions',
    summary: 'Re-reading Celestia’s logs and letters, Titi inherits not final answers, but open questions—and begins her own observation journal.'
  },
  pg_arc3: {
    actTitle: 'Post-Game: Dreams Yet to Be Born',
    code: 'Arc III',
    title: 'Revisiting the Six Dreams',
    stageName: 'The Six Regions of Yumelia',
    theme: 'Returning to Restored Lands · Living Renewal',
    summary: 'Journeying once more from Sugarstar Forest to the Amusement Park, Titi witnesses how each restored region breathes anew.'
  },
  pg_arc4: {
    actTitle: 'Post-Game: Dreams Yet to Be Born',
    code: 'Arc IV',
    title: 'Small Lives, Great Discoveries',
    stageName: 'Stardust Workshop & Yumelia',
    theme: 'Individuality · Resonant Abilities · Shared Living',
    summary: 'Through distinct temperaments, resonating gifts, and quiet days shared side by side, Titi discovers the heart of Living Harmony.'
  },
  pg_arc5: {
    actTitle: 'Post-Game: Dreams Yet to Be Born',
    code: 'Arc V',
    title: 'When Memories Become Dreams',
    stageName: 'Stardust Workshop · Memory Album',
    theme: 'Enduring Memory · Growth · Open Pages Ahead',
    summary: 'Turning the pages of the Memory Album, Titi sees how cherished past days gently nourish the dreams still waiting to bloom.'
  },
  pg_arc6: {
    actTitle: 'Post-Game: Dreams Yet to Be Born',
    code: 'Arc VI',
    title: 'My Studies in Living Dreams',
    stageName: 'Stardust Workshop',
    theme: 'A Little Book of Living Harmony · Dreams Yet to Be Born',
    summary: 'Binding observations from all six fields into A Little Book of Living Harmony, Titi and her companions walk onward into unwritten days.'
  }
});

export const CELESTIA_ARCHIVES_EN = Object.freeze({
  arc_letter_key: {
    title: 'Grandmother’s Letter & the Enchanted Heart Key',
    excerpt: '“If you ever wish to keep mending old toys, take this key and visit the workshop. Small dreams are still waiting there for someone to find them. Whether you choose to carry on my research is entirely up to you.”'
  },
  arc_dream_core: {
    title: 'Workshop Fundamentals: Dream Cores & Yumel',
    excerpt: '“A cherished toy holds a Dream Core within. When Yumel—the gentle energy of dreams—fills it calmly, that core awakens as a new life: a Toymel. This is not a craft for copying the past, but a way to open a door toward a small future.”'
  },
  arc_crystal_storage: {
    title: 'Celestia’s Preservation Log (Cavern Survey)',
    excerpt: '“Confirmed abnormal leakage of Yumel from aging circulation conduits. I succeeded in storing fading dreams within the crystal pillars to prevent their loss. Yet held inside crystal alone, they cannot nourish the surrounding land. A safe path for release must be redesigned.”'
  },
  arc_lake_resonance: {
    title: 'Lakeside Observation: Great Tuning & Fading Resonance',
    excerpt: '“Immediately following the broad sealing adjustment across the world’s dream conduits, seashell resonance in Soda Lake fell sharply. Age alone cannot explain this. The cost of halting the meeting of differing dreams was far greater than I feared.”'
  },
  arc_great_seal_truth: {
    title: 'Moonhare Garden Log: Decision of The Great Dreamseal',
    excerpt: '“Before the Dream Cores of forgotten toys and Toymel could run dry, I closed the dream currents of each region—an emergency safeguard later generations may call The Great Dreamseal. Some dreams were undeniably saved. Yet behind closed conduits, no new dreams can take root. I must find a safe way to open them again.”'
  },
  arc_final_research_log: {
    title: 'Clocktower of Memories: Celestia’s Final Research Log',
    excerpt: '“To protect the dreams that remained, I halted the flow. At the time, I believed it necessary. Yet preserving dreams and letting dreams keep being born are not the same. To restore the cycle, we must understand not only the mechanisms, but the living strength of the beings who dwell here. Whoever continues after me—please use my notes not as an answer, but as a starting point.”'
  },
  arc_titi_new_era: {
    title: 'Titi’s Journal: Dawn of a New Era of Dreams',
    excerpt: '“Confirmed renewal of the Dream Cycle. Each region’s living balance will deserve continued observation in the years ahead. Even Toymel of the same species choose different paths and weave new bonds through shared days. So many dreams I have yet to meet still wait across this world—and that is why my research does not end here.”'
  }
});

export const STORY_ASSET_ALT_EN = Object.freeze({
  'celestia-portrait': 'Celestia Merlette (portrait from her research years)',
  'celestia-echo': 'Celestia’s Dream Echo (luminous trace of past memory in moonlight)',
  'item-celestia-letter': 'Celestia’s wax-sealed letter and the Enchanted Heart Key',
  'item-celestia-journal': 'Celestia’s antique leather-bound research journal',
  'item-memory-album': 'Stardust Workshop Memory Album',
  'event-great-seal': 'Recollection of The Great Dreamseal (silver key-light gently closing the starlight cycle)',
  'event-dream-spring': 'The Grand Dream Mainspring reconnecting the lights of all six regions',
  'event-workshop-gathering': 'A warm afternoon gathering inside Stardust Workshop',
  'scene-lab-night': 'Stardust Workshop by night (starlit window and glowing lanterns)',
  'titi-thoughtful': 'Titi Merlette (thoughtful)',
  'titi-determined': 'Titi Merlette (determined)',
  'titi-surprised': 'Titi Merlette (surprised)',
  'titi-gentle': 'Titi Merlette (gentle smile)',
  'item-titi-monograph': 'Titi’s monograph, A Little Book of Living Harmony',
  'event-postgame-future': 'Dreams Yet to Be Born (two research books in morning light at Stardust Workshop)',
  'ui-icon-story': 'Research Journal icon'
});

export const RESEARCH_FIELDS_EN = Object.freeze({
  L: {
    name: 'Life & Individuality',
    subtitle: 'Species · Personal Traits · Growth Through Experience',
    description: 'Observing the diversity of Toymel species, the personal temperaments that distinguish even individuals of the same kind, and how everyday experiences shape them.'
  },
  A: {
    name: 'Abilities & Resonance',
    subtitle: 'Nature · Complementary Talents · Harmony',
    description: 'Exploring how Toymel exploration abilities respond to living landscapes and what new possibilities open when distinct gifts work together.'
  },
  S: {
    name: 'Friendship & Shared Living',
    subtitle: 'Shared Time · Mutual Support · Deepening Bonds',
    description: 'Watching companions share space, look out for one another, and build lasting trust across unhurried days in the workshop and on the trail.'
  },
  E: {
    name: 'Regions & Ecology',
    subtitle: 'Six Restored Lands · Living Roles · Shifting Hours',
    description: 'Studying the distinct role each restored region plays in the Dream Cycle and how living creatures respond to changing hours and surroundings.'
  },
  M: {
    name: 'Dreams & Memory',
    subtitle: 'Awakening · Continuity · Inheritance',
    description: 'Tracing how Dream Cores awaken from sleeping toys, how memories endure across growth, and how cherished experiences nurture future dreams.'
  },
  C: {
    name: 'The Dream Cycle',
    subtitle: 'Six Interlinked Lands · Life & World · A New Cycle',
    description: 'Synthesizing how Yumelia’s six regions and its living Toymel sustain one another to form a renewed, open Dream Cycle.'
  }
});

export const TIER_LABELS_EN = Object.freeze({
  basic: 'Foundational',
  applied: 'Applied',
  synthesis: 'Synthesis'
});

export const ADVANCED_RESEARCH_TASKS_EN = Object.freeze({
  L01: {
    title: 'The Many Forms of Life',
    purpose: 'Observe the rich variety of forms, attributes, and behaviors across different Toymel species.',
    observationMethod: 'Welcome multiple species (6+ in Compendium or 2+ companions) and record a post-clear observation in the workshop or on an expedition.',
    simOnHint: 'Greet companions relaxing in the workshop, go on an expedition, or use “Observe Now” in the journal.',
    simOffHint: 'Care for a Toymel, explore together, or use the “Observe Now” button to log an observation.',
    essayTemplate: {
      focus: 'Distinct appearances, attributes, and talents across species',
      unknown: 'Species I have yet to meet—and subtle shifts in their gestures across seasons—still hold many mysteries.',
      nextInquiry: 'When companions of the same species or different journeys stand side by side, what personal differences emerge?'
    }
  },
  L02: {
    title: 'Every Companion Unique',
    purpose: 'Focus on each individual’s temperament, favorites, and path, recording why no two Toymel are ever alike.',
    observationMethod: 'After clearing the main story, observe, care for, or explore with 2+ different companions (or two of the same species) and compare their traits.',
    simOnHint: 'Greet two or more companions in the workshop, or care for and travel with multiple individuals to gather comparative notes.',
    simOffHint: 'Care for or include 2+ different companions in an expedition party to log their unique responses.',
    essayTemplate: {
      focus: 'Each individual’s unique reactions, strengths, and preferences',
      unknown: 'It remains an open question how much of individuality begins at awakening and how much blooms in the days afterward.',
      nextInquiry: 'How do long days shared together deepen a companion’s distinct character?'
    }
  },
  L03: {
    title: 'Individuality Shaped by Experience',
    purpose: 'Summarize how accumulated experiences—expeditions, care, contests, and workshop days—shape each companion’s individuality.',
    observationMethod: 'With a seasoned companion (Lv. 5+ or Bond 5+), gather 3+ post-clear records across observation, care, and expeditions.',
    simOnHint: 'Care, expeditions, workshop observations, and individual tales with a grown companion all count naturally.',
    simOffHint: 'Complete 3+ post-clear care, expedition, or observation activities involving a Lv. 5+ or Bond 5+ companion.',
    essayTemplate: {
      focus: 'How daily experiences and growth deepen personal character',
      unknown: 'Why two companions can experience the same afternoon and carry away completely different impressions deserves lifelong study.',
      nextInquiry: 'When distinct individuals combine their gifts with one another, what kind of resonance awakens?'
    }
  },
  A01: {
    title: 'Abilities in Dialogue with Nature',
    purpose: 'Confirm how Toymel exploration abilities respond to and harmonize with Yumelia’s restored landscapes.',
    observationMethod: 'During formal post-clear expeditions, use 2+ different abilities to clear paths, survey mechanisms, or gather/observe.',
    simOnHint: 'Travel with companions holding 2+ distinct exploration abilities and actively use them at expedition nodes (workshop observation alone does not advance this task).',
    simOffHint: 'Use 2+ distinct exploration abilities during formal expeditions on paths, specialist surveys, or ability gathering.',
    essayTemplate: {
      focus: 'How each Toymel ability answers the living elements of a region',
      unknown: 'How companions use their talents differently in peaceful, restored lands versus troubled ones warrants further observation.',
      nextInquiry: 'When two different abilities work side by side, how does the surrounding landscape answer?'
    }
  },
  A02: {
    title: 'Complementary Strengths',
    purpose: 'Document how companions with different abilities support and complement each other in the field.',
    observationMethod: 'Form a party of 2+ companions with different abilities and record 2+ post-clear expedition or observation logs using 2+ distinct abilities.',
    simOnHint: 'Bring 2+ companions with different abilities on expeditions or observations twice.',
    simOffHint: 'Explore with 2+ companions of differing abilities and complete 2 node surveys or observations.',
    essayTemplate: {
      focus: 'Mutual support formed by pairing complementary exploration abilities',
      unknown: 'I have only glimpsed a fraction of the pairings that might bring out the gentlest harmony.',
      nextInquiry: 'What new phenomena might emerge when multiple abilities resonate at once?'
    }
  },
  A03: {
    title: 'Horizons of Resonance',
    purpose: 'Explore how multi-companion cooperation and environmental resonance reach places no single gift could reach alone.',
    observationMethod: 'After clearing the main story, observe or apply 3+ distinct abilities and gather 3+ records of teamwork or magical phenomena.',
    simOnHint: '3-companion expeditions, using 3+ distinct abilities, and observing magical phenomena all contribute.',
    simOffHint: 'Explore and observe 3+ times with companions covering at least 3 different exploration abilities.',
    essayTemplate: {
      focus: 'The expanding reach of multiple abilities resonating together',
      unknown: 'The difference between deliberate cooperation and the spontaneous resonance born during play remains a lovely mystery.',
      nextInquiry: 'Could trust and shared daily life be what truly underpins resonant abilities?'
    }
  },
  S01: {
    title: 'Time Shared Together',
    purpose: 'Observe the everyday foundation of multiple Toymel sharing space comfortably in the workshop and on the road.',
    observationMethod: 'With 2+ companions, complete 2+ post-clear expeditions, care sessions, workshop greetings, or observations.',
    simOnHint: 'Workshop greetings, multi-companion expeditions, care, and observations gather notes gently.',
    simOffHint: 'With 2+ companions in your roster, complete 2 multi-companion expeditions, care sessions, or observations.',
    essayTemplate: {
      focus: 'Shared spaces and quiet comfort among workshop companions',
      unknown: 'Why some companions calm each other simply by sitting nearby while others spark lively play will become clearer with time.',
      nextInquiry: 'As shared days accumulate, how do companions begin supporting one another?'
    }
  },
  S02: {
    title: 'Companions Supporting Each Other',
    purpose: 'Observe how Toymel look out for one another through teamwork on expeditions and gentle companionship at home.',
    observationMethod: 'Record 2+ post-clear returns from 2+ companion expeditions, or collaborative care, rest, and workshop interaction logs.',
    simOnHint: 'Returning from expeditions with 2+ companions, workshop interactions, and friendship logs all count.',
    simOffHint: 'Return from an expedition with 2+ companions, or care for and rest multiple companions.',
    essayTemplate: {
      focus: 'Mutual care observed both on the trail and during peaceful workshop days',
      unknown: 'Without human speech, how Toymel so effortlessly sense a friend’s weariness or joy remains wondrous.',
      nextInquiry: 'How do relationships built on mutual support mature over longer seasons?'
    }
  },
  S03: {
    title: 'How Bonds Deepen',
    purpose: 'Chronicle how trust with Titi and friendships among Toymel deepen gradually through everyday life.',
    observationMethod: 'With bonded companions (two at Bond 4+ or one at Bond 8+), gather 4+ post-clear records of shared activities and companionship.',
    simOnHint: 'Nurture bonds while gathering 4+ post-clear records of expedition returns, care, workshop greetings, or friendships.',
    simOffHint: 'Raise Bond through care or expeditions and gather 4+ post-clear shared-activity or observation logs.',
    essayTemplate: {
      focus: 'Gradual deepening of trust and companionship through shared living',
      unknown: 'Watching how a newly awakened companion slowly joins an established circle will surely reveal another kind of kindness.',
      nextInquiry: 'Does the peaceful harmony inside our workshop ripple outward into Yumelia’s wider landscapes?'
    }
  },
  E01: {
    title: 'Observing a Restored Land',
    purpose: 'Revisit a restored region after the Dream Cycle returns and witness firsthand how it has changed.',
    observationMethod: 'After clearing the main story, explore or observe at least 1 restored region.',
    simOnHint: 'Set out to any restored region and survey a node or press “Observe Region” on the expedition screen.',
    simOffHint: 'Visit any restored region and complete 1 node survey or region observation.',
    essayTemplate: {
      focus: 'Renewed light and living vitality in a restored region',
      unknown: 'How long it takes for renewal in one land to ripple into neighboring regions is still beyond my measurements.',
      nextInquiry: 'What wider picture of Yumelia will appear once I revisit all six restored lands?'
    }
  },
  E02: {
    title: 'Roles of the Six Regions',
    purpose: 'Confirm through post-restoration fieldwork the six linked roles: growth, transit, storage, resonance, memory, and renewal.',
    observationMethod: 'Revisit and observe all 6 restored regions (from Sugarstar Forest to the Amusement Park) after clearing the main story.',
    simOnHint: 'Visit each of the 6 regions once and log a survey or observation in each.',
    simOffHint: 'Set out to all 6 regions after clearing the main story and record an observation or survey in each.',
    essayTemplate: {
      focus: 'The distinct role each of the six regions fulfills within the Dream Cycle',
      unknown: 'Longer-term notes are still needed to see how Yumel flowing among the six lands shifts with hours and seasons.',
      nextInquiry: 'How does the same landscape change its expression between day, dusk, and night—or with different companions?'
    }
  },
  E03: {
    title: 'Life Amid Shifting Hours',
    purpose: 'Compare how landscapes and living creatures respond across different times of day and environmental conditions.',
    observationMethod: 'Observe regions across 2+ different times of day after clearing the main story, collecting 3+ regional comparison notes.',
    simOnHint: 'Rest at the workshop to shift between Day, Dusk, and Night as you visit and observe regions.',
    simOffHint: 'Use Rest to change the time of day and gather 3+ regional expedition or observation logs across at least 2 phases.',
    essayTemplate: {
      focus: 'How regions and Toymel answer shifting hours and surrounding conditions',
      unknown: 'Seeing what new forms Yumelia’s ecosystems might blossom into over gentle years ahead is a joy reserved for tomorrow.',
      nextInquiry: 'Could it be that not only the land, but living memory itself remembers every gentle change?'
    }
  },
  M01: {
    title: 'Life Awakened from Dreams',
    purpose: 'Reflect on the moment a Dream Core awakens from a sleeping toy and what follows after that first breath.',
    observationMethod: 'While reflecting on your awakening records and Memory Album, perform 1+ post-clear workshop observation, restoration, awakening, or care.',
    simOnHint: 'Observe companions in the workshop, restore or awaken a toy, or spend a moment caring for a friend.',
    simOffHint: 'After clearing the main story, complete 1 workshop observation, care session, restoration, or awakening.',
    essayTemplate: {
      focus: 'Dream Cores dwelling inside toys and the meaning of a first awakening',
      unknown: 'How long a forgotten toy slept—and what quiet dreams it held before waking—cannot be measured by any instrument.',
      nextInquiry: 'How do the experiences and memories gathered after awakening continue living inside each companion?'
    }
  },
  M02: {
    title: 'Continuity of Experience and Memory',
    purpose: 'Trace real footsteps in the Memory Album and research notes to confirm that memories endure even as forms and days change.',
    observationMethod: 'Gather 3+ post-clear logs across memories, expeditions, care, and observations to document continuity (evolution and Dream Fusion are optional).',
    simOnHint: 'Memory Album entries along with 3+ post-clear expedition, care, or observation records fulfill this study.',
    simOffHint: 'Gather 3+ post-clear records across expeditions, care, observations, or Memory Album entries.',
    essayTemplate: {
      focus: 'Accumulated experiences and unbroken continuity captured in the Memory Album',
      unknown: 'Countless quiet afternoons and small gestures never written down surely remain alive in our companions’ hearts as well.',
      nextInquiry: 'How are these cherished memories handed onward into new growth and fresh beginnings?'
    }
  },
  M03: {
    title: 'Inheritance and New Beginnings',
    purpose: 'Summarize how memory inspires future dreams as companions grow, welcome new friends, and step into fresh chapters.',
    observationMethod: 'Alongside a circle of 5+ companions (or 12+ Compendium species), gather 4+ post-clear records across awakening, care, evolution, fusion, or observation.',
    simOnHint: 'Welcoming new companions, caring, evolving, Dream Fusion, and patient observation all contribute.',
    simOffHint: 'Dream Fusion and specific evolutions are not required—5+ companions (or 12+ species) plus 4 post-clear logs suffice.',
    essayTemplate: {
      focus: 'Living inheritance of memory and the open pages waiting for new dreams',
      unknown: 'I hope to keep watching quietly for the moments when inherited memory blossoms into an entirely new dream.',
      nextInquiry: 'If living memory gives birth to tomorrow’s dreams, then surely Yumelia’s whole cycle is alive as well.'
    }
  },
  C01: {
    title: 'A World Where Dreams Flow',
    purpose: 'Verify through post-restoration visits that Yumel once again circulates freely among the six connected regions.',
    observationMethod: 'Observe 2+ regions after clearing the main story and record how their dream currents sustain one another.',
    simOnHint: 'Visit and observe 2 or more restored regions to map out how the Dream Cycle flows between them.',
    simOffHint: 'Explore and observe 2+ restored regions after clearing the main story.',
    essayTemplate: {
      focus: 'The restored world-spanning Dream Cycle linking all six regions',
      unknown: 'What fresh rhythms the stabilized Dream Cycle will trace over the coming years has only just begun.',
      nextInquiry: 'How does this world-wide circulation intertwine not just with mechanisms, but with the Toymel living inside it?'
    }
  },
  C02: {
    title: 'Life and World Intertwined',
    purpose: 'Confirm that individuality, abilities, and regional circulation are not separate threads, but one mutually sustaining circle.',
    observationMethod: 'Connecting findings from Life (L01), Abilities (A01), and Cycle (C01), gather 6+ post-clear observations across multiple fields.',
    simOnHint: 'Combine workshop observations, regional expeditions, and exploration abilities to log 6+ notes.',
    simOffHint: 'Combine expeditions, care, and workshop observations for 6+ post-clear logs.',
    essayTemplate: {
      focus: 'The two-way bond between living companions and the world’s Dream Cycle',
      unknown: 'How far the gentle care given in one small workshop travels into distant lands is still impossible to measure.',
      nextInquiry: 'When all six fields of study are brought together in a single book, what future will come into view?'
    }
  },
  C03: {
    title: 'A New Dream Cycle',
    purpose: 'Unite foundational and applied studies across all six fields to complete Titi’s own Studies in Living Harmony beyond Celestia’s margins.',
    observationMethod: 'Complete all 12 foundational & applied tasks (L01–02, A01–02, S01–02, E01–02, M01–02, C01–02) and gather 8+ post-clear observation records.',
    simOnHint: 'Finish the foundational and applied studies in all 6 fields and compile your observations to complete this synthesis.',
    simOffHint: 'Regardless of simulation settings, completing the 12 core studies plus 8+ post-clear records unlocks completion.',
    essayTemplate: {
      focus: 'Moving from inherited preservation toward a living Dream Cycle nurtured alongside companions',
      unknown: 'A completed book is never a finish line—only the opening chapter welcoming dreams yet to be born.',
      nextInquiry: 'What small question will catch my eye next, and what sights will we discover together?'
    }
  }
});

export const PHENOMENA_EN = Object.freeze({
  lab_starlight: {
    name: 'Workshop Starlight Drift',
    desc: 'Responding to gentle glow, tiny motes of starlight drifted across the workshop.',
    hint: 'May appear inside Stardust Workshop when several companions spend time together and dream energy rises.',
    studyNote: 'A phenomenon where the calm presence of companions in the workshop gathers into visible, drifting starlight.'
  },
  lab_harmony: {
    name: 'Music Box Resonance',
    desc: 'Gentle song and the antique music box harmonized, releasing floating motes of melody.',
    hint: 'More likely to resonate when caring for companions in Stardust Workshop, especially alongside Song or Dream-Reading talents.',
    studyNote: 'Vocal resonance harmonizes with the workshop’s antique music box, filling the air with unspoken reassurance.'
  },
  lab_crystal_glow: {
    name: 'Gentle Jewel Halo',
    desc: 'Arcane instruments and the gemstone dish resonated, weaving a soft prismatic halo.',
    hint: 'A soft halo may glow during awakening or evolution, or when Glow and Arcane Craft companions gather in the workshop.',
    studyNote: 'Crystal resonance and the Enchanted Heart Key settle into quiet balance, leaving a warm rose-gold halo in the workshop.'
  },
  lab_dream_mist: {
    name: 'Dream-Tinted Shimmer',
    desc: 'Answering the companions’ tranquil mood, a pastel mist of dreamlight drifted gently through the room.',
    hint: 'Shimmers like soft mist while resting or relaxing in the workshop alongside Dream-Reading or Glow companions.',
    studyNote: 'Fine motes of Yumel dissolve into peaceful workshop air, turning the hush itself softly luminous.'
  },
  pollen_glimmer: {
    name: 'Sugarflower Pollen Glimmer',
    desc: 'Sweet golden pollen lifted gently from the sugarflowers into the forest air.',
    hint: 'May drift across Sugarstar Forest during expeditions or observations with Scent or Glow companions.',
    studyNote: 'The generative vitality of sugarflowers answers a Toymel’s presence, scattering luminous spores through the glade.'
  },
  starfall: {
    name: 'Starfall Shimmer',
    desc: 'Pale grains of stardust drifted unhurriedly down from the open sky.',
    hint: 'Can be seen in Sugarstar Forest, Marshmallow Cloudsea, or the Amusement Park when traveling with Glow, Flight, or Dream-Reading companions.',
    studyNote: 'High-drifting Yumel particles descend like gentle shooting stars, quietly nourishing the dreams below.'
  },
  cloud_rainbow: {
    name: 'Marshmallow Rainbow',
    desc: 'A delicate seven-hued arc of light floated softly above the cloudsea.',
    hint: 'May arch across Marshmallow Cloudsea when exploring with Flight or Glow companions.',
    studyNote: 'Dream-bearing currents of the cloudsea cradle sunlight, shaping it into a delicate bridge of rainbow.'
  },
  crystal_resonance: {
    name: 'Crystal Pillar Resonance',
    desc: 'The cavern’s crystal pillars exchanged clear, ringing ripples of sapphire light.',
    hint: 'May resonate in Jewelglow Caverns while exploring with Glow, Arcane Craft, or gathering companions.',
    studyNote: 'Memories and Yumel stored within the cavern crystals answer companions’ abilities in clear, cool harmonic light.'
  },
  singing_bubbles: {
    name: 'Singing Soda Bubbles',
    desc: 'Pearlescent bubbles rose to the lake’s surface, chiming with tiny musical notes.',
    hint: "May rise across Mermaid's Soda Lake when exploring with Song or Swim companions.",
    studyNote: 'The lake’s natural resonance blends with companions’ voices and motion, lifting melodies inside shimmering bubbles.'
  },
  moonlight_bloom: {
    name: 'Moonflower Bloomlight',
    desc: 'Silver moonflowers opened together, releasing a hushed glow of cherished memory.',
    hint: 'May bloom in Moonhare Garden when exploring with Dream-Reading or Glow companions.',
    studyNote: 'Memory-rich Yumel in the moonlit garden responds to quiet light, illuminating petals like a silent blessing.'
  },
  dream_carousel: {
    name: 'Carousel Stardust Waltz',
    desc: 'Warm stardust spun outward from the carousel and antique lamps across the park.',
    hint: 'May swirl through the Amusement Park of Forgotten Dreams when exploring with Arcane Craft, Glow, Song, or Dream-Reading companions.',
    studyNote: 'The renewed flow of The Grand Dream Mainspring sweeps across the park, sending warm lights waltzing through memory.'
  },
  dream_halo: {
    name: 'Dream Halo',
    desc: 'Resonating currents of Yumel traced a soft iridescent ring across the air.',
    hint: "May appear in Jewelglow Caverns, Mermaid's Soda Lake, or Moonhare Garden with Dream-Reading, Glow, or Song companions.",
    studyNote: 'Where storage, resonance, and memory cross gently, a luminous ring of harmony forms in the sky.'
  }
});

export const ACHIEVEMENTS_EN = Object.freeze({
  ach_01_new_researcher: {
    title: 'Fledgling Researcher',
    name: 'Dawn of New Research',
    desc: 'Completed Post-Game Arc I “A New Morning at the Workshop” and began self-guided Advanced Research.'
  },
  ach_02_life_observer: {
    title: 'Observer of Living Wonders',
    name: 'Inquiry into Life & Individuality',
    desc: 'Completed all 3 Advanced Research tasks in Life & Individuality (L01–L03).'
  },
  ach_03_ability_tuner: {
    title: 'Tuner of Gentle Talents',
    name: 'Inquiry into Abilities & Resonance',
    desc: 'Completed all 3 Advanced Research tasks in Abilities & Resonance (A01–A03).'
  },
  ach_04_bond_keeper: {
    title: 'Keeper of Bonds',
    name: 'Inquiry into Friendship & Shared Living',
    desc: 'Completed all 3 Advanced Research tasks in Friendship & Shared Living (S01–S03).'
  },
  ach_05_six_dreams_traveler: {
    title: 'Wanderer of Six Dreams',
    name: 'Inquiry into Regions & Ecology',
    desc: 'Completed all 3 Advanced Research tasks in Regions & Ecology (E01–E03).'
  },
  ach_06_memory_weaver: {
    title: 'Weaver of Memories',
    name: 'Inquiry into Dreams & Memory',
    desc: 'Completed all 3 Advanced Research tasks in Dreams & Memory (M01–M03).'
  },
  ach_07_circulation_knower: {
    title: 'Steward of the Dream Cycle',
    name: 'Inquiry into the Dream Cycle',
    desc: 'Completed all 3 Advanced Research tasks in The Dream Cycle (C01–C03).'
  },
  ach_08_first_phenomenon: {
    title: 'First Glimpse of Wonder',
    name: 'First Magical Phenomenon Observed',
    desc: 'Observed and recorded your very first entry in the Magical Phenomena Compendium.'
  },
  ach_09_phenomenon_observer: {
    title: 'Observer of Living Magic',
    name: 'Discoverer of Many Wonders',
    desc: 'Observed and cataloged 4 or more distinct phenomena in the Magical Phenomena Compendium.'
  },
  ach_10_comparative_researcher: {
    title: 'Comparative Naturalist',
    name: 'Comparative Fieldwork Established',
    desc: 'Recorded a meaningful comparative observation across differing companions, hours, or locations.'
  },
  ach_11_six_regions_record: {
    title: 'Chronicler of Six Regions',
    name: 'Post-Restoration Six-Region Survey',
    desc: 'Revisited and observed all six restored regions and completed “Roles of the Six Regions” (E02).'
  },
  ach_12_memory_researcher: {
    title: 'Researcher of Keepsakes',
    name: 'Bridge Between Memory and Study',
    desc: 'Completed “Continuity of Experience and Memory” (M02) grounded in real recorded memories.'
  },
  ach_13_dream_naturalist: {
    title: 'Dream Naturalist',
    name: 'Complete Toymel Compendium',
    desc: 'Discovered and recorded all 32 official Toymel species.'
  },
  ach_14_symbiosis_researcher: {
    title: 'Scholar of Living Harmony',
    name: 'Mastery of Advanced Symbiosis Research',
    desc: 'Completed all 18 Advanced Research tasks across all 6 fields and 3 tiers.'
  },
  ach_15_future_research: {
    title: 'Researcher of Tomorrow',
    name: 'Toward Dreams Yet to Be Born',
    desc: 'Completed the post-game culmination event “Dreams Yet to Be Born.”'
  }
});
