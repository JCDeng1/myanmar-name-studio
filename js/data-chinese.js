/**
 * 中文常見姓名漢字（繁簡通用）拼音與寓意對照表 ＋ 英文名字音節與寓意解析器
 */
(function (global) {
  const NS = (global.MyanmarNameStudio = global.MyanmarNameStudio || {});

  /**
   * 格式：字 -> [pinyin, ...themes]
   * 涵蓋最常見的華人姓氏與男女取名高頻字（繁簡對應）
   */
  const CHAR_DB = {
    // 常見姓氏（取名時權重低於名，但若與緬文美字契合可自然呼應）
    '林': ['lin', 'flower'], '陳': ['chen', 'peace'], '陈': ['chen', 'peace'],
    '黃': ['huang', 'gem'], '黄': ['huang', 'gem'], '張': ['zhang', 'courage'], '张': ['zhang', 'courage'],
    '李': ['li', 'flower'], '王': ['wang', 'royal'], '吳': ['wu', 'noble'], '吴': ['wu', 'noble'],
    '劉': ['liu', 'noble'], '刘': ['liu', 'noble'], '蔡': ['cai', 'flower'], '楊': ['yang', 'light'], '杨': ['yang', 'light'],
    '許': ['xu', 'prosperity'], '许': ['xu', 'prosperity'], '鄭': ['zheng', 'noble'], '郑': ['zheng', 'noble'],
    '謝': ['xie', 'grace'], '谢': ['xie', 'grace'], '洪': ['hong', 'prosperity'], '郭': ['guo', 'peace'],
    '邱': ['qiu', 'noble'], '曾': ['zeng', 'prosperity'], '廖': ['liao', 'celestial'], '賴': ['lai', 'peace'], '赖': ['lai', 'peace'],
    '徐': ['xu', 'peace'], '周': ['zhou', 'prosperity'], '葉': ['ye', 'flower'], '叶': ['ye', 'flower'],
    '蘇': ['su', 'flower'], '苏': ['su', 'flower'], '莊': ['zhuang', 'noble'], '庄': ['zhuang', 'noble'],
    '呂': ['lv', 'noble'], '吕': ['lv', 'noble'], '江': ['jiang', 'peace'], '何': ['he', 'peace'],
    '蕭': ['xiao', 'grace'], '萧': ['xiao', 'grace'], '羅': ['luo', 'grace'], '罗': ['luo', 'grace'],
    '高': ['gao', 'noble'], '潘': ['pan', 'peace'], '簡': ['jian', 'wisdom'], '简': ['jian', 'wisdom'],
    '朱': ['zhu', 'gem'], '鍾': ['zhong', 'noble'], '钟': ['zhong', 'noble'], '彭': ['peng', 'courage'],
    '游': ['you', 'joy'], '詹': ['zhan', 'wisdom'], '胡': ['hu', 'peace'], '施': ['shi', 'grace'],
    '沈': ['shen', 'peace'], '余': ['yu', 'prosperity'], '盧': ['lu', 'peace'], '卢': ['lu', 'peace'],
    '梁': ['liang', 'noble'], '趙': ['zhao', 'royal'], '赵': ['zhao', 'royal'], '顏': ['yan', 'grace'], '颜': ['yan', 'grace'],
    '柯': ['ke', 'flower'], '翁': ['weng', 'prosperity'], '魏': ['wei', 'royal'], '孫': ['sun', 'prosperity'], '孙': ['sun', 'prosperity'],
    '戴': ['dai', 'noble'], '范': ['fan', 'noble'], '方': ['fang', 'noble'], '宋': ['song', 'noble'],
    '鄧': ['deng', 'prosperity'], '邓': ['deng', 'prosperity'], '杜': ['du', 'flower'], '傅': ['fu', 'wisdom'],
    '侯': ['hou', 'royal'], '曹': ['cao', 'noble'], '薛': ['xue', 'flower'], '丁': ['ding', 'courage'],
    '卓': ['zhuo', 'royal'], '阮': ['ruan', 'grace'], '馬': ['ma', 'courage'], '马': ['ma', 'courage'],
    '董': ['dong', 'wisdom'], '唐': ['tang', 'royal'], '溫': ['wen', 'grace'], '温': ['wen', 'grace'],
    '藍': ['lan', 'celestial'], '蓝': ['lan', 'celestial'], '蔣': ['jiang', 'noble'], '蒋': ['jiang', 'noble'],
    '石': ['shi', 'courage'], '古': ['gu', 'wisdom'], '紀': ['ji', 'noble'], '纪': ['ji', 'noble'],
    '姚': ['yao', 'grace'], '連': ['lian', 'flower'], '连': ['lian', 'flower'], '馮': ['feng', 'courage'], '冯': ['feng', 'courage'],
    '歐': ['ou', 'grace'], '欧': ['ou', 'grace'], '程': ['cheng', 'light'], '湯': ['tang', 'peace'], '汤': ['tang', 'peace'],
    '白': ['bai', 'grace'], '田': ['tian', 'prosperity'], '康': ['kang', 'peace'], '姜': ['jiang', 'grace'],
    '汪': ['wang', 'peace'], '白': ['bai', 'light'], '夏': ['xia', 'light'], '韓': ['han', 'noble'], '韩': ['han', 'noble'],

    // 光明 / 星月 / 天空
    '明': ['ming', 'light', 'wisdom'], '亮': ['liang', 'light'], '光': ['guang', 'light'],
    '輝': ['hui', 'light'], '辉': ['hui', 'light'], '暉': ['hui', 'light'], '曜': ['yao', 'light', 'celestial'],
    '陽': ['yang', 'light', 'joy'], '阳': ['yang', 'light', 'joy'], '晨': ['chen', 'light'], '曦': ['xi', 'light'],
    '晴': ['qing', 'light', 'joy'], '朗': ['lang', 'light'], '昭': ['zhao', 'light'], '昕': ['xin', 'light'],
    '旭': ['xu', 'light'], '曉': ['xiao', 'light'], '晓': ['xiao', 'light'], '映': ['ying', 'light'],
    '星': ['xing', 'celestial', 'light'], '月': ['yue', 'celestial', 'grace'], '雲': ['yun', 'celestial'], '云': ['yun', 'celestial'],
    '天': ['tian', 'celestial'], '宇': ['yu', 'celestial', 'royal'], '宙': ['zhou', 'celestial'],
    '辰': ['chen', 'celestial'], '宸': ['chen', 'royal', 'celestial'], '昊': ['hao', 'celestial', 'light'],
    '軒': ['xuan', 'royal'], '轩': ['xuan', 'royal'], '宵': ['xiao', 'celestial'], '嵐': ['lan', 'celestial', 'flower'], '岚': ['lan', 'celestial'],
    '霓': ['ni', 'celestial'], '虹': ['hong', 'celestial', 'light'], '霖': ['lin', 'flower', 'prosperity'], '雨': ['yu', 'flower'],
    '雪': ['xue', 'flower', 'grace'], '露': ['lu', 'flower'], '霜': ['shuang', 'flower'],

    // 平安 / 祥和 / 福澤
    '安': ['an', 'peace'], '平': ['ping', 'peace'], '寧': ['ning', 'peace'], '宁': ['ning', 'peace'],
    '靜': ['jing', 'peace', 'grace'], '静': ['jing', 'peace'], '和': ['he', 'peace'], '順': ['shun', 'peace'], '顺': ['shun', 'peace'],
    '祥': ['xiang', 'prosperity', 'peace'], '瑞': ['rui', 'prosperity', 'gem'], '福': ['fu', 'prosperity'],
    '祐': ['you', 'prosperity', 'peace'], '佑': ['you', 'peace', 'prosperity'], '恩': ['en', 'grace', 'prosperity'],
    '澤': ['ze', 'prosperity', 'peace'], '泽': ['ze', 'prosperity'], '泰': ['tai', 'peace'],
    '吉': ['ji', 'prosperity'], '慶': ['qing', 'prosperity', 'joy'], '庆': ['qing', 'prosperity'],
    '豐': ['feng', 'prosperity'], '丰': ['feng', 'prosperity'], '盛': ['sheng', 'prosperity'],
    '盈': ['ying', 'prosperity', 'grace'], '滿': ['man', 'prosperity'], '满': ['man', 'prosperity'],
    '裕': ['yu', 'prosperity'], '榮': ['rong', 'prosperity', 'royal'], '荣': ['rong', 'prosperity'],
    '華': ['hua', 'prosperity', 'noble'], '华': ['hua', 'prosperity'], '興': ['xing', 'prosperity'], '兴': ['xing', 'prosperity'],
    '昌': ['chang', 'prosperity'], '隆': ['long', 'prosperity'], '永': ['yong', 'peace'], '恆': ['heng', 'peace', 'courage'], '恒': ['heng', 'peace'],

    // 溫柔 / 優雅 / 美麗 / 女子高頻字
    '美': ['mei', 'grace'], '麗': ['li', 'grace'], '丽': ['li', 'grace'], '雅': ['ya', 'grace', 'noble'],
    '柔': ['rou', 'grace'], '婉': ['wan', 'grace'], '婷': ['ting', 'grace'], '娜': ['na', 'grace'],
    '怡': ['yi', 'joy', 'grace'], '欣': ['xin', 'joy', 'grace'], '佳': ['jia', 'grace', 'joy'],
    '嘉': ['jia', 'noble', 'joy'], '萱': ['xuan', 'flower', 'grace'], '琪': ['qi', 'gem', 'grace'],
    '琳': ['lin', 'gem', 'grace'], '瑜': ['yu', 'gem', 'noble'], '瑤': ['yao', 'gem', 'grace'], '瑶': ['yao', 'gem'],
    '珊': ['shan', 'gem', 'grace'], '珍': ['zhen', 'gem'], '珠': ['zhu', 'gem'], '玉': ['yu', 'gem', 'noble'],
    '佩': ['pei', 'gem', 'grace'], '珮': ['pei', 'gem'], '玲': ['ling', 'gem', 'grace'], '瑩': ['ying', 'gem', 'light'], '莹': ['ying', 'gem'],
    '涵': ['han', 'wisdom', 'grace'], '茹': ['ru', 'grace'], '雯': ['wen', 'celestial', 'grace'],
    '靜': ['jing', 'peace', 'grace'], '潔': ['jie', 'grace', 'noble'], '洁': ['jie', 'grace'],
    '清': ['qing', 'peace', 'light'], '淑': ['shu', 'grace', 'noble'], '慧': ['hui', 'wisdom', 'grace'],
    '惠': ['hui', 'grace', 'prosperity'], '穎': ['ying', 'wisdom'], '颖': ['ying', 'wisdom'],
    '心': ['xin', 'grace'], '慈': ['ci', 'grace', 'peace'], '愛': ['ai', 'grace', 'joy'], '爱': ['ai', 'grace'],
    '妮': ['ni', 'grace'], '儀': ['yi', 'noble', 'grace'], '仪': ['yi', 'noble'], '容': ['rong', 'grace'],
    '姿': ['zi', 'grace'], '妍': ['yan', 'grace'], '妤': ['yu', 'grace'], '彤': ['tong', 'light', 'grace'],
    '瑄': ['xuan', 'gem'], '璇': ['xuan', 'gem', 'celestial'], '芸': ['yun', 'flower'], '筠': ['jun', 'flower', 'noble'],
    '詩': ['shi', 'wisdom', 'grace'], '诗': ['shi', 'wisdom'], '韻': ['yun', 'grace', 'wisdom'], '韵': ['yun', 'grace'],
    '音': ['yin', 'grace'], '琴': ['qin', 'grace'], '羽': ['yu', 'grace', 'celestial'], '翎': ['ling', 'grace'],
    '語': ['yu', 'wisdom', 'grace'], '语': ['yu', 'wisdom'], '嫣': ['yan', 'grace', 'joy'],
    '霏': ['fei', 'flower'], '菲': ['fei', 'flower'], '芳': ['fang', 'flower'], '芬': ['fen', 'flower'],
    '花': ['hua', 'flower'], '蓉': ['rong', 'flower'], '蓮': ['lian', 'flower', 'noble'], '莲': ['lian', 'flower'],
    '蘭': ['lan', 'flower', 'noble'], '兰': ['lan', 'flower'], '梅': ['mei', 'flower', 'noble'],
    '櫻': ['ying', 'flower'], '樱': ['ying', 'flower'], '卉': ['hui', 'flower'], '蕾': ['lei', 'flower'],
    '薇': ['wei', 'flower', 'grace'], '萍': ['ping', 'flower'], '莉': ['li', 'flower'], '茉': ['mo', 'flower'],
    '芝': ['zhi', 'flower'], '樺': ['hua', 'flower'], '桦': ['hua', 'flower'], '蓁': ['zhen', 'flower'],
    '芯': ['xin', 'flower'], '品': ['pin', 'noble'], '喬': ['qiao', 'grace'], '乔': ['qiao', 'grace'],
    '巧': ['qiao', 'wisdom', 'grace'], '敏': ['min', 'wisdom'], '純': ['chun', 'grace', 'peace'], '纯': ['chun', 'grace'],
    '真': ['zhen', 'noble', 'peace'], '貞': ['zhen', 'noble'], '贞': ['zhen', 'noble'], '如': ['ru', 'grace'],
    '依': ['yi', 'grace'], '伊': ['yi', 'grace'], '宜': ['yi', 'peace', 'grace'], '珊': ['shan', 'gem'],
    '曼': ['man', 'grace'], '倩': ['qian', 'grace'], '巧': ['qiao', 'wisdom'], '媛': ['yuan', 'grace'],
    '婕': ['jie', 'grace'], '姍': ['shan', 'grace'], '珊': ['shan', 'gem'], '綺': ['qi', 'grace'], '绮': ['qi', 'grace'],
    '庭': ['ting', 'peace'], '廷': ['ting', 'royal'], '亭': ['ting', 'grace'], '君': ['jun', 'noble'],

    // 勇敢 / 俊朗 / 智慧 / 男子高頻字
    '志': ['zhi', 'courage', 'wisdom'], '偉': ['wei', 'royal', 'courage'], '伟': ['wei', 'royal'],
    '威': ['wei', 'royal', 'courage'], '豪': ['hao', 'courage', 'royal'], '傑': ['jie', 'royal', 'wisdom'], '杰': ['jie', 'royal'],
    '俊': ['jun', 'royal', 'wisdom'], '彥': ['yan', 'wisdom', 'noble'], '彦': ['yan', 'wisdom'],
    '宇': ['yu', 'celestial', 'royal'], '博': ['bo', 'wisdom'], '文': ['wen', 'wisdom', 'noble'],
    '武': ['wu', 'courage'], '勇': ['yong', 'courage'], '強': ['qiang', 'courage'], '强': ['qiang', 'courage'],
    '剛': ['gang', 'courage'], '刚': ['gang', 'courage'], '毅': ['yi', 'courage'], '堅': ['jian', 'courage'], '坚': ['jian', 'courage'],
    '凱': ['kai', 'courage', 'royal'], '凯': ['kai', 'courage'], '勝': ['sheng', 'courage'], '胜': ['sheng', 'courage'],
    '冠': ['guan', 'royal'], '宏': ['hong', 'royal', 'prosperity'], '弘': ['hong', 'noble'],
    '鴻': ['hong', 'royal', 'prosperity'], '鸿': ['hong', 'royal'], '翔': ['xiang', 'celestial', 'courage'],
    '翰': ['han', 'wisdom', 'noble'], '哲': ['zhe', 'wisdom'], '智': ['zhi', 'wisdom'],
    '睿': ['rui', 'wisdom'], '聰': ['cong', 'wisdom'], '聪': ['cong', 'wisdom'], '賢': ['xian', 'wisdom', 'noble'], '贤': ['xian', 'wisdom'],
    '德': ['de', 'noble'], '仁': ['ren', 'noble', 'peace'], '義': ['yi', 'courage', 'noble'], '义': ['yi', 'courage'],
    '信': ['xin', 'noble', 'peace'], '誠': ['cheng', 'noble'], '诚': ['cheng', 'noble'],
    '成': ['cheng', 'prosperity', 'courage'], '承': ['cheng', 'noble'], '正': ['zheng', 'noble'],
    '政': ['zheng', 'royal'], '浩': ['hao', 'celestial', 'courage'], '瀚': ['han', 'celestial', 'wisdom'],
    '洋': ['yang', 'celestial'], '海': ['hai', 'celestial'], '濤': ['tao', 'courage'], '涛': ['tao', 'courage'],
    '柏': ['bo', 'courage', 'flower'], '松': ['song', 'courage', 'flower'], '森': ['sen', 'flower'],
    '峰': ['feng', 'courage', 'noble'], '峻': ['jun', 'noble', 'courage'], '嶽': ['yue', 'noble'], '岳': ['yue', 'noble'],
    '銘': ['ming', 'wisdom', 'gem'], '铭': ['ming', 'wisdom'], '錦': ['jin', 'gem', 'prosperity'], '锦': ['jin', 'gem'],
    '金': ['jin', 'gem'], '銀': ['yin', 'gem'], '银': ['yin', 'gem'], '鑫': ['xin', 'gem', 'prosperity'],
    '鈞': ['jun', 'noble', 'gem'], '钧': ['jun', 'noble'], '鎧': ['kai', 'courage'], '铠': ['kai', 'courage'],
    '龍': ['long', 'royal', 'courage'], '龙': ['long', 'royal'], '麒': ['qi', 'royal'], '麟': ['lin', 'royal'],
    '飛': ['fei', 'courage', 'celestial'], '飞': ['fei', 'courage'], '騰': ['teng', 'courage'], '腾': ['teng', 'courage'],
    '達': ['da', 'wisdom', 'prosperity'], '达': ['da', 'prosperity'], '遠': ['yuan', 'wisdom'], '远': ['yuan', 'wisdom'],
    '健': ['jian', 'courage', 'peace'], '建': ['jian', 'courage'], '家': ['jia', 'peace'],
    '國': ['guo', 'royal'], '国': ['guo', 'royal'], '民': ['min', 'peace'], '世': ['shi', 'noble'],
    '宗': ['zong', 'noble'], '致': ['zhi', 'wisdom'], '瑋': ['wei', 'gem', 'noble'], '玮': ['wei', 'gem'],
    '維': ['wei', 'noble'], '维': ['wei', 'noble'], '立': ['li', 'courage'], '力': ['li', 'courage'],
    '昇': ['sheng', 'light'], '升': ['sheng', 'light'], '新': ['xin', 'light'], '元': ['yuan', 'royal'],
    '源': ['yuan', 'prosperity'], '淵': ['yuan', 'wisdom'], '渊': ['yuan', 'wisdom'], '勳': ['xun', 'royal'], '勋': ['xun', 'royal'],
    '耀': ['yao', 'light', 'royal'], '煜': ['yu', 'light'], '煒': ['wei', 'light'], '炜': ['wei', 'light'],
    '樂': ['le', 'joy'], '乐': ['le', 'joy'], '歡': ['huan', 'joy'], '欢': ['huan', 'joy'],
    '喜': ['xi', 'joy'], '悅': ['yue', 'joy'], '悦': ['yue', 'joy'], '熙': ['xi', 'light', 'joy'],
    '希': ['xi', 'light', 'joy'], '望': ['wang', 'light'], '夢': ['meng', 'celestial'], '梦': ['meng', 'celestial'],
    '思': ['si', 'wisdom'], '念': ['nian', 'grace'], '書': ['shu', 'wisdom'], '书': ['shu', 'wisdom'],
    '知': ['zhi', 'wisdom'], '道': ['dao', 'wisdom'], '學': ['xue', 'wisdom'], '学': ['xue', 'wisdom'],
    '儒': ['ru', 'wisdom', 'noble'], '修': ['xiu', 'noble'], '齊': ['qi', 'noble'], '齐': ['qi', 'noble'],
    '子': ['zi', 'noble'], '梓': ['zi', 'flower'], '宥': ['you', 'peace'], '祐': ['you', 'prosperity'],
    '睿': ['rui', 'wisdom'], '叡': ['rui', 'wisdom'], '恩': ['en', 'grace'], '允': ['yun', 'noble'],
    '謙': ['qian', 'noble', 'peace'], '谦': ['qian', 'noble'], '澤': ['ze', 'prosperity'],
    '恆': ['heng', 'courage'], '衡': ['heng', 'peace'], '森': ['sen', 'flower'], '洋': ['yang', 'celestial'],
    '哲': ['zhe', 'wisdom'], '緯': ['wei', 'wisdom'], '纬': ['wei', 'wisdom'], '任': ['ren', 'courage'],
    '仁': ['ren', 'noble'], '凡': ['fan', 'peace'], '帆': ['fan', 'courage'], '奇': ['qi', 'wisdom'],
    '群': ['qun', 'royal'], '彬': ['bin', 'wisdom', 'noble'], '斌': ['bin', 'courage', 'wisdom'],
    '超': ['chao', 'courage'], '越': ['yue', 'courage'], '展': ['zhan', 'courage'], '寬': ['kuan', 'peace'], '宽': ['kuan', 'peace'],
    '容': ['rong', 'peace'], '厚': ['hou', 'noble'], '邦': ['bang', 'royal'], '東': ['dong', 'light'], '东': ['dong', 'light'],
    '南': ['nan', 'peace'], '北': ['bei', 'courage'], '春': ['chun', 'flower', 'joy'], '秋': ['qiu', 'noble'],
    '冬': ['dong', 'peace'], '青': ['qing', 'flower'], '翠': ['cui', 'gem'], '碧': ['bi', 'gem']
  };

  /**
   * 常見英文名內建音節拆解與寓意標籤（提升英文名媒合精準度）
   */
  const ENGLISH_NAME_HINTS = {
    emily: { syls: ['ei', 'mi', 'li'], themes: ['grace', 'wisdom'], gender: 'f' },
    emma: { syls: ['ei', 'ma'], themes: ['grace', 'prosperity'], gender: 'f' },
    sophia: { syls: ['so', 'fi', 'ya'], themes: ['wisdom', 'grace'], gender: 'f' },
    chloe: { syls: ['ke', 'lo', 'ei'], themes: ['flower', 'joy'], gender: 'f' },
    grace: { syls: ['ge', 'lei', 'si'], themes: ['grace', 'noble'], gender: 'f' },
    hannah: { syls: ['han', 'na'], themes: ['grace', 'prosperity'], gender: 'f' },
    olivia: { syls: ['o', 'li', 'wei'], themes: ['peace', 'flower'], gender: 'f' },
    claire: { syls: ['ke', 'lei'], themes: ['light', 'grace'], gender: 'f' },
    alice: { syls: ['a', 'li', 'si'], themes: ['noble', 'light'], gender: 'f' },
    amy: { syls: ['ai', 'mi'], themes: ['grace', 'joy'], gender: 'f' },
    anna: { syls: ['an', 'na'], themes: ['grace', 'peace'], gender: 'f' },
    vivian: { syls: ['wei', 'wei', 'an'], themes: ['joy', 'light'], gender: 'f' },
    iris: { syls: ['ai', 'li', 'si'], themes: ['flower', 'celestial'], gender: 'f' },
    lily: { syls: ['li', 'li'], themes: ['flower', 'grace'], gender: 'f' },
    luna: { syls: ['lu', 'na'], themes: ['celestial', 'grace'], gender: 'f' },
    stella: { syls: ['si', 'te', 'la'], themes: ['celestial', 'light'], gender: 'f' },
    mina: { syls: ['mi', 'na'], themes: ['grace', 'gem'], gender: 'f' },
    maya: { syls: ['ma', 'ya'], themes: ['grace', 'flower'], gender: 'f' },
    nina: { syls: ['ni', 'na'], themes: ['grace', 'joy'], gender: 'f' },
    joy: { syls: ['qiao', 'yi'], themes: ['joy', 'light'], gender: 'f' },
    alex: { syls: ['a', 'lin', 'ke'], themes: ['courage', 'royal'], gender: 'm' },
    kevin: { syls: ['ke', 'wen'], themes: ['grace', 'noble'], gender: 'm' },
    david: { syls: ['da', 'wei'], themes: ['courage', 'grace'], gender: 'm' },
    daniel: { syls: ['da', 'ni', 'er'], themes: ['wisdom', 'noble'], gender: 'm' },
    lucas: { syls: ['lu', 'ka', 'si'], themes: ['light', 'wisdom'], gender: 'm' },
    leo: { syls: ['li', 'o'], themes: ['courage', 'royal'], gender: 'm' },
    jason: { syls: ['je', 'san'], themes: ['peace', 'courage'], gender: 'm' },
    eric: { syls: ['e', 'li', 'ke'], themes: ['royal', 'courage'], gender: 'm' },
    ryan: { syls: ['lai', 'an'], themes: ['royal', 'courage'], gender: 'm' },
    ethan: { syls: ['i', 'san'], themes: ['courage', 'peace'], gender: 'm' },
    michael: { syls: ['mai', 'ke'], themes: ['royal', 'noble'], gender: 'm' },
    william: { syls: ['wei', 'lian'], themes: ['courage', 'royal'], gender: 'm' },
    james: { syls: ['je', 'mi'], themes: ['noble', 'courage'], gender: 'm' },
    john: { syls: ['qiao', 'an'], themes: ['prosperity', 'noble'], gender: 'm' },
    andy: { syls: ['an', 'di'], themes: ['courage', 'joy'], gender: 'm' },
    henry: { syls: ['han', 'li'], themes: ['royal', 'noble'], gender: 'm' },
    max: { syls: ['ma', 'ke'], themes: ['royal', 'courage'], gender: 'm' },
    sam: { syls: ['san', 'mu'], themes: ['peace', 'wisdom'], gender: 'u' },
    chris: { syls: ['ke', 'li', 'si'], themes: ['noble', 'light'], gender: 'u' },
    taylor: { syls: ['tai', 'le'], themes: ['grace', 'wisdom'], gender: 'u' }
  };

  /**
   * 簡易英文單字音節切分器（給未在預設表中的英文名使用）
   */
  function splitEnglishSyllables(word) {
    const clean = word.toLowerCase().replace(/[^a-z]/g, '');
    if (!clean) return [];
    if (ENGLISH_NAME_HINTS[clean]) return ENGLISH_NAME_HINTS[clean].syls.slice();
    // 依母音群切分
    const matches = clean.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?![aeiouy]))?/g);
    if (!matches || !matches.length) return [clean];
    return matches.slice(0, 4);
  }

  /**
   * 解析使用者輸入的姓名（支援中文、英文、中英混合與自訂拼音覆寫）
   */
  function analyzeInputName(rawName, customPron = '') {
    const trimmed = (rawName || '').trim();
    const customTrimmed = (customPron || '').trim();

    const cjkChars = trimmed.match(/[\u4e00-\u9fff]/g) || [];
    const latinWords = trimmed.match(/[A-Za-z]+/g) || [];

    const detectedThemes = [];
    const themeScore = {};
    const charReadings = [];

    // 中文解析：若為 3 字姓名（如 林志明），標記第 1 字為姓（權重較輕），後 2 字為名（核心權重）
    cjkChars.forEach((ch, idx) => {
      const info = CHAR_DB[ch];
      const isLikelySurname = cjkChars.length >= 3 && idx === 0;
      const weight = isLikelySurname ? 0.55 : 1.0;
      if (info) {
        charReadings.push({ char: ch, syl: info[0], weight, isSurname: isLikelySurname });
        info.slice(1).forEach((t) => {
          themeScore[t] = (themeScore[t] || 0) + (isLikelySurname ? 0.5 : 1.5);
        });
      } else {
        charReadings.push({ char: ch, syl: '', weight, isSurname: isLikelySurname });
      }
    });

    // 英文解析
    const latinSyls = [];
    let hintedGender = null;
    latinWords.forEach((w) => {
      const lower = w.toLowerCase();
      const hint = ENGLISH_NAME_HINTS[lower];
      if (hint) {
        hint.themes.forEach((t) => {
          themeScore[t] = (themeScore[t] || 0) + 1.5;
        });
        if (!hintedGender && hint.gender !== 'u') hintedGender = hint.gender;
      }
      splitEnglishSyllables(w).forEach((s) => {
        latinSyls.push({ syl: s, weight: 1.0, isSurname: false });
      });
    });

    Object.keys(themeScore)
      .sort((a, b) => themeScore[b] - themeScore[a])
      .forEach((t) => detectedThemes.push(t));

    // 最終用於音韻媒合的音節清單
    let phoneticTokens = [];
    if (customTrimmed) {
      phoneticTokens = customTrimmed
        .toLowerCase()
        .split(/[\s\-·,，]+/)
        .map((s) => s.replace(/[^a-z]/g, ''))
        .filter(Boolean)
        .map((s, idx, arr) => ({
          syl: s,
          weight: arr.length >= 3 && idx === 0 ? 0.7 : 1.0,
          isCustom: true
        }));
    } else if (cjkChars.length > 0) {
      phoneticTokens = charReadings.filter((r) => r.syl);
    } else if (latinSyls.length > 0) {
      phoneticTokens = latinSyls;
    }

    const displayReading = phoneticTokens.map((t) => t.syl).join(' ');

    return {
      raw: trimmed,
      isChinese: cjkChars.length > 0,
      isEnglish: latinWords.length > 0 && cjkChars.length === 0,
      cjkChars,
      phoneticTokens,
      displayReading,
      detectedThemes: detectedThemes.slice(0, 3),
      hintedGender
    };
  }

  NS.CHAR_DB = CHAR_DB;
  NS.ENGLISH_NAME_HINTS = ENGLISH_NAME_HINTS;
  NS.analyzeInputName = analyzeInputName;
})(window);
