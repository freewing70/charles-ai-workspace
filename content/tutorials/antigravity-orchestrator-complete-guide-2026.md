---
id: "antigravity-orchestrator-complete-guide-2026"
title: "Antigravity Orchestrator 完整使用攻略：大腦與手腳雙模型自動分工，省下 70% Token 額度實戰指南"
type: "tutorial"
category: "Agent Engineering"
summary: "還在用單一頂規模型硬幹所有寫扣與改版雜事，兩天就把額度燒光？本文完整解析 Antigravity 內建的 Orchestrator 雙模型編排器架構（Orchestrator Model 大腦規劃 × Executor Model 手腳執行），提供設定步驟圖解、4 套黃金模型配對表（Gemini 4 Carbon / Neon / Hydrogen）、高效率下指令心法與可複製實戰模板。"
created: "2026-12-03"
updated: "2026-12-03"
version: "1.0"
status: "active"
visibility: "public"
tags: ["Antigravity", "Orchestrator", "Gemini 4", "Gemini 4 Neon", "Gemini 4 Hydrogen", "Gemini 4 Carbon", "Multi-Agent", "Token優化", "Vibe Coding"]
tools: ["Antigravity", "Orchestrator", "Gemini 4 Neon", "Gemini 4 Hydrogen", "Gemini 4 Carbon"]
cover: "/assets/covers/antigravity-orchestrator-complete-guide-2026.png"
featured: true
---

## 導言：為什麼單一模型時代已經結束？

只要你在 **Antigravity** 裡重度寫過幾天程式，幾乎都遇過同一個魔幻時刻：週一才剛重置額度，只是請 AI 幫專案「調整幾個前端樣式、補兩個 API 欄位並修一下型別錯誤」，不到週三下午，頂規模型的配額條就見紅降速。

問題不在專案太大，而是**「單一頂規模型一條龍」存在極違反工程經濟學的結構浪費**。

當你只選定一個旗艦模型（例如全程鎖死 **Gemini 4 Carbon High**）跑 Agent 工作流時，高達 **70% 的 Token 與時間**其實全燒在三件完全不需要高階智商的「體力活」上：

1. **翻找 20 個檔案的 Context 雪球**：為了找出某個事件或型別定義，Agent 會連續呼叫 `grep_search` 與 `read_file`。每次讀檔都把整段代碼塞進主上下文；等真正開始改第一行扣之前，旗艦模型已經吞下數萬個高單價 Input Token。
2. **改 3 行 CSS 也要「深度思考 40 秒」**：面對「把圓角從 8px 改成 14px、按鈕間距加大」這種零歧義任務，高推理模型仍會啟動冗長的隱藏思考鏈（Internal Scratchpad），反覆檢討設計系統哲學，思考 Token 直接按倍數扣費。
3. **跑編譯報錯的重複試錯迴圈**：跑 `npm run build` 或 `tsc --noEmit` 時少一個 import，旗艦模型就得把整份 Stack Trace 吞回去重推。這類低階語法修補根本不需要首席架構師親自擦地板。

過去老手會靠「人工手動切換模型」止血，但不僅打斷心流，交接也很容易漏掉前提。現在 **Antigravity 官方內建的 `Orchestrator`（雙模型編排器）** 直接終結這個痛點：只要指定好「大腦」與「手腳」，對話選單切到 **`Orchestrator`** 一列，系統就會自動完成規劃、搜檔隔離、修改、編譯自癒與驗收，用不到三成的額度換取更快、更穩的交付品質。

---

## 一、核心原理解析：Orchestrator Model（大腦）vs. Executor Model（手腳）

**Antigravity Orchestrator** 的本質是一套**「雙模型上下文隔離閉環（Dual-Model Context-Isolated Loop）」**，嚴格區分**決策權**與**執行權**。

![Antigravity Orchestrator 大腦與手腳雙模型自動分工架構圖](/assets/diagrams/antigravity-orchestrator-complete-guide-2026-arch.svg)

### 1. 兩大角色的職責邊界

