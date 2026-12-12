/**
 * 高質感緬文專屬名片／文化護照圖卡渲染器（純 HTML5 Canvas，支援高解析度 PNG 下載）
 * 支援兩種典雅配色：翡翠御金（jade）與 象牙暖玉（ivory）
 * 支援兩種社群尺寸：IG 貼文 4:5 (1080x1350) 與 IG 限動 9:16 (1080x1920)
 */
(function (global) {
  const NS = (global.MyanmarNameStudio = global.MyanmarNameStudio || {});

  const PALETTES = {
    jade: {
      bgTop: '#0B2B23',
      bgMid: '#103B31',
      bgBottom: '#071E18',
      glow: 'rgba(218, 179, 102, 0.14)',
      frameOuter: '#D4AF6A',
      frameInner: 'rgba(212, 175, 106, 0.42)',
      gold: '#E7C785',
      goldSoft: '#C9A45E',
      textMain: '#FBF7EE',
      textMuted: 'rgba(244, 237, 222, 0.72)',
      pillBg: 'rgba(255, 250, 238, 0.08)',
      pillBorder: 'rgba(231, 199, 133, 0.34)',
      cardBg: 'rgba(255, 252, 244, 0.06)',
      cardBorder: 'rgba(231, 199, 133, 0.25)',
      divider: 'rgba(231, 199, 133, 0.28)'
    },
    ivory: {
      bgTop: '#FAF6EC',
      bgMid: '#F4EDE0',
      bgBottom: '#ECE2CE',
      glow: 'rgba(18, 72, 58, 0.06)',
      frameOuter: '#B88D44',
      frameInner: 'rgba(184, 141, 68, 0.36)',
      gold: '#9E732D',
      goldSoft: '#7D5B22',
      textMain: '#123129',
      textMuted: '#4C635C',
      pillBg: 'rgba(16, 59, 49, 0.07)',
      pillBorder: 'rgba(16, 59, 49, 0.22)',
      cardBg: 'rgba(255, 253, 248, 0.82)',
      cardBorder: 'rgba(184, 141, 68, 0.35)',
      divider: 'rgba(184, 141, 68, 0.32)'
    }
  };

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /**
   * 繪製細緻的四角緬式幾何花紋裝飾
   */
  function drawCornerOrnament(ctx, x, y, flipX, flipY, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flipX, flipY);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, 44);
    ctx.lineTo(0, 12);
    ctx.quadraticCurveTo(0, 0, 12, 0);
    ctx.lineTo(44, 0);
    ctx.stroke();

    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(10, 32);
    ctx.lineTo(10, 14);
    ctx.quadraticCurveTo(10, 10, 14, 10);
    ctx.lineTo(32, 10);
    ctx.stroke();

    // 小菱形點綴
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(22, 17);
    ctx.lineTo(27, 22);
    ctx.lineTo(22, 27);
    ctx.lineTo(17, 22);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /**
   * 繪製菱形分隔線
   */
  function drawOrnamentalDivider(ctx, cx, y, halfWidth, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(cx - halfWidth, y);
    ctx.lineTo(cx - 18, y);
    ctx.moveTo(cx + 18, y);
    ctx.lineTo(cx + halfWidth, y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx, y - 6);
    ctx.lineTo(cx + 7, y);
    ctx.lineTo(cx, y + 6);
    ctx.lineTo(cx - 7, y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /**
   * 自動換行文字繪製
   */
  function drawWrappedText(ctx, text, cx, startY, maxWidth, lineHeight) {
    const chars = Array.from(text);
    let line = '';
    const lines = [];
    for (const ch of chars) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = ch;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);

    lines.forEach((l, idx) => {
      ctx.fillText(l, cx, startY + idx * lineHeight);
    });
    return startY + lines.length * lineHeight;
  }

  /**
   * 將提案渲染至指定 Canvas
   */
  async function renderShareCard(canvas, { proposal, honorific, inputName, theme = 'jade', ratio = '4:5' }) {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch (e) {
        // ignore
      }
    }

    const W = 1080;
    const H = ratio === '9:16' ? 1920 : 1350;
    canvas.width = W;
    canvas.height = H;

    const ctx = canvas.getContext('2d');
    const p = PALETTES[theme] || PALETTES.jade;
    const isTall = ratio === '9:16';

    // 1. 背景漸層
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, p.bgTop);
    bgGrad.addColorStop(0.5, p.bgMid);
    bgGrad.addColorStop(1, p.bgBottom);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. 柔光光暈
    const radGrad = ctx.createRadialGradient(W * 0.5, H * 0.34, 40, W * 0.5, H * 0.34, W * 0.65);
    radGrad.addColorStop(0, p.glow);
    radGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = radGrad;
    ctx.fillRect(0, 0, W, H);

    // 3. 雙層外框與四角飾紋
    const pad = 52;
    drawRoundedRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 24);
    ctx.strokeStyle = p.frameOuter;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    drawRoundedRect(ctx, pad + 14, pad + 14, W - (pad + 14) * 2, H - (pad + 14) * 2, 16);
    ctx.strokeStyle = p.frameInner;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    const ornOff = pad + 26;
    drawCornerOrnament(ctx, ornOff, ornOff, 1, 1, p.frameOuter);
    drawCornerOrnament(ctx, W - ornOff, ornOff, -1, 1, p.frameOuter);
    drawCornerOrnament(ctx, ornOff, H - ornOff, 1, -1, p.frameOuter);
    drawCornerOrnament(ctx, W - ornOff, H - ornOff, -1, -1, p.frameOuter);

    const cx = W / 2;
    let y = isTall ? 185 : 145;

    // 4. 頂部品牌標題
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = p.goldSoft;
    ctx.font = '600 24px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('M Y A N M A R   N A M E   S T U D I O', cx, y);

    y += 42;
    ctx.fillStyle = p.textMuted;
    ctx.font = '400 24px "Noto Sans TC", sans-serif';
    ctx.fillText('金 玉 緬 名 館  ·  專 屬 緬 文 名 片', cx, y);

    // 5. 出生星期與守護獸徽章膠囊
    const wInfo = proposal.weekdayInfo;
    y += isTall ? 88 : 66;
    const badgeText = `${wInfo.zhName} · ${wInfo.animalShort}（${wInfo.animalMm}） · 字母群 ${wInfo.lettersDisplay}`;
    ctx.font = '500 24px "Noto Sans TC", "Padauk", sans-serif';
    const badgeW = Math.min(W - 180, ctx.measureText(badgeText).width + 72);
    drawRoundedRect(ctx, cx - badgeW / 2, y - 28, badgeW, 56, 28);
    ctx.fillStyle = p.pillBg;
    ctx.fill();
    ctx.strokeStyle = p.pillBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = p.gold;
    ctx.fillText(badgeText, cx, y);

    // 6. 主角：緬文名字（自動調整字級確保單行完美呈現）
    const fullMm = (honorific && honorific.mm ? honorific.mm + ' ' : '') + proposal.mm;
    const fullRom = (honorific && honorific.rom ? honorific.rom + ' ' : '') + proposal.rom;

    y += isTall ? 185 : 145;
    let mmSize = 112;
    ctx.font = `700 ${mmSize}px "Padauk", "Noto Sans Myanmar", sans-serif`;
    while (ctx.measureText(fullMm).width > W - 190 && mmSize > 58) {
      mmSize -= 4;
      ctx.font = `700 ${mmSize}px "Padauk", "Noto Sans Myanmar", sans-serif`;
    }
    ctx.fillStyle = p.gold;
    ctx.fillText(fullMm, cx, y);

    // 英文拼音
    y += isTall ? 112 : 95;
    ctx.fillStyle = p.textMain;
    ctx.font = '600 46px "Cormorant Garamond", "Noto Serif TC", serif';
    ctx.fillText(fullRom, cx, y);

    // 發音提示與原名來源
    y += 56;
    const fullPron = (honorific && honorific.zhPron ? honorific.zhPron + ' · ' : '') + proposal.pronSequence;
    ctx.fillStyle = p.textMuted;
    ctx.font = '400 26px "Noto Sans TC", sans-serif';
    ctx.fillText(`讀音參考：${fullPron}`, cx, y);

    if (inputName && inputName.trim()) {
      y += 44;
      ctx.fillStyle = p.goldSoft;
      ctx.font = '500 24px "Noto Serif TC", serif';
      ctx.fillText(`為「${inputName.trim()}」量身推薦`, cx, y);
    }

    y += isTall ? 75 : 52;
    drawOrnamentalDivider(ctx, cx, y, 240, p.divider);

    // 7. 逐字拆解小卡區
    y += isTall ? 75 : 54;
    ctx.fillStyle = p.goldSoft;
    ctx.font = '500 22px "Noto Sans TC", sans-serif';
    ctx.fillText('逐 字 含 義 拆 解', cx, y);

    y += 42;
    const items = proposal.morphemes;
    const cardGap = 24;
    const totalAreaW = W - 180;
    const cardW = (totalAreaW - cardGap * (items.length - 1)) / items.length;
    const cardH = isTall ? 260 : 215;
    const startX = (W - totalAreaW) / 2;

    items.forEach((m, idx) => {
      const bx = startX + idx * (cardW + cardGap);
      drawRoundedRect(ctx, bx, y, cardW, cardH, 18);
      ctx.fillStyle = p.cardBg;
      ctx.fill();
      ctx.strokeStyle = p.cardBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const bcx = bx + cardW / 2;
      let by = y + (isTall ? 64 : 54);

      ctx.fillStyle = p.gold;
      ctx.font = '700 44px "Padauk", "Noto Sans Myanmar", sans-serif';
      ctx.fillText(m.mm, bcx, by);

      by += isTall ? 56 : 48;
      ctx.fillStyle = p.textMain;
      ctx.font = '600 24px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(m.rom, bcx, by);

      by += isTall ? 40 : 34;
      ctx.fillStyle = p.goldSoft;
      ctx.font = '500 22px "Noto Sans TC", sans-serif';
      ctx.fillText(m.meaning, bcx, by);

      by += isTall ? 38 : 34;
      ctx.fillStyle = p.textMuted;
      ctx.font = '400 20px "Noto Sans TC", sans-serif';
      ctx.fillText(`音近：${m.zhPron}`, bcx, by);
    });

    y += cardH + (isTall ? 88 : 58);

    // 8. 氣質總評與祝福語
    ctx.fillStyle = p.textMain;
    ctx.font = '500 30px "Noto Serif TC", serif';
    y = drawWrappedText(ctx, `「${proposal.vibeNote}」`, cx, y, W - 220, 46);

    y += isTall ? 32 : 18;
    ctx.fillStyle = p.textMuted;
    ctx.font = '400 24px "Noto Sans TC", sans-serif';
    drawWrappedText(ctx, wInfo.blessing, cx, y, W - 240, 38);

    // 9. 底部緬語問候與頁尾
    const footerY = H - pad - 62;
    ctx.fillStyle = p.gold;
    ctx.font = '600 30px "Padauk", "Noto Sans Myanmar", sans-serif';
    ctx.fillText('မင်္ဂလာပါ', cx, footerY - 36);

    ctx.fillStyle = p.textMuted;
    ctx.font = '400 20px "Noto Sans TC", sans-serif';
    ctx.fillText('依緬甸傳統 နေ့နံ 星期文化與真實詞庫生成 · 僅供文化體驗與取名靈感', cx, footerY + 6);
  }

  function downloadCanvasPng(canvas, filename) {
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  NS.renderShareCard = renderShareCard;
  NS.downloadCanvasPng = downloadCanvasPng;
})(window);
