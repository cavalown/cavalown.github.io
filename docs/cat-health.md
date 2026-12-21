# 貓咪健康 dashboard

頁面：`/zh/cats/`（中文導覽）、`/cats/`（英文導覽；原始醫療筆記維持中文）。三隻貓各有健康總覽、就醫時間軸、完整檢驗表與檢驗項目觀測圖。

## 資料範圍

唯讀匯入 `cavalown/H10sBrain` 的以下 Markdown：

- `我的寶貝貓咪們/健康紀錄/{花花,柳丁,橘子}/{貓名}健康總覽.md`
- `我的寶貝貓咪們/健康紀錄/{花花,柳丁,橘子}/{貓名}檢驗趨勢.md`
- `我的寶貝貓咪們/健康紀錄/{花花,柳丁,橘子}/就醫紀錄/**/*.md`

不匯入其他筆記或原始 PDF、SVG、照片；網站只連結有匯入的筆記。病歷號及明確標記的飼主識別欄位會省略。健康筆記文字會成為網站可見內容；新增筆記時仍應避免寫入不打算公開的個人資料。原始筆記不會被修改。

保留來源日期、原始結果、單位、參考區間、院所、未知狀態與來源說明。圖表只畫數字確定的原值，以同名項目及相同單位分組；不連線、不做跨儀器換算或醫療判斷。非數字及不等式仍保留於完整表格。來源連結固定到本次同步 commit；未公開的來源需 GitHub 權限。

## 手動同步

本機已登入 GitHub CLI：

```sh
npm run sync:cats
npm run test:cats
npm run build
```

亦可透過環境變數 `H10SBRAIN_TOKEN` 提供限讀 H10sBrain Contents 的 fine-grained token。不要把 token 放進程式、前端環境變數或 Git。同步程式先固定來源 commit，驗證全部筆記後才一次替換 `src/data/cats.generated.json`；讀取失敗會報錯並保留舊快照。一般建置使用已同步快照，不需要遠端權限。

## 自動更新

已提供 `.github/workflows/sync-cat-health.yml`。推送到網站 repo 預設分支後：

1. 在網站 repo 的 Actions secrets 加入 `H10SBRAIN_TOKEN`，僅授予 H10sBrain 的 Contents: read；私人 repo 不能只用網站自己的 GITHUB_TOKEN 讀取。
2. 允許 Actions 寫入網站 repo；若預設分支保護禁止 bot 推送，需依 repo 政策改成 PR 流程。
3. Cloudflare Pages 啟用此網站 repo 的 Git 自動部署；或將此專案的 Deploy Hook URL 存為 `CLOUDFLARE_DEPLOY_HOOK` secret。Hook 不會寫進前端。
4. 在 Actions 手動執行一次「Sync cat health notes」確認完整流程。

workflow 約每 30 分鐘檢查一次（GitHub 排程可能延遲）；內容有變才提交快照並觸發部署。新增就醫 MD 會自動加入，同一隻貓的摘要與檢驗趨勢仍依 H10sBrain 原工作流程更新。部署完成後網站才會顯示新資料，瀏覽中的頁面需要重新整理。本次未設定遠端 secrets 或發布網站。

## 未來設備資料

`src/data/device-events.ts` 定義餵食、飲水、如廁的共用事件介面。整合時需先確認設備品牌、API 或可匯出的檔案格式，然後在伺服器或背景同步工作轉成事件；目前只有資料介面與空狀態，沒有已連接的設備或虛構讀數。

事件保留設備 ID、來源、含時區的事件時間與貓咪歸屬；未知個體記為 null。供應克數與實吃克數分開；未提供的數據記 null，不當作 0。未來高頻設備資料適合存資料庫，MD 持續保存就醫與照護摘要。
