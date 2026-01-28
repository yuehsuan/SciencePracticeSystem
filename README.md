# 🔬 自然202題：AI互動挑戰地圖

國中自然科學互動題庫學習系統 - 提供完整的觀念複習與題庫練習功能，支援作答進度保存與即時解析。

## ✨ 功能特色

### 📚 觀念複習模式
- **知識卡片系統**：每個單元包含多個知識點，清晰呈現重點觀念
- **AI解釋展開**：點擊展開詳細說明（目前使用預設 note，未來可串接 AI API）
- **記憶技巧提示**：每個單元提供 ProTip 幫助記憶

### 🎯 題庫練習模式
- **單題作答**：一次顯示一題，支援多選項選擇
- **即時反饋**：送出後立即顯示對錯與詳細解析
- **進度追蹤**：顯示當前題號、已作答數、正確數、正確率
- **題號跳轉**：水平題號選擇器，視覺化顯示作答狀態（未答/答對/答錯）
- **自由導航**：支援上一題、下一題、跳題
- **進度保存**：使用 localStorage 保存作答狀態，重新整理不會遺失

### 🔄 其他功能
- **單元切換**：左側（桌面）或上方（手機）快速切換不同單元
- **重置功能**：可重置單一單元的所有作答紀錄
- **響應式設計**：桌面版左右分欄，手機版上下堆疊
- **簡潔 UI**：清晰的視覺層次，易於閱讀和操作

## 🛠 技術棧

- **框架**: Next.js 15 (App Router)
- **語言**: TypeScript
- **樣式**: TailwindCSS
- **圖示**: Lucide React
- **字體**: Noto Sans TC (繁體中文)
- **狀態管理**: React Hooks + localStorage
- **部署**: Vercel

## 📁 專案結構

```
自然題庫系統/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # 根佈局 + 字體設定
│   │   ├── page.tsx           # 主頁面 + 狀態管理
│   │   └── globals.css        # 全域樣式
│   ├── components/             # React 元件
│   │   ├── Header.tsx         # 頂部導航列
│   │   ├── UnitList.tsx       # 單元選擇清單
│   │   ├── ConceptPanel.tsx   # 觀念複習面板
│   │   ├── QuizPanel.tsx      # 題庫練習面板
│   │   ├── QuestionCard.tsx   # 單題卡片
│   │   ├── JumpToQuestion.tsx # 題號跳轉器
│   │   └── ProgressSummary.tsx # 進度摘要
│   ├── data/                   # 資料層
│   │   ├── quizData.ts        # 題庫資料
│   │   └── modules.ts         # 單元資料
│   ├── types/                  # TypeScript 型別
│   │   └── index.ts
│   ├── hooks/                  # 自訂 Hooks
│   │   └── useQuizState.ts    # 題庫狀態管理
│   └── utils/                  # 工具函數
│       └── localStorage.ts     # localStorage 操作
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
└── README.md
```

## 🚀 快速開始

### 安裝依賴

```bash
npm install
```

### 本地開發

```bash
npm run dev
```

開啟瀏覽器訪問 [http://localhost:3000](http://localhost:3000)

### 建置生產版本

```bash
npm run build
```

### 啟動生產伺服器

```bash
npm start
```

## 🌐 部署到 Vercel

### 方法一：使用 Vercel CLI（推薦）

1. 安裝 Vercel CLI：
```bash
npm install -g vercel
```

2. 登入並部署：
```bash
vercel
```

3. 按照提示完成設定，首次部署會詢問：
   - 專案名稱
   - 是否覆蓋設定
   - 部署環境（選擇 Production）

4. 後續更新只需執行：
```bash
vercel --prod
```

### 方法二：GitHub 連動自動部署

1. 初始化 Git 並推送到 GitHub：
```bash
git init
git add .
git commit -m "Initial commit: 自然題庫系統"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. 前往 [Vercel Dashboard](https://vercel.com/dashboard)

3. 點擊「Add New Project」

4. 選擇你的 GitHub repository

5. Vercel 會自動偵測 Next.js 專案，保持預設設定即可

6. 點擊「Deploy」

7. 之後每次 push 到 main 分支，Vercel 會自動重新部署

## 📊 資料格式說明

### 題目資料格式 (quizData.ts)

```typescript
{
  0: [  // 單元 ID
    {
      q: "題目內容",
      options: [
        "(A) 選項A內容",
        "(B) 選項B內容",
        // ...
      ],
      ans: "A",  // 正確答案字母
      note: "詳細解析說明"
    }
  ]
}
```

### 單元資料格式 (modules.ts)

```typescript
{
  id: 0,
  title: "單元名稱",
  icon: <IconComponent />,  // Lucide React 圖示
  color: "bg-emerald-500",  // TailwindCSS 顏色類
  content: [
    {
      label: "知識點標題",
      value: "主要內容",
      note: "補充說明"
    }
  ],
  proTip: "記憶技巧提示"
}
```

## 🔧 自訂與擴充

### 新增單元與題目

1. 在 `src/data/modules.ts` 新增單元資料
2. 在 `src/data/quizData.ts` 新增對應的題目
3. 確保單元 `id` 與題目的 key 一致

### 修改主題顏色

編輯 `tailwind.config.ts` 的 `colors.primary` 配置：

```typescript
colors: {
  primary: {
    50: '#f0fdf4',
    // ... 其他色階
    600: '#16a34a',  // 主要顏色
  }
}
```

### 未來擴充方向

本專案已預留擴充空間，未來可以輕鬆加入：

- 🖼 **圖片題**：在 Question 型別加入 `image?: string`
- ☑️ **多選題**：ans 改為陣列格式
- 📝 **填充題**：新增 `type` 欄位區分題型
- ✅ **是非題**：options 固定為 ["是", "否"]
- 💾 **成績上傳**：建立 API route 連接後端
- 📖 **錯題本**：過濾 `isCorrect === false` 的題目
- 🎲 **隨機出題**：題目陣列隨機排序
- 👨‍🏫 **後台管理**：使用 Next.js API Routes + 資料庫

## 📝 開發注意事項

### 資料持久化

作答進度儲存在瀏覽器的 localStorage，key 為 `nature-quiz-progress`。格式：

```typescript
{
  [moduleId]: {
    answers: AnswerState[],
    lastUpdated: "ISO timestamp"
  }
}
```

### 型別安全

專案使用嚴格的 TypeScript 設定（`strict: true`），確保所有資料操作都有型別檢查。

### 效能考量

- 使用 `useCallback` 避免不必要的函數重建
- localStorage 操作包含錯誤處理
- 列表元件使用虛擬化（如題目很多時可考慮）

## 🐛 問題排除

### 無法安裝依賴
```bash
# 清除快取重試
rm -rf node_modules package-lock.json
npm install
```

### 開發伺服器啟動失敗
```bash
# 檢查 port 3000 是否被佔用
lsof -ti:3000 | xargs kill -9
npm run dev
```

### 部署到 Vercel 失敗
- 確認 Node.js 版本 >= 18.0.0
- 檢查 `package.json` 的 `engines` 設定
- 查看 Vercel 部署日誌找出錯誤訊息

## 📄 授權

本專案僅供教學使用。

## 👨‍💻 作者

菁準補習班教學團隊

---

**祝學習順利！如有問題歡迎反饋改進 🎓**
