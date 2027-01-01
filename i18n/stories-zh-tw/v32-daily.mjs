/* ==========================================================================
   YUMEIRO TOY LAB — STORY TRANSLATIONS (zh-TW): WORKSHOP DAILY EVENTS
   48 events (16 episodes + 32 ambient vignettes) — Direct translation from Japanese
   ========================================================================== */

const amb = (title, line, titiLine, phase = 'day') => ({
  title,
  summary: line,
  albumSummary: line,
  ambientLine: line,
  locationLabel: '星屑工房・片刻日常',
  steps: {
    s1: {
      label:
        phase === 'night'
          ? '星屑工房・夜晚片刻'
          : phase === 'evening'
            ? '星屑工房・黃昏片刻'
            : '星屑工房・日常片刻'
    },
    s4: {title, text: line},
    s5: {text: titiLine}
  }
});

export const STORIES_DAILY_ZH_TW = Object.freeze({
  /* ======================== PART A: 16 FULL DAILY EPISODES ======================== */
  daily_ep_01_belljar_dust: {
    title: '玻璃罩裡的小小星霧',
    locationLabel: '星屑工房・日常',
    summary: '在沐浴著午間光線的玻璃罩前，{{focus.name}}靜靜凝視搖曳星霧。',
    steps: {
      s1: {label: '星屑工房・玻璃罩'},
      s4: {text: '午間陽光灑進玻璃罩，裡頭的星砂如雪花般輕柔飄起。{{focus.name}}湊近鼻尖，目光追隨著細小星軌。'},
      s5: {text: '「好美呢，{{focus.name}}。玻璃罩裡雖然小小的，照進光線就像一座小宇宙一樣喔。」'}
    }
  },
  daily_ep_02_workbench_ink: {
    title: '研究桌上的羽毛筆遊戲',
    locationLabel: '星屑工房・日常',
    summary: '被晃動羽毛筆吸引的{{focus.name}}，安靜守望蒂蒂書寫紀錄。',
    steps: {
      s1: {label: '星屑工房・研究桌'},
      s4: {text: '每當在筆記上寫字，羽毛筆尖便輕輕搖擺。{{focus.name}}小心不碰倒墨水瓶，雙眼專注追著晃動的羽尖。'},
      s5: {text: '「呵呵，很在意對吧。等我寫完，拿沒沾墨水的羽毛跟你玩一下好不好？」'}
    }
  },
  daily_ep_03_cushion_afternoon: {
    title: '天鵝絨軟墊的午後小睡',
    locationLabel: '星屑工房・日常',
    summary: '在柔軟軟墊上，{{focus.name}}舒暢地蜷成圓滾滾一團。',
    steps: {
      s1: {label: '星屑工房・天鵝絨軟墊'},
      s4: {text: '用前腳輕踩天鵝絨軟墊中央整理好窩後，{{focus.name}}便舒服地蜷了起來。午後靜謐氣息瀰漫整個房間。'},
      s5: {text: '「晚安，{{focus.name}}。沒有什麼急事要辦，盡情睡個好覺吧。」'}
    }
  },
  daily_ep_04_toyshelf_memory: {
    title: '玩具架前的輕柔問候',
    locationLabel: '星屑工房・日常',
    summary: '{{focus.name}}溫柔仰望整齊排列在玩具架上的沉睡玩具們。',
    steps: {
      s1: {label: '星屑工房・玩具架'},
      s4: {text: '在擺滿老布偶與時鐘的玩具架前，{{focus.name}}停下腳步，發出細小溫柔的叫聲彷彿在呼喚它們。'},
      s5: {text: '「在跟還在沉睡的玩具們打招呼嗎？希望有一天又能迎接新夥伴醒來呢。」'}
    }
  },
  daily_ep_05_musicbox_evening: {
    title: '暮色時分的音樂盒小箱',
    locationLabel: '星屑工房・日常',
    summary: '傍晚微光之中，{{focus.name}}傾聽著音樂盒小箱流瀉的旋律。',
    steps: {
      s1: {label: '星屑工房・音樂盒小箱'},
      s4: {text: '茜色陽光灑落的時分，音樂盒小箱剛一掀開盒蓋，{{focus.name}}便坐到身旁隨清亮高音輕晃身子。'},
      s5: {text: '「傍晚聽音樂盒，總覺得比白天更讓人懷念呢。{{focus.name}}也喜歡這首曲子嗎？」'}
    }
  },
  daily_ep_06_window_prism: {
    title: '彩繪玻璃的七彩花紋',
    locationLabel: '星屑工房・日常',
    summary: '面對灑落地板的彩繪玻璃色光，{{focus.name}}好奇地踏步嬉戲。',
    steps: {
      s1: {label: '星屑工房・彩繪玻璃前'},
      s4: {text: '紫色與金色的彩繪玻璃光紋落滿地板時，{{focus.name}}小心不踩出色塊邊緣，一格一格輕巧跳著玩。'},
      s5: {text: '「好像在玩光之跳房子呢！七彩色光映在{{focus.name}}身上好漂亮喔。」'}
    }
  },
  daily_ep_07_apparatus_hum: {
    title: '魔法蒸餾裝置的溫柔低鳴',
    locationLabel: '星屑工房・日常',
    summary: '{{focus.name}}興致勃勃地觀察沿著蒸餾管流動的光粒。',
    steps: {
      s1: {label: '星屑工房・魔法蒸餾裝置'},
      s4: {text: '每當淡雅魔力露珠沿著螺旋玻璃管升降，{{focus.name}}的眼神也跟著上下移動，隨後滿足似地對裝置溫熱節奏輕叫一聲。'},
      s5: {text: '「今天的蒸餾裝置運轉得特別順暢呢，說不定是托{{focus.name}}幫忙檢查的福喔。」'}
    }
  },
  daily_ep_08_crystal_dish_sort: {
    title: '寶石盤裡的閃耀尋寶',
    locationLabel: '星屑工房・日常',
    summary: '{{focus.name}}從寶石盤中挑出最晶亮的一顆水晶細細端詳。',
    steps: {
      s1: {label: '星屑工房・寶石盤'},
      s4: {text: '在盛滿五彩水晶碎片的寶石盤前，{{focus.name}}湊近一顆淡亮晶石，不斷變換角度欣賞折射光澤。'},
      s5: {text: '「挑到好漂亮的一顆呢！你連換個角度會映出不同色彩都發現了呀。」'}
    }
  },
  daily_ep_09_lantern_night: {
    title: '提燈微光與深夜靜謐',
    locationLabel: '星屑工房・日常',
    summary: '在夜晚提燈旁，{{focus.name}}與蒂蒂平靜地為這一天收尾。',
    steps: {
      s1: {label: '星屑工房・夜之提燈'},
      s4: {text: '提燈柔暖的琥珀光在地板畫出一圈光暈。{{focus.name}}乖巧坐到光圈邊緣，靜聽夜色寧靜。'},
      s5: {text: '「今天也辛苦了，{{focus.name}}。提燈一亮起來，工房就像一艘讓人安心的小船呢。」'}
    }
  },
  daily_ep_10_titi_spot_greet: {
    title: '蒂蒂身旁的小小問候',
    locationLabel: '星屑工房・日常',
    summary: '{{focus.name}}悠然走到蒂蒂腳邊，分享今天的好心情。',
    steps: {
      s1: {label: '星屑工房・蒂蒂身旁'},
      s4: {text: '正收拾道具的蒂蒂腳邊，{{focus.name}}蹬蹬跑來，輕叫一聲仰起小臉望著她。'},
      s5: {text: '「怎麼了，{{focus.name}}？只是想來露個臉打招呼嗎？好開心喔，謝謝你。」'}
    }
  },
  daily_ep_11_evening_tea: {
    title: '暮色整理與點心時間',
    locationLabel: '星屑工房・日常',
    summary: '傍晚收拾完畢後，蒂蒂與{{focus.name}}共享溫馨點心時光。',
    steps: {
      s1: {label: '星屑工房・暮色書桌'},
      s4: {text: '夕陽將書桌染成澄橘時，蒂蒂在小碟裡擺上糖果碎塊，{{focus.name}}隨即欣喜地亮起雙眼。'},
      s5: {text: '「傍晚喘口氣休息很重要呢。今天也很努力喔，{{focus.name}}。」'}
    }
  },
  daily_ep_12_night_stargaze: {
    title: '夜之彩繪玻璃與月影',
    locationLabel: '星屑工房・日常',
    summary: '在月光穿透的彩繪玻璃下，{{focus.name}}沐浴著淡藍微光。',
    steps: {
      s1: {label: '星屑工房・月光地板'},
      s4: {text: '截然不同於白天的深藍光紋在地板綻開，{{focus.name}}坐在正中央靜靜仰望夜空。'},
      s5: {text: '「白天和夜晚看起來竟然差別這麼大。夜裡的工房只要有{{focus.name}}在，就一點也不孤單呢。」'}
    }
  },
  daily_ep_13_evening_cushion: {
    title: '晚霞色調的小憩時光',
    locationLabel: '星屑工房・日常',
    summary: '在傍晚柔和餘暉擁抱下，{{focus.name}}於軟墊上舒服地瞇起雙眼。',
    steps: {
      s1: {label: '星屑工房・暮色軟墊'},
      s4: {text: '將下巴輕靠在殘留夕陽暖意的軟墊上，{{focus.name}}帶著惺忪眼神望著蒂蒂的背影。'},
      s5: {text: '「天快黑了呢，今天就在這裡好好歇息吧。」'}
    }
  },
  daily_ep_14_night_musicbox: {
    title: '星降之夜的音樂盒',
    locationLabel: '星屑工房・日常',
    summary: '深夜輕響的音樂盒小箱樂音，溫柔引領{{focus.name}}進入夢鄉。',
    steps: {
      s1: {label: '星屑工房・夜之音樂盒'},
      s4: {text: '伴隨著緩緩轉動的音樂盒齒輪，{{focus.name}}的呼吸也越發平緩。溫柔音粒靜靜融入夜氣之中。'},
      s5: {text: '「好溫柔的樂音……等這首曲子播完時，一定已經香甜入睡了吧。」'}
    }
  },
  daily_ep_15_day_apparatus_bubble: {
    title: '午間蒸餾泡與小小驚喜',
    locationLabel: '星屑工房・日常',
    summary: '蒸餾燒瓶裡啵一聲破開的大氣泡，讓{{focus.name}}露出可愛的驚訝表情。',
    steps: {
      s1: {label: '星屑工房・蒸餾裝置'},
      s4: {text: '啵咚──燒瓶裡一顆大光泡綻開，{{focus.name}}小小跳了一下，隨即像在期待「再來一次」般盯著裝置看。'},
      s5: {text: '「嚇了一跳嗎？不過沒有被嚇跑還繼續觀察，真有研究精神呢！」'}
    }
  },
  daily_ep_16_morning_clean: {
    title: '清晨通風與清涼微風',
    locationLabel: '星屑工房・日常',
    summary: '推開工房窗扉，{{focus.name}}深深吸進清晨嶄新的微風。',
    steps: {
      s1: {label: '星屑工房・敞開的窗戶'},
      s4: {text: '伴隨晨光拂進清涼微風，{{focus.name}}毛髮輕舞，舒暢地把鼻尖仰向天空。'},
      s5: {text: '「好舒服的風喔，{{focus.name}}！今天會是怎樣的一天呢？」'}
    }
  },

  /* ======================== PART B: 32 AMBIENT VIGNETTES ======================== */
  daily_amb_01: amb('隔著玻璃罩玩光影', '{{focus.name}}好奇地湊近玻璃罩，打量著玻璃上映出的自己。', '「呵呵，好像玻璃對面還有另一個自己對吧？」', 'day'),
  daily_amb_02: amb('暮色玻璃罩的閃爍', '在映滿夕陽的玻璃罩旁，{{focus.name}}專注凝視裡頭的金色光粒。', '「黃昏的玻璃罩就像琥珀一樣讓人安心呢。」', 'evening'),
  daily_amb_03: amb('夜之星砂瓶', '在微暗的工房裡，{{focus.name}}將小臉湊向散發柔和星光的玻璃罩。', '「好像一座迷你星象儀呢，{{focus.name}}。」', 'night'),
  daily_amb_04: amb('壓住地圖邊角的小幫手', '為了不讓攤開的地圖捲起，{{focus.name}}乖巧地坐到地圖一角幫忙壓住。', '「謝謝你！真是全世界最可愛的紙鎮呢。」', 'day'),
  daily_amb_05: amb('墨水瓶氣味檢查', '{{focus.name}}嗅了嗅蓋緊的墨水瓶，確認完畢似地滿意點點頭。', '「幫我檢查蓋子有沒有蓋好嗎？真貼心呢。」', 'evening'),
  daily_amb_06: amb('深夜筆記小守衛', '在照亮研究筆記的桌燈光暈角落，{{focus.name}}正安穩地打著盹。', '「我馬上也要收拾了喔，晚安。」', 'night'),
  daily_amb_07: amb('蓬鬆軟墊的踩踏感', '{{focus.name}}用腳踩了踩確認軟墊彈性，接著舒暢地伸了個大懶腰。', '「看起來又軟又澎，一定超舒服吧！」', 'day'),
  daily_amb_08: amb('軟墊的一角', '在灑滿夕陽的軟墊邊緣，{{focus.name}}昏昏欲睡地點著頭。', '「你總是很會挑最暖和的地方呢。」', 'evening'),
  daily_amb_09: amb('蜷成一團的睡姿', '在天鵝絨軟墊正中央，{{focus.name}}捲成一顆小小毛球香甜入夢。', '「祝你做個甜甜的好夢喔。」', 'night'),
  daily_amb_10: amb('仰望書架的時光', '{{focus.name}}抬頭望著玩具架高層，好奇確認上頭放了什麼。', '「上面有你在意的玩具嗎？」', 'day'),
  daily_amb_11: amb('架前的小小致意', '每當經過玩具架前，{{focus.name}}總會輕搖尾巴或羽翼致意。', '「像在跟以前的老朋友打招呼一樣呢。」', 'evening'),
  daily_amb_12: amb('靜守玩具架的夜晚', '在夜色中的玩具架下，{{focus.name}}靜靜豎耳傾聽周遭。', '「有你在，架上的玩具們也能安心好眠了呢。」', 'night'),
  daily_amb_13: amb('音樂盒的小節拍', '站在音樂盒小箱前，{{focus.name}}配合輕柔旋律微微歪著頭。', '「這首是你喜歡的曲子嗎？」', 'day'),
  daily_amb_14: amb('傍晚的餘韻音粒', '直到音樂盒最後一縷餘韻消散前，{{focus.name}}都專注地傾聽著。', '「連最後一個尾音都這麼細心聆聽呢。」', 'evening'),
  daily_amb_15: amb('夜之搖籃節拍', '緊鄰音樂盒小箱身旁，{{focus.name}}神情安詳地輕輕閉上雙眼。', '「就像待在樂音織成的搖籃裡呢。」', 'night'),
  daily_amb_16: amb('光斑裡的日光浴', '在彩繪玻璃灑落的明亮光斑中，{{focus.name}}愜意地瞇起眼睛。', '「感覺聞得到暖暖太陽的味道呢。」', 'day'),
  daily_amb_17: amb('茜色窗邊', '在染滿晚霞的窗邊，{{focus.name}}靜靜凝望窗外飄過的流雲。', '「傍晚的天空真的百看不厭對吧。」', 'evening'),
  daily_amb_18: amb('月光剪影', '在藍色月光灑落的窗前，{{focus.name}}的輪廓被柔和銀輝輕輕描邊。', '「簡直就像繪本裡的一頁插畫呢。」', 'night'),
  daily_amb_19: amb('觀察玻璃管', '{{focus.name}}全神貫注地仰望蒸餾管裡流動的光之水滴。', '「真像一位認真的研究小助手呢，{{focus.name}}。」', 'day'),
  daily_amb_20: amb('裝置的微暖氣息', '在泛著微溫的魔法蒸餾裝置旁，{{focus.name}}舒適地靜靜待著。', '「這份暖度剛剛好對吧。」', 'evening'),
  daily_amb_21: amb('夜裡淡雅的蒸餾光', '面對夜間待機微光搖曳的蒸餾裝置，{{focus.name}}安靜守望著光輝。', '「就像工房平穩的心跳聲，讓人好安心呢。」', 'night'),
  daily_amb_22: amb('檢視水晶光澤', '{{focus.name}}開心地追逐著寶石盤水晶折射出的小小反光點。', '「天花板上到處都是閃亮亮的小光點呢！」', 'day'),
  daily_amb_23: amb('夕陽下的寶石盤', '站在被夕陽映成金色的寶石盤前，{{focus.name}}陶醉地凝視著。', '「簡直像打開了一座小寶箱呢。」', 'evening'),
  daily_amb_24: amb('匯聚星光的寶石盤', '{{focus.name}}低頭凝望著靜靜映照月光的寶石盤。', '「夜晚的水晶發起光來格外沉靜呢。」', 'night'),
  daily_amb_25: amb('巡檢白天的提燈', '{{focus.name}}仰望白天熄滅的提燈，像在好奇它何時才會再亮起。', '「等傍晚一到，我們就再點亮它吧。」', 'day'),
  daily_amb_26: amb('點燈的瞬間', '提燈剛亮起第一抹火光，{{focus.name}}便欣喜地輕輕一跳。', '「點燈的這一瞬間總是最溫暖呢。」', 'evening'),
  daily_amb_27: amb('光圈之中', '在夜間提燈圓潤的光圈裡，{{focus.name}}安心地整理起毛髮。', '「好好放鬆休息吧，{{focus.name}}。」', 'night'),
  daily_amb_28: amb('腳邊的小小守候', '{{focus.name}}繞著蒂蒂腳邊輕快轉了一圈，開心地鳴叫致意。', '「早安！今天也充滿活力呢。」', 'day'),
  daily_amb_29: amb('傍晚的歸來問候', '一到傍晚，{{focus.name}}便悄悄靠到蒂蒂身旁仰起小臉。', '「今天也經歷了好多精彩的事呢，{{focus.name}}。」', 'evening'),
  daily_amb_30: amb('道晚安的氣息', '{{focus.name}}輕輕碰了碰蒂蒂衣襬後，便邁步走向自己的小窩。', '「晚安，明天見喔。」', 'night'),
  daily_amb_31: amb('光束裡飛舞的微塵', '{{focus.name}}好奇盯著陽光光束裡飄浮的細塵，宛如望著星屑。', '「就算是再熟悉不過的房間，換個光線角度也這麼迷人呢。」', 'day'),
  daily_amb_32: amb('蓬鬆伸懶腰時間', '{{focus.name}}在軟墊旁舒舒服服地伸了個長長的大懶腰。', '「好舒暢的伸展！看你在工房裡這麼自在，我也好開心喔。」', 'day')
});
