# NihonGo 產品需求文件（PRD）

## 目標使用者
準備 JLPT N5 考試的繁體中文使用者

## 功能模組

### 1. 單字學習（vocab-study.html）
- 固定順序逐張瀏覽，僅顯示詳解面（詞性、單字假名標注、讀音、中文意思、發音按鈕）
- 單元篩選列：可按主題單元練習，或選「全部」
- 可拖拉進度條（`<input type="range">`）快速跳至指定卡片
- 上一個 / 下一個導覽按鈕；鍵盤 ← → / j k 切換，p 發音
- 自動記住最後瀏覽的單元與卡片位置，重開頁面自動恢復

### 2. 單字閃卡（flashcard.html）
- 顯示單字（日文 → 中文，或中文 → 日文，可切換模式）
- 每張卡顯示：單字（漢字上標注假名）、讀音、詞性、中文意思
- 發音按鈕（TTS）
- 操作：知道了 ✓ / 不熟 ✗；不熟的牌重新放入牌堆末尾
- 單元篩選列：可按主題單元練習，或選「全部」混合練習
- 順序切換：固定順序（照 JSON id）／隨機順序
- 進度：顯示當前位置（格式：`X / Y`）
- 首頁累積進度：記錄跨 session 已學過的單字數（已學 X / 480 字）
- 方向模式與順序偏好自動存入 localStorage，重開頁面套用
- 自動記住最後瀏覽的單元與卡片位置，重開頁面自動恢復

#### 單字單元
單元清單依等級各自獨立維護（`flashcard.js` / `vocab-study.js` 內的 `UNIT_ORDERS[LEVEL]`），
不同等級的分類不會互相套用：

**N5（共 21 個）**：
數字・量詞、代名詞・指示詞、家族、身體部位、職業・人物、場所・建築、
方位・位置、飲食、自然・天氣、交通、衣物・配件、電器・文具、娛樂・興趣、
時間表現、動物・顏色、家具・日用品、學習・工作、形容詞、動詞、
副詞・接続詞、助詞・感動詞

**N4（共 19 個，對應 sigure.tw N4進階單字第 01～19 課主題）**：
數字・時間、人物・職稱、身體・身心、場所・方位、飲食、自然、交通工具、
服裝・飾品、電器、專業領域、休閒、物品、名詞綜合、形容詞、形容動詞、
副詞、動詞（他動詞）、動詞（自動詞）、動詞（自他對立）

新增等級時須同步在 `UNIT_ORDERS` 加入對應陣列，否則該等級的單元篩選列會是空的
（仍可用「全部」瀏覽，只是不能依單元篩選）。

### 3. 文法學習（grammar-study.html）
- 固定順序逐張瀏覽，僅顯示詳解面（句型、意思、說明、例句、例句中文、發音按鈕）
- 多主題卡片（pattern 含 ／）：每個主題各有獨立例句與發音按鈕
- 單元篩選列：可按主題單元練習，或選「全部」
- 可拖拉進度條快速跳至指定卡片
- 上一個 / 下一個導覽按鈕；鍵盤 ← → / j k 切換，p 發第一個例句音
- 自動記住最後瀏覽的單元與卡片位置，重開頁面自動恢復

### 4. 文法閃卡（grammar.html）
- 顯示文法句型（例：〜は〜です）
- 每張卡顯示：句型、說明、例句（例句漢字上標注假名）、中文翻譯
- 多主題卡片：每個主題各有獨立例句與發音按鈕
- 例句可發音（TTS）
- 操作同單字閃卡
- 單元篩選列：可按主題單元練習，或選「全部」混合練習
- 順序切換：固定順序（照 JSON id）／隨機順序；偏好存入 localStorage
- 首頁累積進度：記錄跨 session 已學過的句型數（已學 X / 100 句型）
- 自動記住最後瀏覽的單元與卡片位置，重開頁面自動恢復

#### 文法單元
單元清單依等級各自獨立維護（`grammar.js` / `grammar-study.js` 內的 `UNIT_ORDERS[LEVEL]`）：

**N5（共 12 個）**：
基本文型、い形容詞、な形容詞、動詞活用、助詞、て形的用法、
時間・順序、意向・勧誘・願望、疑問・限定、副詞・接続詞、普通體・語氣、比較・能力

**N4（共 16 個，對應 sigure.tw N4文法第 01～53 課，跳過第27課純複習內容）**：
名詞接續表現、形容詞・形容動詞、條件・假定、使役・受身、て形補助動詞、
動詞活用、様態・推量・伝聞、授受表現、敬語、意向・打算、原因・理由・目的、
複合動詞・衍生表現、命令・許可・禁止、形式名詞表現、副詞・接続詞、助詞