<div class="vibe-grid-2">
  <div class="vibe-box-concept">
    <span class="badge">🧠 Orchestrator Model（大腦規劃層）</span>
    <p><strong>建議擔當：Gemini 4 Neon / Gemini 4 Carbon</strong></p>
    <ul>
      <li><strong>全局架構感知</strong>：讀取 <code>AGENTS.md</code>、目錄結構與核心介面契約，掌握「為何而改」與「不能撞壞誰」。</li>
      <li><strong>原子化任務拆解</strong>：把需求拆成帶有確切檔案路徑、規格契約與禁碰清單的「施工單（Atomic Spec）」。</li>
      <li><strong>Diff 審查與驗收</strong>：只檢查手腳回報的修改摘要、Diff 與測試綠燈結果，確保品質不走樣。</li>
      <li><strong>異常接手升級</strong>：當手腳連敗 2 次卡關時，立即回收控制權重定策略。</li>
    </ul>
  </div>
  <div class="vibe-box-success">
    <span class="badge">🦾 Executor Model（手腳執行層）</span>
    <p><strong>建議擔當：Gemini 4 Hydrogen（Low / Medium）</strong></p>
    <ul>
      <li><strong>高頻搜檔與讀碼</strong>：消化大量 <code>grep</code> 與跨 20 檔比對等髒雜 I/O，只消耗極低廉的輕量 Token。</li>
      <li><strong>精準編輯實作</strong>：嚴格照規格修改代碼、CSS 排版、CRUD 與測試腳本，手速極快且不亂加戲。</li>
      <li><strong>Build &amp; Test 自癒迴圈</strong>：自動執行 <code>pnpm build</code>、<code>tsc</code> 或 <code>pytest</code>，自行修掉編譯與 Lint 錯誤。</li>
      <li><strong>壓縮結果回報</strong>：將冗長搜檔與報錯過程壓縮成乾淨的變更清單與驗證輸出交回大腦。</li>
    </ul>
  </div>
</div>

### 2. 資料交接與自動驗收閉環：為何「兩個模型」反而更省？

核心秘密在於 **Context 污染隔離（Context Isolation）** 與 **Token 單價槓桿**：
- **隔離搜檔噪音**：單一模型找資料時，15 個無關檔案內容全堆在昂貴大腦的記憶區，後面每輪推理都要重複付費；Orchestrator 架構下，搜檔噪音全留在 **Executor (`Hydrogen`)** 的短生命週期上下文裡，大腦永遠保持清醒輕盈。
- **只在決策點用高價腦力**：大腦僅在「開工前拆 Spec」與「完工後總驗收」出手；中間 80% 讀檔、編輯與重試指令全由毫秒級回應的 **Hydrogen** 扛下。
- **閉環自動驗收**：Executor 必須實際跑過指定建置與測試指令並取得綠燈，把真實輸出交給 Orchestrator 核對無誤後才對你結案，告別「AI 嘴上說改好、一跑卻全紅」的窘境。

### 三種工作模式對比

| 比較維度 | 傳統單一頂規模型 | 人工手動切換雙模型 | Antigravity 內建 Orchestrator |
| :--- | :--- | :--- | :--- |
| **分工機制** | 無（旗艦模型兼任打字工） | 靠人工判斷何時手動切換 | 系統自動編排（大腦派工 × 手腳實作） |
| **Context 乾淨度** | 差（20 檔搜檔紀錄全堆疊） | 中等（切換需重述上下文） | **極佳**（I/O 與試錯噪音自動隔離） |
| **執行速度** | 慢（小編輯也觸發深度思考） | 碎裂（人工搬運摘要耗時） | **極快**（Hydrogen 秒速改扣與自癒） |
| **週額度消耗** | 100%（基準高耗，兩天見底） | 約 40%～50% | **約 25%～35%（實質省下 70% 額度）** |

---

## 二、三步驟快速上手 Orchestrator Settings

Antigravity 已將雙模型引擎內建於設定面板，跟著以下三步 1 分鐘即可啟用：

### 步驟 1：在 `Orchestrator Settings` 分別指定大腦與手腳

