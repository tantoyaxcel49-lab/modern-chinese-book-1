import { WORD_IMAGES } from "@/lib/wordImages";
import { SENTENCES } from "@/lib/sentences";
import { SENTENCES_89 } from "@/lib/sentences89";
import { L8, L9 } from "@/lib/vocab89";
import { L4, L5 } from "@/lib/vocab45";
import { L1, L2, L3 } from "@/lib/vocab123";
import { L10, L11, L12, L13 } from "@/lib/vocab1013";
import { L14, L15 } from "@/lib/vocab1415";
import { SENTENCES_45 } from "@/lib/sentences45";

const ALL_SENTENCES = { ...SENTENCES, ...SENTENCES_89, ...SENTENCES_45 };

// Vocabulary from Modern Chinese 1, Lessons 6 and 7.
// Format: hanzi|pinyin|part of speech|English|picture cue
const L6 = `打|dǎ|V|to hit; to beat; to play (ball games)|👊
網球|wǎngqiú|N|tennis|🎾
球|qiú|N|ball|🏐
籃球|lánqiú|N|basketball|🏀
棒球|bàngqiú|N|baseball|⚾
足球|zúqiú|N|football; soccer|⚽
踢|tī|V|to kick|🦵
海邊|hǎibiān|N|seaside; beach|🏖️
海|hǎi|N|ocean; sea|🌊
山|shān|N|mountain|⛰️
風景|fēngjǐng|N|scenery; landscapes|🏞️
游泳|yóuyǒng|V-sep|to swim|🏊
會|huì|Vaux|to be able to; can|💪
得|de|Ptc|complement marker|
跑步|pǎobù|Vi|to run|🏃
跑|pǎo|Vi|to run|🏃‍♂️
慢|màn|Vs|slow; slowly|🐢
快|kuài|Vs|fast; quick|⚡
說|shuō|V|to say; to speak; to talk|🗣️
說話|shuōhuà|V-sep|to talk; to speak|💬
電影|diànyǐng|N|movie|🎬
部|bù|M|measure word for movies|
電影院|diànyǐngyuàn|N|movie theater; cinema|🍿
有趣|yǒuqù|Vs|interesting|😄
覺得|juéde|Vst|to feel; to think|🤔
有(一)點(兒)|yǒu(yì)diǎn(r)|Adv|a little|🤏
休息|xiūxí|Vi|to take a rest|😴
上網|shàngwǎng|V-sep|to use/surf the internet|🌐
電腦|diànnǎo|N|computer|💻
手機|shǒujī|N|cell phone|📱
支|zhī|M|measure word for cell phone|
應該|yīnggāi|Vaux|should; ought to|☝️
運動|yùndòng|Vi|to exercise|🤸
可以|kěyǐ|Vaux|can, could (suggestion)|👌
騎|qí|V|to ride|🚴
腳踏車/自行車|jiǎotàchē/zìxíngchē|N|bicycle; bike|🚲
輛|liàng|M|measure word for vehicles|
只|zhǐ|Adv|only; just|1️⃣
後天|hòutiān|N|the day after tomorrow|📅
前天|qiántiān|N|the day before yesterday|📆
聽說|tīngshuō|Phrase|to hear of|👂
不要|búyào|Phrase|Don't... (used in imperatives)|🚫
興趣|xìngqù|N|interest; hobby|❤️
幾|jǐ|N|several; a few|🔢
學|xué|V|to learn; to study|📚
學習|xuéxí|V|to learn; to study|📖
唱歌|chànggē|V-sep|to sing (a song)|🎤
歌|gē|N|song|🎵
首|shǒu|M|measure word for songs|
跳舞|tiàowǔ|V-sep|to dance|💃
畫畫|huàhuà|V-sep|to draw; to paint|🎨
畫|huà|N|painting|🖼️
平常|píngcháng|N|generally; usually|🔁
有(的)時候|yǒu(de)shíhòu|Adv|sometimes|⏰
比賽|bǐsài|N|competition; race; game|🏆
真|zhēn|Adv|really|❗
高興|gāoxìng|Vs|happy|😊`;

