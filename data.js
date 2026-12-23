// 港日通 (Kōnichi-Go!) — 香港人學日文資料庫 (地道廣東話版)

const SEION_DATA = [
  // あ行
  {
    id: 'a', row: 'あ行', rowName: 'あ行 (母音)', col: 'a',
    hira: 'あ', kata: 'ア', romaji: 'a',
    hkPron: '阿 (aa1)',
    pronTip: '口張開自然發「阿」音，比廣東話「呀」細聲少少、短促清晰。',
    origin: '平假名由漢字「安」草書演變；片假名由「阿」字左邊嘅耳仔旁演變。',
    mnemonic: '平假名「あ」似一個女仔安坐交叉腳；片假名「ア」好似寫緊「阿」字個部首，讀「阿 (a)」！',
    words: [
      { jp: 'あさ', kanji: '朝', romaji: 'asa', hk: '朝早' },
      { jp: 'あめ', kanji: '雨', romaji: 'ame', hk: '落雨／糖' },
      { jp: 'あり', kanji: '蟻', romaji: 'ari', hk: '螞蟻' }
    ]
  },
  {
    id: 'i', row: 'あ行', rowName: 'あ行 (母音)', col: 'i',
    hira: 'い', kata: 'イ', romaji: 'i',
    hkPron: '衣 (ji1)',
    pronTip: '嘴角向兩邊微微拉開，好似笑住講「衣」字咁。',
    origin: '平假名由「以」字演變；片假名由「伊」字嘅企人旁「亻」演變。',
    mnemonic: '「い」兩筆好似「以」字左邊；「イ」直頭係企人旁「亻」，見到企人就諗起「伊人 (i)」！',
    words: [
      { jp: 'いぬ', kanji: '犬', romaji: 'inu', hk: '狗仔' },
      { jp: 'いちご', kanji: '苺', romaji: 'ichigo', hk: '士多啤梨' },
      { jp: 'いいえ', kanji: 'いいえ', romaji: 'iie', hk: '唔係／唔使客氣' }
    ]
  },
  {
    id: 'u', row: 'あ行', rowName: 'あ行 (母音)', col: 'u',
    hira: 'う', kata: 'ウ', romaji: 'u',
    hkPron: '烏 (wu1)',
    pronTip: '🔥港人必意：日文「う」個嘴唇係平嘅，千祈唔好似廣東話「烏」咁嘟起個嘴！',
    origin: '平假名同片假名都係由漢字「宇」嘅寶蓋頭「宀」演變出嚟。',
    mnemonic: '「う」似一隻彎低腰嘅袋鼠；「ウ」似「宇」字個寶蓋頭，讀「宇/烏 (u)」！',
    words: [
      { jp: 'うみ', kanji: '海', romaji: 'umi', hk: '大海' },
      { jp: 'うし', kanji: '牛', romaji: 'ushi', hk: '牛' },
      { jp: 'うた', kanji: '歌', romaji: 'uta', hk: '歌' }
    ]
  },
  {
    id: 'e', row: 'あ行', rowName: 'あ行 (母音)', col: 'e',
    hira: 'え', kata: 'エ', romaji: 'e',
    hkPron: 'え (e1 / 似英文 egg 頭音)',
    pronTip: '介乎廣東話「衣」同「呀」之間，似廣東話嘆氣「唉 (e)」嘅前半段口型。',
    origin: '平假名由「衣」字演變；片假名由「江」字右邊嘅「工」演變。',
    mnemonic: '平假名「え」似「衣」字連筆；片假名「エ」直頭係「工」字，搭「エ」レベーター（電梯 Elevator）讀 e！',
    words: [
      { jp: 'えき', kanji: '駅', romaji: 'eki', hk: '車站' },
      { jp: 'えび', kanji: '海老', romaji: 'ebi', hk: '蝦' },
      { jp: 'えん', kanji: '円', romaji: 'en', hk: '日圓 (Yen)' }
    ]
  },
  {
    id: 'o', row: 'あ行', rowName: 'あ行 (母音)', col: 'o',
    hira: 'お', kata: 'オ', romaji: 'o',
    hkPron: '柯 (o1)',
    pronTip: '口型圓少少，發廣東話「柯」或「哦」音，保持嘴型唔好郁。',
    origin: '平假名同片假名都係由漢字「於」嘅左邊演變。',
    mnemonic: '「お」似打高爾夫球一桿入洞叫「哦 (o)！」；「オ」似「才」字，好有才華讀 o！',
    words: [
      { jp: 'おちゃ', kanji: 'お茶', romaji: 'ocha', hk: '茶' },
      { jp: 'おかし', kanji: 'お菓子', romaji: 'okashi', hk: '零食／甜品' },
      { jp: 'おにぎり', kanji: 'お握り', romaji: 'onigiri', hk: '飯糰' }
    ]
  },

  // か行
  {
    id: 'ka', row: 'か行', rowName: 'か行 (k)', col: 'a',
    hira: 'か', kata: 'カ', romaji: 'ka',
    hkPron: '卡 (kaa1)',
    pronTip: '好似廣東話「卡」或者「家」音，送氣唔使太重。',
    origin: '平假名同片假名都係由漢字「加」演變（片假名取左邊「力」）。',
    mnemonic: '「か」係「加」字簡化，「カ」直頭係「力」字，加多一點力就「卡 (ka)」住咗！',
    words: [
      { jp: 'かさ', kanji: '傘', romaji: 'kasa', hk: '遮（雨傘）' },
      { jp: 'かばん', kanji: '鞄', romaji: 'kaban', hk: '袋／背囊' },
      { jp: 'かに', kanji: '蟹', romaji: 'kani', hk: '蟹' }
    ]
  },
  {
    id: 'ki', row: 'か行', rowName: 'か行 (k)', col: 'i',
    hira: 'き', kata: 'キ', romaji: 'ki',
    hkPron: '傾 (kei1 / 英文 key)',
    pronTip: '讀音同英文「key（鎖匙）」幾乎一樣！',
    origin: '由漢字「幾」演變出嚟。注意印刷體下便連住，手寫體係分開嘅！',
    mnemonic: '「き」同「キ」個樣超似一條古董鎖匙（Key），鎖匙英文就係讀 ki！',
    words: [
      { jp: 'きっぷ', kanji: '切符', romaji: 'kippu', hk: '車飛／門票' },
      { jp: 'きもの', kanji: '着物', romaji: 'kimono', hk: '和服' },
      { jp: 'き', kanji: '木', romaji: 'ki', hk: '樹木' }
    ]
  },
  {
    id: 'ku', row: 'か行', rowName: 'か行 (k)', col: 'u',
    hira: 'く', kata: 'ク', romaji: 'ku',
    hkPron: '箍 (ku1)',
    pronTip: '記住 u 段嘴唇唔好嘟太出，輕輕讀「箍」。',
    origin: '由漢字「久」演變出嚟。',
    mnemonic: '「く」似小於符號 `<`，少過人哋所以慘到「哭 (ku)」；「ク」係「久」字斬走最後一筆！',
    words: [
      { jp: 'くつ', kanji: '靴', romaji: 'kutsu', hk: '鞋' },
      { jp: 'くるま', kanji: '車', romaji: 'kuruma', hk: '車' },
      { jp: 'くすり', kanji: '薬', romaji: 'kusuri', hk: '藥' }
    ]
  },
  {
    id: 'ke', row: 'か行', rowName: 'か行 (k)', col: 'e',
    hira: 'け', kata: 'ケ', romaji: 'ke',
    hkPron: '騎 (ke1)',
    pronTip: '由 k + e 拼出嚟，似廣東話「劇」去掉入聲尾或者「茄」音。',
    origin: '平假名由「計」演變；片假名由「介」字演變。',
    mnemonic: '「け」似「計」字；「ケ」似竹字頭一邊，記住去日本食拉麵買飛部機叫「食券 (shokken)」，讀 ke！',
    words: [
      { jp: 'けいたい', kanji: '携帯', romaji: 'keitai', hk: '手提電話' },
      { jp: 'けしき', kanji: '景色', romaji: 'keshiki', hk: '風景' },
      { jp: 'ケーキ', kanji: 'ケーキ', romaji: 'kēki', hk: '蛋糕 (Cake)' }
    ]
  },
  {
    id: 'ko', row: 'か行', rowName: 'か行 (k)', col: 'o',
    hira: 'こ', kata: 'コ', romaji: 'ko',
    hkPron: '哥 (ko1)',
    pronTip: '似廣東話「哥」或「歌」，但聲母係輕送氣 k。',
    origin: '平假名同片假名都係由漢字「己」演變。',
    mnemonic: '「こ」上下兩條線，「コ」係三邊方框，兩個夾埋就係「己」字，讀「哥 (ko)」！',
    words: [
      { jp: 'ここ', kanji: '此処', romaji: 'koko', hk: '呢度' },
      { jp: 'こども', kanji: '子供', romaji: 'kodomo', hk: '細路仔' },
      { jp: 'コーヒー', kanji: '珈琲', romaji: 'kōhī', hk: '咖啡' }
    ]
  },

  // さ行
  {
    id: 'sa', row: 'さ行', rowName: 'さ行 (s)', col: 'a',
    hira: 'さ', kata: 'サ', romaji: 'sa',
    hkPron: '沙 (saa1)',
    pronTip: '好似廣東話「沙」或者「三」冇鼻音尾。',
    origin: '平假名由「左」演變；片假名由「散」字草字頭演變。',
    mnemonic: '「さ」同「き」好似，少咗條橫線；「サ」似草字頭「艹」，草地上面食「沙律 (sarada)」讀 sa！',
    words: [
      { jp: 'さくら', kanji: '桜', romaji: 'sakura', hk: '櫻花' },
      { jp: 'さかな', kanji: '魚', romaji: 'sakana', hk: '魚' },
      { jp: 'さしみ', kanji: '刺身', romaji: 'sashimi', hk: '刺身／魚生' }
    ]
  },
  {
    id: 'shi', row: 'さ行', rowName: 'さ行 (s)', col: 'i',
    hira: 'し', kata: 'シ', romaji: 'shi',
    hkPron: '詩 (si1 / 少少捲氣似英文 she)',
    pronTip: '🔥注意：日文冇 si 音，係發 shi（似英文 she，但舌頭放鬆平擺）。',
    origin: '由漢字「之」演變。',
    mnemonic: '「し」似飲管吸珍珠奶茶「嘶 (shi)」一聲；「シ」係三點水打橫向右上挑（記住：シ由左向右挑，ツ由上向下撇）！',
    words: [
      { jp: 'すし', kanji: '寿司', romaji: 'sushi', hk: '壽司' },
      { jp: 'しか', kanji: '鹿', romaji: 'shika', hk: '奈良鹿' },
      { jp: 'しんかんせん', kanji: '新幹線', romaji: 'shinkansen', hk: '新幹線' }
    ]
  },
  {
    id: 'su', row: 'さ行', rowName: 'さ行 (s)', col: 'u',
    hira: 'す', kata: 'ス', romaji: 'su',
    hkPron: '思／蘇之間 (su1)',
    pronTip: '🔥港人必意：千祈唔好讀成嘟晒嘴嘅「蘇」！嘴唇放平，發「思」同「蘇」中間嘅音。',
    origin: '平假名由「寸」演變；片假名由「須」演變。',
    mnemonic: '「す」中間有個圈好似條拉麵掛喺筷子度「嗦 (su)」一聲吸入口；「ス」似一個人跑步對腳！',
    words: [
      { jp: 'すいか', kanji: '西瓜', romaji: 'suika', hk: '西瓜 (亦係日本西瓜卡 Suica)' },
      { jp: 'すきやき', kanji: 'すき焼き', romaji: 'sukiyaki', hk: '壽喜燒' },
      { jp: 'すみません', kanji: '済みません', romaji: 'sumimasen', hk: '唔該／對唔住' }
    ]
  },
  {
    id: 'se', row: 'さ行', rowName: 'さ行 (s)', col: 'e',
    hira: 'せ', kata: 'セ', romaji: 'se',
    hkPron: '些 (se1)',
    pronTip: '同廣東話「些」少嘅「些」幾乎一樣！',
    origin: '平假名同片假名都係由漢字「世」演變，香港人一眼就認得！',
    mnemonic: '「せ」同「セ」直頭係「世」字少咗一兩筆，「世界 (sekai)」嘅世就讀 se！',
    words: [
      { jp: 'せんせい', kanji: '先生', romaji: 'sensei', hk: '老師／醫生' },
      { jp: 'せかい', kanji: '世界', romaji: 'sekai', hk: '世界' },
      { jp: 'セール', kanji: 'セール', romaji: 'sēru', hk: '大減價 (Sale)' }
    ]
  },
  {
    id: 'so', row: 'さ行', rowName: 'さ行 (s)', col: 'o',
    hira: 'そ', kata: 'ソ', romaji: 'so',
    hkPron: '梳 (so1)',
    pronTip: '同廣東話「梳」頭嘅「梳」音一樣！',
    origin: '由漢字「曽（曾）」上面嘅兩點演變。',
    mnemonic: '「そ」似 Z 加 C 彎彎曲曲嘅拉麵；「ソ」係由上向下撇（小心唔好同「ン(n)」撈亂，ソ係頭頂兩點向下）！',
    words: [
      { jp: 'そら', kanji: '空', romaji: 'sora', hk: '天空' },
      { jp: 'そば', kanji: '蕎麦', romaji: 'soba', hk: '蕎麥麵' },
      { jp: 'ソフト', kanji: 'ソフト', romaji: 'sofuto', hk: '軟雪糕 (Soft cream)' }
    ]
  },

  // た行
  {
    id: 'ta', row: 'た行', rowName: 'た行 (t)', col: 'a',
    hira: 'た', kata: 'タ', romaji: 'ta',
    hkPron: '他 (taa1)',
    pronTip: '同廣東話「他」一樣！',
    origin: '平假名由「太」演變；片假名由「多」字上半部演變。',
    mnemonic: '「た」左邊似「太」，右邊似「こ」，合埋似英文「ta」；「タ」就係「夕」陽西下見「他 (ta)」！',
    words: [
      { jp: 'たまご', kanji: '卵', romaji: 'tamago', hk: '雞蛋／玉子' },
      { jp: 'たこやき', kanji: 'たこ焼き', romaji: 'takoyaki', hk: '章魚燒' },
      { jp: 'タクシー', kanji: 'タクシー', romaji: 'takushī', hk: '的士 (Taxi)' }
    ]
  },
  {
    id: 'chi', row: 'た行', rowName: 'た行 (t)', col: 'i',
    hira: 'ち', kata: 'チ', romaji: 'chi',
    hkPron: '痴 (ci1)',
    pronTip: '🔥注意：日文冇 ti 音，呢個字讀 chi（廣東話「痴」線個「痴」）。',
    origin: '平假名由「知」演變；片假名由「千」演變。',
    mnemonic: '「ち」好似阿拉伯數字「5」，五千蚊唔見咗好「痴 (chi)」線；「チ」直頭係漢字「千」字！',
    words: [
      { jp: 'ちかてつ', kanji: '地下鉄', romaji: 'chikatetsu', hk: '地鐵' },
      { jp: 'ちず', kanji: '地図', romaji: 'chizu', hk: '地圖' },
      { jp: 'チーズ', kanji: 'チーズ', romaji: 'chīzu', hk: '芝士 (Cheese)' }
    ]
  },
  {
    id: 'tsu', row: 'た行', rowName: 'た行 (t)', col: 'u',
    hira: 'つ', kata: 'ツ', romaji: 'tsu',
    hkPron: '次／茲 (ci1 / cu1)',
    pronTip: '🔥注意：日文冇 tu 音，讀 tsu（似廣東話「次」同「豬」之間，嘴唇放平）。細寫「っ/ッ」係促音（停頓半拍）。',
    origin: '由漢字「川」或「州」演變。',
    mnemonic: '「つ」似一隻彎起嘅蝦米；「ツ」係三點由上往下跌落嚟（好似海嘯 Tsunami 啲水由上衝落嚟）！',
    words: [
      { jp: 'つき', kanji: '月', romaji: 'tsuki', hk: '月亮' },
      { jp: 'つくえ', kanji: '机', romaji: 'tsukue', hk: '書枱' },
      { jp: 'ツアー', kanji: 'ツアー', romaji: 'tsuā', hk: '旅行團 (Tour)' }
    ]
  },
  {
    id: 'te', row: 'た行', rowName: 'た行 (t)', col: 'e',
    hira: 'て', kata: 'テ', romaji: 'te',
    hkPron: '爹 (te1)',
    pronTip: 't + e 拼出嚟，似廣東話「踢」去掉 k 尾。',
    origin: '由漢字「天」演變。',
    mnemonic: '「て」似翼展開飛上「天」；「テ」似郵政符號「〒」或者「天」字變形，日文「手 (te)」就係呢個音！',
    words: [
      { jp: 'てがみ', kanji: '手紙', romaji: 'tegami', hk: '信件（⚠️唔係廁紙！）' },
      { jp: 'てんぷら', kanji: '天ぷら', romaji: 'tenpura', hk: '天婦羅' },
      { jp: 'テレビ', kanji: 'テレビ', romaji: 'terebi', hk: '電視 (TV)' }
    ]
  },
  {
    id: 'to', row: 'た行', rowName: 'た行 (t)', col: 'o',
    hira: 'と', kata: 'ト', romaji: 'to',
    hkPron: '拖 (to1)',
    pronTip: '同廣東話「拖」手嘅「拖」音一樣！',
    origin: '由漢字「止」演變。',
    mnemonic: '「と」似人隻腳趾公踩到刺；「ト」直頭係「卜」字（蘿蔔頭），拔蘿蔔要用力「拖 (to)」出嚟！',
    words: [
      { jp: 'とけい', kanji: '時計', romaji: 'tokei', hk: '鐘／手錶' },
      { jp: 'とり', kanji: '鳥', romaji: 'tori', hk: '雀仔／雞肉' },
      { jp: 'トイレ', kanji: 'トイレ', romaji: 'toire', hk: '洗手間 (Toilet)' }
    ]
  },

  // な行
  {
    id: 'na', row: 'な行', rowName: 'な行 (n)', col: 'a',
    hira: 'な', kata: 'ナ', romaji: 'na',
    hkPron: '拿 (naa1)',
    pronTip: '鼻音 n 開頭，千祈唔好懶音讀咗做 l（唔係「啦」，係「拿」）。',
    origin: '由漢字「奈」演變（片假名取頭兩筆「十」字變形）。',
    mnemonic: '「な」左邊係「十」右邊係一點加個結，源自「奈」良（Nara），去奈良餵鹿讀 na！',
    words: [
      { jp: 'なつ', kanji: '夏', romaji: 'natsu', hk: '夏天' },
      { jp: 'なまえ', kanji: '名前', romaji: 'namae', hk: '名字' },
      { jp: 'なっとう', kanji: '納豆', romaji: 'nattō', hk: '納豆' }
    ]
  },
  {
    id: 'ni', row: 'な行', rowName: 'な行 (n)', col: 'i',
    hira: 'に', kata: 'ニ', romaji: 'ni',
    hkPron: '呢 (ni1)',
    pronTip: '同廣東話「呢度」嘅「呢」一樣（注意用鼻音 n）。',
    origin: '由漢字「仁」演變，片假名直頭係漢字「二」！',
    mnemonic: '日文數字「二」就係讀「ni」！片假名「ニ」直頭係「二」，平假名「に」係「仁」字，超易記！',
    words: [
      { jp: 'にく', kanji: '肉', romaji: 'niku', hk: '肉' },
      { jp: 'にほん', kanji: '日本', romaji: 'nihon', hk: '日本' },
      { jp: 'にんじん', kanji: '人参', romaji: 'ninjin', hk: '紅蘿蔔（⚠️唔係人參！）' }
    ]
  },
  {
    id: 'nu', row: 'な行', rowName: 'な行 (n)', col: 'u',
    hira: 'ぬ', kata: 'ヌ', romaji: 'nu',
    hkPron: '奴 (nu1)',
    pronTip: 'n + u 音，嘴唇放平。',
    origin: '由漢字「奴」演變（片假名取右邊「又」字）。',
    mnemonic: '「ぬ」係「奴」字草書，尾端多個圈（小心同「め(me)」分開：ぬ有豬尾圈，め冇圈）；「ヌ」直頭係「又」字！',
    words: [
      { jp: 'いぬ', kanji: '犬', romaji: 'inu', hk: '狗仔' },
      { jp: 'ぬの', kanji: '布', romaji: 'nuno', hk: '布料' },
      { jp: 'ヌードル', kanji: 'ヌードル', romaji: 'nūdoru', hk: '杯麵／麵 (Noodle)' }
    ]
  },
  {
    id: 'ne', row: 'な行', rowName: 'な行 (n)', col: 'e',
    hira: 'ね', kata: 'ネ', romaji: 'ne',
    hkPron: '呢／咩之間 (ne1)',
    pronTip: '日文句尾成日加「ね (ne)」，相當於廣東話「係咪先～／㗎呵～」。',
    origin: '由漢字「祢」演變（片假名取左邊示字旁「礻」）。',
    mnemonic: '「ね」尾端有個圈，好似隻貓「ねこ (neko)」捲起條貓尾；「ネ」就係示字旁「礻」！',
    words: [
      { jp: 'ねこ', kanji: '猫', romaji: 'neko', hk: '貓貓' },
      { jp: 'ねだん', kanji: '値段', romaji: 'nedan', hk: '價錢' },
      { jp: 'ネクタイ', kanji: 'ネクタイ', romaji: 'nekutai', hk: '領呔 (Necktie)' }
    ]
  },
  {
    id: 'no', row: 'な行', rowName: 'な行 (n)', col: 'o',
    hira: 'の', kata: 'ノ', romaji: 'no',
    hkPron: '挪 (no1)',
    pronTip: '香港招牌最常見嘅字！相當於廣東話嘅「嘅」（例如：私の本＝我嘅書）。',
    origin: '由漢字「乃」嘅一撇演變。',
    mnemonic: '香港周街商場「優の良品」個「の」字！片假名「ノ」係一撇，好似禁止符號 `/` 講「No (no)」！',
    words: [
      { jp: 'のみもの', kanji: '飲み物', romaji: 'nomimono', hk: '飲品' },
      { jp: 'のり', kanji: '海苔', romaji: 'nori', hk: '紫菜' },
      { jp: 'ノート', kanji: 'ノート', romaji: 'nōto', hk: '筆記簿 (Note)' }
    ]
  },

  // は行
  {
    id: 'ha', row: 'は行', rowName: 'は行 (h)', col: 'a',
    hira: 'は', kata: 'ハ', romaji: 'ha',
    hkPron: '哈 (haa1)',
    pronTip: '平時讀「哈 (ha)」；⚠️但當佢做助詞（主題標記）嗰陣，要讀成「wa（娃）」！',
    origin: '平假名由「波」演變；片假名由「八」演變。',
    mnemonic: '「ハ」直頭係漢字「八」，八字鬍鬚「哈哈 (ha)」大笑！「は」上少一橫，注意唔好同「ほ(ho)」撈亂。',
    words: [
      { jp: 'はな', kanji: '花 / 鼻', romaji: 'hana', hk: '花朵／鼻哥' },
      { jp: 'はし', kanji: '箸 / 橋', romaji: 'hashi', hk: '筷子／橋' },
      { jp: 'はい', kanji: 'はい', romaji: 'hai', hk: '係／收到' }
    ]
  },
  {
    id: 'hi', row: 'は行', rowName: 'は行 (h)', col: 'i',
    hira: 'ひ', kata: 'ヒ', romaji: 'hi',
    hkPron: '希 (hei1)',
    pronTip: '氣流由舌面同上顎之間摩擦出嚟，似笑聲「嘻嘻 (hi)」。',
    origin: '由漢字「比」演變（片假名取右邊「匕」）。',
    mnemonic: '「ひ」似一個人「嘻嘻 (hi)」笑緊嘅嘴型；「ヒ」就係「比」字嘅一半（或者「匕」首）！',
    words: [
      { jp: 'ひと', kanji: '人', romaji: 'hito', hk: '人' },
      { jp: 'ひこうき', kanji: '飛行機', romaji: 'hikōki', hk: '飛機' },
      { jp: 'ひだり', kanji: '左', romaji: 'hidari', hk: '左邊' }
    ]
  },
  {
    id: 'fu', row: 'は行', rowName: 'は行 (h)', col: 'u',
    hira: 'ふ', kata: 'フ', romaji: 'fu',
    hkPron: '呼 (fu1 / 雙唇吹氣)',
    pronTip: '🔥港人必意：日文「ふ」唔係英文 f，上牙唔好咬下唇！係雙唇微合輕輕吹氣，好似吹凍碗熱湯「呼～」咁。',
    origin: '由漢字「不」演變。',
    mnemonic: '「ふ」似日本「富士山 (Fujisan)」個山頂雲霧；「フ」似「不」字嘅一角，讀「呼 (fu)」！',
    words: [
      { jp: 'ふじさん', kanji: '富士山', romaji: 'fujisan', hk: '富士山' },
      { jp: 'ふゆ', kanji: '冬', romaji: 'fuyu', hk: '冬天' },
      { jp: 'ふね', kanji: '船', romaji: 'fune', hk: '船' }
    ]
  },
  {
    id: 'he', row: 'は行', rowName: 'は行 (h)', col: 'e',
    hira: 'へ', kata: 'ヘ', romaji: 'he',
    hkPron: '嘿 (he1)',
    pronTip: '平時讀「he」；⚠️當佢做方向助詞（去邊度）嗰陣，要讀成「e」！',
    origin: '由漢字「部」嘅右邊演變。平假名同片假名幾乎一模一樣，最抵學！',
    mnemonic: '「へ」同「ヘ」兩兄弟長得一模一樣，好似「へ」呵笑彎咗嘅眼眉，買一送一超好記！',
    words: [
      { jp: 'へや', kanji: '部屋', romaji: 'heya', hk: '房間' },
      { jp: 'へび', kanji: '蛇', romaji: 'hebi', hk: '蛇' },
      { jp: 'ヘルメット', kanji: 'ヘルメット', romaji: 'herumetto', hk: '頭盔 (Helmet)' }
    ]
  },
  {
    id: 'ho', row: 'は行', rowName: 'は行 (h)', col: 'o',
    hira: 'ほ', kata: 'ホ', romaji: 'ho',
    hkPron: '賀 (ho1)',
    pronTip: '好似聖誕老人笑「Ho Ho Ho」，同廣東話「賀」聲母一樣。',
    origin: '由漢字「保」演變（片假名取右下角「木」字）。',
    mnemonic: '「ほ」比「は(ha)」頭頂多咗一橫（戴咗頂帽）；「ホ」直頭係「保」字下便個「木」字，保護讀 ho！',
    words: [
      { jp: 'ほん', kanji: '本', romaji: 'hon', hk: '書本' },
      { jp: 'ほし', kanji: '星', romaji: 'hoshi', hk: '星星' },
      { jp: 'ホテル', kanji: 'ホテル', romaji: 'hoteru', hk: '酒店 (Hotel)' }
    ]
  },

  // ま行
  {
    id: 'ma', row: 'ま行', rowName: 'ま行 (m)', col: 'a',
    hira: 'ま', kata: 'マ', romaji: 'ma',
    hkPron: '媽 (maa1)',
    pronTip: '同廣東話「阿媽」嘅「媽」一模一樣！',
    origin: '由漢字「末」或「万」演變。',
    mnemonic: '「ま」似「末」字連筆；「マ」似「万」字上半截，阿「媽 (ma)」俾一萬蚊你去日本！',
    words: [
      { jp: 'まど', kanji: '窓', romaji: 'mado', hk: '窗門' },
      { jp: 'まくら', kanji: '枕', romaji: 'makura', hk: '枕頭' },
      { jp: 'マスク', kanji: 'マスク', romaji: 'masuku', hk: '口罩 (Mask)' }
    ]
  },
  {
    id: 'mi', row: 'ま行', rowName: 'ま行 (m)', col: 'i',
    hira: 'み', kata: 'ミ', romaji: 'mi',
    hkPron: '咪 (mi1 / 音樂 Do Re Mi)',
    pronTip: '好似音樂簡譜「Do Re Mi」嘅「Mi」。',
    origin: '平假名由「美」演變；片假名由「三」演變。',
    mnemonic: '「み」似寫咗「21」歲好美麗；「ミ」係三條斜線，Do-Re-Mi 係第「三」個音，所以讀 mi！',
    words: [
      { jp: 'みず', kanji: '水', romaji: 'mizu', hk: '凍水' },
      { jp: 'みみ', kanji: '耳', romaji: 'mimi', hk: '耳仔' },
      { jp: 'みぎ', kanji: '右', romaji: 'migi', hk: '右邊' }
    ]
  },
  {
    id: 'mu', row: 'ま行', rowName: 'ま行 (m)', col: 'u',
    hira: 'む', kata: 'ム', romaji: 'mu',
    hkPron: '姆 (mu1)',
    pronTip: '雙唇合埋發 m + u，嘴唇唔使嘟太出。',
    origin: '平假名由「武」演變；片假名由「牟」嘅上半部演變。',
    mnemonic: '「む」似一隻牛個鼻環「哞 (mu)」一聲叫；「ム」直頭係「牟」字頭頂個「厶」！',
    words: [
      { jp: 'むし', kanji: '虫', romaji: 'mushi', hk: '昆蟲' },
      { jp: 'むりょう', kanji: '無料', romaji: 'muryō', hk: '免費（⚠️日本周街都見！）' },
      { jp: 'ゲーム', kanji: 'ゲーム', romaji: 'gēmu', hk: '打機／遊戲 (Game)' }
    ]
  },
  {
    id: 'me', row: 'ま行', rowName: 'ま行 (m)', col: 'e',
    hira: 'め', kata: 'メ', romaji: 'me',
    hkPron: '咩 (me1)',
    pronTip: '同廣東話「做咩呀」個「咩」好似！',
    origin: '由漢字「女」演變。',
    mnemonic: '「め」係「女」字草書，靚女對「眼 (me)」好靚（記住冇豬尾圈係め，有圈係ぬ）；「メ」似一把刀留低條疤痕！',
    words: [
      { jp: 'め', kanji: '目', romaji: 'me', hk: '眼' },
      { jp: 'めがね', kanji: '眼鏡', romaji: 'megane', hk: '眼鏡' },
      { jp: 'メニュー', kanji: 'メニュー', romaji: 'menyū', hk: '餐牌 (Menu)' }
    ]
  },
  {
    id: 'mo', row: 'ま行', rowName: 'ま行 (m)', col: 'o',
    hira: 'も', kata: 'モ', romaji: 'mo',
    hkPron: '摩 (mo1)',
    pronTip: '同廣東話「摩」天輪個「摩」一樣！做助詞嗰陣係「都／亦」嘅意思。',
    origin: '由漢字「毛」演變。',
    mnemonic: '「も」同「モ」都係漢字「毛」演變出嚟，「毛」就係讀 mo！平假名係先寫鈎再寫兩橫。',
    words: [
      { jp: 'もも', kanji: '桃', romaji: 'momo', hk: '水蜜桃' },
      { jp: 'もしもし', kanji: 'もしもし', romaji: 'moshimoshi', hk: '喂～（聽電話專用）' },
      { jp: 'モデル', kanji: 'モデル', romaji: 'moderu', hk: '模特兒 (Model)' }
    ]
  },

  // や行
  {
    id: 'ya', row: 'や行', rowName: 'や行 (y)', col: 'a',
    hira: 'や', kata: 'ヤ', romaji: 'ya',
    hkPron: '也 (jaa1)',
    pronTip: '同廣東話「也」或者「椰」頭音一樣。',
    origin: '由漢字「也」演變。',
    mnemonic: '「や」同「ヤ」直頭係漢字「也」字甩咗一兩筆，香港人望一眼就識讀「也 (ya)」！',
    words: [
      { jp: 'やま', kanji: '山', romaji: 'yama', hk: '山' },
      { jp: 'やさい', kanji: '野菜', romaji: 'yasai', hk: '蔬菜（⚠️唔係野生菜！）' },
      { jp: 'やすい', kanji: '安い', romaji: 'yasui', hk: '平（價錢抵）' }
    ]
  },
  {
    id: 'yu', row: 'や行', rowName: 'や行 (y)', col: 'u',
    hira: 'ゆ', kata: 'ユ', romaji: 'yu',
    hkPron: '要／魚 (ju1 / 英文 you)',
    pronTip: '讀音似英文「you」，嘴唇自然放平。日文漢字「湯」就係讀 yu（熱水／溫泉）。',
    origin: '由漢字「由」演變。',
    mnemonic: '「ゆ」似一條熱帶魚游水（You）；「ユ」似英文數字「1」坐喺地毯上，溫泉門口寫「ゆ」即係熱水！',
    words: [
      { jp: 'ゆき', kanji: '雪', romaji: 'yuki', hk: '雪' },
      { jp: 'ゆ', kanji: '湯', romaji: 'yu', hk: '熱水／溫泉（⚠️唔係飲嗰碗湯！）' },
      { jp: 'ゆびわ', kanji: '指輪', romaji: 'yubiwa', hk: '戒指' }
    ]
  },
  {
    id: 'yo', row: 'や行', rowName: 'や行 (y)', col: 'o',
    hira: 'よ', kata: 'ヨ', romaji: 'yo',
    hkPron: '喲 (jo1)',
    pronTip: '好似打招呼「Yo!」咁讀。句尾加「よ」代表提醒對方（「㗎／囉」）。',
    origin: '由漢字「与（與）」演變。',
    mnemonic: '「よ」似英文 Y+O 合體；「ヨ」似掉轉咗嘅英文 E，Hip-hop 歌手舉手講「Yo (yo)」！',
    words: [
      { jp: 'よる', kanji: '夜', romaji: 'yoru', hk: '夜晚' },
      { jp: 'よやく', kanji: '予約', romaji: 'yoyaku', hk: '預約／訂位' },
      { jp: 'ヨーグルト', kanji: 'ヨーグルト', romaji: 'yōguruto', hk: '乳酪 (Yogurt)' }
    ]
  },

  // ら行
  {
    id: 'ra', row: 'ら行', rowName: 'ら行 (r/l)', col: 'a',
    hira: 'ら', kata: 'ラ', romaji: 'ra',
    hkPron: '啦 (laa1)',
    pronTip: '🔥港人必意：日文 r 行完全唔捲舌！舌尖輕彈上牙齦，聽落同廣東話「啦 (la)」幾乎一樣！',
    origin: '由漢字「良」演變。',
    mnemonic: '「ら」似阿拉伯數字「5」戴帽；「ラ」似馬桶蓋，去「拉 (ra)」麵店食拉麵（ラーメン）！',
    words: [
      { jp: 'らいねん', kanji: '来年', romaji: 'rainen', hk: '出年（下年）' },
      { jp: 'ラーメン', kanji: '拉麺', romaji: 'rāmen', hk: '拉麵' },
      { jp: 'ラジオ', kanji: 'ラジオ', romaji: 'rajio', hk: '收音機 (Radio)' }
    ]
  },
  {
    id: 'ri', row: 'ら行', rowName: 'ら行 (r/l)', col: 'i',
    hira: 'り', kata: 'リ', romaji: 'ri',
    hkPron: '哩 (lei1)',
    pronTip: '讀起來好似廣東話「哩」或者「李」。',
    origin: '由漢字「利」右邊嘅立刀旁「刂」演變。',
    mnemonic: '「り」同「リ」兩兄弟都係立刀旁「刂」，「利 (ri)」益個利字邊，超易記！',
    words: [
      { jp: 'りんご', kanji: '林檎', romaji: 'ringo', hk: '蘋果' },
      { jp: 'りょこう', kanji: '旅行', romaji: 'ryokō', hk: '旅行' },
      { jp: 'りす', kanji: '栗鼠', romaji: 'risu', hk: '松鼠' }
    ]
  },
  {
    id: 'ru', row: 'ら行', rowName: 'ら行 (r/l)', col: 'u',
    hira: 'る', kata: 'ル', romaji: 'ru',
    hkPron: '嚕 (lu1)',
    pronTip: '似廣東話「嚕」，嘴唇放平。日文好多原形動詞都係以「る」結尾！',
    origin: '平假名由「留」演變；片假名由「流」字底部演變。',
    mnemonic: '「る」尾端打咗個圈（同「ろ(ro)」分開：る有圈＝留低個圈，ろ冇圈）；「ル」似漢字「儿」對腳行路！',
    words: [
      { jp: 'るす', kanji: '留守', romaji: 'rusu', hk: '唔喺屋企' },
      { jp: 'みる', kanji: '見る', romaji: 'miru', hk: '睇' },
      { jp: 'ルール', kanji: 'ルール', romaji: 'rūru', hk: '規則 (Rule)' }
    ]
  },
  {
    id: 're', row: 'ら行', rowName: 'ら行 (r/l)', col: 'e',
    hira: 'れ', kata: 'レ', romaji: 're',
    hkPron: '呢 (le1)',
    pronTip: '似廣東話「呢」或音樂 Do-Re-Mi 嘅「Re」。',
    origin: '由漢字「礼（禮）」演變。',
    mnemonic: '「れ」右邊向外剔出去，好似一個人鞠躬行「禮 (re)」；「レ」係一個剔號 `✓`！',
    words: [
      { jp: 'れきし', kanji: '歴史', romaji: 'rekishi', hk: '歷史' },
      { jp: 'れいぞうこ', kanji: '冷蔵庫', romaji: 'reizōko', hk: '雪櫃' },
      { jp: 'レモン', kanji: 'レモン', romaji: 'remon', hk: '檸檬 (Lemon)' }
    ]
  },
  {
    id: 'ro', row: 'ら行', rowName: 'ら行 (r/l)', col: 'o',
    hira: 'ろ', kata: 'ロ', romaji: 'ro',
    hkPron: '囉 (lo1)',
    pronTip: '似廣東話「囉」音。',
    origin: '由漢字「呂」演變。',
    mnemonic: '「ろ」似數字「3」（冇尾圈）；「ロ」直頭係一個「口」字，食燒肉（ロ一ス）用個口「囉 (ro)」！',
    words: [
      { jp: 'ろく', kanji: '六', romaji: 'roku', hk: '數字六 (6)' },
      { jp: 'ろうか', kanji: '廊下', romaji: 'rōka', hk: '走廊' },
      { jp: 'ロボット', kanji: 'ロボット', romaji: 'robotto', hk: '機械人 (Robot)' }
    ]
  },

  // わ行 & ん
  {
    id: 'wa', row: 'わ行', rowName: 'わ行 & ん', col: 'a',
    hira: 'わ', kata: 'ワ', romaji: 'wa',
    hkPron: '娃 (waa1)',
    pronTip: '同廣東話「哇／娃」一樣！',
    origin: '由漢字「和」演變。',
    mnemonic: '「わ」右邊圓潤大肚腩，見到日本「和牛 (wagyū)」流晒口水大叫「哇 (wa)！」；「ワ」似酒杯！',
    words: [
      { jp: 'わたし', kanji: '私', romaji: 'watashi', hk: '我' },
      { jp: 'わさび', kanji: '山葵', romaji: 'wasabi', hk: '芥末 (Wasabi)' },
      { jp: 'ワイン', kanji: 'ワイン', romaji: 'wain', hk: '紅酒／白酒 (Wine)' }
    ]
  },
  {
    id: 'wo', row: 'わ行', rowName: 'わ行 & ん', col: 'o',
    hira: 'を', kata: 'ヲ', romaji: 'wo',
    hkPron: '柯 (o1)',
    pronTip: '🔥重要：羅馬字打「wo」，但現代日文實際發音同「お (o)」一模一樣！專做賓語助詞（例如：ご飯を食べる＝食飯）。',
    origin: '由漢字「遠」演變。',
    mnemonic: '「を」似一個人踩緊滑板過欄杆大叫「Oh (o)！」專門用嚟連住動作同物件。',
    words: [
      { jp: 'みずをのむ', kanji: '水を飲む', romaji: 'mizu o nomu', hk: '飲水（を做助詞）' },
      { jp: 'ほんをよむ', kanji: '本を読む', romaji: 'hon o yomu', hk: '睇書（を做助詞）' }
    ]
  },
  {
    id: 'n', row: 'わ行', rowName: 'わ行 & ん', col: 'n',
    hira: 'ん', kata: 'ン', romaji: 'n',
    hkPron: '唔 (m / n / ng 鼻音)',
    pronTip: '🔥唯一唔可以單獨放字頭嘅撥音！跟住後面嘅字會變音：喺 b/p/m 前讀 m（似「唔」），喺 t/d/n 前讀 n，喺 k/g 前讀 ng。打字要打「nn」！',
    origin: '平假名由「无」演變；片假名由「爾」演變。',
    mnemonic: '「ん」個樣直頭係英文「n」；「ン」係單點由左往右上挑（記住：ン同シ都係向右上挑）！',
    words: [
      { jp: 'にほん', kanji: '日本', romaji: 'nihon', hk: '日本' },
      { jp: 'かばん', kanji: '鞄', romaji: 'kaban', hk: '袋／公事包' },
      { jp: 'パン', kanji: 'パン', romaji: 'pan', hk: '麵包' }
    ]
  }
];