打開 Antigravity 右上角 **Settings（設定）** → **Agent / Model Orchestration**，找到 **Orchestrator Settings**，分別設定 `Orchestrator Model` 與 `Executor Model`：

```yaml
orchestrator_settings:
  enabled: true
  orchestrator_model:
    model: "Gemini 4 Neon"
    reasoning_effort: "Medium"   # 負責理解全局、拆解任務與驗收 Diff
  executor_model:
    model: "Gemini 4 Hydrogen"
    reasoning_effort: "Low"      # 負責快速搜檔、修改程式碼、跑 Build & Test
  auto_verify:
    require_command_pass: true   # 要求交付前必須通過驗證指令
    max_executor_retries: 2      # 連敗 2 次自動交回大腦接手
```

> [!TIP]
> **新手最佳起手式**：將 **Orchestrator Model** 設為 `Gemini 4 Neon (Medium)`，**Executor Model** 設為 `Gemini 4 Hydrogen (Low)`。這組設定在 85% 開發場景中兼具架構準度與超長續航。

### 步驟 2：在對話視窗模型選單點選 `Orchestrator` 一列啟用

回到 **Chat / Agent 對話視窗**，點開左下角**模型選擇下拉選單（Model Selector）**。千萬別忘記這一步——許多人設定完卻沒切過來，選單仍停在單一模型！在選單中找到獨立的 **`Orchestrator`** 一列（旁註目前配對如 `Neon Med + Hydrogen Low`），點選後該對話即刻進入雙模型自動協作：
- 思考規劃與審查時，介面標籤顯示 `Orchestrator (Neon)`；
- 搜檔、編輯與跑終端機指令時，執行軸無縫交棒給 `Executor (Hydrogen)`。

### 步驟 3：單次對話微調（Per-Session Tuning）技巧

1. **開局定調暫升大腦**：從零設計資料庫 Schema 或複雜權限架構時，先將 Orchestrator Model 調成 `Gemini 4 Carbon (Medium)` 產出骨架，鎖定後再調回 `Neon (Medium)`。
2. **嚴格型別與測試微調手腳**：遇到複雜 TypeScript 泛型或邊界測試較多的模組，可把 Executor 暫時調成 `Hydrogen (Medium)` 減少漏判，完工再切回 `Low`。
3. **盯住時間軸卡關點**：若發現 `Executor` 連續修兩次測試仍失敗，直接提示：「停止微調，請 Orchestrator 重新檢視資料流與根因」，立刻阻斷無效試錯。

---

## 三、四大真實情境「黃金模型配對表」（Gemini 4 實戰配置）

結合 **Gemini 4 Carbon**、**Neon**、**Hydrogen** 與 **`Low / Medium / High`** 推理強度，以下為四套實戰配對策略（含一套必避反模式）：

| 情境分類 | Orchestrator（大腦） | Executor（手腳） | 適用任務特徵 | 額度節省率（對比單一 Carbon） | 核心實戰評價 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. 日常高 CP 值主力** | **Neon (`Medium` / `Low`)** | **Hydrogen (`Low` / `Medium`)** | 新功能開發、跨 3～15 檔重構、API 串接、日常修 Bug | **省 70% ～ 75%** | 90% 開發日首選，智商在線、手速飛快 |
| **2. 硬核架構／3D／資安** | **Carbon (`Medium` / `High`)** | **Hydrogen (`Medium`)** | 系統架構設計、3D/WebGL 幾何計算、資安稽核、Race Condition | **省 55% ～ 65%** | 大腦死守高難邏輯，繁瑣實作交給手腳 |
| **3. 內容維護／前端／腳本** | **Neon (`Low`)** | **Hydrogen (`Low`)** | Markdown 批次維護、CSS/Tailwind 微調、多語系與批次腳本 | **省 80% ～ 85%** | 極低延遲、幾乎不燒額度，適合高頻打磨 |
| **4. 避坑警告（反模式）** | **Neon `High` / Carbon `High`** | **Hydrogen `High` / Neon `High`** | （任何日常開發或改版皆**極度不推薦**） | **反增耗 20%～50%** | 雙重過度思考極慢，手腳還容易擅改 Spec |

