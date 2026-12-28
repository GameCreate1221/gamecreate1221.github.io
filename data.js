/* =========================================
   app.js — 遊戲邏輯（存檔、拼字、扭蛋、成就、每日小島、排行榜）
   ========================================= */
(() => {
const STORAGE_KEY = "idol_drama_quiz_v4";
const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbz3qpSGkLk8fnUDV1sE6CtRKuDwpMF-KFQwlIJNGYda5LeSNl1wGK74ZcUlOQfOcJsu/exec";
const ANIME4_CLUE_PENALTY_SEC = 5;
const HINT_PENALTY_SEC = 10;
const SPECIAL_CODES = ["PET_UR_DRAGON", "PET_UR_PHOENIX", "CHAR_UR_19", "CHAR_UR_20", "PET_SSR_KITSUNE"];

const ALL_CATS = ["drama", "male", "female", "anime4", "hk_comedy", "hk_action", "tw_global"];
const MOVIE_CATS = ["hk_comedy", "hk_action", "tw_global"];

const CATEGORY_META = {
  drama:     { icon: "📺", name: "偶像劇名稱" },
  male:      { icon: "🕺", name: "主要男角色" },
  female:    { icon: "💃", name: "主要女角色" },
  anime4:    { icon: "🎬", name: "動畫四宮格猜猜王" },
  hk_comedy: { icon: "😂", name: "港片喜劇＆星爺神片" },
  hk_action: { icon: "🕶️", name: "港片警匪、江湖與武俠" },
  tw_global: { icon: "🍿", name: "經典台片與世界神作" }
};

// 完整 7 大分類題庫（共 296 題）
const QUESTION_BANK = {
  drama: [
    { emoji: "😈💋", answer: "惡作劇之吻", meta: "2005 經典偶像劇", explain: "惡作劇＋之吻，江直樹與袁湘琴的校園戀愛傳奇！" },
    { emoji: "🐸👑", answer: "王子變青蛙", meta: "2005 收視奇蹟", explain: "單均昊失憶變茼蒿，經典台劇霸總鼻祖。" },
    { emoji: "😈🏠❤️", answer: "惡魔在身邊", meta: "2005 青春校園", explain: "江猛與齊悅的經典校園純愛劇。" },
    { emoji: "🏫🥊1️⃣", answer: "終極一班", meta: "2005 奇幻校園", explain: "芭樂高中 KO 榜熱血傳說！" },
    { emoji: "😊🍝", answer: "微笑PASTA", meta: "2006 甜寵喜劇", explain: "烏龜妹成曉詩與大明星何群的義大利麵奇緣。" },
    { emoji: "🌸👦👧", answer: "花樣少年少女", meta: "2006 校園喜劇", explain: "盧瑞莃女扮男裝進入櫻開學院追左以泉。" },
    { emoji: "🔄❤️", answer: "轉角遇到愛", meta: "2007 浪漫喜劇", explain: "蚵仔煎少年秦朗與落難千金俞心蕾。" },
    { emoji: "🐑🌟", answer: "放羊的星星", meta: "2007 經典虐戀", explain: "仲天騏與夏之星的仲夏夜之星手鍊。" },
    { emoji: "👑👸", answer: "公主小妹", meta: "2007 夢幻喜劇", explain: "平民少女小麥一夜變成首富孫女。" },
    { emoji: "🎯❤️🫵", answer: "命中注定我愛你", meta: "2008 破紀錄神劇", explain: "便利貼女孩陳欣怡與紀存希的郵輪意外。" },
    { emoji: "⚔️🍳", answer: "翻滾吧蛋炒飯", meta: "2008 美食戀愛", explain: "米麒麟與關小舒的蛋炒飯美食故事。" },
    { emoji: "🏀🔥", answer: "籃球火", meta: "2008 浮誇熱血", explain: "亢龍有悔灌籃！東方翔與元大鷹的對決。" },
    { emoji: "🐶👑", answer: "敗犬女王", meta: "2009 姊弟戀經典", explain: "單無雙與小 8 歲的打工達人盧卡斯。" },
    { emoji: "🚌😊", answer: "下一站幸福", meta: "2009 催淚神劇", explain: "任光晞、梁慕橙與可愛的小樂！" },
    { emoji: "🌊🍰", answer: "海派甜心", meta: "2009 爆笑純愛", explain: "香菇頭林達浪與霸氣陳寶珠。" },
    { emoji: "🚓🖤🤍", answer: "痞子英雄", meta: "2009 警匪動作", explain: "吳英雄與陳在天的雙雄熱血辦案。" },
    { emoji: "💸👑", answer: "就想賴著妳", meta: "2010 律政愛情", explain: "冷面律師項羽平與開朗保母楊果。" },
    { emoji: "🫧☀️", answer: "泡沫之夏", meta: "2010 唯美虐戀", explain: "尹夏沫、歐辰與洛熙的三角戀。" },
    { emoji: "🦏👩", answer: "犀利人妻", meta: "2010 話題神劇", explain: "「可是瑞凡，我們回不去了！」經典台詞誕生。" },
    { emoji: "🍷❤️🫵", answer: "醉後決定愛上你", meta: "2011 契約婚姻", explain: "宋杰修與林曉如醉酒閃婚的爆笑日常。" },
    { emoji: "💰👧🏃", answer: "小資女孩向前衝", meta: "2011 職場喜劇", explain: "京師百貨沈杏仁與秦子奇的存錢愛情。" },
    { emoji: "🙅❤️🫵", answer: "我可能不會愛你", meta: "2011 金鐘大贏家", explain: "千年修得李大仁與程又青的初老故事。" },
    { emoji: "🔩👰", answer: "螺絲小姐要出嫁", meta: "2012 職場愛情", explain: "羅思儀與高丞寬的辦公室戀曲。" },
    { emoji: "❤️👦", answer: "兩個爸爸", meta: "2013 溫馨家庭", explain: "唐翔希與溫振華共同撫養可愛的溫蒂。" },
    { emoji: "🔙1️⃣9️⃣8️⃣9️⃣", answer: "1989一念間", meta: "2016 穿越懸疑", explain: "陳澈意外穿越回 1989 年遇見年輕媽媽。" },
    { emoji: "😈📏", answer: "惡魔的法則", meta: "2016 奇幻愛情", explain: "關於復仇與愛的宿命糾葛。" },
    { emoji: "👻🔮", answer: "通靈少女", meta: "2017 奇幻青春", explain: "高中女生謝雅真白天上學、晚上當仙姑。" },
    { emoji: "🌸👦", answer: "花甲男孩轉大人", meta: "2017 溫馨成長", explain: "鄭花甲回鄉守喪與一家人的笑淚故事。" },
    { emoji: "😈📏📏", answer: "我們與惡的距離", meta: "2019 社會寫實神劇", explain: "探討無差別殺人案後受害者、加害者與媒體。" },
    { emoji: "👥🙅❤️", answer: "我們不能是朋友", meta: "2019 都會情感", explain: "褚克桓與周惟惟的禁忌愛情拉扯。" },
    { emoji: "👧👵", answer: "俗女養成記", meta: "2019 台南溫馨喜劇", explain: "陳嘉玲 40 歲回台南重新找回自己的人生。" },
    { emoji: "💭👀🫵", answer: "想見你", meta: "2019 燒腦穿越神劇", explain: "聽伍佰〈Last Dance〉穿越時空找回彼此！" },
    { emoji: "👷‍♂️🏗️", answer: "做工的人", meta: "2020 寫實笑淚", explain: "鐵工兄弟阿祈與噗嚨共夥伴的發財夢。" },
    { emoji: "👩‍❤️‍👨🔥", answer: "我的婆婆怎麼那麼可愛", meta: "2020 國民家庭劇", explain: "彩香與小鷗拯救珍賀齋餅店的爆笑日常。" },
    { emoji: "🚒🔥", answer: "火神的眼淚", meta: "2021 職人寫實", explain: "同安分隊消防員出生入死的動人故事。" },
    { emoji: "🏮🌃", answer: "華燈初上", meta: "2021 復古懸疑", explain: "條通「光」酒店羅雨儂與蘇慶儀的紅鞋命案。" },
    { emoji: "🍵🥇", answer: "茶金", meta: "2021 時代商戰", explain: "1950 年代新竹北埔茶業商戰與張薏心。" },
    { emoji: "⚖️🌊", answer: "八尺門的辯護人", meta: "2023 律政神劇", explain: "公設辯護人佟寶駒追查海濱命案真相。" },
    { emoji: "🌊🏄‍♂️", answer: "人選之人造浪者", meta: "2023 政治幕僚", explain: "「我們不要就這樣算了，好不好？」震撼全台。" },
    { emoji: "👻🕵️", answer: "不良執念清除師", meta: "2023 奇幻喜劇", explain: "蒲一永用書法幫執念怪物完成心願。" },
    { emoji: "❤️✨", answer: "此時此刻", meta: "2023 都會愛情", explain: "疫情下十段不同視角的台北戀愛故事。" },
    { emoji: "🍽️❤️", answer: "有生之年", meta: "2023 家庭寫實", explain: "高嘉岳帶著遺憾回家，重新找回活著的溫度。" },
    { emoji: "📉😇👫", answer: "不夠善良的我們", meta: "2024 話題神作", explain: "簡慶芬與張怡靜橫跨十二年的量子糾纏。" },
    { emoji: "🎬👑", answer: "影后", meta: "2024 演藝圈寫實", explain: "周凡、薛亞之與史艾瑪揭開女演員的華麗與孤獨。" },
    { emoji: "🧠🔍", answer: "誰是被害者", meta: "2020 懸疑刑偵", explain: "亞斯伯格症鑑識官透過遺物尋找女兒下落。" },
    { emoji: "🌧️☀️", answer: "無神之地不下雨", meta: "2021 末日奇幻", explain: "雨之神與人類女孩在世界終結前的愛戀。" },
    { emoji: "✈️❤️", answer: "我可能不會愛你", meta: "2011 經典重溫", explain: "程又青與李大仁的機場經典時刻。" },
    { emoji: "🩺🏥", answer: "村裡來了個暴走女外科", meta: "2022 醫療喜劇", explain: "小劉醫師逃離大醫院來到偏鄉南南灣村。" },
    { emoji: "💍🎭", answer: "媽別鬧了", meta: "2022 瘋狂家庭", explain: "六十歲媽媽勇敢跨國追愛讓兩個女兒崩潰。" },
    { emoji: "🕯️🕵️", answer: "模仿犯", meta: "2023 懸疑犯罪", explain: "90 年代檢察官郭曉其對決操弄媒體的連續殺人犯。" }
  ],
  male: [
    { emoji: "1️⃣⚖️☀️", answer: "江直樹", meta: "《惡作劇之吻》(2005)", explain: "IQ 200 的全能高冷學霸男神！" },
    { emoji: "🐸💼", answer: "單均昊", meta: "《王子變青蛙》(2005)", explain: "Senwell 飯店集團霸道總經理。" },
    { emoji: "😈🏍️", answer: "江猛", meta: "《惡魔在身邊》(2005)", explain: "阿猛！表面壞壞其實超深情的校園惡魔。" },
    { emoji: "🔥🐉", answer: "汪大東", meta: "《終極一班》(2005)", explain: "KO.3 遇強則強的龍紋鏊老大！" },
    { emoji: "🎤🍝", answer: "何群", meta: "《微笑PASTA》(2006)", explain: "當紅偶像歌手，總愛逗烏龜妹成曉詩。" },
    { emoji: "🏃‍♂️🏅", answer: "左以泉", meta: "《花樣少年少女》(2006)", explain: "跳高天才少年，默默守護瑞莃的秘密。" },
    { emoji: "🎨🦪", answer: "秦朗", meta: "《轉角遇到愛》(2007)", explain: "會畫畫又會煎蚵仔煎的溫柔大男孩。" },
    { emoji: "🏎️💎", answer: "仲天騏", meta: "《放羊的星星》(2007)", explain: "珠寶集團二少爺兼賽車手！" },
    { emoji: "👔💍", answer: "紀存希", meta: "《命中注定我愛你》(2008)", explain: "魔法靈企業第九代單傳社長。" },
    { emoji: "🐻🏍️", answer: "盧卡斯", meta: "《敗犬女王》(2009)", explain: "暖男打工達人，深情守護單無雙。" },
    { emoji: "💼💡☀️", answer: "任光晞", meta: "《下一站幸福》(2009)", explain: "聖德集團少爺，失憶後成為冷酷律師。" },
    { emoji: "🍄🩷", answer: "林達浪", meta: "《海派甜心》(2009)", explain: "頂著香菇頭、愛跳粉紅頑皮豹舞的薛海！" },
    { emoji: "🔫🚓", answer: "吳英雄", meta: "《痞子英雄》(2009)", explain: "正義感爆棚的南區分局熱血刑警。" },
    { emoji: "☕🕶️", answer: "陳在天", meta: "《痞子英雄》(2009)", explain: "開跑車喝咖啡、其實心思細膩的痞子警探。" },
    { emoji: "⚖️👓", answer: "項羽平", meta: "《就想賴著妳》(2010)", explain: "嘴硬心軟的冷面離婚律師。" },
    { emoji: "💚🎀", answer: "歐辰", meta: "《泡沫之夏》(2010)", explain: "對綠蕾絲有執念的深情貴公子。" },
    { emoji: "💔👔", answer: "溫瑞凡", meta: "《犀利人妻》(2010)", explain: "「可是瑞凡，我們回不去了」本人！" },
    { emoji: "📐🏠", answer: "宋杰修", meta: "《醉後決定愛上你》(2011)", explain: "明星室內設計師，醉酒意外結婚。" },
    { emoji: "🛍️👔", answer: "秦子奇", meta: "《小資女孩向前衝》(2011)", explain: "隱瞞總經理兒子身分的京師百貨菜鳥。" },
    { emoji: "🧳🙌❤️", answer: "李大仁", meta: "《我可能不會愛你》(2011)", explain: "「千年修得李大仁」全台灣最經典暖男！" },
    { emoji: "🔩💼", answer: "高丞寬", meta: "《螺絲小姐要出嫁》(2012)", explain: "光強企業空降副總。" },
    { emoji: "👨‍👧⚖️", answer: "唐翔希", meta: "《兩個爸爸》(2013)", explain: "帥氣大律師兼溫蒂的「爹地」。" },
    { emoji: "⏳📈", answer: "陳澈", meta: "《1989一念間》(2016)", explain: "從 2016 穿越回 1989 的金融天才。" },
    { emoji: "🌸👦", answer: "鄭花甲", meta: "《花甲男孩轉大人》(2017)", explain: "大學延畢的魯蛇男孩，回鄉學會長大。" },
    { emoji: "⚖️👓", answer: "王赦", meta: "《我們與惡的距離》(2019)", explain: "堅持為加害者辯護、尋找真相的人權律師。" },
    { emoji: "🐷⚔️🏛️", answer: "褚克桓", meta: "《我們不能是朋友》(2019)", explain: "諧音「豬克桓」！王牌證券交易員。" },
    { emoji: "📼🛵", answer: "李子維", meta: "《想見你》(2019)", explain: "開朗深情、穿越時空只為再見黃雨萱。" },
    { emoji: "🏗️💭", answer: "林明祈", meta: "《做工的人》(2020)", explain: "滿腦子發財夢卻重情重義的鐵工阿祈。" },
    { emoji: "🚒🔥", answer: "邱漢成", meta: "《火神的眼淚》(2021)", explain: "在家庭與救火使命間掙扎的暖心學長。" },
    { emoji: "👮🔍", answer: "潘文成", meta: "《華燈初上》(2021)", explain: "抽絲剝繭追查「光」酒店命案的刑警成哥。" },
    { emoji: "🚢🍵", answer: "劉坤凱", meta: "《茶金》(2021)", explain: "戰俘出身、默默守護張薏心的 KK。" },
    { emoji: "⚖️🍺", answer: "佟寶駒", meta: "《八尺門的辯護人》(2023)", explain: "嘴賤心軟的阿美族公設辯護人「寶哥」。" },
    { emoji: "🖌️👻", answer: "蒲一永", meta: "《不良執念清除師》(2023)", explain: "用毛筆書法化解怪物執念的熱血少年。" },
    { emoji: "🌊🏠", answer: "高嘉岳", meta: "《有生之年》(2023)", explain: "一事無成返家卻帶來滿滿溫暖的大哥。" },
    { emoji: "💍😓", answer: "何瑞之", meta: "《不夠善良的我們》(2024)", explain: "夾在簡慶芬與張怡靜之間的關鍵男主角。" },
    { emoji: "📱❤️", answer: "于向立", meta: "《不夠善良的我們》(2024)", explain: "讓 Rebecca 心動卻又怕承諾的大男孩。" },
    { emoji: "🎥🧢", answer: "流氓", meta: "《影后》(2024)", explain: "飯店櫃檯暖男，真誠融化大明星周凡的心。" },
    { emoji: "🔬🧩", answer: "方毅任", meta: "《誰是被害者》(2020)", explain: "患有亞斯伯格症的天才鑑識官。" },
    { emoji: "☔⚡", answer: "雨之神", meta: "《無神之地不下雨》(2021)", explain: "Orad，只為謝天娣撐傘的深情神明。" },
    { emoji: "⚖️🎙️", answer: "郭曉其", meta: "《模仿犯》(2023)", explain: "誓死揪出連環殺手面具人的鐵血檢察官。" },
    { emoji: "🎂👨‍🍳", answer: "發貴", meta: "《我的婆婆怎麼那麼可愛》(2020)", explain: "珍賀齋超忠心憨厚的老實師傅。" },
    { emoji: "🏀🔥", answer: "元大鷹", meta: "《籃球火》(2008)", explain: "從鄉下走出的熱血籃球奇才。" },
    { emoji: "🩺👓", answer: "阿山", meta: "《村裡來了個暴走女外科》(2022)", explain: "純樸溫柔的池王爺乩身廚師。" },
    { emoji: "🎸😢", answer: "王詮勝", meta: "《想見你》(2019)", explain: "擁有溫柔微笑、背負秘密的深情男孩。" },
    { emoji: "🏥💔", answer: "莊浩洋", meta: "《我們與惡的距離》(2019)", explain: "承受巨大壓力的媒體與家庭角色。" },
    { emoji: "💍🤵", answer: "江瀚", meta: "《華燈初上》(2021)", explain: "讓兩位媽媽桑反目的才子編劇。" },
    { emoji: "👔😈", answer: "何予恩", meta: "《華燈初上》(2021)", explain: "對蘇媽媽痴情到偏執的大學生。" },
    { emoji: "🥋🏫", answer: "亞瑟王", meta: "《終極一班》(2005)", explain: "KO.3，愛唸莎士比亞名言的黑幫少爺。" },
    { emoji: "🎹🧊", answer: "丁小雨", meta: "《終極一班》(2005)", explain: "KO.4，耐打王兼黃金右拳沉默酷哥。" },
    { emoji: "🍳🔥", answer: "米麒麟", meta: "《翻滾吧蛋炒飯》(2008)", explain: "只會做超好吃蛋炒飯的熱血廚師。" }
  ],
  female: [
    { emoji: "💌😊", answer: "袁湘琴", meta: "《惡作劇之吻》(2005)", explain: "勇敢遞出情書、一路追愛到底的可愛女孩！" },
    { emoji: "🐸💰", answer: "葉天瑜", meta: "《王子變青蛙》(2005)", explain: "愛錢卻超重情義的觀美漁村女孩。" },
    { emoji: "😈💌", answer: "齊悅", meta: "《惡魔在身邊》(2005)", explain: "不小心把情書遞給阿猛的單純女孩。" },
    { emoji: "🐢🍝", answer: "成曉詩", meta: "《微笑PASTA》(2006)", explain: "戀情從沒超過三個月的樂觀烏龜妹。" },
    { emoji: "✂️🏃‍♀️", answer: "盧瑞莃", meta: "《花樣少年少女》(2006)", explain: "剪短頭髮女扮男裝進入男校追星。" },
    { emoji: "🎹🏠", answer: "俞心蕾", meta: "《轉角遇到愛》(2007)", explain: "從千金小姐學會獨立生活的堅強女孩。" },
    { emoji: "💎🌟", answer: "夏之星", meta: "《放羊的星星》(2007)", explain: "鬼靈精怪又善良的天才珠寶設計師。" },
    { emoji: "👑🍜", answer: "皇甫珊", meta: "《公主小妹》(2007)", explain: "食量超大、原本叫小麥的活潑女孩。" },
    { emoji: "📝👧", answer: "陳欣怡", meta: "《命中注定我愛你》(2008)", explain: "永遠替人著想的「便利貼女孩」。" },
    { emoji: "📰👠", answer: "單無雙", meta: "《敗犬女王》(2009)", explain: "33 歲工作超強卻渴望真愛的雜誌主編。" },
    { emoji: "🌉😍🍊", answer: "梁慕橙", meta: "《下一站幸福》(2009)", explain: "諧音「良慕橙」！溫柔堅韌的單親媽媽。" },
    { emoji: "👊🎀", answer: "陳寶珠", meta: "《海派甜心》(2009)", explain: "外剛內柔、超愛粉紅頑皮豹的寶珠姊。" },
    { emoji: "🍽️👧", answer: "陳琳", meta: "《痞子英雄》(2009)", explain: "三聯會千金，外冷內熱的酷女孩。" },
    { emoji: "🍎😊", answer: "楊果", meta: "《就想賴著妳》(2010)", explain: "樂觀開朗的保母，融化冷面律師。" },
    { emoji: "🫧🎤", answer: "尹夏沫", meta: "《泡沫之夏》(2010)", explain: "有著海藻般長髮的冷靜系明星女孩。" },
    { emoji: "🧺💪", answer: "謝安真", meta: "《犀利人妻》(2010)", explain: "從家庭主婦華麗蛻變成自信新女性！" },
    { emoji: "🍷💍", answer: "林曉如", meta: "《醉後決定愛上你》(2011)", explain: "飯店領班，醉酒閃婚展開新人生。" },
    { emoji: "⚓🌰", answer: "沈杏仁", meta: "《小資女孩向前衝》(2011)", explain: "諧音「沈杏仁」！省吃儉用存錢買房的小資女。" },
    { emoji: "👠📅", answer: "程又青", meta: "《我可能不會愛你》(2011)", explain: "高傲率直、面對初老症狀的鞋業區長！" },
    { emoji: "🔩👓", answer: "羅思儀", meta: "《螺絲小姐要出嫁》(2012)", explain: "默默撐起公司大小事的螺絲小姐。" },
    { emoji: "🌸🏫", answer: "葉真真", meta: "《1989一念間》(2016)", explain: "1989 年最單純善良的證券營業員。" },
    { emoji: "🔮🕯️", answer: "謝雅真", meta: "《通靈少女》(2017)", explain: "16 歲天生命帶靈異體質的宮廟仙姑。" },
    { emoji: "📺💔", answer: "宋喬安", meta: "《我們與惡的距離》(2019)", explain: "失去兒子後用工作武裝自己的新聞台副總監。" },
    { emoji: "📝⚖️", answer: "李大芝", meta: "《我們與惡的距離》(2019)", explain: "背負哥哥罪名、試圖重新生活的女孩。" },
    { emoji: "💼❤️", answer: "周惟惟", meta: "《我們不能是朋友》(2019)", explain: "按照人生計畫過日子卻遇見褚克桓。" },
    { emoji: "💃🏠", answer: "陳嘉玲", meta: "《俗女養成記》(2019)", explain: "沒房沒車沒老公，40 歲回台南找回快樂！" },
    { emoji: "📼🌧️", answer: "黃雨萱", meta: "《想見你》(2019)", explain: "深愛王詮勝、穿越進陳韻如身體的女孩。" },
    { emoji: "🌧️📓", answer: "陳韻如", meta: "《想見你》(2019)", explain: "內向敏感、渴望被理解的 1998 高中女生。" },
    { emoji: "🥮👵", answer: "林彩香", meta: "《我的婆婆怎麼那麼可愛》(2020)", explain: "珍賀齋超有戲的可愛婆婆！" },
    { emoji: "🍰👩", answer: "奚伊鷗", meta: "《我的婆婆怎麼那麼可愛》(2020)", explain: "鬼點子超多的「小鷗」，陪婆婆重振餅店。" },
    { emoji: "🚒👩", answer: "徐子伶", meta: "《火神的眼淚》(2021)", explain: "在陽剛消防隊中努力證明的熱血女隊員。" },
    { emoji: "🌹🏮", answer: "羅雨儂", meta: "《華燈初上》(2021)", explain: "「光」酒店豪爽講義氣的 Rose 媽媽！" },
    { emoji: "🍸🔪", answer: "蘇慶儀", meta: "《華燈初上》(2021)", explain: "表面溫柔優雅、內心深不可測的蘇媽媽。" },
    { emoji: "🍵👑", answer: "張薏心", meta: "《茶金》(2021)", explain: "日光茶業千金，扛起家族危機的商界女強人。" },
    { emoji: "🗣️📢", answer: "翁文方", meta: "《人選之人造浪者》(2023)", explain: "公正黨文宣部副主任，勇敢對抗職場不公。" },
    { emoji: "✂️🎉🌸", answer: "簡慶芬", meta: "《不夠善良的我們》(2024)", explain: "諧音「剪慶芬」！嫁給何瑞之卻仍羨慕情敵。" },
    { emoji: "👗☕", answer: "張怡靜", meta: "《不夠善良的我們》(2024)", explain: "獨立堅強的 Rebecca，令人心疼的都會女性。" },
    { emoji: "🎬🌟", answer: "周凡", meta: "《影后》(2024)", explain: "曾經紅極一時、住飯店擺爛的真性情影后。" },
    { emoji: "🎬💼", answer: "薛亞之", meta: "《影后》(2024)", explain: "退居幕後當製作人的昔日金鐘視后。" },
    { emoji: "🎭🔥", answer: "史艾瑪", meta: "《影后》(2024)", explain: "為了搶下女主角不擇手段的新人女演員。" },
    { emoji: "🩺🍺", answer: "劉梓旭", meta: "《村裡來了個暴走女外科》(2022)", explain: "愛吃愛喝、醫術超強的小劉醫師！" },
    { emoji: "☔👧", answer: "謝天娣", meta: "《無神之地不下雨》(2021)", explain: "與雨之神簽下命運牽絆的開朗導遊。" },
    { emoji: "🔍📸", answer: "徐海茵", meta: "《誰是被害者》(2020)", explain: "為了獨家不顧一切卻保有良知的記者。" },
    { emoji: "👩‍⚖️📁", answer: "林晉平", meta: "《八尺門的辯護人》(2023)", explain: "滿懷理想的菜鳥替代役與法界夥伴。" },
    { emoji: "🌊🇮🇩", answer: "莉娜", meta: "《八尺門的辯護人》(2023)", explain: "用溫柔翻譯為同鄉發聲的印尼籍看護。" },
    { emoji: "👮‍♀️🏍️", answer: "陳楮英", meta: "《不良執念清除師》(2023)", explain: "正義感十足的菜鳥女警，聯手蒲一永辦案。" },
    { emoji: "🎤💃", answer: "潘茵茵", meta: "《影后》(2024)", explain: "「不要叫我演媽媽！」傲嬌可愛的資深女神。" },
    { emoji: "👠😭", answer: "柯麗芬", meta: "《影后》(2024)", explain: "為了養家什麼八點檔都接的敬業好媽媽。" },
    { emoji: "🏠❤️", answer: "陳玫如", meta: "《媽別鬧了》(2022)", explain: "勇敢追愛讓全家雞飛狗跳的王玫玫。" },
    { emoji: "🍰💍", answer: "林真熙", meta: "《想見你》(2019)", explain: "串起跨越時空與命運的青春印記。" }
  ],
  anime4: [
    { clues: [{ emoji: "🧤" }, { emoji: "🏰" }, { emoji: "❄️" }, { emoji: "🎤" }], answer: "艾莎", meta: "公主王子", explain: "冰雪奇緣主角艾莎！" },
    { clues: [{ emoji: "🍫" }, { emoji: "🚪" }, { emoji: "☃️" }, { emoji: "🛷" }], answer: "安娜", meta: "公主王子", explain: "愛巧克力、搭雪橇找姊姊！" },
    { clues: [{ emoji: "🐿️" }, { emoji: "🍎" }, { emoji: "🪞" }, { emoji: "⛏️" }], answer: "白雪公主", meta: "公主王子", explain: "小動物、毒蘋果、魔鏡與七個小矮人！" },
    { clues: [{ emoji: "🧹" }, { emoji: "🕛" }, { emoji: "🎃" }, { emoji: "👠" }], answer: "灰姑娘", meta: "公主王子", explain: "掃地、午夜十二點、南瓜馬車與玻璃鞋！" },
    { clues: [{ emoji: "📚" }, { emoji: "🌹" }, { emoji: "🫖" }, { emoji: "🦁" }], answer: "貝兒", meta: "公主王子", explain: "美女與野獸的貝兒！" },
    { clues: [{ emoji: "🍴" }, { emoji: "🐠" }, { emoji: "🦞" }, { emoji: "🗣️" }], answer: "愛麗兒", meta: "公主王子", explain: "小美人魚愛麗兒！" },
    { clues: [{ emoji: "🐅" }, { emoji: "🕌" }, { emoji: "🪹" }, { emoji: "🏜️" }], answer: "茉莉公主", meta: "公主王子", explain: "阿拉丁的茉莉公主！" },
    { clues: [{ emoji: "🍳" }, { emoji: "🦎" }, { emoji: "🏮" }, { emoji: "👱‍♀️" }], answer: "樂佩", meta: "公主王子", explain: "魔髮奇緣樂佩！" },
    { clues: [{ emoji: "🦗" }, { emoji: "🐉" }, { emoji: "🐎" }, { emoji: "🪖" }], answer: "花木蘭", meta: "公主王子", explain: "代父從軍花木蘭！" },
    { clues: [{ emoji: "🧚" }, { emoji: "🧵" }, { emoji: "😴" }, { emoji: "💋" }], answer: "睡美人", meta: "公主王子", explain: "奧蘿拉公主！" },
    { clues: [{ emoji: "🐻" }, { emoji: "✨" }, { emoji: "🏹" }, { emoji: "👩‍🦰" }], answer: "梅莉達", meta: "公主王子", explain: "勇敢傳說梅莉達！" },
    { clues: [{ emoji: "🐒" }, { emoji: "🥖" }, { emoji: "🧶" }, { emoji: "🪔" }], answer: "阿拉丁", meta: "公主王子", explain: "神燈與飛毯！" },
    { clues: [{ emoji: "🥕" }, { emoji: "☀️" }, { emoji: "❄️" }, { emoji: "☃️" }], answer: "雪寶", meta: "公主王子", explain: "嚮往夏天的可愛雪人！" },
    { clues: [{ emoji: "🤬" }, { emoji: "⚓" }, { emoji: "🎀" }, { emoji: "🦆" }], answer: "唐老鴨", meta: "經典動畫", explain: "藍水手服大紅蝴蝶結白鴨！" },
    { clues: [{ emoji: "🎣" }, { emoji: "🤪" }, { emoji: "🧢" }, { emoji: "🐶" }], answer: "高飛", meta: "經典動畫", explain: "綠高帽長耳狗！" },
    { clues: [{ emoji: "👕" }, { emoji: "🍯" }, { emoji: "🐷" }, { emoji: "🐻" }], answer: "小熊維尼", meta: "經典動畫", explain: "最愛蜂蜜的黃色小熊！" },
    { clues: [{ emoji: "🔢" }, { emoji: "🎸" }, { emoji: "🌺" }, { emoji: "👽" }], answer: "史迪奇", meta: "經典動畫", explain: "626 號實驗品！" },
    { clues: [{ emoji: "🧒" }, { emoji: "🧚" }, { emoji: "🏝️" }, { emoji: "🪝" }], answer: "彼得潘", meta: "經典動畫", explain: "永遠長不大的男孩！" },
    { clues: [{ emoji: "🐳" }, { emoji: "🦗" }, { emoji: "🪵" }, { emoji: "🤥" }], answer: "皮諾丘", meta: "經典動畫", explain: "說謊鼻子變長的木偶！" },
    { clues: [{ emoji: "🐇" }, { emoji: "🍵" }, { emoji: "🐱" }, { emoji: "🕳️" }], answer: "愛麗絲", meta: "經典動畫", explain: "夢遊仙境愛麗絲！" },
    { clues: [{ emoji: "🦍" }, { emoji: "🌳" }, { emoji: "🌿" }, { emoji: "🧔" }], answer: "泰山", meta: "經典動畫", explain: "叢林之王泰山！" },
    { clues: [{ emoji: "🥕" }, { emoji: "🐰" }, { emoji: "🧾" }, { emoji: "👮" }], answer: "茱蒂", meta: "經典動畫", explain: "動物方城市兔子警官！" },
    { clues: [{ emoji: "🍦" }, { emoji: "👔" }, { emoji: "🦊" }, { emoji: "👮" }], answer: "尼克", meta: "經典動畫", explain: "動物方城市狐狸警官！" },
    { clues: [{ emoji: "🥾" }, { emoji: "🧸" }, { emoji: "🤠" }, { emoji: "📝" }], answer: "胡迪", meta: "皮克斯", explain: "玩具總動員牛仔警長！" },
    { clues: [{ emoji: "🤖" }, { emoji: "🇪🇸" }, { emoji: "🌌" }, { emoji: "👨‍🚀" }], answer: "巴斯光年", meta: "皮克斯", explain: "飛向宇宙，浩瀚無垠！" },
    { clues: [{ emoji: "🦾" }, { emoji: "🚀" }, { emoji: "👽" }, { emoji: "👁️" }], answer: "三眼怪", meta: "皮克斯", explain: "夾娃娃機裡的三眼外星人！" },
    { clues: [{ emoji: "🐱" }, { emoji: "⚡" }, { emoji: "🚪" }, { emoji: "👹" }], answer: "毛怪", meta: "皮克斯", explain: "怪獸電力公司薩利！" },
    { clues: [{ emoji: "🎤" }, { emoji: "🧢" }, { emoji: "👁️" }, { emoji: "🟢" }], answer: "大眼仔", meta: "皮克斯", explain: "怪獸電力公司麥克！" },
    { clues: [{ emoji: "🦷" }, { emoji: "🪸" }, { emoji: "🥅" }, { emoji: "🐠" }], answer: "尼莫", meta: "皮克斯", explain: "海底總動員小丑魚！" },
    { clues: [{ emoji: "🪳" }, { emoji: "🌱" }, { emoji: "🗑️" }, { emoji: "🤖" }], answer: "瓦力", meta: "皮克斯", explain: "壓縮垃圾老機器人！" },
    { clues: [{ emoji: "👓" }, { emoji: "🎾" }, { emoji: "🏠" }, { emoji: "🎈" }], answer: "卡爾爺爺", meta: "皮克斯", explain: "天外奇蹟飛天小屋！" },
    { clues: [{ emoji: "🗼" }, { emoji: "👱‍♀️" }, { emoji: "👨‍🍳" }, { emoji: "🐭" }], answer: "小米", meta: "皮克斯", explain: "料理鼠王大廚老鼠！" },
    { clues: [{ emoji: "📄" }, { emoji: "💪" }, { emoji: "⚡" }, { emoji: "🦸" }], answer: "超能先生", meta: "皮克斯", explain: "超人特攻隊爸爸！" },
    { clues: [{ emoji: "👑" }, { emoji: "🪞" }, { emoji: "🧪" }, { emoji: "🍎" }], answer: "壞皇后", meta: "反派人氣", explain: "白雪公主反派壞皇后！" },
    { clues: [{ emoji: "🐦‍⬛" }, { emoji: "🔥" }, { emoji: "🌿" }, { emoji: "😴" }], answer: "黑魔女", meta: "反派人氣", explain: "睡美人反派梅菲瑟！" },
    { clues: [{ emoji: "📜" }, { emoji: "🐍" }, { emoji: "🟣" }, { emoji: "🐙" }], answer: "烏蘇拉", meta: "反派人氣", explain: "小美人魚八爪章魚女巫！" },
    { clues: [{ emoji: "⏰" }, { emoji: "🐊" }, { emoji: "🪝" }, { emoji: "🏴‍☠️" }], answer: "虎克船長", meta: "反派人氣", explain: "怕滴答聲的鐵鉤海盜！" },
    { clues: [{ emoji: "🚬" }, { emoji: "🖤" }, { emoji: "🧥" }, { emoji: "🐶" }], answer: "庫伊拉", meta: "反派人氣", explain: "101 忠狗半黑半白髮！" },
    { clues: [{ emoji: "🍓" }, { emoji: "🦯" }, { emoji: "🚛" }, { emoji: "🧸" }], answer: "熊抱哥", meta: "反派人氣", explain: "玩具總動員 3 草莓味粉紅熊！" },
    { clues: [{ emoji: "📦" }, { emoji: "🎬" }, { emoji: "⚡" }, { emoji: "🐕" }], answer: "波特", meta: "經典動畫", explain: "雷霆戰狗波特！" },
    { clues: [{ emoji: "🐸" }, { emoji: "🧅" }, { emoji: "🫏" }, { emoji: "💚" }], answer: "史瑞克", meta: "經典動畫", explain: "住在沼澤的綠色怪物！" },
    { clues: [{ emoji: "🧇" }, { emoji: "🐉" }, { emoji: "🐸" }, { emoji: "🫏" }], answer: "驢子", meta: "經典動畫", explain: "史瑞克的超級話癆夥伴！" },
    { clues: [{ emoji: "🎩" }, { emoji: "🤺" }, { emoji: "👢" }, { emoji: "🐈" }], answer: "鞋貓", meta: "經典動畫", explain: "裝無辜大眼攻勢的鞋貓劍客！" },
    { clues: [{ emoji: "🏎️" }, { emoji: "⚡" }, { emoji: "🏁" }, { emoji: "🏆" }], answer: "閃電麥坤", meta: "皮克斯", explain: "95 號紅色賽車！" },
    { clues: [{ emoji: "🕹️" }, { emoji: "🧱" }, { emoji: "👊" }, { emoji: "🥇" }], answer: "無敵破壞王", meta: "經典動畫", explain: "街機遊戲反派破壞王！" },
    { clues: [{ emoji: "🍭" }, { emoji: "👸" }, { emoji: "📺" }, { emoji: "🏎️" }], answer: "雲霓路", meta: "經典動畫", explain: "糖果王國故障小公主！" }
  ],
  hk_comedy: [
    { quote: "「做人如果沒夢想，那跟鹹魚有什麼分別？」", answer: "少林足球", year: "2001", meta: "大力金剛腿（周星馳）", explain: "星爺最熱血的金句！激勵師兄弟們重新站上球場。" },
    { quote: "「一支穿雲箭，千軍萬馬來相見！」", answer: "功夫", year: "2004", meta: "琛哥／斧頭幫", explain: "豬籠城寨大戰前，斧頭幫拉響信號彈的經典名場面。" },
    { quote: "「只要用心，人人都是食神！」", answer: "食神", year: "1996", meta: "史蒂芬周（周星馳）", explain: "一碗黯然銷魂飯領悟出來的料理最高境界。" },
    { quote: "「我進來了，我又出去了，打我啊笨蛋！」", answer: "九品芝麻官", year: "1994", meta: "方唐鏡（吳啟華）", explain: "公堂之上反覆橫跳挑釁包龍星，結果真的被爆打一頓！" },
    { quote: "「別人笑我太瘋癲，我笑他人看不穿。」", answer: "唐伯虎點秋香", year: "1993", meta: "華安／唐伯虎（周星馳）", explain: "江南四大才子之首，為了追秋香潛入華府當下人 9527。" },
    { quote: "「曾經有一份真誠的愛情放在我面前，我沒有珍惜……」", answer: "齊天大聖東遊記", year: "1995", meta: "至尊寶（周星馳）", explain: "「如果非要在這份愛上加上一個期限，我希望是一萬年！」" },
    { quote: "「其實，我是一個演員。」", answer: "喜劇之王", year: "1999", meta: "尹天仇（周星馳）", explain: "就算只是死跑龍套的，對演戲依然懷抱最純粹的尊嚴。" },
    { quote: "「我不是針對你，我是說在座的各位，都是垃圾！」", answer: "破壞之王", year: "1994", meta: "斷水流大師兄（林國斌）", explain: "空手道部大師兄狂傲名言，成為全網最常用迷因圖之一！" },
    { quote: "「就算是一張衛生紙、一條內褲，都有它本身的用處。」", answer: "國產凌凌漆", year: "1994", meta: "凌凌漆（周星馳）", explain: "豬肉攤老闆變身特務，拿著太陽能手電筒與殺豬刀辦案。" },
    { quote: "「我對你的敬仰有如滔滔江水，連綿不絕！」", answer: "鹿鼎記", year: "1992", meta: "韋小寶（周星馳）", explain: "韋小寶拍陳近南馬屁的經典連珠炮！" },
    { quote: "「這不是普通的龍蝦，是義大利設計師 Sit Down Please 設計的！」", answer: "與龍共舞", year: "1991", meta: "十一姑（葉德嫻）", explain: "台灣電視台重播百遍的名場面，被大龍蝦夾住胸口硬凹成時尚！" },
    { quote: "「越爛的牌，越要用心打！人品好，牌品自然就好！」", answer: "嚦咕嚦咕新年財", year: "2002", meta: "德華（劉德華）", explain: "每年過年必重溫的麻將喜劇神作，每一句都是牌桌哲理。" },
    { quote: "「這裡是公海，殺了你也沒罪！」", answer: "賭神", year: "1989", meta: "陳金城（鮑漢琳）", explain: "結果被高進反將一軍，船其實還在領海範圍內！" },
    { quote: "「陳刀仔，用二十塊贏到三千七百萬！」", answer: "賭俠", year: "1990", meta: "陳刀仔（劉德華）", explain: "劉德華聯手周星馳阿星，賭片宇宙的黃金雙人組！" },
    { quote: "「琦夢！只要想到你，我的特異功能就會回來！」", answer: "賭聖", year: "1990", meta: "左頌星（周星馳）", explain: "搓牌變出黑桃 A，一舉奠定星爺無厘頭喜劇天王地位。" },
    { quote: "「這是一顆誠實豆沙包，吃了之後三十秒內只能講實話！」", answer: "整人專家", year: "1991", meta: "胡真／古晶（周星馳）", explain: "還有遙控電流香蕉、淫賤不能移等超鬧整人道具！" },
    { quote: "「大俠愛吃漢堡包，純正牛肉吃得飽！」", answer: "摩登如來神掌", year: "1990", meta: "天殘（元華）", explain: "「香港市民添口福，吃了就是乖寶寶！」台灣觀眾倒背如流的順口溜。" },
    { quote: "「巴黎鐵塔反轉再反轉！」", answer: "家有囍事", year: "1992", meta: "常歡（周星馳）", explain: "1992 賀歲喜劇巔峰，無定向喪心病狂間歇性全身機能失調症！" },
    { quote: "「官啊，我還沒上車呢！官場上最重要的就是這把保護傘！」", answer: "威龍闖天關", year: "1992", meta: "宋世傑（周星馳）", explain: "香港原名《審死官》，台灣超經典譯名《威龍闖天關》。" },
    { quote: "「香蕉你個芭樂！不要隨便欺負我們家兄弟！」", answer: "最佳損友", year: "1988", meta: "牛精帆（馮淬帆）", explain: "港片經典文明髒話「香蕉你個芭樂」的正式發源地！" },
    { quote: "「皇上，乞丐有多少不是由我決定，而是由您決定的！」", answer: "武狀元蘇乞兒", year: "1992", meta: "蘇燦（周星馳）", explain: "喜劇中藏著超深諷刺與父子情深。" },
    { quote: "「只要人暫時停止呼吸，殭屍就感應不到你了！」", answer: "暫時停止呼吸", year: "1985", meta: "九叔（林正英）", explain: "香港原名《殭屍先生》，台灣經典譯名《暫時停止呼吸》！" },
    { quote: "「捉鬼靠的不是桃木劍，而是保鮮膜、巧克力跟牛眼淚！」", answer: "回魂夜", year: "1995", meta: "Leon（周星馳）", explain: "星爺最經典的黑色幽默鬼片，戴著墨鏡致敬《終極追殺令》。" },
    { quote: "「為了找回我失散多年的真心人，我要練成眉來眼去劍！」", answer: "東成西就", year: "1993", meta: "群星賀歲", explain: "香腸嘴歐陽鋒笑翻幾代人的神級賀歲片！" },
    { quote: "「就算我們很窮，也要有骨氣！不偷不搶，做個有用的人！」", answer: "長江七號", year: "2008", meta: "周鐵（周星馳）", explain: "超萌外星狗七仔陪伴小狄與爸爸度過最溫暖的童年。" },
    { quote: "「這不是普通的牙膏，我現在是宇宙最強的黃色百變金剛！」", answer: "百變星君", year: "1995", meta: "李澤星（周星馳）", explain: "全身改造成超級人造人，連微波爐跟馬桶都能變身！" },
    { quote: "「你以為我在學校當臥底很輕鬆嗎？我連善良的槍都弄丟了！」", answer: "逃學威龍", year: "1991", meta: "周星星（周星馳）", explain: "飛虎隊王牌被貶去當高中生，考試還要靠達叔場外傳答案！" },
    { quote: "「如果地球上連一滴乾淨的水都沒有，掙再多錢也是死路一條！」", answer: "美人魚", year: "2016", meta: "珊珊／劉軒", explain: "「我們受過嚴格的專業訓練，無論多好笑都不會笑——除非忍不住。」" },
    { quote: "「別叫我情聖，我只是冰室裡最會做蛋撻的小夥計！」", answer: "行運一條龍", year: "1998", meta: "何金水（周星馳）", explain: "行運茶餐廳的熱鬧愛情喜劇。" },
    { quote: "「就算十世做乞丐、十世做惡人，我降龍羅漢都要渡化他們！」", answer: "濟公", year: "1993", meta: "濟公（周星馳）", explain: "笑中帶淚的奇幻喜劇，與九世野雞、九世乞丐打賭改命。" },
    { quote: "「我們兩個一個叫咖哩，一個叫辣椒，天生就是警界最佳拍檔！」", answer: "咖哩辣椒", year: "1990", meta: "張學友＆周星馳", explain: "兩位天王年輕時合作的爆笑警匪喜劇。" },
    { quote: "「你以為我瘦不下來嗎？為了他，我拼了命也要減肥！」", answer: "瘦身男女", year: "2001", meta: "Mini Mo（鄭秀文）", explain: "劉德華與鄭秀文扮成 300 磅大胖子，超甜又勵志。" },
    { quote: "「我不是光頭佬，我是神探金剛，專破跨國珠寶大案！」", answer: "最佳拍檔", year: "1982", meta: "金剛（許冠傑）", explain: "80 年代香港票房神話，特技與搞笑橋段風靡全台。" },
    { quote: "「我只是個愛幫忙女同學的繩子精靈，別再欺負朱秀才啦！」", answer: "開心鬼", year: "1984", meta: "朱秀才（黃百鳴）", explain: "清朝落榜書生附身麻繩，幫女學生對抗壞老師與流氓。" },
    { quote: "「別惹我生氣，我可是喝越醉、拳法越厲害的黃飛鴻！」", answer: "醉拳", year: "1978", meta: "黃飛鴻（成龍）", explain: "開創香港功夫喜劇黃金時代的經典之作。" },
    { quote: "「我天生神力，右手一拳就能把沙包打爆！」", answer: "新精武門", year: "1991", meta: "劉晶（周星馳）", explain: "霍師父與瀟灑哥聯手搞笑，靠電擊激發無限潛能！" },
    { quote: "「我這輩子最擅長把黑的說成白的，連死草都能算活！」", answer: "算死草", year: "1997", meta: "陳夢吉（周星馳）", explain: "廣東第一狀師陳夢吉在法庭上展開無厘頭大戰。" },
    { quote: "「我可是千王之王黃師虎，區區老千法拉利算什麼！」", answer: "千王之王", year: "1999", meta: "黃師虎（周星馳）", explain: "張家輝飾演臥底梁寬，拜師星爺對抗王晶飾演的大老千。" },
    { quote: "「我也有特異功能，我叫有喜，專門克制大陸來的賭聖！」", answer: "賭霸", year: "1991", meta: "有喜（鄭裕玲）", explain: "梅艷芳與鄭裕玲聯手主演的賭聖外傳爆笑喜劇！" },
    { quote: "「你以為這只是普通公寓？裡面住著全香港最奇葩的房客！」", answer: "七十二家房客", year: "1973", meta: "包租婆與房客們", explain: "香港經典市井喜劇代表，也是《功夫》豬籠城寨的致敬靈感！" }
  ],
  hk_action: [
    { quote: "「對不起，我是警察。」", answer: "無間道", year: "2002", meta: "陳永仁（梁朝偉）", explain: "天台對決史詩級名句！「誰知道呢？」更是畫龍點睛。" },
    { quote: "「我要打十個！」", answer: "葉問", year: "2008", meta: "葉問（甄子丹）", explain: "佛山道場一夫當關，詠春拳木人樁從此紅遍全球！" },
    { quote: "「我等了三年，就是要等一個機會！我失去的東西一定要拿回來！」", answer: "英雄本色", year: "1986", meta: "小馬哥（周潤發）", explain: "風衣墨鏡加雙槍，港片江湖兄弟情義的最高巔峰！" },
    { quote: "「銅鑼灣只有一個浩南，就是我陳浩南！」", answer: "古惑仔", year: "1996", meta: "陳浩南（鄭伊健）", explain: "人在江湖！陳浩南與山雞的熱血青春回憶。" },
    { quote: "「我話講完，誰贊成？誰反對？」", answer: "黑金", year: "1997", meta: "周朝先（梁家輝）", explain: "梁家輝演技封神名場面！同片還有「你開馬自達，難怪你塞車」。" },
    { quote: "「食屎啦你！」", answer: "旺角卡門", year: "1988", meta: "烏蠅（張學友）", explain: "張學友奪下金像獎最佳男配角，更誕生華語最強表情包！" },
    { quote: "「段坤我吃定了，耶穌也留不住他，我說的！」", answer: "掃毒", year: "2013", meta: "張子偉（張家輝）", explain: "「阿偉已經死了，你挑的嘛偶像！」港片近年最紅迷因神句。" },
    { quote: "「收手吧阿祖，外面全是警察！」", answer: "新警察故事", year: "2004", meta: "陳國榮（成龍）", explain: "吳彥祖飾演史上最帥反派阿祖，無數影迷心中的經典。" },
    { quote: "「出來混，遲早要還的！」", answer: "無間道2", year: "2003", meta: "倪永孝（吳鎮宇）", explain: "最儒雅卻也最狠辣的黑幫接班人，前傳神作金句！" },
    { quote: "「我讀書少，你不要騙我。」", answer: "精武門", year: "1972", meta: "陳真（李小龍）", explain: "李小龍踢碎「東亞病夫」匾額，震撼世界影壇的不朽經典。" },
    { quote: "「秋刀魚會過期，肉罐頭會過期，連保鮮紙都會過期……」", answer: "重慶森林", year: "1994", meta: "何志武（金城武）", explain: "王家衛最浪漫的都市獨白，5 月 1 號到期的鳳梨罐頭。" },
    { quote: "「如果多一張船票，你會不會跟我一起走？」", answer: "花樣年華", year: "2000", meta: "周慕雲（梁朝偉）", explain: "旗袍、昏黃走廊與克制深情，影史最美東方愛情經典。" },
    { quote: "「一九六零年四月十六號下午三點之前的一分鐘，你和我在一起。」", answer: "阿飛正傳", year: "1990", meta: "旭仔（張國榮）", explain: "「從現在開始，我們就是一分鐘的朋友。」無腳鳥傳說。" },
    { quote: "「黎耀輝，不如我們由頭來過。」", answer: "春光乍洩", year: "1997", meta: "何寶榮（張國榮）", explain: "遠赴阿根廷布宜諾斯艾利斯，追尋瀑布與破碎的愛。" },
    { quote: "「有人的地方就有恩怨，有恩怨就會有江湖，你怎麼退出？」", answer: "東方不敗", year: "1992", meta: "任我行／令狐沖", explain: "林青霞一襲紅衣水中飲酒，武俠電影永遠的天花板！" },
    { quote: "「世間所有的相遇，都是久別重逢。」", answer: "一代宗師", year: "2013", meta: "宮二（章子怡）", explain: "「念念不忘，必有迴響。」王家衛十年磨一劍的武林史詩。" },
    { quote: "「非常時期，用非常方法！香港是法治社會！」", answer: "寒戰", year: "2012", meta: "劉傑輝／李文彬", explain: "郭富城與梁家輝唇槍舌劍飆戲，繼《無間道》後最佳警匪片。" },
    { quote: "「這整個香港，一半歸我跛豪，一半歸你雷洛！」", answer: "追龍", year: "2017", meta: "伍世豪（甄子丹）", explain: "甄子丹與劉德華重現香港黑白兩道傳奇。" },
    { quote: "「到底是空虛可怕，還是毒品可怕？」", answer: "門徒", year: "2007", meta: "阿力（吳彥祖）", explain: "揭開金三角製毒內幕的寫實震撼之作。" },
    { quote: "「納投名狀，結兄弟誼，死生相托，吉凶相救！」", answer: "投名狀", year: "2007", meta: "龐青雲、趙二虎", explain: "李連杰、劉德華、金城武三大巨星飆戲。" },
    { quote: "「十里平湖霜滿天，寸寸青絲愁華年，只羨鴛鴦不羨仙。」", answer: "倩女幽魂", year: "1987", meta: "聶小倩（王祖賢）", explain: "王祖賢與張國榮絕美演繹，華語奇幻愛情無法超越的高峰。" },
    { quote: "「我喜歡花，難道你摘下來讓我聞？」", answer: "縱橫四海", year: "1991", meta: "阿海（周潤發）", explain: "周潤發、張國榮、鍾楚紅最瀟灑的俠盜三人組！" },
    { quote: "「海盜算什麼？我馬如龍從鐘樓跳下來都不怕！」", answer: "A計劃", year: "1983", meta: "馬如龍（成龍）", explain: "成龍真身從鐘樓直墜，香港動作影史最瘋狂特技之一！" },
    { quote: "「我堂堂民團總教頭，佛山無影腳專治各種敗類！」", answer: "黃飛鴻", year: "1991", meta: "黃飛鴻（李連杰）", explain: "《男兒當自強》配樂響起，長衫折扇一出場就帥翻全場！" },
    { quote: "「我只是想幫市民守住香港，哪怕從商場吊燈一路摔下來！」", answer: "警察故事", year: "1985", meta: "陳家駒（成龍）", explain: "成龍招牌動作系列開山之作，滑燈柱名留影史。" },
    { quote: "「如夢如幻月，若即若離花。十二少，謝謝你還記得我。」", answer: "胭脂扣", year: "1987", meta: "如花（梅艷芳）", explain: "梅艷芳封后神作，橫跨五十三年的深情等待。" },
    { quote: "「我選話事人，這根龍頭棍一定要在我手上！」", answer: "黑社會", year: "2005", meta: "阿樂（任達華）", explain: "杜琪峯最具張力的幫派權謀神作。" },
    { quote: "「你放心，城寨裡有我在，沒有人能隨便動你一根寒毛！」", answer: "九龍城寨", year: "2024", meta: "龍捲風（古天樂）", explain: "2024 港片奇蹟《九龍城寨之圍城》，熱血武打震撼全台！" },
    { quote: "「我沒有殺過一個好人，但你動了我的家人，就別想活著出去！」", answer: "殺破狼", year: "2005", meta: "馬軍（甄子丹）", explain: "甄子丹與吳京暗巷實戰，動作迷心中神級對決！" },
    { quote: "「我用生命保護生命，紅線還是藍線，我只有一次機會！」", answer: "拆彈專家", year: "2017", meta: "章在山（劉德華）", explain: "紅磡海底隧道驚險拆彈大戰！" }
  ],
  tw_global: [
    { quote: "「留下來，或者我跟你走。」", answer: "海角七號", year: "2008", meta: "阿嘉（范逸臣）", explain: "締造台灣 5.3 億票房奇蹟！恆春海邊最讓人心動的告白。" },
    { quote: "「雖然你又矮又笨，即使這樣，我還是很喜歡你。」", answer: "我的少女時代", year: "2015", meta: "徐太宇（王大陸）", explain: "「只有我們自己能決定自己的樣子！」青春神作。" },
    { quote: "「啥款！愛上了就不會放手，塗鴉合約寫好囉！」", answer: "當男人戀愛時", year: "2021", meta: "阿成（邱澤）", explain: "邱澤與許瑋甯定情神作，把台式浪子深情演到催淚爆表！" },
    { quote: "「有些事，一萬年也不會變。」", answer: "月老", year: "2021", meta: "阿綸（柯震東）", explain: "搭配韋禮安〈如果可以〉，牽紅線牽到全台灣影迷淚崩。" },
    { quote: "「我是為了你好！祝你長命百歲，萬年富貴！」", answer: "血觀音", year: "2017", meta: "棠夫人（惠英紅）", explain: "金馬獎最佳劇情片！「世上最可怕的是那無愛的未來。」" },
    { quote: "「火佛修一，心薩嘸哞……」", answer: "咒", year: "2022", meta: "李若男（蔡亘晏）", explain: "台灣影史最賣座邪教恐怖片，看完這八個字全身起雞皮疙瘩！" },
    { quote: "「我不是怕死，我是怕死了都沒人記得我陳桂林！」", answer: "周處除三害", year: "2023", meta: "陳桂林（阮經天）", explain: "2023 現象級台片！禮堂〈新造的人〉場面封神。" },
    { quote: "「如果文明是要我們卑躬屈膝，那我就讓你們看見野蠻的驕傲！」", answer: "賽德克巴萊", year: "2011", meta: "莫那・魯道", explain: "魏德聖耗時十二年打造的史詩鉅作。" },
    { quote: "「不要想著贏，要想著不能輸！」", answer: "KANO", year: "2014", meta: "近藤兵太郎教練", explain: "嘉義農林棒球隊前進甲子園，熱血沸騰的台灣棒球電影。" },
    { quote: "「我能遇見你，已經是很不可思議的事了，這是我最珍貴的秘密。」", answer: "不能說的秘密", year: "2007", meta: "葉湘倫＆路小雨", explain: "周杰倫自導自演的奇幻音樂愛情神作，鬥琴橋段至今無敵！" },
    { quote: "「想哭的時候就倒立，這樣眼淚就不會流下來了。」", answer: "翻滾吧阿信", year: "2011", meta: "阿信（彭于晏）", explain: "彭于晏體操逆襲神作！" },
    { quote: "「這個世界最公平的是太陽，二十四小時從不間斷。」", answer: "陽光普照", year: "2019", meta: "陳建豪與一家人", explain: "金馬最佳劇情片，溫暖而深刻。" },
    { quote: "「人類可以搭太空船到月球，卻沒辦法看穿每個人心裡的宇宙。」", answer: "大佛普拉斯", year: "2017", meta: "導演旁白（黃信堯）", explain: "黑白畫面對比彩色行車紀錄器的黑色幽默寓言。" },
    { quote: "「今天公祭，明天忘記！你在這條路上混，要對得起兄弟！」", answer: "角頭", year: "2015", meta: "台灣黑幫系列", explain: "最接地氣的台灣江湖電影宇宙！" },
    { quote: "「人生就像一盒巧克力，你永遠不知道下一顆會是什麼味道。」", answer: "阿甘正傳", year: "1994", meta: "湯姆漢克斯", explain: "奧斯卡經典神作，感動全球數十億人。" },
    { quote: "「你跳，我就跳。（You jump, I jump.）」", answer: "鐵達尼號", year: "1997", meta: "傑克＆蘿絲", explain: "船頭張開雙臂的浪漫畫面，影史最具代表性的愛情史詩。" },
    { quote: "「能力越大，責任越大。」", answer: "蜘蛛人", year: "2002", meta: "班叔叔", explain: "超級英雄電影最深入人心的一句話。" },
    { quote: "「我愛你三千遍。（I love you 3000.）」", answer: "復仇者聯盟", year: "2019", meta: "鋼鐵人", explain: "《終局之戰》彈指一揮，讓全球漫威粉絲哭成一片。" },
    { quote: "「不要溫順地走入那個良夜，怒斥光明的消逝。」", answer: "星際效應", year: "2014", meta: "布蘭德教授", explain: "諾蘭科幻神作，愛是唯一能穿越時間與空間維度的力量。" },
    { quote: "「為什麼那麼嚴肅？（Why so serious?）」", answer: "黑暗騎士", year: "2008", meta: "小丑（希斯萊傑）", explain: "影史最經典反派演繹，徹底顛覆超級英雄電影深度。" },
    { quote: "「我要開出一個他無法拒絕的條件。」", answer: "教父", year: "1972", meta: "維托・柯里昂", explain: "黑幫電影永遠的聖經！" },
    { quote: "「希望是件美好的事，也許是人間至善，而美好的事物永不消逝。」", answer: "刺激1995", year: "1994", meta: "安迪", explain: "IMDb 常年穩坐影史第一名，台灣經典譯名《刺激1995》！" },
    { quote: "「不能吃太胖喔，會被殺掉的！」", answer: "神隱少女", year: "2001", meta: "千尋", explain: "宮崎駿奧斯卡動畫神作，千尋勇敢救回變成豬的爸媽。" },
    { quote: "「無論你在世界的哪個角落，我一定會再去見你！」", answer: "你的名字", year: "2016", meta: "立花瀧＆宮水三葉", explain: "黃昏之時手心寫下「喜歡你」，新海誠現象級動畫神作。" },
    { quote: "「教練，我想打籃球！」", answer: "灌籃高手", year: "2022", meta: "三井壽", explain: "「現在放棄的話，比賽就結束了。」熱血青春永不褪色！" },
    { quote: "「我會回來的。（I'll be back.）」", answer: "魔鬼終結者", year: "1984", meta: "T-800（阿諾）", explain: "動作影史最具代表性的冷酷台詞！" },
    { quote: "「願原力與你同在。（May the Force be with you.）」", answer: "星際大戰", year: "1977", meta: "絕地武士", explain: "科幻電影史上最偉大的祝福語！" },
    { quote: "「生命自己會找到出路。」", answer: "侏羅紀公園", year: "1993", meta: "馬康姆博士", explain: "史匹柏恐龍奇觀神作！" },
    { quote: "「夢境感覺真實是因為我們身在其中，只有醒來才察覺異樣。」", answer: "全面啟動", year: "2010", meta: "柯布（李奧納多）", explain: "結尾那個旋轉不停的金屬陀螺，讓影迷爭論了十幾年！" },
    { quote: "「最完美的計畫就是沒有計畫！」", answer: "寄生上流", year: "2019", meta: "基澤一家", explain: "首部奪下奧斯卡最佳影片的韓片神作。" }
  ]
};

window.QUESTION_BANK = QUESTION_BANK;
window.DISTRACTOR_POOL = window.DISTRACTOR_POOL || {};

const COLLECTIBLES = [
  { code: "PET_R_BOBA",        type: "pet",  rarity: "R",   icon: "🧋", name: "點心珍奶獸" },
  { code: "PET_SR_REDPANDA",   type: "pet",  rarity: "SR",  icon: "🦊", name: "功夫紅熊貓" },
  { code: "PET_R_PENGUIN",     type: "pet",  rarity: "R",   icon: "🐧", name: "冰淇淋企鵝" },
  { code: "PET_SSR_SHIBA",     type: "pet",  rarity: "SSR", icon: "🐕", name: "柴犬武士" },
  { code: "PET_SR_NINJACAT",   type: "pet",  rarity: "SR",  icon: "🐈‍⬛", name: "忍者黑貓" },
  { code: "PET_UR_DRAGON",     type: "pet",  rarity: "UR",  icon: "🐉", name: "幼火龍戰士" },
  { code: "PET_SR_MECHABUNNY", type: "pet",  rarity: "SR",  icon: "🤖", name: "機甲兔兔" },
  { code: "PET_SR_PUNK",       type: "pet",  rarity: "SR",  icon: "🦔", name: "龐克刺蝟" },
  { code: "PET_R_FROG",        type: "pet",  rarity: "R",   icon: "🐸", name: "葉盾青蛙騎士" },
  { code: "PET_R_AXOLOTL",     type: "pet",  rarity: "R",   icon: "🦎", name: "巫師六角恐龍" },
  { code: "PET_SR_PIRATECAT",  type: "pet",  rarity: "SR",  icon: "🏴‍☠️", name: "海盜三花貓" },
  { code: "PET_R_BOXBEAR",     type: "pet",  rarity: "R",   icon: "🐻", name: "拳擊小熊" },
  { code: "PET_R_OWL",         type: "pet",  rarity: "R",   icon: "🦉", name: "神探貓頭鷹" },
  { code: "PET_SSR_KITSUNE",   type: "pet",  rarity: "SSR", icon: "⚡", name: "雷霆九尾狐" },
  { code: "PET_R_MONKEY",      type: "pet",  rarity: "R",   icon: "🐒", name: "蒸氣龐克小猴" },
  { code: "PET_SSR_WOLF",      type: "pet",  rarity: "SSR", icon: "🐺", name: "冰原藍狼" },
  { code: "PET_R_OTTER",       type: "pet",  rarity: "R",   icon: "🦦", name: "海盜小水獺" },
  { code: "PET_UR_PHOENIX",    type: "pet",  rarity: "UR",  icon: "🔥", name: "不死鳳凰雛鳥" },
  { code: "PET_SR_CYBERDOG",   type: "pet",  rarity: "SR",  icon: "🐶", name: "未來電子警犬" },
  { code: "PET_SSR_DEER",      type: "pet",  rarity: "SSR", icon: "🦌", name: "霜角冰鹿" },
  { code: "CHAR_R_1",          type: "card", rarity: "R",   icon: "🗡️", name: "紅衣劍客" },
  { code: "CHAR_R_2",          type: "card", rarity: "R",   icon: "🧋", name: "珍奶少女" },
  { code: "CHAR_R_3",          type: "card", rarity: "R",   icon: "🧙", name: "大魔導師" },
  { code: "CHAR_R_4",          type: "card", rarity: "R",   icon: "🎸", name: "搖滾樂手" },
  { code: "CHAR_R_5",          type: "card", rarity: "R",   icon: "🥷", name: "暗影忍者" },
  { code: "CHAR_R_6",          type: "card", rarity: "R",   icon: "🪄", name: "魔法少女" },
  { code: "CHAR_R_7",          type: "card", rarity: "R",   icon: "🎧", name: "賽博駭客" },
  { code: "CHAR_R_8",          type: "card", rarity: "R",   icon: "⚔️", name: "江湖劍客" },
  { code: "CHAR_SR_9",         type: "card", rarity: "SR",  icon: "👩‍🚀", name: "太空探險員" },
  { code: "CHAR_SR_10",        type: "card", rarity: "SR",  icon: "🥋", name: "少林武僧" },
  { code: "CHAR_SR_11",        type: "card", rarity: "SR",  icon: "🕵️", name: "風衣警探" },
  { code: "CHAR_SR_12",        type: "card", rarity: "SR",  icon: "🛡️", name: "勇者騎士" },
  { code: "CHAR_SR_13",        type: "card", rarity: "SR",  icon: "📜", name: "九品芝麻官" },
  { code: "CHAR_SR_14",        type: "card", rarity: "SR",  icon: "🕶️", name: "墨鏡總裁" },
  { code: "CHAR_SSR_15",       type: "card", rarity: "SSR", icon: "🪭", name: "復古港片叔" },
  { code: "CHAR_SSR_16",       type: "card", rarity: "SSR", icon: "🧭", name: "蒸氣探險家" },
  { code: "CHAR_SSR_17",       type: "card", rarity: "SSR", icon: "🎒", name: "熱血高中生" },
  { code: "CHAR_SSR_18",       type: "card", rarity: "SSR", icon: "🍳", name: "火焰食神" },
  { code: "CHAR_UR_19",        type: "card", rarity: "UR",  icon: "🃏", name: "賭神高進" },
  { code: "CHAR_UR_20",        type: "card", rarity: "UR",  icon: "🛹", name: "滑板少年" }
];

let toastTimer = null;
let currentGachaPool = "normal";
let currentColTab = "pet";
let islandDraft = null;
let islandPendingReward = null;

function isMovieCat(cat) { return MOVIE_CATS.includes(cat); }
function getCollectible(code) {
  const norm = String(code || "").trim().toUpperCase();
  return COLLECTIBLES.find(c => c.code.toUpperCase() === norm) || null;
}
function getAssetSrc(item) { return item ? `${item.type === "card" ? "chars" : "pets"}/${item.code}.png` : ""; }
function renderAssetVisual(item, size = 44) {
  if (!item) return "";
  return `<img src="${getAssetSrc(item)}" alt="${item.name}" class="pet-img" style="width:${size}px;height:${size}px;" onerror="this.style.display='none';this.nextElementSibling.style.display='inline';" /><span style="display:none;font-size:${Math.round(size * 0.6)}px;">${item.icon}</span>`;
}
function escapeHtml(s) {
  return String(s || "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function loadSave() {
  const def = {
    lastNickname: "台劇達人", boundUser: "", ticketsGeneral: 0, ticketsSpecial: 0,
    unlocks: [], equippedPet: "", equippedCard: "", claimedAch: [], islandPicks: {},
    progress: { drama: 0, male: 0, female: 0, anime4: 0, hk_comedy: 0, hk_action: 0, tw_global: 0 },
    bestRandom: {}, localLeaderboard: {}
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...def, ...JSON.parse(raw) } : def;
  } catch (e) { return def; }
}
const save = loadSave();
function persistSave() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(save)); } catch (e) {} }
function isUnlimitedUser() { return String(save.boundUser || "").trim().toLowerCase() === "josh611325"; }

