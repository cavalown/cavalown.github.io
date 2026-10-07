---
title: 智慧製造營運助理系統（IFOC）
summary: 一套用於監控機器、調查事件並展示事件驅動資料流的智慧製造營運系統。
date: 2026-10-07
category: 全端系統
status: in-progress
locale: zh
projectSlug: intelligent-factory-operations-copilot
coverImage: /images/ifoc-dashboard.png
coverAlt: IFOC 儀表板，呈現機器指標、近期事件、即時警報與事件模擬器
tags:
  - Vue 3
  - NestJS
  - Kafka
  - MongoDB
  - OpenTelemetry
---

## 讓工廠事件更容易理解

智慧製造營運助理系統（IFOC）是一個用於工廠營運情境的全端展示專案。系統將機器事件整理成可操作的儀表板，讓使用者查看機器狀態、追蹤異常事件，並了解資料如何在整套系統中流動。

前端以 Vue 3 與 TypeScript 開發；NestJS 後端從 Kafka 接收機器事件，並將營運狀態投影儲存在 MongoDB。OpenTelemetry 會把追蹤與指標送往 Grafana LGTM，讓整個系統在現場展示時也具備可觀測性。

目前的功能包含工廠總覽儀表板、機器監控、事件中心、機器詳細資料，以及可互動的事件模擬器。AI 輔助事件摘要則列為後續整合方向，在功能真正完成前會清楚標示為尚未開放。

## 未來規劃

IFOC 預計從工廠監控展示系統，逐步發展為營運智慧平台：

- **事件營運：** 強化事故管理，加入即時更新、事件重播、告警確認與解決流程，以及告警升級規則。
- **營運智慧：** 串接真實 LLM 供應商，並加入 SOP 知識庫、RAG、事件搜尋、根因分析、機台與維護歷史，以及 MTTA、MTTR 等生產分析指標。
- **AI Copilot：** 提供對話式協助、事件摘要、處置建議、復原指引、工單建議與預測性維護支援。
- **Digital Twin 整合：** 串接 OPC UA、PLC 與即時感測器資料，再擴展至即時工廠視覺化、多產線監控、模擬，以及不同廠商事件格式的轉譯。

多租戶 SaaS 能力，例如工廠層級、角色權限、租戶專屬規則與獨立知識庫，則保留為較長期的產品方向，目前尚未列入承諾開發階段。



<nav class="project-links" aria-label="專案連結">
  <a href="https://github.com/cavalown/Intelligent-Factory-Operations-Copilot" target="_blank" rel="noopener noreferrer">前往 GitHub 查看原始碼</a>
  <a href="https://youtu.be/wb2mZnl5eaQ" target="_blank" rel="noopener noreferrer">觀看專案示範影片</a>
</nav>
