/* ==========================================================================
   YUMEIRO TOY LAB — STORY TRANSLATIONS (ko-KR): INDIVIDUAL PET STORIES
   36 events — Natural Korean localization preserving warmth and personality
   ========================================================================== */

export const STORIES_INDIVIDUAL_KO_KR = Object.freeze({
  /* ======================== A. 8 성격 특성 × 2 = 16 ======================== */
  ind_curiosity_01_glass_lens: {
    title: '돋보기 너머의 세계',
    locationLabel: '별가루 공방',
    summary: '호기심 많은 {{focus.name}}이(가) 티티의 돋보기를 가까이 들여다보며 눈을 반짝인다.',
    steps: {
      s1: {label: '별가루 공방 · 연구 책상'},
      s4: {text: '책상 위 돋보기가 별모래 입자를 크고 또렷하게 비추어 준다는 걸 알아챈 {{focus.name}}이(가) 얼굴을 바짝 들이대고 신기한 듯 고개를 갸웃거렸다.'},
      s5: {text: '「……큐!?」'},
      s6: {text: '「후후, 같은 {{focus.speciesName}}이라도 돋보기에 이렇게 푹 빠지는 건 역시 {{focus.name}}뿐이네. 자, 이 결정도 한번 볼래?」'},
      s7: {text: '{{focus.name}}은(는) 앞발로 책상을 톡톡 두드리며 반짝이는 눈망울로 다음 표본을 기다렸다.'}
    }
  },
  ind_curiosity_02_new_drawer: {
    title: '작은 서랍의 발굴가',
    locationLabel: '별가루 공방',
    summary: '호기심 강한 {{focus.name}}이(가) 처음 보는 작은 병들의 향기와 광택을 하나씩 확인한다.',
    steps: {
      s1: {label: '별가루 공방 · 표본 선반'},
      s4: {text: '표본 선반의 새 서랍을 열기가 무섭게 가장 먼저 달려온 건 {{focus.name}}이었다. 병을 쓰러뜨리지 않도록 조심하며 얼굴을 가까이 대고 하나하나 살폈다.'},
      s5: {text: '「낯선 걸 무서워하기보다 늘 『이게 뭘까?』 하고 먼저 눈을 빛내는구나. 그 눈동자가 매일 공방에 새로운 발견을 데려와 줘.」'}
    }
  },

  ind_sociability_01_morning_greet: {
    title: '모두에게 나누어 주는 아침 인사',
    locationLabel: '별가루 공방',
    summary: '어울리기를 좋아하는 {{focus.name}}이(가) 공방 동료들과 티티에게 차례로 아침 인사를 건넨다.',
    steps: {
      s1: {label: '별가루 공방 · 중앙 러그'},
      s4: {text: '공방에 새 아침이 밝자 {{focus.name}}은(는) 방 구석구석을 경쾌하게 한 바퀴 돈 뒤 마지막으로 티티 발치로 달려와 기쁘게 빙글 돌았다.'},
      s5: {text: '「루응♪」'},
      s6: {text: '「좋은 아침이야, {{focus.name}}! 누구와 눈이 마주치든 그렇게 기쁜 표정을 지어 주니 보는 나까지 마음이 따뜻해져.」'}
    }
  },
  ind_sociability_02_welcome_circle: {
    title: '자연스레 둥글게 모이는 자리',
    locationLabel: '별가루 공방',
    summary: '다정한 {{focus.name}} 곁으로 공방의 포근하고 활기찬 분위기가 자연스레 모여든다.',
    steps: {
      s1: {label: '별가루 공방 · 쿠션 둘레'},
      s4: {text: '{{focus.name}}이(가) 작은 소리와 미광으로 반갑게 인사를 건네자 멀리서 쉬던 동료들도 자연스레 고개를 돌렸다. 억지로 끌어당기지 않고 옆자리를 조용히 비워 둔 채 기다려 주었다.'},
      s5: {text: '「같이 놀고 싶은 아이도 멀리서 구경하고 싶은 아이도 {{focus.name}}은(는) 참 부드럽게 품어 주는구나.」'}
    }
  },

  ind_activity_01_bounce_rhythm: {
    title: '통통 튀는 발걸음의 출발 신호',
    locationLabel: '별가루 공방',
    summary: '활력 넘치는 {{focus.name}}이(가) 짐을 챙기는 모습을 보자 신나게 발걸음을 구른다.',
    steps: {
      s1: {label: '별가루 공방 · 문 앞'},
      s4: {text: '티티가 탐색 가방의 금속 버클을 딸깍 채우자마자 {{focus.name}}이(가) 가볍게 뛰어오르며 문 앞에서 콩콩콩 신나게 발을 굴렀다.'},
      s5: {text: '「뿅! 꾸루루!」'},
      s6: {text: '「기운이 넘치네, {{focus.name}}! 밖으로 탐색 나가는 것도 여기서 몸을 움직이는 것도 정말 좋아하는구나.」'}
    }
  },
  ind_activity_02_workshop_lap: {
    title: '공방 한 바퀴 작은 달리기',
    locationLabel: '별가루 공방',
    summary: '활발한 {{focus.name}}이(가) 자신만의 코스를 따라 공방 안을 경쾌하게 누빈다.',
    steps: {
      s1: {label: '별가루 공방 · 러그 길'},
      s4: {text: '책장을 피해 쿠션을 뛰어넘고 유리병 하나 건드리지 않으며 깔끔하게 방향을 트는 모습에 티티는 저도 모르게 박수를 보냈다.'},
      s5: {text: '「정말 날렵하네! 활기찬 데다 깨지기 쉬운 물건은 척척 피해 가다니 대단해.」'}
    }
  },

  ind_caution_01_safe_distance: {
    title: '천천히 확인하는 발걸음',
    locationLabel: '별가루 공방',
    summary: '신중한 {{focus.name}}이(가) 새 도구를 멀리서 꼼꼼히 살피고 안심한 뒤에야 다가간다.',
    steps: {
      s1: {label: '별가루 공방 · 연구 책상 곁'},
      s4: {text: '새로 꺼내 둔 황동 천칭을 본 {{focus.name}}은(는) 곧장 다가가지 않고 두 걸음 물러나 움직임과 냄새를 조용히 살폈다.'},
      s5: {text: '「서두르지 않아도 괜찮아, {{focus.name}}. 안전한지 먼저 확인하고 다가가는 건 똑똑하고 아주 중요한 일이거든.」'},
      s6: {text: '티티가 손을 거두고 조용히 기다려 주자, 잠시 뒤 {{focus.name}}이(가) 안심한 듯 한 걸음 다가와 코끝을 살며시 들이밀었다.'}
    }
  },
  ind_caution_02_careful_eyes: {
    title: '작은 위화감을 알아채는 눈',
    locationLabel: '별가루 공방',
    summary: '세심한 {{focus.name}}이(가) 누구보다 먼저 흔들리는 작은 병을 발견하고 티티에게 알린다.',
    steps: {
      s1: {label: '별가루 공방 · 약병 선반'},
      s4: {text: '선반 끝에서 아슬아슬하게 흔들리는 작은 병 앞에 멈춰 선 {{focus.name}}이(가) 티티의 소매를 살짝 당겨 시선을 이끌었다.'},
      s5: {text: '「앗, 큰일 날 뻔했네……! {{focus.name}}이(가) 주변을 꼼꼼히 살펴 준 덕분이야, 정말 고마워!」'}
    }
  },

  ind_affection_01_sleeve_nuzzle: {
    title: '소매 끝의 따뜻한 무게',
    locationLabel: '별가루 공방',
    summary: '애교 많은 {{focus.name}}이(가) 작업 중인 티티의 팔꿈치 옆으로 살며시 기대어 온다.',
    steps: {
      s1: {label: '별가루 공방 · 연구 책상'},
      s4: {text: '펜을 놀리는 티티 옆에서 {{focus.name}}은(는) 방해되지 않도록 몸을 작게 말고 따뜻한 체온을 소매 끝에 살포시 기댔다.'},
      s5: {text: '「후우~……♪」'},
      s6: {text: '「후후, 그렇게 곁에 있고 싶었구나. 잠깐 손을 멈추고 머리 좀 쓰다듬어 줘도 될까?」'}
    }
  },
  ind_affection_02_welcome_home_step: {
    title: '돌아갈 곳의 온기',
    locationLabel: '별가루 공방',
    summary: '정 깊은 {{focus.name}}이(가) 티티가 돌아온 기척을 느끼자 반갑게 마중 나온다.',
    steps: {
      s1: {label: '별가루 공방 · 입구'},
      s4: {text: '티티가 공방 문을 열자마자 {{focus.name}}이(가) 맨 먼저 달려와 안심한 듯 발치에서 경쾌하게 빙글빙글 돌았다.'},
      s5: {text: '「다녀왔어, {{focus.name}}. 계속 기다렸어? 나도 여기 돌아올 때마다 정말 마음이 놓여.」'}
    }
  },

  ind_focus_01_still_observer: {
    title: '한 줄기 빛을 바라보는 시간',
    locationLabel: '별가루 공방',
    summary: '집중력이 뛰어난 {{focus.name}}이(가) 증류 장치에서 빛이슬이 떨어지는 박자를 뚫어지게 지켜본다.',
    steps: {
      s1: {label: '별가루 공방 · 마법 증류 장치'},
      s4: {text: '똑, 똑. 증류관을 타고 떨어지는 빛의 이슬을 {{focus.name}}은(는) 눈 한 번 깜빡이지 않고 한참 동안 바라보았다.'},
      s5: {text: '「정말 대단한 집중력이네, {{focus.name}}. 진지한 눈빛을 보니 중간에 말 걸기도 아까울 정도야.」'}
    }
  },
  ind_focus_02_neat_practice: {
    title: '차근차근 다듬는 나만의 재주',
    locationLabel: '별가루 공방',
    summary: '끈기 있는 {{focus.name}}이(가) 마음에 들 때까지 섬세한 동작을 몇 번이고 연습한다.',
    steps: {
      s1: {label: '별가루 공방 · 러그 한쪽'},
      s4: {text: '코끝이나 미광으로 작은 열매를 살짝 밀어 목표 선 위에 딱 멈추게 하는 놀이를 {{focus.name}}은(는) 조용히 몇 번이나 되풀이했다.'},
      s5: {text: '「누가 시킨 것도 아닌데 스스로 납득할 때까지 몇 번이고 궁리하는구나. 나도 그 태도를 본받아야겠어.」'}
    }
  },

  ind_sensitivity_01_weather_ear: {
    title: '공기의 결을 느끼는 두 귀',
    locationLabel: '별가루 공방',
    summary: '섬세한 {{focus.name}}이(가) 하늘빛이 바뀔 기미를 누구보다 먼저 알아채고 창밖을 바라본다.',
    steps: {
      s1: {label: '별가루 공방 · 스테인드글라스 앞'},
      s4: {text: '아무도 눈치채지 못할 만큼 미세하게 바람 방향이 바뀌는 순간, {{focus.name}}이(가) 창밖을 바라보며 부드러운 빛을 두른 듯 살짝 몸을 움직였다.'},
      s5: {text: '「빛이랑 바람이 변하는 걸 금방 알아챘네. 그렇게 섬세한 감수성이 있기에 세상의 작은 아름다움을 많이 찾아낼 수 있구나.」'}
    }
  },
  ind_sensitivity_02_quiet_comfort: {
    title: '말 없는 다정한 위로',
    locationLabel: '별가루 공방',
    summary: '속 깊은 {{focus.name}}이(가) 살짝 지친 티티 곁에 조용히 다가와 앉는다.',
    steps: {
      s1: {label: '별가루 공방 · 해 질 녘 책상'},
      s4: {text: '티티가 나직이 한숨을 내쉬자 {{focus.name}}은(는) 소란스레 굴지 않고 조용히 곁으로 다가와 부드럽고 작은 울음소리를 한 번 내었다.'},
      s5: {text: '「……알아챈 거야? 고마워, {{focus.name}}. 마치 『억지로 힘내지 않아도 괜찮아』 하고 말해 주는 것 같아.」'}
    }
  },

  ind_independence_01_own_corner: {
    title: '나만의 고요한 특등석',
    locationLabel: '별가루 공방',
    summary: '독립적인 {{focus.name}}이(가) 홀로 보내는 시간을 편안히 즐기고, 티티는 그 시간을 다정히 존중한다.',
    steps: {
      s1: {label: '별가루 공방 · 높은 선반 곁'},
      s4: {text: '북적이는 자리에서 조금 떨어진 창가에서 {{focus.name}}은(는) 만족스러운 표정으로 흘러가는 구름을 바라보고 있었다. 외로운 기색은 조금도 없이 자기만의 세상을 느긋이 음미하고 있었다.'},
      s5: {text: '「혼자 있는 시간을 좋아하는 것도 정말 멋진 개성이야. 소중히 여기는 마음과 서로의 자유를 존중하는 일은 얼마든지 함께할 수 있거든.」'},
      s6: {text: '티티가 방해하지 않고 미소 지으며 물러서려 하자 {{focus.name}}이(가) 꼬리를 살며시 한 번 흔들어 화답했다.'}
    }
  },
  ind_independence_02_solo_choice: {
    title: '스스로의 걸음으로 다가온 거리',
    locationLabel: '별가루 공방',
    summary: '자립심 강한 {{focus.name}}이(가) 마음이 내킬 때 스스로 티티 곁으로 걸어온다.',
    steps: {
      s1: {label: '별가루 공방 · 연구 책상'},
      s4: {text: '늘 자기 리듬대로 지내는 {{focus.name}}이(가) 느긋하게 책상 한쪽으로 걸어와 티티의 손놀림을 잠시 지켜본 뒤 만족스레 제자리로 돌아갔다.'},
      s5: {text: '「불러서 온 게 아니라 네가 오고 싶을 때 스스로 걸어와 준 거잖아 ── 이런 거리감이 오히려 가장 깊은 신뢰로 느껴져.」'}
    }
  },

  /* ======================== B. 기분, 아끼는 자리와 경험 (8) ======================== */
  ind_exp_01_favorite_spot: {
    title: '가장 마음이 놓이는 자리',
    locationLabel: '별가루 공방',
    summary: '{{focus.name}}이(가) 공방에서 찾아낸 자신만의 최애 자리를 기록한다.',
    steps: {
      s1: {label: '별가루 공방 · 단골 자리'},
      s4: {text: '어느새 {{focus.name}}은(는) 늘 {{focus.favoriteObjName}} 부근에 머물러 있다. 같은 {{focus.speciesName}}이라도 가장 편안함을 느끼는 자리는 개체마다 크게 다른 모양이다.'},
      s5: {text: '「거기가 {{focus.name}}만의 특등석이구나. 앞으로 방을 정리할 때도 그 자리는 꼭 비워 둘게.」'}
    }
  },
  ind_exp_02_after_outing: {
    title: '여행의 먼지를 터는 순간',
    locationLabel: '별가루 공방',
    summary: '탐색을 마치고 돌아온 {{focus.name}}이(가) 공방에서 후련하게 숨을 돌린다.',
    steps: {
      s1: {label: '별가루 공방 · 귀환 뒤의 휴식'},
      s4: {text: '바깥세상의 향기와 빛을 싣고 돌아온 {{focus.name}}이(가) 털과 장식을 가볍게 털어 내더니 공방 쿠션에 폭 안겨들었다.'},
      s5: {text: '「수고했어, {{focus.name}}. 바깥세상을 보고 돌아오면 공방이 또 한결 다른 따뜻함으로 느껴지지 않아?」'}
    }
  },
  ind_exp_03_evening_glow: {
    title: '노을빛 창가와 길어진 그림자',
    locationLabel: '별가루 공방',
    summary: '해 질 녘 빛 아래 {{focus.name}}이(가) 몸을 흔들며 길어진 자기 그림자와 즐겁게 논다.',
    steps: {
      s1: {label: '별가루 공방 · 해 질 녘 창가'},
      s4: {text: '석양이 바닥에 길게 드리운 그림자를 발견한 {{focus.name}}이(가) 커진 자기 그림자가 재미있는지 몸을 흔들며 따라 춤추는 그림자를 바라보았다.'},
      s5: {text: '「후후, 저녁 무렵 그림자는 유난히 커 보이지? {{focus.name}}의 그림자, 정말 늠름해 보이네.」'}
    }
  },
  ind_exp_04_night_lantern: {
    title: '밤의 랜턴과 작은 하품',
    locationLabel: '별가루 공방',
    summary: '고요한 밤의 공방에서 {{focus.name}}이(가) 랜턴 빛무리를 향해 눈을 가늘게 뜬다.',
    steps: {
      s1: {label: '별가루 공방 · 밤의 랜턴'},
      s4: {text: '랜턴의 호박빛 불빛이 잔잔히 흔들리자 {{focus.name}}이(가) 작은 하품을 하고는 안심한 듯 나른한 눈빛을 지었다.'},
      s5: {text: '「슬슬 졸리지? 잘 자, {{focus.name}}. 오늘 밤도 좋은 꿈 꾸렴.」'}
    }
  },
  ind_exp_05_midday_sunbeam: {
    title: '오후의 양지를 따라가는 발걸음',
    locationLabel: '별가루 공방',
    summary: '오후 햇살이 옮겨 가는 대로 {{focus.name}}도 조금씩 자리를 옮긴다.',
    steps: {
      s1: {label: '별가루 공방 · 한낮의 러그'},
      s4: {text: '스테인드글라스 빛 조각이 몇 센티미터씩 움직일 때마다 동그랗게 몸을 만 {{focus.name}}도 스르르 자리를 옮겨 늘 가장 따뜻한 한가운데 머물렀다.'},
      s5: {text: '「후후, 마치 해시계 같아, {{focus.name}}. 가장 포근한 자리를 찾는 솜씨가 정말 뛰어나구나.」'}
    }
  },
  ind_exp_06_happy_spark: {
    title: '기분 좋은 오후의 작은 신호',
    locationLabel: '별가루 공방',
    summary: '기분이 한껏 들뜬 {{focus.name}}이(가) 보여 주는 고유한 기쁨의 몸짓을 기록한다.',
    steps: {
      s1: {label: '별가루 공방 · 연구 책상 곁'},
      s4: {text: '오늘의 {{focus.name}}은(는) 발걸음이 유난히 가볍고, 작은 울음소리와 들뜬 몸짓으로 공방 전체를 환하게 밝혔다.'},
      s5: {text: '「오늘 기분이 최고구나! 말하지 않아도 {{focus.name}}이(가) 행복한 마음이 고스란히 전해져 와.」'}
    }
  },
  ind_exp_07_evolved_reflection: {
    title: '자라난 모습과 변함없는 버릇',
    locationLabel: '별가루 공방',
    summary: '진화를 거친 {{focus.name}}이(가) 여전히 예전의 사랑스러운 작은 버릇을 보여 준다.',
    steps: {
      s1: {label: '별가루 공방 · 전신 거울 앞'},
      s4: {text: '{{focus.originalSpeciesName}}에서 {{focus.speciesName}}(으)로 성장한 {{focus.name}} ── 하지만 기쁠 때 고개를 살짝 갸웃하는 작은 버릇은 처음 만난 날과 조금도 다르지 않았다.'},
      s5: {text: '「모습이 변해도 기억과 작은 버릇은 그대로 이어지고 있구나. 지나온 나날까지 전부 포함해서 지금의 {{focus.name}}이(가) 제일 좋아.」'}
    }
  },
  ind_exp_08_fusion_own_page: {
    title: '새하얀 첫 번째 페이지',
    locationLabel: '별가루 공방',
    summary: '꿈 융합으로 태어난 {{focus.name}}이(가) 남을 흉내 내지 않은 자신만의 작은 버릇을 처음 보인다.',
    steps: {
      s1: {label: '별가루 공방 · 새 일기장'},
      s4: {text: '공방에서 얼마간 지내며 {{focus.name}}은(는) 「잠들기 전에 가볍게 반 바퀴 돌기」라는 독특한 버릇을 들였다 ── 다른 어느 동료와도 다른 오직 이 아이만의 표시였다.'},
      s5: {text: '「{{focus.name}}만의 책장에 첫 페이지가 예쁘게 채워지고 있네. 앞으로도 네 이야기를 잔뜩 들려줘.」'}
    }
  },

  /* ======================== C. 4개 다단계 성장 트랙 × 3 = 12 ======================== */
  ind_track_craft_s1: {
    title: '공방의 일상 · 첫걸음',
    locationLabel: '별가루 공방',
    summary: '{{focus.name}}이(가) 별가루 공방의 소리와 향기에 조금씩 익숙해지기 시작한다.',
    steps: {
      s1: {label: '별가루 공방 · 작업대'},
      s4: {text: '얼마 전까지 선반 도구들에 낯설어하던 {{focus.name}}이(가) 오늘은 티티의 작업 소리에도 놀라지 않고 곁에서 평온히 숨을 맞추었다.'},
      s5: {text: '「이제 이 방의 리듬에 점점 익숙해졌나 보네, {{focus.name}}. 여기는 네 집이기도 하니까 편히 지내렴.」'}
    }
  },
  ind_track_craft_s2: {
    title: '공방의 일상 · 작은 도우미',
    locationLabel: '별가루 공방',
    summary: '{{focus.name}}이(가) 도구의 자리를 기억해 두고 작업 도중 티티에게 살며시 알려 준다.',
    steps: {
      s1: {label: '별가루 공방 · 도구 선반'},
      s4: {text: '티티가 천과 실패를 찾으며 두리번거리자 {{focus.name}}이(가) 아래쪽 선반 앞으로 총총 달려가 눈짓으로 자리를 알려 주었다.'},
      s5: {text: '「우와, 도구 놓인 자리를 언제 다 외웠어! 이제 완전히 별가루 공방의 어엿한 식구구나, {{focus.name}}.」'}
    }
  },
  ind_track_craft_s3: {
    title: '공방의 일상 · 스스로 고른 보금자리',
    locationLabel: '별가루 공방',
    summary: '별가루 공방이 {{focus.name}}에게 「지켜지는 곳」을 넘어 「스스로 선택해 돌아오는 집」이 된다.',
    steps: {
      s1: {label: '별가루 공방 · 창가'},
      s4: {text: '문이 살짝 열려 있는데도 바깥바람을 실컷 쐰 {{focus.name}}은(는) 스스로의 의지로 공방 러그 위에 돌아와 편안히 앉았다.'},
      s5: {text: '「갇혀 있는 게 아니라 네가 스스로 이곳을 골라 머물러 주는 거구나. 고마워, {{focus.name}}.」'}
    }
  },

  ind_track_wander_s1: {
    title: '바깥세상으로 이어진 작은 창',
    locationLabel: '별가루 공방',
    summary: '{{focus.name}}이(가) 창밖 풍경을 바라보며 아직 모르는 지역에 호기심을 드러낸다.',
    steps: {
      s1: {label: '별가루 공방 · 창가'},
      s4: {text: '먼 숲과 운해의 향기가 바람을 타고 흘러들자 {{focus.name}}이(가) 창틀에 앞발을 올리고 바깥세상을 지그시 바라보았다.'},
      s5: {text: '「저 밖에는 어떤 향기와 소리가 있을까? 준비가 되면 같이 보러 가자, {{focus.name}}.」'}
    }
  },
  ind_track_wander_s2: {
    title: '출발 준비를 익힌 눈빛',
    locationLabel: '별가루 공방',
    summary: '지도를 펼친 티티 곁에서 {{focus.name}}이(가) 언제든 특기를 발휘할 듯한 늠름한 태세를 보인다.',
    steps: {
      s1: {label: '별가루 공방 · 지도 책상'},
      s4: {text: '지역 지도를 펼치자 {{focus.name}}이(가) 자신감 어린 눈빛으로 지도 한쪽을 톡 디디며 몸 주위로 {{focus.skill}}의 기운을 살짝 반짝였다.'},
      s5: {text: '「표정이 정말 듬직해졌네! 자신의 {{focus.skill}} 능력이 어디서 도움이 되는지 이제 잘 알고 있구나.」'}
    }
  },
  ind_track_wander_s3: {
    title: '세계와 공명하는 여행자',
    locationLabel: '별가루 공방',
    summary: '수많은 풍경을 지나온 {{focus.name}}에게서 넓고 차분한 품격이 배어 나온다.',
    steps: {
      s1: {label: '별가루 공방 · 별을 보는 창'},
      s4: {text: '먼 곳을 바라보는 {{focus.name}}의 옆얼굴에는 첫날의 망설임이 사라지고 없었다. 본 풍경이 늘어난 만큼 표정에도 한결 여유가 깃들어 있었다.'},
      s5: {text: '「우리 정말 많은 지역을 함께 걸어왔네. 앞으로도 네 눈에 비치는 세상을 많이 나눠 줘, {{focus.name}}.」'}
    }
  },

  ind_track_voice_s1: {
    title: '처음의 신호를 찾아서',
    locationLabel: '별가루 공방',
    summary: '티티가 {{focus.name}}의 다양한 울음소리와 몸짓의 뜻을 조금씩 구별하기 시작한다.',
    steps: {
      s1: {label: '별가루 공방 · 연구 노트'},
      s4: {text: '배가 고플 때와 놀고 싶을 때 {{focus.name}}의 울음소리 높낮이와 꼬리 흔드는 방식이 미묘하게 다르다는 걸 티티가 알아차렸다.'},
      s5: {text: '「한꺼번에 다 알아듣진 못해도 매일 정성스레 지켜보면 조금씩 알게 되는구나. 잘 기억해 둘게.」'}
    }
  },
  ind_track_voice_s2: {
    title: '둘만의 작은 신호',
    locationLabel: '별가루 공방',
    summary: '{{focus.name}}이(가) 티티가 알아차리기 쉬운 동작을 스스로 궁리해 마음을 전한다.',
    steps: {
      s1: {label: '별가루 공방 · 연구 책상'},
      s4: {text: '창문을 열어 달라고 하고 싶을 때면 {{focus.name}}은(는) 창문과 티티를 번갈아 보며 작게 한 번 울고 조용히 기다리는 법을 익혔다.'},
      s5: {text: '「우와, 내가 알아듣기 쉽게 일부러 그렇게 표현해 주는 거야? 고마워, {{focus.name}}!」'}
    }
  },
  ind_track_voice_s3: {
    title: '말을 넘어선 호흡',
    locationLabel: '별가루 공방',
    summary: '오래 함께한 티티와 {{focus.name}} 사이에 자연스레 꼭 맞는 호흡이 흐른다.',
    steps: {
      s1: {label: '별가루 공방 · 해 질 녘'},
      s4: {text: '차 우리는 소리만 들려도 {{focus.name}}은(는) 자연스레 늘 앉던 자리로 와 눈을 가늘게 뜬다. 마법이 없어도 함께 쌓아 온 시간이 둘만의 언어가 되어 있었다.'},
      s5: {text: '「마음을 읽는 마법 따위 없어도 이렇게 많은 시간을 함께 쌓으면 서로의 마음이 통하는구나.」'}
    }
  },

  ind_track_dream_s1: {
    title: '장난감이었던 날의 여운',
    locationLabel: '별가루 공방',
    summary: '{{focus.name}}이(가) 앤티크 장난감 선반을 바라보며 지금 살아 움직이는 자신의 발을 가만히 확인한다.',
    steps: {
      s1: {label: '별가루 공방 · 장난감 선반'},
      s4: {text: '잠든 장난감들을 조용히 바라보던 {{focus.name}}이(가) 작은 앞발을 살며시 움직여 보며 생생한 온기를 확인하듯 부드럽게 울었다.'},
      s5: {text: '「처음 계기는 옛날 누군가가 담아 둔 꿈이었더라도, 지금 여기서 진짜로 숨 쉬고 있는 건 {{focus.name}} 너 자신이야.」'}
    }
  },
  ind_track_dream_s2: {
    title: '조용히 피어나는 취향의 윤곽',
    locationLabel: '별가루 공방',
    summary: '{{focus.name}}이(가) 공방 생활을 통해 자신만의 「좋아하는 것」을 조금씩 넓혀 간다.',
    steps: {
      s1: {label: '별가루 공방 · 오후의 미광'},
      s4: {text: '좋아하는 음색, 마음에 드는 햇살 각도, 마음이 맞는 놀이 친구 ── {{focus.name}}의 하루는 정해진 역할이 아니라 스스로 고른 작은 기쁨들로 채워져 가고 있었다.'},
      s5: {text: '「『원래 이런 종족이니까』가 아니라, 오직 {{focus.name}}만의 멋진 일상이 하루하루 넓어지고 있네.」'}
    }
  },
  ind_track_dream_s3: {
    title: '내일의 꿈으로 걷는 주인',
    locationLabel: '별가루 공방',
    summary: '티티는 {{focus.name}}이(가) 타인의 과거 꿈이 아닌 자신만의 미래를 걷고 있음을 깊이 실감한다.',
    steps: {
      s1: {label: '별가루 공방 · 별이 내리는 천창'},
      s4: {},
      s5: {text: '천창의 은은한 빛을 받은 {{focus.name}}이(가) 평온하고도 단단한 눈빛으로 내일을 바라보았다.'},
      s6: {text: '「다정하게 지키는 일과 자유롭게 살게 해 주는 일 ── {{focus.name}}과(와) 함께한 나날이 내게 가장 멋진 답을 주었어.」'}
    }
  }
});
