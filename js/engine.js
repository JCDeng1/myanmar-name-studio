/**
 * 緬語/Bamar 名字靈感引擎（Myanmar Name Engine）
 * 設計原則：
 * 1. 將語料中記錄過的名字和依詞素生成的名字分開標記，不把生成組合冒稱為真實姓名。
 * 2. 出生星期字母只有在「星期本命」模式中才作硬性條件，其他模式只作可選排序偏好。
 * 3. 支援 1～4 音節，優先沿用真實姓名語料中觀察到的詞素相鄰搭配。
 */
(function (global) {
  const NS = (global.MyanmarNameStudio = global.MyanmarNameStudio || {});

  /**
   * 計算單一輸入音節與單一緬文詞素的聲韻相似度（0 ~ 10）
   */
  function scoreSyllableMatch(inputSyl, morpheme) {
    if (!inputSyl) return 0;
    const s = inputSyl.toLowerCase();
    const rom = morpheme.rom.toLowerCase().replace(/\s+/g, '');
    let best = 0;

    // 1. 直接匹配詞素內建的近似音群
    for (const tag of morpheme.sounds || []) {
      if (s === tag) {
        best = Math.max(best, 10);
      } else if (s.length >= 2 && tag.length >= 2 && (s.startsWith(tag) || tag.startsWith(s))) {
        best = Math.max(best, 7.5);
      } else if (s.length >= 2 && tag.length >= 2 && s.slice(-2) === tag.slice(-2)) {
        best = Math.max(best, 5.5);
      } else if (s[0] === tag[0]) {
        best = Math.max(best, 3.2);
      }
    }

    // 2. 與標準拉丁拼音比對
    if (s === rom) best = Math.max(best, 10);
    else if (s.length >= 2 && rom.startsWith(s.slice(0, 2))) best = Math.max(best, 7);
    else if (s[0] === rom[0]) best = Math.max(best, 3);

    return best;
  }

  /**
   * 確定性雜湊（讓同一輸入有穩定順序，按「再換一組」再透過 seed 切換下一批）
   */
  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0);
  }

  /**
   * 依詞素陣列組裝標準提案物件
   */
  function buildCandidate(morphemeList, genderStyle, vibeNote, corpusRecord = null) {
    const totalSyllables = morphemeList.reduce((acc, m) => acc + (m.syllables || 1), 0);
    const mm = morphemeList.map((m) => m.mm).join('');
    const rom = morphemeList.map((m) => m.rom).join(' ');
    const firstMorpheme = morphemeList[0];
    const weekdayInfo = NS.WEEKDAY_MAP[firstMorpheme.weekday] || null;

    const themeSet = new Set();
    morphemeList.forEach((m) => (m.themes || []).forEach((t) => themeSet.add(t)));

    return {
      key: morphemeList.map((m) => m.id).join('-'),
      morphemes: morphemeList,
      mm,
      rom,
      pronSequence: morphemeList.map((m) => m.zhPron).join(' · '),
      ipa: morphemeList.map((m) => m.ipa.replace(/\//g, '')).join(' '),
      syllables: totalSyllables,
      gender: genderStyle,
      weekdayId: firstMorpheme.weekday,
      weekdayInfo,
      themes: Array.from(themeSet),
      vibeNote: vibeNote || buildAutoVibe(morphemeList),
      corpusRecord: corpusRecord ? {
        count: corpusRecord.count,
        sourceUrl: corpusRecord.sourceUrl
      } : null,
      isAttested: Boolean(corpusRecord)
    };
  }

  function buildAutoVibe(list) {
    const parts = list.map((m) => m.meaning.split('、')[0]);
    if (parts.length === 1) {
      return `單字名詞素「${parts[0]}」`;
    }
    if (parts.length === 2) {
      return `融合「${parts[0]}」與「${parts[1]}」之美，簡潔大方、自然悅耳`;
    }
    return `詞素意涵：${parts.join('、')}`;
  }

  /**
   * 檢查性別風格相容性
   */
  function isGenderAllowed(itemGender, requestedGender) {
    if (requestedGender === 'all') return true;
    if (requestedGender === 'u') return itemGender === 'u';
    if (requestedGender === 'f') return itemGender === 'f' || itemGender === 'u';
    if (requestedGender === 'm') return itemGender === 'm' || itemGender === 'u';
    return true;
  }

  /**
   * 建立候選池，並保留語料記錄與生成建議的來源標記
   */
  function generateCandidatePool({ weekdayId, genderPref, lengthPref, strictWeekday }) {
    const pool = new Map();
    const fitsLength = (cand) => lengthPref === 'auto' || cand.syllables === Number(lengthPref);
    const store = (cand) => {
      const existing = pool.get(cand.key);
      if (!existing || (!existing.isAttested && cand.isAttested)) pool.set(cand.key, cand);
      else if (!existing.isAttested && !cand.isAttested && existing.gender !== cand.gender) existing.gender = 'u';
    };

    // 1. 先納入有姓名語料來源的完整名字，保留原始記錄筆數與來源連結。
    for (const c of NS.OBSERVED_COMBOS || []) {
      const list = c.ids.map((id) => NS.MORPHEME_MAP[id]).filter(Boolean);
      if (list.length !== c.ids.length) continue;
      if (strictWeekday && weekdayId && list[0].weekday !== weekdayId) continue;
      if (!isGenderAllowed(c.gender, genderPref)) continue;
      const cand = buildCandidate(list, c.gender, '', c);
      if (fitsLength(cand)) store(cand);
    }

    // 2. 舊有人工組合仍可作為靈感候選，但不標示為語料中的真實姓名。
    for (const c of NS.CURATED_COMBOS) {
      const list = c.ids.map((id) => NS.MORPHEME_MAP[id]).filter(Boolean);
      if (list.length < 2) continue;
      if (strictWeekday && weekdayId && list[0].weekday !== weekdayId) continue;
      if (!isGenderAllowed(c.gender, genderPref)) continue;

      const cand = buildCandidate(list, c.gender, c.vibe);
      if (fitsLength(cand)) store(cand);
    }

    // 3. 依語料中實際出現過的相鄰詞素建立有向搭配圖；人工搭配表只作較弱的生成提示。
    const observedEdges = new Set();
    (NS.OBSERVED_COMBOS || []).forEach((c) => {
      for (let i = 0; i < c.ids.length - 1; i++) observedEdges.add(`${c.ids[i]}+${c.ids[i + 1]}`);
    });
    const allowedEdges = new Set([...observedEdges, ...NS.HARMONY_PAIRS]);
    const nextById = new Map();
    allowedEdges.forEach((edge) => {
      const [from, to] = edge.split('+');
      if (!nextById.has(from)) nextById.set(from, new Set());
      nextById.get(from).add(to);
    });

    // 4. 生成路徑長度為 2～4 的詞素組合；每一個相鄰詞素都須有語料或編輯搭配依據。
    const targetGenders = genderPref === 'all' ? ['f', 'm'] : [genderPref];

    for (const g of targetGenders) {
      const allowed = NS.MORPHEMES.filter((m) => {
        if (g === 'f') return m.gender === 'f' || m.gender === 'u';
        if (g === 'm') return m.gender === 'm' || m.gender === 'u';
        return m.gender === 'u';
      });

      const firsts = allowed.filter((m) => m.pos.includes('first') && (!strictWeekday || !weekdayId || m.weekday === weekdayId));
      const middles = allowed.filter((m) => m.pos.includes('mid'));
      const lasts = allowed.filter((m) => m.pos.includes('last'));
      const byId = new Map(allowed.map((m) => [m.id, m]));

      const walk = (list, totalSyl) => {
        const last = list[list.length - 1];
        if (list.length >= 2 && last.pos.includes('last')) {
          const cand = buildCandidate(list, g, '');
          if (fitsLength(cand)) store(cand);
        }
        if (list.length >= 4 || totalSyl >= 4) return;

        const nextIds = nextById.get(last.id) || new Set();
        for (const nextId of nextIds) {
          const next = byId.get(nextId);
          if (!next) continue;
          const nextSyl = totalSyl + (next.syllables || 1);
          if (nextSyl > 4) continue;
          const isLast = next.pos.includes('last');
          const isMid = next.pos.includes('mid');
          if (!isLast && !isMid) continue;
          if (!isLast && !middles.includes(next)) continue;
          if (nextSyl === 4 && !isLast) continue;
          walk([...list, next], nextSyl);
        }
      };

      firsts.forEach((first) => {
        if (first.syllables > 4) return;
        walk([first], first.syllables || 1);
      });
    }

    return Array.from(pool.values());
  }

  /**
   * 為單一候選名字打分並生成「推薦原因」
   */
  function scoreCandidate(cand, ctx) {
    let score = 0;
    const reasons = [];

    // 有來源的完整姓名記錄優先於生成組合。
    if (cand.isAttested) {
      score += 30 + Math.min(12, Math.log10((cand.corpusRecord.count || 1) + 1) * 4);
      reasons.push(`參考姓名語料記錄過此組合（${cand.corpusRecord.count} 筆）`);
    }

    // 編輯搭配提示小幅加分；不代表有完整姓名語料記錄。
    for (let i = 0; i < cand.morphemes.length - 1; i++) {
      const pairKey = `${cand.morphemes[i].id}+${cand.morphemes[i + 1].id}`;
      if (NS.HARMONY_PAIRS.has(pairKey)) score += 2;
    }

    // 1. 出生星期（နေ့နံ）符合說明
    if (ctx.weekdayId && cand.weekdayId === ctx.weekdayId) {
      score += 20;
      reasons.push(ctx.strictWeekday
        ? `首字「${cand.morphemes[0].mm}」符合${cand.weekdayInfo.zhName}傳統字母群`
        : `首字符合${cand.weekdayInfo.zhName}傳統字母群，作為排序偏好`);
    }

    // 2. 音韻神似評分
    let phoneticTotal = 0;
    const matchedPairs = [];
    if (ctx.analysis && ctx.analysis.phoneticTokens.length > 0) {
      const usedMorphemeIdx = new Set();
      for (const token of ctx.analysis.phoneticTokens) {
        let bestLocal = 0;
        let bestIdx = -1;
        cand.morphemes.forEach((m, idx) => {
          if (usedMorphemeIdx.has(idx)) return;
          const sc = scoreSyllableMatch(token.syl, m);
          if (sc > bestLocal) {
            bestLocal = sc;
            bestIdx = idx;
          }
        });
        if (bestLocal >= 5.5 && bestIdx >= 0) {
          usedMorphemeIdx.add(bestIdx);
          phoneticTotal += bestLocal * token.weight;
          matchedPairs.push({
            input: token.char || token.syl,
            mm: cand.morphemes[bestIdx].mm,
            rom: cand.morphemes[bestIdx].rom
          });
        } else if (bestLocal >= 3) {
          phoneticTotal += bestLocal * token.weight * 0.6;
        }
      }
    }

    if (ctx.mode === 'phonetic') {
      score += phoneticTotal * 3.0;
      if (matchedPairs.length > 0) {
        const desc = matchedPairs
          .slice(0, 2)
          .map((p) => `「${p.input}」↔ ${p.rom}`)
          .join('、');
        reasons.push(`音韻與原名自然呼應（${desc}）`);
      } else if (ctx.analysis && ctx.analysis.raw) {
        reasons.push(`以柔和順口的緬語音節詮釋「${ctx.analysis.raw}」的語韻`);
      }
    } else if (ctx.mode === 'weekday') {
      score += phoneticTotal * 1.4;
      if (matchedPairs.length > 0) {
        reasons.push(`同時保留與原名相近的「${matchedPairs[0].rom}」音韻`);
      }
    } else {
      score += phoneticTotal * 0.9;
    }

    // 3. 寓意主題評分
    const activeThemes = ctx.selectedThemes && ctx.selectedThemes.length > 0
      ? ctx.selectedThemes
      : (ctx.analysis ? ctx.analysis.detectedThemes : []);

    let themeHits = 0;
    const hitLabels = [];
    activeThemes.forEach((tid) => {
      if (cand.themes.includes(tid)) {
        themeHits += 1;
        const tObj = NS.THEMES.find((t) => t.id === tid);
        if (tObj) hitLabels.push(tObj.label);
      }
    });

    if (ctx.mode === 'meaning') {
      score += themeHits * 22;
      if (hitLabels.length > 0) {
        reasons.push(`蘊含你所選的「${hitLabels.slice(0, 2).join('・')}」寓意`);
      }
    } else {
      score += themeHits * 6;
      if (hitLabels.length > 0 && reasons.length < 2) {
        reasons.push(`契合原名帶有的「${hitLabels[0]}」氣質`);
      }
    }

    // 4. 若使用者輸入明顯性別英文名且未指定性別，微調排序自然度
    if (ctx.genderPref === 'all' && ctx.analysis && ctx.analysis.hintedGender) {
      if (cand.gender === ctx.analysis.hintedGender) score += 2;
    }

    // 5. 微量穩定擾動，讓 shuffle 有優雅變化
    const jitter = ((hashString(cand.key + '|' + ctx.seedKey) % 1000) / 1000) * 4.5;
    score += jitter;

    if (reasons.length === 0) {
      reasons.push('由常見緬語姓名詞素與相鄰搭配規則生成；這是命名靈感，未標作語料中收錄的完整姓名');
    }

    return {
      ...cand,
      score,
      matchReason: reasons.join('；') + '。'
    };
  }

  /**
   * 主函式：產生 3 組高質感、彼此不同起首或結構的緬文名字提案
   */
  function generateProposals(options) {
    const {
      name = '',
      customPron = '',
      mode = 'phonetic', // 'phonetic' | 'meaning' | 'weekday'
      weekdayId = '',
      selectedThemes = [],
      genderPref = 'all', // 'all' | 'f' | 'm' | 'u'
      lengthPref = 'auto', // 'auto' | '1' | '2' | '3' | '4'
      page = 0
    } = options;

    const analysis = NS.analyzeInputName(name, customPron);
    const seedKey = `${name}|${customPron}|${mode}|${weekdayId}|${selectedThemes.join(',')}|${genderPref}|${lengthPref}|${page}`;

    const strictWeekday = mode === 'weekday';
    const pool = generateCandidatePool({
      weekdayId: weekdayId || '',
      genderPref,
      lengthPref,
      strictWeekday
    });

    const scored = pool
      .map((c) =>
        scoreCandidate(c, {
          analysis,
          mode,
          weekdayId,
          selectedThemes,
          genderPref,
          strictWeekday,
          seedKey
        })
      )
      .sort((a, b) => b.score - a.score);

    // 挑出 3 個多樣化提案（當 genderPref === 'all' 時，確保同時有女名與男名！）
    const pickCount = 3;
    const results = [];
    const usedKeys = new Set();
    const usedFirsts = new Set();

    // 透過 page offset 輪換前段優質名單（保留高相關性，不掉到低分區）
    const topWindow = Math.min(scored.length, 36);
    const offset = topWindow > pickCount ? (page * pickCount) % Math.max(1, topWindow - pickCount + 1) : 0;
    const rotated = scored.slice(offset, topWindow).concat(scored.slice(0, offset));

    function tryPick(predicate, relaxFirst) {
      for (const item of rotated) {
        if (usedKeys.has(item.key)) continue;
        if (!relaxFirst && !weekdayId && usedFirsts.has(item.morphemes[0].id)) continue;
        if (!predicate(item)) continue;
        usedKeys.add(item.key);
        usedFirsts.add(item.morphemes[0].id);
        results.push(item);
        return true;
      }
      return false;
    }

    if (genderPref === 'all') {
      // 第 1 個：依英文名性別提示或溫婉女名
      const firstG = analysis.hintedGender === 'm' ? 'm' : 'f';
      const secondG = firstG === 'm' ? 'f' : 'm';
      tryPick((x) => x.gender === firstG, false) || tryPick((x) => x.gender === firstG, true);
      tryPick((x) => x.gender === secondG, false) || tryPick((x) => x.gender === secondG, true);
      tryPick((x) => x.gender === 'u', false) || tryPick(() => true, false) || tryPick(() => true, true);
    } else {
      for (let i = 0; i < pickCount; i++) {
        tryPick(() => true, false) || tryPick(() => true, true);
      }
    }

    return {
      analysis,
      weekdayInfo: weekdayId ? NS.WEEKDAY_MAP[weekdayId] : null,
      strictWeekday,
      proposals: results.slice(0, pickCount),
      totalPoolSize: scored.length
    };
  }

  NS.generateProposals = generateProposals;
})(window);
