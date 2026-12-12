/**
 * 金玉緬名館（Myanmar Name Studio）互動主控模組
 */
(function (global) {
  const NS = global.MyanmarNameStudio;

  const STORAGE_FAVS = 'mms_favorites_v1';
  const STORAGE_HIST = 'mms_history_v1';
  const STORAGE_APPEARANCE = 'mms_appearance_mode_v1';
  const STORAGE_PALETTE = 'mms_palette_mode_v1';
  const PALETTES = ['jade', 'ocean', 'violet', 'rose', 'amber'];

  const state = {
    name: '',
    customPron: '',
    birthday: '',
    wedHalf: 'am',
    weekdayId: '',
    mode: 'phonetic', // 'phonetic' | 'meaning' | 'weekday'
    selectedThemes: [],
    themesTouchedManually: false,
    genderPref: 'all',
    lengthPref: 'auto',
    page: 0,
    lastResult: null,
    // 每個提案卡片目前選用的敬稱（key -> honorificId）
    cardHonorifics: {},
    // 分享圖卡 Modal 狀態
    shareTarget: null,
    shareTheme: 'jade',
    shareRatio: '4:5',
    // 收藏與歷史紀錄
    favorites: [],
    history: [],
    drawerTab: 'favorites'
  };

  let toastTimer = null;

  // ==================== DOM 參照 ====================
  const el = {};

  function cacheDom() {
    el.form = document.getElementById('nameForm');
    el.nameInput = document.getElementById('nameInput');
    el.clearNameBtn = document.getElementById('clearNameBtn');
    el.customPronInput = document.getElementById('customPronInput');
    el.liveAnalysisBar = document.getElementById('liveAnalysisBar');

    el.birthdayInput = document.getElementById('birthdayInput');
    el.clearDateBtn = document.getElementById('clearDateBtn');
    el.wedHalfBox = document.getElementById('wedHalfBox');
    el.weekdayGrid = document.getElementById('weekdayGrid');
    el.guardianMiniCard = document.getElementById('guardianMiniCard');

    el.modeCards = document.querySelectorAll('.mode-card');
    el.themePickerBox = document.getElementById('themePickerBox');
    el.themeChips = document.getElementById('themeChips');
    el.themeAutoHint = document.getElementById('themeAutoHint');

    el.genderPills = document.getElementById('genderPills');
    el.lengthPills = document.getElementById('lengthPills');
    el.formAlert = document.getElementById('formAlert');

    el.emptyState = document.getElementById('emptyState');
    el.resultsContainer = document.getElementById('resultsContainer');
    el.resultsHeading = document.getElementById('resultsHeading');
    el.resultGuardianBanner = document.getElementById('resultGuardianBanner');
    el.proposalList = document.getElementById('proposalList');
    el.shuffleBtn = document.getElementById('shuffleBtn');
    el.resetBtn = document.getElementById('resetBtn');

    el.cultureWeekdayCards = document.getElementById('cultureWeekdayCards');

    // Share Modal
    el.shareModal = document.getElementById('shareModal');
    el.closeShareModalBtn = document.getElementById('closeShareModalBtn');
    el.shareCanvas = document.getElementById('shareCanvas');
    el.cardThemePills = document.getElementById('cardThemePills');
    el.cardRatioPills = document.getElementById('cardRatioPills');
    el.downloadPngBtn = document.getElementById('downloadPngBtn');
    el.copyCardTextBtn = document.getElementById('copyCardTextBtn');

    // Drawer
    el.openDrawerBtn = document.getElementById('openDrawerBtn');
    el.favCountBadge = document.getElementById('favCountBadge');
    el.collectionDrawer = document.getElementById('collectionDrawer');
    el.closeDrawerBtn = document.getElementById('closeDrawerBtn');
    el.drawerFavCount = document.getElementById('drawerFavCount');
    el.drawerHistCount = document.getElementById('drawerHistCount');
    el.drawerContent = document.getElementById('drawerContent');
    el.clearDrawerTabBtn = document.getElementById('clearDrawerTabBtn');

    el.toast = document.getElementById('toast');
    el.appearanceButtons = document.querySelectorAll('[data-appearance]');
    el.paletteButtons = document.querySelectorAll('.palette-option[data-palette]');
  }

  function setAppearanceMode(mode, persist = true) {
    const appearance = mode === 'glass' ? 'glass' : 'classic';
    document.body.dataset.appearanceMode = appearance;
    el.appearanceButtons.forEach((button) => {
      const active = button.dataset.appearance === appearance;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (persist) {
      try {
        localStorage.setItem(STORAGE_APPEARANCE, appearance);
      } catch (e) {
        // Appearance still works for this page view when storage is unavailable.
      }
    }
  }

  function loadAppearanceMode() {
    let appearance = 'classic';
    try {
      appearance = localStorage.getItem(STORAGE_APPEARANCE) || appearance;
    } catch (e) {
      // Keep the default appearance when storage is unavailable.
    }
    setAppearanceMode(appearance, false);
  }

  function setColorPalette(palette, persist = true) {
    const selected = PALETTES.includes(palette) ? palette : 'jade';
    document.body.dataset.palette = selected;
    el.paletteButtons.forEach((button) => {
      const active = button.dataset.palette === selected;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (persist) {
      try {
        localStorage.setItem(STORAGE_PALETTE, selected);
      } catch (e) {
        // Palette still works for this page view when storage is unavailable.
      }
    }
  }

  function loadColorPalette() {
    let palette = 'jade';
    try {
      palette = localStorage.getItem(STORAGE_PALETTE) || palette;
    } catch (e) {
      // Keep the default palette when storage is unavailable.
    }
    setColorPalette(palette, false);
  }

  // ==================== 工具函式 ====================
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg, duration = 2600) {
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.add('hidden');
    }, duration);
  }

  function showAlert(msg) {
    if (!msg) {
      el.formAlert.classList.add('hidden');
      el.formAlert.textContent = '';
      return;
    }
    el.formAlert.textContent = msg;
    el.formAlert.classList.remove('hidden');
  }

  function loadStorage() {
    try {
      state.favorites = JSON.parse(localStorage.getItem(STORAGE_FAVS) || '[]');
      state.history = JSON.parse(localStorage.getItem(STORAGE_HIST) || '[]');
    } catch (e) {
      state.favorites = [];
      state.history = [];
    }
    updateCollectionBadges();
  }

  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_FAVS, JSON.stringify(state.favorites));
      localStorage.setItem(STORAGE_HIST, JSON.stringify(state.history));
    } catch (e) {
      // ignore quota error
    }
    updateCollectionBadges();
  }

  function updateCollectionBadges() {
    el.favCountBadge.textContent = state.favorites.length;
    el.drawerFavCount.textContent = state.favorites.length;
    el.drawerHistCount.textContent = state.history.length;
  }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) {
        // fallback below
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function getHonorificObj(id) {
    return NS.HONORIFICS.find((h) => h.id === id) || NS.HONORIFICS[0];
  }

  function getDefaultHonorificId(gender) {
    if (gender === 'm') return 'ko';
    if (gender === 'f') return 'ma';
    return 'none';
  }

  function genderLabel(g) {
    if (g === 'f') return '溫婉女名';
    if (g === 'm') return '俊朗男名';
    return '中性雅緻';
  }

  // ==================== 靜態選項區初始化 ====================
  function renderWeekdayButtons() {
    let html = `
      <button type="button" class="weekday-pill ${state.weekdayId === '' ? 'active' : ''}" data-weekday="">
        <span class="wp-main">不限星期</span>
        <span class="wp-sub">自由推薦</span>
      </button>
    `;
    NS.WEEKDAYS.forEach((w) => {
      html += `
        <button type="button" class="weekday-pill ${state.weekdayId === w.id ? 'active' : ''}" data-weekday="${w.id}">
          <span class="wp-main">${w.shortZh}</span>
          <span class="wp-sub">${w.animalShort} · <span class="mm-inline">${w.letters[0]}</span></span>
        </button>
      `;
    });
    el.weekdayGrid.innerHTML = html;
  }

  function renderThemeChips() {
    el.themeChips.innerHTML = NS.THEMES.map((t) => {
      const active = state.selectedThemes.includes(t.id) ? 'active' : '';
      return `
        <button type="button" class="theme-chip ${active}" data-theme="${t.id}" title="${escapeHtml(t.sub)}">
          <span aria-hidden="true">${t.icon}</span>
          <span>${t.label}</span>
        </button>
      `;
    }).join('');
  }

  function renderCultureWeekdays() {
    el.cultureWeekdayCards.innerHTML = NS.WEEKDAYS.map((w) => `
      <button type="button" class="cw-card" data-apply-weekday="${w.id}">
        <div class="cw-top">
          <div class="cw-icon">${w.svgIcon}</div>
          <span class="cw-letters">${w.lettersDisplay}</span>
        </div>
        <div class="cw-day">${w.zhName} <span class="mm-inline">${w.mmName}</span></div>
        <div class="cw-animal">守護獸：${w.animalZh}（<span class="mm-inline">${w.animalMm}</span>）</div>
        <p class="cw-trait">${w.trait}</p>
        <span class="cw-cta">點此套用此星期取名 →</span>
      </button>
    `).join('');
  }

  // ==================== 即時分析與守護獸顯示 ====================
  function updateLiveAnalysis() {
    const raw = el.nameInput.value.trim();
    const custom = el.customPronInput.value.trim();
    state.name = raw;
    state.customPron = custom;

    el.clearNameBtn.classList.toggle('hidden', !raw);

    if (!raw && !custom) {
      el.liveAnalysisBar.classList.add('hidden');
      el.themeAutoHint.textContent = '';
      return;
    }

    const info = NS.analyzeInputName(raw, custom);
    const parts = [];
    if (info.displayReading) {
      parts.push(`<span>讀音解析：<strong class="live-tag">${escapeHtml(info.displayReading)}</strong></span>`);
    }
    if (info.detectedThemes.length > 0) {
      const labels = info.detectedThemes
        .slice(0, 2)
        .map((tid) => {
          const t = NS.THEMES.find((x) => x.id === tid);
          return t ? t.label : '';
        })
        .filter(Boolean);
      if (labels.length) {
        parts.push(`<span>感應氣質：<strong class="live-tag">${labels.join('・')}</strong></span>`);
      }

      // 若使用者尚未手動選寓意，自動預選第一個感應到的寓意
      if (!state.themesTouchedManually) {
        state.selectedThemes = info.detectedThemes.slice(0, 1);
        renderThemeChips();
        el.themeAutoHint.textContent = `已依名字先預選「${labels[0]}」，可自由更改`;
      }
    }

    if (parts.length > 0) {
      el.liveAnalysisBar.innerHTML = parts.join('');
      el.liveAnalysisBar.classList.remove('hidden');
    } else {
      el.liveAnalysisBar.classList.add('hidden');
    }
  }

  function updateGuardianMiniCard() {
    if (!state.weekdayId) {
      el.guardianMiniCard.classList.add('hidden');
      return;
    }
    const w = NS.WEEKDAY_MAP[state.weekdayId];
    if (!w) return;
    el.guardianMiniCard.innerHTML = `
      <div class="guardian-mini-icon">${w.svgIcon}</div>
      <div class="guardian-mini-info">
        <h4>${w.zhName} · ${w.animalZh}（<span class="mm-inline">${w.animalMm}</span>）</h4>
        <p>專屬字母：<strong class="mm-inline">${w.lettersDisplay}</strong>（${w.romLetters}）<br/>${w.trait}</p>
      </div>
    `;
    el.guardianMiniCard.classList.remove('hidden');
  }

  function setWeekday(weekdayId, fromDate = false) {
    state.weekdayId = weekdayId || '';
    if (!fromDate) {
      el.birthdayInput.value = '';
      el.clearDateBtn.classList.add('hidden');
      el.wedHalfBox.classList.add('hidden');
      state.birthday = '';
    }
    renderWeekdayButtons();
    updateGuardianMiniCard();
  }

  function handleBirthdayChange() {
    const val = el.birthdayInput.value;
    state.birthday = val;
    el.clearDateBtn.classList.toggle('hidden', !val);

    if (!val) {
      el.wedHalfBox.classList.add('hidden');
      setWeekday('', true);
      return;
    }

    const parts = val.split('-').map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    const isWed = d.getDay() === 3;
    el.wedHalfBox.classList.toggle('hidden', !isWed);

    const w = NS.getWeekdayFromDate(val, state.wedHalf);
    if (w) {
      setWeekday(w.id, true);
    }
  }

  // ==================== 生成與渲染提案 ====================
  function runGeneration({ resetPage = true, recordHistory = true } = {}) {
    showAlert('');

    if (state.mode === 'phonetic' && !state.name && !state.customPron) {
      showAlert('請先輸入你的中文或英文名字（或切換為「寓意氣質／星期本命」模式）。');
      el.nameInput.focus();
      return;
    }

    if (state.mode === 'meaning' && state.selectedThemes.length === 0) {
      showAlert('請至少選擇 1 個你想保留的寓意氣質。');
      return;
    }

    if (state.mode === 'weekday' && !state.weekdayId) {
      showAlert('請先在步驟 02 選擇出生日期或點選一個緬甸出生星期（နေ့နံ）。');
      return;
    }

    if (resetPage) state.page = 0;

    const result = NS.generateProposals({
      name: state.name,
      customPron: state.customPron,
      mode: state.mode,
      weekdayId: state.weekdayId,
      selectedThemes: state.selectedThemes,
      genderPref: state.genderPref,
      lengthPref: state.lengthPref,
      page: state.page
    });

    state.lastResult = result;

    // 為每個新提案設定預設敬稱（保留原名為主，讓使用者自由體驗切換，或無敬稱更直覺）
    result.proposals.forEach((p) => {
      if (!state.cardHonorifics[p.key]) {
        state.cardHonorifics[p.key] = 'none';
      }
    });

    renderResults(result);

    // 寫入最近紀錄（取第 1 個最佳提案作為本輪紀錄，避免洗版）
    if (recordHistory && result.proposals.length > 0) {
      addHistoryItem(result.proposals[0]);
    }
  }

  function renderResults(result) {
    NS.stopSpeaking();

    el.emptyState.classList.add('hidden');
    el.resultsContainer.classList.remove('hidden');

    const titlePrefix = state.name ? `為「${state.name}」整理的緬文名字靈感` : '為你整理的緬文名字靈感';
    el.resultsHeading.textContent = titlePrefix;

    if (result.weekdayInfo) {
      const w = result.weekdayInfo;
      el.resultGuardianBanner.innerHTML = `
        <div class="rgb-icon">${w.svgIcon}</div>
        <div class="rgb-content">
          <h3>${w.zhName}（<span class="mm-inline">${w.mmName}</span>）· 守護獸：${w.animalZh}</h3>
          <p>${result.strictWeekday
            ? `以下提案的首字皆符合你選擇的傳統字母群 <strong class="mm-inline">${w.lettersDisplay}</strong>。`
            : `已將出生星期的傳統字母群 <strong class="mm-inline">${w.lettersDisplay}</strong> 作為排序偏好，不限制其他取名模式。`} ${w.blessing}</p>
        </div>
      `;
      el.resultGuardianBanner.classList.remove('hidden');
    } else {
      el.resultGuardianBanner.classList.add('hidden');
    }

    el.proposalList.innerHTML = result.proposals
      .map((p, idx) => buildProposalCardHtml(p, idx))
      .join('');
  }

  function buildProposalCardHtml(p, idx) {
    const honId = state.cardHonorifics[p.key] || 'none';
    const hon = getHonorificObj(honId);
    const isFav = state.favorites.some((f) => f.key === p.key);

    const fullRom = (hon.rom ? `${hon.rom} ` : '') + p.rom;
    const fullPron = (hon.zhPron ? `${hon.zhPron} · ` : '') + p.pronSequence;
    const honMmSpan = hon.mm ? `<span class="proposal-mm-honorific">${hon.mm}</span>` : '';
    const weekdayBadge = p.weekdayInfo
      ? `${p.weekdayInfo.shortZh} · ${p.weekdayInfo.animalShort}（<span class="mm-inline">${p.morphemes[0].mm[0]}</span>）`
      : '未分類的星期首字';
    const syllableBadge = `<span class="p-badge p-badge-syllables">${p.syllables} 音節</span>`;
    const evidenceBadge = p.corpusRecord
      ? `<a class="p-badge p-badge-source" href="${escapeHtml(p.corpusRecord.sourceUrl)}" target="_blank" rel="noopener" title="開啟來源語料頁">語料記錄 · ${p.corpusRecord.count} 筆</a>`
      : '<span class="p-badge p-badge-generated" title="依詞素與搭配規則產生，完整姓名未在此語料中核實">詞素生成 · 待確認</span>';

    // 依性別排序較相關的敬稱選項（全部保留方便學習）
    const honorificButtons = NS.HONORIFICS.map((h) => `
      <button type="button" class="hon-pill ${h.id === hon.id ? 'active' : ''}" data-card-key="${p.key}" data-hon-id="${h.id}">
        ${escapeHtml(h.zhLabel)}
      </button>
    `).join('');

    const tilesHtml = p.morphemes
      .map(
        (m, mIdx) => `
        <div class="morpheme-tile" data-tile-card="${p.key}" data-tile-idx="${mIdx}">
          <div class="mt-head">
            <span class="mt-mm">${m.mm}</span>
            <span class="mt-rom">${escapeHtml(m.rom)}</span>
          </div>
          <div class="mt-pron">音近：${escapeHtml(m.zhPron)}</div>
          <div class="mt-meaning">${escapeHtml(m.meaning)}</div>
          <div class="mt-detail">${escapeHtml(m.detail)}</div>
        </div>
      `
      )
      .join('');

    return `
      <article class="proposal-card" data-proposal-key="${p.key}">
        <div class="proposal-hero">
          <div class="proposal-top-meta">
            <div class="proposal-badges">
              <span class="p-badge p-badge-gold">提案 0${idx + 1} · ${genderLabel(p.gender)}</span>
              <span class="p-badge p-badge-soft">${weekdayBadge}</span>
              ${syllableBadge}
              ${evidenceBadge}
            </div>
            <button type="button" class="fav-toggle-btn ${isFav ? 'is-fav' : ''}" data-action="fav" data-key="${p.key}" aria-pressed="${isFav}">
              <span aria-hidden="true">${isFav ? '♥' : '♡'}</span>
              <span>${isFav ? '已收藏' : '收藏'}</span>
            </button>
          </div>

          <h3 class="proposal-mm-name">${honMmSpan}<span>${p.mm}</span></h3>

          <div class="proposal-rom-row">
            <span class="proposal-rom">${escapeHtml(fullRom)}</span>
            <span class="proposal-pron">依序念：${escapeHtml(fullPron)}</span>
            <span class="proposal-ipa">/${escapeHtml(p.ipa)}/</span>
          </div>
        </div>

        <div class="proposal-body">
          <div class="honorific-bar">
            <div class="honorific-top">
              <span class="honorific-title">敬稱切換體驗（體驗緬甸日常稱呼禮儀）</span>
            </div>
            <div class="honorific-pills">${honorificButtons}</div>
            <p class="honorific-usage">${escapeHtml(hon.usage)}</p>
          </div>

          <div class="proposal-vibe-box">
            <p class="proposal-vibe">「${escapeHtml(p.vibeNote)}」</p>
            <p class="proposal-reason">${escapeHtml(p.matchReason)}</p>
          </div>

          <div>
            <div class="breakdown-label">逐 字 拆 解 與 文 化 意 涵</div>
            <div class="breakdown-grid">${tilesHtml}</div>
          </div>

          <div class="proposal-actions">
            <button type="button" class="card-action-btn" data-action="speak" data-key="${p.key}">
              <span aria-hidden="true">🔊</span> 朗讀發音
            </button>
            <button type="button" class="card-action-btn" data-action="speak-slow" data-key="${p.key}">
              <span aria-hidden="true">🐢</span> 慢速逐字
            </button>
            <button type="button" class="card-action-btn" data-action="copy" data-key="${p.key}">
              <span aria-hidden="true">📋</span> 複製名字
            </button>
            <button type="button" class="card-action-btn btn-share-highlight" data-action="share" data-key="${p.key}">
              <span aria-hidden="true">🎴</span> 匯出精美名片
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function findProposalByKey(key) {
    if (state.lastResult) {
      const found = state.lastResult.proposals.find((p) => p.key === key);
      if (found) return found;
    }
    const fav = state.favorites.find((f) => f.key === key);
    if (fav) return fav.proposal;
    const hist = state.history.find((h) => h.key === key);
    if (hist) return hist.proposal;
    return null;
  }

  // ==================== 收藏與紀錄邏輯 ====================
  function makeSnapshot(proposal, honId) {
    return {
      key: proposal.key,
      honorificId: honId || state.cardHonorifics[proposal.key] || 'none',
      inputName: state.name || '',
      savedAt: Date.now(),
      proposal
    };
  }

  function toggleFavorite(key) {
    const idx = state.favorites.findIndex((f) => f.key === key);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      saveStorage();
      showToast('已從收藏夾移除');
    } else {
      const p = findProposalByKey(key);
      if (!p) return;
      state.favorites.unshift(makeSnapshot(p));
      saveStorage();
      showToast(`已收藏「${p.rom}」至我的收藏夾`);
    }
    if (state.lastResult) renderResults(state.lastResult);
    if (!el.collectionDrawer.classList.contains('hidden')) renderDrawer();
  }

  function addHistoryItem(proposal) {
    const snap = makeSnapshot(proposal, state.cardHonorifics[proposal.key] || 'none');
    state.history = state.history.filter((h) => h.key !== proposal.key);
    state.history.unshift(snap);
    if (state.history.length > 15) state.history = state.history.slice(0, 15);
    saveStorage();
  }

  function renderDrawer() {
    const list = state.drawerTab === 'favorites' ? state.favorites : state.history;
    if (!list.length) {
      el.drawerContent.innerHTML = `
        <div class="drawer-empty">
          ${state.drawerTab === 'favorites'
            ? '目前還沒有收藏的緬文名字。<br/>在提案卡片右上角點擊「♡ 收藏」即可保存比較！'
            : '還沒有生成紀錄，先來試試產生你的第一個緬文名字吧！'}
        </div>
      `;
      return;
    }

    el.drawerContent.innerHTML = list
      .map((item) => {
        const p = item.proposal;
        const hon = getHonorificObj(item.honorificId);
        const fullMm = (hon.mm ? `${hon.mm} ` : '') + p.mm;
        const fullRom = (hon.rom ? `${hon.rom} ` : '') + p.rom;
        const origin = item.inputName ? `源自「${escapeHtml(item.inputName)}」 · ` : '';

        return `
          <div class="saved-item">
            <div class="saved-top">
              <div>
                <div class="saved-mm">${fullMm}</div>
                <div class="saved-rom">${escapeHtml(fullRom)}</div>
              </div>
              <span class="p-badge" style="background:var(--gold-100);color:var(--gold-500);">${p.weekdayInfo ? `${p.weekdayInfo.shortZh} · ${p.weekdayInfo.animalShort}` : '未分類的星期首字'}</span>
            </div>
            <div class="saved-meta">${origin}${escapeHtml(p.vibeNote)}</div>
            <div class="saved-actions">
              <button type="button" data-saved-action="speak" data-saved-key="${p.key}" data-saved-hon="${hon.id}">🔊 朗讀</button>
              <button type="button" data-saved-action="share" data-saved-key="${p.key}" data-saved-hon="${hon.id}" data-saved-input="${escapeHtml(item.inputName)}">🎴 名片圖卡</button>
              <button type="button" data-saved-action="copy" data-saved-key="${p.key}" data-saved-hon="${hon.id}">📋 複製</button>
              <button type="button" data-saved-action="remove" data-saved-key="${p.key}">✕ 移除</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // ==================== 分享圖卡 Modal ====================
  async function openShareModal(proposal, honId, inputName) {
    state.shareTarget = {
      proposal,
      honorific: getHonorificObj(honId || 'none'),
      inputName: inputName !== undefined ? inputName : state.name
    };
    el.shareModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    await refreshShareCanvas();
  }

  function closeShareModal() {
    el.shareModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  async function refreshShareCanvas() {
    if (!state.shareTarget) return;
    await NS.renderShareCard(el.shareCanvas, {
      proposal: state.shareTarget.proposal,
      honorific: state.shareTarget.honorific,
      inputName: state.shareTarget.inputName,
      theme: state.shareTheme,
      ratio: state.shareRatio
    });
  }

  // ==================== 語音播放與高亮 ====================
  function playProposalSpeech(proposal, honId, slow) {
    const hon = getHonorificObj(honId || 'none');
    const clearHighlights = () => {
      document.querySelectorAll('.morpheme-tile.speaking').forEach((n) => n.classList.remove('speaking'));
    };
    clearHighlights();

    const modeHint = NS.hasNaraAudio()
      ? `Nara AI 緬語語音（${(NS.getAvailableVoices().find((v) => v.id === NS.getVoice()) || {}).label || ''}）`
      : '瀏覽器內建語音（Nara 音檔未載入）';
    showToast(slow ? `逐字慢速朗讀中 · ${modeHint}` : `朗讀中 · ${modeHint}`, 2200);

    NS.speakProposal({
      proposal,
      honorific: hon,
      slow,
      onSegmentStart(idx) {
        clearHighlights();
        if (idx !== null && idx >= 0) {
          const tile = document.querySelector(`.morpheme-tile[data-tile-card="${proposal.key}"][data-tile-idx="${idx}"]`);
          if (tile) tile.classList.add('speaking');
        }
      },
      onEnd() {
        clearHighlights();
      },
      onError(msg) {
        clearHighlights();
        showToast(msg, 3200);
      }
    });
  }

  // ==================== 事件綁定 ====================
  function bindEvents() {
    el.appearanceButtons.forEach((button) => {
      button.addEventListener('click', () => setAppearanceMode(button.dataset.appearance));
    });
    el.paletteButtons.forEach((button) => {
      button.addEventListener('click', () => setColorPalette(button.dataset.palette));
    });

    // 姓名輸入與清除
    el.nameInput.addEventListener('input', updateLiveAnalysis);
    el.customPronInput.addEventListener('input', updateLiveAnalysis);

    el.clearNameBtn.addEventListener('click', () => {
      el.nameInput.value = '';
      state.themesTouchedManually = false;
      updateLiveAnalysis();
      el.nameInput.focus();
    });

    // 快速範例按鈕
    document.querySelectorAll('.chip-sample').forEach((btn) => {
      btn.addEventListener('click', () => {
        el.nameInput.value = btn.dataset.sample;
        el.customPronInput.value = '';
        state.themesTouchedManually = false;
        updateLiveAnalysis();
        runGeneration({ resetPage: true });
      });
    });

    // 生日與週三上下午
    el.birthdayInput.addEventListener('change', handleBirthdayChange);
    el.clearDateBtn.addEventListener('click', () => setWeekday('', false));

    el.wedHalfBox.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-wed-half]');
      if (!btn) return;
      state.wedHalf = btn.dataset.wedHalf;
      el.wedHalfBox.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
      handleBirthdayChange();
    });

    // 星期膠囊點選
    el.weekdayGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-weekday]');
      if (!btn) return;
      setWeekday(btn.dataset.weekday, false);
    });

    // 文化區 8 大守護星卡片點選 -> 套用並捲回生成器
    el.cultureWeekdayCards.addEventListener('click', (e) => {
      const card = e.target.closest('[data-apply-weekday]');
      if (!card) return;
      const wid = card.dataset.applyWeekday;
      setWeekday(wid, false);
      if (!state.name) {
        setMode('weekday');
      }
      window.scrollTo({ top: 120, behavior: 'smooth' });
      runGeneration({ resetPage: true });
      showToast(`已套用「${NS.WEEKDAY_MAP[wid].zhName}・${NS.WEEKDAY_MAP[wid].animalShort}」字母取名！`);
    });

    // 命名模式切換
    el.modeCards.forEach((card) => {
      card.addEventListener('click', () => {
        setMode(card.dataset.mode);
      });
    });

    // 寓意標籤點選（最多 2 項）
    el.themeChips.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-theme]');
      if (!btn) return;
      state.themesTouchedManually = true;
      el.themeAutoHint.textContent = '';
      const tid = btn.dataset.theme;
      const idx = state.selectedThemes.indexOf(tid);
      if (idx >= 0) {
        state.selectedThemes.splice(idx, 1);
      } else {
        if (state.selectedThemes.length >= 2) {
          state.selectedThemes.shift();
        }
        state.selectedThemes.push(tid);
      }
      renderThemeChips();
    });

    // 性別風格與音節長度
    el.genderPills.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gender]');
      if (!btn) return;
      state.genderPref = btn.dataset.gender;
      el.genderPills.querySelectorAll('.pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
    });

    el.lengthPills.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-length]');
      if (!btn) return;
      state.lengthPref = btn.dataset.length;
      el.lengthPills.querySelectorAll('.pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
    });

    // 表單提交
    el.form.addEventListener('submit', (e) => {
      e.preventDefault();
      runGeneration({ resetPage: true });
      if (window.innerWidth <= 980 && state.lastResult) {
        el.resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    // 再換一組 / 重新輸入
    el.shuffleBtn.addEventListener('click', () => {
      state.page += 1;
      runGeneration({ resetPage: false, recordHistory: false });
      showToast('已為你換上一組新的緬文名字靈感！');
    });

    el.resetBtn.addEventListener('click', () => {
      NS.stopSpeaking();
      el.nameInput.value = '';
      el.customPronInput.value = '';
      state.themesTouchedManually = false;
      state.selectedThemes = [];
      setWeekday('', false);
      renderThemeChips();
      updateLiveAnalysis();
      state.lastResult = null;
      el.resultsContainer.classList.add('hidden');
      el.emptyState.classList.remove('hidden');
      showAlert('');
      el.nameInput.focus();
    });

    // 提案卡片內的動態事件委派（敬稱、收藏、朗讀、複製、名片匯出）
    el.proposalList.addEventListener('click', async (e) => {
      // 1. 敬稱切換
      const honBtn = e.target.closest('[data-hon-id]');
      if (honBtn) {
        const key = honBtn.dataset.cardKey;
        const honId = honBtn.dataset.honId;
        state.cardHonorifics[key] = honId;
        if (state.lastResult) renderResults(state.lastResult);
        return;
      }

      // 2. 其他卡片操作
      const actBtn = e.target.closest('[data-action]');
      if (!actBtn) return;
      const action = actBtn.dataset.action;
      const key = actBtn.dataset.key;
      const p = findProposalByKey(key);
      if (!p) return;
      const honId = state.cardHonorifics[key] || 'none';
      const hon = getHonorificObj(honId);

      if (action === 'fav') {
        toggleFavorite(key);
      } else if (action === 'speak') {
        playProposalSpeech(p, honId, false);
      } else if (action === 'speak-slow') {
        playProposalSpeech(p, honId, true);
      } else if (action === 'copy') {
        const fullMm = (hon.mm ? `${hon.mm} ` : '') + p.mm;
        const fullRom = (hon.rom ? `${hon.rom} ` : '') + p.rom;
        const ok = await copyText(`${fullMm} (${fullRom})`);
        if (ok) {
          actBtn.innerHTML = '<span aria-hidden="true">✓</span> 已複製';
          actBtn.classList.add('is-active');
          showToast(`已複製：${fullMm} (${fullRom})`);
          setTimeout(() => {
            actBtn.innerHTML = '<span aria-hidden="true">📋</span> 複製名字';
            actBtn.classList.remove('is-active');
          }, 1800);
        }
      } else if (action === 'share') {
        openShareModal(p, honId, state.name);
      }
    });

    // Share Modal 控制
    el.closeShareModalBtn.addEventListener('click', closeShareModal);
    el.shareModal.addEventListener('click', (e) => {
      if (e.target === el.shareModal) closeShareModal();
    });

    el.cardThemePills.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-card-theme]');
      if (!btn) return;
      state.shareTheme = btn.dataset.cardTheme;
      el.cardThemePills.querySelectorAll('.pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
      refreshShareCanvas();
    });

    el.cardRatioPills.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-card-ratio]');
      if (!btn) return;
      state.shareRatio = btn.dataset.cardRatio;
      el.cardRatioPills.querySelectorAll('.pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
      refreshShareCanvas();
    });

    el.downloadPngBtn.addEventListener('click', () => {
      if (!state.shareTarget) return;
      const slug = state.shareTarget.proposal.rom.replace(/\s+/g, '-');
      NS.downloadCanvasPng(el.shareCanvas, `myanmar-name-${slug}.png`);
      showToast('高畫質 PNG 名片已開始下載！');
    });

    el.copyCardTextBtn.addEventListener('click', async () => {
      if (!state.shareTarget) return;
      const { proposal: p, honorific: hon } = state.shareTarget;
      const fullMm = (hon.mm ? `${hon.mm} ` : '') + p.mm;
      const fullRom = (hon.rom ? `${hon.rom} ` : '') + p.rom;
      const breakdown = p.morphemes.map((m) => `${m.mm}(${m.rom}：${m.meaning})`).join(' + ');
      const weekdayNote = p.weekdayInfo ? `${p.weekdayInfo.zhName}・${p.weekdayInfo.animalShort}` : '未套用星期字母';
      const dataNote = p.corpusRecord ? `語料中記錄 ${p.corpusRecord.count} 筆` : '依詞素生成，尚未核實為語料中的完整姓名';
      const shareText = `緬文名字靈感：${fullMm}（${fullRom}）✨\n星期字母參考：${weekdayNote}\n資料標記：${dataNote}\n字義拆解：${breakdown}\n寓意：「${p.vibeNote}」\n#緬文名字 #認識緬甸`;
      const ok = await copyText(shareText);
      if (ok) showToast('已複製社群分享文案，直接貼上留言區吧！');
    });

    // Drawer 收藏與紀錄控制
    el.openDrawerBtn.addEventListener('click', () => {
      el.collectionDrawer.classList.remove('hidden');
      renderDrawer();
    });
    el.closeDrawerBtn.addEventListener('click', () => {
      el.collectionDrawer.classList.add('hidden');
    });
    el.collectionDrawer.addEventListener('click', (e) => {
      if (e.target === el.collectionDrawer) el.collectionDrawer.classList.add('hidden');
    });

    document.querySelectorAll('[data-drawer-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.drawerTab = tab.dataset.drawerTab;
        document.querySelectorAll('[data-drawer-tab]').forEach((t) => {
          const isAct = t === tab;
          t.classList.toggle('active', isAct);
          t.setAttribute('aria-selected', String(isAct));
        });
        renderDrawer();
      });
    });

    el.clearDrawerTabBtn.addEventListener('click', () => {
      if (state.drawerTab === 'favorites') {
        state.favorites = [];
      } else {
        state.history = [];
      }
      saveStorage();
      renderDrawer();
      if (state.lastResult) renderResults(state.lastResult);
      showToast(state.drawerTab === 'favorites' ? '已清空收藏夾' : '已清空最近紀錄');
    });

    el.drawerContent.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-saved-action]');
      if (!btn) return;
      const act = btn.dataset.savedAction;
      const key = btn.dataset.savedKey;
      const honId = btn.dataset.savedHon || 'none';
      const p = findProposalByKey(key);

      if (act === 'remove') {
        if (state.drawerTab === 'favorites') {
          state.favorites = state.favorites.filter((f) => f.key !== key);
        } else {
          state.history = state.history.filter((h) => h.key !== key);
        }
        saveStorage();
        renderDrawer();
        if (state.lastResult) renderResults(state.lastResult);
        return;
      }

      if (!p) return;
      const hon = getHonorificObj(honId);
      if (act === 'speak') {
        playProposalSpeech(p, honId, false);
      } else if (act === 'share') {
        el.collectionDrawer.classList.add('hidden');
        openShareModal(p, honId, btn.dataset.savedInput || '');
      } else if (act === 'copy') {
        const fullMm = (hon.mm ? `${hon.mm} ` : '') + p.mm;
        const fullRom = (hon.rom ? `${hon.rom} ` : '') + p.rom;
        const ok = await copyText(`${fullMm} (${fullRom})`);
        if (ok) showToast(`已複製：${fullMm} (${fullRom})`);
      }
    });

    // ESC 鍵關閉彈窗
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeShareModal();
        el.collectionDrawer.classList.add('hidden');
      }
    });
  }

  function setMode(mode) {
    state.mode = mode;
    el.modeCards.forEach((c) => {
      const active = c.dataset.mode === mode;
      c.classList.toggle('active', active);
      const radio = c.querySelector('input[type="radio"]');
      if (radio) radio.checked = active;
    });
    el.themePickerBox.classList.toggle('hidden', mode !== 'meaning');
    showAlert('');
  }

  // ==================== 發音聲音選擇（Nara Mini v1） ====================
  async function initVoicePicker() {
    const box = document.getElementById('voicePicker');
    if (!box) return;
    await NS.loadVoiceManifest();
    const voices = NS.getAvailableVoices();
    if (!voices.length) {
      box.classList.add('hidden');
      return;
    }
    const render = () => {
      box.querySelector('.voice-pills').innerHTML = voices
        .map((v) => `<button type="button" class="pill-btn ${v.id === NS.getVoice() ? 'active' : ''}" data-voice="${v.id}">${v.label}<small>・${v.zh}</small></button>`)
        .join('');
    };
    render();
    box.classList.remove('hidden');
    box.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-voice]');
      if (!btn) return;
      NS.setVoice(btn.dataset.voice);
      render();
      // 試聽：用目前第一個提案播放
      if (state.lastResult && state.lastResult.proposals[0]) {
        const p = state.lastResult.proposals[0];
        playProposalSpeech(p, state.cardHonorifics[p.key] || 'none', false);
      }
    });
  }

  // ==================== 啟動 ====================
  function init() {
    cacheDom();
    loadAppearanceMode();
    loadColorPalette();
    loadStorage();
    renderWeekdayButtons();
    renderThemeChips();
    renderCultureWeekdays();
    bindEvents();
    initVoicePicker();
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