// 雲端同步（Firebase Firestore）：一次存入抽獎券、成就、小島座標、收藏與進度
async function syncCloudData() {
  if (!save.boundUser || typeof firebase === "undefined" || !firebase.auth || !firebase.auth().currentUser) return;
  try {
    const uid = firebase.auth().currentUser.uid;
    await firebase.firestore().collection("users").doc(uid).set({
      username: save.boundUser,
      ticketsGeneral: Number(save.ticketsGeneral || 0),
      ticketsSpecial: Number(save.ticketsSpecial || 0),
      claimedAch: Array.isArray(save.claimedAch) ? save.claimedAch : [],
      islandPicks: save.islandPicks || {},
      unlocks: Array.isArray(save.unlocks) ? save.unlocks : [],
      equippedPet: save.equippedPet || "",
      equippedCard: save.equippedCard || "",
      progress: save.progress || {},
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  } catch (e) {}
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

const SoundFX = (() => {
  let ctx = null, enabled = true;
  function tone(freq, dur, type = "sine", vol = 0.09) {
    if (!enabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!ctx && AC) ctx = new AC();
      if (!ctx) return;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.value = freq; g.gain.value = vol;
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur);
    } catch (e) {}
  }
  return {
    toggle() { enabled = !enabled; return enabled; },
    click() { tone(540, 0.05, "triangle"); },
    correct() { tone(660, 0.12, "triangle"); },
    wrong() { tone(200, 0.14, "sawtooth"); }
  };
})();

const state = {
  pendingCat: "drama", category: "drama", playMode: "level",
  levelIndex: 0, randomDeck: [], randomIndex: 0, randomCorrect: 0,
  randomStartPerf: 0, randomPenaltySec: 0, randomElapsedSec: 0, randomTimerId: null,
  currentQuestion: null, slots: [], bankChars: [], anime4Revealed: 1, lockedInput: false, currentLbTab: "drama"
};

function getLiveRandomSec() {
  return Math.max(0.1, Math.round(((performance.now() - state.randomStartPerf) / 1000 + state.randomPenaltySec) * 10) / 10);
}

function renderMenu() {
  ALL_CATS.forEach(cat => {
    const total = QUESTION_BANK[cat].length;
    const done = Math.min(total, Number(save.progress[cat] || 0));
    const p = document.getElementById(`prog-${cat}`), m = document.getElementById(`meta-${cat}`), b = document.getElementById(`best-${cat}`);
    if (p) p.style.width = `${total ? Math.round((done / total) * 100) : 0}%`;
    if (m) m.textContent = `闖關：${done} / ${total}`;
    const best = save.bestRandom[cat];
    if (b) b.textContent = best ? `10題最佳：${best.score}/10 (${best.time}s)` : "10題最佳：尚未挑戰";
  });
  const unlim = isUnlimitedUser();
  document.getElementById("ticketGeneralTxt").textContent = `🎟️ 一般券：${unlim ? "∞" : (save.ticketsGeneral || 0)}`;
  document.getElementById("ticketSpecialTxt").textContent = `🌟 特殊券：${unlim ? "∞" : (save.ticketsSpecial || 0)}`;
  document.getElementById("menuColCount").textContent = `(${save.unlocks.length}/${COLLECTIBLES.length})`;
}

function showMenu() {
  clearInterval(state.randomTimerId);
  ["modeModal", "feedbackModal", "randomResultModal"].forEach(id => document.getElementById(id).classList.remove("active"));
  document.getElementById("gameScreen").classList.remove("active");
  document.getElementById("menuScreen").classList.add("active");
  renderMenu();
}

function openModeModal(cat) {
  state.pendingCat = cat;
  const meta = CATEGORY_META[cat], total = QUESTION_BANK[cat].length, done = Math.min(total, Number(save.progress[cat] || 0));
  document.getElementById("modeModalIcon").textContent = meta.icon;
  document.getElementById("modeModalTitle").textContent = meta.name;
  document.getElementById("modeModalDesc").textContent = `共 ${total} 題精選內容，選擇遊玩方式！`;
  document.getElementById("startLevelTitle").textContent = `📖 經典闖關模式（共 ${total} 關）`;
  document.getElementById("startLevelSub").textContent = `目前進度：第 ${Math.min(total, done + 1)} / ${total} 關`;
  document.getElementById("startRandomSub").textContent = cat === "anime4" ? "隨機抽 10 題計時衝刺（多翻格 +5s、提示 +10s）" : "隨機抽 10 題計時衝刺（提示一字 +10s）";
  document.getElementById("modeModal").classList.add("active");
}

function startPlay(mode) {
  clearInterval(state.randomTimerId);
  document.getElementById("modeModal").classList.remove("active");
  state.category = state.pendingCat;
  state.playMode = mode;
  const bank = QUESTION_BANK[state.category];
  if (mode === "level") {
    state.levelIndex = Number(save.progress[state.category] || 0) >= bank.length ? 0 : Number(save.progress[state.category] || 0);
    document.getElementById("randomTimerPill").classList.add("hidden");
  } else {
    state.randomDeck = shuffle(bank).slice(0, 10);
    state.randomIndex = 0; state.randomCorrect = 0; state.randomPenaltySec = 0;
    state.randomStartPerf = performance.now();
    document.getElementById("randomTimerPill").classList.remove("hidden");
    state.randomTimerId = setInterval(() => {
      state.randomElapsedSec = getLiveRandomSec();
      document.getElementById("randomTimerPill").textContent = `⏱️ ${state.randomElapsedSec.toFixed(1)}s`;
    }, 100);
  }
  document.getElementById("menuScreen").classList.remove("active");
  document.getElementById("gameScreen").classList.add("active");
  loadQuestion();
}

function loadQuestion() {
  const bank = QUESTION_BANK[state.category];
  const q = state.playMode === "random" ? state.randomDeck[state.randomIndex] : bank[state.levelIndex];
  if (!q) return showMenu();
  state.currentQuestion = q; state.lockedInput = false; state.anime4Revealed = 1;
  const meta = CATEGORY_META[state.category];
  const cur = (state.playMode === "random" ? state.randomIndex : state.levelIndex) + 1;
  const total = state.playMode === "random" ? state.randomDeck.length : bank.length;
  document.getElementById("gameProgressPill").textContent = state.playMode === "random" ? `⚡ 第 ${cur}/${total} 題` : `第 ${cur}/${total} 關`;

  document.getElementById("emojiClueBox").classList.toggle("hidden", state.category === "anime4" || isMovieCat(state.category));
  document.getElementById("anime4Panel").classList.toggle("hidden", state.category !== "anime4");
  document.getElementById("quoteClueBox").classList.toggle("hidden", !isMovieCat(state.category));

  if (state.category === "anime4") renderAnime4();
  else if (isMovieCat(state.category)) {
    document.getElementById("quoteCatTag").textContent = `${meta.icon} ${meta.name}`;
    document.getElementById("quoteYearTag").textContent = `📅 ${q.year || ""}`;
    document.getElementById("quoteDisplay").textContent = q.quote;
    document.getElementById("quoteSubText").textContent = `共 ${Array.from(q.answer).length} 個字`;
  } else {
    document.getElementById("clueTagText").textContent = `${meta.icon} ${meta.name}`;
    document.getElementById("emojiDisplay").textContent = q.emoji;
    document.getElementById("clueSubText").textContent = `${q.meta}（共 ${Array.from(q.answer).length} 字）`;
  }

  const target = Array.from(q.answer);
  const pool = shuffle(Array.from(new Set(Array.from(DISTRACTOR_POOL[state.category] || ""))).filter(c => !target.includes(c)));
  const count = Math.max(12, Math.min(18, Math.ceil((target.length + 7) / 6) * 6));
  state.slots = target.map(() => ({ char: "", bankIdx: -1, locked: false }));
  state.bankChars = shuffle([...target, ...pool.slice(0, Math.max(0, count - target.length))]).map(char => ({ char, used: false }));
  renderSlots(); renderBank();
}

function renderAnime4() {
  const q = state.currentQuestion;
  document.getElementById("anime4Title").textContent = `🎬 動畫四宮格（已翻開 ${state.anime4Revealed} / 4 格）`;
  document.getElementById("peekTileBtn").disabled = state.anime4Revealed >= 4;
  document.getElementById("anime4Grid").innerHTML = (q.clues || []).map((c, i) =>
    i < state.anime4Revealed
      ? `<div class="anime4-tile"><span class="tile-num">#${i + 1}</span>${c.emoji}</div>`
      : `<div class="anime4-tile locked" data-flip="${i}"><span class="tile-num">#${i + 1}</span>🔒</div>`
  ).join("");
  document.querySelectorAll("[data-flip]").forEach(el => el.onclick = unlockAnime4);
}

function unlockAnime4() {
  if (state.lockedInput || state.anime4Revealed >= 4) return;
  state.anime4Revealed++;
  if (state.playMode === "random") {
    state.randomPenaltySec += ANIME4_CLUE_PENALTY_SEC;
    showToast(`👀 已翻開第 ${state.anime4Revealed} 格（+${ANIME4_CLUE_PENALTY_SEC}s）`);
  }
  renderAnime4();
}

function renderSlots(cls = "") {
  const row = document.getElementById("slotsRow");
  row.innerHTML = state.slots.map((s, i) => `<button type="button" class="ans-slot ${s.locked ? "hinted" : s.char ? "filled" : ""} ${cls}" data-slot="${i}">${escapeHtml(s.char)}</button>`).join("");
  row.querySelectorAll("[data-slot]").forEach(b => b.onclick = () => {
    const s = state.slots[Number(b.dataset.slot)];
    if (state.lockedInput || !s || s.locked || !s.char) return;
    if (s.bankIdx >= 0) state.bankChars[s.bankIdx].used = false;
    s.char = ""; s.bankIdx = -1; renderSlots(); renderBank();
  });
}

function renderBank() {
  const grid = document.getElementById("bankGrid");
  grid.innerHTML = state.bankChars.map((b, i) => `<button type="button" class="char-btn" data-b="${i}" ${b.used ? "disabled" : ""}>${escapeHtml(b.char)}</button>`).join("");
  grid.querySelectorAll("[data-b]").forEach(btn => btn.onclick = () => {
    if (state.lockedInput) return;
    const item = state.bankChars[Number(btn.dataset.b)], idx = state.slots.findIndex(s => !s.char);
    if (!item || item.used || idx === -1) return;
    item.used = true; state.slots[idx] = { char: item.char, bankIdx: Number(btn.dataset.b), locked: false };
    SoundFX.click(); renderSlots(); renderBank(); checkAnswer();
  });
}

function checkAnswer() {
  if (state.slots.some(s => !s.char)) return;
  const guess = state.slots.map(s => s.char).join("");
  if (guess === state.currentQuestion.answer) {
    state.lockedInput = true; SoundFX.correct(); renderSlots("correct");
    if (state.playMode === "random") state.randomCorrect++;
    else if (state.levelIndex + 1 > (save.progress[state.category] || 0)) {
      save.progress[state.category] = state.levelIndex + 1; persistSave();
    }
    setTimeout(() => showFeedback(true), 220);
  } else {
    SoundFX.wrong(); renderSlots("wrong");
    setTimeout(() => { if (!state.lockedInput) renderSlots(); }, 400);
  }
}

function handleHintChar() {
  if (state.lockedInput || !state.currentQuestion) return;
  const ans = Array.from(state.currentQuestion.answer);
  const idx = state.slots.findIndex((s, i) => !s.locked && s.char !== ans[i]);
  if (idx === -1) return;
  const ch = ans[idx];
  if (state.slots[idx].bankIdx >= 0) state.bankChars[state.slots[idx].bankIdx].used = false;
  const bIdx = state.bankChars.findIndex(b => !b.used && b.char === ch);
  if (bIdx >= 0) state.bankChars[bIdx].used = true;
  state.slots[idx] = { char: ch, bankIdx: bIdx, locked: true };
  if (state.playMode === "random") {
    state.randomPenaltySec += HINT_PENALTY_SEC;
    showToast(`💡 已提示一字（總時間 +${HINT_PENALTY_SEC} 秒）`);
  }
  renderSlots(); renderBank(); checkAnswer();
}

function showFeedback(ok) {
  const q = state.currentQuestion;
  document.getElementById("fbEmoji").textContent = ok ? "🎉" : "💡";
  document.getElementById("fbStatusText").textContent = ok ? "答對啦！" : "已跳過此題";
  document.getElementById("fbAnswerText").textContent = q.answer;
  document.getElementById("fbMetaSub").textContent = q.meta || "";
  document.getElementById("fbExplainBox").textContent = q.explain || "";
  document.getElementById("feedbackModal").classList.add("active");
}

function proceedNext() {
  document.getElementById("feedbackModal").classList.remove("active");
  if (state.playMode === "random") {
    if (state.randomIndex + 1 >= state.randomDeck.length) showResult();
    else { state.randomIndex++; loadQuestion(); }
  } else {
    if (state.levelIndex + 1 >= QUESTION_BANK[state.category].length) showMenu();
    else { state.levelIndex++; loadQuestion(); }
  }
}

function showResult() {
  clearInterval(state.randomTimerId);
  state.randomElapsedSec = getLiveRandomSec();
  document.getElementById("rrCatLabel").textContent = `${CATEGORY_META[state.category].icon} ${CATEGORY_META[state.category].name}`;
  document.getElementById("rrScoreVal").textContent = `${state.randomCorrect}/10`;
  document.getElementById("rrTimeVal").textContent = `${state.randomElapsedSec.toFixed(1)}s`;
  document.getElementById("rrAccVal").textContent = `${state.randomCorrect * 10}%`;
  const sel = document.getElementById("rrCardSelect");
  const owned = COLLECTIBLES.filter(c => c.type === "card" && save.unlocks.includes(c.code));
  const fallbackCode = save.equippedCard || (owned[0] ? owned[0].code : "");
  sel.innerHTML = `<option value="">🚫 不放角色</option>` + owned.map(c => `<option value="${c.code}" ${fallbackCode === c.code ? "selected" : ""}>[${c.rarity}] ${c.name}</option>`).join("");
  document.getElementById("rrNickInput").value = save.lastNickname || "台劇達人";
  document.getElementById("rrSaveBtn").disabled = false;
  document.getElementById("randomResultModal").classList.add("active");
}

async function submitScore() {
  const name = (document.getElementById("rrNickInput").value.trim() || "台劇達人").slice(0, 12);
  const selVal = document.getElementById("rrCardSelect").value;
  const card = (selVal || save.equippedCard || "").trim();
  save.lastNickname = name; persistSave();
  document.getElementById("rrSaveBtn").disabled = true;
  try {
    await fetch(GAS_WEB_APP_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        category: state.category,
        name,
        score: Number(state.randomCorrect || 0),
        time: Number(Number(state.randomElapsedSec || 0).toFixed(1)),
        card
      })
    });
    showToast("🏆 已上傳全服排行榜！");
  } catch (e) { showToast("離線中，已先記錄本機"); }
}

