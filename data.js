/* 主遊戲與九宮格猜藝人共用的題庫資料 */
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
    { quote: "「曾經有一份真誠的愛情放在我面前，我沒有珍惜……」", answer: "大話西遊", year: "1995", meta: "至尊寶（周星馳）", explain: "「如果非要在這份愛上加上一個期限，我希望是一萬年！」" },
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

window.CELEBRITY_GAME_DATA = {
  questions: [
      {
        answer: "周杰倫",
        desc: "華語樂壇天王，〈稻香〉、〈晴天〉陪伴無數人青春，也有自導自演電影與愛喝珍奶的招牌特色！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "電影《刺陵》" },
          { tag: "作品2", type: "work", cost: 120, text: "《不能說的秘密》" },
          { tag: "作品3", type: "work", cost: 180, text: "〈稻香〉〈晴天〉" },
          { tag: "口頭禪", type: "info", cost: 50, text: "哎喲不錯哦" },
          { tag: "興趣", type: "info", cost: 50, text: "超愛變魔術" },
          { tag: "飲料", type: "info", cost: 60, text: "珍珠奶茶重度" },
          { tag: "身分", type: "info", cost: 60, text: "台灣男歌手" },
          { tag: "特徵", type: "info", cost: 70, text: "愛戴毛帽鴨舌帽" },
          { tag: "稱號", type: "info", cost: 70, text: "亞洲流行天王" }
        ]
      },
      {
        answer: "蔡依林",
        desc: "台灣百變天后，從〈看我72變〉、〈舞孃〉一路唱跳封神，私下還是超強的翻糖蛋糕大師！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "電影《特務J》" },
          { tag: "作品2", type: "work", cost: 120, text: "〈說愛你〉" },
          { tag: "作品3", type: "work", cost: 180, text: "〈舞孃〉〈呸〉" },
          { tag: "副業", type: "info", cost: 60, text: "做翻糖蛋糕" },
          { tag: "萌寵", type: "info", cost: 50, text: "比熊犬屋虎" },
          { tag: "學歷", type: "info", cost: 50, text: "輔大英文系" },
          { tag: "外號", type: "info", cost: 70, text: "地才／呸姐" },
          { tag: "絕技", type: "info", cost: 60, text: "彩帶舞鋼管" },
          { tag: "身分", type: "info", cost: 50, text: "台灣唱跳天后" }
        ]
      },
      {
        answer: "許光漢",
        desc: "憑《想見你》爆紅全亞洲的國民男友，跨足《關於我和鬼變成家人的那件事》與日本電影！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《海吉拉》" },
          { tag: "作品2", type: "work", cost: 120, text: "《陽光普照》" },
          { tag: "作品3", type: "work", cost: 180, text: "《想見你》" },
          { tag: "暱稱", type: "info", cost: 60, text: "許太太很多" },
          { tag: "特徵", type: "info", cost: 50, text: "笑起來超陽光" },
          { tag: "身分", type: "info", cost: 50, text: "演員兼歌手" },
          { tag: "經典梗", type: "info", cost: 70, text: "不敢相信！" },
          { tag: "出生", type: "info", cost: 50, text: "1990 年天蠍" },
          { tag: "早期", type: "info", cost: 60, text: "植劇場出身" }
        ]
      },
      {
        answer: "林俊傑",
        desc: "新加坡金曲歌王，被譽為「行走的 CD」，代表作〈江南〉、〈不為誰而作的歌〉耳熟能詳！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《原來我不帥》" },
          { tag: "作品2", type: "work", cost: 120, text: "〈背對背擁抱〉" },
          { tag: "作品3", type: "work", cost: 180, text: "〈江南〉〈修煉愛情〉" },
          { tag: "稱號", type: "info", cost: 70, text: "行走的 CD" },
          { tag: "臉部特徵", type: "info", cost: 60, text: "招牌酒窩" },
          { tag: "國籍", type: "info", cost: 50, text: "新加坡華人" },
          { tag: "愛好", type: "info", cost: 50, text: "超愛打電競" },
          { tag: "髮型梗", type: "info", cost: 60, text: "鐵瀏海不亂" },
          { tag: "身分", type: "info", cost: 50, text: "金曲創作歌王" }
        ]
      },
      {
        answer: "周星馳",
        desc: "華語無厘頭喜劇之王，〈少林足球〉、〈功夫〉、〈九品芝麻官〉台詞台灣人倒背如流！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《望夫成龍》" },
          { tag: "作品2", type: "work", cost: 120, text: "《食神》" },
          { tag: "作品3", type: "work", cost: 180, text: "《功夫》《少林足球》" },
          { tag: "外號", type: "info", cost: 70, text: "星爺" },
          { tag: "地區", type: "info", cost: 50, text: "香港" },
          { tag: "特徵", type: "info", cost: 60, text: "滿頭銀白髮" },
          { tag: "黃金搭檔", type: "info", cost: 60, text: "常搭吳孟達" },
          { tag: "風格", type: "info", cost: 50, text: "無厘頭喜劇" },
          { tag: "身分", type: "info", cost: 50, text: "演員兼導演" }
        ]
      },
      {
        answer: "劉德華",
        desc: "香港四大天王之一，橫跨影歌視超過 40 年，被稱為演藝圈最敬業的「華仔」！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《老鼠愛上貓》" },
          { tag: "作品2", type: "work", cost: 120, text: "《嚦咕嚦咕新年財》" },
          { tag: "作品3", type: "work", cost: 180, text: "《無間道》〈忘情水〉" },
          { tag: "稱號", type: "info", cost: 70, text: "香港四大天王" },
          { tag: "外號", type: "info", cost: 60, text: "華仔" },
          { tag: "特長", type: "info", cost: 50, text: "超會寫書法" },
          { tag: "臉部特徵", type: "info", cost: 50, text: "帥氣鷹鉤鼻" },
          { tag: "名言", type: "info", cost: 60, text: "牌品好人品好" },
          { tag: "地區", type: "info", cost: 50, text: "香港男星" }
        ]
      },
      {
        answer: "王心凌",
        desc: "台灣甜心教主，以〈愛你〉、〈睫毛彎彎〉風靡全亞洲，重唱經典再度爆紅！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《桃花小妹》" },
          { tag: "作品2", type: "work", cost: 120, text: "《微笑PASTA》" },
          { tag: "作品3", type: "work", cost: 180, text: "〈愛你〉〈睫毛彎彎〉" },
          { tag: "稱號", type: "info", cost: 70, text: "甜心教主" },
          { tag: "粉絲", type: "info", cost: 60, text: "很多中年男粉" },
          { tag: "經典梗", type: "info", cost: 60, text: "左臉最好看" },
          { tag: "角色", type: "info", cost: 50, text: "演過烏龜妹" },
          { tag: "身分", type: "info", cost: 50, text: "台灣女歌手" },
          { tag: "學校", type: "info", cost: 50, text: "華岡藝校" }
        ]
      },
      {
        answer: "田馥甄",
        desc: "S.H.E 成員 Hebe，單飛後以〈小幸運〉、〈寂寞寂寞就好〉奪下金曲歌后！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《鬥牛要不要》" },
          { tag: "作品2", type: "work", cost: 120, text: "〈寂寞寂寞就好〉" },
          { tag: "作品3", type: "work", cost: 180, text: "〈小幸運〉" },
          { tag: "英文名", type: "info", cost: 70, text: "Hebe" },
          { tag: "團體", type: "info", cost: 60, text: "女團 S.H.E" },
          { tag: "嗜好", type: "info", cost: 50, text: "超愛爬山" },
          { tag: "出身", type: "info", cost: 50, text: "新竹客家人" },
          { tag: "個性", type: "info", cost: 50, text: "文青愛講冷笑話" },
          { tag: "榮譽", type: "info", cost: 60, text: "金曲歌后" }
        ]
      },
      {
        answer: "張惠妹",
        desc: "台灣原住民歌壇天后「阿妹」，〈三天三夜〉是全台灣小巨蛋與 KTV 的嗨歌神曲！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "音樂劇《杜蘭朵》" },
          { tag: "作品2", type: "work", cost: 120, text: "〈聽海〉〈姐妹〉" },
          { tag: "作品3", type: "work", cost: 180, text: "〈三天三夜〉" },
          { tag: "外號", type: "info", cost: 70, text: "阿妹／妹神" },
          { tag: "分身", type: "info", cost: 60, text: "阿密特" },
          { tag: "故鄉", type: "info", cost: 50, text: "台東卑南族" },
          { tag: "場地梗", type: "info", cost: 60, text: "小巨蛋怕跳" },
          { tag: "節目", type: "info", cost: 50, text: "五燈獎五度五關" },
          { tag: "榮譽", type: "info", cost: 50, text: "多屆金曲歌后" }
        ]
      },
      {
        answer: "蕭敬騰",
        desc: "從《超級星光大道》踢館一戰成名的「老蕭」，走到哪下雨到哪的雨神傳說超有名！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《大宅們》" },
          { tag: "作品2", type: "work", cost: 120, text: "〈阿飛的小蝴蝶〉" },
          { tag: "作品3", type: "work", cost: 180, text: "〈王妃〉" },
          { tag: "超能力", type: "info", cost: 70, text: "雨神同行" },
          { tag: "節目", type: "info", cost: 60, text: "星光大道踢館" },
          { tag: "早期", type: "info", cost: 50, text: "省話一哥" },
          { tag: "樂團", type: "info", cost: 50, text: "獅子合唱團" },
          { tag: "愛心", type: "info", cost: 50, text: "養超多貓狗" },
          { tag: "外號", type: "info", cost: 60, text: "老蕭" }
        ]
      },
      {
        answer: "彭于晏",
        desc: "每拍一部片就練成一項新技能的自律男神，從體操、拳擊到單車樣樣精通！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《六號出口》" },
          { tag: "作品2", type: "work", cost: 120, text: "《激戰》" },
          { tag: "作品3", type: "work", cost: 180, text: "《翻滾吧！阿信》" },
          { tag: "體態", type: "info", cost: 60, text: "超狂腹肌體脂低" },
          { tag: "特色", type: "info", cost: 50, text: "拍戲順便考證照" },
          { tag: "萌梗", type: "info", cost: 50, text: "長下巴很可愛" },
          { tag: "早期", type: "info", cost: 60, text: "《愛情白皮書》" },
          { tag: "身分", type: "info", cost: 50, text: "台灣電影男神" },
          { tag: "成長", type: "info", cost: 50, text: "小時候小胖弟" }
        ]
      },
      {
        answer: "阮經天",
        desc: "金馬影帝，憑《命中注定我愛你》紅遍全台，2023 年更以《周處除三害》再創巔峰！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《愛到底》" },
          { tag: "作品2", type: "work", cost: 120, text: "《艋舺》" },
          { tag: "作品3", type: "work", cost: 180, text: "《周處除三害》" },
          { tag: "外號", type: "info", cost: 60, text: "小天" },
          { tag: "名角色", type: "info", cost: 70, text: "陳桂林／紀存希" },
          { tag: "出身", type: "info", cost: 50, text: "泳隊選手轉模特" },
          { tag: "故鄉", type: "info", cost: 50, text: "台中眷村長大" },
          { tag: "榮譽", type: "info", cost: 60, text: "金馬影帝" },
          { tag: "名場面", type: "info", cost: 50, text: "吃便當超經典" }
        ]
      },
      {
        answer: "林依晨",
        desc: "台灣偶像劇女王「零負評女神」，以《惡作劇之吻》與《我可能不會愛你》兩度封后！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《東方茱麗葉》" },
          { tag: "作品2", type: "work", cost: 120, text: "《我可能不會愛你》" },
          { tag: "作品3", type: "work", cost: 180, text: "《惡作劇之吻》" },
          { tag: "稱號", type: "info", cost: 70, text: "零負評女神" },
          { tag: "名角色", type: "info", cost: 60, text: "湘琴／程又青" },
          { tag: "學歷", type: "info", cost: 50, text: "政大韓文系" },
          { tag: "榮譽", type: "info", cost: 60, text: "兩屆金鐘視后" },
          { tag: "特徵", type: "info", cost: 50, text: "可愛娃娃臉" },
          { tag: "經典", type: "info", cost: 50, text: "出道比賽第一名" }
        ]
      },
      {
        answer: "梁朝偉",
        desc: "影帝中的影帝，一雙會說話的電眼稱霸坎城、金馬與金像獎，戲外卻是超級社恐！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《俠客行》" },
          { tag: "作品2", type: "work", cost: 120, text: "《花樣年華》" },
          { tag: "作品3", type: "work", cost: 180, text: "《無間道》" },
          { tag: "反差萌", type: "info", cost: 60, text: "去倫敦餵鴿子" },
          { tag: "個性", type: "info", cost: 50, text: "超級社恐 I 人" },
          { tag: "特徵", type: "info", cost: 70, text: "超會放電的眼睛" },
          { tag: "另一半", type: "info", cost: 60, text: "老婆劉嘉玲" },
          { tag: "地區", type: "info", cost: 50, text: "香港影帝" },
          { tag: "榮譽", type: "info", cost: 50, text: "坎城最佳男演員" }
        ]
      },
      {
        answer: "吳宗憲",
        desc: "台灣綜藝天王「憲哥」，語速飛快反應神速，經典口頭禪「嘿嘿！」台灣無人不知！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《神探兩個半》" },
          { tag: "作品2", type: "work", cost: 120, text: "《我猜》" },
          { tag: "作品3", type: "work", cost: 180, text: "《綜藝玩很大》" },
          { tag: "口頭禪", type: "info", cost: 70, text: "嘿嘿！見鬼啦" },
          { tag: "稱號", type: "info", cost: 60, text: "本土天王／憲哥" },
          { tag: "身分", type: "info", cost: 50, text: "主持人兼歌手" },
          { tag: "故鄉", type: "info", cost: 50, text: "台南人" },
          { tag: "金曲", type: "info", cost: 50, text: "唱過〈屋頂〉" },
          { tag: "家庭", type: "info", cost: 60, text: "女兒是 Sandy" }
        ]
      },
      {
        answer: "小S",
        desc: "犀利幽默的綜藝天后徐熙娣，主持《康熙來了》成為台灣一整代人的配飯神節目！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《吃吃的愛》" },
          { tag: "作品2", type: "work", cost: 120, text: "《小姐不熙娣》" },
          { tag: "作品3", type: "work", cost: 180, text: "《康熙來了》" },
          { tag: "搭檔", type: "info", cost: 60, text: "蔡康永" },
          { tag: "風格", type: "info", cost: 50, text: "愛吐槽帥哥" },
          { tag: "舊團", type: "info", cost: 60, text: "ASOS 成員" },
          { tag: "嗜好", type: "info", cost: 50, text: "小酌配跳舞" },
          { tag: "特色", type: "info", cost: 50, text: "表情包製造機" },
          { tag: "英文", type: "info", cost: 70, text: "Elephant Dee" }
        ]
      },
      {
        answer: "王嘉爾",
        desc: "出身香港前擊劍國手，以韓團 GOT7 出道，綜藝感爆表又帥氣的國際人氣歌手！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《拜託了冰箱》" },
          { tag: "作品2", type: "work", cost: 120, text: "〈Papillon〉" },
          { tag: "作品3", type: "work", cost: 180, text: "〈100 Ways〉" },
          { tag: "前職業", type: "info", cost: 70, text: "擊劍選手" },
          { tag: "團體", type: "info", cost: 60, text: "GOT7 出身" },
          { tag: "語言", type: "info", cost: 50, text: "會講四種語言" },
          { tag: "地區", type: "info", cost: 50, text: "香港出身" },
          { tag: "個性", type: "info", cost: 50, text: "真誠搞笑" },
          { tag: "潮牌", type: "info", cost: 60, text: "TEAM WANG" }
        ]
      },
      {
        answer: "鄧紫棋",
        desc: "香港鐵肺小天后 G.E.M.，〈光年之外〉、〈泡沫〉紅遍全球，高音穿透力驚人！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "〈睡公主〉" },
          { tag: "作品2", type: "work", cost: 120, text: "〈泡沫〉" },
          { tag: "作品3", type: "work", cost: 180, text: "〈光年之外〉" },
          { tag: "英文縮寫", type: "info", cost: 70, text: "G.E.M." },
          { tag: "稱號", type: "info", cost: 60, text: "鐵肺小天后" },
          { tag: "絕技", type: "info", cost: 50, text: "超像金魚嘴" },
          { tag: "地區", type: "info", cost: 50, text: "香港女歌手" },
          { tag: "爆紅", type: "info", cost: 50, text: "我是歌手第二季" },
          { tag: "特色", type: "info", cost: 60, text: "超強創作力" }
        ]
      },
      {
        answer: "羅志祥",
        desc: "舞技超群的「亞洲舞王」，在《海派甜心》與《娛樂百分百》創造超多經典笑梗！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《鬥魚 2》" },
          { tag: "作品2", type: "work", cost: 120, text: "《海派甜心》" },
          { tag: "作品3", type: "work", cost: 180, text: "《娛樂百分百》" },
          { tag: "外號", type: "info", cost: 70, text: "小豬" },
          { tag: "稱號", type: "info", cost: 60, text: "亞洲舞王" },
          { tag: "分身", type: "info", cost: 60, text: "朱碧石" },
          { tag: "角色", type: "info", cost: 50, text: "香菇頭林達浪" },
          { tag: "故鄉", type: "info", cost: 50, text: "基隆人" },
          { tag: "特長", type: "info", cost: 50, text: "模仿功力超強" }
        ]
      },
      {
        answer: "陳漢典",
        desc: "台灣最強綠葉主持人與模仿天王，從《全民大悶鍋》一路走到《康熙來了》固定班底！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《愛的麵包魂》" },
          { tag: "作品2", type: "work", cost: 120, text: "《綜藝大熱門》" },
          { tag: "作品3", type: "work", cost: 180, text: "《康熙來了》" },
          { tag: "招牌", type: "info", cost: 60, text: "模仿吉娃娃" },
          { tag: "節目", type: "info", cost: 50, text: "全民大悶鍋" },
          { tag: "定位", type: "info", cost: 50, text: "常站康熙旁邊" },
          { tag: "搭檔", type: "info", cost: 60, text: "常搭 Lulu 憲哥" },
          { tag: "外型", type: "info", cost: 50, text: "愛戴假髮變裝" },
          { tag: "榮譽", type: "info", cost: 70, text: "奪金鐘主持人獎" }
        ]
      },
      // ===== 新增 30 位知名藝人（合計 50 位）=====
      {
        answer: "張學友",
        desc: "香港四大天王之「歌神」，〈吻別〉、〈一路上有你〉都是華語樂壇不敗經典！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《雪狼湖》" },
          { tag: "作品2", type: "work", cost: 120, text: "《旺角卡門》" },
          { tag: "作品3", type: "work", cost: 180, text: "〈吻別〉" },
          { tag: "稱號", type: "info", cost: 70, text: "歌神" },
          { tag: "迷因", type: "info", cost: 60, text: "食屎啦你！" },
          { tag: "團體", type: "info", cost: 50, text: "香港四大天王" },
          { tag: "外號", type: "info", cost: 50, text: "逃犯剋星" },
          { tag: "地區", type: "info", cost: 50, text: "香港歌手演員" },
          { tag: "特長", type: "info", cost: 60, text: "深情轉音超強" }
        ]
      },
      {
        answer: "郭富城",
        desc: "香港四大天王之「亞洲舞王」，〈對你愛不完〉的手勢風靡整個 90 年代！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《浪漫櫻花》" },
          { tag: "作品2", type: "work", cost: 120, text: "《寒戰》" },
          { tag: "作品3", type: "work", cost: 180, text: "〈對你愛不完〉" },
          { tag: "稱號", type: "info", cost: 70, text: "四大天王之一" },
          { tag: "動作", type: "info", cost: 60, text: "經典旋轉手勢" },
          { tag: "榮譽", type: "info", cost: 60, text: "兩屆金馬影帝" },
          { tag: "興趣", type: "info", cost: 50, text: "超愛收藏跑車" },
          { tag: "髮型", type: "info", cost: 50, text: "經典中分頭" },
          { tag: "地區", type: "info", cost: 50, text: "香港男星" }
        ]
      },
      {
        answer: "黎明",
        desc: "香港四大天王中最具儒雅氣質的一位，〈今夜妳會不會來〉與《甜蜜蜜》都堪稱經典！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《玻璃之城》" },
          { tag: "作品2", type: "work", cost: 120, text: "《賭神3》" },
          { tag: "作品3", type: "work", cost: 180, text: "《甜蜜蜜》" },
          { tag: "稱號", type: "info", cost: 70, text: "四大天王之一" },
          { tag: "風格", type: "info", cost: 60, text: "金句哲學家" },
          { tag: "氣質", type: "info", cost: 50, text: "文藝貴公子" },
          { tag: "榮譽", type: "info", cost: 60, text: "金馬獎影帝" },
          { tag: "地區", type: "info", cost: 50, text: "香港歌手演員" },
          { tag: "金曲", type: "info", cost: 50, text: "〈全日愛〉" }
        ]
      },
      {
        answer: "周潤發",
        desc: "永遠的「發哥」與小馬哥，從《英雄本色》到《賭神》，親民又沒架子的傳奇巨星！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《縱橫四海》" },
          { tag: "作品2", type: "work", cost: 120, text: "《臥虎藏龍》" },
          { tag: "作品3", type: "work", cost: 180, text: "《賭神》《英雄本色》" },
          { tag: "外號", type: "info", cost: 70, text: "發哥／小馬哥" },
          { tag: "習慣", type: "info", cost: 60, text: "愛搭地鐵爬山" },
          { tag: "道具", type: "info", cost: 50, text: "墨鏡風衣雙槍" },
          { tag: "地區", type: "info", cost: 50, text: "香港影帝" },
          { tag: "親民", type: "info", cost: 50, text: "超愛跟粉絲自拍" },
          { tag: "嗜好", type: "info", cost: 60, text: "喜歡攝影" }
        ]
      },
      {
        answer: "成龍",
        desc: "華人功夫喜劇巨星，憑《警察故事》《尖峰時刻》進軍好萊塢，獲得奧斯卡終身成就獎！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《A計劃》" },
          { tag: "作品2", type: "work", cost: 120, text: "《醉拳》" },
          { tag: "作品3", type: "work", cost: 180, text: "《警察故事》" },
          { tag: "特色", type: "info", cost: 60, text: "不用替身拍特技" },
          { tag: "外型", type: "info", cost: 70, text: "標誌大鼻子" },
          { tag: "地區", type: "info", cost: 50, text: "香港男星" },
          { tag: "榮譽", type: "info", cost: 50, text: "奧斯卡終身成就" },
          { tag: "廣告梗", type: "info", cost: 60, text: "Duang～很柔順" },
          { tag: "風格", type: "info", cost: 50, text: "功夫喜劇" }
        ]
      },
      {
        answer: "甄子丹",
        desc: "以《葉問》「我要打十個！」紅遍全球的武打巨星，實戰風格凌厲帥氣！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《殺破狼》" },
          { tag: "作品2", type: "work", cost: 120, text: "《導火線》" },
          { tag: "作品3", type: "work", cost: 180, text: "《葉問》" },
          { tag: "名句", type: "info", cost: 70, text: "我要打十個！" },
          { tag: "武術", type: "info", cost: 60, text: "詠春拳代表" },
          { tag: "特徵", type: "info", cost: 50, text: "超會打動作戲" },
          { tag: "地區", type: "info", cost: 50, text: "香港男星" },
          { tag: "好萊塢", type: "info", cost: 60, text: "演過《捍衛任務4》" },
          { tag: "身分", type: "info", cost: 50, text: "動作演員兼導演" }
        ]
      },
      {
        answer: "吳孟達",
        desc: "永遠的「達叔」，與周星馳搭檔創造無數笑淚經典，被稱為華語影壇黃金配角！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《逃學威龍》" },
          { tag: "作品2", type: "work", cost: 120, text: "《少林足球》" },
          { tag: "作品3", type: "work", cost: 180, text: "《九品芝麻官》" },
          { tag: "稱號", type: "info", cost: 70, text: "達叔" },
          { tag: "定位", type: "info", cost: 60, text: "黃金綠葉配角" },
          { tag: "搭檔", type: "info", cost: 60, text: "周星馳最強夥伴" },
          { tag: "角色", type: "info", cost: 50, text: "常演三叔師父" },
          { tag: "地區", type: "info", cost: 50, text: "香港資深演員" },
          { tag: "榮譽", type: "info", cost: 50, text: "金像獎最佳男配" }
        ]
      },
      {
        answer: "金城武",
        desc: "台日混血神級男神，〈重慶森林〉的鳳梨罐頭與「世界越快，心則慢」深植人心！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《墮落天使》" },
          { tag: "作品2", type: "work", cost: 120, text: "《投名狀》" },
          { tag: "作品3", type: "work", cost: 180, text: "《重慶森林》" },
          { tag: "血統", type: "info", cost: 60, text: "台日混血" },
          { tag: "廣告", type: "info", cost: 70, text: "伯朗大道樹下喝茶" },
          { tag: "個性", type: "info", cost: 50, text: "低調神秘愛宅家" },
          { tag: "嗜好", type: "info", cost: 50, text: "超愛打電動" },
          { tag: "外型", type: "info", cost: 50, text: "全亞洲公認帥哥" },
          { tag: "名句", type: "info", cost: 60, text: "世界越快心則慢" }
        ]
      },
      {
        answer: "舒淇",
        desc: "國際影壇天后，以《最好的時光》奪金馬影后，氣質慵懶又充滿電影感！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《玻璃樽》" },
          { tag: "作品2", type: "work", cost: 120, text: "《刺客聶隱娘》" },
          { tag: "作品3", type: "work", cost: 180, text: "《最好的時光》" },
          { tag: "特徵", type: "info", cost: 70, text: "招牌性感厚唇" },
          { tag: "另一半", type: "info", cost: 60, text: "老公馮德倫" },
          { tag: "出身", type: "info", cost: 50, text: "台灣新店出生" },
          { tag: "嗜好", type: "info", cost: 50, text: "超愛養貓咪" },
          { tag: "榮譽", type: "info", cost: 50, text: "金馬獎影后" },
          { tag: "氣質", type: "info", cost: 60, text: "時尚紅毯常客" }
        ]
      },
      {
        answer: "陳奕迅",
        desc: "香港金曲歌王「E神」，〈十年〉、〈浮誇〉、〈孤勇者〉都是傳唱度破表神曲！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《擺渡人》" },
          { tag: "作品2", type: "work", cost: 120, text: "〈浮誇〉" },
          { tag: "作品3", type: "work", cost: 180, text: "〈十年〉〈孤勇者〉" },
          { tag: "外號", type: "info", cost: 70, text: "E神／吹神" },
          { tag: "髮型", type: "info", cost: 60, text: "泡麵捲髮跳傘" },
          { tag: "地區", type: "info", cost: 50, text: "香港男歌手" },
          { tag: "個性", type: "info", cost: 50, text: "搞怪愛唱歌" },
          { tag: "榮譽", type: "info", cost: 60, text: "三屆金曲歌王" },
          { tag: "特色", type: "info", cost: 50, text: "情緒渲染力超強" }
        ]
      },
      {
        answer: "謝霆鋒",
        desc: "星二代出身的全能男神，會唱歌、演動作片，後來還靠《鋒味》變身超帥星級主廚！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《線人》" },
          { tag: "作品2", type: "work", cost: 120, text: "《十二道鋒味》" },
          { tag: "作品3", type: "work", cost: 180, text: "〈因為愛所以愛〉" },
          { tag: "身分", type: "info", cost: 60, text: "歌手演員兼主廚" },
          { tag: "副業", type: "info", cost: 70, text: "創辦鋒味曲奇" },
          { tag: "父母", type: "info", cost: 50, text: "爸爸是謝賢" },
          { tag: "地區", type: "info", cost: 50, text: "香港男星" },
          { tag: "氣質", type: "info", cost: 50, text: "搖滾酷帥型男" },
          { tag: "榮譽", type: "info", cost: 60, text: "金像獎影帝" }
        ]
      },
      {
        answer: "古天樂",
        desc: "香港影壇「平平無奇」帥哥兼慈善家，從白面楊過一路演到霸氣《九龍城寨》龍捲風！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《明日戰記》" },
          { tag: "作品2", type: "work", cost: 120, text: "《九龍城寨》" },
          { tag: "作品3", type: "work", cost: 180, text: "《神鵰俠侶》" },
          { tag: "膚色", type: "info", cost: 70, text: "健康小麥古銅肌" },
          { tag: "善舉", type: "info", cost: 60, text: "低調蓋上百間小學" },
          { tag: "梗", type: "info", cost: 60, text: "平平無奇古天樂" },
          { tag: "角色", type: "info", cost: 50, text: "演過楊過項少龍" },
          { tag: "地區", type: "info", cost: 50, text: "香港男星" },
          { tag: "地位", type: "info", cost: 50, text: "演藝人協會會長" }
        ]
      },
      {
        answer: "楊丞琳",
        desc: "可愛教主兼金鐘視后，主演《惡魔在身邊》《海派甜心》，並唱紅〈曖昧〉！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《荼蘼》" },
          { tag: "作品2", type: "work", cost: 120, text: "《海派甜心》" },
          { tag: "作品3", type: "work", cost: 180, text: "《惡魔在身邊》" },
          { tag: "稱號", type: "info", cost: 70, text: "可愛教主" },
          { tag: "另一半", type: "info", cost: 60, text: "老公李榮浩" },
          { tag: "早期", type: "info", cost: 50, text: "4 In Love 出道" },
          { tag: "金曲", type: "info", cost: 60, text: "唱過〈曖昧〉" },
          { tag: "榮譽", type: "info", cost: 50, text: "金鐘獎視后" },
          { tag: "特徵", type: "info", cost: 50, text: "臉頰招牌小痣" }
        ]
      },
      {
        answer: "蕭亞軒",
        desc: "台灣時尚舞后，〈最熟悉的陌生人〉、〈愛的主打歌〉紅遍大街小巷！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "〈表白〉" },
          { tag: "作品2", type: "work", cost: 120, text: "〈最熟悉的陌生人〉" },
          { tag: "作品3", type: "work", cost: 180, text: "〈愛的主打歌〉" },
          { tag: "英文", type: "info", cost: 70, text: "Elva" },
          { tag: "梗", type: "info", cost: 60, text: "沒有人能永遠年輕" },
          { tag: "稱號", type: "info", cost: 60, text: "鮮肉收割機" },
          { tag: "身分", type: "info", cost: 50, text: "台灣女歌手" },
          { tag: "風格", type: "info", cost: 50, text: "都會時尚舞曲" },
          { tag: "出身", type: "info", cost: 50, text: "加拿大留學出道" }
        ]
      },
      {
        answer: "梁靜茹",
        desc: "療癒系「情歌天后」，〈勇氣〉、〈分手快樂〉陪伴無數人度過失戀與告白！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "〈崇拜〉" },
          { tag: "作品2", type: "work", cost: 120, text: "〈寧夏〉" },
          { tag: "作品3", type: "work", cost: 180, text: "〈勇氣〉" },
          { tag: "稱號", type: "info", cost: 70, text: "情歌天后" },
          { tag: "國籍", type: "info", cost: 60, text: "馬來西亞華人" },
          { tag: "迷因", type: "info", cost: 60, text: "誰給你的勇氣？" },
          { tag: "伯樂", type: "info", cost: 50, text: "李宗盛發掘" },
          { tag: "聲音", type: "info", cost: 50, text: "溫暖療癒嗓音" },
          { tag: "金曲", type: "info", cost: 50, text: "KTV 必點女王" }
        ]
      },
      {
        answer: "蔡健雅",
        desc: "新加坡創作天后，史上首位四度奪下金曲獎最佳華語女歌手的超級實力派！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "〈Let's Get Together〉" },
          { tag: "作品2", type: "work", cost: 120, text: "〈空白格〉" },
          { tag: "作品3", type: "work", cost: 180, text: "〈紅色高跟鞋〉" },
          { tag: "外號", type: "info", cost: 60, text: "Tanya／宇宙之女" },
          { tag: "榮譽", type: "info", cost: 70, text: "四屆金曲歌后" },
          { tag: "興趣", type: "info", cost: 50, text: "超愛做甜點烘焙" },
          { tag: "國籍", type: "info", cost: 50, text: "新加坡創作歌手" },
          { tag: "寵物", type: "info", cost: 50, text: "貓咪嚕嚕與啾啾" },
          { tag: "樂器", type: "info", cost: 60, text: "拿手木吉他" }
        ]
      },
      {
        answer: "徐佳瑩",
        desc: "從《超級星光大道》第三屆冠軍出道，憑〈身騎白馬〉、〈失落沙洲〉成為金曲歌后！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "〈尋人啟事〉" },
          { tag: "作品2", type: "work", cost: 120, text: "〈失落沙洲〉" },
          { tag: "作品3", type: "work", cost: 180, text: "〈身騎白馬〉" },
          { tag: "暱稱", type: "info", cost: 70, text: "拉拉" },
          { tag: "出身", type: "info", cost: 60, text: "星光大道冠軍" },
          { tag: "前職", type: "info", cost: 50, text: "曾當過護理師" },
          { tag: "另一半", type: "info", cost: 50, text: "導演比爾賈" },
          { tag: "榮譽", type: "info", cost: 60, text: "金曲歌后" },
          { tag: "特色", type: "info", cost: 50, text: "可愛幽默創作才女" }
        ]
      },
      {
        answer: "韋禮安",
        desc: "台大外文系高材生才子，唱紅《月老》主題曲〈如果可以〉與〈女孩〉！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "〈因為愛〉" },
          { tag: "作品2", type: "work", cost: 120, text: "〈女孩〉" },
          { tag: "作品3", type: "work", cost: 180, text: "〈如果可以〉" },
          { tag: "學歷", type: "info", cost: 60, text: "台大外文系" },
          { tag: "稱號", type: "info", cost: 70, text: "韋鳥" },
          { tag: "特色", type: "info", cost: 50, text: "愛講諧音冷笑話" },
          { tag: "榮譽", type: "info", cost: 50, text: "金曲新人王" },
          { tag: "身分", type: "info", cost: 50, text: "台灣創作男歌手" },
          { tag: "造型", type: "info", cost: 60, text: "文青斯文形象" }
        ]
      },
      {
        answer: "盧廣仲",
        desc: "台灣史上最年輕「三金滿貫」才子，招牌馬桶蓋頭、粗框眼鏡與早餐魂超有記憶點！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "〈我愛你〉" },
          { tag: "作品2", type: "work", cost: 120, text: "〈刻在我心底的名字〉" },
          { tag: "作品3", type: "work", cost: 180, text: "《花甲男孩轉大人》" },
          { tag: "習慣", type: "info", cost: 70, text: "一定要吃早餐" },
          { tag: "外型", type: "info", cost: 60, text: "蘑菇頭配黑框眼鏡" },
          { tag: "口頭禪", type: "info", cost: 50, text: "Yeah！早安晨之美" },
          { tag: "榮譽", type: "info", cost: 60, text: "三金大滿貫" },
          { tag: "故鄉", type: "info", cost: 50, text: "台南仁德人" },
          { tag: "樂器", type: "info", cost: 50, text: "超強吉他手" }
        ]
      },
      {
        answer: "伍佰",
        desc: "台灣搖滾天王，〈Last Dance〉與〈挪威的森林〉讓他永遠是年輕人的全場大合唱教主！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "〈樹枝孤鳥〉" },
          { tag: "作品2", type: "work", cost: 120, text: "〈挪威的森林〉" },
          { tag: "作品3", type: "work", cost: 180, text: "〈Last Dance〉" },
          { tag: "梗", type: "info", cost: 70, text: "歌迷唱給他聽" },
          { tag: "樂團", type: "info", cost: 60, text: "China Blue" },
          { tag: "特徵", type: "info", cost: 50, text: "長捲髮超台帥" },
          { tag: "故鄉", type: "info", cost: 50, text: "嘉義蒜頭人" },
          { tag: "稱號", type: "info", cost: 60, text: "搖滾天王" },
          { tag: "跨界", type: "info", cost: 50, text: "熱愛底片攝影" }
        ]
      },
      {
        answer: "阿信",
        desc: "五月天主唱陳信宏，寫下無數青春歌詞，也是潮流品牌 STAYREAL 創辦人！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "〈轉眼〉" },
          { tag: "作品2", type: "work", cost: 120, text: "〈倔強〉" },
          { tag: "作品3", type: "work", cost: 180, text: "〈突然好想你〉" },
          { tag: "團體", type: "info", cost: 70, text: "五月天主唱" },
          { tag: "外號", type: "info", cost: 60, text: "主唱大人／總裁" },
          { tag: "副業", type: "info", cost: 50, text: "潮牌 STAYREAL" },
          { tag: "學歷", type: "info", cost: 50, text: "師大附中畢業" },
          { tag: "特色", type: "info", cost: 60, text: "鬢角與黑色造型" },
          { tag: "身分", type: "info", cost: 50, text: "作詞作曲天才" }
        ]
      },
      {
        answer: "吳慷仁",
        desc: "金馬、金鐘雙料影帝，為了演戲能極端減重或增肥，被稱為台灣最拼演技派男神！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《一把青》" },
          { tag: "作品2", type: "work", cost: 120, text: "《華燈初上》" },
          { tag: "作品3", type: "work", cost: 180, text: "《富都青年》" },
          { tag: "早期", type: "info", cost: 50, text: "做過超多打工" },
          { tag: "名角色", type: "info", cost: 70, text: "寶寶媽媽桑" },
          { tag: "榮譽", type: "info", cost: 60, text: "金馬金鐘雙影帝" },
          { tag: "特色", type: "info", cost: 50, text: "拍戲身材像氣球" },
          { tag: "出身", type: "info", cost: 50, text: "高雄人" },
          { tag: "氣質", type: "info", cost: 60, text: "超拚實力派" }
        ]
      },
      {
        answer: "張孝全",
        desc: "台灣影壇硬派男神，演出《女朋友。男朋友》《誰是被害者》散發迷人成熟魅力！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《盛夏光年》" },
          { tag: "作品2", type: "work", cost: 120, text: "《罪夢者》" },
          { tag: "作品3", type: "work", cost: 180, text: "《誰是被害者》" },
          { tag: "形象", type: "info", cost: 60, text: "低調話少酷帥" },
          { tag: "氣質", type: "info", cost: 50, text: "台灣天菜男神" },
          { tag: "嗜好", type: "info", cost: 50, text: "喜歡衝浪騎車" },
          { tag: "代表角色", type: "info", cost: 70, text: "方毅任鑑識官" },
          { tag: "身分", type: "info", cost: 50, text: "台灣男演員" },
          { tag: "入圍", type: "info", cost: 60, text: "多次入圍金馬金鐘" }
        ]
      },
      {
        answer: "柯佳嬿",
        desc: "兩屆金鐘獎戲劇節目女主角，以《小資女孩向前衝》《想見你》深受全台觀眾喜愛！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《必娶女人》" },
          { tag: "作品2", type: "work", cost: 120, text: "《小資女孩向前衝》" },
          { tag: "作品3", type: "work", cost: 180, text: "《想見你》" },
          { tag: "另一半", type: "info", cost: 70, text: "老公謝坤達" },
          { tag: "稱號", type: "info", cost: 60, text: "柯仙" },
          { tag: "榮譽", type: "info", cost: 60, text: "兩屆金鐘視后" },
          { tag: "名角色", type: "info", cost: 50, text: "黃雨萱／沈杏仁" },
          { tag: "個性", type: "info", cost: 50, text: "文青愛看書寫字" },
          { tag: "出道", type: "info", cost: 50, text: "拍周杰倫MV出道" }
        ]
      },
      {
        answer: "林心如",
        desc: "從《還珠格格》紫薇紅到《華燈初上》蘿絲媽媽，演而優則製作的全方位女星！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《16個夏天》" },
          { tag: "作品2", type: "work", cost: 120, text: "《還珠格格》" },
          { tag: "作品3", type: "work", cost: 180, text: "《華燈初上》" },
          { tag: "另一半", type: "info", cost: 70, text: "老公霍建華" },
          { tag: "身分", type: "info", cost: 60, text: "演員兼製作人" },
          { tag: "名角色", type: "info", cost: 60, text: "紫薇／蘿絲媽媽" },
          { tag: "特徵", type: "info", cost: 50, text: "招牌深酒窩" },
          { tag: "地區", type: "info", cost: 50, text: "台灣女星" },
          { tag: "榮譽", type: "info", cost: 50, text: "製作戲劇奪金鐘" }
        ]
      },
      {
        answer: "楊謹華",
        desc: "台灣演技派女神，演活《敗犬女王》單無雙與《影后》周凡，氣場強大又真性情！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《一把青》" },
          { tag: "作品2", type: "work", cost: 120, text: "《影后》" },
          { tag: "作品3", type: "work", cost: 180, text: "《敗犬女王》" },
          { tag: "榮譽", type: "info", cost: 70, text: "金鐘女配角得主" },
          { tag: "名角色", type: "info", cost: 60, text: "蘇慶儀／師娘" },
          { tag: "氣質", type: "info", cost: 50, text: "高挑時尚女王" },
          { tag: "閨蜜", type: "info", cost: 50, text: "曾演《華燈》閨蜜" },
          { tag: "地區", type: "info", cost: 50, text: "台灣女演員" },
          { tag: "魅力", type: "info", cost: 60, text: "演技細膩感人" }
        ]
      },
      {
        answer: "謝盈萱",
        desc: "有「劇場女神」之稱的金馬金鐘雙料影后，以《俗女養成記》陳嘉玲擄獲全台的心！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《誰先愛上他的》" },
          { tag: "作品2", type: "work", cost: 120, text: "《人選之人造浪者》" },
          { tag: "作品3", type: "work", cost: 180, text: "《俗女養成記》" },
          { tag: "稱號", type: "info", cost: 70, text: "劇場女神" },
          { tag: "名角色", type: "info", cost: 60, text: "陳嘉玲／薛亞之" },
          { tag: "榮譽", type: "info", cost: 60, text: "金馬金鐘雙影后" },
          { tag: "身高", type: "info", cost: 50, text: "176 公分高挑" },
          { tag: "氣場", type: "info", cost: 50, text: "表演張力超強" },
          { tag: "故鄉", type: "info", cost: 50, text: "彰化人" }
        ]
      },
      {
        answer: "賈靜雯",
        desc: "金馬金鐘雙料影后，主演《我們與惡的距離》《瀑布》，凍齡顏值令人驚艷！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《倚天屠龍記》" },
          { tag: "作品2", type: "work", cost: 120, text: "《瀑布》" },
          { tag: "作品3", type: "work", cost: 180, text: "《我們與惡的距離》" },
          { tag: "另一半", type: "info", cost: 70, text: "老公修杰楷" },
          { tag: "榮譽", type: "info", cost: 60, text: "金馬金鐘雙影后" },
          { tag: "名角色", type: "info", cost: 60, text: "宋喬安／趙敏" },
          { tag: "外型", type: "info", cost: 50, text: "水汪汪大眼睛" },
          { tag: "家庭", type: "info", cost: 50, text: "三個女兒超可愛" },
          { tag: "地位", type: "info", cost: 50, text: "凍齡女神代表" }
        ]
      },
      {
        answer: "藍心湄",
        desc: "台灣時尚「藍教主」，主持《女人我最大》超過二十年，霸氣豪爽又超照顧後輩！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《終極一家》" },
          { tag: "作品2", type: "work", cost: 120, text: "〈濃妝搖滾〉" },
          { tag: "作品3", type: "work", cost: 180, text: "《女人我最大》" },
          { tag: "稱號", type: "info", cost: 70, text: "藍教主" },
          { tag: "副業", type: "info", cost: 60, text: "KiKi 餐廳創辦人" },
          { tag: "形象", type: "info", cost: 50, text: "台灣百變女王" },
          { tag: "身分", type: "info", cost: 50, text: "主持歌手演員" },
          { tag: "風格", type: "info", cost: 50, text: "豪爽講義氣" },
          { tag: "名角色", type: "info", cost: 60, text: "夏家雄哥" }
        ]
      },
      {
        answer: "Lulu",
        desc: "台灣新生代綜藝小天后黃路梓茵，多屆金鐘獎與三金典禮的靈魂主持人！",
        tiles: [
          { tag: "作品1", type: "work", cost: 80, text: "《婚禮歌手》" },
          { tag: "作品2", type: "work", cost: 120, text: "《綜藝大熱門》" },
          { tag: "作品3", type: "work", cost: 180, text: "金馬金曲主持" },
          { tag: "本名", type: "info", cost: 70, text: "黃路梓茵" },
          { tag: "師父", type: "info", cost: 60, text: "徒弟出身跟憲哥" },
          { tag: "早期", type: "info", cost: 50, text: "模仿陶晶瑩出道" },
          { tag: "榮譽", type: "info", cost: 60, text: "多次奪金鐘主持" },
          { tag: "定位", type: "info", cost: 50, text: "新生代主持一姐" },
          { tag: "個性", type: "info", cost: 50, text: "反應快超敬業" }
        ]
      }
    ],
  distractors: "周杰倫蔡依林許光漢林俊傑周星馳劉德華王心凌田馥甄張惠妹蕭敬騰彭于晏阮經天林依晨梁朝偉吳宗憲小S王嘉爾鄧紫棋羅志祥陳漢典張學友郭富城黎明周潤發成龍甄子丹吳孟達金城武舒淇陳奕迅謝霆鋒古天樂楊丞琳蕭亞軒梁靜茹蔡健雅徐佳瑩韋禮安盧廣仲伍佰阿信吳慷仁張孝全柯佳嬿林心如楊謹華謝盈萱賈靜雯藍心湄Lulu"
};

