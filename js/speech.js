/**
 * 緬文名字語音播放模組 — 採用 Nara Mini v1 真人感緬語 AI 語音
 *
 * 語音來源：Nara Mini v1 by Nara contributors（https://naraaudio.app）
 *   https://huggingface.co/YeeNyunn/nara-mini-v1 — Apache License 2.0
 *   本站以該模型離線預先合成每個緬文詞素與敬稱的發音（audio/<voice>/*.wav），
 *   播放時以 Web Audio 無縫串接，純靜態部署、免伺服器、免 API 費用。
 *
 * 若音檔載入失敗，會自動退回瀏覽器內建語音（Web Speech API）。
 */
(function (global) {
  const NS = (global.MyanmarNameStudio = global.MyanmarNameStudio || {});

  const AUDIO_BASE = 'audio';
  const VOICE_STORAGE_KEY = 'mms_voice_v1';

  // Nara Mini v1 的 4 種預設聲音
  const VOICES = [
    { id: 'thazin', label: 'Thazin', zh: '女聲・溫柔' },
    { id: 'shoon', label: 'Shoon', zh: '女聲・清亮' },
    { id: 'ko-banyar', label: 'Ko Banyar', zh: '男聲・沉穩' },
    { id: 'htet-myat', label: 'Htet Myat', zh: '男聲・年輕' }
  ];

  let manifest = null;
  let manifestPromise = null;
  let audioCtx = null;
  const bufferCache = new Map();
  let activeRunId = 0;
  let activeSources = [];
  let currentVoice = localStorage.getItem(VOICE_STORAGE_KEY) || 'thazin';

  function loadManifest() {
    if (manifestPromise) return manifestPromise;
    manifestPromise = fetch(`${AUDIO_BASE}/manifest.json`, { cache: 'force-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((m) => {
        manifest = m;
        if (manifest && manifest.voices && !manifest.voices.includes(currentVoice)) {
          currentVoice = manifest.voices[0];
        }
        return manifest;
      })
      .catch(() => null);
    return manifestPromise;
  }
  loadManifest();

  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  async function loadBuffer(voice, clipId) {
    const key = `${voice}/${clipId}`;
    if (bufferCache.has(key)) return bufferCache.get(key);
    const p = fetch(`${AUDIO_BASE}/${voice}/${clipId}.wav`)
      .then((r) => {
        if (!r.ok) throw new Error('missing clip ' + key);
        return r.arrayBuffer();
      })
      .then((ab) => getAudioCtx().decodeAudioData(ab));
    bufferCache.set(key, p);
    p.catch(() => bufferCache.delete(key));
    return p;
  }

  function stopSpeaking() {
    activeRunId++;
    activeSources.forEach((s) => {
      try { s.stop(); } catch (e) { /* ignore */ }
    });
    activeSources = [];
    if ('speechSynthesis' in global) global.speechSynthesis.cancel();
  }

  function hasNaraAudio() {
    return Boolean(manifest && manifest.voices && manifest.voices.length);
  }

  function buildSegments(proposal, honorific) {
    const segs = [];
    if (honorific && honorific.mm) segs.push({ idx: -1, clipId: 'h_' + honorific.id, mm: honorific.mm, rom: honorific.rom });
    proposal.morphemes.forEach((m, idx) => segs.push({ idx, clipId: 'm_' + m.id, mm: m.mm, rom: m.rom }));
    return segs;
  }

  /**
   * 以 Nara 語音播放。
   * 標準模式：詞素間 40ms 微重疊式串接，聽起來像一口氣念完整名字。
   * 慢速模式：每個字之間停頓 0.45 秒並同步高亮對應的拆解卡。
   */
  async function playWithNara({ segments, slow, onSegmentStart, onEnd, runId }) {
    const ctx = getAudioCtx();
    const buffers = await Promise.all(segments.map((s) => loadBuffer(currentVoice, s.clipId)));
    if (runId !== activeRunId) return;

    const gap = slow ? 0.45 : 0.02;
    let t = ctx.currentTime + 0.06;
    const timers = [];

    buffers.forEach((buf, i) => {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = slow ? 0.92 : 1.0;
      src.connect(ctx.destination);
      src.start(t);
      activeSources.push(src);
      const startDelay = (t - ctx.currentTime) * 1000;
      timers.push(setTimeout(() => {
        if (runId === activeRunId && onSegmentStart) onSegmentStart(segments[i].idx);
      }, Math.max(0, startDelay)));
      t += buf.duration / src.playbackRate.value + gap;
    });

    const total = (t - ctx.currentTime) * 1000;
    setTimeout(() => {
      if (runId !== activeRunId) return;
      activeSources = [];
      if (onSegmentStart) onSegmentStart(null);
      if (onEnd) onEnd({ mode: 'nara' });
    }, total);
  }

  /** 備援：瀏覽器內建語音 */
  function playWithBrowserTTS({ segments, slow, onSegmentStart, onEnd, onError, runId }) {
    if (!('speechSynthesis' in global)) {
      if (onError) onError('此瀏覽器暫不支援語音播放，請參考分段發音提示。');
      return;
    }
    const voices = global.speechSynthesis.getVoices() || [];
    const my = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('my'));
    const en = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    let i = 0;
    const list = slow ? segments : [{ idx: null, mm: segments.map((s) => s.mm).join(' '), rom: segments.map((s) => s.rom).join(' ') }];
    (function next() {
      if (runId !== activeRunId) return;
      if (i >= list.length) {
        if (onSegmentStart) onSegmentStart(null);
        if (onEnd) onEnd({ mode: 'browser' });
        return;
      }
      const seg = list[i++];
      if (seg.idx !== null && onSegmentStart) onSegmentStart(seg.idx);
      const u = new SpeechSynthesisUtterance(my ? seg.mm : seg.rom);
      if (my) { u.voice = my; u.lang = my.lang; } else if (en) { u.voice = en; u.lang = en.lang; }
      u.rate = slow ? 0.72 : 0.85;
      u.onend = u.onerror = () => setTimeout(next, slow ? 260 : 0);
      global.speechSynthesis.speak(u);
    })();
  }

  async function speakProposal({ proposal, honorific, slow = false, onSegmentStart, onEnd, onError }) {
    stopSpeaking();
    const runId = ++activeRunId;
    const segments = buildSegments(proposal, honorific);
    await loadManifest();
    if (runId !== activeRunId) return;

    if (hasNaraAudio() && getAudioCtx()) {
      try {
        await playWithNara({ segments, slow, onSegmentStart, onEnd, runId });
        return;
      } catch (e) {
        console.warn('Nara 音檔播放失敗，改用瀏覽器語音：', e);
      }
    }
    playWithBrowserTTS({ segments, slow, onSegmentStart, onEnd, onError, runId });
  }

  function setVoice(id) {
    currentVoice = id;
    localStorage.setItem(VOICE_STORAGE_KEY, id);
  }

  function getVoice() {
    return currentVoice;
  }

  function getAvailableVoices() {
    const ids = manifest && manifest.voices ? manifest.voices : [];
    return VOICES.filter((v) => ids.includes(v.id));
  }

  NS.speakProposal = speakProposal;
  NS.stopSpeaking = stopSpeaking;
  NS.hasNaraAudio = hasNaraAudio;
  NS.loadVoiceManifest = loadManifest;
  NS.setVoice = setVoice;
  NS.getVoice = getVoice;
  NS.getAvailableVoices = getAvailableVoices;
  // 舊介面相容
  NS.hasNativeBurmeseVoice = hasNaraAudio;
})(window);
