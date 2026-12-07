---
id: "lighting-studio"
title: "AI 電影佈光與色調 3D 模擬器：20 款名導光影 × 三點佈光即時模擬 × 主流影片提示詞編譯"
type: "skill"
category: "AI 電影製作"
summary: "專為 AI 影視與短劇創作者打造的零依賴 3D 佈光與調色模擬工作站。整合 20 款經典電影佈光預設（林布蘭光、王家衛霓虹、諾蘭冷藍、百葉窗懸疑光）、即時三點佈光燈位圖，並一鍵編譯 MiniMax H3、Seedance、Kling 可靈、Magi-2 與 Midjourney/Flux 專用光影提示詞。"
created: "2026-12-07"
updated: "2026-12-07"
version: "1.0"
status: "active"
visibility: "public"
tags: ["AI佈光", "電影光影", "三點佈光", "MiniMax H3", "Seedance", "可靈Kling", "Magi-2", "Prompt生成器"]
tools: ["MiniMax H3", "Seedance", "Kling AI", "Magi-2", "Midjourney / Flux", "HTML5 Canvas", "Vanilla JS"]
cover: "/assets/covers/lighting-studio.png"
featured: true
relatedSkills: ["camera-controls", "ai-film-director"]
---

## 為什麼 AI 電影與短劇創作，光影比運鏡更決定「高級感」？

很多 AI 創作者已經學會用 **《AI 電影運鏡 3D 模擬器》** 控制攝影機移動，但生出來的影片依然帶著一股「廉價塑膠網遊感」。原因通常只有一個：**你只描述了動作，卻讓模型自己亂猜光線方向與色溫對比！**

在真實電影工業中，攝影指導（DP）用來塑造角色心理與空間層次的核心武器，是精確的**三點佈光物理（Three-Point Lighting）**與**光比控制（Contrast Ratio）**：

1. **主光（Key Light）決定戲劇張力**：主光從正前方打平，畫面就像證件照；主光移到側上方 45°（林布蘭光），角色立刻產生立體雕塑感與神秘陰影。
2. **補光（Fill Light）決定情緒基調**：主光與補光的比例（Key-to-Fill Ratio）如果是 `2:1`，適合溫暖喜劇與日常訪談；拉高到 `8:1` 甚至 `16:1`，立刻進入黑色電影（Film Noir）與懸疑驚悚氛圍。
3. **輪廓光（Rim / Back Light）把角色從背景「摳」出來**：在暗夜或雨景中，一盞冷藍或暖金的背光打在肩膀與髮絲邊緣，是區分「業餘 AI 拼貼」與「院線電影質感」的分水嶺。

---

## 主流 AI 影片模型（2026）光影提示詞語法對照表

不同世代的影片生成模型對光影物理詞彙的敏感度不同，本模擬器已針對當前四大主流影片模型與生圖底座進行語法最佳化：

| 模型平台 | 光影理解強項 | 推薦提示詞寫法策略 |
| :--- | :--- | :--- |
| **MiniMax H3** | 擅長複雜空間氛圍、體積霧氣（Volumetric Fog）與雙色霓虹反光 | 強調光源方位、色溫對比（如 `warm tungsten key light vs. cyan rim light`）與空氣介質。 |
| **Seedance** | 對人物膚質高光、柔光箱質感與自然日照時段（Golden Hour）表現極佳 | 明確寫出光質（`soft diffused key light` 或 `harsh crisp shadows`）與光比氛圍。 |
| **Kling 可靈** | 對高反差明暗（Chiaroscuro）、逆光剪影與百葉窗條紋投影（Gobo）還原度高 | 使用精準攝影術語（`Rembrandt lighting, high contrast 8:1, rim light separation`）。 |
| **Magi-2** | 擅長寫實物理陰影追蹤與多光源環境光遮蔽（Ambient Occlusion） | 結合環境反射描述與主體受光面方向（`45-degree side key light, subtle fill`）。 |
| **Midjourney / Flux** | 首幀定調神器！用於先生成電影級高質感首幀（First Frame），再交給影片模型驅動 | 搭配 `anamorphic lens flare, 35mm film grain, chiaroscuro` 鎖定首幀調性。 |

---

## 色溫（Kelvin）與電影情緒心理學

- **2200K ～ 3200K（極暖鎢絲燈 / 燭光）**：傳遞懷舊、私密、危險逼近或回憶片段的溫度感。
- **4200K ～ 5600K（自然日光 / 棚拍白光）**：寫實紀錄片、商業廣告與理性敘事的基準色溫。
- **6500K ～ 9000K（冷冽月光 / 賽博青藍）**：孤獨、疏離、科幻未來感或懸疑犯罪現場的經典底色。

> **實戰建議**：先用本頁上方的 **3D 佈光與色調模擬器** 調出滿意的陰影角度與冷暖對比，複製提示詞生成首幀圖，再搭配 **《AI 電影運鏡 3D 模擬器》** 的鏡頭軌跡參數，即可穩定產出院線級 AI 短片！