// 濁音 (Dakuon - 20音) & 半濁音 (Handakuon - 5音)
const DAKUON_DATA = [
  // が行 (k -> g)
  { id: 'ga', row: 'が行', rowName: 'が行 (濁音 g)', col: 'a', hira: 'が', kata: 'ガ', romaji: 'ga', base: 'か', hkPron: '嘎 (gaa1)', pronTip: '由「か(ka)」加兩點（濁點）變成濁音 g，聲帶要震動。', words: [{ jp: 'がっこう', kanji: '学校', romaji: 'gakkō', hk: '學校' }, { jp: 'めがね', kanji: '眼鏡', romaji: 'megane', hk: '眼鏡' }] },
  { id: 'gi', row: 'が行', rowName: 'が行 (濁音 g)', col: 'i', hira: 'ぎ', kata: 'ギ', romaji: 'gi', base: 'き', hkPron: 'Gi (gi1)', pronTip: '由「き(ki)」加兩點變成 gi。', words: [{ jp: 'ぎんこう', kanji: '銀行', romaji: 'ginkō', hk: '銀行' }, { jp: 'うなぎ', kanji: '鰻', romaji: 'unagi', hk: '鰻魚' }] },
  { id: 'gu', row: 'が行', rowName: 'が行 (濁音 g)', col: 'u', hira: 'ぐ', kata: 'グ', romaji: 'gu', base: 'く', hkPron: '姑 (gu1)', pronTip: '由「く(ku)」加兩點變成 gu。', words: [{ jp: 'ぐんま', kanji: '群馬', romaji: 'gunma', hk: '群馬縣' }, { jp: 'グループ', kanji: 'グループ', romaji: 'gurūpu', hk: '群組 (Group)' }] },
  { id: 'ge', row: 'が行', rowName: 'が行 (濁音 g)', col: 'e', hira: 'げ', kata: 'ゲ', romaji: 'ge', base: 'け', hkPron: '嘅 (ge1)', pronTip: '由「け(ke)」加兩點變成 ge。', words: [{ jp: 'げんき', kanji: '元気', romaji: 'genki', hk: '精神／健康' }, { jp: 'ゲーム', kanji: 'ゲーム', romaji: 'gēmu', hk: '遊戲 (Game)' }] },
  { id: 'go', row: 'が行', rowName: 'が行 (濁音 g)', col: 'o', hira: 'ご', kata: 'ゴ', romaji: 'go', base: 'こ', hkPron: '哥 (go1)', pronTip: '由「こ(ko)」加兩點變成 go。', words: [{ jp: 'ごはん', kanji: 'ご飯', romaji: 'gohan', hk: '白飯／餐飯' }, { jp: 'にほんご', kanji: '日本語', romaji: 'nihongo', hk: '日文' }] },

  // ざ行 (s -> z/j)
  { id: 'za', row: 'ざ行', rowName: 'ざ行 (濁音 z)', col: 'a', hira: 'ざ', kata: 'ザ', romaji: 'za', base: 'さ', hkPron: '揸 (zaa1)', pronTip: '由「さ(sa)」加兩點變成 za。', words: [{ jp: 'ざっし', kanji: '雑誌', romaji: 'zasshi', hk: '雜誌' }, { jp: 'ぎんざ', kanji: '銀座', romaji: 'ginza', hk: '銀座' }] },
  { id: 'ji', row: 'ざ行', rowName: 'ざ行 (濁音 z)', col: 'i', hira: 'じ', kata: 'ジ', romaji: 'ji', base: 'し', hkPron: '知／芝 (zi1)', pronTip: '🔥注意：羅馬字係 ji（唔係 zi），似英文「G」或廣東話「芝」。', words: [{ jp: 'じかん', kanji: '時間', romaji: 'jikan', hk: '時間' }, { jp: 'ふじさん', kanji: '富士山', romaji: 'fujisan', hk: '富士山' }] },
  { id: 'zu', row: 'ざ行', rowName: 'ざ行 (濁音 z)', col: 'u', hira: 'ず', kata: 'ズ', romaji: 'zu', base: 'す', hkPron: '茲 (zu1)', pronTip: '由「す(su)」加兩點變成 zu。', words: [{ jp: 'みず', kanji: '水', romaji: 'mizu', hk: '凍水' }, { jp: 'ちず', kanji: '地図', romaji: 'chizu', hk: '地圖' }] },
  { id: 'ze', row: 'ざ行', rowName: 'ざ行 (濁音 z)', col: 'e', hira: 'ぜ', kata: 'ゼ', romaji: 'ze', base: 'せ', hkPron: '借 (ze1)', pronTip: '由「せ(se)」加兩點變成 ze。', words: [{ jp: 'かぜ', kanji: '風 / 風邪', romaji: 'kaze', hk: '風／感冒' }, { jp: 'ぜんぶ', kanji: '全部', romaji: 'zenbu', hk: '全部' }] },
  { id: 'zo', row: 'ざ行', rowName: 'ざ行 (濁音 z)', col: 'o', hira: 'ぞ', kata: 'ゾ', romaji: 'zo', base: 'そ', hkPron: '座 (zo1)', pronTip: '由「そ(so)」加兩點變成 zo。', words: [{ jp: 'かぞく', kanji: '家族', romaji: 'kazoku', hk: '屋企人' }, { jp: 'どうぞ', kanji: 'どうぞ', romaji: 'dōzo', hk: '請／唔該晒' }] },

  // だ行 (t -> d)
  { id: 'da', row: 'だ行', rowName: 'だ行 (濁音 d)', col: 'a', hira: 'だ', kata: 'ダ', romaji: 'da', base: 'た', hkPron: '打 (daa1)', pronTip: '由「た(ta)」加兩點變成 da。', words: [{ jp: 'だいがく', kanji: '大学', romaji: 'daigaku', hk: '大學' }, { jp: 'ともだち', kanji: '友達', romaji: 'tomodachi', hk: '朋友' }] },
  { id: 'di', row: 'だ行', rowName: 'だ行 (濁音 d)', col: 'i', hira: 'ぢ', kata: 'ヂ', romaji: 'ji (di)', base: 'ち', hkPron: '知 (zi1)', pronTip: '🔥發音同「じ(ji)」完全一樣！但電腦打字要打「di」，好少單字會用到。', words: [{ jp: 'はなぢ', kanji: '鼻血', romaji: 'hanaji', hk: '流鼻血' }] },
  { id: 'du', row: 'だ行', rowName: 'だ行 (濁音 d)', col: 'u', hira: 'づ', kata: 'ヅ', romaji: 'zu (du)', base: 'つ', hkPron: '茲 (zu1)', pronTip: '🔥發音同「ず(zu)」完全一樣！電腦打字要打「du」。', words: [{ jp: 'つづく', kanji: '続く', romaji: 'tsuzuku', hk: '繼續（待續）' }] },
  { id: 'de', row: 'だ行', rowName: 'だ行 (濁音 d)', col: 'e', hira: 'で', kata: 'デ', romaji: 'de', base: 'て', hkPron: '爹 (de1)', pronTip: '由「て(te)」加兩點變成 de。', words: [{ jp: 'でんしゃ', kanji: '電車', romaji: 'densha', hk: '電車／火車' }, { jp: 'でぐち', kanji: '出口', romaji: 'deguchi', hk: '出口' }] },
  { id: 'do', row: 'だ行', rowName: 'だ行 (濁音 d)', col: 'o', hira: 'ど', kata: 'ド', romaji: 'do', base: 'と', hkPron: '多 (do1)', pronTip: '由「と(to)」加兩點變成 do。', words: [{ jp: 'どこ', kanji: '何処', romaji: 'doko', hk: '邊度' }, { jp: 'ドア', kanji: 'ドア', romaji: 'doa', hk: '門 (Door)' }] },

  // ば行 (h -> b)
  { id: 'ba', row: 'ば行', rowName: 'ば行 (濁音 b)', col: 'a', hira: 'ば', kata: 'バ', romaji: 'ba', base: 'は', hkPron: '巴 (baa1)', pronTip: '由「は(ha)」加兩點變成 ba。', words: [{ jp: 'かばん', kanji: '鞄', romaji: 'kaban', hk: '袋' }, { jp: 'バス', kanji: 'バス', romaji: 'basu', hk: '巴士 (Bus)' }] },
  { id: 'bi', row: 'ば行', rowName: 'ば行 (濁音 b)', col: 'i', hira: 'び', kata: 'ビ', romaji: 'bi', base: 'ひ', hkPron: 'B (bi1)', pronTip: '由「ひ(hi)」加兩點變成 bi。', words: [{ jp: 'えび', kanji: '海老', romaji: 'ebi', hk: '蝦' }, { jp: 'ビール', kanji: 'ビール', romaji: 'bīru', hk: '啤酒 (Beer)' }] },
  { id: 'bu', row: 'ば行', rowName: 'ば行 (濁音 b)', col: 'u', hira: 'ぶ', kata: 'ブ', romaji: 'bu', base: 'ふ', hkPron: '步 (bu1)', pronTip: '由「ふ(fu)」加兩點變成 bu。', words: [{ jp: 'ぶたにく', kanji: '豚肉', romaji: 'butaniku', hk: '豬肉' }, { jp: 'あぶない', kanji: '危ない', romaji: 'abunai', hk: '危險' }] },
  { id: 'be', row: 'ば行', rowName: 'ば行 (濁音 b)', col: 'e', hira: 'べ', kata: 'ベ', romaji: 'be', base: 'へ', hkPron: '啤 (be1)', pronTip: '由「へ(he)」加兩點變成 be。', words: [{ jp: 'たべもの', kanji: '食べ物', romaji: 'tabemono', hk: '食物' }, { jp: 'べんとう', kanji: '弁当', romaji: 'bentō', hk: '便當／飯盒' }] },
  { id: 'bo', row: 'ば行', rowName: 'ば行 (濁音 b)', col: 'o', hira: 'ぼ', kata: 'ボ', romaji: 'bo', base: 'ほ', hkPron: '波 (bo1)', pronTip: '由「ほ(ho)」加兩點變成 bo。', words: [{ jp: 'ぼうし', kanji: '帽子', romaji: 'bōshi', hk: '帽' }, { jp: 'ボタン', kanji: 'ボタン', romaji: 'botan', hk: '掣／鈕扣 (Button)' }] },

  // ぱ行 (h -> p 半濁音)
  { id: 'pa', row: 'ぱ行', rowName: 'ぱ行 (半濁音 p)', col: 'a', hira: 'ぱ', kata: 'パ', romaji: 'pa', base: 'は', hkPron: '趴 (paa1)', pronTip: '右上角加細圈（半濁點）變成爆破音 p！', words: [{ jp: 'パン', kanji: 'パン', romaji: 'pan', hk: '麵包' }, { jp: 'パソコン', kanji: 'パソコン', romaji: 'pasokon', hk: '個人電腦 (PC)' }] },
  { id: 'pi', row: 'ぱ行', rowName: 'ぱ行 (半濁音 p)', col: 'i', hira: 'ぴ', kata: 'ピ', romaji: 'pi', base: 'ひ', hkPron: 'P (pi1)', pronTip: '由「ひ(hi)」加細圈變成 pi。', words: [{ jp: 'えんぴつ', kanji: '鉛筆', romaji: 'enpitsu', hk: '鉛筆' }, { jp: 'ピンク', kanji: 'ピンク', romaji: 'pinku', hk: '粉紅色 (Pink)' }] },
  { id: 'pu', row: 'ぱ行', rowName: 'ぱ行 (半濁音 p)', col: 'u', hira: 'ぷ', kata: 'プ', romaji: 'pu', base: 'ふ', hkPron: '鋪 (pu1)', pronTip: '由「ふ(fu)」加細圈變成 pu。', words: [{ jp: 'てんぷら', kanji: '天ぷら', romaji: 'tenpura', hk: '天婦羅' }, { jp: 'プレゼント', kanji: 'プレゼント', romaji: 'purezento', hk: '禮物 (Present)' }] },
  { id: 'pe', row: 'ぱ行', rowName: 'ぱ行 (半濁音 p)', col: 'e', hira: 'ぺ', kata: 'ペ', romaji: 'pe', base: 'へ', hkPron: 'Pe (pe1)', pronTip: '由「へ(he)」加細圈變成 pe。', words: [{ jp: 'ペン', kanji: 'ペン', romaji: 'pen', hk: '筆 (Pen)' }, { jp: 'ペット', kanji: 'ペット', romaji: 'petto', hk: '寵物 (Pet)' }] },
  { id: 'po', row: 'ぱ行', rowName: 'ぱ行 (半濁音 p)', col: 'o', hira: 'ぽ', kata: 'ポ', romaji: 'po', base: 'ほ', hkPron: '破 (po1)', pronTip: '由「ほ(ho)」加細圈變成 po。', words: [{ jp: 'さんぽ', kanji: '散歩', romaji: 'sanpo', hk: '散步' }, { jp: 'ポケット', kanji: 'ポケット', romaji: 'poketto', hk: '衫袋 (Pocket)' }] }
];

