/* ==========================================================================
   YUMEIRO TOY LAB — STORY TRANSLATIONS (zh-TW): INDIVIDUAL PET STORIES
   36 events — Direct translation from Japanese original into Taiwanese Traditional Chinese
   ========================================================================== */

export const STORIES_INDIVIDUAL_ZH_TW = Object.freeze({
  /* ======================== A. 8 性格特質 × 2 = 16 ======================== */
  ind_curiosity_01_glass_lens: {
    title: '放大鏡的彼端',
    locationLabel: '星屑工房',
    summary: '好奇心旺盛的{{focus.name}}湊近偷看蒂蒂的放大鏡，雙眼閃閃發亮。',
    steps: {
      s1: {label: '星屑工房・研究桌'},
      s4: {text: '發現桌上的放大鏡能把星砂微粒映得巨大清晰，{{focus.name}}把臉湊得極近，不可思議地歪起了頭。'},
      s5: {text: '「……啾！？」'},
      s6: {text: '「呵呵，同樣是{{focus.speciesName}}，對放大鏡這麼入迷的果然只有{{focus.name}}呢。來，要不要也看看這顆結晶？」'},
      s7: {text: '{{focus.name}}用前腳輕拍桌面，迫不及待地眨著閃亮眼眸等待下一份標本。'}
    }
  },
  ind_curiosity_02_new_drawer: {
    title: '小抽屜裡的發掘家',
    locationLabel: '星屑工房',
    summary: '好奇心強烈的{{focus.name}}逐一確認從未見過的小瓶氣味與光澤。',
    steps: {
      s1: {label: '星屑工房・標本架'},
      s4: {text: '標本架的新抽屜剛一拉開，第一個跑過來的就是{{focus.name}}。它小心不碰倒小瓶，湊近臉一一打量。'},
      s5: {text: '「比起害怕陌生事物，你總是先想著『這是什麼呀？』呢。這雙眼睛每天都替工房帶來新發現喔。」'}
    }
  },

  ind_sociability_01_morning_greet: {
    title: '分送給大家的早安問候',
    locationLabel: '星屑工房',
    summary: '喜歡交流的{{focus.name}}依序向工房裡的夥伴與蒂蒂道早安。',
    steps: {
      s1: {label: '星屑工房・中央地毯'},
      s4: {text: '工房一迎接新的一天，{{focus.name}}便輕快繞遍房間各處，最後跑到蒂蒂腳邊開心地轉了個圈。'},
      s5: {text: '「嚕嗯♪」'},
      s6: {text: '「早安，{{focus.name}}！每次只要和誰四目相交就露出這麼開心的模樣，連看著的我都覺得心頭暖暖的。」'}
    }
  },
  ind_sociability_02_welcome_circle: {
    title: '自然聚成圓圈的地方',
    locationLabel: '星屑工房',
    summary: '親人的{{focus.name}}身旁，自然聚集起工房溫馨熱鬧的氛圍。',
    steps: {
      s1: {label: '星屑工房・軟墊周圍'},
      s4: {text: '當{{focus.name}}開心地以細小聲響與微光打招呼，在遠處歇息的夥伴們也自然轉過頭來。它不勉強拉扯誰，只是溫柔空出並肩的位置等待。'},
      s5: {text: '「無論是想一起玩的孩子，還是想遠遠看熱鬧的孩子，{{focus.name}}都很擅長溫柔接納大家呢。」'}
    }
  },

  ind_activity_01_bounce_rhythm: {
    title: '雀躍腳步的出發暗號',
    locationLabel: '星屑工房',
    summary: '精力充沛的{{focus.name}}看見打包行李便興致勃勃地踏起腳步。',
    steps: {
      s1: {label: '星屑工房・門前'},
      s4: {text: '蒂蒂才剛扣響探索背包的金屬扣，{{focus.name}}便輕快躍起，在門前咚咚咚開心地踏起小碎步。'},
      s5: {text: '「蹦！咕嚕嚕！」'},
      s6: {text: '「精神滿滿呢，{{focus.name}}！不管是出門探索還是在這裡活動筋骨，你都很喜歡吧。」'}
    }
  },
  ind_activity_02_workshop_lap: {
    title: '繞工房一圈的小小賽跑',
    locationLabel: '星屑工房',
    summary: '活潑的{{focus.name}}照著專屬路線在工房裡輕快穿梭奔跑。',
    steps: {
      s1: {label: '星屑工房・地毯小徑'},
      s4: {text: '閃過書架、躍過軟墊、連一片玻璃瓶都不曾碰觸地俐落轉彎──{{focus.name}}靈巧的身手讓蒂蒂忍不住拍手叫好。'},
      s5: {text: '「好靈巧的身法！既充滿活力，又懂得避開易碎物品，真的很厲害呢。」'}
    }
  },

  ind_caution_01_safe_distance: {
    title: '慢慢確認的步伐',
    locationLabel: '星屑工房',
    summary: '謹慎的{{focus.name}}先從遠處仔細觀察新道具，確認安心後才靠近。',
    steps: {
      s1: {label: '星屑工房・研究桌旁'},
      s4: {text: '看見新擺出的黃銅天平，{{focus.name}}沒有立刻湊近，而是退後兩步，安靜地確認它的動靜與氣味。'},
      s5: {text: '「不用著急喔，{{focus.name}}。先確認安全再踏出腳步，既聰明又非常重要呢。」'},
      s6: {text: '見蒂蒂退回手靜靜等候，過了會兒{{focus.name}}才安心地向前一步，輕輕湊近鼻尖。'}
    }
  },
  ind_caution_02_careful_eyes: {
    title: '察覺細微異狀的雙眼',
    locationLabel: '星屑工房',
    summary: '細心的{{focus.name}}比任何人都更早發現搖晃的小瓶並提醒蒂蒂。',
    steps: {
      s1: {label: '星屑工房・藥瓶架'},
      s4: {text: '在架邊搖搖欲墜的小瓶前，{{focus.name}}停下腳步，輕輕拉扯蒂蒂衣袖引導她的視線看過去。'},
      s5: {text: '「哇，好險……！多虧{{focus.name}}這麼仔細留心周遭才救了一命，謝謝你！」'}
    }
  },

  ind_affection_01_sleeve_nuzzle: {
    title: '袖口邊的溫暖重量',
    locationLabel: '星屑工房',
    summary: '愛撒嬌的{{focus.name}}在蒂蒂工作時悄悄靠上手肘旁。',
    steps: {
      s1: {label: '星屑工房・研究桌'},
      s4: {text: '在專注運筆的蒂蒂身旁，{{focus.name}}為了不打擾而小小蜷起，將暖呼呼的身軀輕輕靠上她的袖口。'},
      s5: {text: '「呼～……♪」'},
      s6: {text: '「呵呵，原來這麼喜歡待在身邊呀。讓我稍微停下手，摸摸你的頭好嗎？」'}
    }
  },
  ind_affection_02_welcome_home_step: {
    title: '歸屬之處的暖意',
    locationLabel: '星屑工房',
    summary: '深懷親愛之情的{{focus.name}}一察覺蒂蒂回來，便欣喜迎上前。',
    steps: {
      s1: {label: '星屑工房・入口'},
      s4: {text: '蒂蒂剛一推開工房門，{{focus.name}}便搶先跑了過來，安心地在她腳邊輕快繞起圈圈。'},
      s5: {text: '「我回來了，{{focus.name}}。一直等著我嗎？我每次回到這裡也覺得好安心喔。」'}
    }
  },

  ind_focus_01_still_observer: {
    title: '凝視同一道光的時光',
    locationLabel: '星屑工房',
    summary: '專注力過人的{{focus.name}}目不轉睛地守望蒸餾裝置滴落光露的節奏。',
    steps: {
      s1: {label: '星屑工房・魔法蒸餾裝置'},
      s4: {text: '滴答、滴答。從蒸餾管滑落的光之露珠，{{focus.name}}連眼都不眨地凝視了許久。'},
      s5: {text: '「好驚人的專注力喔，{{focus.name}}。認真的眼神讓我連半途出聲打擾都覺得可惜呢。」'}
    }
  },
  ind_focus_02_neat_practice: {
    title: '一點一滴磨練的拿手絕活',
    locationLabel: '星屑工房',
    summary: '毅力十足的{{focus.name}}反覆練習細微動作直到滿意為止。',
    steps: {
      s1: {label: '星屑工房・地毯一角'},
      s4: {text: '用鼻尖或微光輕輕推動小果實、讓它精準停在目標線上──這項小遊戲，{{focus.name}}安靜地反覆練習了好多回。'},
      s5: {text: '「明明沒有人要求，你卻會為了讓自己滿意而反覆摸索呢。這份態度我也該好好學習。」'}
    }
  },

  ind_sensitivity_01_weather_ear: {
    title: '感受空氣流動的雙耳',
    locationLabel: '星屑工房',
    summary: '細膩敏銳的{{focus.name}}搶先察覺天色將變，望向窗外。',
    steps: {
      s1: {label: '星屑工房・彩繪玻璃前'},
      s4: {text: '就在風向發生無人察覺的細微轉變時，{{focus.name}}望向窗外，周身彷彿輕披柔光般微微動了一下。'},
      s5: {text: '「馬上就察覺到光線和微風的變化了呢。正因有這麼纖細的感受力，才能看見世界裡許多微小的美吧。」'}
    }
  },
  ind_sensitivity_02_quiet_comfort: {
    title: '不需言語的溫柔體貼',
    locationLabel: '星屑工房',
    summary: '善解人意的{{focus.name}}靜靜坐到略顯疲憊的蒂蒂身旁。',
    steps: {
      s1: {label: '星屑工房・暮色書桌'},
      s4: {text: '蒂蒂輕輕嘆了一口氣時，{{focus.name}}沒有大聲喧鬧，只是靜靜靠到身旁，輕輕發出了一聲柔和微音。'},
      s5: {text: '「……你發現了嗎？謝謝你，{{focus.name}}。聽起來好像在說『不用勉強打起精神也沒關係喔』。」'}
    }
  },

  ind_independence_01_own_corner: {
    title: '只屬於自己的安靜特等席',
    locationLabel: '星屑工房',
    summary: '獨立自主的{{focus.name}}自在享受獨處時光，蒂蒂溫柔給予尊重。',
    steps: {
      s1: {label: '星屑工房・高架旁'},
      s4: {text: '在離熱鬧聚會稍遠的窗邊，{{focus.name}}露出心滿意足的神情望著窗外流雲。絲毫不見孤單，反而自在品味著屬於自己的世界。'},
      s5: {text: '「喜歡獨處的時光也是非常棒的個性呢。珍惜對方，和尊重彼此的自由，完全可以並存喔。」'},
      s6: {text: '蒂蒂不打擾它、微笑準備離去時，{{focus.name}}輕輕搖了一下尾巴作為回應。'}
    }
  },
  ind_independence_02_solo_choice: {
    title: '憑自己腳步靠來的距離',
    locationLabel: '星屑工房',
    summary: '自主獨立的{{focus.name}}在心血來潮時主動走近蒂蒂身旁。',
    steps: {
      s1: {label: '星屑工房・研究桌'},
      s4: {text: '總是照自己步調行事的{{focus.name}}，悠閒踱步到書桌一角，靜靜看了一會兒蒂蒂的手邊工作後，滿意地回到原本角落。'},
      s5: {text: '「不是被叫來的，而是你想來的時候自己走過來──這種距離感，反而最讓人感受到信任呢。」'}
    }
  },

  /* ======================== B. 心情、喜愛角落與經驗 (8) ======================== */
  ind_exp_01_favorite_spot: {
    title: '最令人安心的角落',
    locationLabel: '星屑工房',
    summary: '記錄{{focus.name}}在工房裡找到的專屬最愛位置。',
    steps: {
      s1: {label: '星屑工房・固定角落'},
      s4: {text: '回過神來，{{focus.name}}總是待在{{focus.favoriteObjName}}附近。即使同為{{focus.speciesName}}，最能安心放鬆的角落似乎也因個體而大不相同。'},
      s5: {text: '「那裡就是{{focus.name}}的特等席呢。以後整理房間時，我也會好好替你把那個位子空出來喔。」'}
    }
  },
  ind_exp_02_after_outing: {
    title: '拂去旅途微塵的片刻',
    locationLabel: '星屑工房',
    summary: '經歷探索歸來的{{focus.name}}，在工房裡舒暢地喘口氣。',
    steps: {
      s1: {label: '星屑工房・歸來後的歇息'},
      s4: {text: '帶著外面世界氣息與光輝歸來的{{focus.name}}輕抖毛髮與飾品，舒舒服服地陷進工房軟墊裡。'},
      s5: {text: '「辛苦了，{{focus.name}}。見識過外面世界之後再回到工房，這裡看起來似乎又多了幾分不一樣的溫暖呢。」'}
    }
  },
  ind_exp_03_evening_glow: {
    title: '茜色窗邊與修長影子',
    locationLabel: '星屑工房',
    summary: '傍晚微光下，{{focus.name}}興致勃勃地擺動身軀逗弄自己的影子。',
    steps: {
      s1: {label: '星屑工房・暮色之窗'},
      s4: {text: '夕陽將影子拉得修長落在地板上，{{focus.name}}注意到變大的自己影子，開心地搖晃身子看影子跟著起舞。'},
      s5: {text: '「呵呵，傍晚的影子看起來格外高大呢。{{focus.name}}的影子看起來好神氣喔。」'}
    }
  },
  ind_exp_04_night_lantern: {
    title: '夜之提燈與小小呵欠',
    locationLabel: '星屑工房',
    summary: '夜色靜謐的工房裡，{{focus.name}}對著提燈光暈瞇起雙眼。',
    steps: {
      s1: {label: '星屑工房・夜之提燈'},
      s4: {text: '提燈的琥珀光輝輕輕搖曳，{{focus.name}}打了個小小呵欠，安心地露出朦朧睡眼。'},
      s5: {text: '「開始想睡了嗎？晚安，{{focus.name}}，願你今晚也能做好夢喔。」'}
    }
  },
  ind_exp_05_midday_sunbeam: {
    title: '追隨午後暖陽的腳步',
    locationLabel: '星屑工房',
    summary: '隨著午後陽光移動，{{focus.name}}也一點一點挪動自己的位置。',
    steps: {
      s1: {label: '星屑工房・午間地毯'},
      s4: {text: '彩繪玻璃灑落的光斑每移動幾公分，蜷成一團的{{focus.name}}便跟著悄悄挪身，始終留在最溫暖的正中央。'},
      s5: {text: '「呵呵，就像日晷一樣呢，{{focus.name}}。你真的很擅長找到最舒適的位置喔。」'}
    }
  },
  ind_exp_06_happy_spark: {
    title: '好心情午後的小小暗號',
    locationLabel: '星屑工房',
    summary: '記錄心情飛揚的{{focus.name}}所展現的獨特喜悅小動作。',
    steps: {
      s1: {label: '星屑工房・研究桌旁'},
      s4: {text: '今天的{{focus.name}}腳步格外輕快，以細小叫聲與雀躍動作讓整間工房都明朗起來。'},
      s5: {text: '「今天心情超棒對吧！就算不用言語，{{focus.name}}開心的心情也清清楚楚傳達給我囉。」'}
    }
  },
  ind_exp_07_evolved_reflection: {
    title: '成長後的姿態與不變的小動作',
    locationLabel: '星屑工房',
    summary: '歷經進化後的{{focus.name}}，依然展現出往日可愛的小習慣。',
    steps: {
      s1: {label: '星屑工房・落地鏡前'},
      s4: {text: '從{{focus.originalSpeciesName}}成長為{{focus.speciesName}}的{{focus.name}}──然而開心時微微歪頭的小習慣，卻和初次見面那天分毫不差。'},
      s5: {text: '「就算姿態改變了，記憶和小習慣依然好好延續著呢。連同過去的每一天在內，我最喜歡現在的{{focus.name}}了。」'}
    }
  },
  ind_exp_08_fusion_own_page: {
    title: '嶄新潔白的第一頁',
    locationLabel: '星屑工房',
    summary: '由夢融合誕生的{{focus.name}}，首度展現不模仿他人的專屬小習慣。',
    steps: {
      s1: {label: '星屑工房・嶄新日記本'},
      s4: {text: '在工房生活一段時間後，{{focus.name}}養成了「睡前輕輕轉半圈」的獨特習慣──那是與其他夥伴都不同、只屬於這孩子的記號。'},
      s5: {text: '「只屬於{{focus.name}}的書頁，正好好寫滿第一頁呢。今後也要多讓我看看你自己的故事喔。」'}
    }
  },

  /* ======================== C. 4 條多階段成長路線 × 3 = 12 ======================== */
  ind_track_craft_s1: {
    title: '工房日常・第一步',
    locationLabel: '星屑工房',
    summary: '{{focus.name}}開始一點一點熟悉星屑工房的聲響與氣息。',
    steps: {
      s1: {label: '星屑工房・作業台'},
      s4: {text: '先前還對架上道具感到好奇陌生的{{focus.name}}，今天聽見蒂蒂作業的聲音不再受驚，在身旁平緩地配合著呼吸。'},
      s5: {text: '「看來漸漸習慣這個房間的節奏了呢，{{focus.name}}。這裡同時也是你的家喔。」'}
    }
  },
  ind_track_craft_s2: {
    title: '工房日常・小小幫手',
    locationLabel: '星屑工房',
    summary: '{{focus.name}}記住道具擺放位置，在作業空檔貼心提醒蒂蒂。',
    steps: {
      s1: {label: '星屑工房・工具架'},
      s4: {text: '見蒂蒂正四處張望尋找布料與線軸，{{focus.name}}快步跑到下層架前，用眼神輕輕示意位置。'},
      s5: {text: '「哇，什麼時候記住工具擺在哪的！你已經是星屑工房的正式一份子了呢，{{focus.name}}。」'}
    }
  },
  ind_track_craft_s3: {
    title: '工房日常・專屬歸屬之地',
    locationLabel: '星屑工房',
    summary: '星屑工房對{{focus.name}}而言，從「被守護之處」昇華為「自主選擇的歸處」。',
    steps: {
      s1: {label: '星屑工房・窗邊'},
      s4: {text: '即便門扉微微敞開，在盡情感受過外頭微風後，{{focus.name}}依然憑自己的意志回到工房地毯上安然坐下。'},
      s5: {text: '「不是被關在這裡，而是你自己選擇留在這裡呢。謝謝你，{{focus.name}}。」'}
    }
  },

  ind_track_wander_s1: {
    title: '通往外面世界的小窗',
    locationLabel: '星屑工房',
    summary: '{{focus.name}}凝望窗外風景，對未知區域流露出好奇。',
    steps: {
      s1: {label: '星屑工房・窗邊'},
      s4: {text: '遠方森林與雲海的氣息隨風飄入時，{{focus.name}}將前腳搭上窗框，專注凝視外面的世界。'},
      s5: {text: '「外面究竟有著什麼樣的香氣和聲音呢？等準備好了，我們一起去看看吧，{{focus.name}}。」'}
    }
  },
  ind_track_wander_s2: {
    title: '熟記行前準備的眼眸',
    locationLabel: '星屑工房',
    summary: '{{focus.name}}在攤開地圖的蒂蒂身旁，展現隨時能發揮拿手本領的架勢。',
    steps: {
      s1: {label: '星屑工房・地圖桌'},
      s4: {text: '攤開區域地圖時，{{focus.name}}以自信眼神輕踏地圖一角，周身微微閃爍起{{focus.skill}}的氣息。'},
      s5: {text: '「表情變得好可靠呢！你已經清楚明白自己的{{focus.skill}}能派上什麼用場了吧。」'}
    }
  },
  ind_track_wander_s3: {
    title: '與世界共鳴的旅人',
    locationLabel: '星屑工房',
    summary: '走遍萬千景致的{{focus.name}}，流露出寬廣而沉穩的氣度。',
    steps: {
      s1: {label: '星屑工房・觀星之窗'},
      s4: {text: '凝望遠方的{{focus.name}}側臉上，已不見初日那份迷惘。見識過的風景越多，神態便越顯從容自在。'},
      s5: {text: '「我們一起走過了好多區域呢。今後也要多和我分享你眼中看見的世界喔，{{focus.name}}。」'}
    }
  },

  ind_track_voice_s1: {
    title: '尋找最初的暗號',
    locationLabel: '星屑工房',
    summary: '蒂蒂開始一點一點分辨{{focus.name}}不同叫聲與動作的含意。',
    steps: {
      s1: {label: '星屑工房・研究筆記'},
      s4: {text: '蒂蒂察覺到，肚子餓和想玩耍的時候，{{focus.name}}的叫聲音高與搖尾方式有著細微差別。'},
      s5: {text: '「就算沒辦法一下子全部聽懂，只要每天用心觀察就能慢慢明白呢。我會好好記住的。」'}
    }
  },
  ind_track_voice_s2: {
    title: '兩人的小小默契暗號',
    locationLabel: '星屑工房',
    summary: '{{focus.name}}主動想出容易讓蒂蒂理解的動作來傳達想法。',
    steps: {
      s1: {label: '星屑工房・研究桌'},
      s4: {text: '想請蒂蒂開窗時，{{focus.name}}學會了交替看向窗戶與蒂蒂再輕叫一聲，並安靜等待對方會意。'},
      s5: {text: '「哇，為了讓我更容易聽懂，特地這樣比給我看嗎？謝謝你，{{focus.name}}！」'}
    }
  },
  ind_track_voice_s3: {
    title: '超越言語的默契呼吸',
    locationLabel: '星屑工房',
    summary: '長久相伴的蒂蒂與{{focus.name}}之間，自然流露渾然天成的默契。',
    steps: {
      s1: {label: '星屑工房・暮色'},
      s4: {text: '單聽見沏茶聲，{{focus.name}}便會自然來到慣坐位子瞇起眼睛。無須任何魔法，共同累積的時光早已成為兩人的語言。'},
      s5: {text: '「就算沒有讀心魔法，只要累積了這麼多相伴的時光，原來就能如此心意相通呢。」'}
    }
  },

  ind_track_dream_s1: {
    title: '曾為玩具之日的餘韻',
    locationLabel: '星屑工房',
    summary: '{{focus.name}}凝望古董玩具架，輕輕確認此刻屬於自己的四肢。',
    steps: {
      s1: {label: '星屑工房・玩具架'},
      s4: {text: '靜靜望著沉睡中的玩具們後，{{focus.name}}輕輕動了動小小前腳，彷彿確認著鮮活體溫般柔聲鳴叫。'},
      s5: {text: '「即使最初的契機來自從前某個人傾注的夢，此刻在這裡真實呼吸著的，是{{focus.name}}你自己喔。」'}
    }
  },
  ind_track_dream_s2: {
    title: '悄然萌芽的喜愛輪廓',
    locationLabel: '星屑工房',
    summary: '{{focus.name}}透過工房生活點滴，漸漸拓寬屬於自己的「喜歡」。',
    steps: {
      s1: {label: '星屑工房・午後微光'},
      s4: {text: '喜愛的樂音、偏愛的光線角度、合拍的玩伴──{{focus.name}}的每一天不再受限於既定角色，而是由親手選擇的小小喜悅妝點而成。'},
      s5: {text: '「不只是『這個種族本來就如此』，只屬於{{focus.name}}的精彩日常正一天天開展呢。」'}
    }
  },
  ind_track_dream_s3: {
    title: '邁向明日之夢的主人',
    locationLabel: '星屑工房',
    summary: '蒂蒂深刻感受到，{{focus.name}}正邁步於屬於自己的未來，而非他人的過往之夢。',
    steps: {
      s1: {label: '星屑工房・星降天窗'},
      s4: {},
      s5: {text: '沐浴在天窗微光下的{{focus.name}}，以平靜而堅定的眼眸望向明日。'},
      s6: {text: '「溫柔守護，與讓你自由地活著──和{{focus.name}}相伴的每一天，給了我最棒的答案。」'}
    }
  }
});