async function loadLeaderboard() {
  const cat = state.currentLbTab;
  document.querySelectorAll(".lb-tab[data-lb]").forEach(b => b.classList.toggle("active", b.dataset.lb === cat));
  const wrap = document.getElementById("lbTableWrap");
  wrap.innerHTML = "<div style='padding:20px;'>載入中...</div>";
  try {
    const res = await fetch(`${GAS_WEB_APP_URL}?category=${encodeURIComponent(cat)}&_t=${Date.now()}`);
    const data = await res.json();
    const rows = data.top || [];
    if (!rows.length) { wrap.innerHTML = "<div style='padding:20px;'>尚無紀錄</div>"; return; }
    wrap.innerHTML = `<table class="lb-table"><thead><tr><th>名次</th><th>玩家</th><th>答對</th><th>耗時</th></tr></thead><tbody>` +
      rows.map((r, i) => {
        const rawCard = r.card || r.Card || "";
        const ci = rawCard ? getCollectible(String(rawCard)) : null;
        const player = ci
          ? `<div class="lb-player-cell"><img src="${getAssetSrc(ci)}" alt="${escapeHtml(ci.name)}" class="lb-char-img" onerror="this.style.display='none';" title="${escapeHtml(ci.name)}" /><span>${escapeHtml(r.name)}</span></div>`
          : `<div class="lb-player-cell"><span style="opacity:0.45;">—</span><span>${escapeHtml(r.name)}</span></div>`;
        return `<tr><td>#${i + 1}</td><td>${player}</td><td>${r.score}/10</td><td>${Number(r.time).toFixed(1)}s</td></tr>`;
      }).join("") + `</tbody></table>`;
  } catch (e) { wrap.innerHTML = "<div style='padding:20px;'>連線失敗</div>"; }
}