window.CARTOON_COLOR_GAME_DATA = {
  cartoons: [
    { answer: "海綿寶寶", hint: "比奇堡・深海大鳳梨", desc: "黃＋白襯衫＋紅領帶＋棕短褲，配派大星粉紅綠褲！", chars: [{ name: "海綿寶寶", w: 56, h: 112, stripes: [["#FACC15", 52], ["#FFFFFF", 14], ["#EF4444", 10], ["#78350F", 24]] }, { name: "派大星", w: 56, h: 120, stripes: [["#F472B6", 62], ["#84CC16", 38]] }] },
    { answer: "飛天小女警", hint: "小鎮村・糖香料與美好事物", desc: "粉紅花花、水藍泡泡、亮綠毛毛！", chars: [{ name: "花花", w: 48, h: 98, stripes: [["#EF4444", 16], ["#F472B6", 40], ["#111827", 14], ["#F472B6", 30]] }, { name: "泡泡", w: 48, h: 98, stripes: [["#FDE047", 16], ["#38BDF8", 40], ["#111827", 14], ["#38BDF8", 30]] }, { name: "毛毛", w: 48, h: 98, stripes: [["#111827", 16], ["#4ADE80", 40], ["#111827", 14], ["#4ADE80", 30]] }] },
    { answer: "哆啦A夢", hint: "日本經典・四次元百寶袋", desc: "藍白紅鈴鐺哆啦A夢與黃衣大雄！", chars: [{ name: "哆啦A夢", w: 62, h: 108, stripes: [["#0EA5E9", 45], ["#DC2626", 10], ["#FACC15", 10], ["#FFFFFF", 35]] }, { name: "大雄", w: 48, h: 118, stripes: [["#111827", 20], ["#FACC15", 42], ["#1E3A8A", 38]] }] },
    { answer: "蠟筆小新", hint: "雙葉幼稚園・動感超人", desc: "紅衣黃褲小新、白毛小白、橘紅美冴、白襯衫西裝廣志與橘黃小葵！", chars: [{ name: "小新", w: 48, h: 96, stripes: [["#111827", 20], ["#EF4444", 46], ["#FACC15", 34]] }, { name: "小白", w: 42, h: 56, stripes: [["#FFFFFF", 75], ["#38BDF8", 25]] }, { name: "美冴", w: 50, h: 130, stripes: [["#78350F", 22], ["#EC4899", 48], ["#64748B", 30]] }, { name: "廣志", w: 50, h: 132, stripes: [["#111827", 22], ["#FFFFFF", 42], ["#2563EB", 36]] }, { name: "小葵", w: 38, h: 68, stripes: [["#F97316", 25], ["#FACC15", 75]] }] },
    { answer: "探險活寶", hint: "哇賽秘境・老皮與阿寶", desc: "白帽藍衣阿寶與全黃老皮！", chars: [{ name: "阿寶", w: 48, h: 116, stripes: [["#FFFFFF", 24], ["#0EA5E9", 42], ["#1E3A8A", 34]] }, { name: "老皮", w: 56, h: 102, stripes: [["#F59E0B", 100]] }] },
    { answer: "我們這一家", hint: "日本日常・花媽與橘子", desc: "捲毛花媽、西裝花爸、粉紅橘子與藍衣柚子！", chars: [{ name: "花媽", w: 62, h: 118, stripes: [["#78350F", 20], ["#FFFFFF", 40], ["#991B1B", 40]] }, { name: "橘子", w: 46, h: 106, stripes: [["#111827", 22], ["#F472B6", 44], ["#1E293B", 34]] }, { name: "柚子", w: 44, h: 98, stripes: [["#111827", 22], ["#38BDF8", 44], ["#475569", 34]] }] },
    { answer: "鬼滅之刃", hint: "現象級動畫・呼吸法", desc: "綠黑格炭治郎、粉紅彌豆子、黃橘善逸！", chars: [{ name: "炭治郎", w: 48, h: 118, stripes: [["#111827", 20], ["#10B981", 40], ["#111827", 40]] }, { name: "禰豆子", w: 46, h: 104, stripes: [["#111827", 24], ["#F472B6", 46], ["#78350F", 30]] }, { name: "善逸", w: 48, h: 114, stripes: [["#FACC15", 22], ["#F97316", 44], ["#FACC15", 34]] }] },
    { answer: "航海王", hint: "王道熱血・偉大航道", desc: "草帽紅背心魯夫、綠髮索隆與金髮香吉士！", chars: [{ name: "魯夫", w: 48, h: 116, stripes: [["#FACC15", 16], ["#DC2626", 44], ["#2563EB", 40]] }, { name: "索隆", w: 50, h: 124, stripes: [["#22C55E", 20], ["#15803D", 52], ["#111827", 28]] }, { name: "香吉士", w: 50, h: 124, stripes: [["#FDE047", 20], ["#111827", 54], ["#2563EB", 26]] }] },
    { answer: "名偵探柯南", hint: "真相只有一個", desc: "藍西裝紅領結柯南與棕髮小蘭！", chars: [{ name: "柯南", w: 46, h: 98, stripes: [["#111827", 22], ["#1D4ED8", 38], ["#EF4444", 12], ["#64748B", 28]] }, { name: "小蘭", w: 50, h: 126, stripes: [["#451A03", 26], ["#1E3A8A", 48], ["#FFFFFF", 26]] }] },
    { answer: "間諜家家酒", hint: "佛傑一家・讀心超能力", desc: "粉髮安妮亞、綠西裝黃昏與紅黑約兒！", chars: [{ name: "黃昏", w: 54, h: 132, stripes: [["#FDE047", 18], ["#15803D", 56], ["#14532D", 26]] }, { name: "安妮亞", w: 42, h: 86, stripes: [["#F472B6", 28], ["#111827", 48], ["#FACC15", 24]] }, { name: "約兒", w: 50, h: 126, stripes: [["#111827", 22], ["#DC2626", 46], ["#111827", 32]] }] },
    { answer: "火影忍者", hint: "木葉忍者村・螺旋丸", desc: "黃髮橘黑鳴人、黑藍佐助與粉紅小櫻！", chars: [{ name: "鳴人", w: 48, h: 116, stripes: [["#FACC15", 20], ["#F97316", 46], ["#111827", 34]] }, { name: "佐助", w: 48, h: 118, stripes: [["#111827", 20], ["#1E3A8A", 48], ["#FFFFFF", 32]] }, { name: "小櫻", w: 46, h: 112, stripes: [["#F472B6", 22], ["#DC2626", 50], ["#111827", 28]] }] },
    { answer: "七龍珠", hint: "熱血經典・龜派氣功", desc: "橘藍武道服悟空與藍白戰鬥服達爾！", chars: [{ name: "悟空", w: 52, h: 126, stripes: [["#111827", 22], ["#F97316", 48], ["#1D4ED8", 30]] }, { name: "達爾", w: 48, h: 116, stripes: [["#111827", 22], ["#FFFFFF", 34], ["#1D4ED8", 44]] }] },
    { answer: "咒術迴戰", hint: "領域展開・無量空處", desc: "白髮黑衣五條悟與粉髮紅帽虎杖！", chars: [{ name: "五條悟", w: 54, h: 132, stripes: [["#FFFFFF", 22], ["#0F172A", 78]] }, { name: "虎杖", w: 48, h: 118, stripes: [["#F472B6", 20], ["#DC2626", 14], ["#1E293B", 66]] }] },
    { answer: "怪獸電力公司", hint: "皮克斯・尖叫發電", desc: "藍紫斑點毛怪與綠圓大眼仔！", chars: [{ name: "毛怪", w: 66, h: 132, stripes: [["#06B6D4", 65], ["#A855F7", 35]] }, { name: "大眼仔", w: 46, h: 78, stripes: [["#84CC16", 45], ["#FFFFFF", 20], ["#84CC16", 35]] }] },
    { answer: "玩具總動員", hint: "皮克斯・飛向宇宙", desc: "黃藍格子牛仔胡迪與白紫綠巴斯光年！", chars: [{ name: "胡迪", w: 50, h: 126, stripes: [["#78350F", 16], ["#FACC15", 38], ["#2563EB", 46]] }, { name: "巴斯光年", w: 56, h: 120, stripes: [["#7E22CE", 22], ["#FFFFFF", 42], ["#84CC16", 36]] }] },
    { answer: "冰雪奇緣", hint: "迪士尼・Let It Go", desc: "金髮冰藍艾莎與紅棕藍綠安娜！", chars: [{ name: "艾莎", w: 50, h: 126, stripes: [["#FEF08A", 20], ["#38BDF8", 80]] }, { name: "安娜", w: 48, h: 120, stripes: [["#B45309", 20], ["#EC4899", 26], ["#0284C7", 54]] }] },
    { answer: "櫻桃小丸子", hint: "日本國民動畫・三年四班", desc: "白襯衫紅吊帶裙小丸子與紫藍西裝花輪！", chars: [{ name: "小丸子", w: 46, h: 98, stripes: [["#111827", 24], ["#FFFFFF", 36], ["#EF4444", 40]] }, { name: "花輪", w: 48, h: 108, stripes: [["#78350F", 22], ["#1E3A8A", 48], ["#64748B", 30]] }] },
    { answer: "天兵公園", hint: "美國卡通・公園打工雙人組", desc: "藍鳥鳥哥與棕色浣熊阿天！", chars: [{ name: "鳥哥", w: 46, h: 128, stripes: [["#2563EB", 55], ["#FFFFFF", 45]] }, { name: "阿天", w: 44, h: 98, stripes: [["#92400E", 55], ["#451A03", 45]] }] },
    { answer: "庫洛魔法使", hint: "童年神作・封印解除", desc: "粉紅戰鬥服小櫻與黃白小可！", chars: [{ name: "小櫻", w: 48, h: 112, stripes: [["#B45309", 22], ["#F472B6", 54], ["#FFFFFF", 24]] }, { name: "小可", w: 38, h: 68, stripes: [["#FACC15", 80], ["#FFFFFF", 20]] }] },
    { answer: "神隱少女", hint: "吉卜力・油屋冒險", desc: "白粉紅服千尋、綠白袍白龍與黑面無臉男！", chars: [{ name: "千尋", w: 46, h: 110, stripes: [["#78350F", 22], ["#FFFFFF", 30], ["#F472B6", 48]] }, { name: "無臉男", w: 50, h: 126, stripes: [["#111827", 18], ["#FFFFFF", 22], ["#111827", 60]] }] },
    { answer: "烏龍派出所", hint: "龜有公園前派出所", desc: "粗眉藍警服兩津勘吉與粉紅麗子！", chars: [{ name: "兩津", w: 54, h: 118, stripes: [["#111827", 20], ["#1E40AF", 52], ["#1E293B", 28]] }, { name: "麗子", w: 48, h: 124, stripes: [["#FACC15", 22], ["#EC4899", 54], ["#F472B6", 24]] }] },
    { answer: "辛普森家庭", hint: "美國長青卡通・黃皮膚一家", desc: "高藍髮綠裙美枝與黃白藍荷馬！", chars: [{ name: "荷馬", w: 58, h: 120, stripes: [["#FACC15", 28], ["#FFFFFF", 36], ["#2563EB", 36]] }, { name: "美枝", w: 48, h: 136, stripes: [["#2563EB", 34], ["#FACC15", 20], ["#84CC16", 46]] }] },
    { answer: "進擊的巨人", hint: "調查兵團・獻出心臟", desc: "棕紅披風艾連與紅圍巾米卡莎！", chars: [{ name: "艾連", w: 50, h: 120, stripes: [["#78350F", 20], ["#15803D", 32], ["#D6D3D1", 48]] }, { name: "米卡莎", w: 48, h: 120, stripes: [["#111827", 20], ["#DC2626", 14], ["#78350F", 32], ["#D6D3D1", 34]] }] },
    { answer: "寶可夢", hint: "收服吧・就決定是你了", desc: "紅白帽藍衣小智與亮黃紅頰皮卡丘！", chars: [{ name: "小智", w: 50, h: 120, stripes: [["#EF4444", 18], ["#2563EB", 46], ["#1E293B", 36]] }, { name: "皮卡丘", w: 48, h: 88, stripes: [["#FACC15", 82], ["#EF4444", 18]] }] },
    { answer: "小魔女DoReMi", hint: "童年少女・霹靂卡霹靂拉拉", desc: "粉紅、橘黃、天藍、紫色的經典四人魔女團！", chars: [{ name: "DoReMi", w: 44, h: 110, stripes: [["#EF4444", 22], ["#F472B6", 78]] }, { name: "羽月", w: 44, h: 110, stripes: [["#EA580C", 22], ["#F97316", 78]] }, { name: "小愛", w: 44, h: 110, stripes: [["#0284C7", 22], ["#38BDF8", 78]] }, { name: "音符", w: 44, h: 110, stripes: [["#7E22CE", 22], ["#C084FC", 78]] }] },
    { answer: "湯姆貓與傑利鼠", hint: "美國經典・你追我跑歡喜冤家", desc: "灰白大貓湯姆與棕色小老鼠傑利！", chars: [{ name: "湯姆貓", w: 62, h: 130, stripes: [["#64748B", 45], ["#FFFFFF", 30], ["#64748B", 25]] }, { name: "傑利鼠", w: 40, h: 68, stripes: [["#92400E", 55], ["#D97706", 45]] }] },
    { answer: "小小兵", hint: "黃色軍團・Banana！", desc: "亮黃身體＋藍吊帶褲＋灰白護目鏡！", chars: [{ name: "凱文", w: 46, h: 118, stripes: [["#FACC15", 22], ["#94A3B8", 12], ["#FFFFFF", 10], ["#2563EB", 42], ["#111827", 14]] }, { name: "史都華", w: 50, h: 98, stripes: [["#FACC15", 26], ["#94A3B8", 14], ["#2563EB", 44], ["#111827", 16]] }, { name: "蘿蔔", w: 52, h: 82, stripes: [["#FACC15", 28], ["#94A3B8", 16], ["#2563EB", 42], ["#111827", 14]] }] },
    { answer: "史瑞克", hint: "夢工廠・沼澤綠色怪物", desc: "全綠白衣史瑞克、白棕驢子與綠裝費歐娜！", chars: [{ name: "史瑞克", w: 68, h: 132, stripes: [["#84CC16", 32], ["#FEF9C3", 28], ["#78350F", 40]] }, { name: "驢子", w: 48, h: 98, stripes: [["#78716C", 65], ["#FFFFFF", 35]] }, { name: "費歐娜", w: 52, h: 122, stripes: [["#B45309", 22], ["#84CC16", 20], ["#15803D", 58]] }] },
    { answer: "動物方城市", hint: "迪士尼・兔子警官與狐狸", desc: "灰藍警服茱蒂與橘綠領帶尼克！", chars: [{ name: "茱蒂", w: 48, h: 112, stripes: [["#94A3B8", 30], ["#1E40AF", 48], ["#1E293B", 22]] }, { name: "尼克", w: 54, h: 128, stripes: [["#EA580C", 34], ["#84CC16", 30], ["#78350F", 36]] }] },
    { answer: "超人特攻隊", hint: "皮克斯・紅色緊身衣一家", desc: "黑面罩＋紅黃配色超人家庭！", chars: [{ name: "超能先生", w: 68, h: 132, stripes: [["#111827", 16], ["#DC2626", 44], ["#FACC15", 10], ["#111827", 30]] }, { name: "彈力女超人", w: 52, h: 122, stripes: [["#111827", 18], ["#DC2626", 46], ["#111827", 36]] }, { name: "小飛", w: 44, h: 94, stripes: [["#FACC15", 20], ["#DC2626", 50], ["#111827", 30]] }] },
    { answer: "大英雄天團", hint: "迪士尼・胖嘟嘟白色機器人", desc: "純白圓滾滾杯麵＋紫帽紅外套阿廣！", chars: [{ name: "杯麵", w: 72, h: 128, stripes: [["#FFFFFF", 42], ["#111827", 4], ["#FFFFFF", 54]] }, { name: "阿廣", w: 48, h: 110, stripes: [["#111827", 20], ["#7E22CE", 14], ["#DC2626", 36], ["#1E3A8A", 30]] }] },
    { answer: "馴龍高手", hint: "夢工廠・夜煞與小嗝嗝", desc: "全黑綠眼沒牙＋棕色維京少年小嗝嗝！", chars: [{ name: "沒牙", w: 60, h: 108, stripes: [["#0F172A", 34], ["#84CC16", 12], ["#1E293B", 54]] }, { name: "小嗝嗝", w: 50, h: 124, stripes: [["#78350F", 22], ["#15803D", 34], ["#451A03", 44]] }] },
    { answer: "功夫熊貓", hint: "夢工廠・神龍大俠", desc: "黑白阿波與紅黃悍嬌虎！", chars: [{ name: "阿波", w: 68, h: 128, stripes: [["#111827", 14], ["#FFFFFF", 24], ["#111827", 16], ["#FFFFFF", 20], ["#92400E", 26]] }, { name: "悍嬌虎", w: 52, h: 120, stripes: [["#EA580C", 32], ["#DC2626", 40], ["#FACC15", 28]] }] },
    { answer: "小熊維尼", hint: "迪士尼・百畝森林", desc: "黃紅小熊維尼、粉紅小豬與橘黑跳跳虎！", chars: [{ name: "維尼", w: 60, h: 116, stripes: [["#FACC15", 34], ["#DC2626", 30], ["#FACC15", 36]] }, { name: "小豬", w: 42, h: 86, stripes: [["#F9A8D4", 42], ["#EC4899", 36], ["#F9A8D4", 22]] }, { name: "跳跳虎", w: 54, h: 124, stripes: [["#F97316", 35], ["#111827", 12], ["#F97316", 53]] }] },
    { answer: "米奇妙妙屋", hint: "迪士尼・元老級招牌人物", desc: "黑紅黃米奇、紅白點米妮與藍水手服唐老鴨！", chars: [{ name: "米奇", w: 54, h: 118, stripes: [["#111827", 45], ["#DC2626", 32], ["#FACC15", 23]] }, { name: "米妮", w: 52, h: 114, stripes: [["#111827", 36], ["#EC4899", 42], ["#FACC15", 22]] }, { name: "唐老鴨", w: 50, h: 108, stripes: [["#FFFFFF", 30], ["#2563EB", 42], ["#F97316", 28]] }] },
    { answer: "史迪奇", hint: "迪士尼・626號實驗品", desc: "深藍粉耳外星生物史迪奇與紅裙莉蘿！", chars: [{ name: "史迪奇", w: 56, h: 98, stripes: [["#2563EB", 38], ["#38BDF8", 32], ["#2563EB", 30]] }, { name: "莉蘿", w: 48, h: 106, stripes: [["#111827", 24], ["#EF4444", 54], ["#FFFFFF", 22]] }] },
    { answer: "膽小狗英雄", hint: "美國童年・無名小鎮粉紅狗", desc: "粉紅英雄、紫灰茉莉兒與褐帽奧提斯！", chars: [{ name: "英雄", w: 48, h: 86, stripes: [["#F472B6", 65], ["#111827", 15], ["#F472B6", 20]] }, { name: "茉莉兒", w: 54, h: 114, stripes: [["#CBD5E1", 26], ["#FACC15", 48], ["#111827", 26]] }, { name: "奧提斯", w: 52, h: 128, stripes: [["#78350F", 18], ["#F8FAFC", 38], ["#1E40AF", 44]] }] },
    { answer: "阿甘妙世界", hint: "美國爆笑・藍貓與橘魚", desc: "藍貓阿甘、橘魚阿達與粉紅安安！", chars: [{ name: "阿甘", w: 52, h: 112, stripes: [["#38BDF8", 36], ["#FEF3C7", 36], ["#64748B", 28]] }, { name: "阿達", w: 44, h: 86, stripes: [["#F97316", 65], ["#22C55E", 35]] }, { name: "安安", w: 42, h: 78, stripes: [["#F472B6", 46], ["#F97316", 34], ["#F472B6", 20]] }] },
    { answer: "少年悍將", hint: "DC卡通・五人超級團隊", desc: "紅綠羅賓、粉紫俏嬌娃與綠皮膚人皮獸！", chars: [{ name: "羅賓", w: 48, h: 118, stripes: [["#111827", 20], ["#DC2626", 40], ["#22C55E", 20], ["#111827", 20]] }, { name: "俏嬌娃", w: 48, h: 116, stripes: [["#EC4899", 28], ["#F97316", 24], ["#9333EA", 48]] }, { name: "人皮獸", w: 46, h: 102, stripes: [["#22C55E", 38], ["#7E22CE", 40], ["#111827", 22]] }] },
    { answer: "南方四賤客", hint: "美國諷刺・四個小朋友", desc: "橘衣阿尼、紅藍阿ㄆㄧㄚˇ、藍黃屎蛋與綠橘凱子！", chars: [{ name: "阿ㄆㄧㄚˇ", w: 58, h: 92, stripes: [["#38BDF8", 22], ["#EF4444", 50], ["#78350F", 28]] }, { name: "屎蛋", w: 46, h: 92, stripes: [["#2563EB", 24], ["#78350F", 46], ["#1E3A8A", 30]] }, { name: "凱子", w: 46, h: 92, stripes: [["#22C55E", 26], ["#F97316", 44], ["#15803D", 30]] }, { name: "阿尼", w: 46, h: 92, stripes: [["#F97316", 72], ["#78350F", 28]] }] },
    { answer: "瑞克與莫蒂", hint: "科幻爆笑・瘋狂爺孫檔", desc: "淺藍刺蝟頭白袍瑞克與黃衣藍褲莫蒂！", chars: [{ name: "瑞克", w: 50, h: 136, stripes: [["#7DD3FC", 20], ["#FFFFFF", 56], ["#78350F", 24]] }, { name: "莫蒂", w: 48, h: 100, stripes: [["#78350F", 22], ["#FACC15", 44], ["#2563EB", 34]] }] },
    { answer: "豆豆先生", hint: "英國經典動畫版", desc: "棕西裝紅領帶豆豆先生與棕色泰迪熊！", chars: [{ name: "豆豆先生", w: 54, h: 132, stripes: [["#111827", 18], ["#78350F", 50], ["#DC2626", 10], ["#451A03", 22]] }, { name: "泰迪", w: 36, h: 64, stripes: [["#92400E", 100]] }] },
    { answer: "粉紅豬小妹", hint: "幼兒神作・跳泥巴坑", desc: "粉紅紅衣佩佩與藍色喬治！", chars: [{ name: "佩佩", w: 52, h: 108, stripes: [["#F9A8D4", 42], ["#EF4444", 44], ["#111827", 14]] }, { name: "喬治", w: 44, h: 86, stripes: [["#F9A8D4", 44], ["#2563EB", 42], ["#111827", 14]] }] },
    { answer: "天線寶寶", hint: "童年洗腦・太陽寶寶", desc: "紫丁丁、綠迪西、黃拉拉、紅小波！", chars: [{ name: "丁丁", w: 44, h: 124, stripes: [["#7E22CE", 48], ["#CBD5E1", 20], ["#7E22CE", 32]] }, { name: "迪西", w: 44, h: 114, stripes: [["#22C55E", 48], ["#CBD5E1", 20], ["#22C55E", 32]] }, { name: "拉拉", w: 42, h: 104, stripes: [["#FACC15", 48], ["#CBD5E1", 20], ["#FACC15", 32]] }, { name: "小波", w: 40, h: 92, stripes: [["#EF4444", 48], ["#CBD5E1", 20], ["#EF4444", 32]] }] },
    { answer: "神奇寶貝", hint: "經典別稱・十萬伏特", desc: "紅白帽小智、橘黃小霞與黃色皮卡丘！", chars: [{ name: "小智", w: 50, h: 120, stripes: [["#EF4444", 18], ["#1D4ED8", 44], ["#111827", 38]] }, { name: "小霞", w: 48, h: 116, stripes: [["#F97316", 24], ["#FACC15", 34], ["#2563EB", 42]] }, { name: "皮卡丘", w: 46, h: 86, stripes: [["#FACC15", 80], ["#EF4444", 20]] }] },
    { answer: "數碼寶貝", hint: "童年熱血・被選召的孩子", desc: "護目鏡太一＋橘色亞古獸＋藍狼加布獸！", chars: [{ name: "太一", w: 52, h: 120, stripes: [["#78350F", 22], ["#2563EB", 40], ["#92400E", 38]] }, { name: "亞古獸", w: 46, h: 88, stripes: [["#F59E0B", 85], ["#22C55E", 15]] }, { name: "加布獸", w: 46, h: 86, stripes: [["#38BDF8", 55], ["#FDE047", 45]] }] },
    { answer: "遊戲王", hint: "熱血卡牌・輪到我的回合", desc: "紅黃紫刺蝟頭武藤遊戲與藍袍海馬瀨人！", chars: [{ name: "遊戲", w: 54, h: 118, stripes: [["#FACC15", 16], ["#EF4444", 14], ["#111827", 24], ["#1E3A8A", 46]] }, { name: "海馬", w: 56, h: 134, stripes: [["#78350F", 20], ["#FFFFFF", 56], ["#1E293B", 24]] }] },
    { answer: "灌籃高手", hint: "青春熱血・湘北五虎", desc: "紅髮櫻木花道與黑髮流川楓！", chars: [{ name: "櫻木", w: 56, h: 132, stripes: [["#DC2626", 22], ["#FDE68A", 16], ["#EF4444", 38], ["#111827", 24]] }, { name: "流川", w: 54, h: 130, stripes: [["#111827", 22], ["#FDE68A", 16], ["#EF4444", 38], ["#111827", 24]] }] },
    { answer: "排球少年", hint: "熱血排球・烏野高校", desc: "橘髮日向翔陽與黑髮影山飛雄！", chars: [{ name: "日向", w: 50, h: 114, stripes: [["#F97316", 24], ["#111827", 46], ["#F97316", 14], ["#111827", 16]] }, { name: "影山", w: 54, h: 128, stripes: [["#111827", 22], ["#1E293B", 48], ["#F97316", 14], ["#111827", 16]] }] },
    { answer: "獵人", hint: "王道冒險・小傑與奇犽", desc: "綠衣小傑與白藍奇犽！", chars: [{ name: "小傑", w: 50, h: 116, stripes: [["#111827", 22], ["#16A34A", 52], ["#F97316", 26]] }, { name: "奇犽", w: 50, h: 116, stripes: [["#F8FAFC", 24], ["#FFFFFF", 24], ["#1E3A8A", 52]] }] },
    { answer: "死神", hint: "經典三本柱・斬魄刀", desc: "橘髮黑和服黑崎一護與白披風露琪亞！", chars: [{ name: "一護", w: 54, h: 130, stripes: [["#F97316", 22], ["#111827", 62], ["#FFFFFF", 16]] }, { name: "露琪亞", w: 46, h: 112, stripes: [["#111827", 22], ["#FFFFFF", 30], ["#111827", 48]] }] },
    { answer: "葬送的芙莉蓮", hint: "療癒奇幻・精靈法師", desc: "白金芙莉蓮、紫黑費倫與藍髮修塔爾克！", chars: [{ name: "芙莉蓮", w: 50, h: 118, stripes: [["#F8FAFC", 34], ["#FACC15", 10], ["#FFFFFF", 56]] }, { name: "費倫", w: 52, h: 124, stripes: [["#9333EA", 28], ["#FFFFFF", 26], ["#1E293B", 46]] }, { name: "修塔爾克", w: 56, h: 130, stripes: [["#DC2626", 24], ["#FFFFFF", 36], ["#111827", 40]] }] },
    { answer: "我的英雄學院", hint: "熱血校園・雄英高中", desc: "綠谷出久與爆炸頭爆豪勝己！", chars: [{ name: "綠谷", w: 52, h: 120, stripes: [["#15803D", 24], ["#16A34A", 48], ["#DC2626", 28]] }, { name: "爆豪", w: 54, h: 126, stripes: [["#FDE047", 22], ["#111827", 36], ["#F97316", 42]] }] },
    { answer: "鏈鋸人", hint: "黑暗奇幻・公安對魔特異4課", desc: "黃髮電次與橘色波奇塔！", chars: [{ name: "電次", w: 52, h: 126, stripes: [["#FACC15", 22], ["#FFFFFF", 34], ["#111827", 44]] }, { name: "波奇塔", w: 46, h: 78, stripes: [["#F97316", 75], ["#94A3B8", 25]] }] },
    { answer: "肌肉魔法使", hint: "爆笑奇幻・愛吃泡芙", desc: "黑髮黃線袍馬修與奶油泡芙色！", chars: [{ name: "馬修", w: 56, h: 128, stripes: [["#111827", 22], ["#FACC15", 10], ["#1E293B", 68]] }, { name: "泡芙", w: 42, h: 66, stripes: [["#FDE68A", 65], ["#FFFFFF", 35]] }] },
    { answer: "我推的孩子", hint: "話題神作・偶像星野愛", desc: "紫紅雙眸星野愛、金髮阿奎亞與露比！", chars: [{ name: "星野愛", w: 52, h: 126, stripes: [["#7E22CE", 32], ["#EC4899", 40], ["#1E1B4B", 28]] }, { name: "阿奎亞", w: 52, h: 126, stripes: [["#FDE047", 24], ["#1E3A8A", 52], ["#111827", 24]] }, { name: "露比", w: 48, h: 118, stripes: [["#FDE047", 26], ["#FFFFFF", 42], ["#EC4899", 32]] }] },
    { answer: "膽大黨", hint: "超自然爆笑・高速婆婆", desc: "紅白制服小桃、黑白厄卡倫與招財貓高速婆婆！", chars: [{ name: "小桃", w: 50, h: 120, stripes: [["#78350F", 24], ["#FFFFFF", 34], ["#F472B6", 42]] }, { name: "厄卡倫", w: 50, h: 120, stripes: [["#111827", 28], ["#DC2626", 14], ["#1E293B", 58]] }, { name: "高速婆婆", w: 42, h: 74, stripes: [["#FFFFFF", 65], ["#EF4444", 35]] }] },
    { answer: "真珠美人魚", hint: "童年神曲・粉色珍珠音調", desc: "粉紅露亞、水藍波音與碧綠莉娜！", chars: [{ name: "露亞", w: 48, h: 116, stripes: [["#FACC15", 26], ["#EC4899", 74]] }, { name: "波音", w: 48, h: 116, stripes: [["#38BDF8", 26], ["#0284C7", 74]] }, { name: "莉娜", w: 48, h: 116, stripes: [["#22C55E", 26], ["#15803D", 74]] }] },
    { answer: "玩偶遊戲", hint: "童年經典・倉田紗南", desc: "大蝴蝶結棕髮紗南與冷酷羽山秋人！", chars: [{ name: "紗南", w: 50, h: 116, stripes: [["#DC2626", 16], ["#78350F", 22], ["#FFFFFF", 34], ["#1E3A8A", 28]] }, { name: "羽山", w: 52, h: 122, stripes: [["#92400E", 22], ["#1E293B", 46], ["#64748B", 32]] }] },
    { answer: "麵包超人", hint: "日本經典・飛天紅披風", desc: "圓臉紅頰麵包超人、細菌人與紅精靈！", chars: [{ name: "麵包超人", w: 56, h: 112, stripes: [["#D97706", 44], ["#DC2626", 36], ["#FACC15", 20]] }, { name: "細菌人", w: 52, h: 110, stripes: [["#111827", 52], ["#FFFFFF", 22], ["#7E22CE", 26]] }, { name: "紅精靈", w: 48, h: 108, stripes: [["#F97316", 48], ["#FFFFFF", 22], ["#EF4444", 30]] }] }
  ],
  distractors: "海綿寶寶派大星飛天小女警哆啦A夢探險活寶蠟筆小新鬼滅之刃我們這一家航海王寶可夢名偵探柯南間諜家家酒咒術迴戰火影忍者七龍珠怪獸電力公司玩具總動員冰雪奇緣櫻桃小丸子天兵公園庫洛魔法使神隱少女烏龍派出所辛普森家庭進擊的巨人魔女湯姆貓傑利鼠小小兵史瑞克動物方城市超人特攻隊大英雄天團馴龍高手功夫熊貓小熊維尼米奇妙妙屋史迪奇膽小狗英雄阿甘妙世界少年悍將南方四賤客瑞克與莫蒂豆豆先生粉紅豬小妹天線寶寶神奇寶貝數碼寶貝遊戲王灌籃高手排球少年獵人死神葬送芙莉蓮我的英雄學院鏈鋸人肌肉魔法使我推的孩子膽大黨真珠美人魚玩偶遊戲麵包超人"
};

