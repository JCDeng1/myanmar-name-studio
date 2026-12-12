/**
 * 緬語/Bamar 命名詞素、敬稱、主題，以及可追溯來源的姓名語料記錄。
 * 語料中出現過的完整名字與由詞素生成的建議會分開標記；星期群不確定的詞素不強行歸類。
 */
(function (global) {
  const NS = (global.MyanmarNameStudio = global.MyanmarNameStudio || {});

  /**
   * 緬甸敬稱（Honorifics）
   * 緬甸人沒有固定姓氏，而是依性別、年齡與場合在全名前加上敬稱。
   */
  const HONORIFICS = [
    {
      id: 'none',
      mm: '',
      rom: '',
      zhLabel: '原名',
      zhPron: '',
      gender: 'u',
      usage: '顯示純粹的緬文本名（正式文件或同齡好友直呼時使用）。'
    },
    {
      id: 'maung',
      mm: 'မောင်',
      rom: 'Maung',
      zhLabel: 'မောင် (Maung)',
      zhPron: '蒙',
      gender: 'm',
      usage: '用於年輕男性、學生或晚輩，也是男性謙稱自己的禮貌說法。'
    },
    {
      id: 'ko',
      mm: 'ကို',
      rom: 'Ko',
      zhLabel: 'ကို (Ko)',
      zhPron: '哥',
      gender: 'm',
      usage: '日常最常用的男性平輩敬稱，意近「哥哥」，親切又自然。'
    },
    {
      id: 'u',
      mm: 'ဦး',
      rom: 'U',
      zhLabel: 'ဦး (U)',
      zhPron: '烏',
      gender: 'm',
      usage: '男性尊稱，意近「先生／叔伯」，用於長輩、師長或正式職場。'
    },
    {
      id: 'ma',
      mm: 'မ',
      rom: 'Ma',
      zhLabel: 'မ (Ma)',
      zhPron: '瑪',
      gender: 'f',
      usage: '日常最常用的女性敬稱，意近「姊姊／小姐」，適用於年輕至成年女性。'
    },
    {
      id: 'daw',
      mm: 'ဒေါ်',
      rom: 'Daw',
      zhLabel: 'ဒေါ် (Daw)',
      zhPron: '多',
      gender: 'f',
      usage: '女性尊稱，意近「女士／阿姨」，用於長輩、師長或正式場合。'
    }
  ];

  /**
   * 12 大寓意與氣質主題
   */
  const THEMES = [
    { id: 'light', label: '光明燦爛', sub: '明亮、希望、光芒', icon: '✦' },
    { id: 'peace', label: '平安祥和', sub: '寧靜、安穩、和順', icon: '◈' },
    { id: 'gem', label: '珍貴珠寶', sub: '黃金、寶石、璀璨', icon: '❖' },
    { id: 'grace', label: '溫柔優雅', sub: '婉約、善良、親和', icon: '❀' },
    { id: 'flower', label: '花草自然', sub: '茉莉、清雪、雲雨', icon: '✿' },
    { id: 'wisdom', label: '智慧才華', sub: '聰穎、才情、明晰', icon: '✧' },
    { id: 'courage', label: '勇敢堅毅', sub: '果敢、卓越、勝出', icon: '◆' },
    { id: 'noble', label: '高貴典雅', sub: '崇高、品格、氣度', icon: '♛' },
    { id: 'celestial', label: '星月天空', sub: '明月、星辰、蒼穹', icon: '☾' },
    { id: 'prosperity', label: '福澤豐盛', sub: '繁榮、圓滿、吉慶', icon: '❋' },
    { id: 'joy', label: '喜悅開朗', sub: '歡欣、愉悅、微笑', icon: '☀' },
    { id: 'royal', label: '俊朗非凡', sub: '英挺、威儀、出眾', icon: '★' }
  ];

  /**
   * 緬語/Bamar 姓名常見詞素（星期群中保留無法可靠分類的例外）
   * pos: 允許出現的位置 ['first', 'mid', 'last']
   * gender: 'f' (偏女名), 'm' (偏男名), 'u' (男女皆宜)
   * sounds: 協助音韻媒合的近似拼音群（僅供內部計分，絕不直接硬翻）
   */
  const MORPHEMES = [
    // ==================== 星期日 (sun: အ) ====================
    {
      id: 'aung', mm: 'အောင်', rom: 'Aung', zhPron: '昂', ipa: '/àʊɴ/',
      weekday: 'sun', gender: 'm', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '成功、勝利', detail: '寓意事事順遂、旗開得勝，是緬甸最具代表性的吉慶男名字。',
      themes: ['courage', 'prosperity', 'royal'],
      sounds: ['ang', 'aung', 'ao', 'an', 'al', 'ar', 'o', 'ong', 'hong']
    },
    {
      id: 'aye', mm: 'အေး', rom: 'Aye', zhPron: '欸', ipa: '/ʔé/',
      weekday: 'sun', gender: 'f', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '平靜、清涼', detail: '如微風清泉般溫和平靜，象徵心境安寧與優雅從容。',
      themes: ['peace', 'grace'],
      sounds: ['ai', 'ei', 'ay', 'e', 'a', 'an', 'ya']
    },
    {
      id: 'ei', mm: 'အိ', rom: 'Ei', zhPron: '伊', ipa: '/ʔḭ/',
      weekday: 'sun', gender: 'f', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '柔和、細膩', detail: '柔美纖細的音韻，常出現於溫婉現代的緬甸女名開頭。',
      themes: ['grace', 'peace'],
      sounds: ['i', 'yi', 'ei', 'e', 'em', 'ev', 'el', 'ai']
    },
    {
      id: 'eain', mm: 'အိမ်', rom: 'Eain', zhPron: '恩（輕鼻音）', ipa: '/ʔèɪɴ/',
      weekday: 'sun', gender: 'f', syllables: 1, pos: ['first', 'mid'],
      meaning: '歸宿、溫暖家園', detail: '象徵安定與溫暖的避風港，現代感十足。',
      themes: ['peace', 'grace'],
      sounds: ['en', 'in', 'an', 'em', 'ei', 'ying', 'yin']
    },
    {
      id: 'alin', mm: 'အလင်း', rom: 'A Lin', zhPron: '阿林', ipa: '/ʔəlɪ́ɴ/',
      weekday: 'sun', gender: 'u', syllables: 2, pos: ['first'],
      meaning: '晨光、光明', detail: '意指破曉時分的光亮，文雅清新，男女皆宜。',
      themes: ['light', 'wisdom', 'celestial'],
      sounds: ['alin', 'alex', 'alan', 'al', 'lin', 'ling', 'a']
    },
    {
      id: 'oo', mm: 'ဦး', rom: 'Oo', zhPron: '烏', ipa: '/ʔú/',
      weekday: 'sun', gender: 'u', syllables: 1, pos: ['last'],
      meaning: '領先、最初之美好', detail: '放在名字尾字時意為「首位、卓越」，極為經典自然。',
      themes: ['noble', 'prosperity', 'light'],
      sounds: ['u', 'wu', 'ou', 'o', 'yu']
    },
    {
      id: 'arkar', mm: 'အာကာ', rom: 'Arkar', zhPron: '阿卡', ipa: '/ʔàkà/',
      weekday: 'sun', gender: 'm', syllables: 2, pos: ['first'],
      meaning: '蒼穹、浩瀚天空', detail: '源自巴利語「天空」，氣勢開闊而瀟灑。',
      themes: ['celestial', 'royal', 'courage'],
      sounds: ['a', 'ar', 'ka', 'al', 'ak', 'ja', 'ha']
    },
    {
      id: 'eindra', mm: 'အိန္ဒြာ', rom: 'Eindra', zhPron: '恩達拉', ipa: '/ʔèɪɴdɹà/',
      weekday: 'sun', gender: 'f', syllables: 2, pos: ['first', 'last'],
      meaning: '端莊、優雅儀態', detail: '源自巴利語，意指從容自若、舉止高雅的名門氣質。',
      themes: ['noble', 'grace', 'royal'],
      sounds: ['in', 'en', 'ei', 'an', 'em', 'da', 'la']
    },

    // ==================== 星期一 (mon: က ခ ဂ ဃ င) ====================
    {
      id: 'kyaw', mm: 'ကျော်', rom: 'Kyaw', zhPron: '喬', ipa: '/tɕɔ̀/',
      weekday: 'mon', gender: 'm', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '聞名、卓著', detail: '寓意名聲遠播、才德出眾，是緬甸極經典的男名字。',
      themes: ['royal', 'courage', 'noble'],
      sounds: ['qiao', 'jiao', 'chao', 'zhao', 'ky', 'k', 'jo', 'ke', 'ka', 'ch']
    },
    {
      id: 'kaung', mm: 'ကောင်း', rom: 'Kaung', zhPron: '剛', ipa: '/káʊɴ/',
      weekday: 'mon', gender: 'm', syllables: 1, pos: ['first', 'mid'],
      meaning: '良善、美好', detail: '代表品格高尚、事事圓滿良善，近年深受年輕世代喜愛。',
      themes: ['noble', 'peace', 'prosperity'],
      sounds: ['kang', 'gang', 'guang', 'k', 'c', 'g', 'ka', 'ke', 'kong']
    },
    {
      id: 'khant', mm: 'ခန့်', rom: 'Khant', zhPron: '坎（短收）', ipa: '/kʰa̰ɴ/',
      weekday: 'mon', gender: 'm', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '英挺、氣度不凡', detail: '形容風度翩翩、沉穩大氣，現代感極強的帥氣男名用字。',
      themes: ['royal', 'noble', 'courage'],
      sounds: ['kan', 'han', 'ke', 'k', 'c', 'ch', 'ken', 'kai']
    },
    {
      id: 'khin', mm: 'ခင်', rom: 'Khin', zhPron: '欽', ipa: '/kʰɪ̀ɴ/',
      weekday: 'mon', gender: 'f', syllables: 1, pos: ['first'],
      meaning: '親切、惹人喜愛', detail: '最典雅傳統的緬甸女名起首字之一，寓意溫柔可親、人見人愛。',
      themes: ['grace', 'peace', 'joy'],
      sounds: ['qin', 'xin', 'jin', 'qing', 'k', 'c', 'ke', 'ki', 'ch']
    },
    {
      id: 'kalyar', mm: 'ကလျာ', rom: 'Kalyar', zhPron: '卡雅', ipa: '/kəljà/',
      weekday: 'mon', gender: 'f', syllables: 2, pos: ['first', 'last'],
      meaning: '絕美、賢淑', detail: '巴利語雅詞，形容容貌與心靈同樣美好端莊。',
      themes: ['grace', 'noble', 'flower'],
      sounds: ['ka', 'ca', 'cl', 'kl', 'la', 'ya', 'jia', 'qia']
    },
    {
      id: 'kay', mm: 'ကေ', rom: 'Kay', zhPron: '凱', ipa: '/kè/',
      weekday: 'mon', gender: 'f', syllables: 1, pos: ['first'],
      meaning: '秀麗、雅緻', detail: '簡潔俐落的古典字首，常見於優雅現代的女名（如 Kay Thi、Kay Zin）。',
      themes: ['grace', 'noble'],
      sounds: ['kai', 'ke', 'k', 'c', 'ka', 'ch', 'q']
    },
    {
      id: 'kyaing', mm: 'ကြိုင်', rom: 'Kyaing', zhPron: '江', ipa: '/tɕàɪɴ/',
      weekday: 'mon', gender: 'u', syllables: 1, pos: ['last'],
      meaning: '芬芳、清香', detail: '意為花香四溢、德馨遠播。',
      themes: ['flower', 'grace'],
      sounds: ['jiang', 'qiang', 'jing', 'k', 'ch']
    },
    {
      id: 'kye', mm: 'ကြယ်', rom: 'Kye', zhPron: '杰', ipa: '/tɕɛ̀/',
      weekday: 'mon', gender: 'u', syllables: 1, pos: ['first', 'mid'],
      meaning: '星辰', detail: '象徵閃耀夜空的星星，充滿浪漫與靈氣。',
      themes: ['celestial', 'light'],
      sounds: ['jie', 'j', 'k', 'ch', 'qie', 'je', 'ke']
    },
    {
      id: 'ngwe', mm: 'ငွေ', rom: 'Ngwe', zhPron: '薇（帶輕鼻音）', ipa: '/ŋwè/',
      weekday: 'mon', gender: 'f', syllables: 1, pos: ['first', 'mid'],
      meaning: '純銀、皎潔', detail: '如月光白銀般純淨無瑕，優雅大方。',
      themes: ['gem', 'celestial', 'light'],
      sounds: ['wei', 'hui', 'ng', 'w', 'g', 'e']
    },
    {
      id: 'nyein', mm: 'ငြိမ်း', rom: 'Nyein', zhPron: '寧', ipa: '/ɲéɪɴ/',
      weekday: 'mon', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '寧靜、和平', detail: '取自「和平 ငြိမ်းချမ်း」，男女皆宜的溫潤雅字。',
      themes: ['peace', 'grace', 'wisdom'],
      sounds: ['ning', 'yin', 'ying', 'n', 'ni', 'ne', 'ng']
    },
    {
      id: 'ko', mm: 'ကို', rom: 'Ko', zhPron: '哥', ipa: '/kò/',
      weekday: 'mon', gender: 'm', syllables: 1, pos: ['first', 'mid'],
      meaning: '真誠、手足之情', detail: '親切敦厚的男名用字，常與其他吉字疊用或搭配。',
      themes: ['peace', 'grace'],
      sounds: ['ge', 'ke', 'guo', 'ko', 'co', 'c', 'k']
    },
    {
      id: 'kyi', mm: 'ကြည်', rom: 'Kyi', zhPron: '吉', ipa: '/tɕì/',
      weekday: 'mon', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '澄澈、清朗', detail: '如澄澈湖水般清明純淨，也象徵心懷喜悅。',
      themes: ['light', 'peace', 'joy'],
      sounds: ['ji', 'qi', 'zhi', 'chi', 'ki', 'g', 'k', 'ch']
    },

    // ==================== 星期二 (tue: စ ဆ ဇ ဈ ည) ====================
    {
      id: 'su', mm: 'စု', rom: 'Su', zhPron: '蘇', ipa: '/sṵ/',
      weekday: 'tue', gender: 'f', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '匯聚美好', detail: '最受歡迎的緬甸女名字之一，寓意將世間福澤與美好聚於一身。',
      themes: ['prosperity', 'grace', 'joy'],
      sounds: ['su', 'shu', 'xu', 's', 'so', 'sa', 'z']
    },
    {
      id: 'hsu', mm: 'ဆု', rom: 'Hsu', zhPron: '蘇（送氣）', ipa: '/sʰṵ/',
      weekday: 'tue', gender: 'f', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '恩賜、祝福、心願', detail: '意指珍貴的祝福與獎賞，氣質靈動柔美。',
      themes: ['prosperity', 'joy', 'grace'],
      sounds: ['su', 'xu', 'shu', 'chu', 's', 'sh', 'h']
    },
    {
      id: 'san', mm: 'စန်း', rom: 'San', zhPron: '桑', ipa: '/sáɴ/',
      weekday: 'tue', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '明月、好運光彩', detail: '既是明月之意，也代表人緣魅力與好運氣。',
      themes: ['celestial', 'prosperity', 'light'],
      sounds: ['san', 'shan', 'sen', 's', 'sa', 'sh', 'c']
    },
    {
      id: 'sithu', mm: 'စည်သူ', rom: 'Sithu', zhPron: '西圖', ipa: '/sìðù/',
      weekday: 'tue', gender: 'm', syllables: 2, pos: ['first'],
      meaning: '榮耀、賢明君子', detail: '緬甸古王朝榮譽封號演變而來，極具書卷與英挺氣質。',
      themes: ['royal', 'noble', 'wisdom'],
      sounds: ['si', 'xi', 'shi', 's', 'st', 'se', 'tu', 'du']
    },
    {
      id: 'soe', mm: 'စိုး', rom: 'Soe', zhPron: '索', ipa: '/só/',
      weekday: 'tue', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '主宰、氣度非凡', detail: '簡潔沉穩的經典字，象徵能獨當一面。',
      themes: ['royal', 'courage', 'noble'],
      sounds: ['suo', 'so', 's', 'shuo', 'z', 'c']
    },
    {
      id: 'swe', mm: 'ဆွေ', rom: 'Swe', zhPron: '瑞', ipa: '/sʰwè/',
      weekday: 'tue', gender: 'f', syllables: 1, pos: ['last'],
      meaning: '親善、知己良伴', detail: '象徵溫厚情誼與貴人相助。',
      themes: ['grace', 'peace'],
      sounds: ['sui', 'shui', 'rui', 'wei', 's', 'sw']
    },
    {
      id: 'zaw', mm: 'ဇော်', rom: 'Zaw', zhPron: '佐', ipa: '/zɔ̀/',
      weekday: 'tue', gender: 'm', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '神采、卓越奇才', detail: '傳統極受歡迎的陽剛男名字，象徵靈敏與超凡實力。',
      themes: ['courage', 'royal', 'wisdom'],
      sounds: ['zao', 'zhao', 'zuo', 'z', 'j', 'jo', 'za', 'ch']
    },
    {
      id: 'zin', mm: 'ဇင်', rom: 'Zin', zhPron: '金（濁音）', ipa: '/zɪ̀ɴ/',
      weekday: 'tue', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '世代、雅緻相承', detail: '音韻清脆俐落，男女名皆極為常見百搭。',
      themes: ['noble', 'grace', 'wisdom'],
      sounds: ['jin', 'xin', 'zhen', 'zheng', 'zhi', 'z', 'j', 's', 'zen']
    },
    {
      id: 'zayar', mm: 'ဇေယျာ', rom: 'Zayar', zhPron: '澤亞', ipa: '/zèjà/',
      weekday: 'tue', gender: 'm', syllables: 2, pos: ['first'],
      meaning: '勝利、凱旋', detail: '巴利語「常勝」之意，讀來響亮大氣，非常適合作為男名開頭。',
      themes: ['courage', 'royal', 'light'],
      sounds: ['ze', 'zhe', 'zhi', 'z', 'ja', 'ya', 'je', 'x']
    },
    {
      id: 'zwe', mm: 'ဇွဲ', rom: 'Zwe', zhPron: '澤（短收）', ipa: '/zwɛ́/',
      weekday: 'tue', gender: 'm', syllables: 1, pos: ['first', 'mid'],
      meaning: '毅力、堅持不懈', detail: '現代極具魅力的男名用字，寓意百折不撓的決心。',
      themes: ['courage', 'wisdom'],
      sounds: ['ze', 'zhe', 'zui', 'wei', 'z', 'j']
    },
    {
      id: 'nyi', mm: 'ညီ', rom: 'Nyi', zhPron: '尼', ipa: '/ɲì/',
      weekday: 'tue', gender: 'm', syllables: 1, pos: ['first', 'mid'],
      meaning: '和諧、誠摯', detail: '溫和有禮的男名字，意涵和睦與齊心。',
      themes: ['peace', 'grace'],
      sounds: ['ni', 'yi', 'n', 'ny', 'li']
    },
    {
      id: 'nyo', mm: 'ညို', rom: 'Nyo', zhPron: '紐', ipa: '/ɲò/',
      weekday: 'tue', gender: 'u', syllables: 1, pos: ['last'],
      meaning: '溫潤、沉靜如玉', detail: '帶著古典詩意與沉穩美感的尾字。',
      themes: ['grace', 'peace', 'noble'],
      sounds: ['niu', 'no', 'n', 'ny', 'yo']
    },

    // ==================== 星期三上午 (wed_am: လ ဝ) ====================
    {
      id: 'lin', mm: 'လင်း', rom: 'Lin', zhPron: '林', ipa: '/lɪ́ɴ/',
      weekday: 'wed_am', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '光明、明亮', detail: '如陽光破曉般明朗清澈，是緬甸男女都超愛用的百搭美字。',
      themes: ['light', 'wisdom', 'celestial'],
      sounds: ['lin', 'ling', 'li', 'l', 'le', 'ly', 'al', 'el', 'lan']
    },
    {
      id: 'lwin', mm: 'လွင်', rom: 'Lwin', zhPron: '倫', ipa: '/lwɪ̀ɴ/',
      weekday: 'wed_am', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '開闊、明亮清朗', detail: '如遼闊原野與朗朗晴空，氣度舒展自在。',
      themes: ['light', 'peace', 'celestial'],
      sounds: ['lun', 'lin', 'ling', 'lu', 'l', 'w']
    },
    {
      id: 'la', mm: 'လ', rom: 'La', zhPron: '拉', ipa: '/la̰/',
      weekday: 'wed_am', gender: 'f', syllables: 1, pos: ['first', 'mid'],
      meaning: '明月', detail: '直指皎潔圓月，常見於詩意溫柔的女名（如 La Won、La Pyae）。',
      themes: ['celestial', 'grace', 'light'],
      sounds: ['la', 'le', 'l', 'lu', 'na']
    },
    {
      id: 'lay', mm: 'လေး', rom: 'Lay', zhPron: '蕾', ipa: '/lé/',
      weekday: 'wed_am', gender: 'f', syllables: 1, pos: ['last'],
      meaning: '可愛、珍愛', detail: '帶有一份靈巧親暱的溫柔感，常作女名收尾。',
      themes: ['grace', 'joy'],
      sounds: ['lei', 'li', 'le', 'la', 'ly', 'l']
    },
    {
      id: 'hla', mm: 'လှ', rom: 'Hla', zhPron: '拉（帶清氣音）', ipa: '/l̥a̰/',
      weekday: 'wed_am', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '美麗、秀雅', detail: '緬語中「美麗」的本字（聲母為 လ，屬週三上午），典雅大方。',
      themes: ['grace', 'flower', 'noble'],
      sounds: ['la', 'ha', 'l', 'h']
    },
    {
      id: 'hlaing', mm: 'လှိုင်', rom: 'Hlaing', zhPron: '萊（鼻音輕收）', ipa: '/l̥àɪɴ/',
      weekday: 'wed_am', gender: 'u', syllables: 1, pos: ['first', 'last'],
      meaning: '豐盈、繁盛', detail: '意為物阜民豐、才華洋溢，聲母屬 လ（週三上午）。',
      themes: ['prosperity', 'flower'],
      sounds: ['lai', 'liang', 'lang', 'l', 'h']
    },
    {
      id: 'win', mm: 'ဝင်း', rom: 'Win', zhPron: '溫', ipa: '/wɪ́ɴ/',
      weekday: 'wed_am', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '閃耀、光彩煥發', detail: '象徵由內而外散發的溫暖光芒，男女名皆極為經典。',
      themes: ['light', 'prosperity', 'joy'],
      sounds: ['wen', 'wan', 'wei', 'w', 'v', 'wi', 'vin', 'min']
    },
    {
      id: 'wai', mm: 'ဝေ', rom: 'Wai', zhPron: '薇', ipa: '/wè/',
      weekday: 'wed_am', gender: 'f', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '繁盛、馥郁滿溢', detail: '如繁花盛放、甘露遍灑，讀起來輕柔悅耳。',
      themes: ['flower', 'grace', 'prosperity'],
      sounds: ['wei', 'hui', 'w', 'v', 'wa', 'vi']
    },
    {
      id: 'wutyi', mm: 'ဝတ်ရည်', rom: 'Wut Yee', zhPron: '烏伊', ipa: '/wʊʔ jì/',
      weekday: 'wed_am', gender: 'f', syllables: 2, pos: ['first', 'last'],
      meaning: '花蜜、芳華甘露', detail: '緬語極具詩意的美麗詞彙，象徵純淨甜美與優雅靈氣。',
      themes: ['flower', 'grace', 'joy'],
      sounds: ['wu', 'yi', 'wei', 'w', 'v', 'yu']
    },
    {
      id: 'wint', mm: 'ဝင့်', rom: 'Wint', zhPron: '溫（輕頓）', ipa: '/wɪ̰ɴ/',
      weekday: 'wed_am', gender: 'f', syllables: 1, pos: ['first', 'mid'],
      meaning: '綻放、自信優雅', detail: '形容如花朵昂首綻放般的自信神采，非常受現代女性喜愛。',
      themes: ['flower', 'noble', 'grace'],
      sounds: ['wen', 'wan', 'w', 'v', 'wi']
    },
    {
      id: 'wunna', mm: 'ဝဏ္ဏ', rom: 'Wunna', zhPron: '溫納', ipa: '/wʊ̀ɴna̰/',
      weekday: 'wed_am', gender: 'm', syllables: 2, pos: ['first'],
      meaning: '金輝、光彩耀目', detail: '巴利語「光輝、色澤」之意，溫雅有書卷氣的男名。',
      themes: ['gem', 'light', 'noble'],
      sounds: ['wen', 'wan', 'wu', 'w', 'v', 'na']
    },

    // ==================== 星期三下午 (wed_pm / Rahu: ယ ရ) ====================
    {
      id: 'yadanar', mm: 'ရတနာ', rom: 'Yadanar', zhPron: '雅達娜', ipa: '/jədənà/',
      weekday: 'wed_pm', gender: 'f', syllables: 3, pos: ['first', 'last'],
      meaning: '稀世珍寶', detail: '源自巴利語 Ratana（珠寶），寓意如稀世珍寶般尊貴無價。',
      themes: ['gem', 'noble', 'royal'],
      sounds: ['ya', 'da', 'na', 'y', 'r', 'ra', 'la']
    },
    {
      id: 'yamin', mm: 'ယမင်း', rom: 'Yamin', zhPron: '雅敏', ipa: '/jəmɪ́ɴ/',
      weekday: 'wed_pm', gender: 'f', syllables: 2, pos: ['first'],
      meaning: '優雅佳人', detail: '古典雅緻的緬甸女名詞彙，意指氣質出眾的女子。',
      themes: ['grace', 'noble', 'royal'],
      sounds: ['ya', 'min', 'mi', 'y', 'am', 'em', 'yi']
    },
    {
      id: 'yoon', mm: 'ယွန်း', rom: 'Yoon', zhPron: '韻', ipa: '/jʊ́ɴ/',
      weekday: 'wed_pm', gender: 'f', syllables: 1, pos: ['first', 'mid'],
      meaning: '細緻漆藝、雅韻', detail: '源自緬甸傳統藝術「漆器」，氣質溫潤柔美且充滿文藝感。',
      themes: ['grace', 'noble', 'flower'],
      sounds: ['yun', 'yong', 'yuan', 'y', 'yu', 'r', 'jun']
    },
    {
      id: 'yu', mm: 'ယု', rom: 'Yu', zhPron: '玉', ipa: '/jṵ/',
      weekday: 'wed_pm', gender: 'f', syllables: 1, pos: ['first', 'mid'],
      meaning: '溫柔呵護、惹人憐愛', detail: '發音清甜柔軟，在緬甸女名中非常常見。',
      themes: ['grace', 'joy'],
      sounds: ['yu', 'ru', 'you', 'y', 'r', 'u']
    },
    {
      id: 'ye', mm: 'ရဲ', rom: 'Ye', zhPron: '耶', ipa: '/jɛ́/',
      weekday: 'wed_pm', gender: 'm', syllables: 1, pos: ['first', 'mid'],
      meaning: '勇敢、赤誠熱血', detail: '象徵無畏勇氣與熱血正義，是緬甸極受歡迎的陽剛男名字。',
      themes: ['courage', 'royal'],
      sounds: ['ye', 'yi', 're', 'y', 'r', 'er', 'e']
    },
    {
      id: 'yan', mm: 'ရန်', rom: 'Yan', zhPron: '揚', ipa: '/jàɴ/',
      weekday: 'wed_pm', gender: 'm', syllables: 1, pos: ['first'],
      meaning: '守護、平安無憂', detail: '常見於「ရန်နိုင် (Yan Naing 戰勝困難)」「ရန်အောင် (Yan Aung)」等霸氣男名。',
      themes: ['courage', 'peace'],
      sounds: ['yan', 'yang', 'ran', 'y', 'r', 'an', 'ry']
    },
    {
      id: 'shwe', mm: 'ရွှေ', rom: 'Shwe', zhPron: '瑞', ipa: '/ʃwè/',
      weekday: 'wed_pm', gender: 'u', syllables: 1, pos: ['first', 'mid'],
      meaning: '黃金、尊貴閃耀', detail: '緬甸最具代表性的吉慶之字「黃金」（聲母為 ရ，屬週三下午）。',
      themes: ['gem', 'royal', 'prosperity'],
      sounds: ['rui', 'shui', 'shu', 's', 'sh', 'r', 'ch', 'so']
    },
    {
      id: 'yee', mm: 'ရည်', rom: 'Yee', zhPron: '伊', ipa: '/jì/',
      weekday: 'wed_pm', gender: 'f', syllables: 1, pos: ['mid', 'last'],
      meaning: '品格、清澄甘露', detail: '意指美好的氣韻與德行，非常適合作為女名尾字。',
      themes: ['grace', 'wisdom', 'noble'],
      sounds: ['yi', 'ri', 'li', 'y', 'i', 'e']
    },
    {
      id: 'yint', mm: 'ရင့်', rom: 'Yint', zhPron: '印', ipa: '/jɪ̰ɴ/',
      weekday: 'wed_pm', gender: 'm', syllables: 1, pos: ['mid', 'last'],
      meaning: '沉穩、堅毅成熟', detail: '常配於男名中後段（如 ရဲရင့် 勇敢堅毅），沉著有力。',
      themes: ['courage', 'wisdom', 'noble'],
      sounds: ['yin', 'ying', 'ren', 'y', 'r']
    },

    // ==================== 星期四 (thu: ပ ဖ ဗ ဘ မ) ====================
    {
      id: 'may', mm: 'မေ', rom: 'May', zhPron: '梅', ipa: '/mè/',
      weekday: 'thu', gender: 'f', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '慈愛、柔美佳人', detail: '最經典溫柔的緬甸女名字之一，讀音清麗優雅。',
      themes: ['grace', 'peace', 'joy'],
      sounds: ['mei', 'mai', 'mi', 'm', 'ma', 'me', 'em']
    },
    {
      id: 'moe', mm: 'မိုး', rom: 'Moe', zhPron: '莫', ipa: '/mó/',
      weekday: 'thu', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '天空、甘霖雨露', detail: '既指遼闊蒼穹，也如潤澤大地的甘露，男女名皆極為動聽。',
      themes: ['celestial', 'flower', 'prosperity'],
      sounds: ['mo', 'mu', 'meng', 'm', 'ma', 'me']
    },
    {
      id: 'min', mm: 'မင်း', rom: 'Min', zhPron: '敏', ipa: '/mɪ́ɴ/',
      weekday: 'thu', gender: 'm', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '君王、卓絕領袖', detail: '象徵王者氣度與出眾才幹，是緬甸最經典的男名用字之一。',
      themes: ['royal', 'noble', 'courage'],
      sounds: ['ming', 'min', 'meng', 'm', 'mi', 'ma', 'ben']
    },
    {
      id: 'myat', mm: 'မြတ်', rom: 'Myat', zhPron: '妙（短收）', ipa: '/mjaʔ/',
      weekday: 'thu', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '高貴、崇高純潔', detail: '極富書卷與高雅氣質的字，無論男女名搭配皆顯不凡。',
      themes: ['noble', 'wisdom', 'grace'],
      sounds: ['miao', 'mia', 'ma', 'm', 'mi', 'me']
    },
    {
      id: 'myint', mm: 'မြင့်', rom: 'Myint', zhPron: '敏（輕頓）', ipa: '/mjɪ̰ɴ/',
      weekday: 'thu', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '崇高、志向遠大', detail: '寓意品格高潔、步步高升。',
      themes: ['noble', 'royal', 'courage'],
      sounds: ['ming', 'min', 'm', 'mi']
    },
    {
      id: 'myo', mm: 'မျိုး', rom: 'Myo', zhPron: '謬', ipa: '/mjó/',
      weekday: 'thu', gender: 'm', syllables: 1, pos: ['first', 'mid'],
      meaning: '傳承、名門風範', detail: '穩重有擔當的傳統男名字，寓意光耀門楣。',
      themes: ['noble', 'royal'],
      sounds: ['miao', 'mo', 'm', 'mi']
    },
    {
      id: 'phyo', mm: 'ဖြိုး', rom: 'Phyo', zhPron: '飄', ipa: '/pʰjó/',
      weekday: 'thu', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '豐盛、生機勃勃', detail: '寓意才華與福氣如湧泉般豐沛，男女皆宜且現代感強。',
      themes: ['prosperity', 'joy', 'light'],
      sounds: ['piao', 'po', 'fu', 'fei', 'p', 'f', 'ph', 'b']
    },
    {
      id: 'phyu', mm: 'ဖြူ', rom: 'Phyu', zhPron: '普優（連讀）', ipa: '/pʰjù/',
      weekday: 'thu', gender: 'f', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '純白、潔淨無瑕', detail: '象徵赤子之心與純潔高雅，是極經典的緬甸女名字。',
      themes: ['grace', 'light', 'peace'],
      sounds: ['fu', 'pu', 'fei', 'p', 'f', 'ph', 'yu']
    },
    {
      id: 'pyae', mm: 'ပြည့်', rom: 'Pyae', zhPron: '佩', ipa: '/pjḛ/',
      weekday: 'thu', gender: 'u', syllables: 1, pos: ['first', 'mid'],
      meaning: '圓滿、充盈', detail: '取自「圓滿完整 ပြည့်စုံ」，男女皆極受歡迎的吉字。',
      themes: ['prosperity', 'peace', 'joy'],
      sounds: ['pei', 'bai', 'pi', 'p', 'b', 'f', 'pe']
    },
    {
      id: 'paing', mm: 'ပိုင်', rom: 'Paing', zhPron: '派（鼻音輕收）', ipa: '/pàɪɴ/',
      weekday: 'thu', gender: 'm', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '掌舵、自在掌控', detail: '近年人氣極高的帥氣男名字，象徵自信與主導人生。',
      themes: ['royal', 'courage', 'prosperity'],
      sounds: ['pai', 'bai', 'peng', 'bang', 'p', 'b', 'pa']
    },
    {
      id: 'poe', mm: 'ပိုး', rom: 'Poe', zhPron: '波', ipa: '/pó/',
      weekday: 'thu', gender: 'f', syllables: 1, pos: ['first', 'mid'],
      meaning: '絲綢、溫潤光澤', detail: '如絲緞般柔滑珍貴，極富氣質的女名開頭字（如 Poe Ei、Poe Mamhe）。',
      themes: ['grace', 'gem'],
      sounds: ['bo', 'po', 'bao', 'p', 'b', 'pa']
    },
    {
      id: 'phone', mm: 'ဘုန်း', rom: 'Phone', zhPron: '蓬', ipa: '/pʰóʊɴ/',
      weekday: 'thu', gender: 'm', syllables: 1, pos: ['first', 'mid'],
      meaning: '福德、榮光威望', detail: '源自巴利語，寓意深厚福報與尊貴氣場。',
      themes: ['prosperity', 'royal', 'noble'],
      sounds: ['feng', 'peng', 'bang', 'bo', 'b', 'p', 'f']
    },
    {
      id: 'pan', mm: 'ပန်း', rom: 'Pan', zhPron: '潘', ipa: '/páɴ/',
      weekday: 'thu', gender: 'f', syllables: 1, pos: ['first', 'mid'],
      meaning: '繁花、綻放之美', detail: '直指鮮花，柔和清新，適合喜歡自然意象的女性。',
      themes: ['flower', 'grace', 'joy'],
      sounds: ['pan', 'fang', 'ban', 'p', 'f', 'b']
    },
    {
      id: 'pearl', mm: 'ပုလဲ', rom: 'Pale', zhPron: '帕蕾', ipa: '/pəlɛ́/',
      weekday: 'thu', gender: 'f', syllables: 2, pos: ['first', 'last'],
      meaning: '珍珠', detail: '如深海明珠般溫潤生輝，極具優雅女人味。',
      themes: ['gem', 'grace', 'noble'],
      sounds: ['pa', 'ba', 'pe', 'le', 'la', 'p', 'b']
    },

    // ==================== 星期五 (fri: သ ဟ) ====================
    {
      id: 'thura', mm: 'သူရ', rom: 'Thura', zhPron: '圖拉', ipa: '/θùja̰/',
      weekday: 'fri', gender: 'm', syllables: 2, pos: ['first'],
      meaning: '勇士、太陽之光', detail: '巴利語「英勇無畏、太陽」之意，氣勢昂揚的經典男名。',
      themes: ['courage', 'light', 'royal'],
      sounds: ['tu', 'su', 'shu', 'th', 't', 's', 'ra', 'la']
    },
    {
      id: 'thet', mm: 'သက်', rom: 'Thet', zhPron: '特（輕咬舌）', ipa: '/θɛʔ/',
      weekday: 'fri', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '生命、長壽活力', detail: '象徵生生不息的生命力，男女皆宜的經典好字。',
      themes: ['peace', 'prosperity', 'joy'],
      sounds: ['te', 'de', 'se', 'th', 't', 's']
    },
    {
      id: 'thiri', mm: 'သီရိ', rom: 'Thiri', zhPron: '希里', ipa: '/θìɹḭ/',
      weekday: 'fri', gender: 'f', syllables: 2, pos: ['first', 'last'],
      meaning: '吉祥、輝煌尊貴', detail: '巴利語 Siri（吉祥光輝），緬甸最典雅高貴的女名用詞之一。',
      themes: ['royal', 'noble', 'prosperity'],
      sounds: ['si', 'xi', 'shi', 'ti', 'ri', 'li', 'th', 's']
    },
    {
      id: 'thandar', mm: 'သန္တာ', rom: 'Thandar', zhPron: '桑達', ipa: '/θàɴdà/',
      weekday: 'fri', gender: 'f', syllables: 2, pos: ['first', 'last'],
      meaning: '紅珊瑚、溫潤典雅', detail: '象徵南海珍貴珊瑚，華美而溫潤。',
      themes: ['gem', 'grace', 'flower'],
      sounds: ['san', 'shan', 'dan', 'da', 'th', 's', 't']
    },
    {
      id: 'thida', mm: 'သီတာ', rom: 'Thida', zhPron: '希達', ipa: '/θìdà/',
      weekday: 'fri', gender: 'f', syllables: 2, pos: ['first', 'last'],
      meaning: '清涼甘泉、明淨', detail: '象徵如山泉般清澈涼爽、滋潤人心。',
      themes: ['peace', 'grace', 'light'],
      sounds: ['si', 'xi', 'ti', 'da', 'th', 's', 't']
    },
    {
      id: 'thant', mm: 'သန့်', rom: 'Thant', zhPron: '桑（輕頓）', ipa: '/θa̰ɴ/',
      weekday: 'fri', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '純淨、端正高潔', detail: '聯合國前秘書長宇丹（U Thant）同字，寓意清廉純粹。',
      themes: ['noble', 'peace', 'wisdom'],
      sounds: ['san', 'shan', 'tan', 'th', 's', 't']
    },
    {
      id: 'thaw', mm: 'သော်', rom: 'Thaw', zhPron: '索（咬舌）', ipa: '/θɔ̀/',
      weekday: 'fri', gender: 'u', syllables: 1, pos: ['first', 'mid'],
      meaning: '明月、星月之輝', detail: '取自「သော်တာ 明月」，現代文青感十足的雅字。',
      themes: ['celestial', 'light', 'wisdom'],
      sounds: ['suo', 'tao', 'shao', 'th', 't', 's', 'so']
    },
    {
      id: 'thuta', mm: 'သုတ', rom: 'Thuta', zhPron: '蘇塔', ipa: '/θṵta̰/',
      weekday: 'fri', gender: 'm', syllables: 2, pos: ['first'],
      meaning: '博學、智慧學識', detail: '緬語「知識、學問」之義，最適合文雅書卷氣的男生。',
      themes: ['wisdom', 'noble'],
      sounds: ['su', 'shu', 'tu', 'ta', 'th', 's', 't']
    },
    {
      id: 'theingi', mm: 'သိင်္ဂီ', rom: 'Theingi', zhPron: '辛吉', ipa: '/θèɪɴɡì/',
      weekday: 'fri', gender: 'f', syllables: 2, pos: ['first', 'last'],
      meaning: '赤金、閃耀光華', detail: '古典詩詞中形容最純淨黃金的雅稱，華貴迷人。',
      themes: ['gem', 'royal', 'light'],
      sounds: ['xin', 'xing', 'ting', 'ji', 'th', 's']
    },
    {
      id: 'hein', mm: 'ဟိန်း', rom: 'Hein', zhPron: '海恩（連讀）', ipa: '/héɪɴ/',
      weekday: 'fri', gender: 'm', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '威望、氣勢宏亮', detail: '現代緬甸男生非常熱門的帥氣用字，象徵氣場強大。',
      themes: ['royal', 'courage', 'light'],
      sounds: ['hai', 'han', 'heng', 'he', 'h', 'he', 'ha', 'hen']
    },
    {
      id: 'han', mm: 'ဟန်', rom: 'Han', zhPron: '漢', ipa: '/hàɴ/',
      weekday: 'fri', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '風采、優雅儀態', detail: '形容舉手投足皆有風度與魅力，簡潔大方。',
      themes: ['grace', 'royal', 'noble'],
      sounds: ['han', 'hang', 'he', 'h', 'ha', 'an']
    },
    {
      id: 'hsu_h', mm: 'ဟေမာန်', rom: 'Hayman', zhPron: '海曼', ipa: '/hèmàɴ/',
      weekday: 'fri', gender: 'f', syllables: 2, pos: ['first'],
      meaning: '冬韻、清冽雅緻', detail: '源自緬甸文藝詞彙「清涼冬日」，獨特而富有詩意。',
      themes: ['flower', 'grace', 'peace'],
      sounds: ['hai', 'han', 'he', 'man', 'h', 'm']
    },

    // ==================== 星期六 (sat: တ ထ ဒ ဓ န) ====================
    {
      id: 'htet', mm: 'ထက်', rom: 'Htet', zhPron: '特（短促）', ipa: '/tʰɛʔ/',
      weekday: 'sat', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '詞義依來源與語境而異', detail: '常見姓名詞素；不同來源對 Htet 的字面義有分歧，本工具不把單一寓意當成定論。',
      themes: ['wisdom', 'courage', 'noble'],
      sounds: ['te', 'de', 'he', 'ti', 't', 'h', 'ht']
    },
    {
      id: 'htun', mm: 'ထွန်း', rom: 'Htun', zhPron: '吞（送氣）', ipa: '/tʰʊ́ɴ/',
      weekday: 'sat', gender: 'm', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '照耀、輝煌興盛', detail: '寓意光芒四射、前程似錦，非常經典大氣的男名用字。',
      themes: ['light', 'prosperity', 'royal'],
      sounds: ['tun', 'tong', 'dong', 't', 'd', 'h', 'tu']
    },
    {
      id: 'tin', mm: 'တင်', rom: 'Tin', zhPron: '丁', ipa: '/tɪ̀ɴ/',
      weekday: 'sat', gender: 'u', syllables: 1, pos: ['first', 'mid'],
      meaning: '敬奉、溫厚端方', detail: '傳統穩重而親切的緬甸經典用字。',
      themes: ['noble', 'peace'],
      sounds: ['ting', 'ding', 'tian', 't', 'd', 'ti']
    },
    {
      id: 'tint', mm: 'တင့်', rom: 'Tint', zhPron: '丁（輕頓）', ipa: '/tɪ̰ɴ/',
      weekday: 'sat', gender: 'u', syllables: 1, pos: ['mid', 'last'],
      meaning: '得體、光采大方', detail: '意為風姿綽約、恰如其分的美好。',
      themes: ['grace', 'noble', 'light'],
      sounds: ['ting', 'ding', 't', 'd']
    },
    {
      id: 'naing', mm: 'နိုင်', rom: 'Naing', zhPron: '奈（鼻音輕收）', ipa: '/nàɪɴ/',
      weekday: 'sat', gender: 'm', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '勝任、所向披靡', detail: '象徵能力出眾、能勝任重責大任。',
      themes: ['courage', 'royal', 'prosperity'],
      sounds: ['nai', 'ning', 'nan', 'n', 'na', 'ni']
    },
    {
      id: 'nandar', mm: 'နန္ဒာ', rom: 'Nandar', zhPron: '南達', ipa: '/nàɴdà/',
      weekday: 'sat', gender: 'f', syllables: 2, pos: ['first', 'last'],
      meaning: '歡欣、愉悅幸福', detail: '源自巴利語 Nanda（喜樂），音色柔美高雅。',
      themes: ['joy', 'grace', 'noble'],
      sounds: ['nan', 'na', 'da', 'n', 'd', 'an']
    },
    {
      id: 'nilar', mm: 'နီလာ', rom: 'Nilar', zhPron: '尼拉', ipa: '/nìlà/',
      weekday: 'sat', gender: 'f', syllables: 2, pos: ['first', 'last'],
      meaning: '藍寶石', detail: '緬甸名貴寶石「藍寶石」，象徵深邃智慧與高潔忠誠。',
      themes: ['gem', 'wisdom', 'noble'],
      sounds: ['ni', 'na', 'la', 'li', 'n', 'l']
    },
    {
      id: 'nwe', mm: 'နွယ်', rom: 'Nwe', zhPron: '努欸（連讀）', ipa: '/nwɛ̀/',
      weekday: 'sat', gender: 'f', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '柔蔓、溫婉綿長', detail: '如春藤般柔韌優雅、綿延不絕，非常女性化的經典美字。',
      themes: ['flower', 'grace', 'peace'],
      sounds: ['nuan', 'wei', 'nei', 'n', 'w', 'nu']
    },
    {
      id: 'hnin', mm: 'နှင်း', rom: 'Hnin', zhPron: '寧（帶輕氣音）', ipa: '/n̥ɪ́ɴ/',
      weekday: 'sat', gender: 'f', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '晨露、瑞雪', detail: '意為清晨露珠與純潔白雪（聲母為 န，屬星期六），浪漫唯美。',
      themes: ['flower', 'grace', 'peace'],
      sounds: ['ning', 'nin', 'ling', 'xin', 'n', 'h']
    },
    {
      id: 'nay', mm: 'နေ', rom: 'Nay', zhPron: '內', ipa: '/nè/',
      weekday: 'sat', gender: 'u', syllables: 1, pos: ['first', 'mid'],
      meaning: '太陽、暖陽', detail: '意為照耀萬物的太陽，開朗正向，男女皆宜（如 နေလင်း 陽光）。',
      themes: ['light', 'celestial', 'joy'],
      sounds: ['nei', 'na', 'ni', 'n', 'ne', 'le']
    },
    {
      id: 'noe', mm: 'နိုး', rom: 'Noe', zhPron: '諾', ipa: '/nó/',
      weekday: 'sat', gender: 'f', syllables: 1, pos: ['last'],
      meaning: '珍愛、甦醒生機', detail: '常與 မြတ် 組成「မြတ်နိုး（深深珍愛）」，溫柔動人。',
      themes: ['grace', 'joy'],
      sounds: ['nuo', 'no', 'n', 'lo']
    },
    {
      id: 'di', mm: 'ဒီပါ', rom: 'Dipa', zhPron: '迪帕', ipa: '/dìpà/',
      weekday: 'sat', gender: 'm', syllables: 2, pos: ['first'],
      meaning: '明燈、指引之光', detail: '巴利語「光亮燈火、島嶼」，沉穩有書卷氣息。',
      themes: ['light', 'wisdom', 'peace'],
      sounds: ['di', 'de', 'da', 'd', 't', 'pa']
    },

    // ==================== 經典雅緻搭配尾字 / 中字（提升真實感） ====================
    {
      id: 'sone', mm: 'စုံ', rom: 'Sone', zhPron: '松', ipa: '/sòʊɴ/',
      weekday: 'tue', gender: 'u', syllables: 1, pos: ['last'],
      meaning: '周全、圓滿無缺', detail: '常接在 ပြည့် 後組成「ပြည့်စုံ（圓滿完善）」，寓意極佳。',
      themes: ['prosperity', 'peace'],
      sounds: ['song', 'cong', 's', 'z']
    },
    {
      id: 'chan', mm: 'ချမ်း', rom: 'Chan', zhPron: '昌', ipa: '/tɕʰáɴ/',
      weekday: 'mon', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '安泰、清涼舒適', detail: '取自「ငြိမ်းချမ်း 和平安樂」，柔和溫暖。',
      themes: ['peace', 'joy', 'prosperity'],
      sounds: ['chang', 'chen', 'cheng', 'chan', 'ch', 'q', 'c']
    },
    {
      id: 'mon', mm: 'မွန်', rom: 'Mon', zhPron: '蒙', ipa: '/mʊ̀ɴ/',
      weekday: 'thu', gender: 'f', syllables: 1, pos: ['mid', 'last'],
      meaning: '端莊、溫良高雅', detail: '形容品性良善高雅，極常見於現代緬甸女名尾字。',
      themes: ['grace', 'noble', 'peace'],
      sounds: ['meng', 'men', 'man', 'm', 'mo']
    },
    {
      id: 'waddy', mm: 'ဝတီ', rom: 'Waddy', zhPron: '瓦迪', ipa: '/wədì/',
      weekday: 'wed_am', gender: 'f', syllables: 2, pos: ['last'],
      meaning: '才德兼備、優雅公主', detail: '源自古典王室女名尾綴，氣質華麗優雅（如 ယွန်းဝတီ）。',
      themes: ['royal', 'noble', 'grace'],
      sounds: ['wa', 'di', 'w', 'v', 'de']
    },
    {
      id: 'khet', mm: 'ခေတ်', rom: 'Khet', zhPron: '凱特（短促）', ipa: '/kʰɪʔ/',
      weekday: 'mon', gender: 'u', syllables: 1, pos: ['first', 'last'],
      meaning: '時代、引領潮流', detail: '意為新時代與先鋒，極具現代感的文青用字。',
      themes: ['wisdom', 'light', 'royal'],
      sounds: ['kai', 'ke', 'k', 'c', 'ch']
    },
    {
      id: 'sanda', mm: 'စန္ဒာ', rom: 'Sanda', zhPron: '桑達', ipa: '/sàɴdà/',
      weekday: 'tue', gender: 'f', syllables: 2, pos: ['first', 'last'],
      meaning: '皎潔明月', detail: '巴利語「月亮」，溫柔浪漫且充滿古典美。',
      themes: ['celestial', 'grace', 'light'],
      sounds: ['san', 'shan', 'da', 's', 'c']
    },
    {
      id: 'kyal', mm: 'ကြယ်စင်', rom: 'Kyal Sin', zhPron: '杰辛', ipa: '/tɕɛ̀ zɪ̀ɴ/',
      weekday: 'mon', gender: 'u', syllables: 2, pos: ['first', 'last'],
      meaning: '純淨星辰', detail: '意指閃亮無瑕的星星，浪漫清澈、深受年輕人喜愛。',
      themes: ['celestial', 'light', 'grace'],
      sounds: ['jie', 'xin', 'xing', 'j', 'k', 's']
    },
    {
      id: 'myintmo', mm: 'မြင့်မိုရ်', rom: 'Myint Mo', zhPron: '敏莫', ipa: '/mjɪ̰ɴ mò/',
      weekday: 'thu', gender: 'u', syllables: 2, pos: ['first'],
      meaning: '須彌聖山、崇高無比', detail: '象徵如聖山般巍峨崇高與深厚恩情。',
      themes: ['noble', 'royal', 'peace'],
      sounds: ['ming', 'mo', 'm']
    },
    {
      id: 'zabe', mm: 'စံပယ်', rom: 'Sabe', zhPron: '薩貝', ipa: '/zəbɛ̀/',
      weekday: 'tue', gender: 'f', syllables: 2, pos: ['first', 'last'],
      meaning: '茉莉花', detail: '緬甸人最鍾愛的清雅白花，象徵純潔與淡雅芬芳。',
      themes: ['flower', 'grace', 'peace'],
      sounds: ['sa', 'bei', 's', 'z', 'b']
    },
    {
      id: 'tun', mm: 'ထွန်း', rom: 'Tun', zhPron: '吞', ipa: '/tʰʊ́ɴ/',
      weekday: 'sat', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '興盛、茁長', detail: '姓名語料常見詞素；字典釋義為「興盛、茁長」。',
      themes: ['prosperity', 'light', 'courage'],
      sounds: ['tun', 'toon', 't', 'th']
    },
    {
      id: 'thein', mm: 'သိန်း', rom: 'Thein', zhPron: '廷', ipa: '/θéɪɴ/',
      weekday: 'fri', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '富足、光耀（詞義隨語境而異）', detail: '常見姓名詞素；不同詞典所列義項略有差異，這裡保留語境彈性。',
      themes: ['prosperity', 'light', 'noble'],
      sounds: ['thein', 'tein', 'thin', 'th']
    },
    {
      id: 'than', mm: 'သန်း', rom: 'Than', zhPron: '坦', ipa: '/θáɴ/',
      weekday: 'fri', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '百萬、豐盛', detail: '常見姓名詞素；字典義為「百萬」，寓意解讀不等同於固定人名含義。',
      themes: ['prosperity', 'noble'],
      sounds: ['than', 'tan', 'th']
    },
    {
      id: 'sein', mm: 'စိန်', rom: 'Sein', zhPron: '仙', ipa: '/sèɪɴ/',
      weekday: 'tue', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '鑽石', detail: '常見姓名詞素，字典義為鑽石；可用於不同性別的名字。',
      themes: ['gem', 'noble', 'light'],
      sounds: ['sein', 'sain', 'san', 's']
    },
    {
      id: 'nyunt', mm: 'ညွန့်', rom: 'Nyunt', zhPron: '紐', ipa: '/ɲʊ̰ɴ/',
      weekday: 'tue', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '嫩芽、枝梢', detail: '常見姓名詞素；字典義包含嫩芽、頂梢等。',
      themes: ['flower', 'prosperity', 'noble'],
      sounds: ['nyunt', 'nyun', 'ny', 'n']
    },
    {
      id: 'htoo', mm: 'ထူး', rom: 'Htoo', zhPron: '圖', ipa: '/tʰú/',
      weekday: 'sat', gender: 'm', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '出眾、特別', detail: '常見姓名詞素；字典義為出眾、特別。',
      themes: ['wisdom', 'courage', 'noble'],
      sounds: ['htoo', 'thu', 'tu', 'too']
    },
    {
      id: 'htut', mm: 'ထွတ်', rom: 'Htut', zhPron: '突', ipa: '/tʰʊʔ/',
      weekday: 'sat', gender: 'm', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '頂峰、尖端', detail: '常見姓名詞素；字典義指頂端或高峰。',
      themes: ['noble', 'courage', 'royal'],
      sounds: ['htut', 'tut', 'thut', 't']
    },
    {
      id: 'htin', mm: 'ထင်', rom: 'Htin', zhPron: '廷', ipa: '/tʰɪ́ɴ/',
      weekday: 'sat', gender: 'm', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '顯著、醒目', detail: '姓名語料可見的詞素；字典釋義為顯著、醒目。',
      themes: ['light', 'noble', 'wisdom'],
      sounds: ['htin', 'tin', 'thin', 'th']
    },
    {
      id: 'gyi', mm: 'ကြီး', rom: 'Gyi', zhPron: '吉', ipa: '/tɕí/',
      weekday: 'mon', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '大、年長', detail: '可作名字詞素；字典義為大、年長。',
      themes: ['noble', 'royal', 'wisdom'],
      sounds: ['gyi', 'kyi', 'ji', 'g', 'k']
    },
    {
      id: 'htay', mm: 'ဌေး', rom: 'Htay', zhPron: '岱', ipa: '/tʰé/',
      weekday: 'unassigned', gender: 'u', syllables: 1, pos: ['mid', 'last'],
      meaning: '富裕', detail: '名字語料常見詞素，意為富裕；資料來源指出其羅馬拼寫與星期首字母分類不易直接對應，因此不把它當作星期首字。',
      themes: ['prosperity', 'noble'],
      sounds: ['htay', 'tay', 'the', 'th']
    },
    {
      id: 'chit', mm: 'ချစ်', rom: 'Chit', zhPron: '七', ipa: '/tɕʰɪʔ/',
      weekday: 'mon', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '愛、珍愛', detail: '常見姓名詞素；字典義為愛。',
      themes: ['grace', 'joy', 'peace'], sounds: ['chit', 'chi', 'ch', 'q']
    },
    {
      id: 'cho', mm: 'ချို', rom: 'Cho', zhPron: '秋', ipa: '/tɕʰò/',
      weekday: 'mon', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '甜美', detail: '常見姓名詞素；字典義為甜。',
      themes: ['grace', 'joy'], sounds: ['cho', 'qiao', 'ch', 'q']
    },
    {
      id: 'khaing', mm: 'ခိုင်', rom: 'Khaing', zhPron: '康', ipa: '/kʰàɪɴ/',
      weekday: 'mon', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '堅固、堅實', detail: '常見姓名詞素；姓名語料記錄男女兩用。',
      themes: ['courage', 'peace', 'noble'], sounds: ['khaing', 'khine', 'kai', 'k']
    },
    {
      id: 'maw', mm: 'မော်', rom: 'Maw', zhPron: '茂', ipa: '/mɔ̀/',
      weekday: 'thu', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '出眾', detail: '姓名語料中可見的詞素；字典義為出眾。',
      themes: ['noble', 'royal'], sounds: ['maw', 'mo', 'm']
    },
    {
      id: 'mi', mm: 'မိ', rom: 'Mi', zhPron: '米', ipa: '/mḭ/',
      weekday: 'thu', gender: 'f', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '母親、女子', detail: '女性姓名中常見的詞素；字典義包含母親、女子或女孩。',
      themes: ['grace', 'peace', 'joy'], sounds: ['mi', 'mee', 'm']
    },
    {
      id: 'nu', mm: 'နု', rom: 'Nu', zhPron: '努', ipa: '/nṵ/',
      weekday: 'sat', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '柔嫩、清新', detail: '常見姓名詞素；字典義包含柔嫩、細緻或年輕。',
      themes: ['grace', 'flower', 'peace'], sounds: ['nu', 'noo', 'n']
    },
    {
      id: 'ohn', mm: 'အုန်း', rom: 'Ohn', zhPron: '翁', ipa: '/óʊɴ/',
      weekday: 'sun', gender: 'm', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '詞源與字面義不確定', detail: '語料中常見的人名詞素；來源對其字面義保留不確定說法，這裡不替它補定義。',
      themes: ['light', 'noble'], sounds: ['ohn', 'on', 'o', 'aung']
    },
    {
      id: 'paw', mm: 'ပေါ်', rom: 'Paw', zhPron: '坡', ipa: '/pɔ̀/',
      weekday: 'thu', gender: 'm', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '顯現、出現', detail: '常見姓名詞素；字典義為顯現或出現。',
      themes: ['light', 'prosperity'], sounds: ['paw', 'po', 'p']
    },
    {
      id: 'po', mm: 'ပို', rom: 'Po', zhPron: '波', ipa: '/pò/',
      weekday: 'thu', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '更多、超過', detail: '可見於不同性別的姓名；字典義為增加或超過。',
      themes: ['prosperity', 'joy'], sounds: ['po', 'bo', 'p']
    },
    {
      id: 'pwint', mm: 'ပွင့်', rom: 'Pwint', zhPron: '彭', ipa: '/pwḭɴ/',
      weekday: 'thu', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '花朵、綻放', detail: '常見姓名詞素；字典義為花朵。',
      themes: ['flower', 'grace', 'light'], sounds: ['pwint', 'pwin', 'p']
    },
    {
      id: 'thaung', mm: 'သောင်း', rom: 'Thaung', zhPron: '湯', ipa: '/θáʊɴ/',
      weekday: 'fri', gender: 'm', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '萬', detail: '常見姓名詞素；字典義為一萬，名字意涵會隨組合改變。',
      themes: ['prosperity', 'noble'], sounds: ['thaung', 'thoung', 'th']
    },
    {
      id: 'thi', mm: 'သီ', rom: 'Thi', zhPron: '提', ipa: '/θì/',
      weekday: 'fri', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '花環（詞源另有說法）', detail: '字典記錄的義項包括串起花朵成環；也有其他詞源解釋。',
      themes: ['flower', 'grace'], sounds: ['thi', 'thee', 'th']
    },
    {
      id: 'thin', mm: 'သင်း', rom: 'Thin', zhPron: '廷', ipa: '/θɪ́ɴ/',
      weekday: 'fri', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '芬芳', detail: '常見姓名詞素；字典義為芬芳。',
      themes: ['flower', 'grace'], sounds: ['thin', 'thinn', 'th']
    },
    {
      id: 'thu', mm: 'သူ', rom: 'Thu', zhPron: '圖', ipa: '/θù/',
      weekday: 'fri', gender: 'u', syllables: 1, pos: ['first', 'mid', 'last'],
      meaning: '人、個人', detail: '姓名詞素；來源所列字義包含「人」，不同詞典對人名用法的解釋不完全相同。',
      themes: ['grace', 'wisdom'], sounds: ['thu', 'thoo', 'th']
    },
    {
      id: 'thuzar', mm: 'သူဇာ', rom: 'Thuzar', zhPron: '圖扎', ipa: '/θù zà/',
      weekday: 'fri', gender: 'f', syllables: 2, pos: ['first', 'last'],
      meaning: '天界女子、天使', detail: '常見女性姓名；來源列有「天界女王」或「天使」等解釋。',
      themes: ['noble', 'grace', 'celestial'], sounds: ['thuzar', 'thuza', 'th']
    },
    {
      id: 'zarni', mm: 'ဇာနည်', rom: 'Zarni', zhPron: '扎尼', ipa: '/zà nì/',
      weekday: 'tue', gender: 'm', syllables: 2, pos: ['first', 'last'],
      meaning: '英雄', detail: '姓名語料常見的兩音節詞素；來源字典義為英雄。',
      themes: ['courage', 'royal', 'noble'], sounds: ['zarni', 'zani', 'za', 'z']
    }
  ];

  const MORPHEME_MAP = {};
  MORPHEMES.forEach((m) => {
    MORPHEME_MAP[m.id] = m;
  });

  /**
   * 編輯整理的名字靈感組合。它們只作生成候選，不代表語料中記錄過的完整姓名。
   */
  const CURATED_COMBOS = [
    // --- 星期日 (sun: အ) ---
    { ids: ['ei', 'may', 'lin'], gender: 'f', vibe: '溫柔明朗、如晨光般清新' },
    { ids: ['ei', 'myat', 'noe'], gender: 'f', vibe: '被深深珍愛的溫婉佳人' },
    { ids: ['ei', 'thandar'], gender: 'f', vibe: '柔美如珊瑚般溫潤典雅' },
    { ids: ['aye', 'myat', 'mon'], gender: 'f', vibe: '平靜高貴、端莊賢淑' },
    { ids: ['aye', 'chan', 'may'], gender: 'f', vibe: '安泰清涼、和順溫柔' },
    { ids: ['eain', 'kyal'], gender: 'f', vibe: '如星辰守候的溫暖歸宿' },
    { ids: ['eindra', 'lin'], gender: 'f', vibe: '端莊優雅、自帶光芒' },
    { ids: ['alin', 'may'], gender: 'f', vibe: '如晨曦般溫柔明媚' },
    { ids: ['aung', 'lin', 'htet'], gender: 'm', vibe: '明亮敏銳、旗開得勝' },
    { ids: ['aung', 'khant', 'min'], gender: 'm', vibe: '英挺大氣、領袖風範' },
    { ids: ['aung', 'myat', 'oo'], gender: 'm', vibe: '品格高尚、事事拔得頭籌' },
    { ids: ['aung', 'kaung', 'htet'], gender: 'm', vibe: '良善卓越、前途無量' },
    { ids: ['aung', 'pyae', 'sone'], gender: 'm', vibe: '圓滿成功、福氣周全' },
    { ids: ['arkar', 'lin'], gender: 'm', vibe: '如晴朗蒼穹般開闊光明' },
    { ids: ['arkar', 'min'], gender: 'm', vibe: '氣度恢弘、瀟灑自在' },
    { ids: ['alin', 'khant'], gender: 'u', vibe: '明亮俊逸、清朗大方' },

    // --- 星期一 (mon: က ခ ဂ ဃ င) ---
    { ids: ['khin', 'may', 'lin'], gender: 'f', vibe: '親切溫婉、明朗動人' },
    { ids: ['khin', 'wutyi'], gender: 'f', vibe: '溫柔可親、芳華如花蜜' },
    { ids: ['khin', 'myat', 'noe'], gender: 'f', vibe: '惹人喜愛、高貴被珍愛' },
    { ids: ['khin', 'hnin', 'wai'], gender: 'f', vibe: '親切柔和、如晨露繁花' },
    { ids: ['kay', 'zin', 'lin'], gender: 'f', vibe: '雅緻清麗、明朗俐落' },
    { ids: ['kay', 'thiri'], gender: 'f', vibe: '秀麗吉祥、端莊高雅' },
    { ids: ['kalyar', 'win'], gender: 'f', vibe: '賢淑絕美、光采耀人' },
    { ids: ['ngwe', 'hnin', 'wai'], gender: 'f', vibe: '如白銀晨露般純淨雅緻' },
    { ids: ['nyein', 'chan', 'may'], gender: 'f', vibe: '寧靜安和、心性溫柔' },
    { ids: ['kyaw', 'min', 'htet'], gender: 'm', vibe: '才德聞名、俊朗拔尖' },
    { ids: ['kyaw', 'lin', 'aung'], gender: 'm', vibe: '光明卓著、順遂成功' },
    { ids: ['kyaw', 'zin', 'htet'], gender: 'm', vibe: '俐落聰穎、氣度不凡' },
    { ids: ['kaung', 'myat', 'min'], gender: 'm', vibe: '溫良高貴、王者氣度' },
    { ids: ['kaung', 'khant', 'lin'], gender: 'm', vibe: '良善英挺、陽光開朗' },
    { ids: ['khant', 'min', 'htet'], gender: 'm', vibe: '英氣沉穩、才思敏捷' },
    { ids: ['khant', 'nyein', 'lin'], gender: 'm', vibe: '沉穩寧靜、清朗大器' },
    { ids: ['kyal', 'lin'], gender: 'u', vibe: '如純淨星光照亮夜空' },
    { ids: ['nyein', 'lin', 'htet'], gender: 'u', vibe: '溫潤寧靜、明朗聰慧' },

    // --- 星期二 (tue: စ ဆ ဇ ဈ ည) ---
    { ids: ['su', 'myat', 'noe'], gender: 'f', vibe: '集萬千寵愛與高貴於一身' },
    { ids: ['su', 'lin', 'htet'], gender: 'f', vibe: '聰慧明朗、匯聚美好' },
    { ids: ['hsu', 'myat', 'yee'], gender: 'f', vibe: '珍貴恩賜、品格優雅' },
    { ids: ['hsu', 'hnin', 'wai'], gender: 'f', vibe: '滿載祝福、清雅如晨露' },
    { ids: ['hsu', 'yadanar'], gender: 'f', vibe: '如稀世珠寶般的珍貴祝福' },
    { ids: ['san', 'thida'], gender: 'f', vibe: '如明月甘泉般澄澈溫柔' },
    { ids: ['sanda', 'win'], gender: 'f', vibe: '如皎潔月華般閃耀柔美' },
    { ids: ['zabe', 'nwe'], gender: 'f', vibe: '如清雅茉莉般溫婉芳醇' },
    { ids: ['zin', 'mar_f', 'lin'].filter(Boolean), gender: 'f', vibe: '清雅靈動' }, // guarded below
    { ids: ['zin', 'may', 'htet'], gender: 'f', vibe: '清雅柔美、聰慧亮眼' },
    { ids: ['zaw', 'min', 'htet'], gender: 'm', vibe: '卓越果敢、才幹出眾' },
    { ids: ['zaw', 'lin', 'aung'], gender: 'm', vibe: '神采光明、一路勝出' },
    { ids: ['zayar', 'lin'], gender: 'm', vibe: '常勝光明、響亮大器' },
    { ids: ['zayar', 'min'], gender: 'm', vibe: '凱旋王者、意氣風發' },
    { ids: ['sithu', 'aung'], gender: 'm', vibe: '榮耀君子、功成名就' },
    { ids: ['sithu', 'lin'], gender: 'm', vibe: '溫文儒雅、明朗俊逸' },
    { ids: ['zwe', 'htet', 'aung'], gender: 'm', vibe: '堅毅敏捷、無往不利' },
    { ids: ['nyi', 'lin', 'htet'], gender: 'm', vibe: '溫厚真誠、聰穎明朗' },
    { ids: ['zin', 'lin', 'htet'], gender: 'u', vibe: '清朗俐落、靈氣十足' },

    // --- 星期三上午 (wed_am: လ ဝ) ---
    { ids: ['lin', 'myat', 'noe'], gender: 'f', vibe: '明朗高貴、溫柔動人' },
    { ids: ['lin', 'lat_skip', 'may'].filter(Boolean), gender: 'f', vibe: '明媚優雅' }, // guarded below
    { ids: ['lin', 'thiri'], gender: 'f', vibe: '明亮吉祥、氣質出眾' },
    { ids: ['la', 'pyae', 'wai'], gender: 'f', vibe: '如滿月盈輝、繁花滿溢' },
    { ids: ['hla', 'myat', 'mon'], gender: 'f', vibe: '秀麗端莊、高雅嫻靜' },
    { ids: ['wai', 'hnin', 'phyu'], gender: 'f', vibe: '純潔無瑕、如露珠繁花' },
    { ids: ['wint', 'waddy'], gender: 'f', vibe: '自信綻放、華貴優雅' },
    { ids: ['wutyi', 'lin'], gender: 'f', vibe: '如花蜜甘露般明媚清新' },
    { ids: ['win', 'nandar'], gender: 'f', vibe: '光采煥發、喜樂常隨' },
    { ids: ['lin', 'htet', 'aung'], gender: 'm', vibe: '明朗敏銳、順遂卓越' },
    { ids: ['lin', 'min', 'htet'], gender: 'm', vibe: '陽光俊朗、才德兼備' },
    { ids: ['lwin', 'moe', 'aung'], gender: 'm', vibe: '開闊如晴空、穩健成功' },
    { ids: ['win', 'htet', 'oo'], gender: 'm', vibe: '光采亮眼、出類拔萃' },
    { ids: ['wunna', 'kyaw'], gender: 'm', vibe: '金輝耀目、才名遠播' },
    { ids: ['wunna', 'lin'], gender: 'm', vibe: '溫潤如金光、書卷優雅' },
    { ids: ['lin', 'lwin', 'htet'], gender: 'u', vibe: '清朗開闊、聰慧自信' },

    // --- 星期三下午 (wed_pm / Rahu: ယ ရ) ---
    { ids: ['yoon', 'waddy'], gender: 'f', vibe: '溫潤文藝、如宮廷佳人般優雅' },
    { ids: ['yoon', 'myat', 'noe'], gender: 'f', vibe: '氣質雅緻、高貴溫婉' },
    { ids: ['yadanar', 'moe'], gender: 'f', vibe: '如天空灑落的稀世珍寶' },
    { ids: ['yadanar', 'lin'], gender: 'f', vibe: '璀璨珠寶、光芒閃耀' },
    { ids: ['yamin', 'htet'], gender: 'f', vibe: '優雅聰慧、明豔大方' },
    { ids: ['yamin', 'phyu'], gender: 'f', vibe: '純潔秀雅、溫柔清甜' },
    { ids: ['yu', 'nandar'], gender: 'f', vibe: '清甜柔和、滿懷喜悅' },
    { ids: ['shwe', 'yee', 'win'], gender: 'f', vibe: '如流金光彩、溫潤閃耀' },
    { ids: ['shwe', 'hnin', 'wai'], gender: 'f', vibe: '金輝晨露、華美清新' },
    { ids: ['ye', 'yint', 'aung'], gender: 'm', vibe: '勇敢堅毅、戰無不勝' },
    { ids: ['ye', 'min', 'htet'], gender: 'm', vibe: '熱血俊朗、敏銳出眾' },
    { ids: ['ye', 'lin', 'htun'], gender: 'm', vibe: '光明果敢、前程輝煌' },
    { ids: ['yan', 'naing', 'oo'], gender: 'm', vibe: '沉穩守護、百戰皆勝' },
    { ids: ['yan', 'aung', 'lin'], gender: 'm', vibe: '守護平安、朗朗如陽' },
    { ids: ['shwe', 'lin', 'htet'], gender: 'u', vibe: '金光璀璨、聰穎不凡' },

    // --- 星期四 (thu: ပ ဖ ဗ ဘ မ) ---
    { ids: ['may', 'myat', 'noe'], gender: 'f', vibe: '溫柔高貴、備受珍愛' },
    { ids: ['may', 'thiri'], gender: 'f', vibe: '慈愛吉祥、端莊典雅' },
    { ids: ['may', 'lin', 'htet'], gender: 'f', vibe: '柔美明朗、靈巧聰慧' },
    { ids: ['may', 'hnin', 'wai'], gender: 'f', vibe: '如春風晨露般清甜優雅' },
    { ids: ['moe', 'myat', 'yee'], gender: 'f', vibe: '清朗如天際、品格高雅' },
    { ids: ['myat', 'noe', 'khin'], gender: 'f', vibe: '高貴溫柔' }, // note khin prefers first, we'll replace below
    { ids: ['myat', 'thiri'], gender: 'f', vibe: '崇高吉祥、端莊大方' },
    { ids: ['phyu', 'hnin', 'wai'], gender: 'f', vibe: '純白如雪、繁花盛放' },
    { ids: ['poe', 'ei', 'phyu'], gender: 'f', vibe: '如純白絲綢般柔滑細膩' },
    { ids: ['pearl', 'win'], gender: 'f', vibe: '如明珠生輝、溫潤動人' },
    { ids: ['pan', 'ei', 'phyu'], gender: 'f', vibe: '如潔白花朵般柔和清麗' },
    { ids: ['min', 'khant', 'kyaw'], gender: 'm', vibe: '英挺大氣、王者風範' },
    { ids: ['min', 'htet', 'aung'], gender: 'm', vibe: '聰穎果敢、功業有成' },
    { ids: ['min', 'thura'], gender: 'm', vibe: '英勇光明、器宇軒昂' },
    { ids: ['myat', 'min', 'khant'], gender: 'm', vibe: '高貴英挺、君子之風' },
    { ids: ['phyo', 'min', 'htet'], gender: 'm', vibe: '福澤豐盛、才華橫溢' },
    { ids: ['pyae', 'phyo', 'aung'], gender: 'm', vibe: '圓滿豐盈、萬事順遂' },
    { ids: ['paing', 'htet', 'aung'], gender: 'm', vibe: '自信掌舵、卓越勝出' },
    { ids: ['phone', 'myat', 'min'], gender: 'm', vibe: '福德深厚、尊貴大氣' },
    { ids: ['pyae', 'sone', 'lin'], gender: 'u', vibe: '圓滿周全、清朗明亮' },
    { ids: ['myat', 'lin', 'htet'], gender: 'u', vibe: '高潔明朗、才思敏捷' },

    // --- 星期五 (fri: သ ဟ) ---
    { ids: ['thiri', 'may'], gender: 'f', vibe: '吉祥尊貴、溫柔似水' },
    { ids: ['thiri', 'yadanar'], gender: 'f', vibe: '光輝珍寶、華貴典雅' },
    { ids: ['thandar', 'lin'], gender: 'f', vibe: '溫潤珊瑚、清朗動人' },
    { ids: ['thida', 'win'], gender: 'f', vibe: '清泉映日、明淨溫柔' },
    { ids: ['thet', 'hnin', 'wai'], gender: 'f', vibe: '生機盈然、如晨露清雅' },
    { ids: ['theingi', 'win'], gender: 'f', vibe: '赤金光華、璀璨優雅' },
    { ids: ['hsu_h', 'lin'], gender: 'f', vibe: '清雅詩意、冬日暖陽' },
    { ids: ['thura', 'aung'], gender: 'm', vibe: '英勇無畏、如日方升' },
    { ids: ['thura', 'min', 'htet'], gender: 'm', vibe: '陽光剛毅、卓越非凡' },
    { ids: ['thuta', 'lin'], gender: 'm', vibe: '博學多才、溫文清朗' },
    { ids: ['thet', 'paing', 'aung'], gender: 'm', vibe: '生氣勃勃、自信掌舵' },
    { ids: ['hein', 'htet', 'aung'], gender: 'm', vibe: '氣場宏亮、敏銳成功' },
    { ids: ['hein', 'min', 'khant'], gender: 'm', vibe: '威儀英挺、沉穩大器' },
    { ids: ['han', 'lin', 'htet'], gender: 'm', vibe: '風度翩翩、明朗出眾' },
    { ids: ['thaw', 'lin', 'htet'], gender: 'u', vibe: '如月光清朗、靈動文雅' },
    { ids: ['thant', 'zin', 'oo'], gender: 'u', vibe: '純淨高潔、出類拔萃' },

    // --- 星期六 (sat: တ ထ ဒ ဓ န) ---
    { ids: ['hnin', 'wai', 'lin'], gender: 'f', vibe: '如晨露繁花、清麗明朗' },
    { ids: ['hnin', 'myat', 'noe'], gender: 'f', vibe: '純潔高貴、溫柔珍愛' },
    { ids: ['nandar', 'lin'], gender: 'f', vibe: '喜樂開朗、明媚大方' },
    { ids: ['nilar', 'win'], gender: 'f', vibe: '如藍寶石般深邃閃耀' },
    { ids: ['nwe', 'nwe', 'win'], gender: 'f', vibe: '溫婉綿長、柔和生輝' },
    { ids: ['htet', 'myat', 'noe'], gender: 'f', vibe: '聰慧高貴、溫柔細膩' },
    { ids: ['htet', 'thiri'], gender: 'f', vibe: '敏銳優雅、吉祥尊貴' },
    { ids: ['htet', 'aung', 'lin'], gender: 'm', vibe: '敏銳果斷、光明成功' },
    { ids: ['htet', 'min', 'khant'], gender: 'm', vibe: '才思拔尖、英挺不凡' },
    { ids: ['htun', 'lin', 'aung'], gender: 'm', vibe: '輝煌照耀、一路順遂' },
    { ids: ['htun', 'min', 'htet'], gender: 'm', vibe: '光采耀目、卓越俊朗' },
    { ids: ['naing', 'lin', 'htet'], gender: 'm', vibe: '能幹穩健、明朗出色' },
    { ids: ['nay', 'lin', 'htet'], gender: 'm', vibe: '如暖陽高照、聰穎自信' },
    { ids: ['nay', 'min', 'khant'], gender: 'm', vibe: '陽光英挺、大氣沉穩' },
    { ids: ['di', 'lin'], gender: 'm', vibe: '如明燈指引、溫雅清朗' },
    { ids: ['nay', 'chi_skip', 'lin'].filter(Boolean), gender: 'u', vibe: '陽光燦爛' }
  ].filter((c) => c.ids.length >= 2 && c.ids.every((id) => MORPHEME_MAP[id]) && !(c.ids[2] === 'khin'));

  /**
   * 參考 Burmese Names 對 230,000 多筆電話簿姓名的整理。
   * count 是該站列出的姓名組合筆數；資料偏向較年長、城市與較富裕族群，並非全國人口普查。
   * sourceUrl 指向該詞素的語料頁面，未列入這份表的名字仍可作為生成建議，但不標成語料實例。
   */
  const OBSERVED_COMBOS = [
    { ids: ['chit'], gender: 'u', count: 54, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/16/chit/' },
    { ids: ['chit', 'swe'], gender: 'm', count: 145, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/16/chit/' },
    { ids: ['chit', 'hlaing'], gender: 'm', count: 112, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/16/chit/' },
    { ids: ['chit', 'tin'], gender: 'm', count: 84, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/16/chit/' },
    { ids: ['chit', 'sein'], gender: 'm', count: 81, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/16/chit/' },
    { ids: ['chit', 'shwe'], gender: 'm', count: 56, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/16/chit/' },
    { ids: ['chit', 'khaing'], gender: 'm', count: 53, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/16/chit/' },
    { ids: ['chit', 'chit'], gender: 'f', count: 17, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/16/chit/' },
    { ids: ['cho'], gender: 'u', count: 124, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/05/cho/' },
    { ids: ['cho', 'cho'], gender: 'f', count: 122, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/05/cho/' },
    { ids: ['cho', 'cho', 'win'], gender: 'f', count: 120, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/05/cho/' },
    { ids: ['cho', 'cho', 'myint'], gender: 'f', count: 70, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/05/cho/' },
    { ids: ['khaing'], gender: 'u', count: 19, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/02/khaing/' },
    { ids: ['khaing', 'soe'], gender: 'm', count: 16, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/02/khaing/' },
    { ids: ['khaing', 'win'], gender: 'm', count: 14, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/02/khaing/' },
    { ids: ['khaing', 'lin'], gender: 'm', count: 8, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/02/khaing/' },
    { ids: ['khaing', 'tun'], gender: 'm', count: 7, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/02/khaing/' },
    { ids: ['khaing', 'khaing'], gender: 'f', count: 21, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/02/khaing/' },
    { ids: ['khaing', 'khaing', 'win'], gender: 'f', count: 19, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/02/khaing/' },
    { ids: ['maw'], gender: 'm', count: 13, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/26/maw/' },
    { ids: ['maw', 'win'], gender: 'm', count: 7, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/26/maw/' },
    { ids: ['maw', 'maw'], gender: 'f', count: 25, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/26/maw/' },
    { ids: ['maw', 'maw', 'lwin'], gender: 'f', count: 15, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/26/maw/' },
    { ids: ['maw', 'maw', 'oo'], gender: 'f', count: 11, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/26/maw/' },
    { ids: ['mi', 'mi'], gender: 'f', count: 38, sourceUrl: 'https://burmesenames.wordpress.com/2014/10/05/mi/' },
    { ids: ['mi', 'mi', 'khaing'], gender: 'f', count: 69, sourceUrl: 'https://burmesenames.wordpress.com/2014/10/05/mi/' },
    { ids: ['mi', 'mi', 'aung'], gender: 'f', count: 29, sourceUrl: 'https://burmesenames.wordpress.com/2014/10/05/mi/' },
    { ids: ['nu'], gender: 'u', count: 36, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/20/nu/' },
    { ids: ['nu', 'nu'], gender: 'f', count: 87, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/20/nu/' },
    { ids: ['nu', 'nu', 'yi'], gender: 'f', count: 99, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/20/nu/' },
    { ids: ['nu', 'nu', 'win'], gender: 'f', count: 62, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/20/nu/' },
    { ids: ['nu', 'nu', 'aye'], gender: 'f', count: 41, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/20/nu/' },
    { ids: ['ohn'], gender: 'm', count: 38, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/11/ohn/' },
    { ids: ['ohn', 'myint'], gender: 'm', count: 173, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/11/ohn/' },
    { ids: ['ohn', 'kyaw'], gender: 'm', count: 100, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/11/ohn/' },
    { ids: ['ohn', 'shwe'], gender: 'm', count: 96, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/11/ohn/' },
    { ids: ['ohn', 'lwin'], gender: 'm', count: 90, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/11/ohn/' },
    { ids: ['ohn', 'kyi'], gender: 'm', count: 36, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/11/ohn/' },
    { ids: ['ohn', 'than'], gender: 'm', count: 29, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/11/ohn/' },
    { ids: ['paw'], gender: 'm', count: 9, sourceUrl: 'https://burmesenames.wordpress.com/2014/11/19/paw/' },
    { ids: ['paw', 'tun'], gender: 'm', count: 23, sourceUrl: 'https://burmesenames.wordpress.com/2014/11/19/paw/' },
    { ids: ['paw', 'sein'], gender: 'm', count: 11, sourceUrl: 'https://burmesenames.wordpress.com/2014/11/19/paw/' },
    { ids: ['paw', 'oo'], gender: 'm', count: 10, sourceUrl: 'https://burmesenames.wordpress.com/2014/11/19/paw/' },
    { ids: ['paw', 'san'], gender: 'm', count: 10, sourceUrl: 'https://burmesenames.wordpress.com/2014/11/19/paw/' },
    { ids: ['paw', 'tin'], gender: 'm', count: 6, sourceUrl: 'https://burmesenames.wordpress.com/2014/11/19/paw/' },
    { ids: ['po'], gender: 'u', count: 25, sourceUrl: 'https://burmesenames.wordpress.com/2014/11/14/po/' },
    { ids: ['po', 'po'], gender: 'f', count: 17, sourceUrl: 'https://burmesenames.wordpress.com/2014/11/14/po/' },
    { ids: ['pwint'], gender: 'm', count: 5, sourceUrl: 'https://burmesenames.wordpress.com/2014/12/05/pwint/' },
    { ids: ['pwint', 'aung'], gender: 'm', count: 5, sourceUrl: 'https://burmesenames.wordpress.com/2014/12/05/pwint/' },
    { ids: ['pwint', 'than'], gender: 'f', count: 6, sourceUrl: 'https://burmesenames.wordpress.com/2014/12/05/pwint/' },
    { ids: ['thaung'], gender: 'm', count: 165, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/07/thaung/' },
    { ids: ['thaung', 'sein'], gender: 'm', count: 159, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/07/thaung/' },
    { ids: ['thaung', 'nyunt'], gender: 'm', count: 153, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/07/thaung/' },
    { ids: ['thaung', 'shwe'], gender: 'm', count: 134, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/07/thaung/' },
    { ids: ['thaung', 'tin'], gender: 'm', count: 110, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/07/thaung/' },
    { ids: ['thaung', 'myint'], gender: 'm', count: 79, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/07/thaung/' },
    { ids: ['thi'], gender: 'f', count: 7, sourceUrl: 'https://burmesenames.wordpress.com/2014/10/23/thi/' },
    { ids: ['thi', 'thi'], gender: 'f', count: 35, sourceUrl: 'https://burmesenames.wordpress.com/2014/10/23/thi/' },
    { ids: ['thi', 'thi', 'lwin'], gender: 'f', count: 24, sourceUrl: 'https://burmesenames.wordpress.com/2014/10/23/thi/' },
    { ids: ['thin'], gender: 'm', count: 8, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/22/thin/' },
    { ids: ['thin', 'thin'], gender: 'f', count: 53, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/22/thin/' },
    { ids: ['thin', 'thin', 'aye'], gender: 'f', count: 50, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/22/thin/' },
    { ids: ['thin', 'thin', 'khaing'], gender: 'f', count: 48, sourceUrl: 'https://burmesenames.wordpress.com/2014/09/22/thin/' },
    { ids: ['thuzar'], gender: 'f', count: 24, sourceUrl: 'https://burmesenames.wordpress.com/2014/11/21/thuzar/' },
    { ids: ['thuzar', 'win'], gender: 'f', count: 16, sourceUrl: 'https://burmesenames.wordpress.com/2014/11/21/thuzar/' },
    { ids: ['thuzar', 'myint'], gender: 'f', count: 15, sourceUrl: 'https://burmesenames.wordpress.com/2014/11/21/thuzar/' },
    { ids: ['zarni'], gender: 'm', count: 5, sourceUrl: 'https://burmesenames.wordpress.com/2014/12/16/zarni/' },
    { ids: ['zarni', 'aung'], gender: 'm', count: 10, sourceUrl: 'https://burmesenames.wordpress.com/2014/12/16/zarni/' },
    { ids: ['zarni', 'tun'], gender: 'm', count: 8, sourceUrl: 'https://burmesenames.wordpress.com/2014/12/16/zarni/' },
    { ids: ['aung'], gender: 'm', count: 61, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['myint'], gender: 'm', count: 122, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'thein'], gender: 'm', count: 848, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'swe'], gender: 'm', count: 655, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'aung'], gender: 'm', count: 619, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'lwin'], gender: 'm', count: 552, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'oo'], gender: 'm', count: 521, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'soe'], gender: 'm', count: 495, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'than'], gender: 'm', count: 302, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'shwe'], gender: 'm', count: 163, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'sein'], gender: 'm', count: 155, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'naing'], gender: 'm', count: 153, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'zaw'], gender: 'm', count: 146, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'win'], gender: 'm', count: 116, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'tun'], gender: 'm', count: 113, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'kyi'], gender: 'm', count: 107, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'aye'], gender: 'm', count: 100, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'htay'], gender: 'm', count: 96, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'myint'], gender: 'f', count: 254, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'myint', 'than'], gender: 'f', count: 307, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'myint', 'aye'], gender: 'f', count: 207, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'myint', 'kyi'], gender: 'f', count: 163, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['myint', 'myint', 'win'], gender: 'f', count: 136, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/01/myint/' },
    { ids: ['win'], gender: 'm', count: 152, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/02/win/' },
    { ids: ['shwe'], gender: 'm', count: 117, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/23/shwe/' },
    { ids: ['than'], gender: 'm', count: 124, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/07/than/' },
    { ids: ['thein'], gender: 'm', count: 155, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/11/thein/' },
    { ids: ['thant'], gender: 'm', count: 5, sourceUrl: 'https://burmesenames.wordpress.com/2014/10/12/thant/' },
    { ids: ['thant', 'zin'], gender: 'm', count: 256, sourceUrl: 'https://burmesenames.wordpress.com/2014/10/12/thant/' },
    { ids: ['thant', 'zin', 'oo'], gender: 'm', count: 34, sourceUrl: 'https://burmesenames.wordpress.com/2014/10/12/thant/' },
    { ids: ['sein'], gender: 'm', count: 114, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/16/sein/' },
    { ids: ['tun'], gender: 'm', count: 64, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/10/tun/' },
    { ids: ['aung', 'myint'], gender: 'm', count: 947, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'than'], gender: 'm', count: 553, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'win'], gender: 'm', count: 528, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'thein'], gender: 'm', count: 360, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'kyi'], gender: 'm', count: 339, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'naing'], gender: 'm', count: 242, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'min'], gender: 'm', count: 234, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'soe'], gender: 'm', count: 184, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'tun'], gender: 'm', count: 166, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'kyaw'], gender: 'm', count: 161, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'lwin'], gender: 'm', count: 161, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'san'], gender: 'm', count: 138, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'shwe'], gender: 'm', count: 124, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'kyaw', 'myint'], gender: 'm', count: 120, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'lin'], gender: 'm', count: 111, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'sein'], gender: 'm', count: 94, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'tin'], gender: 'm', count: 91, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'htay'], gender: 'm', count: 86, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'nyunt'], gender: 'm', count: 86, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'myo'], gender: 'm', count: 54, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'zaw'], gender: 'm', count: 45, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'htoo'], gender: 'm', count: 25, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['aung', 'zaw', 'ye', 'myint'], gender: 'm', count: 6, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/05/aung/' },
    { ids: ['hla'], gender: 'm', count: 60, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/12/hla/' },
    { ids: ['hla', 'myint'], gender: 'm', count: 877, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/12/hla/' },
    { ids: ['hla', 'win'], gender: 'm', count: 447, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/12/hla/' },
    { ids: ['hla', 'tun'], gender: 'm', count: 336, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/12/hla/' },
    { ids: ['hla', 'shwe'], gender: 'm', count: 309, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/12/hla/' },
    { ids: ['hla', 'aung'], gender: 'm', count: 307, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/12/hla/' },
    { ids: ['hla', 'thein'], gender: 'm', count: 234, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/12/hla/' },
    { ids: ['hla', 'than'], gender: 'm', count: 143, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/12/hla/' },
    { ids: ['hla', 'tin'], gender: 'm', count: 135, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/12/hla/' },
    { ids: ['hla', 'htay'], gender: 'm', count: 131, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/12/hla/' },
    { ids: ['hla', 'kyi'], gender: 'm', count: 126, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/12/hla/' },
    { ids: ['hla', 'hla'], gender: 'f', count: 154, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/12/hla/' },
    { ids: ['hla', 'hla', 'win'], gender: 'f', count: 192, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/12/hla/' },
    { ids: ['hla', 'hla', 'myint'], gender: 'f', count: 126, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/12/hla/' },
    { ids: ['kyaw'], gender: 'm', count: 145, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'win'], gender: 'm', count: 1025, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'myint'], gender: 'm', count: 821, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'soe'], gender: 'm', count: 327, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'kyaw'], gender: 'm', count: 303, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'naing'], gender: 'm', count: 199, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'min'], gender: 'm', count: 253, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'lwin'], gender: 'm', count: 224, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'aye'], gender: 'm', count: 201, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'tint'], gender: 'm', count: 201, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'tun'], gender: 'm', count: 178, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'swe'], gender: 'm', count: 168, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'oo'], gender: 'm', count: 147, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'hlaing'], gender: 'm', count: 144, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'nyein'], gender: 'm', count: 136, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'aung'], gender: 'm', count: 127, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'lin'], gender: 'm', count: 123, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' },
    { ids: ['kyaw', 'zaw'], gender: 'm', count: 107, sourceUrl: 'https://burmesenames.wordpress.com/2014/08/09/kyaw/' }
  ];

  /**
   * 編輯整理的搭配提示（用於動態生成；真實語料搭配另存於 OBSERVED_COMBOS）
   */
  const HARMONY_PAIRS = new Set([
    'myat+noe', 'pyae+sone', 'nyein+chan', 'aye+chan', 'ye+yint',
    'lin+htet', 'min+htet', 'aung+khant', 'kaung+myat', 'khant+min',
    'hnin+wai', 'may+myat', 'su+myat', 'hsu+myat', 'ei+myat',
    'ei+may', 'khin+may', 'khin+wutyi', 'yoon+waddy', 'wint+waddy',
    'shwe+yee', 'nay+lin', 'htet+aung', 'htun+lin', 'zayar+lin',
    'thura+aung', 'sithu+aung', 'hein+htet', 'paing+htet', 'phyo+min',
    'thiri+may', 'nandar+lin', 'nilar+win', 'yadanar+moe', 'wutyi+lin',
    'pyae+phyo', 'lin+aung', 'min+aung', 'kyaw+min', 'zaw+min'
  ]);

  NS.HONORIFICS = HONORIFICS;
  NS.THEMES = THEMES;
  NS.MORPHEMES = MORPHEMES;
  NS.MORPHEME_MAP = MORPHEME_MAP;
  NS.CURATED_COMBOS = CURATED_COMBOS;
  NS.OBSERVED_COMBOS = OBSERVED_COMBOS;
  NS.HARMONY_PAIRS = HARMONY_PAIRS;
})(window);