/* 扭蛋機 */
function updateGachaUI() {
  const unlim = isUnlimitedUser();
  document.getElementById("gachaTicketInfo").textContent = `一般券：${unlim ? "∞" : (save.ticketsGeneral || 0)}｜特殊券：${unlim ? "∞" : (save.ticketsSpecial || 0)}`;
  document.querySelectorAll("[data-gpool]").forEach(b => b.classList.toggle("active", b.dataset.gpool === currentGachaPool));
  document.getElementById("gachaRateTxt").textContent = currentGachaPool === "special" ? "🌟 特殊扭蛋池：精選 5 隻限定角色／寵物" : "機率：R 48% · SR 32% · SSR 15% · UR 5%";
}

function executeGacha(times) {
  const isSpecial = currentGachaPool === "special";
  const key = isSpecial ? "ticketsSpecial" : "ticketsGeneral";
  if (!isUnlimitedUser()) {
    if ((save[key] || 0) < times) return showToast(isSpecial ? "🌟 特殊券不足！" : "🎟️ 一般券不足！");
    save[key] -= times;
  }
  const pool = isSpecial ? COLLECTIBLES.filter(c => SPECIAL_CODES.includes(c.code)) : COLLECTIBLES.filter(c => !SPECIAL_CODES.includes(c.code));
  const out = [];
  for (let i = 0; i < times; i++) {
    let item;
    if (isSpecial) item = pool[Math.floor(Math.random() * pool.length)];
    else {
      const r = Math.random() * 100;
      const tier = r < 5 ? "UR" : r < 20 ? "SSR" : r < 52 ? "SR" : "R";
      const tp = pool.filter(c => c.rarity === tier);
      item = (tp.length ? tp : pool)[Math.floor(Math.random() * (tp.length || pool.length))];
    }
    const isNew = !save.unlocks.includes(item.code);
    if (isNew) save.unlocks.push(item.code);
    out.push({ item, isNew });
  }
  persistSave(); syncCloudData(); renderMenu(); updateGachaUI();
  document.getElementById("gachaStage").innerHTML = `<div class="gacha-results-grid">` + out.map(({ item, isNew }) =>
    `<div class="gacha-card"><span style="font-size:0.62rem;color:${isNew ? "#6EE7B7" : "#94A3B8"};">${isNew ? "NEW" : item.rarity}</span>${renderAssetVisual(item, 42)}<span style="font-size:0.72rem;font-weight:900;">${item.name}</span></div>`
  ).join("") + `</div>`;
}