### 5. JLPT 模擬考（quiz.html、quiz2.html … quiz6.html）
- 共 6 套獨立模擬考（模擬考 1–6），各有獨立 HTML / JS / JSON
- 對應檔案：`quiz{n}.html`、`assets/js/quiz{n}.js`（n=1 時為 `quiz.js`）、`` data/${level}/quiz{n}.json ``
- 完整模擬 JLPT N5 三大節：言語知識（文字・語彙）、言語知識（文法）・読解、聴解
- 全日文題目說明（無中文說明）；解析、結果畫面部分使用繁體中文
- 作答後立即顯示對錯與中文解析
- 結束後顯示總分、各節分數、錯題回顧

#### 各套題數（每套共 59 題）
| 節 | 題型 | 題數 |
|----|------|------|
| 文字・語彙 | kanji_reading×5、orthography×5、contextual_vocab×7、paraphrase×5 | 22 |
| 文法・読解 | grammar_form×10、sentence_order×5、passage_grammar×5、reading×4 | 24 |
| 聴解 | listening_task×4、listening_point×3、verbal_expression×3、immediate_response×3 | 13 |

#### 題型
| 題型 | 說明 |
|------|------|
| kanji_reading | 漢字讀音選擇 |
| kanji_write | 假名對應漢字選擇 |
| vocab_meaning | 單字中文意思選擇 |
| context_vocab | 填入適當單字 |
| sentence_order | 句子排列（★ 標記題） |
| passage_grammar | 短文填入文法 |
| reading | 閱讀測驗 |
| picture_description | 看圖選擇 |
| verbal_expression | 看圖說話（聽解，選項只顯示編號） |
| immediate_response | 即時應答（聽解，選項只顯示編號） |
| task_listening | 課題理解（聽解） |
| understanding_key | 重點理解（聽解） |

#### sentence_order 題型規範

`sentence_order` 題由 `lead`、四個 `parts`、`trail`、`correct_sequence`、`star`、`answer` 組成。

**資料一致性（必須同時滿足）**

1. `answer === correct_sequence[star - 1]`（★ 格的 parts 索引）
2. 完整句子 = `lead` + `parts[cs[0]]` + `parts[cs[1]]` + `parts[cs[2]]` + `parts[cs[3]]` + `trail`，必須是語法正確的自然日文

**常見設計錯誤（曾實際出現）**

| 錯誤類型 | 範例 | 修法 |
|----------|------|------|
| `answer` ≠ `correct_sequence[star-1]` | star=2 但 answer 指向其他格 | 對齊其中一個 |
| part 與 trail 重疊 | part「てください」+ trail「ください。」 | 拆 part 或改 trail |
| part 之間重複用詞 | parts 含「して」又含「て」，拼出「してて」 | 重新設計 parts |
| ます/です 重複 | part「あります」+ trail「です。」→「ありますです」 | trail 改「か。」等 |
| 同類助詞混用 | parts 同時含「ように」和「ために」 | 擇一刪除 |
| 雙重否定 | parts 含「わからない」又含「ない」 | 拆開「ひとつも」→「ひとつ」+「も」 |
| 語序產生的語意錯誤 | correct_sequence 使「くれた」跑到動詞前成「くれたきています」 | 重設 correct_sequence |

#### 聽解 TTS 規格
- 使用 Web Speech API，語言 ja-JP
- 語速 0.9（正常的 90%）
- 多說話者：narrator pitch 1.0、male pitch 0.7、female pitch 1.0
- 各句以 `script_parts` 陣列儲存，每段含 `role` 與 `text`
- Chrome keep-alive 機制（每 10 秒 pause/resume 防止靜音）
- 作答後自動停止 TTS

### 6. 考古題解析（past-exam.html）
- 顯示官方考古題，每題含題目、選項（正解自動標記 ✓）與中文解析
- 大類分頁列（`category-tabs`）：切換言語知識（文字・語彙）、言語知識（文法）・読解、聴解
- 進度條（`<input type="range">`）可拖拉快速跳題
- 鍵盤導覽：← / j = 上一題，→ / k = 下一題
- 自動記住最後瀏覽的大類與題目位置（`nihongo_past_exam_state_{level}`）
- **注意：目前只有 N4 有考古題資料**；首頁透過 `renderN4ExtraCards()` 在 LEVEL=N4 時才顯示入口卡，
  N5 首頁不顯示此功能

#### N4 聴解大問構成

