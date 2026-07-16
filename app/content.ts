export type Locale = "en" | "zh-cn";
export type ProjectSlug = "catburglar" | "l10n-autotrans";

export const locales: Locale[] = ["en", "zh-cn"];
export const projectSlugs: ProjectSlug[] = ["catburglar", "l10n-autotrans"];

export const profile = {
  name: "NQBMotoki",
  email: "andrewqli@126.com",
  github: "https://github.com/NQBMotoki",
  avatar: "https://github.com/NQBMotoki.png?size=240",
};

const sharedProjects = {
  catburglar: {
    slug: "catburglar" as const,
    sourceUrl: "https://github.com/NQBMotoki/Catburglar-localization",
    releaseUrl: "https://github.com/NQBMotoki/Catburglar-localization/releases",
    cover: "/images/catburglar/homepage.png",
    images: [
      "/images/catburglar/homepage.png",
      "/images/catburglar/briefing.png",
      "/images/catburglar/in-game.png",
    ],
    tags: ["Godot 4.2", "GDScript", "PO", "Game localization", "I18n"],
  },
  "l10n-autotrans": {
    slug: "l10n-autotrans" as const,
    sourceUrl: "https://github.com/NQBMotoki/L10n-autotrans",
    cover: "/images/l10n-autotrans/homepage.png",
    images: [
      "/images/l10n-autotrans/homepage.png",
      "/images/l10n-autotrans/process.png",
      "/images/l10n-autotrans/output.png",
    ],
    tags: ["Python", "Streamlit", "LLM APIs", "Localization QA", "pandas"],
  },
};

