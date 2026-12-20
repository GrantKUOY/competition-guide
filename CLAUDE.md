# 資訊應用競賽備戰專案（安和國中）

## 專案目的
每年協助安和國中學生準備「臺中市資訊應用競賽」複賽：產出備賽網頁、模擬題、範例文件，並部署給學生瀏覽。
完整歷史紀錄見 `HISTORY.md`。

## 工作慣例
- 一律使用繁體中文（台灣用語）回覆與撰寫內容
- 偏好表格、步驟化、可直接執行的產出
- 所有 HTML 為單檔、無 build 流程，直接部署 GitHub Pages

## ⚠️ 個資規則（最重要）
本 repo 是 **Public**（GitHub Pages 需要），任何人都看得到。
- **絕對不可** commit 學生姓名、班級座號、競賽帳號密碼
- 學生名單與帳密放在 `private/`（已列入 `.gitignore`）或 Google Classroom
- 得獎作品圖片一律改名為 `work_01.jpg` 這類代號，不保留含學生姓名的原檔名
- 競賽作品本身也不得出現姓名、學校（簡章規定，違者不予評審）

## Repo 結構
```
competition-guide/
├── CLAUDE.md        ← 本檔（Claude Code 每次開工自動讀取）
├── HISTORY.md       ← 歷史紀錄與決策
├── index.html       ← 導覽首頁（四組卡片）
├── typing.html      ← 英打組
├── drawing.html     ← 電腦繪圖組（含得獎作品分析）
├── slides.html      ← 專題簡報組（SOP / 母片版面 / 評分 / 計畫）
├── scratch.html     ← Scratch 組
├── practice.html    ← 模擬練習題（簡報 / 繪圖 / Scratch 各 3 題）
├── rules.html       ← 校內初賽辦法（每年更新）
├── scratch-course/  ← Scratch 市賽自學營（講義在 lessons/*.md，課表在 app.js 的 STATIONS）
├── files/           ← 供下載的文件（檔名用英文，如 school_rules_116.docx）
├── images/          ← 圖片一律放這裡，HTML 用相對路徑 images/xxx.jpg
└── private/         ← 不上傳（.gitignore）
```

## 網址
- GitHub：https://github.com/GrantKUOY/competition-guide
- 首頁：https://grantkuoy.github.io/competition-guide/
- 各頁：在首頁網址後加 `typing.html`、`drawing.html`、`slides.html`、`scratch.html`、`practice.html`

## 技術注意事項（踩過的坑）
| 問題 | 解法 |
|---|---|
| HTML 圖片路徑寫成沙盒絕對路徑，上線後破圖 | 一律用相對路徑 `images/檔名`，檔名用英文 |
| HTML 上傳 Google Classroom / Drive 只顯示原始碼 | 改用 GitHub Pages 部署 |
| GitHub Pages 剛開啟時只顯示 repo 名稱 | 正常，等 1–2 分鐘建置完成再重新整理 |
| GitHub 網頁上傳到子資料夾 | 上傳時在檔名前加 `images/` 即自動建資料夾 |
| Word 文件中的 emoji 在 LibreOffice 重疊或變方塊 | 流程圖改用 matplotlib 畫成 PNG 再嵌入 |
| 分析 .odp 得獎簡報 | `unzip` 看 content.xml；`soffice --convert-to pdf` 後 `pdftoppm` 轉圖逐頁看 |
| `.md` 檔會被 GitHub Pages 公開 | 內容保持無個資；必要時在 `_config.yml` 加 `exclude` |

## 年度更新流程
1. 下載新年度簡章（競賽平台 https://game.tc.edu.tw/），與 `HISTORY.md` 的規則比對差異
2. 更新各組 HTML 的日期、規則、評分比例
3. 依新規則更新 `practice.html` 模擬題
4. 學生名單與帳密只放 `private/`，不寫進 HTML
5. 部署後逐頁檢查圖片與連結
