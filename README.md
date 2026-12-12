# 金玉緬名館｜Myanmar Name Studio

一款純前端、零後端依賴的**緬文名字探索工具**。目前主要參考 Bamar／緬語姓名習慣，並把姓名語料中記錄過的完整名字與依常見詞素搭配生成的靈感提案分開標示。緬甸不同族群的命名方式不完全相同；星期字母也是可選的傳統偏好，不是每個家庭都採用。

## 核心特色

- **出生星期字母偏好**：輸入生日可對應傳統星期字母群與守護獸；只有選「星期本命」模式時才嚴格篩選，音韻／寓意模式則只作排序參考。
- **姓名語料與詞素庫**：目前包含 125 個詞素與 156 組有來源的姓名語料記錄；舊有人工整理的組合會標示為生成建議，不稱作已核實的真人姓名。
- **長度選擇**：自動推薦或指定 1～4 音節；超出語料直接記錄的組合會標示為詞素生成，正式使用前建議請熟悉緬語的人確認。
- **逐字拆解與文化意涵**：清楚展示每個緬文字的拉丁拼音、發音提示、字義與背景意涵。
- **敬稱互動切換**：即時體驗緬甸日常稱呼禮儀（`မောင် Maung`、`ကို Ko`、`ဦး U`、`မ Ma`、`ဒေါ် Daw`）。
- **標準與慢速逐字語音朗讀**：優先使用裝置緬語語音，並提供精調音節模擬拼讀與同步高亮提示。
- **一鍵匯出高質感 PNG 名片圖卡**：內建「翡翠御金／象牙暖玉」雙配色與「IG 貼文 4:5／IG 限動 9:16」雙尺寸，一鍵下載高解析度 1080px 圖片或複製社群分享文案。
- **收藏夾與最近紀錄**：透過 `localStorage` 本機保存，方便比較多個喜歡的名字。

## 使用與部署方式

- **本機體驗**：請用靜態伺服器開啟（語音音檔需透過 http 載入），例如 `npx serve .` 或 `py -m http.server`。
- **免費上線部署**：將整個資料夾直接推送至 **GitHub Pages**、**Cloudflare Pages**、**Netlify** 或 **Vercel** 即可零成本上線（`tools/.venv` 與 `tools/nara-mini-v1` 模型不需上傳，已列入 `.gitignore`）。

## 緬語發音：Nara Mini v1

發音使用 Yee Nyunn／Nara 團隊開源的 **Nara Mini v1**（Kokoro-based Burmese and English speech model），提供 4 種聲音：Thazin、Shoon（女聲）、Ko Banyar、Htet Myat（男聲）。

> Uses Nara Mini v1 by Nara contributors, a Kokoro-based Burmese and English speech model.
> https://naraaudio.app — https://huggingface.co/YeeNyunn/nara-mini-v1
> Licensed under Apache 2.0; see the accompanying `audio/LICENSE` and `audio/NOTICE`.

由於每個聲音的模型約 190 MB，本站不在瀏覽器即時推論，而是**離線預先合成**詞庫中每個緬文詞素與敬稱的發音（`audio/<voice>/*.wav`），播放時以 Web Audio 串接。若新增或修改詞庫，請重新產生音檔：

```powershell
cd tools
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install huggingface_hub numpy onnxruntime
.\.venv\Scripts\python.exe -c "from huggingface_hub import snapshot_download; snapshot_download('YeeNyunn/nara-mini-v1', local_dir='nara-mini-v1', allow_patterns=['frontend/*','onnx/*','*.py','*.json','LICENSE','NOTICE'])"
node export_lexicon.js
$env:PYTHONIOENCODING="utf-8"; .\.venv\Scripts\python.exe generate_audio.py
```