// 拗音 (Yōon - i段 + 細寫 ゃ/ゅ/ょ)
const YOON_DATA = [
  { id: 'kya', row: 'きゃ行', hira: 'きゃ', kata: 'キャ', romaji: 'kya', hkPron: '卡也 (kya)', word: 'きゃく (客) — 客人' },
  { id: 'kyu', row: 'きゃ行', hira: 'きゅ', kata: 'キュ', romaji: 'kyu', hkPron: 'Q (kyu)', word: 'きゅう (九) — 數字9' },
  { id: 'kyo', row: 'きゃ行', hira: 'きょ', kata: 'キョ', romaji: 'kyo', hkPron: 'kyo', word: 'きょうと (京都) — 京都' },

  { id: 'sha', row: 'しゃ行', hira: 'しゃ', kata: 'シャ', romaji: 'sha', hkPron: '沙 (sha)', word: 'しゃしん (写真) — 相片' },
  { id: 'shu', row: 'しゃ行', hira: 'しゅ', kata: 'シュ', romaji: 'shu', hkPron: '書 (shu)', word: 'しゅみ (趣味) — 興趣' },
  { id: 'sho', row: 'しゃ行', hira: 'しょ', kata: 'ショ', romaji: 'sho', hkPron: '梳 (sho)', word: 'しょうゆ (醤油) — 豉油' },

  { id: 'cha', row: 'ちゃ行', hira: 'ちゃ', kata: 'チャ', romaji: 'cha', hkPron: '叉 (cha)', word: 'おちゃ (お茶) — 茶' },
  { id: 'chu', row: 'ちゃ行', hira: 'ちゅ', kata: 'チュ', romaji: 'chu', hkPron: '超 (chu)', word: 'ちゅうごく (中国) — 中國' },
  { id: 'cho', row: 'ちゃ行', hira: 'ちょ', kata: 'チョ', romaji: 'cho', hkPron: '初 (cho)', word: 'ちょっと — 等陣／少少' },

  { id: 'nya', row: 'にゃ行', hira: 'にゃ', kata: 'ニャ', romaji: 'nya', hkPron: '喵 (nya)', word: 'にゃんこ — 貓貓（口語）' },
  { id: 'nyu', row: 'にゃ行', hira: 'にゅ', kata: 'ニュ', romaji: 'nyu', hkPron: 'New (nyu)', word: 'ぎゅうにゅう (牛乳) — 牛奶' },
  { id: 'nyo', row: 'にゃ行', hira: 'にょ', kata: 'ニョ', romaji: 'nyo', hkPron: 'nyo', word: 'きんぎょ (金魚) — 金魚' },

  { id: 'hya', row: 'ひゃ行', hira: 'ひゃ', kata: 'ヒャ', romaji: 'hya', hkPron: 'hya', word: 'ひゃく (百) — 一百' },
  { id: 'hyu', row: 'ひゃ行', hira: 'ひゅ', kata: 'ヒュ', romaji: 'hyu', hkPron: 'hyu', word: 'メニュー — 餐牌' },
  { id: 'hyo', row: 'ひゃ行', hira: 'ひょ', kata: 'ヒョ', romaji: 'hyo', hkPron: 'hyo', word: 'ひょう (表) — 表格' },

  { id: 'mya', row: 'みゃ行', hira: 'みゃ', kata: 'ミャ', romaji: 'mya', hkPron: 'mya', word: 'みゃく (脈) — 脈搏' },
  { id: 'myu', row: 'みゃ行', hira: 'みゅ', kata: 'ミュ', romaji: 'myu', hkPron: 'Music 頭音', word: 'ミュージック — 音樂' },
  { id: 'myo', row: 'みゃ行', hira: 'みょ', kata: 'ミョ', romaji: 'myo', hkPron: 'myo', word: 'みょうじ (名字) — 姓氏' },

  { id: 'rya', row: 'りゃ行', hira: 'りゃ', kata: 'リャ', romaji: 'rya', hkPron: 'rya', word: 'りゃく (略) — 簡略' },
  { id: 'ryu', row: 'りゃ行', hira: 'りゅ', kata: 'リュ', romaji: 'ryu', hkPron: 'ryu', word: 'りゅう (龍) — 龍' },
  { id: 'ryo', row: 'りゃ行', hira: 'りょ', kata: 'リョ', romaji: 'ryo', hkPron: 'ryo', word: 'りょこう (旅行) — 旅行' },

  { id: 'gya', row: 'ぎゃ行', hira: 'ぎゃ', kata: 'ギャ', romaji: 'gya', hkPron: 'gya', word: 'ぎゃく (逆) — 相反' },
  { id: 'gyu', row: 'ぎゃ行', hira: 'ぎゅ', kata: 'ギュ', romaji: 'gyu', hkPron: 'gyu', word: 'ぎゅうにく (牛肉) — 牛肉' },
  { id: 'gyo', row: 'ぎゃ行', hira: 'ぎょ', kata: 'ギョ', romaji: 'gyo', hkPron: 'gyo', word: 'ぎょうざ (餃子) — 餃子' },

  { id: 'ja', row: 'じゃ行', hira: 'じゃ', kata: 'ジャ', romaji: 'ja', hkPron: '渣 (ja)', word: 'じゃがいも — 薯仔' },
  { id: 'ju', row: 'じゃ行', hira: 'じゅ', kata: 'ジュ', romaji: 'ju', hkPron: '豬 (ju)', word: 'ジュース — 果汁 (Juice)' },
  { id: 'jo', row: 'じゃ行', hira: 'じょ', kata: 'ジョ', romaji: 'jo', hkPron: '助 (jo)', word: 'じょうず (上手) — 叻／拿手' },

  { id: 'bya', row: 'びゃ行', hira: 'びゃ', kata: 'ビャ', romaji: 'bya', hkPron: 'bya', word: 'さんびゃく (三百) — 300' },
  { id: 'byu', row: 'びゃ行', hira: 'びゅ', kata: 'ビュ', romaji: 'byu', hkPron: 'byu', word: 'ビュッフェ — 自助餐' },
  { id: 'byo', row: 'びゃ行', hira: 'びょ', kata: 'ビョ', romaji: 'byo', hkPron: 'byo', word: 'びょういん (病院) — 醫院' },

  { id: 'pya', row: 'ぴゃ行', hira: 'ぴゃ', kata: 'ピャ', romaji: 'pya', hkPron: 'pya', word: 'ろっぴゃく (六百) — 600' },
  { id: 'pyu', row: 'ぴゃ行', hira: 'ぴゅ', kata: 'ピュ', romaji: 'pyu', hkPron: 'pyu', word: 'コンピュータ — 電腦' },
  { id: 'pyo', row: 'ぴゃ行', hira: 'ぴょ', kata: 'ピョ', romaji: 'pyo', hkPron: 'pyo', word: 'はっぴょう (発表) — 發表' }
];