/* 收藏櫃 */
function renderColGrid() {
  document.querySelectorAll("[data-coltab]").forEach(b => b.classList.toggle("active", b.dataset.coltab === currentColTab));
  document.getElementById("colProgressTxt").textContent = `已解鎖 ${save.unlocks.length} / ${COLLECTIBLES.length}`;
  const grid = document.getElementById("colGrid");
  grid.innerHTML = COLLECTIBLES.filter(c => c.type === currentColTab).map(item => {
    const owned = save.unlocks.includes(item.code);
    const eq = (currentColTab === "pet" && save.equippedPet === item.code) || (currentColTab === "card" && save.equippedCard === item.code);
    return `<div class="col-item ${owned ? "" : "locked"} ${eq ? "equipped" : ""}"><span style="font-size:0.62rem;color:#FDE68A;">${item.rarity}</span>${owned ? renderAssetVisual(item, 42) : "❓"}<span style="font-size:0.72rem;font-weight:900;">${owned ? item.name : "未解鎖"}</span><button type="button" class="peek-btn" data-eq="${item.code}" ${owned ? "" : "disabled"}>${eq ? "使用中" : owned ? "裝備" : "未獲得"}</button></div>`;
  }).join("");
  grid.querySelectorAll("[data-eq]").forEach(b => b.onclick = () => {
    const code = b.dataset.eq;
    if (currentColTab === "pet") save.equippedPet = save.equippedPet === code ? "" : code;
    else save.equippedCard = save.equippedCard === code ? "" : code;
    persistSave(); syncCloudData(); renderColGrid();
  });
}