window.SKETCH_MEMORY_GAME_DATA = {
  categories: {
    animal: [
      "長頸鹿", "企鵝", "章魚", "烏龜", "貓咪", "大象", "蝸牛", "蝴蝶", "螃蟹", "鯊魚",
      "恐龍", "兔子", "獅子", "青蛙", "無尾熊", "海豚", "長毛象", "貓頭鷹", "啄木鳥", "刺蝟",
      "袋鼠", "河馬", "猩猩", "松鼠"
    ],
    food: [
      "珍珠奶茶", "香蕉", "西瓜", "披薩", "熱狗", "漢堡", "冰淇淋", "蘋果", "草莓", "鳳梨",
      "葡萄", "酪梨", "壽司", "拉麵", "蛋包飯", "甜甜圈", "可頌", "荷包蛋", "起司", "蘿蔔",
      "玉米", "茄子", "櫻桃", "橘子"
    ],
    sport: [
      "籃球", "足球", "棒球", "網球", "羽毛球", "桌球", "排球", "高爾夫球", "保齡球", "拳擊手套",
      "跳繩", "啞鈴", "滑板", "衝浪板", "游泳蛙鏡", "滑雪板", "射箭弓", "西洋劍", "瑜珈墊", "金牌",
      "哨子", "計時器", "籃框", "球棒"
    ],
    item: [
      "電風扇", "飛機", "仙人掌", "高腳杯", "雨傘", "腳踏車", "太陽眼鏡", "火箭", "燈泡", "剪刀",
      "眼鏡", "鑰匙", "吉他", "相機", "時鐘", "吹風機", "馬桶", "牙刷", "拖鞋", "微波爐",
      "手機", "耳機", "書包", "皇冠"
    ]
  }
};
