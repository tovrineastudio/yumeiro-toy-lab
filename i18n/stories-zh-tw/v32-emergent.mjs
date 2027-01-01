/* ==========================================================================
   YUMEIRO TOY LAB — STORY TRANSLATIONS (zh-TW): EMERGENT STORY TEMPLATES
   36 deterministic templates — Direct translation from Japanese original
   ========================================================================== */

export const STORIES_EMERGENT_ZH_TW = Object.freeze({
  /* ======================== 1-3: 工房魔法現象 ======================== */
  em_01_lab_phenomenon_glow: {
    title: '降臨工房的{{emergent.phenomenonName}}',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・魔法現象的餘韻'},
      s4: {},
      s5: {text: '{{emergent.leadLine}}'},
      s6: {
        title: '觀測到的現象・{{emergent.phenomenonName}}',
        text: '{{emergent.summary}} {{emergent.causeLine}}'
      },
      s7: {text: '「{{emergent.toneLine}} 不是受到誰的指示，而是工房日常本身孕育出的光芒呢。」'}
    }
  },
  em_02_lab_phenomenon_harmony: {
    title: '日常奏響的小小共鳴',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・彼此共鳴的房間'},
      s4: {text: '{{emergent.leadLine}}'},
      s5: {text: '{{emergent.causeLine}} 整間工房漸漸盈滿{{emergent.phenomenonName}}的柔和氣息。'},
      s6: {text: '「{{emergent.toneLine}} 原來每天一點一滴的累積，就能綻放出這麼溫柔的魔法呢。」'}
    }
  },
  em_03_lab_phenomenon_causal: {
    title: '由一個舉動漾開的奇蹟',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・因果紀錄'},
      s4: {},
      s5: {text: '{{emergent.causeLine}}'},
      s6: {text: '那樁微小的契機悄然牽引，讓{{emergent.phenomenonName}}在工房裡靜靜綻放。'},
      s7: {text: '「{{emergent.toneLine}} 會誕生如此出乎意料的連結，果然只有活生生的世界才辦得到呢。」'}
    }
  },

  /* ======================== 4-6: 區域魔法現象 ======================== */
  em_04_region_phenomenon_wonder: {
    title: '亮起於{{emergent.placeName}}的{{emergent.phenomenonName}}',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '{{emergent.placeName}}觀測記'},
      s4: {},
      s5: {text: '{{emergent.leadLine}}'},
      s6: {
        title: '區域魔法現象・{{emergent.phenomenonName}}',
        text: '{{emergent.summary}} {{emergent.causeLine}}'
      },
      s7: {text: '「{{emergent.toneLine}} 感覺就像{{emergent.placeName}}溫柔回應了我們的足跡呢。」'}
    }
  },
  em_05_region_phenomenon_echo: {
    title: '旅途歸來的光芒餘韻',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・旅途回顧'},
      s4: {text: '在{{emergent.placeName}}觀測到{{emergent.phenomenonName}}的記憶，即使回到工房後依然溫暖留在{{emergent.actorNames}}身畔。'},
      s5: {text: '{{emergent.causeLine}}'},
      s6: {text: '「{{emergent.toneLine}} 等季節流轉之後，我們再一起回去看看吧。」'}
    }
  },
  em_06_region_phenomenon_archive: {
    title: '留存於紀錄深處的{{emergent.phenomenonName}}',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・舊日觀測紀錄'},
      s3: {
        title: '保存下來的現象紀錄',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「就算細節隨時間淡去，在{{emergent.placeName}}親眼看見那道光芒的珍貴記憶，依然清清楚楚留在這裡呢。」'}
    }
  },

  /* ======================== 7-9: 初次交流 ======================== */
  em_07_social_first_hello: {
    title: '{{emergent.actorNames}}的初次問候',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・相遇瞬間'},
      s4: {text: '{{emergent.leadLine}}'},
      s5: {text: '{{emergent.summary}}'},
      s6: {text: '「{{emergent.toneLine}} 今後會萌芽出怎樣的關係，我們就靜靜守望吧。」'}
    }
  },
  em_08_social_first_cautious: {
    title: '輕輕試探距離的初次見面',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・靜謐相遇'},
      s4: {text: '{{emergent.actorNames}}沒有急著靠攏，而是細心確認彼此的氣息，溫和地迎來初次相見。'},
      s5: {text: '「慢慢來沒關係喔。彼此尊重對方的步調，這樣的相遇真美好呢。」'}
    }
  },
  em_09_social_first_spark: {
    title: '一拍即合的小小暗號',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・雀躍相遇'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '「{{emergent.toneLine}} 明明才剛初次見面，就已經誕生這麼愉快的節奏了呢。」'}
    }
  },

  /* ======================== 10-12: 友情里程碑 ======================== */
  em_10_social_milestone_bond: {
    title: '細水長流孕育出的羈絆里程碑',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・友情的里程碑'},
      s4: {},
      s5: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s6: {text: '{{emergent.causeLine}}'},
      s7: {text: '「{{emergent.toneLine}} 正因為是用彼此的時光親手培育出的羈絆，才會如此自然又堅定呢。」'}
    }
  },
  em_11_social_milestone_quiet: {
    title: '不言自明的並肩默契',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・平靜的信賴'},
      s4: {text: '從那份安適自在的距離感裡，清楚流露出{{emergent.actorNames}}之間已生根發芽的篤定安心。'},
      s5: {text: '「{{emergent.toneLine}} 看著工房裡處處綻放出這樣溫暖的關係，真的好開心喔。」'}
    }
  },
  em_12_social_milestone_archive: {
    title: '追尋友情的足跡',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・回憶紀錄'},
      s3: {
        title: '留存下來的友情記憶',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「回頭翻閱日常點滴才深切體會到，每一段關係都是靠他們自己的腳步一步步走出來的呢。」'}
    }
  },

  /* ======================== 13-15: 夥伴覺醒 ======================== */
  em_13_awaken_welcome: {
    title: '嶄新心跳亮起之日',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・甦醒紀錄'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '「{{emergent.toneLine}} 你初次睜開雙眼的那一瞬間，我會好好收進相簿裡珍藏喔。」'}
    }
  },
  em_14_awaken_first_look: {
    title: '初次環顧的星屑工房',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・嶄新夥伴'},
      s4: {text: '{{emergent.actorNames}}睜開雙眼，充滿好奇地環顧工房的窗扉與書架。從這一刻起，只屬於這孩子的故事正式展開。'},
      s5: {text: '「不知道以後會發現哪些喜歡的事物呢？不用著急，我們慢慢一起生活吧。」'}
    }
  },
  em_15_awaken_quiet_breath: {
    title: '靜謐眨眼的記憶',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・溫和的覺醒'},
      s4: {text: '{{emergent.summary}} 在柔和光芒之中，小小生命開始了屬於自己的呼吸。'},
      s5: {text: '「連相遇那天的寧靜空氣，都是值得珍藏的寶物呢。」'}
    }
  },

  /* ======================== 16-18: 夥伴進化 ======================== */
  em_16_evolved_continuity: {
    title: '過往歲月結實而成的進化',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・進化的記憶'},
      s4: {},
      s5: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s6: {text: '「{{emergent.toneLine}} 即使姿態蛻變，一路並肩同行的記憶依然完整延續下來了呢。」'}
    }
  },
  em_17_evolved_new_stride: {
    title: '確認嶄新步伐的片刻',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・成長之後'},
      s4: {text: '剛完成成長的{{emergent.actorNames}}繞著工房走了一圈，細細感受全新的模樣與光芒，隨後如昔日般回到蒂蒂身前。'},
      s5: {text: '「原來蛻變並不是一件寂寞的事，而是令人滿懷喜悅的未來呢。」'}
    }
  },
  em_18_evolved_archive: {
    title: '成長里程碑的紀錄',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・成長紀錄'},
      s3: {
        title: '進化紀錄',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「那天綻放的璀璨光芒，我們今後也永遠牢記在心吧。」'}
    }
  },

  /* ======================== 19-21: 夢融合 ======================== */
  em_19_fused_new_life: {
    title: '自兩重夢境誕生的新生命',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・夢融合之誕生'},
      s4: {},
      s5: {text: '{{emergent.summary}} 不承襲任何人記憶的全新獨立生命，來到了星屑工房。'},
      s6: {text: '「{{emergent.toneLine}} 從今以後，我們從第一頁開始一起編織只屬於你自己的回憶吧。」'}
    }
  },
  em_20_fused_first_wonder: {
    title: '純淨眼眸映照的工房',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・嶄新腳步'},
      s4: {text: '透過夢融合誕生的{{emergent.actorNames}}，正以與眾不同的獨特步伐細細感受窗光與架上微響。'},
      s5: {text: '「不必和任何人比較喔。往後一起慢慢發掘{{focus.name}}喜歡的事物吧。」'}
    }
  },
  em_21_fused_archive: {
    title: '交會之夢的誕生記',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・誕生紀錄'},
      s3: {
        title: '夢融合紀錄',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「不同夢境相互共鳴並孕育新生命的奇蹟，得好好珍藏記錄下來呢。」'}
    }
  },

  /* ======================== 22-24: 區域初訪與修復 ======================== */
  em_22_region_first_step: {
    title: '踏入{{emergent.placeName}}的那一天',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '{{emergent.placeName}}・初探記憶'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '「{{emergent.toneLine}} 初次遇見未知風景時的那份悸動，無論過了多久都不會褪色呢。」'}
    }
  },
  em_23_region_restored_celebration: {
    title: '重返{{emergent.placeName}}的夢之光',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '{{emergent.placeName}}・修復紀錄'},
      s4: {},
      s5: {text: '{{emergent.summary}} {{emergent.causeLine}}'},
      s6: {text: '「{{emergent.toneLine}} 和{{emergent.actorNames}}一起重新串起的光芒，此刻依然在那片土地流轉著呢。」'}
    }
  },
  em_24_region_restored_afterglow: {
    title: '完成修復區域的溫暖餘韻',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・區域紀錄'},
      s3: {
        title: '修復足跡',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「一步步細心找回的夢之路，如今正穩穩支撐著這個世界呢。」'}
    }
  },

  /* ======================== 25-27: 生態能力共鳴 ======================== */
  em_25_skill_reaction_harmony: {
    title: '生態系溫柔回應的{{emergent.placeName}}一景',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '{{emergent.placeName}}・生態反應'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '「{{emergent.toneLine}} 同行夥伴的拿手本領，竟然能與當地自然如此美妙地共鳴呢。」'}
    }
  },
  em_26_skill_reaction_causal: {
    title: '拿手本領喚來的微光變化',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・生態筆記'},
      s4: {text: '{{emergent.causeLine}} {{emergent.summary}}'},
      s5: {text: '「和不同的夥伴結伴同行，連看見的世界風貌都會隨之改變，真的好有趣呢。」'}
    }
  },
  em_27_skill_reaction_note: {
    title: '微風、光輝與能力的筆記',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・研究桌'},
      s3: {
        title: '同行能力與生態系紀錄',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「下次還想換更多不同的組合，再一起走訪{{emergent.placeName}}看看呢。」'}
    }
  },

  /* ======================== 28-30: 探索發現玩具與野生相遇 ======================== */
  em_28_toy_found_keepsake: {
    title: '在{{emergent.placeName}}尋獲的沉睡玩具',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・尋獲的玩具'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '「{{emergent.toneLine}} 能把昔日曾被珍愛的玩具平安找回來，真是太好了呢。」'}
    }
  },
  em_29_wildlife_meet_gentle: {
    title: '與{{emergent.placeName}}野生夥伴的邂逅',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '{{emergent.placeName}}・觀察紀錄'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '「{{emergent.toneLine}} 看到野生夥伴們也如此自在健康地生活著，真是令人安心呢。」'}
    }
  },
  em_30_expedition_memory_pair: {
    title: '從旅途帶回的小小驚喜',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・旅途趣談'},
      s4: {text: '彷彿回想起在{{emergent.placeName}}經歷的趣事，{{emergent.actorNames}}在工房裡開心地晃著身子。'},
      s5: {text: '「把在外面遇見的驚喜帶回來細細回味，也是旅行的一大樂趣呢。」'}
    }
  },

  /* ======================== 31-33: 大賽優勝 ======================== */
  em_31_contest_applause: {
    title: '閃耀舞台後的小小驕傲',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・慶祝午後'},
      s4: {},
      s5: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s6: {text: '「{{emergent.toneLine}} 比起勝負本身，能看到{{focus.name}}盡情綻放自己的光彩才是最開心的事呢。」'}
    }
  },
  em_32_contest_relaxed: {
    title: '掌聲過後的熟悉軟墊',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・歇息'},
      s4: {text: '展現精彩表現後回到工房，{{focus.name}}依舊像往常一樣在軟墊上舒舒服服地放鬆下來。'},
      s5: {text: '「辛苦囉！今天可以特別多休息一會兒沒關係喔。」'}
    }
  },
  em_33_contest_archive: {
    title: '閃耀之日的紀念扉頁',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・紀念相簿'},
      s3: {
        title: '活躍表現紀錄',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「閃耀舞台上的精彩片刻，也要當成珍貴回憶好好收進相簿裡呢。」'}
    }
  },

  /* ======================== 34-36: 因果連鎖與典藏回顧 ======================== */
  em_34_causal_ripple: {
    title: '微小舉動漾起的漣漪',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・小小契機'},
      s4: {text: '{{emergent.leadLine}} {{emergent.summary}}'},
      s5: {text: '{{emergent.causeLine}}'},
      s6: {text: '「{{emergent.toneLine}} 一個不經意的小小舉動，竟能溫柔牽引出下一段故事呢。」'}
    }
  },
  em_35_causal_chain_story: {
    title: '彼此串連的工房日常',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・羈絆連鎖紀錄'},
      s4: {text: '{{emergent.causeLine}} 工房的日常裡，正呼吸著不照劇本上演的奇妙連鎖。'},
      s5: {text: '「一想到接下來還會發生什麼美好的巧合，就讓人好期待明天呢。」'}
    }
  },
  em_36_causal_archive_fallback: {
    title: '跨越時光留存的事件書籤',
    locationLabel: '星屑工房・創發紀錄',
    summary: '{{emergent.summary}}',
    steps: {
      s1: {label: '星屑工房・典藏書籤'},
      s3: {
        title: '留存下來的事件紀錄',
        text: '{{emergent.summary}}'
      },
      s4: {text: '「即使細節隨著時光淡去，只要這枚真實事件的書籤還在，無論何時都能再次喚起那份溫暖回憶呢。」'}
    }
  }
});