/* 成就表 */
function renderAchModal() {
  const list = [
    ...ALL_CATS.map(cat => ({ id: `clear_${cat}`, title: `全破「${CATEGORY_META[cat].name}」`, done: (save.progress[cat] || 0) >= QUESTION_BANK[cat].length, reward: 2 })),
    { id: "col_10", title: "收集 10 件角色／寵物", done: save.unlocks.length >= 10, reward: 2 }
  ];
  const box = document.getElementById("achList");
  box.innerHTML = list.map(a => {
    const claimed = (save.claimedAch || []).includes(a.id);
    return `<div class="ach-item"><div><div style="font-size:0.8rem;font-weight:900;">${a.title}</div><div style="font-size:0.68rem;color:#FDE68A;">獎勵：一般券 ×${a.reward}</div></div><button type="button" class="peek-btn" data-ach="${a.id}" data-rew="${a.reward}" ${a.done && !claimed ? "" : "disabled"}>${claimed ? "已領取" : a.done ? "領取" : "未達成"}</button></div>`;
  }).join("");
  box.querySelectorAll("[data-ach]").forEach(b => b.onclick = () => {
    const id = b.dataset.ach, rew = Number(b.dataset.rew || 1);
    save.claimedAch = save.claimedAch || [];
    if (save.claimedAch.includes(id)) return;
    save.claimedAch.push(id); save.ticketsGeneral = (save.ticketsGeneral || 0) + rew;
    persistSave(); syncCloudData(); renderMenu(); renderAchModal(); showToast(`🎁 領取一般券 ×${rew}！`);
  });
}