| 大問 | 題型 | 題數 | SVG | 形式 |
|------|------|------|-----|------|
| 問題1 | 課題理解 | 8 | ✓ | 聽對話，選出正確的行動或物品 |
| 問題2 | ポイント理解 | 7 | ✗ | 聽說明，選出符合重點的選項 |
| 問題3 | 発話表現 | 5 | ✓ | 看場景插圖，選出箭頭人物應說的話 |
| 問題4 | 即時応答 | 8 | ✗ | 聽一句話，選出最適合的即時回應 |

#### 解析文字撰寫規範
- 解析（`analysis`）欄位**必須全部用繁體中文撰寫**，不得混入日文文法說明結構
- 禁止出現：「〜は「…」の意味」「最も〜」「いずれも〜」「合わせて」等日文助詞或副詞句型
- 允許出現：引用的日文例句字串（如「ラジオの おとが…」）及讀音假名（如「はんたい」），
  這些是引述用的日文文字，不是文法說明語句
- 建議格式：「XXX」讀作「xxx」，是「…」的意思。選項N「…」是…，皆為誤用。

#### 資料來源注意事項
- 多欄 PDF（如 JLPT 官方試題）使用 `pdftotext -layout` 擷取，**不可省略 `-layout` 旗標**；
  省略時雙欄排版的選項順序會錯亂（左右欄交錯輸出）
- 擷取後建議對照 PDF 截圖逐題核對選項順序，尤其是問題 3（語彙穴埋め）的兩欄選項
- 答案欄位 `answer` 為 **1-based**（選項 1=1，不同於 quiz.json 的 0-based）

### 7. 首頁（index.html）
- 十個功能入口卡片，兩欄網格（所有尺寸，含手機）
- 排列：單字學習、單字閃卡 / 文法學習、文法閃卡 / 模擬考 1、模擬考 2 / 模擬考 3、模擬考 4 / 模擬考 5、模擬考 6（共五列，每列各佔半行）
- 標題：「**霓虹狗**學日語」（霓虹狗粗體、學日語細體）
- 所有卡片無 emoji；各卡有專屬背景裝飾 SVG icon（`.card-bg-icon`，透明度 0.05）
- 單字閃卡、文法閃卡：顯示累積學習文字（已學 X / Y 字／句型），不顯示進度條
- 單字學習、文法學習：動態顯示總數（共 X 字／句型），由 fetchJSON 取得
- 模擬考 1–6：無進度資訊

## UI 圖示規範

### 圖示檔案（src/assets/icons/）
| 檔案 | 用途 |
|------|------|
| `nihongo_icon_mono.svg` | 首頁 logo（CSS mask，繼承 currentColor）；各頁 favicon |
| `light_mode.svg` | 主題切換按鈕（亮色模式圖示） |
| `dark_mode.svg` | 主題切換按鈕（暗色模式圖示） |
| `vocab-study.svg` | 單字學習卡背景 icon；模擬考文字語彙 section icon |
| `vocab.svg` | 單字閃卡背景 icon |
| `grammar-study.svg` | 文法學習卡背景 icon；模擬考文法・読解 section icon |
| `grammar.svg` | 文法閃卡背景 icon |
| `quiz.svg` | 模擬考卡背景 icon；模擬考開始畫面 icon |
| `finish.svg` | 閃卡完成畫面；模擬考高分結果（≥80%） |
| `happy.svg` | 模擬考中分結果（60–79%） |
| `thumbup.svg` | 模擬考低分結果（<60%） |
| `listening.svg` | 模擬考聴解 section icon |

### CSS Class
| Class | 說明 |
|-------|------|
| `.nihongo-icon` | Logo：`mask-image` 套用 SVG，`background-color: currentColor` |
| `.theme-icon` | 主題切換 SVG；dark mode 套用 `filter: invert(1)` |
| `.card-bg-icon` | 首頁卡片背景裝飾圖示（絕對定位、200px、opacity 0.05、rotate -15deg）；dark mode `filter: invert(1)` |
| `.ui-icon` | 頁面裝飾大圖示（完成畫面、section 切換等）；dark mode `filter: invert(1)` |

### 進度列布局
- **單字閃卡 / 文法閃卡**：進度 label + progress bar 整合至模式切換列右側（`flex-1`），節省垂直空間

## 資料格式

資料依 JLPT 等級分放於 `data/{level}/`（如 `data/n5/`、`data/n4/`），檔名不再帶等級前綴。
詳見 CLAUDE.md「多等級（JLPT Level）架構」一節。

### {level}/vocab.json
```json
{
  "id": "v001",
  "word": "山",
  "reading": "やま",
  "romaji": "yama",
  "pos": "名詞",
  "unit": "自然・天氣",
  "meaning": "山、山脈",
  "example": "あの山は高いです。",
  "example_meaning": "那座山很高。"
}
```