### 為什麼不能兩邊同時開到 `High`？（避坑深度解析）

許多開發者以為「兩邊都開 `High` 強強聯手最穩」，實際上卻會引發三大效率災難：
1. **雙重過度思考（Double Over-thinking）**：大腦花 45 秒寫好極簡規格，開到 `High` 的手腳拿到單子又自己深思 30 秒，開始懷疑「要不要順便重構共用元件」，結果把 10 秒能改好的按鈕拖成 2 分鐘災難。
2. **隱藏思考 Token 雙倍計費**：模型在 `High` 強度產生的隱藏思考鏈 Token 常是 `Low` 的 **4 到 8 倍**。兩邊疊加直接吃光原本省下的 70% 紅利。
3. **手腳越權破壞邊界**：優秀 Executor 的美德是「指哪打哪、測過交差」，強度過高或模型過重反而會長出自己的想法，擅自觸碰禁碰檔案。

### 額度消耗實測推演（跨 8 檔功能實作＋編譯除錯，共 16 步）

假設相對算力權重為 `Hydrogen Low = 1`、`Neon Medium = 3`、`Carbon High = 10`：

```text
方案 A（單一旗艦 Carbon High）：16 步 × 10 權重 × Context 膨脹 1.3 ≈ 208 單位額度（約 4 分鐘）
方案 B（誤開雙高 Carbon High + Hydrogen High）：大腦 3 步 + 手腳 13 步 + 越權返工 ≈ 105 單位額度（體感卡頓）
方案 C（黃金主力 Neon Medium + Hydrogen Low）：
  Orchestrator 2 步 × 3 = 6 單位
  Executor    14 步 × 1 = 14 單位
  總計 = 20 單位額度 -> 實質省下 90% 額度，整體耗時僅約 35 秒！
```

---

## 四、讓 Orchestrator 發揮 200% 威力的 4 個下指令心法

1. **一次給足四邊界**：每道任務都明確交代 **目標（Goal）**、**允許範圍（Scope）**、**禁碰檔案（Forbidden）** 與 **驗收指令（Verify）**，不讓大腦盲猜範圍。
2. **禁止模糊擠牙膏**：別說「加個按鈕」跑完再補「改藍色、要匯出 CSV、別改壞排序」。在 Orchestrator 模式下，擠三次牙膏等於讓大腦重啟三次規劃與驗收；一次寫成規格合約，1 輪直接閉環交付。
3. **強制 Executor 跑 Build & Test 自癒迴圈**：要求修改完必須跑 `pnpm tsc --noEmit`、`pnpm build` 或測試案例，允許在範圍內自行修到綠燈；同時設下 **Two-Strikes Rule（兩次失敗煞車原則）**，同一錯誤連敗兩次立刻停手交回大腦重定策略。
4. **純問答請切回單一模型**：概念討論、架構腦力激盪、解釋單段報錯或潤飾文案這類「不需動檔案與跑工具」的問答，開 Orchestrator 只會多出層級編排開銷，直接單切 `Neon Low` 或 `Hydrogen Low` 最快最省。

| 下指令習慣 | 模糊擠牙膏式（極低效） | 規格合約式（1 輪閉環交付） |
| :--- | :--- | :--- |
| **指令寫法** | 「幫我右上角加一個匯出按鈕。」（跑完再補樣式與 CSV 編碼需求） | 「在 `ReportToolbar.tsx` 右上角加『匯出 CSV』按鈕（套用 `btn-primary`），將 `filteredRows` 轉為 UTF-8 BOM CSV 下載；**禁碰 `useTableSort.ts`**；完成後跑 `pnpm build` 驗收。」 |
| **編排耗損** | 觸發 3～4 次大腦規劃與重複搜檔 | **1 次拆解 → 手腳連續完工並驗收 → 1 次交付** |

---

## 五、2 組可直接複製的實戰模板（終端複製卡片）

### 🧰 實戰模板 1：Orchestrator「一次性任務啟動指令模板」