/* 每日小島尋寶（22:00 開獎） */
function getTwDateParts() {
  const d = new Date(Date.now() + 8 * 3600 * 1000);
  return { dateKey: `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,"0")}-${String(d.getUTCDate()).padStart(2,"0")}`, hour: d.getUTCHours() };
}
function getTreasurePoint(dateKey) {
  let h = 2166136261;
  for (let i = 0; i < dateKey.length; i++) { h ^= dateKey.charCodeAt(i); h = Math.imul(h, 16777619); }
  return { x: 0.28 + ((Math.abs(h) % 1000) / 1000) * 0.44, y: 0.32 + ((Math.abs(Math.imul(h, 31)) % 1000) / 1000) * 0.38 };
}
function drawIsland(myPt, treasurePt) {
  const c = document.getElementById("islandCanvas"), cx = c.getContext("2d"), w = c.width, h = c.height;
  cx.clearRect(0, 0, w, h); cx.fillStyle = "#0C4A6E"; cx.fillRect(0, 0, w, h);
  cx.fillStyle = "#FDE68A"; cx.beginPath(); cx.ellipse(w*0.5, h*0.53, w*0.36, h*0.33, -0.06, 0, Math.PI*2); cx.fill();
  cx.fillStyle = "#10B981"; cx.beginPath(); cx.ellipse(w*0.5, h*0.53, w*0.30, h*0.27, -0.06, 0, Math.PI*2); cx.fill();
  if (treasurePt) {
    cx.strokeStyle = "rgba(250,204,21,0.85)"; cx.setLineDash([5,4]); cx.lineWidth = 2;
    cx.beginPath(); cx.arc(treasurePt.x*w, treasurePt.y*h, w*0.1, 0, Math.PI*2); cx.stroke(); cx.setLineDash([]);
    cx.fillStyle = "#FACC15"; cx.beginPath(); cx.arc(treasurePt.x*w, treasurePt.y*h, 8, 0, Math.PI*2); cx.fill();
  }
  if (myPt) {
    cx.fillStyle = "#EF4444"; cx.beginPath(); cx.arc(myPt.x*w, myPt.y*h, 7, 0, Math.PI*2); cx.fill();
    cx.strokeStyle = "#FFF"; cx.lineWidth = 2; cx.stroke();
  }
}

async function openIslandModal() {
  const { dateKey, hour } = getTwDateParts();
  const myPick = (save.islandPicks || {})[dateKey] || null;
  const revealed = hour >= 22;
  const treasure = revealed ? getTreasurePoint(dateKey) : null;
  const statusEl = document.getElementById("islandStatusTxt"), confirmBtn = document.getElementById("islandConfirmBtn"), claimBtn = document.getElementById("islandClaimBtn");
  islandDraft = null; islandPendingReward = null;
  confirmBtn.classList.toggle("hidden", Boolean(myPick) || revealed); confirmBtn.disabled = true; claimBtn.classList.add("hidden");
  drawIsland(myPick, treasure); document.getElementById("islandModal").classList.add("active");
  if (!myPick) { statusEl.textContent = revealed ? "今日已開獎，明天請早！" : "請點選小島任意一點插旗（每日限 1 次）"; return; }
  if (!revealed) { statusEl.textContent = `已插旗 (${Math.round(myPick.x*100)}, ${Math.round(myPick.y*100)})，等待 22:00 開獎！`; return; }

  const myDist = Math.hypot(myPick.x - treasure.x, myPick.y - treasure.y);
  let rank = 1;
  try {
    const res = await fetch(`${GAS_WEB_APP_URL}?app=island_pick&date=${encodeURIComponent(dateKey)}&_t=${Date.now()}`);
    const data = await res.json();
    if (data && Array.isArray(data.picks) && data.picks.length) {
      const sorted = data.picks.map(p => Math.hypot(Number(p.x) - treasure.x, Number(p.y) - treasure.y)).sort((a, b) => a - b);
      rank = sorted.filter(d => d < myDist).length + 1;
    }
  } catch (e) { rank = myDist <= 0.04 ? 1 : 2; }

  if (myPick.claimed) statusEl.textContent = `已開獎！距離 ${(myDist*100).toFixed(1)}%（第 ${rank} 名，已領取）`;
  else if (rank === 1) { islandPendingReward = "special"; statusEl.textContent = `👑 全服第 1 名！距離 ${(myDist*100).toFixed(1)}%`; claimBtn.textContent = "🌟 領取特殊券 ×1"; claimBtn.classList.remove("hidden"); }
  else if (myDist <= 0.1) { islandPendingReward = "general"; statusEl.textContent = `🎉 距離 ${(myDist*100).toFixed(1)}%（10% 內，第 ${rank} 名）`; claimBtn.textContent = "🎟️ 領取一般券 ×1"; claimBtn.classList.remove("hidden"); }
  else statusEl.textContent = `距離 ${(myDist*100).toFixed(1)}%（第 ${rank} 名），未進 10%`;
}