### {level}/grammar.json
```json
{
  "id": "g001",
  "pattern": "〜は〜です",
  "level": "N5",
  "unit": "基本文型",
  "meaning": "〜是〜（表示說明、判斷）",
  "explanation": "最基本的句型，用於說明主語的性質或狀態。",
  "example": "これは本です。",
  "example_meaning": "這是書。",
  "example_ruby": "<ruby>私<rt>わたし</rt></ruby>は<ruby>学生<rt>がくせい</rt></ruby>です。"
}
```

多主題卡片（pattern 含 ／ 分隔多個獨立詞彙）額外附 `examples` 陣列，每個主題各一筆：
```json
{
  "id": "g077",
  "pattern": "いつも／時々／よく",
  "example": "私はいつも早く起きます。",
  "example_meaning": "我總是早起。",
  "example_ruby": "...",
  "examples": [
    {"label": "いつも", "sentence": "私はいつも早く起きます。", "meaning": "我總是早起。", "ruby": "..."},
    {"label": "時々",  "sentence": "時々友達と映画を見ます。", "meaning": "有時和朋友看電影。", "ruby": "..."},
    {"label": "よく",  "sentence": "よく図書館で勉強します。", "meaning": "常常在圖書館讀書。", "ruby": "..."}
  ]
}
```
`example` / `example_ruby` 保留作第一個主題（向後相容）；顯示時以 `examples` 優先。

### {level}/quizN.json
聽解題使用 `script_parts` 陣列：
```json
{
  "id": "l1-1",
  "section": "聴解",
  "problem": 1,
  "type": "task_listening",
  "script_parts": [
    {"role": "narrator", "text": "おとこのひとがはなしています。"},
    {"role": "male",     "text": "あしたはなにかよていがありますか。"},
    {"role": "female",   "text": "ともだちとかいものにいくつもりです。"}
  ],
  "question": "おとこのひとはあしたどこへいきますか。",
  "options": ["びょういん", "かいもの", "がっこう", "うち"],
  "answer": 0,
  "explanation": "說明文字（繁體中文）"
}
```

### {level}/past-exam.json
```json
{
  "categories": [
    {
      "name": "言語知識（文字・語彙）",
      "questions": [
        {
          "id": 1,
          "section": "問題1",
          "question": "＿＿＿のことばは…\n\n本文（底線用 <u>word</u>，換行用 \\n）",
          "options": ["選項1", "選項2", "選項3", "選項4"],
          "answer": 3,
          "analysis": "全繁體中文解析（禁止混入日文文法說明結構）"
        }
      ]
    },
    {
      "name": "言語知識（文法）・読解",
      "questions": []
    },
    {
      "name": "聴解",
      "questions": []
    }
  ]
}
```
- `answer`：**1-based**（1 = 第一個選項），與 quiz.json 的 0-based 不同，請注意
- `question`：底線單字用 `<u>word</u>` HTML 標籤，JS 以 `innerHTML` 渲染；換行用 `\n`
- `analysis`：全繁體中文，細節見「考古題解析 → 解析文字撰寫規範」

#### 聴解題欄位（`categories[2].questions`）

| 欄位 | 型別 | 說明 |
|------|------|------|
| `section` | string | 大問名稱：`"問題1"` ～ `"問題4"` |
| `id` | string | 題號：`"1番"` `"2番"` 等 |
| `svg` | string | （選用）內嵌 SVG 插圖；僅問題1・問題3 有此欄位，問題2・4 省略 |
| `script_parts` | array | TTS 播放腳本，每段含 `role`（narrator/male/female）與 `text` |
| `question` | string | 題目問句 |
| `options` | array | 選項純文字（**不含** "1." 編號前綴），UI 自動加編號顯示 |
| `answer` | number | 1-based 正解編號 |
| `analysis` | string | 全繁體中文解析 |

**各大問的 script_parts 結構差異**

| 大問 | script_parts 結構 |
|------|-------------------|
| 問題1（課題理解） | `narrator`（導讀）→ `male`/`female` 實際對話 → `narrator`（再問） |
| 問題2（ポイント理解） | `narrator`（導讀）→ 說話者對話 → `narrator`（再問） |
| 問題3（発話表現） | `narrator`（情境描述）→ 同一 gender 逐一讀出 `"1. 選項"` `"2. 選項"` `"3. 選項"` |
| 問題4（即時応答） | 一行提示（`male` 或 `female`）→ 另一 gender 逐一讀出 `"1. 選項"` `"2. 選項"` `"3. 選項"` |

