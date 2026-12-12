/**
 * 緬甸傳統出生星期取名制（နေ့နံ / 八大守護星 ဂြိုဟ်ရှစ်လုံး）
 * 週三依傳統分上午（ဗုဒ္ဓဟူး，有牙象）與下午（ရာဟု，無牙象）
 */
(function (global) {
  const NS = (global.MyanmarNameStudio = global.MyanmarNameStudio || {});

  const WEEKDAYS = [
    {
      id: 'sun',
      dayIndex: 0,
      zhName: '星期日',
      shortZh: '週日',
      mmName: 'တနင်္ဂနွေ',
      romName: 'Tanin-ganwe',
      planetZh: '太陽星',
      animalZh: '迦樓羅（金翅神鳥）',
      animalShort: '迦樓羅',
      animalMm: 'ဂဠုန်',
      animalRom: 'Galon',
      direction: '東北方',
      letters: ['အ'],
      lettersDisplay: 'အ',
      romLetters: 'A / Ei / Aye / Oo',
      trait: '光明開朗、具領袖氣質，胸懷寬廣且樂於助人。',
      blessing: '願如晨曦初照，前途光明敞亮。',
      accentColor: '#D98B2B',
      svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M32 10c-4 5-6 10-6 15 0 4 2.5 7 6 7s6-3 6-7c0-5-2-10-6-15z"/>
        <path d="M26 24C16 20 8 24 6 33c7 0 13 2 18 7"/>
        <path d="M38 24c10-4 18 0 20 9-7 0-13 2-18 7"/>
        <path d="M22 38c-5 2-9 6-10 12 6-1 12-1 16 2"/>
        <path d="M42 38c5 2 9 6 10 12-6-1-12-1-16 2"/>
        <path d="M32 32v22M26 48l6 6 6-6"/>
        <circle cx="32" cy="19" r="1.5" fill="currentColor"/>
      </svg>`
    },
    {
      id: 'mon',
      dayIndex: 1,
      zhName: '星期一',
      shortZh: '週一',
      mmName: 'တနင်္လာ',
      romName: 'Tanin-la',
      planetZh: '太陰星（月亮）',
      animalZh: '猛虎',
      animalShort: '老虎',
      animalMm: 'ကျား',
      animalRom: 'Kyar',
      direction: '東方',
      letters: ['က', 'ခ', 'ဂ', 'ဃ', 'င'],
      lettersDisplay: 'က ခ ဂ ဃ င',
      romLetters: 'K / Kh / Ky / G / Ng',
      trait: '聰慧獨立、判斷果決，重情重義且具守護之力。',
      blessing: '願如林間之虎，智慧與勇氣兼備。',
      accentColor: '#C69749',
      svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M16 24l-4-10 10 4c3-1.5 6.5-2 10-2s7 .5 10 2l10-4-4 10c3 4 4 9 3 15-2 9-10 15-19 15s-17-6-19-15c-1-6 0-11 3-15z"/>
        <path d="M24 30h4M36 30h4M32 36l-3 3h6l-3-3zM28 43c2.5 2 5.5 2 8 0"/>
        <path d="M16 33l5 1M17 38l5-1M48 33l-5 1M47 38l-5-1M32 18v5M26 20l2 4M38 20l-2 4"/>
      </svg>`
    },
    {
      id: 'tue',
      dayIndex: 2,
      zhName: '星期二',
      shortZh: '週二',
      mmName: 'အင်္ဂါ',
      romName: 'Inga',
      planetZh: '火星',
      animalZh: '緬甸聖獅（欽特）',
      animalShort: '獅子',
      animalMm: 'ခြင်္သေ့',
      animalRom: 'Chinthe',
      direction: '東南方',
      letters: ['စ', 'ဆ', 'ဇ', 'ဈ', 'ည'],
      lettersDisplay: 'စ ဆ ဇ ဈ ည',
      romLetters: 'S / Hs / Z / Ny',
      trait: '真誠勇敢、自信大方，天生帶有尊貴與感染力。',
      blessing: '願如聖殿神獅，無畏前行、光芒自成。',
      accentColor: '#B86B43',
      svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M32 10l4 5 6-2 2 6 6 2-2 6 4 5-4 5 2 6-6 2-2 6-6-2-4 5-4-5-6 2-2-6-6-2 2-6-4-5 4-5-2-6 6-2 2-6 6 2 4-5z"/>
        <circle cx="32" cy="32" r="11"/>
        <circle cx="28" cy="30" r="1.3" fill="currentColor"/>
        <circle cx="36" cy="30" r="1.3" fill="currentColor"/>
        <path d="M29 36c1.5 1.5 4.5 1.5 6 0M32 33v3"/>
      </svg>`
    },
    {
      id: 'wed_am',
      dayIndex: 3,
      half: 'am',
      zhName: '星期三（上午）',
      shortZh: '週三早',
      mmName: 'ဗုဒ္ဓဟူး',
      romName: 'Boddhahu',
      planetZh: '水星',
      animalZh: '有牙白象',
      animalShort: '有牙象',
      animalMm: 'ဆင်',
      animalRom: 'Sin',
      direction: '南方',
      letters: ['လ', 'ဝ'],
      lettersDisplay: 'လ ဝ',
      romLetters: 'L / W / Hl',
      trait: '溫潤優雅、善解人意，靈敏細膩且人緣極佳。',
      blessing: '願如祥瑞白象，安穩吉祥、福慧圓滿。',
      accentColor: '#2B8A6E',
      svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M18 22c-6 0-10 5-10 12 0 5 3 9 7 10"/>
        <path d="M46 22c6 0 10 5 10 12 0 5-3 9-7 10"/>
        <path d="M18 22c0-7 6-11 14-11s14 4 14 11v13c0 5-3 9-8 10v7c0 3-2 4-4 4-3 0-4-2-4-4v-7c-5-1-12-4-12-10V22z"/>
        <path d="M24 37c-2 5-1 10 3 12M40 37c2 5 1 10-3 12"/>
        <circle cx="26" cy="27" r="1.5" fill="currentColor"/>
        <circle cx="38" cy="27" r="1.5" fill="currentColor"/>
      </svg>`
    },
    {
      id: 'wed_pm',
      dayIndex: 3,
      half: 'pm',
      zhName: '星期三（下午）',
      shortZh: '週三午',
      mmName: 'ရာဟု',
      romName: 'Yahu',
      planetZh: '羅睺星',
      animalZh: '無牙象',
      animalShort: '無牙象',
      animalMm: 'ဟိုင်း',
      animalRom: 'Hine',
      direction: '西北方',
      letters: ['ယ', 'ရ'],
      lettersDisplay: 'ယ ရ',
      romLetters: 'Y / Ya / Ye / Yu',
      trait: '創意十足、熱情率真，敢於開創新局且生命力旺盛。',
      blessing: '願如自在靈象，隨心所欲、光采耀眼。',
      accentColor: '#5B6EA6',
      svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M17 24c-6 1-10 6-9 13 1 5 4 8 8 9"/>
        <path d="M47 24c6 1 10 6 9 13-1 5-4 8-8 9"/>
        <path d="M18 24c0-7 6-12 14-12s14 5 14 12v11c0 6-4 10-10 11v6c0 3-2 4-4 4s-4-2-4-4v-6c-6-1-10-5-10-11V24z"/>
        <circle cx="26" cy="28" r="1.5" fill="currentColor"/>
        <circle cx="38" cy="28" r="1.5" fill="currentColor"/>
        <path d="M28 16c2 2 6 2 8 0"/>
      </svg>`
    },
    {
      id: 'thu',
      dayIndex: 4,
      zhName: '星期四',
      shortZh: '週四',
      mmName: 'ကြာသပတေး',
      romName: 'Kyathabade',
      planetZh: '木星',
      animalZh: '靈鼠',
      animalShort: '老鼠',
      animalMm: 'ကြွက်',
      animalRom: 'Kywet',
      direction: '西方',
      letters: ['ပ', 'ဖ', 'ဗ', 'ဘ', 'မ'],
      lettersDisplay: 'ပ ဖ ဗ ဘ မ',
      romLetters: 'P / Ph / B / M / My',
      trait: '機智聰穎、細心務實，善於規劃且一生福澤深厚。',
      blessing: '願如木星吉照，衣食豐足、智慧常隨。',
      accentColor: '#C59A38',
      svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="20" cy="22" r="8"/>
        <circle cx="44" cy="22" r="8"/>
        <path d="M22 28c-2 3-3 7-2 11 2 7 7 12 12 12s10-5 12-12c1-4 0-8-2-11"/>
        <circle cx="27" cy="34" r="1.4" fill="currentColor"/>
        <circle cx="37" cy="34" r="1.4" fill="currentColor"/>
        <circle cx="32" cy="43" r="2" fill="currentColor"/>
        <path d="M14 40l8 1M15 45l7-1M50 40l-8 1M49 45l-7-1"/>
      </svg>`
    },
    {
      id: 'fri',
      dayIndex: 5,
      zhName: '星期五',
      shortZh: '週五',
      mmName: 'သောကြာ',
      romName: 'Thauk-kya',
      planetZh: '金星',
      animalZh: '天竺鼠',
      animalShort: '天竺鼠',
      animalMm: 'ပူး',
      animalRom: 'Pu',
      direction: '北方',
      letters: ['သ', 'ဟ'],
      lettersDisplay: 'သ ဟ',
      romLetters: 'Th / H',
      trait: '溫柔細膩、極具審美與藝術天賦，口才與共感力出眾。',
      blessing: '願如金星柔和，心靈豐盈、所遇皆善。',
      accentColor: '#3B8A7F',
      svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M18 26c-3-4-2-9 2-10 3-1 6 2 7 5"/>
        <path d="M46 26c3-4 2-9-2-10-3-1-6 2-7 5"/>
        <ellipse cx="32" cy="36" rx="18" ry="15"/>
        <circle cx="25" cy="33" r="1.6" fill="currentColor"/>
        <circle cx="39" cy="33" r="1.6" fill="currentColor"/>
        <path d="M29 39c1.5 1.5 4.5 1.5 6 0M32 37v2.5"/>
        <path d="M16 38h5M43 38h5"/>
      </svg>`
    },
    {
      id: 'sat',
      dayIndex: 6,
      zhName: '星期六',
      shortZh: '週六',
      mmName: 'စနေ',
      romName: 'Sane',
      planetZh: '土星',
      animalZh: '聖龍（那伽）',
      animalShort: '聖龍',
      animalMm: 'နဂါး',
      animalRom: 'Naga',
      direction: '西南方',
      letters: ['တ', 'ထ', 'ဒ', 'ဓ', 'န'],
      lettersDisplay: 'တ ထ ဒ ဓ န',
      romLetters: 'T / Ht / D / N / Hn',
      trait: '堅毅沉穩、意志堅定，深藏不露且值得信賴。',
      blessing: '願如護法聖龍，沉靜篤定、成就不凡。',
      accentColor: '#1E6B5B',
      svgIcon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M32 10c-5 4-9 9-9 15 0 4 2 7 5 9-6 2-10 6-10 11 0 6 6 9 14 9s14-3 14-9c0-5-4-9-10-11 3-2 5-5 5-9 0-6-4-11-9-15z"/>
        <path d="M24 22c-5-2-9-1-12 3M40 22c5-2 9-1 12 3"/>
        <circle cx="28" cy="23" r="1.4" fill="currentColor"/>
        <circle cx="36" cy="23" r="1.4" fill="currentColor"/>
        <path d="M26 42c3 2 9 2 12 0M28 48c2 1.5 6 1.5 8 0"/>
      </svg>`
    }
  ];

  const WEEKDAY_MAP = {};
  WEEKDAYS.forEach((w) => {
    WEEKDAY_MAP[w.id] = w;
  });

  /**
   * 根據西元年月日（YYYY-MM-DD）與週三上下午換算緬甸出生星期
   */
  function getWeekdayFromDate(dateStr, wedHalf = 'am') {
    if (!dateStr) return null;
    const parts = dateStr.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    if (isNaN(d.getTime())) return null;
    const dow = d.getDay(); // 0=Sun .. 6=Sat
    if (dow === 3) {
      return WEEKDAY_MAP[wedHalf === 'pm' ? 'wed_pm' : 'wed_am'];
    }
    return WEEKDAYS.find((w) => w.dayIndex === dow) || null;
  }

  NS.WEEKDAYS = WEEKDAYS;
  NS.WEEKDAY_MAP = WEEKDAY_MAP;
  NS.getWeekdayFromDate = getWeekdayFromDate;
})(window);