// 港人常撈亂假名全攻略
const CONFUSING_KANA = [
  {
    title: '片假名大魔王：シ・ツ・ソ・ン',
    subtitle: '睇「點嘅排列方向」同「最後一筆由邊度掃去邊度」！',
    items: [
      { kana: 'シ', romaji: 'shi', hira: 'し', tip: '兩點打直排，長線由【左下向右上】挑上去（似し嘅方向）' },
      { kana: 'ツ', romaji: 'tsu', hira: 'つ', tip: '兩點打橫排喺頂，長線由【右上向左下】撇落嚟（似つ嘅方向）' },
      { kana: 'ソ', romaji: 'so', hira: 'そ', tip: '單點喺頂，長線由【上向下】撇落嚟' },
      { kana: 'ン', romaji: 'n', hira: 'ん', tip: '單點喺左邊，長線由【左下向右上】挑上去' }
    ]
  },
  {
    title: '平假名三姊妹：ね・れ・わ',
    subtitle: '左邊全部係「一棟加個Z」，淨係睇【右邊個尾】點收筆！',
    items: [
      { kana: 'ね', romaji: 'ne', kata: 'ネ', tip: '尾端【打個圈】（貓貓 neko 捲埋條尾）' },
      { kana: 'れ', romaji: 're', kata: 'レ', tip: '尾端【向外剔出去】（行禮鞠躬隻腳伸出）' },
      { kana: 'わ', romaji: 'wa', kata: 'ワ', tip: '右邊【圓潤向內收】（大肚腩哇 wa 一聲）' }
    ]
  },
  {
    title: '孖生兄弟：る vs ろ ／ ぬ vs め',
    subtitle: '有冇「豬尾圈」決定一切！',
    items: [
      { kana: 'る', romaji: 'ru', kata: 'ル', tip: '尾端【有圈】— 留(ru)低個圈' },
      { kana: 'ろ', romaji: 'ro', kata: 'ロ', tip: '尾端【冇圈】— 似數字 3' },
      { kana: 'ぬ', romaji: 'nu', kata: 'ヌ', tip: '尾端【有圈】— 奴(nu)字多條豬尾' },
      { kana: 'め', romaji: 'me', kata: 'メ', tip: '尾端【冇圈】— 女字草書（靚女對眼 me）' }
    ]
  },
  {
    title: '頭頂多一橫定少一橫：は・ほ・ま ／ あ・お',
    subtitle: '睇清楚頭頂有冇出頭！',
    items: [
      { kana: 'は', romaji: 'ha', kata: 'ハ', tip: '右邊只有【一橫】且會出頭' },
      { kana: 'ほ', romaji: 'ho', kata: 'ホ', tip: '右邊有【兩橫】且頭頂唔出頭（戴咗頂帽）' },
      { kana: 'あ', romaji: 'a', kata: 'ア', tip: '下面係交叉大圈（安字）' },
      { kana: 'お', romaji: 'o', kata: 'オ', tip: '一筆連落去打圈，右上角【多一點】' }
    ]
  }
];