const L7 = `怎麼|zěnme|Adv|how|❓
到|dào|Prep|to|➡️
飯店|fàndiàn|N|hotel|🏨
旅館|lǚguǎn|N|inn; hotel|🛏️
找|zhǎo|V|to visit; to see (a person)|🔍
韓國|Hánguó|N|Korea|🇰🇷
到|dào|V|to arrive (a place)|📍
等|děng|V|to wait for|⏳
坐|zuò|V|to take (transportation)|🪑
捷運|jiéyùn|N|MRT; metro; subway|🚇
地鐵|dìtiě|N|MRT; metro; subway|🚈
公車|gōngchē|N|bus|🚌
車子|chēzi|N|automobile; car|🚗
汽車|qìchē|N|automobile; car|🚘
計程車|jìchéngchē|N|taxi|🚕
火車|huǒchē|N|train|🚆
上車|shàngchē|V-sep|to get on a bus; to get in a car|⬆️
下車|xiàchē|V-sep|to get off a bus; to get out of a car|⬇️
遠|yuǎn|Vs|far|📏
近|jìn|Vs|near|🎯
從|cóng|Prep|from|⬅️
走路|zǒulù|V-sep|to walk (on foot)|🚶
走|zǒu|Vi|to walk (on foot)|🚶‍♂️
先|xiān|Adv|first; in advance|⏮️
地圖|dìtú|N|map|🗺️
錶|biǎo|N|watch|⏱️
手錶|shǒubiǎo|N|watch|⌚
了|le|Ptc|indicating changed situations|
路|lù|N|road|🛤️
馬路|mǎlù|N|road|🛣️
條|tiáo|M|measure word for roads, fish, river, etc|
街|jiē|N|street|🏘️
地方|dìfāng|N|place|📌
附近|fùjìn|N|vicinity|🧭
郵局|yóujú|N|post office|🏤
寄|jì|V|to mail|📮
信|xìn|N|letter|✉️
封|fēng|M|measure word for letters|
信封|xìnfēng|N|envelope|📩
超級市場|chāojíshìchǎng|N|supermarket|🛒
超市|chāoshì|N|supermarket|🏪
市場|shìchǎng|N|market|🏬
一定|yídìng|Adv|surely; certainly; definitely|✅
又|yòu|Adv|both... and...|➕
方便|fāngbiàn|Vs|convenient|👍
舒服|shūfu|Vs|comfortable|🛋️
大學路|Dàxué Lù|N|Daxue Road|🎓
天美飯店|Tiānměi Fàndiàn|N|Tianmei Hotel|🛎️
線|xiàn|N|line (M: 條)|🧵
藍|lán|Vs|blue|🔵
藍色|lánsè|N|blue color|🔵
機場|jīchǎng|N|airport|🛫
開車|kāichē|V-sep|to drive a car|🚙
司機|sījī|N|driver|🧑‍✈️
車站|chēzhàn|N|bus (or rail) station|🚉
飛機|fēijī|N|airplane; aircraft|✈️
架|jià|M|measure word for airplanes|
飛|fēi|Vi|to fly|🕊️
起飛|qǐfēi|Vp|to take off (an airplane)|🛫`;

const parse = (raw, lesson) =>
  raw.split("\n").map((line, i) => {
    const [zh, pinyin, pos, en, emoji] = line.split("|");
    const id = `${lesson}-${i + 1}`;
    return {
      id,
      n: i + 1,
      zh,
      pinyin,
      pos,
      en,
      emoji: emoji || null,
      image: WORD_IMAGES[id] || null,
      sentence: ALL_SENTENCES[id] || null,
      trace: zh.split("/")[0].replace(/[()（）]/g, ""),
    };
  });

export const LESSONS = {
  1: { id: "1", title: "新同學", subtitle: "The New Classmate", words: parse(L1, 1) },
  2: { id: "2", title: "你幾點去學校？", subtitle: "What Time Do You Go to School?", words: parse(L2, 2) },
  3: { id: "3", title: "買生日禮物", subtitle: "Buying Birthday Gifts", words: parse(L3, 3) },
  4: { id: "4", title: "你要咖啡還是茶？", subtitle: "Would You Like to Have Coffee or Tea?", words: parse(L4, 4) },
  5: { id: "5", title: "我的錢包在哪裡？", subtitle: "Where Is My Wallet?", words: parse(L5, 5) },
  6: { id: "6", title: "週末去打網球吧！", subtitle: "Let's Play Tennis This Weekend!", words: parse(L6, 6) },
  7: { id: "7", title: "怎麼到飯店去？", subtitle: "How Do We Get to the Hotel?", words: parse(L7, 7) },
  8: { id: "8", title: "這條裙子真好看", subtitle: "This Skirt Is Very Beautiful", words: parse(L8, 8) },
  9: { id: "9", title: "我的中文課", subtitle: "My Chinese Class", words: parse(L9, 9) },
  10: { id: "10", title: "最近感冒的人很多", subtitle: "Many People Got Colds Recently", words: parse(L10, 10) },
  11: { id: "11", title: "你們是怎麼認識的？", subtitle: "How Did You Meet Each Other?", words: parse(L11, 11) },
  12: { id: "12", title: "你想做什麼工作？", subtitle: "What Job Do You Want to Do?", words: parse(L12, 12) },
  13: { id: "13", title: "用手機上網", subtitle: "Get on the Internet with a Cell Phone", words: parse(L13, 13) },
  14: { id: "14", title: "跨年活動", subtitle: "New Year's Eve Celebration", words: parse(L14, 14) },
  15: { id: "15", title: "十二生肖", subtitle: "The Chinese Animal Zodiac", words: parse(L15, 15) },
};