> 問題3・4 的 script_parts 中，選項 text 含 `"1. "` / `"2. "` / `"3. "` 前綴（供 TTS 播出編號），  
> 但 options 陣列只存純文字，讓 UI 統一加上編號顯示，避免重複。

## 多等級（JLPT Level）架構
- `localStorage['nihongo_level']`：`'N5'` \| `'N4'`，預設 `'N5'`；由各頁 header 的等級下拉選單設定，
  切換時記錄並 reload 頁面套用
- `utils.js` 提供 `getCurrentLevel()`、`getLevelDataDir()`（小寫，用於組資料路徑）、
  `setupLevelSelect()`（綁定下拉選單事件）
- 資料路徑一律為 `` data/${getLevelDataDir()}/xxx.json ``，不可寫死等級
- `data/{level}/manifest.json` 描述該等級可用的模擬考，首頁依此動態產生卡片：
  ```json
  { "level": "N5", "quizzes": [{ "id": 1, "page": "quiz.html", "title": "模擬考 1" }, ...] }
  ```
  N4 目前 `quizzes` 為空陣列（尚未製作），首頁顯示「製作中」佔位卡片

## 進度儲存
使用 localStorage，內容相關 key（進度、已學 id、最後瀏覽位置、模擬考紀錄）皆加上等級後綴
`_${getCurrentLevel()}`，避免切換等級後覆蓋彼此進度；UI 偏好類 key（顯示模式、排序、主題）不分等級：
| Key | 內容 |
|-----|------|
| `nihongo_vocab_progress_{level}` | `{ known: seenIds.size, total }` |
| `nihongo_vocab_seen_{level}` | 已學單字 id 陣列（跨 session 累積） |
| `nihongo_vocab_mode` | `'jp'`（日→中）\| `'zh'`（中→日）— 全域共用 |
| `nihongo_vocab_order` | `'seq'`（固定）\| `'rnd'`（隨機）— 全域共用 |
| `nihongo_vocab_study_state_{level}` | `{ unit, cardId }` — 單字學習最後位置 |
| `nihongo_vocab_flashcard_state_{level}` | `{ unit, cardId }` — 單字閃卡最後位置 |
| `nihongo_grammar_progress_{level}` | `{ known: seenIds.size, total }` |
| `nihongo_grammar_seen_{level}` | 已學句型 id 陣列（跨 session 累積） |
| `nihongo_grammar_order` | `'seq'`（固定）\| `'rnd'`（隨機）— 全域共用 |
| `nihongo_grammar_study_state_{level}` | `{ unit, cardId }` — 文法學習最後位置 |
| `nihongo_grammar_flashcard_state_{level}` | `{ unit, cardId }` — 文法閃卡最後位置 |
| `nihongo_quiz_history_{level}` | `{ lastScore: %, lastTotal: N }` — 模擬考 1 |
| `nihongo_quiz2_history_{level}` | 同上，模擬考 2 |
| `nihongo_quiz3_history_{level}` | 同上，模擬考 3 |
| `nihongo_quiz4_history_{level}` | 同上，模擬考 4 |
| `nihongo_quiz5_history_{level}` | 同上，模擬考 5 |
| `nihongo_quiz6_history_{level}` | 同上，模擬考 6 |
| `nihongo_theme` | `'cupcake'` \| `'dark'` — 全域共用 |

## 假名標注（Ruby）
- 工具函式 `toRuby(word, reading)` 定義於 `utils.js`
- 單字閃卡 / 單字學習：對 `word` 欄位執行，使用 `reading` 欄位（複數讀音取第一個）
- 文法閃卡 / 文法學習：
  - 單例句卡：使用 `example_ruby` 欄位；無此欄位時退回 `example` 純文字
  - 多主題卡（有 `examples` 陣列）：每個 `examples[i].ruby` 個別渲染；無 ruby 時退回 `sentence`

### toRuby 實作說明
`toRuby` 將單字切分為「漢字段」與「假名段」交替的片段，逐段比對讀音字串以分配假名標注。

已修正兩個 bug（commit `9f4f9c1`）：

| Bug | 現象 | 根因 | 修法 |
|-----|------|------|------|
| 送り仮名起首相同 | 良い・痛い・歌う 沒有標注 | `indexOf(nextKana, rPos)` 在 `rPos=0` 時馬上命中，切出空字串 | 改為 `indexOf(..., rPos + 1)` 從下一位開始搜尋 |
| 片假名混入 | 消しゴム 的「消」被標成整個讀音 | 假名段「しゴム」含片假名，`indexOf` 在平假名讀音中找不到（ゴ≠ご）回傳 -1 | 搜尋前先以 `toHiragana()` 將片假名轉換為平假名再比對 |
