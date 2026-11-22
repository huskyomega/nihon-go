# NihonGo 設計決策記錄

## 視覺風格
- 主題：日式簡約，帶點活潑感
- DaisyUI theme：使用 `cupcake`（預設），可切換 dark mode
- 主色：紅色系（呼應日本印象）

## 技術決策

### 為何選純靜態？
不需要帳號系統，進度存 localStorage 即可滿足個人學習需求。
未來若需要雲端同步再考慮後端。

### 為何選 Tailwind + DaisyUI CDN？
不想引入 npm 建置流程，保持開發簡單。
DaisyUI 提供現成元件（badge、card、button、progress），不用自己刻 CSS。

### TTS 方案
Web Speech API 免費、無需 API key，日文支援良好（需要 ja-JP voice）。
缺點：各瀏覽器支援程度不同，iOS Safari 需要使用者互動後才能發音。

## 考古題解析（past-exam.html）

### 為何不用 manifest.json 控制顯示？
考古題解析是「特定等級才有的功能」（非模擬考），與 manifest.json 管理的「模擬考套數」屬性不同，
故用 `renderN4ExtraCards()` 在 index.js 中以 `if (LEVEL !== 'N4') return` 控制。
未來若 N5 也有考古題，在 `renderN4ExtraCards()` 中加入 N5 判斷即可，或改名為更通用的函式。

### 解析全繁體中文原則
解析欄位一律用繁體中文撰寫，不混入日文文法結構。理由：
- 目標使用者是繁體中文母語者，中文解析可讀性更高
- 日文助詞句型（は…の意味、最も〜、いずれも〜）對中文讀者形成額外閱讀負擔
- 引述的日文例句字串（如「ラジオのおとが…」）不屬於「文法說明語句」，可保留

### past-exam.json 結構選擇
採用單一 JSON 包三個大類（categories 陣列），而非每類一個檔案：
- 大類之間題數少（35 + 預計 50 + 20 題），單一檔案管理成本低
- 避免三次 fetchJSON 請求
- 未來擴充文法・読解和聴解題時，只需在同一檔案的對應 questions 陣列中追加

### answer 欄位 1-based 設計
quiz.json 的 `answer` 是 0-based（歷史遺留設計）；past-exam.json 改為 1-based，
與試卷上的選項編號直接對應，降低資料維護時出錯機率。
