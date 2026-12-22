# 日本語

`/zh/japanese/` 提供每日一張卡片的總覽，`/zh/japanese/YYYY-MM-DD/` 顯示完整課程。最新日期排序在前，中文意思和練習答案預設收合。

只匯入 H10sBrain 的 `日本語/每日一句/YYYY-MM-DD *.md`。

本機更新：`npm run sync:japanese`，使用既有 GitHub CLI 登入或 `H10SBRAIN_TOKEN`。課程來源先固定 commit，再讀取全部筆記。網站內同資料夾的 Obsidian 連結轉成日期頁面，其他筆記的連結顯示名稱。

與貓貓頁及 English 頁共用網站同步 workflow。GitHub 預設分支目前為 `main`，正式網站使用 `personal-site`，因此需要另外設定預設分支上的排程或外部觸發器與讀取 H10sBrain 的 token，定時同步才會實際運作。一般網站部署可以使用已匯入的課程，不需要讀取私人 repo。
