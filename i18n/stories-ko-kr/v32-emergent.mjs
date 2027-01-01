/* ==========================================================================
   YUMEIRO TOY LAB — STORY TRANSLATIONS (ko-KR): EMERGENT STORY TEMPLATES
   36 deterministic templates — Natural Korean localization
   ========================================================================== */

export const STORIES_EMERGENT_KO_KR = Object.freeze({
  /* ======================== 1-3: 공방 마법 현상 ======================== */
  em_01_lab_phenomenon_glow: {
    title: '공방에 찾아온 {{emergent.phenomenonName}}',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 마법 현상의 여운'},
      s4: {},
      s5: {text: '{{emergent.leadLine}}'},
      s6: {
        title: '관측된 현상 · {{emergent.phenomenonName}}',
        text: '{{emergent.summary}} {{emergent.causeLine}}'
      },
      s7: {text: '「{{emergent.toneLine}} 누군가의 지시가 아니라 공방의 일상 그 자체가 길러 낸 빛이구나.」'}
    }
  },
  em_02_lab_phenomenon_harmony: {
    title: '일상이 울린 작은 공명',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 공명하는 방'},
      s4: {text: '{{emergent.leadLine}}'},
      s5: {text: '{{emergent.causeLine}} 공방 전체에 {{emergent.phenomenonName}}의 부드러운 기운이 서서히 차올랐다.'},
      s6: {text: '「{{emergent.toneLine}} 매일 조금씩 쌓인 일상이 이렇게나 다정한 마법을 피워 내는구나.」'}
    }
  },
  em_03_lab_phenomenon_causal: {
    title: '작은 몸짓에서 번진 기적',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 인과 기록'},
      s4: {},
      s5: {text: '{{emergent.causeLine}}'},
      s6: {text: '그 작은 계기가 조용히 이어지며 {{emergent.phenomenonName}}이(가) 공방에 고요히 피어났다.'},
      s7: {text: '「{{emergent.toneLine}} 이토록 뜻밖의 연결이 태어나는 건 역시 살아 숨 쉬는 세계이기 때문이야.」'}
    }
  },

  /* ======================== 4-6: 지역 마법 현상 ======================== */
  em_04_region_phenomenon_wonder: {
    title: '{{emergent.placeName}}에 피어난 {{emergent.phenomenonName}}',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '{{emergent.placeName}} 관측기'},
      s4: {},
      s5: {text: '{{emergent.leadLine}}'},
      s6: {
        title: '지역 마법 현상 · {{emergent.phenomenonName}}',
        text: '{{emergent.summary}} {{emergent.causeLine}}'
      },
      s7: {text: '「{{emergent.toneLine}} {{emergent.placeName}}이(가) 우리의 발걸음에 다정하게 답해 준 기분이 들어.」'}
    }
  },
  em_05_region_phenomenon_echo: {
    title: '여행에서 돌아온 빛의 여운',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 여정 회고'},
      s4: {text: '{{emergent.placeName}}에서 {{emergent.phenomenonName}}을(를) 관측한 기억이 공방에 돌아온 뒤에도 {{emergent.actorNames}} 곁에 따뜻하게 남아 있었다.'},
      s5: {text: '{{emergent.causeLine}}'},
      s6: {text: '「{{emergent.toneLine}} 계절이 한 바퀴 돌고 나면 또 같이 보러 가자.」'}
    }
  },
  em_06_region_phenomenon_archive: {
    title: '기록 깊은 곳에 남은 {{emergent.phenomenonName}}',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 지난 관측 기록'},
      s3: {
        title: '보존된 현상 기록',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「세세한 기억은 시간에 바래더라도 {{emergent.placeName}}에서 그 빛을 직접 바라본 소중한 추억은 이곳에 또렷이 남아 있네.」'}
    }
  },

  /* ======================== 7-9: 첫 교류 ======================== */
  em_07_social_first_hello: {
    title: '{{emergent.actorNames}}의 첫인사',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 만남의 순간'},
      s4: {text: '{{emergent.leadLine}}'},
      s5: {text: '{{emergent.summary}}'},
      s6: {text: '「{{emergent.toneLine}} 앞으로 어떤 사이로 자라날지 조용히 지켜보자.」'}
    }
  },
  em_08_social_first_cautious: {
    title: '조심스레 거리를 재는 첫 만남',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 고요한 만남'},
      s4: {text: '{{emergent.actorNames}}은(는) 서둘러 다가가지 않고 서로의 기척을 찬찬히 살피며 온화하게 첫 만남을 나누었다.'},
      s5: {text: '「천천히 친해져도 괜찮아. 서로의 속도를 존중하는 이런 만남 참 멋지네.」'}
    }
  },
  em_09_social_first_spark: {
    title: '단번에 마음이 통한 작은 신호',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 설레는 만남'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '「{{emergent.toneLine}} 이제 막 처음 만났는데 벌써 이렇게 즐거운 리듬이 생겼구나.」'}
    }
  },

  /* ======================== 10-12: 우정 이정표 ======================== */
  em_10_social_milestone_bond: {
    title: '천천히 자라난 유대의 이정표',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 우정의 이정표'},
      s4: {},
      s5: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s6: {text: '{{emergent.causeLine}}'},
      s7: {text: '「{{emergent.toneLine}} 서로의 시간으로 직접 길러 낸 유대니까 저렇게 자연스럽고 단단한 거구나.」'}
    }
  },
  em_11_social_milestone_quiet: {
    title: '말없이 통하는 나란한 호흡',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 차분한 신뢰'},
      s4: {text: '편안하고 자연스러운 거리감 속에 {{emergent.actorNames}} 사이에 이미 깊이 뿌리내린 든든한 안도감이 드러나 있었다.'},
      s5: {text: '「{{emergent.toneLine}} 공방 곳곳에 이렇게 따뜻한 관계들이 피어나는 걸 보니 정말 기뻐.」'}
    }
  },
  em_12_social_milestone_archive: {
    title: '우정의 발자취를 더듬어',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 추억 기록'},
      s3: {
        title: '남겨진 우정의 기억',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「일상의 기록을 되돌아보니 모든 관계가 아이들 스스로의 발걸음으로 한 걸음씩 쌓아 올려진 것이었구나.」'}
    }
  },

  /* ======================== 13-15: 동료 각성 ======================== */
  em_13_awaken_welcome: {
    title: '새로운 고동이 켜진 날',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 깨어남의 기록'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '「{{emergent.toneLine}} 네가 처음 눈을 뜬 그 순간을 앨범에 소중히 담아 둘게.」'}
    }
  },
  em_14_awaken_first_look: {
    title: '처음 둘러본 별가루 공방',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 새로운 동료'},
      s4: {text: '{{emergent.actorNames}}이(가) 눈을 뜨고 호기심 어린 눈빛으로 공방의 창과 책장을 둘러보았다. 이 순간부터 오직 이 아이만의 이야기가 시작된다.'},
      s5: {text: '「앞으로 어떤 좋아하는 것들을 발견하게 될까? 서두르지 말고 천천히 함께 지내 보자.」'}
    }
  },
  em_15_awaken_quiet_breath: {
    title: '고요한 눈깜빡임의 기억',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 온화한 각성'},
      s4: {text: '{{emergent.summary}} 부드러운 빛 속에서 작은 생명이 자신만의 호흡을 시작했다.'},
      s5: {text: '「만난 날의 고요한 공기까지 소중히 간직하고 싶은 보물이네.」'}
    }
  },

  /* ======================== 16-18: 동료 진화 ======================== */
  em_16_evolved_continuity: {
    title: '지나온 나날이 맺은 진화',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 진화의 기억'},
      s4: {},
      s5: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s6: {text: '「{{emergent.toneLine}} 모습이 달라져도 함께 걸어온 기억은 온전히 이어지고 있구나.」'}
    }
  },
  em_17_evolved_new_stride: {
    title: '새로운 발걸음을 확인하는 순간',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 성장의 뒤'},
      s4: {text: '막 성장을 마친 {{emergent.actorNames}}이(가) 공방을 한 바퀴 돌며 새로워진 모습과 빛을 차분히 느껴 본 뒤 예전처럼 티티 앞으로 돌아왔다.'},
      s5: {text: '「변화란 쓸쓸한 일이 아니라 기쁨으로 가득한 미래였구나.」'}
    }
  },
  em_18_evolved_archive: {
    title: '성장 이정표의 기록',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 성장 기록'},
      s3: {
        title: '진화 기록',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「그날 피어난 눈부신 빛을 앞으로도 늘 마음속에 간직하자.」'}
    }
  },

  /* ======================== 19-21: 꿈 융합 ======================== */
  em_19_fused_new_life: {
    title: '두 갈래 꿈에서 태어난 새 생명',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 꿈 융합의 탄생'},
      s4: {},
      s5: {text: '{{emergent.summary}} 누구의 기억도 물려받지 않은 새로운 독립 생명이 별가루 공방에 찾아왔다.'},
      s6: {text: '「{{emergent.toneLine}} 이제부터 첫 페이지부터 함께 너만의 추억을 엮어 가자.」'}
    }
  },
  em_20_fused_first_wonder: {
    title: '순수한 눈에 비친 공방',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 새로운 발걸음'},
      s4: {text: '꿈 융합으로 태어난 {{emergent.actorNames}}이(가) 다른 누구와도 닮지 않은 고유한 발걸음으로 창빛과 선반의 작은 소리를 느끼고 있었다.'},
      s5: {text: '「누구와도 비교할 필요 없어. 앞으로 {{focus.name}}이(가) 좋아하는 것들을 천천히 찾아 나가자.」'}
    }
  },
  em_21_fused_archive: {
    title: '만난 꿈의 탄생기',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 탄생 기록'},
      s3: {
        title: '꿈 융합 기록',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「서로 다른 꿈이 공명해 새 생명을 낳는 기적을 정성껏 기록해 두어야지.」'}
    }
  },

  /* ======================== 22-24: 지역 첫 방문과 수복 ======================== */
  em_22_region_first_step: {
    title: '{{emergent.placeName}}에 첫발을 디딘 날',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '{{emergent.placeName}} · 첫 탐방의 기억'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '「{{emergent.toneLine}} 처음 보는 풍경을 마주했을 때의 설렘은 시간이 아무리 지나도 바래지 않네.」'}
    }
  },
  em_23_region_restored_celebration: {
    title: '{{emergent.placeName}}에 돌아온 꿈의 빛',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '{{emergent.placeName}} · 수복 기록'},
      s4: {},
      s5: {text: '{{emergent.summary}} {{emergent.causeLine}}'},
      s6: {text: '「{{emergent.toneLine}} {{emergent.actorNames}}과(와) 함께 다시 이어 준 빛이 지금도 그 땅을 흐르고 있구나.」'}
    }
  },
  em_24_region_restored_afterglow: {
    title: '수복을 마친 지역의 따뜻한 여운',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 지역 기록'},
      s3: {
        title: '수복의 발자취',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「한 걸음씩 정성스레 되찾은 꿈의 길이 이제 이 세상을 든든히 지탱해 주고 있네.」'}
    }
  },

  /* ======================== 25-27: 생태 능력 공명 ======================== */
  em_25_skill_reaction_harmony: {
    title: '생태계가 화답한 {{emergent.placeName}}의 한 장면',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '{{emergent.placeName}} · 생태 반응'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '「{{emergent.toneLine}} 동행한 동료의 특기가 그곳의 자연과 이렇게 아름답게 공명하는구나.」'}
    }
  },
  em_26_skill_reaction_causal: {
    title: '특기가 불러온 미광의 변화',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 생태 노트'},
      s4: {text: '{{emergent.causeLine}} {{emergent.summary}}'},
      s5: {text: '「함께 걷는 동료가 달라지면 눈에 비치는 세상의 표정도 달라져서 정말 재미있어.」'}
    }
  },
  em_27_skill_reaction_note: {
    title: '바람과 빛과 능력의 노트',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 연구 책상'},
      s3: {
        title: '동행 능력과 생태계 기록',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「다음에는 또 다른 조합으로 {{emergent.placeName}}을(를) 함께 찾아가 보고 싶네.」'}
    }
  },

  /* ======================== 28-30: 탐색 장난감 발견과 야생 만남 ======================== */
  em_28_toy_found_keepsake: {
    title: '{{emergent.placeName}}에서 찾은 잠든 장난감',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 찾아낸 장난감'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '「{{emergent.toneLine}} 한때 소중히 여겨졌던 장난감을 무사히 찾아 돌아와서 정말 다행이야.」'}
    }
  },
  em_29_wildlife_meet_gentle: {
    title: '{{emergent.placeName}}의 야생 동료와의 만남',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '{{emergent.placeName}} · 관찰 기록'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '「{{emergent.toneLine}} 야생 동료들도 저렇게 건강하고 자유롭게 지내고 있다니 마음이 놓여.」'}
    }
  },
  em_30_expedition_memory_pair: {
    title: '여정에서 가져온 작은 놀라움',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 여정 이야기'},
      s4: {text: '{{emergent.placeName}}에서 겪은 재미난 일을 떠올린 듯 {{emergent.actorNames}}이(가) 공방 안에서 기쁘게 몸을 흔들었다.'},
      s5: {text: '「바깥에서 만난 놀라움을 돌아와서 다시 곱씹어 보는 것도 여행의 큰 즐거움이네.」'}
    }
  },

  /* ======================== 31-33: 콘테스트 우승 ======================== */
  em_31_contest_applause: {
    title: '빛난 무대 뒤의 작은 자부심',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 축하의 오후'},
      s4: {},
      s5: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s6: {text: '「{{emergent.toneLine}} 승부보다도 {{focus.name}}이(가) 자기만의 빛을 마음껏 펼치는 모습을 본 게 제일 기뻐.」'}
    }
  },
  em_32_contest_relaxed: {
    title: '박수 뒤의 익숙한 쿠션',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 휴식'},
      s4: {text: '멋진 활약을 펼치고 공방에 돌아온 {{focus.name}}은(는) 언제나처럼 쿠션 위에서 편안하게 몸을 풀었다.'},
      s5: {text: '「수고했어! 오늘은 특별히 더 느긋하게 쉬어도 괜찮아.」'}
    }
  },
  em_33_contest_archive: {
    title: '빛난 날의 기념 페이지',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 기념 앨범'},
      s3: {
        title: '활약 기록',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「빛났던 무대 위의 순간도 소중한 추억으로 앨범에 잘 담아 두어야지.」'}
    }
  },

  /* ======================== 34-36: 인과 연쇄와 아카이브 회고 ======================== */
  em_34_causal_ripple: {
    title: '작은 몸짓이 일으킨 잔물결',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 작은 계기'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '{{emergent.causeLine}}'},
      s6: {text: '「{{emergent.toneLine}} 무심코 한 작은 행동 하나가 다음 이야기를 이렇게 다정하게 이끌어 주는구나.」'}
    }
  },
  em_35_causal_chain_story: {
    title: '서로 이어지는 공방의 일상',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 유대 연쇄 기록'},
      s4: {text: '{{emergent.causeLine}} 공방의 일상 속에는 각본 없이 펼쳐지는 신비로운 연쇄가 살아 숨 쉬고 있다.'},
      s5: {text: '「앞으로 또 어떤 멋진 우연이 일어날지 생각하니 내일이 정말 기대돼.」'}
    }
  },
  em_36_causal_archive_fallback: {
    title: '시간을 넘어 남은 사건의 책갈피',
    locationLabel: '별가루 공방 · 창발의 기록',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '별가루 공방 · 아카이브 책갈피'},
      s3: {
        title: '남겨진 사건 기록',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「세세한 기억은 시간이 흐르며 옅어져도 실제로 있었던 일의 책갈피가 남아 있으니 언제든 그 따뜻한 추억을 떠올릴 수 있네.」'}
    }
  }
});
