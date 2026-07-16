<div align="center">

<a href="README.md">English</a> ｜
<a href="README.zh-CN.md">简体中文</a>

# NQBMotoki’s Portfolio

**Localization engineering, tooling, and multilingual product workflows.**

[View portfolio](https://nqbmotoki.github.io) · [Email](mailto:andrewqli@126.com) · [GitHub profile](https://github.com/NQBMotoki)

</div>

## About

I am a student focused on localization engineering and tooling. This repository presents case studies that show how I approach internationalization retrofits, localization automation, and cross-functional delivery.

The portfolio is English-first, with complete Simplified Chinese pages available through the language switcher. Each language uses its own stable URL so a recruiter can share a specific page directly.

## Selected projects

### Catburglar — Simplified Chinese Edition

A five-person course project that retrofitted a single-language Godot game into a bilingual English and Simplified Chinese release. My work covered the technical internationalization, language and voice switching, translation-resource integration, Chinese fonts, and UI layout fixes.

[Case study](https://nqbmotoki.github.io/en/projects/catburglar/) · [Source](https://github.com/NQBMotoki/Catburglar-localization) · [Releases](https://github.com/NQBMotoki/Catburglar-localization/releases)

### L10n-autotrans

An independently designed workflow for localizing batches of Chinese product copy into English, Japanese, or French, with terminology and length-risk QA signals. I owned the product requirements and workflow design, and implemented the application with AI-assisted development.

[Case study](https://nqbmotoki.github.io/en/projects/l10n-autotrans/) · [Source](https://github.com/NQBMotoki/L10n-autotrans)

## Site structure

```text
app/
  content.ts                     # bilingual content and project data
  components/                    # shared portfolio components
  en/                            # English homepage
  zh-cn/                         # Simplified Chinese homepage
  [lang]/projects/[slug]/        # scalable bilingual case-study routes
public/images/                   # project screenshots
.github/workflows/deploy.yml     # GitHub Pages deployment
```

To add another project, add its shared data and bilingual copy in `app/content.ts`, include its slug in `projectSlugs`, and place its screenshots under `public/images/`.

## Local development

Requires Node.js 22.13+ and pnpm.

```bash
pnpm install
pnpm dev
```

Create the production-ready static export with:

```bash
pnpm build
```

The exported site is written to `out/`.

## Deployment

The workflow deploys the static export to GitHub Pages whenever the `main` branch is updated. In the repository settings, select **GitHub Actions** as the Pages source if it is not selected automatically.

## License

[MIT](LICENSE)