<div class="vibe-prompt-card">
  <div class="terminal-header">
    <div class="terminal-dots">
      <span class="dot dot-red"></span>
      <span class="dot dot-yellow"></span>
      <span class="dot dot-green"></span>
    </div>
    <span class="terminal-title">Template 01 · Orchestrator 一次性任務啟動指令模板</span>
    <span class="terminal-badge">複製即用</span>
  </div>
  <div class="terminal-body">請以 Orchestrator 模式編排執行以下任務，先產出精簡施工計畫與影響檔案清單，再派發給 Executor 實作與驗證：

1. 【任務目標 (Goal)】：
   - [清楚描述要新增的功能、互動邏輯或修復的 Bug 現象]
   - 預期結果：[描述完成後系統應有的行為]

2. 【允許範圍 (Scope)】：
   - 僅限於以下目錄或檔案進行搜尋與修改：[例如 src/components/dashboard/*、src/pages/api/export.ts]

3. 【禁碰檔案與邊界 (Forbidden)】：
   - 嚴禁修改：[例如 prisma/schema.prisma、src/lib/auth.ts、全域設定檔]
   - 禁止擅自抽離未要求的新共用模組或改變現有公開 API 參數。

4. 【自動驗收指令 (Verify & Self-Heal)】：
   - Executor 改完後必須執行：[例如 pnpm tsc --noEmit && pnpm run build]
   - 若驗證失敗允許自主修復最多 2 次；連敗 2 次立即停止並回報根因交由大腦重新決策。
   - 最終交付請列出：修改檔案清單、關鍵變更摘要與實際驗證結果。</div>
  <div class="terminal-footer">
    <span>使用時機：切至 Orchestrator 模式後作為第一輪指令送出</span>
    <span class="copy-hint">📋 一次給足四邊界，減少 80% 返工與額度浪費</span>
  </div>
</div>

---

### 🧰 實戰模板 2：寫入 `AGENTS.md` 的「Orchestrator × Executor 協作規範」

<div class="vibe-prompt-card">
  <div class="terminal-header">
    <div class="terminal-dots">
      <span class="dot dot-red"></span>
      <span class="dot dot-yellow"></span>
      <span class="dot dot-green"></span>
    </div>
    <span class="terminal-title">Template 02 · AGENTS.md Orchestrator × Executor 協作憲法</span>
    <span class="terminal-badge">複製即用</span>
  </div>
  <div class="terminal-body">## Antigravity Orchestrator × Executor 雙模型協作規範

本專案啟用 Antigravity Orchestrator 雙模型編排，所有代理必須嚴格遵守以下分工與 Context 隔離紀律：

1. 大腦層（Orchestrator Model：Neon / Carbon）職責：
   - 負責理解需求全局與本規範，拆解具備確切路徑、介面契約與驗收標準的原子施工單。
   - 嚴禁大腦親自執行無差別全文搜尋（grep）或連續讀取超過 5 個非核心檔案，搜檔一律下放 Executor。
   - 驗收僅依據變更 Diff 與驗證指令輸出判斷；若偏離邊界應退回重修，勿親自重寫細節。

2. 手腳層（Executor Model：Hydrogen Low / Medium）職責：
   - 嚴格遵守「允許修改範圍」與「禁碰清單」，不得擅自重構規格外模組或新增未授權依賴。
   - 每次編輯完成後必須執行對應檢查（型別檢查、建置或測試），自主修復低階語法與 Lint 錯誤。
   - 回報保持高密度壓縮：僅列「變更路徑 + 修改摘要 + 驗證輸出狀態」，勿傾倒無關全文。

3. Two-Strikes 兩次失敗煞車機制：
   - Executor 對同一錯誤連續修復 2 次仍失敗，立即停止試錯！整理錯誤訊息、2~3 個關鍵檔案與無效嘗試，交還 Orchestrator 重診。</div>
  <div class="terminal-footer">
    <span>存放位置：專案根目錄 /AGENTS.md</span>
    <span class="copy-hint">📋 寫入一次，團隊所有 Orchestrator 對話自動生效</span>
  </div>
</div>

---

## 六、常見問題與避坑 Q&A

### Q1：開啟 Orchestrator 後，為什麼第一步驟會停頓幾秒才開始改檔？
這是健康現象！那幾秒是 **Orchestrator（大腦）** 在讀懂全局並擬定施工單。相比單一模型邊猜邊改、改壞三處再重寫，前期花 5 秒規劃能幫你省下後面 2 分鐘試錯與大量浪費掉的 Token。

### Q2：只有 3 個檔案的小專案也需要開 Orchestrator 嗎？
**不需要。** 專案規模不到幾百行時，大腦派工再轉交的編排開銷反而比直接改更慢，單選 **`Gemini 4 Neon (Low)`** 或 **`Hydrogen (Medium)`** 即可。一旦專案超過 10 個檔案或涉及前後端與測試連動，Orchestrator 優勢便會立刻拉開。

### Q3：Executor (`Hydrogen Low`) 改壞型別或漏掉邊界條件怎麼辦？
確保指令裡有附上**驗收指令（如 `tsc --noEmit`）**，絕大多數失誤都會在自癒迴圈中被攔截修復。若特定模組型別極複雜，可在 Settings 把 Executor 調成 **`Hydrogen Medium`**（切勿硬開 `High`），即可大幅提升一次過關率。

### Q4：內建 Orchestrator 跟我們自己手動切換模型有什麼差別？
關鍵在於**「自動化」**與**「Context 自動隔離」**。手動在同一視窗從 `Hydrogen` 切回 `Carbon` 時，`Carbon` 仍會被迫吞下剛才搜檔留下的幾萬字垃圾歷史；內建 Orchestrator 則把搜尋 I/O 與試錯噪音隔離在子任務層，只把壓縮摘要呈報給大腦，省額度效果遠勝手動切換。

### Q5：長對話進行到一半，可以臨時調整 `Orchestrator Settings` 嗎？
可以。若遇到 `Neon` 解不開的複雜死鎖，可暫時把 Orchestrator 調成 `Carbon Medium` 破關後再調回；但更佳實踐是**每完成一個里程碑就開新對話（New Chat）**，維持乾淨輕盈的脈絡。

### Q6：寫 Playwright E2E 或大量單元測試時，該如何分工？
交給 **`Neon (Low/Medium)` 當大腦 + `Hydrogen (Low/Medium)` 當手腳** 最划算：`Neon` 定義測試覆蓋矩陣與關鍵斷言，`Hydrogen` 負責找 DOM 選擇器、生成測試碼、實跑 Playwright 並看錯誤截圖修正，成本僅單一旗艦模型的五分之一。

---

## 總結：從「頂規模型硬幹」進化到「精準雙模型分工」

2026 年的 AI 工程分水嶺不在於「誰買了最多旗艦額度」，而在於**誰懂得讓對的模型做對的事**。打開 **Antigravity Orchestrator Settings**，鎖定 **`Neon Medium + Hydrogen Low`** 日常黃金配對（硬核攻堅再請 **`Carbon`** 坐鎮大腦，絕不雙邊同開 `High`），搭配四邊界指令模板與 `AGENTS.md` 規範，現在就能立即享受速度翻倍、額度省下 70% 的開發體驗！


---

## 延伸閱讀：同系列主題聚落

- [Gemini 4 四大元素模型實戰選型指南：Carbon、Neon、Hydrogen 與 Argon](/tutorials/gemini-4-models-selection-guide-2026) — 掌握 10 大真實開發情境與推理強度（Low / Medium / High）的最佳搭配。
- [多智能體（Multi-Agent）調度與 Token 成本精算指南](/tutorials/multi-agent-orchestration-cost-optimization) — 進階多代理團隊編排、子代理回報契約與 Prompt Caching 成本優化。
- [AI IDE 系統規則工程（.cursorrules 與 AGENTS.md）](/tutorials/cursor-windsurf-rules-engineering-2026) — 為 Orchestrator 與執行器建立零幻覺自動化開發憲法。
- [給 Vibe Coder 的自動化驗收神盾：Playwright MCP E2E 視覺測試](/tutorials/automated-e2e-testing-playwright-ai-agents) — 讓 Executor 改完網頁後自動開瀏覽器跑完端到端驗收。