export const copy = {
  en: {
    meta: {
      title: "NQBMotoki’s Portfolio — Localization Engineering & Tooling",
      description:
        "Portfolio of NQBMotoki, a student focused on localization engineering, tooling, and multilingual product workflows.",
    },
    nav: { work: "Work", capabilities: "Capabilities", contact: "Contact" },
    languageLabel: "简体中文",
    hero: {
      eyebrow: "Localization engineering · Project management",
      titleLead: "I make products",
      titleAccent: "feel native.",
      intro: "A student focused on localization engineering and tooling.",
      detail:
        "I bridge language, product thinking, and implementation—turning single-language experiences into systems that work across markets.",
      primaryCta: "Explore my work",
      secondaryCta: "Get in touch",
      availability: "Open to localization engineering and project management roles",
    },
    stats: [
      { value: "02", label: "Case studies" },
      { value: "04", label: "LLM providers integrated" },
      { value: "03", label: "Target languages in tooling" },
    ],
    work: {
      eyebrow: "Selected work",
      title: "Two ways I approach localization.",
      intro:
        "One project retrofits internationalization into a shipped game. The other turns a recurring localization problem into a practical tool.",
      caseStudy: "Read case study",
      viewSource: "View source",
      download: "Download release",
    },
    capabilities: {
      eyebrow: "What I bring",
      title: "Language awareness, backed by implementation.",
      items: [
        {
          number: "01",
          title: "Internationalization retrofit",
          text: "Auditing UI, scripts, assets, fonts, and audio to turn a single-language product into a maintainable multilingual system.",
        },
        {
          number: "02",
          title: "Localization tooling",
          text: "Designing practical workflows that combine translation, terminology, QA signals, provider integrations, and exportable results.",
        },
        {
          number: "03",
          title: "Project thinking",
          text: "Defining requirements, working across roles, tracking edge cases, and carrying a localization feature through to a complete deliverable.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s make the next product work everywhere.",
      text: "If you are hiring for localization engineering or localization project management, I’d be glad to talk.",
      cta: "Email me",
    },
    footer: "Designed and built by NQBMotoki.",
    projects: {
      catburglar: {
        ...sharedProjects.catburglar,
        title: "Catburglar — Simplified Chinese Edition",
        kicker: "Game localization · Course project",
        role: "Localization Engineer",
        period: "May 2026 — Jun 2026",
        summary:
          "Retrofitted a Godot stealth game that had no native language switching into a bilingual English and Simplified Chinese release.",
        metrics: ["EN + zh-CN", "Bilingual voice-over", "5-person team", "1 month"],
        challengeTitle: "The challenge",
        challenge:
          "This was not a string-replacement task. The original game was built for one language, so its UI scenes, dialogue flow, settings, fonts, and voice assets first had to become internationalization-ready without disrupting gameplay.",
        contributionTitle: "What I owned",
        contributions: [
          "Audited UI and scripted text to decide what needed to become translatable.",
          "Integrated Godot translation resources and added an English / Simplified Chinese language setting.",
          "Implemented automatic English and Chinese voice-over switching for 18 lines.",
          "Integrated Chinese fonts and fixed briefing overflow, menu spacing, and related layout issues.",
          "Managed engineering fixes through branches and pull requests within the five-person team.",
        ],
        outcomeTitle: "Outcome",
        outcome:
          "The team delivered a downloadable bilingual build and completed a full playthrough. Localization QA was owned by a teammate; my role focused on the technical internationalization and localization integration.",
        galleryTitle: "The localized experience",
        imageCaptions: [
          "Simplified Chinese title screen",
          "Localized mission briefing and objectives",
          "In-game dialogue, subtitles, objectives, and UI",
        ],
      },
      "l10n-autotrans": {
        ...sharedProjects["l10n-autotrans"],
        title: "L10n-autotrans",
        kicker: "Localization tooling · Independent project",
        role: "Product Designer & Builder",
        period: "Jun 2026 — Jul 2026",
        summary:
          "A locally runnable workflow that turns batches of Chinese product copy into English, Japanese, or French localized output with automatic QA signals.",
        metrics: ["zh-CN → EN / JA / FR", "4 providers + Mock", "Solo project", "1 week"],
        challengeTitle: "The opportunity",
        challenge:
          "Useful tools that combine Chinese-source translation and post-translation QA are hard to find. I designed one workflow where an LLM generates localized copy, while deterministic checks surface length and terminology risks for review.",
        contributionTitle: "What I designed",
        contributions: [
          "Defined the requirements and end-to-end product workflow independently.",
          "Designed editable batch input, CSV / Excel import, copy-type context, and terminology mapping.",
          "Connected DeepSeek, OpenAI, Anthropic, and OpenRouter, with Mock mode and fallback behavior.",
          "Combined model output with length-risk, UI-width, terminology, and overall-status checks.",
          "Structured results for review and CSV, Excel, or JSON export.",
        ],
        outcomeTitle: "Build approach",
        outcome:
          "I owned product definition and workflow design, and implemented the application with AI-assisted development. The result is a modular portfolio demo that remains usable without an API key through Mock mode.",
        galleryTitle: "From source copy to QA output",
        imageCaptions: [
          "Editable batch input and provider configuration",
          "Terminology mapping and localization workflow",
          "Reviewable translation and QA results",
        ],
      },
    },
  },
  "zh-cn": {
    meta: {
      title: "NQBMotoki 的作品集 — 本地化工程与工具开发",
      description: "NQBMotoki 的本地化工程、工具开发与多语言产品工作流作品集。",
    },
    nav: { work: "作品", capabilities: "能力", contact: "联系" },
    languageLabel: "English",
    hero: {
      eyebrow: "本地化工程 · 本地化项目管理",
      titleLead: "让产品在目标市场中",
      titleAccent: "自然落地。",
      intro: "一名专注于本地化工程与工具开发的学生。",
      detail: "我连接语言、产品思维与技术实现，把单语言体验改造成能够服务不同市场的系统。",
      primaryCta: "查看作品",
      secondaryCta: "联系我",
      availability: "正在寻找本地化工程与本地化项目管理机会",
    },
    stats: [
      { value: "02", label: "项目案例" },
      { value: "04", label: "已接入 LLM Provider" },
      { value: "03", label: "工具支持目标语言" },
    ],
    work: {
      eyebrow: "精选作品",
      title: "从两个方向解决本地化问题。",
      intro: "一个项目为已有游戏补上国际化能力，另一个项目把重复出现的本地化需求变成实用工具。",
      caseStudy: "查看项目案例",
      viewSource: "查看源码",
      download: "下载游戏版本",
    },
    capabilities: {
      eyebrow: "我的能力",
      title: "理解语言，也能完成技术落地。",
      items: [
        {
          number: "01",
          title: "国际化改造",
          text: "审查 UI、脚本、资源、字体和音频，把单语言产品改造成可维护的多语言系统。",
        },
        {
          number: "02",
          title: "本地化工具",
          text: "设计结合翻译、术语、QA 信号、模型服务与结果导出的实际工作流。",
        },
        {
          number: "03",
          title: "项目思维",
          text: "定义需求、跨角色协作、跟踪边界情况，并把本地化功能推进到可交付状态。",
        },
      ],
    },
    contact: {
      eyebrow: "联系",
      title: "一起让下一个产品走向更多市场。",
      text: "如果你正在招聘本地化工程师或本地化项目经理，欢迎与我联系。",
      cta: "发送邮件",
    },
    footer: "由 NQBMotoki 设计并开发。",
    projects: {
      catburglar: {
        ...sharedProjects.catburglar,
        title: "Catburglar — 简体中文版",
        kicker: "游戏本地化 · 课程项目",
        role: "本地化工程师",
        period: "2026.05 — 2026.06",
        summary: "将一款原生不支持语言切换的 Godot 潜行游戏改造成支持英语和简体中文的双语版本。",
        metrics: ["英语 + 简体中文", "双语配音", "5 人团队", "1 个月"],
        challengeTitle: "项目挑战",
        challenge:
          "这不是简单的字符串替换。原版游戏只为一种语言开发，因此必须先改造 UI 场景、对话流程、设置、字体与配音资源，使其支持国际化，同时不能破坏原有玩法。",
        contributionTitle: "我的工作",
        contributions: [
          "审查 UI 与脚本文本，判断哪些内容需要进行可翻译化改造。",
          "接入 Godot 翻译资源，并添加英语 / 简体中文语言设置。",
          "为 18 条语音实现英语与中文配音的自动切换。",
          "接入中文字体，修复任务简报溢出、菜单间距等排版问题。",
          "在五人团队中通过分支与 Pull Request 管理工程修改。",
        ],
        outcomeTitle: "项目成果",
        outcome:
          "团队交付了可下载的双语版本，并完成完整通关测试。本地化 QA 由团队中的 QA 成员负责；我的职责集中在技术国际化与本地化集成。",
        galleryTitle: "本地化后的游戏体验",
        imageCaptions: ["简体中文标题界面", "本地化后的任务简报与目标", "游戏内对话、字幕、目标与 UI"],
      },
      "l10n-autotrans": {
        ...sharedProjects["l10n-autotrans"],
        title: "L10n-autotrans",
        kicker: "本地化工具 · 独立项目",
        role: "产品设计与开发",
        period: "2026.06 — 2026.07",
        summary: "一个可在本地运行的工作流，将批量中文产品文案本地化为英语、日语或法语，并自动生成 QA 信号。",
        metrics: ["简中 → 英 / 日 / 法", "4 个 Provider + Mock", "独立项目", "1 周"],
        challengeTitle: "问题与机会",
        challenge:
          "互联网上缺少同时覆盖中文源文翻译与译后 QA 的好用工具。我设计了一套工作流：由大模型生成本地化文案，再通过确定性检查暴露长度与术语风险，供人工复核。",
        contributionTitle: "我的设计",
        contributions: [
          "独立定义需求和端到端产品流程。",
          "设计可编辑批量输入、CSV / Excel 导入、文案类型上下文和术语字段映射。",
          "接入 DeepSeek、OpenAI、Anthropic 和 OpenRouter，并提供 Mock 与失败降级。",
          "将模型产出与长度、UI 宽度、术语及总体状态检查结合。",
          "将结果整理为可复核界面，并支持 CSV、Excel 与 JSON 导出。",
        ],
        outcomeTitle: "开发方式",
        outcome:
          "我负责产品定义和工作流设计，并通过 AI 辅助完成代码实现。最终成果是一个结构模块化的作品集 Demo，并可通过 Mock 模式在没有 API Key 的情况下完整演示。",
        galleryTitle: "从中文源文到 QA 结果",
        imageCaptions: ["可编辑批量输入与 Provider 配置", "术语映射与本地化流程", "可复核的翻译与 QA 结果"],
      },
    },
  },
} as const;

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function isProjectSlug(value: string): value is ProjectSlug {
  return projectSlugs.includes(value as ProjectSlug);
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "zh-cn" : "en";
}
