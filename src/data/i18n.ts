export type Locale = "en" | "zh";

export const defaultLocale: Locale = "en";

export const locales: Record<
  Locale,
  {
    lang: string;
    label: string;
    switchLabel: string;
    prefix: string;
  }
> = {
  en: {
    lang: "en",
    label: "English",
    switchLabel: "中文",
    prefix: "",
  },
  zh: {
    lang: "zh-Hant",
    label: "正體中文",
    switchLabel: "EN",
    prefix: "/zh",
  },
};

export const copy = {
  en: {
    siteDescription:
      "Projects, studio notes, writings, and things I make along the way.",
    nav: {
      about: "About",
      resume: "Resume",
      projects: "Projects",
      studio: "Studio",
      writing: "Writing",
      cats: "Cats",
      japanese: "日本語",
      english: "English",
    },
    projectActions: {
      readMore: "Read more",
      backToProjects: "Back to Projects",
    },
    hero: {
      title: "I work for life.",
      lede: "Projects, studio notes, writings, and things I make along the way.",
    },
    about: {
      title: "Behind the Scenes",
      description:
        "Fragments of my life, things I love, and ideas that quietly grow over time.",
      intro:
        "Hi, I'm Cavalon. This little corner of the internet is filled with things I've built, thoughts I've written down, and pieces of life I couldn't quite let go of.",
      body: "I'm a cat person—completely and unapologetically. Beyond that, I enjoy books, films, traveling, and replaying songs from the 2000s far more often than I'd like to admit. Some days I'm building AI products, some days I'm learning something new, and sometimes a simple idea is enough to become my next project. To me, every interest is another way of making sense of the world.",
      heading: "Collected",
      outro:
        "This space will continue to grow with projects, stories, photographs, lessons, and little moments worth keeping. Work is part of who I am, but it's never the whole story.",
    },
    resume: {
      eyebrow: "Resume",
      title: "Product-minded software engineer",
      description:
        "Full-stack products, event-driven systems, and spec-driven AI-assisted development.",
      summary:
        "Product-minded software engineer with approximately five years of experience translating requirements into Angular and Vue frontends, NestJS, Node.js, and Python backends, data workflows, and Kafka-based service integrations.",
      links: [
        { label: "Email", href: "mailto:cavalown@gmail.com" },
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/in/yilinghuang-cavalown/",
        },
        { label: "GitHub", href: "https://github.com/cavalown" },
      ],
      highlights: [
        "Independently delivered an internal-platform frontend with Angular, NgRx, Angular Material, and WebSocket.",
        "Designed a SaaS subscription backend covering payments, renewals, plan changes, asynchronous activation, retries, and refunds.",
        "Uses ChatGPT, Claude Code, Codex, and OpenSpec for specification-driven AI-assisted development.",
      ],
      sections: [
        {
          title: "Experience",
          entries: [
            {
              title: "Software Engineer",
              meta: "TuringText · Aug 2023 - Present · Kaohsiung, Taiwan",
              items: [
                "Independently built the complete frontend of an internal project management platform with Angular, NgRx, Angular Material, and WebSocket, then delivered its first version for user acceptance testing.",
                "Converted an Excel-based workflow into a structured process covering projects, tasks, invoices, invoice PDF generation, products, pricing, permissions, and chat.",
                "Designed and developed a SaaS subscription backend from scratch with NestJS, MongoDB, Kafka, GraphQL, and REST APIs, covering card payments, renewals, plan changes, asynchronous activation, retries, and refunds.",
                "Designed Kafka event-driven workflows and cross-service compensation for failure scenarios across payments, subscriptions, and service activation.",
                "Adapted data models and subscription rules as product requirements evolved, validating lifecycle, renewal, and plan-change scenarios with unit tests.",
              ],
            },
            {
              title: "Software Engineer",
              meta: "SSMOLab · Nov 2021 - Jul 2023 · Kaohsiung, Taiwan",
              items: [
                "Developed an admin management frontend and a backend API for workflow selection.",
                "Independently created more than 300 JSON-driven Vue 3 templates for insurance policies, contracts, and service notifications.",
                "Integrated a Puppeteer-based rendering API for HTML and PDF output and used Paged.js for paginated documents.",
                "Completed a Form-to-Document proof of concept that converted web-form input into rendered PDFs and received stakeholder acceptance.",
              ],
            },
            {
              title: "Data and DevOps Engineer",
              meta: "絡客思行銷科技 · Mar 2021 - Sep 2021 · Taipei, Taiwan",
              items: [
                "Developed and maintained Python APIs for mobile SDK location data and advertising-location analysis.",
                "Built interactive heatmaps with Folium, Leaflet, OpenStreetMap, and Taiwan administrative GeoJSON.",
                "Integrated Google Maps Geocoding API and built merchant-address crawling and matching tools.",
                "Automated advertising monitoring with crontab and Line Notify for hourly delivery and open-count reporting.",
              ],
            },
          ],
        },
        {
          title: "Skills",
          entries: [
            {
              title: "Frontend",
              items: [
                "Angular, NgRx, Angular Material, Vue 2/3, Vuetify, Bootstrap, TypeScript, JavaScript, WebSocket.",
              ],
            },
            {
              title: "Backend",
              items: [
                "NestJS, Node.js, Python APIs, GraphQL, REST APIs, unit testing.",
              ],
            },
            {
              title: "Data and Architecture",
              items: [
                "MongoDB, PostgreSQL, MySQL, Redis, Kafka, event-driven architecture, JSON, GeoJSON.",
              ],
            },
            {
              title: "AI-assisted Development",
              items: [
                "ChatGPT, Claude Code, Codex, OpenSpec, specification-driven development.",
              ],
            },
            {
              title: "Infrastructure and Tooling",
              items: [
                "Docker, Docker Compose, Puppeteer, Paged.js, Folium, Leaflet, OpenStreetMap, Google Maps Geocoding API.",
              ],
            },
          ],
        },
        {
          title: "Selected Project",
          entries: [
            {
              title: "IFOC · Intelligent Factory Operations Copilot",
              meta: "Vue 3 · NestJS · MongoDB · Kafka · OpenTelemetry",
              items: [
                "Built an event-driven smart-factory operations platform for machine-state monitoring, event tracking, rule evaluation, alert workflows, and operational dashboards.",
                "Separated immutable event history, current-state projections, alert interpretation, and AI insights using a modular-monolith architecture.",
                "Developed and verified the system with Docker Compose, automated backend tests, API checks, and browser-based end-to-end flows.",
              ],
            },
          ],
        },
        {
          title: "Education",
          entries: [
            {
              title: "AI Big Data Program",
              meta: "Institute for Information Industry, Zhongli · Feb 2020 - Jul 2020",
              items: [
                "Focused on big-data analysis and applied AI foundations.",
              ],
            },
            {
              title: "Bachelor of Business Administration",
              meta: "National Kaohsiung Normal University · 2008 - 2012",
              items: ["Department of Business Management."],
            },
          ],
        },
        {
          title: "Languages",
          entries: [
            {
              title: "Working Languages",
              items: [
                "Mandarin Chinese: native. English: conversational and comfortable reading technical documentation.",
              ],
            },
          ],
        },
      ],
    },
    sections: {
      projects: {
        eyebrow: "Projects",
        title: "Things made and tried",
        description:
          "Selected work, experiments, and small builds that show what has been explored so far.",
      },
      studio: {
        eyebrow: "Studio",
        title: "Notes from the making",
        description:
          "Process notes, implementation thoughts, and small records from building things.",
      },
      writing: {
        eyebrow: "Writing",
        title: "Words outside the studio",
        description:
          "Work reflections, books, films, music, daily life, and thoughts that need a quieter place.",
      },
    },
    footer: "Enjoy lifeSee you somewhere down the road.",
    menu: {
      open: "Open navigation",
      close: "Close navigation",
    },
  },
  zh: {
    siteDescription: "作品、筆記、文字，和一路上慢慢做出來的東西。",
    nav: {
      about: "關於",
      resume: "履歷",
      projects: "作品",
      studio: "工作室",
      writing: "文字",
      cats: "貓貓",
      japanese: "日本語",
      english: "English",
    },
    projectActions: {
      readMore: "閱讀更多",
      backToProjects: "返回作品",
    },
    hero: {
      title: "為生活。",
      lede: "一些作品、一點筆記、拼湊的文字，和一大堆拉哩拉匝的五a某a。",
    },
    about: {
      title: "見與不見的",
      description:
        "一點點的我，一點點的生活，一點點的好奇心，還有一路收藏下來的風景。",
      intro:
        "嗨，我是 Cavalon。這個網站有我的小念頭、小作品、寫下的文字，還有一路上放不掉的種種。",
      body: "我喜歡貓，一百分的喜歡。除了卯咪，我也喜歡閱讀、電影、旅行，還有認真聽著 2000 年的金曲。有時候研究 AI，有時候做點小工具，有時候只是因為一個念頭，就想把它慢慢做成真的。對我來說，每一個興趣，都只是理解世界的另一種方式。",
      heading: "收藏",
      outro:
        "這裡會慢慢收藏我的作品、生活、想法，以及那些讓我駐足片刻的人事物。也許還會有工作、技術、工具、下一個想完成的計畫，但不用急，它們都會在適合的時候，輕輕地出現在這裡。",
    },
    resume: {
      eyebrow: "履歷",
      title: "產品導向軟體工程師",
      description: "全端產品、事件驅動系統與規格驅動的 AI 協作開發。",
      summary:
        "具約五年經驗，能將需求轉化為 Angular／Vue 前端、NestJS／Node.js／Python 後端、資料流程與 Kafka 跨服務整合，並以 AI 工具協助打造可維護、可驗證的產品。",
      links: [
        { label: "Email", href: "mailto:cavalown@gmail.com" },
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/in/yilinghuang-cavalown/",
        },
        { label: "GitHub", href: "https://github.com/cavalown" },
      ],
      highlights: [
        "獨立交付以 Angular、NgRx、Angular Material 與 WebSocket 建置的內部平台完整前端。",
        "從零規劃 SaaS 訂閱後端，涵蓋付款、續約、方案變更、非同步啟用、重試與退款。",
        "使用 ChatGPT、Claude Code、Codex 與 OpenSpec 實踐規格驅動的 AI 協作開發。",
      ],
      sections: [
        {
          title: "經歷",
          entries: [
            {
              title: "Software Engineer",
              meta: "TuringText · 2023 年 8 月 - 現在 · 高雄",
              items: [
                "獨立開發 Angular、NgRx、Angular Material 與 WebSocket 內部專案管理平台完整前端，完成第一版並交付內部使用者測試驗收。",
                "將 Excel 管理流程整合為專案、任務、客戶、產品、價格、帳單、PDF、權限與聊天室等系統化流程。",
                "從零規劃並開發 NestJS、MongoDB 與 Kafka SaaS 訂閱後端，使用 GraphQL 與 REST API，涵蓋信用卡付款、續約、方案升降級、非同步服務啟用、重試與退款。",
                "設計 Kafka 事件驅動工作流程與跨服務補償機制，處理付款、訂閱與服務啟用之間的非同步及異常情境。",
                "因應產品需求變更調整資料模型與訂閱規則，並以單元測試驗證訂閱生命週期、續約及方案變更情境。",
              ],
            },
            {
              title: "Software Engineer",
              meta: "SSMOLab · 2021 年 11 月 - 2023 年 7 月 · 高雄",
              items: [
                "開發後台管理系統前端與流程選擇後端 API。",
                "獨立使用 Vue 3 與 JSON 資料製作超過 300 份保單、合約及服務通知模板。",
                "串接 Puppeteer 渲染 API 產出 HTML／PDF，並使用 Paged.js 製作分頁文件。",
                "完成 Form-to-Document 概念驗證，將網頁表單輸入轉為 PDF 並獲需求方認可。",
              ],
            },
            {
              title: "Data and DevOps Engineer",
              meta: "絡客思行銷科技股份有限公司 · 2021 年 3 月 - 2021 年 9 月 · 台北",
              items: [
                "開發及維護處理手機 App SDK 位置資料與廣告地點分析的 Python API。",
                "使用 Folium、Leaflet、OpenStreetMap 與行政區 GeoJSON 建立互動式熱力圖。",
                "串接 Google Maps Geocoding API，開發商家地址爬蟲與資料比對工具。",
                "以 crontab 與 Line Notify 自動化廣告監控及每小時推送／開啟數量彙報。",
              ],
            },
          ],
        },
        {
          title: "技能",
          entries: [
            {
              title: "Frontend",
              items: [
                "Angular、NgRx、Angular Material、Vue 2/3、Vuetify、Bootstrap、TypeScript、JavaScript、WebSocket。",
              ],
            },
            {
              title: "Backend",
              items: [
                "NestJS、Node.js、Python API、GraphQL、REST API、單元測試。",
              ],
            },
            {
              title: "Data and Architecture",
              items: [
                "MongoDB、PostgreSQL、MySQL、Redis、Kafka、事件驅動架構、JSON、GeoJSON。",
              ],
            },
            {
              title: "AI-assisted Development",
              items: ["ChatGPT、Claude Code、Codex、OpenSpec、規格驅動開發。"],
            },
            {
              title: "Infrastructure and Tooling",
              items: [
                "Docker、Docker Compose、Puppeteer、Paged.js、Folium、Leaflet、OpenStreetMap、Google Maps Geocoding API。",
              ],
            },
          ],
        },
        {
          title: "精選專案",
          entries: [
            {
              title: "IFOC · 智慧製造營運助理系統",
              meta: "Vue 3 · NestJS · MongoDB · Kafka · OpenTelemetry",
              items: [
                "開發事件驅動的智慧工廠營運平台，提供機台狀態監控、事件追蹤、規則判斷、告警流程與營運儀表板。",
                "以模組化單體架構分離不可變事件歷史、目前狀態投影、告警判斷與 AI 洞察。",
                "使用 Docker Compose、自動化後端測試、API 檢查與瀏覽器端流程驗證整套系統。",
              ],
            },
          ],
        },
        {
          title: "學歷",
          entries: [
            {
              title: "AI Big Data 大數據資料分析養成班",
              meta: "中壢資策會 · 2020 年 2 月 - 2020 年 7 月",
              items: ["學習大數據分析與 AI 應用的基礎。"],
            },
            {
              title: "事業經營學系 學士",
              meta: "國立高雄師範大學 · 2008 - 2012",
              items: ["主修事業經營管理。"],
            },
          ],
        },
        {
          title: "語言",
          entries: [
            {
              title: "工作語言",
              items: ["中文：母語。英文：日常會話，可閱讀英文技術文件。"],
            },
          ],
        },
      ],
    },
    sections: {
      projects: {
        eyebrow: "作品",
        title: "做過，也試過的東西",
        description: "一些作品、實驗，和目前為止慢慢探索出來的小建造。",
      },
      studio: {
        eyebrow: "工作室",
        title: "製作過程中的筆記",
        description: "關於軟體、介面、小系統、實作過程與設計決策的紀錄。",
      },
      writing: {
        eyebrow: "文字",
        title: "工作室之外的文字",
        description:
          "工作反思、書、電影、音樂、日常生活，以及那些需要安靜放下來的想法。",
      },
    },
    footer: "See you somewhere down the road.",
    menu: {
      open: "打開導覽",
      close: "關閉導覽",
    },
  },
} satisfies Record<string, unknown>;

export function withLocale(path: string, locale: Locale) {
  if (locale === defaultLocale) {
    return path;
  }

  return `${locales[locale].prefix}${path === "/" ? "/" : path}`;
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "zh" : "en";
}

export function alternatePath(pathname: string, locale: Locale) {
  if (locale === "zh") {
    const withoutPrefix = pathname.replace(/^\/zh(?=\/|$)/, "") || "/";
    return withoutPrefix;
  }

  return withLocale(pathname, "zh");
}