/* 事件綁定與初始化 */
window.onload = () => {
  // 分類卡片與模式選擇
  document.querySelectorAll(".cat-card[data-cat]").forEach(b => b.onclick = () => openModeModal(b.dataset.cat));
  document.getElementById("startLevelBtn").onclick = () => { SoundFX.click(); startPlay("level"); };
  document.getElementById("startRandomBtn").onclick = () => { SoundFX.click(); startPlay("random"); };
  document.getElementById("closeModeBtn").onclick = () => { SoundFX.click(); document.getElementById("modeModal").classList.remove("active"); };

  // 遊戲內控制按鈕
  document.getElementById("backMenuBtn").onclick = () => { SoundFX.click(); showMenu(); };
  document.getElementById("peekTileBtn").onclick = unlockAnime4;
  document.getElementById("hintCharBtn").onclick = handleHintChar;
  document.getElementById("clearSlotsBtn").onclick = () => {
    if (state.lockedInput) return;
    SoundFX.click();
    state.slots.forEach(s => {
      if (!s.locked && s.char) {
        if (s.bankIdx >= 0 && state.bankChars[s.bankIdx]) state.bankChars[s.bankIdx].used = false;
        s.char = ""; s.bankIdx = -1;
      }
    });
    renderSlots(); renderBank();
  };
  document.getElementById("skipBtn").onclick = () => {
    if (state.lockedInput) return;
    state.lockedInput = true; SoundFX.wrong(); showFeedback(false);
  };
  document.getElementById("fbNextBtn").onclick = () => { SoundFX.click(); proceedNext(); };

  // 10 題結算按鈕
  document.getElementById("rrSaveBtn").onclick = submitScore;
  document.getElementById("rrReplayBtn").onclick = () => { SoundFX.click(); state.pendingCat = state.category; startPlay("random"); };
  document.getElementById("rrHomeBtn").onclick = () => { SoundFX.click(); showMenu(); };

  // 全服排行榜
  document.getElementById("openLbBtn").onclick = () => {
    SoundFX.click();
    document.getElementById("lbModal").classList.add("active");
    loadLeaderboard();
  };
  document.getElementById("closeLbBtn").onclick = () => { SoundFX.click(); document.getElementById("lbModal").classList.remove("active"); };
  document.querySelectorAll(".lb-tab[data-lb]").forEach(b => b.onclick = () => {
    SoundFX.click();
    state.currentLbTab = b.dataset.lb;
    loadLeaderboard();
  });

  // 玩家投稿區
  document.getElementById("openSubmitBtn").onclick = () => {
    SoundFX.click();
    document.getElementById("submitModal").classList.add("active");
  };
  document.getElementById("closeSubmitBtn").onclick = () => { SoundFX.click(); document.getElementById("submitModal").classList.remove("active"); };
  document.getElementById("submitForm").onsubmit = async (e) => {
    e.preventDefault();
    const btn = document.getElementById("subSendBtn");
    btn.disabled = true; btn.textContent = "傳送中...";
    try {
      await fetch(GAS_WEB_APP_URL, {
        method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          app: "submit_question",
          category: document.getElementById("subCategory").value,
          clue: document.getElementById("subClue").value.trim(),
          answer: document.getElementById("subAnswer").value.trim(),
          note: document.getElementById("subNote").value.trim(),
          name: document.getElementById("subName").value.trim() || "匿名投稿人"
        })
      });
      document.getElementById("subClue").value = "";
      document.getElementById("subAnswer").value = "";
      document.getElementById("subNote").value = "";
      document.getElementById("submitModal").classList.remove("active");
      showToast("🎉 投稿已送出審核！");
    } catch (err) {
      showToast("❌ 投稿失敗，請稍後再試");
    } finally {
      btn.disabled = false;
      btn.textContent = "🚀 送出投稿";
    }
  };

  let logoutArmed = false;
  function refreshAccountModalButtons() {
    const logoutBtn = document.getElementById("accLogoutBtn");
    const bindBtn = document.getElementById("accBindBtn");
    if (!logoutBtn) return;
    logoutArmed = false;
    const isLoggedIn = Boolean(save.boundUser);
    logoutBtn.classList.toggle("hidden", !isLoggedIn);
    logoutBtn.textContent = "🚪 登出並清空本機資料";
    if (bindBtn) {
      bindBtn.textContent = isLoggedIn ? "🔒 已綁定" : "🔒 綁定儲存";
    }
  }

  const logoutBtn = document.getElementById("accLogoutBtn");

  document.getElementById("openAccountBtn").onclick = () => {
    document.getElementById("accUserInput").value = save.boundUser || "";
    document.getElementById("accPassInput").value = "";
    document.getElementById("accStatus").textContent = save.boundUser
      ? `☁️ 目前已登入帳號：${save.boundUser}`
      : "";
    refreshAccountModalButtons();
    document.getElementById("accountModal").classList.add("active");
  };
  document.getElementById("closeAccountBtn").onclick = () => document.getElementById("accountModal").classList.remove("active");

  if (logoutBtn) {
    logoutBtn.onclick = async () => {
      const statusEl = document.getElementById("accStatus");
      if (!logoutArmed) {
        logoutArmed = true;
        logoutBtn.textContent = "⚠️ 再點一次確認登出（將清空本機暫存）";
        statusEl.textContent = "雲端資料仍會安全保留，登出後本機收藏與抽獎券會歸零防重複註冊！";
        return;
      }
      SoundFX.click();
      try {
        if (typeof firebase !== "undefined" && firebase.auth && firebase.auth().currentUser) {
          await firebase.auth().signOut();
        }
      } catch (e) {}

      // 登出後清空本機所有道具、收藏、成就、小島紀錄與進度，防止重複註冊複製
      save.boundUser = "";
      save.ticketsGeneral = 0;
      save.ticketsSpecial = 0;
      save.unlocks = [];
      save.equippedPet = "";
      save.equippedCard = "";
      save.claimedAch = [];
      save.islandPicks = {};
      save.progress = { drama: 0, male: 0, female: 0, anime4: 0, hk_comedy: 0, hk_action: 0, tw_global: 0 };
      persistSave();

      document.getElementById("accUserInput").value = "";
      document.getElementById("accPassInput").value = "";
      refreshAccountModalButtons();
      renderMenu();
      statusEl.textContent = "✅ 已登出並清空本機暫存（雲端紀錄已安全保留）";
      showToast("🚪 已登出並清空本機資料");
    };
  }

  async function handleAccountAuth(mode) {
    const u = document.getElementById("accUserInput").value.trim();
    const p = document.getElementById("accPassInput").value;
    const statusEl = document.getElementById("accStatus");
    if (!/^[a-zA-Z0-9_]{4,16}$/.test(u)) {
      statusEl.textContent = "帳號需為 4～16 碼英文或數字";
      return;
    }
    if (p.length < 6) {
      statusEl.textContent = "密碼至少需要 6 碼";
      return;
    }

    if (typeof firebase === "undefined" || !firebase.apps || !firebase.apps.length) {
      statusEl.textContent = "❌ Firebase 尚未連線，無法驗證帳號密碼";
      return;
    }

    statusEl.textContent = mode === "bind" ? "綁定儲存中..." : "驗證讀取中...";
    try {
      const email = `${u.toLowerCase()}@quiz.local`;
      if (mode === "bind") {
        const cred = await firebase.auth().createUserWithEmailAndPassword(email, p);
        save.boundUser = u;
        persistSave();
        await syncCloudData();
        renderMenu();
        refreshAccountModalButtons();
        statusEl.textContent = `✅ 已綁定並儲存帳號：${u}`;
      } else {
        const cred = await firebase.auth().signInWithEmailAndPassword(email, p);
        const snap = await firebase.firestore().collection("users").doc(cred.user.uid).get();
        if (snap.exists) {
          const d = snap.data();
          save.boundUser = d.username || u;
          save.ticketsGeneral = Number(d.ticketsGeneral || 0);
          save.ticketsSpecial = Number(d.ticketsSpecial || 0);
          save.claimedAch = Array.isArray(d.claimedAch) ? d.claimedAch : [];
          save.islandPicks = d.islandPicks || {};
          save.unlocks = Array.isArray(d.unlocks) ? d.unlocks : [];
          save.equippedPet = d.equippedPet || "";
          save.equippedCard = d.equippedCard || "";
          if (d.progress) save.progress = { ...save.progress, ...d.progress };
        } else {
          save.boundUser = u;
        }
        persistSave();
        renderMenu();
        refreshAccountModalButtons();
        statusEl.textContent = `✅ 讀取成功！已還原帳號：${save.boundUser}`;
      }
    } catch (err) {
      const code = err && err.code ? String(err.code) : "";
      if (code === "auth/email-already-in-use") {
        statusEl.textContent = "❌ 此帳號已註冊過，請改按「📂 讀取帳號」登入";
      } else if (code === "auth/wrong-password" || code === "auth/invalid-credential") {
        statusEl.textContent = "❌ 帳號或密碼錯誤，請再確認一次";
      } else {
        statusEl.textContent = `❌ ${err.message || "帳號或密碼錯誤"}`;
      }
    }
  }

  document.getElementById("accBindBtn").onclick = () => handleAccountAuth("bind");
  document.getElementById("accLoadBtn").onclick = () => handleAccountAuth("load");

  // 扭蛋機、收藏櫃、成就表、每日小島事件綁定
  document.getElementById("openGachaBtn").onclick = () => { SoundFX.click(); updateGachaUI(); document.getElementById("gachaModal").classList.add("active"); };
  document.getElementById("closeGachaBtn").onclick = () => { SoundFX.click(); document.getElementById("gachaModal").classList.remove("active"); };
  document.querySelectorAll("[data-gpool]").forEach(b => b.onclick = () => { SoundFX.click(); currentGachaPool = b.dataset.gpool; updateGachaUI(); });
  document.getElementById("pull1Btn").onclick = () => executeGacha(1);
  document.getElementById("pull5Btn").onclick = () => executeGacha(5);

  document.getElementById("openColBtn").onclick = () => { SoundFX.click(); renderColGrid(); document.getElementById("colModal").classList.add("active"); };
  document.getElementById("closeColBtn").onclick = () => { SoundFX.click(); document.getElementById("colModal").classList.remove("active"); renderMenu(); };
  document.querySelectorAll("[data-coltab]").forEach(b => b.onclick = () => { SoundFX.click(); currentColTab = b.dataset.coltab; renderColGrid(); });

  document.getElementById("openAchBtn").onclick = () => { SoundFX.click(); renderAchModal(); document.getElementById("achModal").classList.add("active"); };
  document.getElementById("closeAchBtn").onclick = () => { SoundFX.click(); document.getElementById("achModal").classList.remove("active"); };

  document.getElementById("openIslandBtn").onclick = () => { SoundFX.click(); openIslandModal(); };
  document.getElementById("closeIslandBtn").onclick = () => { SoundFX.click(); document.getElementById("islandModal").classList.remove("active"); };
  document.getElementById("islandCanvas").addEventListener("pointerdown", e => {
    const { dateKey, hour } = getTwDateParts();
    if ((save.islandPicks && save.islandPicks[dateKey]) || hour >= 22) return;
    const r = e.currentTarget.getBoundingClientRect();
    islandDraft = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    document.getElementById("islandConfirmBtn").disabled = false;
    document.getElementById("islandStatusTxt").textContent = `已選座標 (${Math.round(islandDraft.x * 100)}, ${Math.round(islandDraft.y * 100)})，按下方確認！`;
    drawIsland(islandDraft, null);
  });
  document.getElementById("islandConfirmBtn").onclick = () => {
    if (!islandDraft) return;
    const { dateKey } = getTwDateParts();
    if (!save.islandPicks) save.islandPicks = {};
    save.islandPicks[dateKey] = { x: islandDraft.x, y: islandDraft.y, claimed: false };
    persistSave();
    syncCloudData();
    fetch(GAS_WEB_APP_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ app: "island_pick", date: dateKey, user: save.boundUser || save.lastNickname || "匿名", x: islandDraft.x, y: islandDraft.y })
    }).catch(() => {});
    showToast("📍 已插旗成功！晚上 22:00 開獎");
    openIslandModal();
  };
  document.getElementById("islandClaimBtn").onclick = () => {
    const { dateKey } = getTwDateParts();
    const pick = save.islandPicks && save.islandPicks[dateKey];
    if (!pick || pick.claimed) return;
    pick.claimed = true;
    if (islandPendingReward === "special") save.ticketsSpecial = (save.ticketsSpecial || 0) + 1;
    else if (islandPendingReward === "general") save.ticketsGeneral = (save.ticketsGeneral || 0) + 1;
    persistSave();
    syncCloudData();
    renderMenu();
    showToast(islandPendingReward === "special" ? "🌟 已領取特殊抽獎券 ×1！" : "🎟️ 已領取一般抽獎券 ×1！");
    openIslandModal();
  };

  document.querySelectorAll(".sound-toggle-btn").forEach(b => b.onclick = () => { const on = SoundFX.toggle(); document.querySelectorAll(".sound-toggle-btn").forEach(x => x.textContent = on ? "🔊" : "🔇"); });

  renderMenu();
  fetch(`${GAS_WEB_APP_URL}?app=visit&site=idol_quiz&add=1&_t=${Date.now()}`).then(r => r.json()).then(d => {
    if (d && d.visits) document.getElementById("visitCount").textContent = d.visits.toLocaleString("en-US");
  }).catch(() => {});
};
  })();