// 基礎日文詞彙及旅遊常用句 (香港地道廣東話解說 — 108 句超齊全擴充版)
const VOCAB_DATA = [
  // ==================== 1. 👋 打招呼 & 禮貌 (greetings) ====================
  {
    id: 'v1', category: 'greetings', catName: '👋 打招呼 & 禮貌',
    jp: 'おはようございます', furigana: 'おはようございます', romaji: 'Ohayō gozaimasu',
    hkMeaning: '早晨！（禮貌版）',
    hkPron: '哦哈喲 哥揸衣媽思',
    tip: '朝早（約 10:30 前）見到酒店職員、店員、同事必講。同熟朋友可以齋講「おはよう (Ohayō)」。'
  },
  {
    id: 'v2', category: 'greetings', catName: '👋 打招呼 & 禮貌',
    jp: 'こんにちは', furigana: 'こんにちは', romaji: 'Konnichiwa',
    hkMeaning: '你好！（日頭見面用）',
    hkPron: '剛呢痴娃',
    tip: '⚠️最後一個字寫做「は」，但做助詞時一定要讀「wa（娃）」！由上晝 11 點幾到黃昏前都用得。'
  },
  {
    id: 'v3', category: 'greetings', catName: '👋 打招呼 & 禮貌',
    jp: 'こんばんは', furigana: 'こんばんは', romaji: 'Konbanwa',
    hkMeaning: '晚上好！（夜晚見面用）',
    hkPron: '剛班娃',
    tip: '天黑之後入小店、見朋友用，最後一個字同樣寫「は」讀「wa」。'
  },
  {
    id: 'v4', category: 'greetings', catName: '👋 打招呼 & 禮貌',
    jp: 'おやすみなさい', furigana: 'お休（やす）みなさい', romaji: 'Oyasuminasai',
    hkMeaning: '早抖／晚安！（臨瞓或散水講）',
    hkPron: '哦也思咪拿晒衣',
    tip: '同屋企人、旅伴臨瞓前講，或者夜晚飲完嘢各自返酒店道別都可以講。熟人短講「おやすみ (Oyasumi)」。'
  },
  {
    id: 'v5', category: 'greetings', catName: '👋 打招呼 & 禮貌',
    jp: 'ありがとうございます', furigana: 'ありがとうございます', romaji: 'Arigatō gozaimasu',
    hkMeaning: '唔該晒／多謝晒！',
    hkPron: '阿哩嘎多 哥揸衣媽思',
    tip: '買完嘢、店員幫咗你必講，萬用禮貌句！如果件事已經發生完（例如剛食完人哋請嘅嘢），可以講「ありがとうございました (Arigatō gozaimashita)」。'
  },
  {
    id: 'v6', category: 'greetings', catName: '👋 打招呼 & 禮貌',
    jp: 'すみません', furigana: 'すみません', romaji: 'Sumimasen',
    hkMeaning: '唔該／借借／唔好意思',
    hkPron: '思咪媽些唔',
    tip: '🔥遊日第一神句！完全等於香港人講「唔該」：叫店員落單、逼電車借過、問路開場白、甚至人哋讓路俾你都講得！'
  },
  {
    id: 'v7', category: 'greetings', catName: '👋 打招呼 & 禮貌',
    jp: 'ごめんなさい', furigana: 'ごめんなさい', romaji: 'Gomen nasai',
    hkMeaning: '對唔住！（真心道歉）',
    hkPron: '哥咩唔拿晒衣',
    tip: '如果不小心撞到人、踩到人對鞋，講呢句或者「すみません」微鞠躬就得。熟人之間短講「ごめん (Gomen)」。'
  },
  {
    id: 'v8', category: 'greetings', catName: '👋 打招呼 & 禮貌',
    jp: 'いただきます', furigana: 'いただきます', romaji: 'Itadakimasu',
    hkMeaning: '我開動喇！（開飯前講）',
    hkPron: '衣他打傾媽思',
    tip: '雙手合十喺食飯前或者試食前講，原意係「我領受呢份生命（食材）喇」。'
  },
  {
    id: 'v9', category: 'greetings', catName: '👋 打招呼 & 禮貌',
    jp: 'ごちそうさまでした', furigana: 'ごちそうさまでした', romaji: 'Gochisōsama deshita',
    hkMeaning: '多謝款待！（食飽離開餐廳講）',
    hkPron: '哥痴梳沙媽 爹詩他',
    tip: '喺拉麵店、壽司店、居酒屋食完行出門口同師傅店員講呢句，對方會超開心大聲回你「ありがとうございました」！'
  },
  {
    id: 'v10', category: 'greetings', catName: '👋 打招呼 & 禮貌',
    jp: 'だいじょうぶです', furigana: '大丈夫（だいじょうぶ）です', romaji: 'Daijōbu desu',
    hkMeaning: '冇問題／唔使喇唔該',
    hkPron: '大助步 爹思',
    tip: '進可攻退可守！人哋問你「有冇事？」答呢句代表「我冇事」；店員問你要唔要膠袋／收據，搖搖手講呢句就代表「唔使喇唔該」！'
  },
  {
    id: 'v11', category: 'greetings', catName: '👋 打招呼 & 禮貌',
    jp: 'はじめまして、よろしくおねがいします', furigana: '初（はじ）めまして、よろしくお願（ねが）いします', romaji: 'Hajimemashite, yoroshiku onegaishimasu',
    hkMeaning: '初次見面，請多多指教！',
    hkPron: '哈芝咩媽詩爹，喲囉詩箍 哦呢嘎衣詩媽思',
    tip: '自我介紹必備頭尾句！中間可以加句「香港から来ました (Honkon kara kimashita) — 我喺香港嚟嘅」。'
  },
  {
    id: 'v12', category: 'greetings', catName: '👋 打招呼 & 禮貌',
    jp: 'おつかれさまです', furigana: 'お疲（つか）れ様（さま）です', romaji: 'Otsukaresama desu',
    hkMeaning: '辛苦晒！（職場／同行打招呼神句）',
    hkPron: '哦次卡呢沙媽 爹思',
    tip: '日本人返工見到同事、收工走人、或者同旅伴行完一日街返酒店都可以講「今日辛苦晒」！'
  },

  // ==================== 2. 🍜 餐廳 & 居酒屋 (dining) ====================
  {
    id: 'v13', category: 'dining', catName: '🍜 餐廳 & 居酒屋',
    jp: 'ふたりです', furigana: '二人（ふたり）です', romaji: 'Futari desu',
    hkMeaning: '兩位吖唔該',
    hkPron: '呼他哩 爹思',
    staffAsk: { jp: 'いらっしゃいませ、何名様（なんめいさま）ですか？', hk: '歡迎光臨，請問幾多位？' },
    tip: '🔥入餐廳必答！1位係「ひとり (Hitori)」、2位係「ふたり (Futari)」、3位係「さんにん (Sannin)」、4位係「よにん (Yonin)」，同時舉起手指就萬無一失！'
  },
  {
    id: 'v14', category: 'dining', catName: '🍜 餐廳 & 居酒屋',
    jp: 'よやくしていません', furigana: '予約（よやく）していません', romaji: 'Yoyaku shite imasen',
    hkMeaning: '我冇訂位㗎（Walk-in）',
    hkPron: '喲也箍 詩爹 衣媽些唔',
    staffAsk: { jp: 'ご予約（よやく）はございますか？', hk: '請問有冇訂位？' },
    tip: '如果有訂位就講「予約しています (Yoyaku shite imasu)」，再俾預約確認畫面店員睇。'
  },
  {
    id: 'v15', category: 'dining', catName: '🍜 餐廳 & 居酒屋',
    jp: 'えいごのメニューはありますか？', furigana: '英語（えいご）のメニューはありますか？', romaji: 'Eigo no menyū wa arimasu ka?',
    hkMeaning: '請問有冇英文餐牌？',
    hkPron: 'え衣哥 no 咩New 娃 阿哩媽思卡？',
    tip: '想問中文餐牌可以把「英語 (Eigo)」換成「中国語 (Chūgokugo / 超哥箍哥)」。'
  },
  {
    id: 'v16', category: 'dining', catName: '🍜 餐廳 & 居酒屋',
    jp: 'おすすめはなんですか？', furigana: 'おすすめは何（なん）ですか？', romaji: 'Osusume wa nan desu ka?',
    hkMeaning: '有咩招牌菜／推介呀？',
    hkPron: '哦思思咩 娃 難 爹思卡？',
    tip: '喺餐牌上面見到寫住「おすすめ」或者「人気 No.1」，就係間舖頭嘅招牌必食！'
  },
  {
    id: 'v17', category: 'dining', catName: '🍜 餐廳 & 居酒屋',
    jp: 'これをひとつください', furigana: 'これを一（ひと）つください', romaji: 'Kore o hitotsu kudasai',
    hkMeaning: '唔該我要一個呢個！（手指指點餐神句）',
    hkPron: '哥呢 哦 希拖次 箍打晒衣',
    tip: '指住餐牌講呢句就搞掂！要兩個就講「ふたつ (futatsu)」，要三個就講「みっつ (mittsu)」。'
  },
  {
    id: 'v18', category: 'dining', catName: '🍜 餐廳 & 居酒屋',
    jp: 'おみずをください', furigana: 'お水（みず）をください', romaji: 'Omizu o kudasai',
    hkMeaning: '唔該俾杯凍水我',
    hkPron: '哦咪茲 哦 箍打晒衣',
    tip: '日本餐廳預設俾冰水（お水 / お冷や）。如果想飲熱水，要講「お湯をください (Oyu o kudasai)」或者熱茶「温かいお茶 (Atatakai ocha)」。'
  },
  {
    id: 'v19', category: 'dining', catName: '🍜 餐廳 & 居酒屋',
    jp: 'ねぎぬきでおねがいします', furigana: 'ネギ抜（ぬ）きでお願（ねが）いします', romaji: 'Negi nuki de onegaishimasu',
    hkMeaning: '唔該走蔥！',
    hkPron: '呢Gi 奴傾 爹 哦呢嘎衣詩媽思',
    tip: '「～抜き (nuki)」即係廣東話「走～」。唔食生芥末就講「わさび抜き (Wasabi nuki)」，走芫茜講「パクチー抜き (Pakuchī nuki)」！'
  },
  {
    id: 'v20', category: 'dining', catName: '🍜 餐廳 & 居酒屋',
    jp: 'ごはんすくなめでおねがいします', furigana: 'ご飯（はん）少（すく）なめでお願（ねが）いします', romaji: 'Gohan sukuname de onegaishimasu',
    hkMeaning: '唔該少飯！（留肚食甜品必學）',
    hkPron: '哥慳 思箍拿咩 爹 哦呢嘎衣詩媽思',
    tip: '相反如果大食想「加飯／大碗」，叫做「大盛り (Ōmori / 哦摩哩)」；正常份量叫「並盛り (Namimori)」。'
  },
  {
    id: 'v21', category: 'dining', catName: '🍜 餐廳 & 居酒屋',
    jp: 'かえだまをおねがいします', furigana: '替玉（かえだま）をお願（ねが）いします', romaji: 'Kaedama o onegaishimasu',
    hkMeaning: '唔該拉麵加底！',
    hkPron: '卡え打媽 哦 哦呢嘎衣詩媽思',
    tip: '食拉麵記得留返少少湯先好嗌「替玉 (Kaedama)」，半份麵底叫做「半替玉 (Han-kaedama)」。'
  },
  {
    id: 'v22', category: 'dining', catName: '🍜 餐廳 & 居酒屋',
    jp: 'とりあえず生（なま）！', furigana: 'とりあえず生（なま）ビール！', romaji: 'Toriaezu nama bīru!',
    hkMeaning: '唔該嚟杯生啤先啦！',
    hkPron: '拖哩阿え茲 拿媽 B嚕！',
    tip: '日本人入居酒屋坐低第一時間必講嘅地道口頭禪！同朋友祝酒碰杯就大叫「乾杯！(Kanpai / 奸爸衣)」。'
  },
  {
    id: 'v23', category: 'dining', catName: '🍜 餐廳 & 居酒屋',
    jp: 'とりざらをください', furigana: '取（と）り皿（ざら）をください', romaji: 'Torizara o kudasai',
    hkMeaning: '唔該俾隻細碟（分食碟）我',
    hkPron: '拖哩揸啦 哦 箍打晒衣',
    tip: '香港人去居酒屋鍾意叫幾碟嘢 Share 食，問店員拎「取り皿 (Torizara)」就最地道！'
  },
  {
    id: 'v24', category: 'dining', catName: '🍜 餐廳 & 居酒屋',
    jp: 'めっちゃおいしいです！', furigana: 'めっちゃ美味（おい）しいです！', romaji: 'Metcha oishii desu!',
    hkMeaning: '超好食呀！',
    hkPron: '咩叉 哦衣詩 爹思！',
    tip: '「めっちゃ」係關西起源但全日本都通用嘅「超／好鬼」，比單講「おいしい」更有感情，老細聽到實笑到見牙唔見眼！'
  },
  {
    id: 'v25', category: 'dining', catName: '🍜 餐廳 & 居酒屋',
    jp: 'おかいけいをおねがいします', furigana: 'お会計（かいけい）をお願（ねが）いします', romaji: 'Okaikei o onegaishimasu',
    hkMeaning: '唔該埋單！',
    hkPron: '哦卡衣騎 哦 哦呢嘎衣詩媽思',
    tip: '亦可以雙手食指交叉整一個「X」字手勢，日本店員一睇就知你想埋單！'
  },
  {
    id: 'v26', category: 'dining', catName: '🍜 餐廳 & 居酒屋',
    jp: 'べつべつでおねがいします', furigana: '別々（べつべつ）でお願（ねが）いします', romaji: 'Betsubetsu de onegaishimasu',
    hkMeaning: '唔該分開埋單（AA制）',
    hkPron: '啤次啤次 爹 哦呢嘎衣詩媽思',
    staffAsk: { jp: 'お会計はご一緒（いっしょ）ですか？別々（べつべつ）ですか？', hk: '請問一齊埋單定分開計？' },
    tip: '如果係一齊埋單（一張單計晒），就答「一緒でお願いします (Issho de onegaishimasu)」。注意有啲細舖繁忙時間唔支援分單。'
  },

  // ==================== 3. 🛍️ 買嘢 & 便利店 (shopping) ====================
  {
    id: 'v27', category: 'shopping', catName: '🛍️ 買嘢 & 便利店',
    jp: 'いくらですか？', furigana: 'いくらですか？', romaji: 'Ikura desu ka?',
    hkMeaning: '呢個幾多錢呀？',
    hkPron: '衣箍啦 爹思卡？',
    tip: '前面加「これは (Kore wa)」就係「呢個幾多錢？」。'
  },
  {
    id: 'v28', category: 'shopping', catName: '🛍️ 買嘢 & 便利店',
    jp: 'みているだけです', furigana: '見（み）ているだけです', romaji: 'Mite iru dake desu',
    hkMeaning: '我淨係隨便睇下咋（唔使招呼我住）',
    hkPron: '咪爹 衣嚕 打騎 爹思',
    staffAsk: { jp: '何かお探しですか？', hk: '請問搵緊咩款式？' },
    tip: '去日本買衫，店員通常好熱情行埋嚟介紹，微笑講呢句就可以自在慢慢揀！'
  },
  {
    id: 'v29', category: 'shopping', catName: '🛍️ 買嘢 & 便利店',
    jp: 'しちゃくしてもいいですか？', furigana: '試着（しちゃく）してもいいですか？', romaji: 'Shichaku shite mo ii desu ka?',
    hkMeaning: '可唔可以試上身呀？',
    hkPron: '詩叉箍 詩爹摩 衣衣 爹思卡？',
    tip: '⚠️日本試身室（試着室）通常要除鞋先入得，女仔如果化咗妝店員可能會俾個頭套（フェイスカバー）你笠住先試衫。'
  },
  {
    id: 'v30', category: 'shopping', catName: '🛍️ 買嘢 & 便利店',
    jp: 'あたらしいものはありますか？', furigana: '新（あたら）しいものはありますか？', romaji: 'Atarashii mono wa arimasu ka?',
    hkMeaning: '請問有冇件新嘅（倉底未拆貨）？',
    hkPron: '阿他啦詩 摩no 娃 阿哩媽思卡？',
    tip: '買鞋、買袋或者買最後一件擺出嚟嘅 Display 品嗰陣超實用！'
  },
  {
    id: 'v31', category: 'shopping', catName: '🛍️ 買嘢 & 便利店',
    jp: 'もうすこしおおきいサイズはありますか？', furigana: 'もう少（すこ）し大（おお）きいサイズはありますか？', romaji: 'Mō sukoshi ōkii saizu wa arimasu ka?',
    hkMeaning: '有冇大一個碼呀？',
    hkPron: '摩 思哥詩 哦傾 晒衣茲 娃 阿哩媽思卡？',
    tip: '如果想問「有冇細一個碼」，將「大きい (ōkii)」換成「小さい (chiisai / 痴晒衣)」就得！'
  },
  {
    id: 'v32', category: 'shopping', catName: '🛍️ 買嘢 & 便利店',
    jp: 'めんぜいできますか？', furigana: '免税（めんぜい）できますか？', romaji: 'Menzei dekimasu ka?',
    hkMeaning: '可唔可以退稅（免稅 Tax-Free）？',
    hkPron: '咩唔借衣 爹傾媽思卡？',
    tip: '記得帶備護照正本（或者 Visit Japan Web 免稅 QR Code），一般買滿未連稅 5,000 日圓就可以退 10% 消費稅！'
  },
  {
    id: 'v33', category: 'shopping', catName: '🛍️ 買嘢 & 便利店',
    jp: 'ふくろをおねがいします', furigana: '袋（ふくろ）をお願（ねが）いします', romaji: 'Fukuro o onegaishimasu',
    hkMeaning: '唔該要個膠袋／紙袋',
    hkPron: '呼箍囉 哦 哦呢嘎衣詩媽思',
    staffAsk: { jp: 'レジ袋（ぶくろ）はご利用ですか？', hk: '請問要唔要膠袋？' },
    tip: '🔥便利店必問！日本膠袋依家要收 3～5 Yen，如果要就答「はい、お願いします (Hai, onegaishimasu)」，自備環保袋唔要就答「大丈夫です (Daijōbu desu)」。'
  },
  {
    id: 'v34', category: 'shopping', catName: '🛍️ 買嘢 & 便利店',
    jp: 'あたためてください', furigana: '温（あたた）めてください', romaji: 'Atatamete kudasai',
    hkMeaning: '唔該幫我叮熱佢！',
    hkPron: '阿他他咩爹 箍打晒衣',
    staffAsk: { jp: 'おべんとう温（あたた）めますか？', hk: '個便當使唔使叮熱？' },
    tip: '🔥便利店買飯糰、便當、炸雞必聽！店員問「Atatamemasu ka?」，想叮熱就點頭講「はい (Hai)」或者呢句！'
  },
  {
    id: 'v35', category: 'shopping', catName: '🛍️ 買嘢 & 便利店',
    jp: 'おはしとスプーンをください', furigana: 'お箸（はし）とスプーンをください', romaji: 'Ohashi to supūn o kudasai',
    hkMeaning: '唔該俾對筷子同埋羹我',
    hkPron: '哦哈詩 拖 思潘 哦 箍打晒衣',
    tip: '買杯麵同布甸返酒店食，萬一店員漏咗俾餐具，講呢句就得！叉叫做「フォーク (Fōku)」。'
  },
  {
    id: 'v36', category: 'shopping', catName: '🛍️ 買嘢 & 便利店',
    jp: 'ポイントカードはもっていません', furigana: 'ポイントカードは持（も）っていません', romaji: 'Pointo kādo wa motte imasen',
    hkMeaning: '我冇儲分卡㗎',
    hkPron: '婆衣唔拖 卡多 娃 摩爹 衣媽些唔',
    staffAsk: { jp: 'ポイントカードはお持ちですか？', hk: '請問有冇會員儲分卡？' },
    tip: '喺藥妝店、便利店買嘢店員 99% 會問呢句，聽到「Pointo kādo」搖手講「ないです (Nai desu 冇呀)」都得！'
  },
  {
    id: 'v37', category: 'shopping', catName: '🛍️ 買嘢 & 便利店',
    jp: 'クレジットカードで払（はら）います', furigana: 'クレジットカードで払（はら）います', romaji: 'Kurejitto kādo de haraimasu',
    hkMeaning: '我用信用卡畀錢',
    hkPron: '箍呢芝拖 卡多 爹 哈啦衣媽思',
    staffAsk: { jp: 'お支払（しはら）いはどうなさいますか？', hk: '請問用咩方式付款？' },
    tip: '如果用西瓜卡／ICOCA 拍卡，就講「スイカで (Suica de)」或者「ICカードで (IC kādo de)」；用現金就講「現金で (Genkin de)」。'
  },
  {
    id: 'v38', category: 'shopping', catName: '🛍️ 買嘢 & 便利店',
    jp: 'タッチけっさいで', furigana: 'タッチ決済（けっさい）で', romaji: 'Tatchi kessai de',
    hkMeaning: '用信用卡拍卡（Apple Pay / Contactless）',
    hkPron: 'Touch 騎晒衣 爹',
    tip: '🔥超實用！喺日本想用 Apple Pay 裡邊張 Visa/Master 拍卡（唔係插卡），同店員講「クレジットのタッチで (Kurejitto no tatchi de)」先唔會開錯機！'
  },

  // ==================== 4. 🚆 交通 & 問路 (travel) ====================
  {
    id: 'v39', category: 'travel', catName: '🚆 交通 & 問路',
    jp: 'トイレはどこですか？', furigana: 'トイレはどこですか？', romaji: 'Toire wa doko desu ka?',
    hkMeaning: '請問洗手間喺邊度？',
    hkPron: '拖衣呢 娃 多哥 爹思卡？',
    tip: '商場牌有時會寫「お手洗い (Otearai)」或者「化粧室 (Keshōshitsu)」，全部都係指洗手間！'
  },
  {
    id: 'v40', category: 'travel', catName: '🚆 交通 & 問路',
    jp: 'えきはどこですか？', furigana: '駅（えき）はどこですか？', romaji: 'Eki wa doko desu ka?',
    hkMeaning: '請問火車站／地鐵站喺邊度？',
    hkPron: 'え傾 娃 多哥 爹思卡？',
    tip: '「～はどこですか (wa doko desu ka)」係萬用問路句型，前面換成地名（例如：東京タワーはどこですか）就問到任何地方！'
  },
  {
    id: 'v41', category: 'travel', catName: '🚆 交通 & 問路',
    jp: 'このでんしゃはしんじゅくへいきますか？', furigana: 'この電車（でんしゃ）は新宿（しんじゅく）へ行（い）きますか？', romaji: 'Kono densha wa Shinjuku e ikimasu ka?',
    hkMeaning: '請問呢班電車去唔去新宿呀？',
    hkPron: '哥no 爹唔沙 娃 先豬箍 え 衣傾媽思卡？',
    tip: '日本火車有分「普通 (各駅停車)」、「急行」、「特急」，上車前問一聲對面月台嘅人最穩陣！'
  },
  {
    id: 'v42', category: 'travel', catName: '🚆 交通 & 問路',
    jp: 'なんばんせんですか？', furigana: '何番線（なんばんせん）ですか？', romaji: 'Nanban-sen desu ka?',
    hkMeaning: '請問喺幾號月台搭車？',
    hkPron: '難班些唔 爹思卡？',
    tip: '日本大站（例如東京、梅田）有十幾個「番線（月台）」，問站務員呢句最快搵到路。'
  },
  {
    id: 'v43', category: 'travel', catName: '🚆 交通 & 問路',
    jp: 'のりかえはどこですか？', furigana: '乗（の）り換（か）えはどこですか？', romaji: 'Norikae wa doko desu ka?',
    hkMeaning: '請問轉車去邊度轉？',
    hkPron: '挪哩卡え 娃 多哥 爹思卡？',
    tip: '車站指示牌寫住「乗換 (Norikae)」，跟住行就係轉線通道。'
  },
  {
    id: 'v44', category: 'travel', catName: '🚆 交通 & 問路',
    jp: 'スイカにチャージしたいです', furigana: 'Suica（スイカ）にチャージしたいです', romaji: 'Suica ni chāji shitai desu',
    hkMeaning: '我想幫西瓜卡增值',
    hkPron: 'Suica 呢 Charge 詩他衣 爹思',
    tip: '喺便利店收銀機都可以直接同店員講呢句幫 Suica / ICOCA 現金增值！'
  },
  {
    id: 'v45', category: 'travel', catName: '🚆 交通 & 問路',
    jp: 'おります、すみません！', furigana: '降（お）ります、すみません！', romaji: 'Orimasu, sumimasen!',
    hkMeaning: '唔該借借，我落車呀！',
    hkPron: '哦哩媽思，思咪媽些唔！',
    tip: '朝早逼東京山手線或者巴士，想由車廂入面迫返出門口落車嗰陣大聲講呢句，大家就會即刻讓開俾你過！'
  },
  {
    id: 'v46', category: 'travel', catName: '🚆 交通 & 問路',
    jp: 'ここまでおねがいします', furigana: 'ここまでお願（ねが）いします', romaji: 'Koko made onegaishimasu',
    hkMeaning: '唔該車我去呢度！（搭的士俾地圖司機睇）',
    hkPron: '哥哥 媽爹 哦呢嘎衣詩媽思',
    tip: '搭日本的士最驚雞同鴨講，直接開 Google Maps 指住目的地講呢句就萬無一失！⚠️記住日本的士後門係自動開關，千祈唔好自己動手拉門！'
  },
  {
    id: 'v47', category: 'travel', catName: '🚆 交通 & 問路',
    jp: 'くうこうまでどのくらいかかりますか？', furigana: '空港（くうこう）までどのくらいかかりますか？', romaji: 'Kūkō made dono kurai kakarimasu ka?',
    hkMeaning: '去機場大概要幾耐時間？',
    hkPron: '箍哥 媽爹 多no 箍啦衣 卡卡哩媽思卡？',
    tip: '趕飛機搭車或搭的士必問。'
  },
  {
    id: 'v48', category: 'travel', catName: '🚆 交通 & 問路',
    jp: 'しゃしんをとってもらえますか？', furigana: '写真（しゃしん）を撮（と）ってもらえますか？', romaji: 'Shashin o totte moraemasu ka?',
    hkMeaning: '可唔可以幫我哋影張相呀？',
    hkPron: '沙先 哦 拖爹 摩啦え媽思卡？',
    tip: '⚠️注意：問「撮ってもいいですか (totte mo ii desu ka)」係「我可唔可以影呢度？」；而「撮ってもらえますか (totte moraemasu ka)」先至係「可唔可以幫我影相？」。'
  },
  {
    id: 'v49', category: 'travel', catName: '🚆 交通 & 問路',
    jp: 'いりぐち・でぐち', furigana: '入口（いりぐち）・出口（でぐち）', romaji: 'Iriguchi / Deguchi',
    hkMeaning: '入口 ／ 出口',
    hkPron: '衣哩姑痴 ／ 爹姑痴',
    tip: '車站常見「東口 (Higashi-guchi)」、「西口 (Nishi-guchi)」、「南口 (Minami-guchi)」、「北口 (Kita-guchi)」。'
  },
  {
    id: 'v50', category: 'travel', catName: '🚆 交通 & 問路',
    jp: 'ちかくにコンビニはありますか？', furigana: '近（ちか）くにコンビニはありますか？', romaji: 'Chikaku ni konbini wa arimasu ka?',
    hkMeaning: '請問附近有冇便利店呀？',
    hkPron: '痴卡箍 呢 剛B呢 娃 阿哩媽思卡？',
    tip: '日本便利店（7-11、Lawson、FamilyMart）簡稱「コンビニ (Konbini)」，有提款機、洗手間同埋買飛服務。'
  },

  // ==================== 5. 🏨 酒店 & 溫泉 (hotel) ====================
  {
    id: 'v51', category: 'hotel', catName: '🏨 酒店 & 溫泉',
    jp: 'チェックインをおねがいします', furigana: 'チェックインをお願（ねが）いします', romaji: 'Chekku-in o onegaishimasu',
    hkMeaning: '唔該我想辦理入住 (Check-in)',
    hkPron: 'Check-in 哦 哦呢嘎衣詩媽思',
    tip: '退房就講「チェックアウトをお願いします (Chekku-auto o onegaishimasu)」。'
  },
  {
    id: 'v52', category: 'hotel', catName: '🏨 酒店 & 溫泉',
    jp: 'にもつをあずかってもらえますか？', furigana: '荷物（にもつ）を預（あず）かってもらえますか？', romaji: 'Nimotsu o azukatte moraemasu ka?',
    hkMeaning: '請問可唔可以幫我寄存行李？',
    hkPron: '呢摩次 哦 阿茲卡爹 摩啦え媽思卡？',
    tip: '早機到日本未夠鐘 Check-in，或者退咗房想再去行街，喺酒店 Front Desk 講呢句就可以免費放低篋！'
  },
  {
    id: 'v53', category: 'hotel', catName: '🏨 酒店 & 溫泉',
    jp: 'ちょうしょくはなんじからですか？', furigana: '朝食（ちょうしょく）は何時（なんじ）からですか？', romaji: 'Chōshoku wa nanji kara desu ka?',
    hkMeaning: '請問早餐由幾點開始？',
    hkPron: '初梳箍 娃 難知 卡啦 爹思卡？',
    tip: '住溫泉旅館（旅館 Ryokan）亦會問埋晚餐時間，晚餐叫「夕食 (Yūshoku / 要梳箍)」。'
  },
  {
    id: 'v54', category: 'hotel', catName: '🏨 酒店 & 溫泉',
    jp: 'ワイファイのパスワードはなんですか？', furigana: 'Wi-Fi のパスワードは何（なん）ですか？', romaji: 'Waifai no pasuwādo wa nan desu ka?',
    hkMeaning: '請問 Wi-Fi 密碼係咩？',
    hkPron: 'Wi-Fi no 趴思娃多 娃 難 爹思卡？',
    tip: '密碼日文叫「パスワード (Pasuwādo)」或者「暗証番号 (Anshō bangō)」。'
  },
  {
    id: 'v55', category: 'hotel', catName: '🏨 酒店 & 溫泉',
    jp: 'へやにカギをわすれました', furigana: '部屋（へや）に鍵（かぎ）を忘（わす）れました', romaji: 'Heya ni kagi o wasuremashita',
    hkMeaning: '我漏咗張房卡／鎖匙喺房入面！',
    hkPron: '嘿也 呢 卡Gi 哦 娃思呢媽詩他',
    tip: '唔小心反鎖咗自己喺房門外，落大堂同職員講呢句，佢哋就會幫你開門。'
  },
  {
    id: 'v56', category: 'hotel', catName: '🏨 酒店 & 溫泉',
    jp: 'タオルをもういちまいください', furigana: 'タオルをもう一枚（いちまい）ください', romaji: 'Taoru o mō ichimai kudasai',
    hkMeaning: '唔該俾多一條毛巾我',
    hkPron: '他哦嚕 哦 摩 衣痴媽衣 箍打晒衣',
    tip: '想攞多個枕頭可以將「タオル (Taoru)」換成「枕 (Makura / 媽箍啦)」。'
  },
  {
    id: 'v57', category: 'hotel', catName: '🏨 酒店 & 溫泉',
    jp: 'おとこゆ・おんなゆ', furigana: '男湯（おとこゆ）・女湯（おんなゆ）', romaji: 'Otoko-yu / Onna-yu',
    hkMeaning: '男賓溫泉（男湯）／ 女賓溫泉（女湯）',
    hkPron: '哦拖哥魚 ／ 哦拿魚',
    tip: '🔥浸溫泉必認！通常男湯掛藍色門簾（暖簾），女湯掛紅色門簾。注意好多溫泉旅館朝早同夜晚會男女湯對調，千祈唔好憑記憶直衝入去！'
  },
  {
    id: 'v58', category: 'hotel', catName: '🏨 酒店 & 溫泉',
    jp: 'かしきりぶろ', furigana: '貸切風呂（かしきりぶろ）', romaji: 'Kashikiri-buro',
    hkMeaning: '私人包場溫泉（唔使同陌生人一齊浸）',
    hkPron: '卡詩傾哩 步囉',
    tip: '如果怕醜或者有紋身唔方便去大浴場（大浴場 Daiyokujō），訂房時揀有「貸切風呂」或者「客室露天風呂（房內私人溫泉）」就最正！'
  },

  // ==================== 6. 🏥 藥妝 & 緊急求助 (emergency) ====================
  {
    id: 'v59', category: 'emergency', catName: '🏥 藥妝 & 求助',
    jp: 'たすけてください！', furigana: '助（たす）けてください！', romaji: 'Tasukete kudasai!',
    hkMeaning: '救命呀！／唔該幫幫我！',
    hkPron: '他思騎爹 箍打晒衣！',
    tip: '遇到緊急危險時大叫「助けて！(Tasukete!)」。日本報警電話係 110，救護車／消防係 119。'
  },
  {
    id: 'v60', category: 'emergency', catName: '🏥 藥妝 & 求助',
    jp: 'パスポートをなくしました', furigana: 'パスポートをなくしました', romaji: 'Pasupōto o nakushimashita',
    hkMeaning: '我唔見咗本護照！',
    hkPron: 'Passport 哦 拿箍詩媽詩他',
    tip: '如果唔見咗銀包就講「財布をなくしました (Saifu o nakushimashita)」，唔見電話講「スマホをなくしました (Sumaho o nakushimashita)」。去車站失物認領處（忘れ物センター）或者警察崗亭（交番 Kōban）求助！'
  },
  {
    id: 'v61', category: 'emergency', catName: '🏥 藥妝 & 求助',
    jp: 'ぐあいがわるいです', furigana: '具合（ぐあい）が悪（わる）いです', romaji: 'Guai ga warui desu',
    hkMeaning: '我身體好唔舒服',
    hkPron: '姑阿衣 嘎 娃嚕衣 爹思',
    tip: '同酒店職員或者藥妝店藥劑師講呢句，對方就會問你邊度唔舒服。'
  },
  {
    id: 'v62', category: 'emergency', catName: '🏥 藥妝 & 求助',
    jp: 'あたまがいたいです・おなかがいたいです', furigana: '頭（あたま）が痛（いた）いです・お腹（なか）が痛（いた）いです', romaji: 'Atama ga itai desu / Onaka ga itai desu',
    hkMeaning: '我頭赤（頭痛）／ 我肚痛',
    hkPron: '阿他媽 嘎 衣他衣 爹思 ／ 哦拿卡 嘎 衣他衣 爹思',
    tip: '「～が痛いです (ga itai desu)」即係邊度痛。喉嚨痛係「喉が痛いです (Nodo ga itai desu)」，發燒係「熱があります (Netsu ga arimasu)」。'
  },
  {
    id: 'v63', category: 'emergency', catName: '🏥 藥妝 & 求助',
    jp: 'かぜぐすりはありますか？', furigana: '風邪薬（かぜぐすり）はありますか？', romaji: 'Kazegusuri wa arimasu ka?',
    hkMeaning: '請問有冇感冒藥？',
    hkPron: '卡借姑思哩 娃 阿哩媽思卡？',
    tip: '藥妝店常用藥名：止痛藥「痛み止め (Itamidome)」、腸胃藥「胃腸薬 (Ichōyaku)」、眼藥水「目薬 (Megusuri)」、鎮痛貼「湿布 (Shippu)」。'
  },
  {
    id: 'v64', category: 'emergency', catName: '🏥 藥妝 & 求助',
    jp: 'かふんしょうのくすり', furigana: '花粉症（かふんしょう）の薬（くすり）', romaji: 'Kafunshō no kusuri',
    hkMeaning: '鼻敏感／花粉症藥',
    hkPron: '卡歡梳 no 箍思哩',
    tip: '春天（3-4月）去日本賞櫻好容易鼻敏感流鼻水，去藥妝店搵寫住「花粉・鼻炎」嘅藥就啱晒！'
  },
  {
    id: 'v65', category: 'emergency', catName: '🏥 藥妝 & 求助',
    jp: 'ちゅうごくごをはなせるひとはいますか？', furigana: '中国語（ちゅうごくご）を話（はな）せる人（ひと）はいますか？', romaji: 'Chūgokugo o hanaseru hito wa imasu ka?',
    hkMeaning: '請問有冇識講中文嘅職員呀？',
    hkPron: '超哥箍哥 哦 哈拿些嚕 希拖 娃 衣媽思卡？',
    tip: '日本大百貨公司、Bic Camera、松本清藥妝店好多都有識講廣東話或普通話嘅店員。'
  },
  {
    id: 'v66', category: 'emergency', catName: '🏥 藥妝 & 求助',
    jp: 'にほんごがすこししかわかりません', furigana: '日本語（にほんご）が少（すこ）ししかわかりません', romaji: 'Nihongo ga sukoshi shika wakarimasen',
    hkMeaning: '唔好意思，我淨係識少少日文咋',
    hkPron: '呢漢哥 嘎 思哥詩 詩卡 娃卡哩媽些唔',
    tip: '當你第一句日文發音太準，搞到日本人機關槍式同你講日文嗰陣，即刻出呢招化解！如果想請對方講慢啲：「ゆっくり話してください (Yukkuri hanashite kudasai)」。'
  },

  // ==================== 7. 🔢 數字、時間 & 星期 (numbers) ====================
  {
    id: 'v67', category: 'numbers', catName: '🔢 數字、時間 & 星期',
    jp: 'いち・に・さん・よん・ご', furigana: '一（1）・二（2）・三（3）・四（4）・五（5）', romaji: 'ichi, ni, san, yon (shi), go',
    hkMeaning: '數字 1 至 5',
    hkPron: '衣痴・呢・山・喲唔・哥',
    tip: '「四」有 shi 同 yon 兩個讀音，因為 shi 同「死」同音，日本人平時數嘢多數讀 yon！'
  },
  {
    id: 'v68', category: 'numbers', catName: '🔢 數字、時間 & 星期',
    jp: 'ろく・なな・はち・きゅう・じゅう', furigana: '六（6）・七（7）・八（8）・九（9）・十（10）', romaji: 'roku, nana (shichi), hachi, kyū, jū',
    hkMeaning: '數字 6 至 10',
    hkPron: '囉箍・拿拿・哈痴・Q・豬',
    tip: '「ゼロ (Zero)」或者「れい (Rei)」係 0。11 係「じゅういち (jū-ichi)」，20 係「にじゅう (ni-jū)」，如此類推！'
  },
  {
    id: 'v69', category: 'numbers', catName: '🔢 數字、時間 & 星期',
    jp: 'ひとつ・ふたつ・みっつ・よっつ・いつつ', furigana: '一つ（1個）・二つ（2個）・三つ（3個）・四つ（4個）・五つ（5個）', romaji: 'hitotsu, futatsu, mittsu, yottsu, itsutsu',
    hkMeaning: '萬用數嘢神器：一個、兩個、三個、四個、五個',
    hkPron: '希拖次・呼他次・滅次・喲次・衣次次',
    tip: '🔥初學必背！日文量詞好複雜（支、張、隻、粒全部唔同），但只要用「ひとつ、ふたつ、みっつ」，無論點拉麵、買手信、叫小食全部通用！'
  },
  {
    id: 'v70', category: 'numbers', catName: '🔢 數字、時間 & 星期',
    jp: 'ひゃく・さんびゃく・ろっぴゃく・はっぴゃく', furigana: '百（100）・三百（300）・六百（600）・八百（800）', romaji: 'hyaku / sanbyaku / roppyaku / happyaku',
    hkMeaning: '100 / 300 / 600 / 800（百位音變必考！）',
    hkPron: 'hya箍・山bya箍・落pya箍・合pya箍',
    tip: '🔥注意：300 變濁音 byaku，600 同 800 變促音+半濁音 ppyaku！其餘 200 (nihyaku)、400 (yonhyaku) 唔變音。'
  },
  {
    id: 'v71', category: 'numbers', catName: '🔢 數字、時間 & 星期',
    jp: 'せん・さんぜん・はっせん・いちまん', furigana: '千（1,000）・三千（3,000）・八千（8,000）・一万（10,000）', romaji: 'sen / sanzen / hassen / ichiman',
    hkMeaning: '1,000 / 3,000 / 8,000 / 10,000 日圓',
    hkPron: '些唔・山借唔・合些唔・衣痴彎',
    tip: '去日本買嘢睇價錢必識！3,000 變濁音 san-zen，8,000 變促音 has-sen。注意一萬一定要講「いちまん (ichiman)」，唔可以齋講 man！'
  },
  {
    id: 'v72', category: 'numbers', catName: '🔢 數字、時間 & 星期',
    jp: 'いま、なんじですか？', furigana: '今（いま）、何時（なんじ）ですか？', romaji: 'Ima, nanji desu ka?',
    hkMeaning: '而家幾點鐘呀？',
    hkPron: '衣媽，難知 爹思卡？',
    tip: '「～時 (ji)」係點鐘，注意 4點係「よじ (yo-ji)」、7點係「しちじ (shichi-ji)」、9點係「くじ (ku-ji)」。半點係「～時半 (ji-han)」，例如三點半係「さんじはん (San-ji han)」。'
  },
  {
    id: 'v73', category: 'numbers', catName: '🔢 數字、時間 & 星期',
    jp: 'きょう・あした・あさって・きのう', furigana: '今日（きょう）・明日（あした）・明後日（あさって）・昨日（きのう）', romaji: 'kyō / ashita / asatte / kinō',
    hkMeaning: '今日 ／ 聽日 ／ 後日 ／ 尋日',
    hkPron: 'kyo・阿詩他・阿撒爹・傾no',
    tip: '朝早叫「朝 (Asa)」，日頭叫「昼 (Hiru)」，夜晚叫「夜 (Yoru)」。'
  },
  {
    id: 'v74', category: 'numbers', catName: '🔢 數字、時間 & 星期',
    jp: 'げつ・か・すい・もく・きん・ど・にち', furigana: '月・火・水・木・金・土・日（曜日）', romaji: 'Getsu, Ka, Sui, Moku, Kin, Do, Nichi (yōbi)',
    hkMeaning: '星期一至星期日（七曜）',
    hkPron: '嘅次・卡・思衣・摩箍・傾・多・呢痴',
    tip: '🔥日本鋪頭寫「定休日：水曜日」，記住口訣：「日月火水木金土 ＝ 日一二三四五六」！「水曜日 (Suiyōbi)」就係星期三，「金曜日 (Kinyōbi)」係星期五（Happy Friday 有金執）！'
  },
  {
    id: 'v75', category: 'numbers', catName: '🔢 數字、時間 & 星期',
    jp: 'せんしゅう・こんしゅう・らいしゅう', furigana: '先週（せんしゅう）・今週（こんしゅう）・来週（らいしゅう）', romaji: 'senshū / konshū / raishū',
    hkMeaning: '上個禮拜 ／ 今個禮拜 ／ 下個禮拜',
    hkPron: '些唔書・剛書・啦衣書',
    tip: '週末叫做「週末 (Shūmatsu / 書媽次)」。'
  },
  {
    id: 'v76', category: 'numbers', catName: '🔢 數字、時間 & 星期',
    jp: 'なんがつなんにちですか？', furigana: '何月何日（なんがつなんにち）ですか？', romaji: 'Nangatsu nannichi desu ka?',
    hkMeaning: '幾月幾號呀？',
    hkPron: '難嘎次 難呢痴 爹思卡？',
    tip: '月份超簡單，直接「數字 + 月 (gatsu)」（注意 4月 shigatsu、7月 shichigatsu、9月 kugatsu）。'
  },

  // ==================== 8. 👨‍👩‍👧 稱呼、天氣 & 方位 (daily) ====================
  {
    id: 'v77', category: 'daily', catName: '👨‍👩‍👧 稱呼、天氣 & 方位',
    jp: 'わたし・あなた・ともだち', furigana: '私（わたし）・あなた・友達（ともだち）', romaji: 'watashi / anata / tomodachi',
    hkMeaning: '我 ／ 你 ／ 朋友',
    hkPron: '娃他詩・阿拿他・拖摩打痴',
    tip: '⚠️日本人好少直接對住人講「あなた (你)」，因為覺得有距離感（或者似老婆叫老公），通常直接稱呼對方個姓加「さん (san)」。男仔自稱亦常用「僕 (Boku)」。'
  },
  {
    id: 'v78', category: 'daily', catName: '👨‍👩‍👧 稱呼、天氣 & 方位',
    jp: 'ちち・はは・あに・あね', furigana: '父（ちち）・母（はは）・兄（あに）・姉（あね）', romaji: 'chichi / haha / ani / ane',
    hkMeaning: '我阿爸 ／ 我阿媽 ／ 我阿哥 ／ 我家姐（對外人謙稱自己屋企人）',
    hkPron: '痴痴・哈哈・阿呢・阿呢(ne)',
    tip: '🔥日文禮儀重點：同外人講起「自己屋企人」要用謙稱（ちち、はは）；如果直接叫爸媽或者稱呼「人哋屋企人」，就要講「お父さん (Otōsan)」、「お母さん (Okāsan)」、「お兄さん (Oniisan)」、「お姉さん (Oneesan)」！'
  },
  {
    id: 'v79', category: 'daily', catName: '👨‍👩‍👧 稱呼、天氣 & 方位',
    jp: 'かれし・かのじょ', furigana: '彼氏（かれし）・彼女（かのじょ）', romaji: 'kareshi / kanojo',
    hkMeaning: '男朋友 ／ 女朋友（或「佢」女性）',
    hkPron: '卡呢詩 ／ 卡no助',
    tip: '老公叫做「夫 (Otto)」或「主人 (Shujin)」，老婆叫做「妻 (Tsuma)」或「奥さん (Okusan 稱呼人哋太太)」。'
  },
  {
    id: 'v80', category: 'daily', catName: '👨‍👩‍👧 稱呼、天氣 & 方位',
    jp: 'きょうはあついですね・さむいですね', furigana: '今日（きょう）は暑（あつ）いですね・寒（さむ）いですね', romaji: 'Kyō wa atsui desu ne / samui desu ne',
    hkMeaning: '今日好熱呀呵 ／ 今日好凍呀呵',
    hkPron: 'kyo 娃 阿次衣 爹思呢 ／ 沙姆衣 爹思呢',
    tip: '日本人最鍾意用天氣做打開話題（Small talk）嘅開場白！涼爽舒服叫做「涼しい (Suzushii)」，暖笠笠叫做「暖かい (Atatakai)」。'
  },
  {
    id: 'v81', category: 'daily', catName: '👨‍👩‍👧 稱呼、天氣 & 方位',
    jp: 'いいてんきですね', furigana: 'いい天気（てんき）ですね', romaji: 'Ii tenki desu ne',
    hkMeaning: '今日天氣真係好呀呵！',
    hkPron: '衣衣 爹唔傾 爹思呢',
    tip: '晴天叫「晴れ (Hare)」，陰天叫「曇り (Kumori)」，落雨叫「雨 (Ame)」，落雪叫「雪 (Yuki)」。'
  },
  {
    id: 'v82', category: 'daily', catName: '👨‍👩‍👧 稱呼、天氣 & 方位',
    jp: 'うえ・した・ひだり・みぎ', furigana: '上（うえ）・下（した）・左（ひだり）・右（みぎ）', romaji: 'ue / shita / hidari / migi',
    hkMeaning: '上面 ／ 下面 ／ 左邊 ／ 右邊',
    hkPron: '烏え・詩他・希打哩・咪Gi',
    tip: '問路必聽：「まっすぐ (Massugu)」係一直向前行，「左に曲がる (Hidari ni magaru)」係轉左，「右に曲がる (Migi ni magaru)」係轉右！'
  },
  {
    id: 'v83', category: 'daily', catName: '👨‍👩‍👧 稱呼、天氣 & 方位',
    jp: 'まえ・うしろ・なか・そと', furigana: '前（まえ）・後（うし）ろ・中（なか）・外（そと）', romaji: 'mae / ushiro / naka / soto',
    hkMeaning: '前面 ／ 後面 ／ 入面 ／ 出面',
    hkPron: '媽え・烏詩囉・拿卡・梳拖',
    tip: '隔離／旁邊叫做「隣 (Tonari / 拖拿哩)」，例如「隣のトトロ」就係《龍貓》（我隔離鄰舍係龍貓）！'
  },
  {
    id: 'v84', category: 'daily', catName: '👨‍👩‍👧 稱呼、天氣 & 方位',
    jp: 'これ・それ・あれ・どれ', furigana: 'これ・それ・あれ・どれ', romaji: 'kore / sore / are / dore',
    hkMeaning: '呢個（近自己）／ 嗰個（近對方）／ 遠處嗰個 ／ 邊一個？',
    hkPron: '哥呢・梳呢・阿呢・多呢',
    tip: '🔥日文「こ・そ・あ・ど」四大指示詞：離自己最近用「こ (ko)」，離對方近用「そ (so)」，離大家都遠用「あ (a)」，疑問句用「ど (do)」！同樣道理：ここ(呢度)、そこ(嗰度)、あそこ(遠處嗰度)、どこ(邊度)。'
  },

  // ==================== 9. 🎌 港日漢字大不同 (kanji) ====================
  {
    id: 'v85', category: 'kanji', catName: '🎌 港日漢字陷阱',
    jp: '手紙（てがみ）', furigana: '手紙（てがみ）', romaji: 'Tegami',
    hkMeaning: '信件 ✉️（⚠️唔係廁紙！）',
    hkPron: '爹嘎咪',
    tip: '千萬唔好喺日本廁所問人拎「手紙」！廁紙日文叫做「トイレットペーパー (Toilet paper)」，抹手紙巾叫「ティッシュ (Tissue)」。'
  },
  {
    id: 'v86', category: 'kanji', catName: '🎌 港日漢字陷阱',
    jp: '勉強（べんきょう）', furigana: '勉強（べんきょう）', romaji: 'Benkyō',
    hkMeaning: '讀書／溫習 📚（⚠️唔係勉為其難！）',
    hkPron: '咩唔kyo',
    tip: '「日本語を勉強しています」意思係「我學緊日文」。另外喺大阪買嘢講「勉強してください」，亦引申為「算平啲／減啲價啦」！'
  },
  {
    id: 'v87', category: 'kanji', catName: '🎌 港日漢字陷阱',
    jp: '無料（むりょう）・有料（ゆうりょう）', furigana: '無料（むりょう）・有料（ゆうりょう）', romaji: 'Muryō / Yūryō',
    hkMeaning: '免費 🆓 ／ 要收費 💰（⚠️唔係好無聊！）',
    hkPron: '姆ryo ／ 要ryo',
    tip: '「料」喺日文代表費用（料金 Ryōkin）。日本街頭寫「案内所 無料」即係免費諮詢處！'
  },
  {
    id: 'v88', category: 'kanji', catName: '🎌 港日漢字陷阱',
    jp: '邪魔（じゃま）', furigana: '邪魔（じゃま）', romaji: 'Jama',
    hkMeaning: '打擾／阻住晒 🚪（⚠️唔係妖魔鬼怪！）',
    hkPron: '渣媽',
    tip: '去日本朋友屋企或者入人哋房間必講「お邪魔します (Ojama shimasu)」，意思係「唔好意思打擾你喇」！'
  },
  {
    id: 'v89', category: 'kanji', catName: '🎌 港日漢字陷阱',
    jp: '娘（むすめ）', furigana: '娘（むすめ）', romaji: 'Musume',
    hkMeaning: '女（女兒）／ 後生女 👧（⚠️唔係阿媽！）',
    hkPron: '姆思咩',
    tip: '日文入面「娘」係指個女或者少女（例如「看板娘」係店花）；阿媽係叫「母 (Haha)」或者「お母さん (Okāsan)」。'
  },
  {
    id: 'v90', category: 'kanji', catName: '🎌 港日漢字陷阱',
    jp: '愛人（あいじん）', furigana: '愛人（あいじん）', romaji: 'Aijin',
    hkMeaning: '情婦／小三／婚外情對象 💔（⚠️千祈唔好亂用！）',
    hkPron: '阿衣芝唔',
    tip: '🔥超級大陷阱！中文有時會叫配偶做「愛人」，但日文「愛人 (Aijin)」專指不倫戀嘅情婦／情夫！介紹另一半記住用「妻 (Tsuma) / 夫 (Otto)」或者「恋人 (Koibito 戀人)」！'
  },
  {
    id: 'v91', category: 'kanji', catName: '🎌 港日漢字陷阱',
    jp: '人参（にんじん）', furigana: '人参（にんじん）', romaji: 'Ninjin',
    hkMeaning: '紅蘿蔔／甘筍 🥕（⚠️唔係補品人參！）',
    hkPron: '年芝唔',
    tip: '去日本超市見到百幾 Yen 一袋「人参」唔好以為執到寶，嗰啲係紅蘿蔔嚟！真正煲湯補氣嗰種叫「高麗人参 (Kōrai ninjin)」。'
  },
  {
    id: 'v92', category: 'kanji', catName: '🎌 港日漢字陷阱',
    jp: '湯（ゆ ／ おゆ）', furigana: '湯（ゆ）・お湯（ゆ）', romaji: 'Yu / Oyu',
    hkMeaning: '熱水 ／ 溫泉 ♨️（⚠️唔係飲嗰碗湯！）',
    hkPron: '魚 ／ 哦魚',
    tip: '喺日本餐廳叫「お湯 (Oyu)」會俾杯白開水熱水你！如果想飲湯，西式湯叫「スープ (Sūpu)」，麵豉湯叫「味噌汁 (Misoshiru)」。'
  },
  {
    id: 'v93', category: 'kanji', catName: '🎌 港日漢字陷阱',
    jp: '新聞（しんぶん）', furigana: '新聞（しんぶん）', romaji: 'Shimbun',
    hkMeaning: '報紙 📰（⚠️唔係電視新聞！）',
    hkPron: '先般',
    tip: '日文「新聞」專指紙本報紙；如果係講電視報嗰啲新聞報導，叫做「ニュース (Nyūsu / News)」。'
  },
  {
    id: 'v94', category: 'kanji', catName: '🎌 港日漢字陷阱',
    jp: '床（ゆか）', furigana: '床（ゆか）', romaji: 'Yuka',
    hkMeaning: '地板 🪵（⚠️唔係瞓覺張床！）',
    hkPron: '魚卡',
    tip: '日文「床 (Yuka)」係指地板！瞓覺張西式床叫做「ベッド (Beddo)」，日式榻榻米床鋪叫做「布団 (Futon)」。'
  },
  {
    id: 'v95', category: 'kanji', catName: '🎌 港日漢字陷阱',
    jp: '走（はし）る・歩（ある）く', furigana: '走（はし）る・歩（ある）く', romaji: 'Hashiru / Aruku',
    hkMeaning: '跑步 🏃 ／ 行路 🚶',
    hkPron: '哈詩嚕 ／ 阿嚕箍',
    tip: '日文保留咗古漢語意思（「兒童疾走追黃蝶」），所以「走る (Hashiru)」係跑步，而「歩く (Aruku)」先至係行路！'
  },
  {
    id: 'v96', category: 'kanji', catName: '🎌 港日漢字陷阱',
    jp: '我慢（がまん）', furigana: '我慢（がまん）', romaji: 'Gaman',
    hkMeaning: '忍耐／頂硬上 😣（⚠️唔係傲慢！）',
    hkPron: '嘎彎',
    tip: '急尿忍住、肚餓忍住唔食宵夜，日文都叫做「我慢する (Gaman suru)」。'
  },
  {
    id: 'v97', category: 'kanji', catName: '🎌 港日漢字陷阱',
    jp: '得意（とくい）', furigana: '得意（とくい）', romaji: 'Tokui',
    hkMeaning: '拿手／擅長 👍（⚠️唔係廣東話「好得意／可愛」！）',
    hkPron: '拖箍衣',
    tip: '廣東話講「隻貓好得意（可愛）」，日文係講「かわいい (Kawaii)」！日文講「料理が得意です」意思係「我好拿手煮飯」。'
  },
  {
    id: 'v98', category: 'kanji', catName: '🎌 港日漢字陷阱',
    jp: '怪我（けが）', furigana: '怪我（けが）', romaji: 'Kega',
    hkMeaning: '受傷／整親 🩹（⚠️唔係「怪我囉」！）',
    hkPron: '騎嘎',
    tip: '見到「怪我」唔好以為係自責「怪我自己」，日文意思係整損手腳受傷（怪我をする）！'
  },

  // ==================== 10. 🔥 動漫 & 潮語口頭禪 (slang) ====================
  {
    id: 'v99', category: 'slang', catName: '🔥 動漫 & 潮語',
    jp: 'まじで？！', furigana: 'マジで？！', romaji: 'Maji de?!',
    hkMeaning: '堅定流呀？！／真係㗎？！',
    hkPron: '媽芝爹？！',
    tip: '後生仔女傾偈最常用嘅驚嘆詞，源自「真面目 (Majime 認真)」。回答「堅㗎！」可以講「マジ！(Maji!)」或者「ほんと！(Honto!)」。'
  },
  {
    id: 'v100', category: 'slang', catName: '🔥 動漫 & 潮語',
    jp: 'ほんまに？・なんでやねん！', furigana: 'ほんまに？・なんでやねん！', romaji: 'Honma ni? / Nande yanen!',
    hkMeaning: '真係㗎？ ／ 搞乜鬼呀！（地道大阪關西腔）',
    hkPron: '漢媽呢？ ／ 難爹也呢唔！',
    tip: '去大阪、京都旅行必聽嘅關西弁！「ほんま (Honma)」等於東京話嘅「本当 (Hontō)」，「なんでやねん」係搞笑吐槽神句！'
  },
  {
    id: 'v101', category: 'slang', catName: '🔥 動漫 & 潮語',
    jp: 'やばい！', furigana: 'ヤバい！', romaji: 'Yabai!',
    hkMeaning: '大鑊喇！／ 勁正呀！（萬能感嘆詞）',
    hkPron: '也巴衣！',
    tip: '🔥日本後生仔萬用字！遲到大鑊講「ヤバい」，食到超好食嘅和牛覺得好顛又係講「ヤバい」，聽語氣就知係讚定彈！'
  },
  {
    id: 'v102', category: 'slang', catName: '🔥 動漫 & 潮語',
    jp: 'すごい！・すげー！', furigana: 'すごい！・すげー！', romaji: 'Sugoi! / Sugē!',
    hkMeaning: '好勁呀！／ 嘩正呀！',
    hkPron: '思哥衣！ ／ 思嘅ー！',
    tip: '見到靚景、人哋好叻嗰陣必講。男仔口語成日將 sugoi 讀成「すげー (Sugē)」。'
  },
  {
    id: 'v103', category: 'slang', catName: '🔥 動漫 & 潮語',
    jp: 'かわいい！', furigana: '可愛い（かわいい）！', romaji: 'Kawaii!',
    hkMeaning: '好得意呀！／ 超可愛！',
    hkPron: '卡娃衣衣！',
    tip: '⚠️注意唔好同「怖い (Kowai / 哥娃衣 — 好驚／好恐怖)」撈亂！差一個音意思爭天共地！'
  },
  {
    id: 'v104', category: 'slang', catName: '🔥 動漫 & 潮語',
    jp: 'なるほど！', furigana: 'なるほど！', romaji: 'Naruhodo!',
    hkMeaning: '原來係咁！／ 明晒！',
    hkPron: '拿嚕賀多！',
    tip: '人哋解釋完一件事，你恍然大悟點頭講「なるほどですね」，即刻充滿日劇感！'
  },
  {
    id: 'v105', category: 'slang', catName: '🔥 動漫 & 潮語',
    jp: 'ちょっとまって！', furigana: 'ちょっと待（ま）って！', romaji: 'Chotto matte!',
    hkMeaning: '等一等先！／ 陣間先！',
    hkPron: '初拖 媽爹！',
    tip: '禮貌版係後面加「ください (kudasai)」。另外「ちょっと (Chotto)」單獨用亦可以表示「有啲唔方便…」（日式委婉拒絕）。'
  },
  {
    id: 'v106', category: 'slang', catName: '🔥 動漫 & 潮語',
    jp: 'がんばって！', furigana: '頑張（がんば）って！', romaji: 'Ganbatte!',
    hkMeaning: '加油呀！／ 俾心機！',
    hkPron: '奸爸爹！',
    tip: '香港人最耳熟能詳嘅日文！如果係自己同自己講「我會加油㗎喇」，就要講「頑張ります (Ganbarimasu)」。'
  },
  {
    id: 'v107', category: 'slang', catName: '🔥 動漫 & 潮語',
    jp: 'しょうがない', furigana: 'しょうがない（仕様がない）', romaji: 'Shōganai',
    hkMeaning: '冇計啦／鬼叫佢係咁咩（無奈接受）',
    hkPron: '梳嘎拿衣',
    tip: '例如落大雨去唔到景點，嘆氣講句「しょうがないね (Shōganai ne)」，就係「都冇辦法啦，隨遇而安啦」。'
  },
  {
    id: 'v108', category: 'slang', catName: '🔥 動漫 & 潮語',
    jp: '推し（おし）・尊い（とうとい）', furigana: '推（お）し・尊（とうと）い', romaji: 'Oshi / Tōtoi',
    hkMeaning: '我推（最鍾意嘅偶像／角色）／ 神聖到頂唔順（太正喇）',
    hkPron: '哦詩 ／ 拖哦拖衣',
    tip: '去秋葉原、池袋追星睇動漫必識潮語！「推し活 (Oshikatsu)」就係應援追星活動！'
  }
];

