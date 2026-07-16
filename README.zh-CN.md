<div align="center">

<a href="README.md">English</a> ｜
<a href="README.zh-CN.md">简体中文</a>

# NQBMotoki 的作品集

**本地化工程、工具开发与多语言产品工作流。**

[查看作品集](https://nqbmotoki.github.io/zh-cn/) · [发送邮件](mailto:andrewqli@126.com) · [GitHub 主页](https://github.com/NQBMotoki)

</div>

## 关于我

我是一名专注于本地化工程与工具开发的学生。本仓库通过项目案例展示我在国际化改造、本地化自动化与跨角色交付方面的工作方式。

作品集默认使用英语，并通过语言切换按钮提供完整的简体中文页面。两种语言均有独立且稳定的 URL，方便招聘方直接分享指定页面。

## 精选项目

### Catburglar — 简体中文版

一个五人课程项目，将原生只支持单语言的 Godot 游戏改造成支持英语与简体中文的双语版本。我的工作包括技术国际化、语言和配音切换、翻译资源接入、中文字体与 UI 排版修复。

[项目案例](https://nqbmotoki.github.io/zh-cn/projects/catburglar/) · [源码](https://github.com/NQBMotoki/Catburglar-localization) · [下载版本](https://github.com/NQBMotoki/Catburglar-localization/releases)

### L10n-autotrans

一个由我独立设计的工作流，将批量中文产品文案本地化为英语、日语或法语，并提供术语与长度风险 QA 信号。我负责产品需求和工作流设计，并通过 AI 辅助完成代码实现。

[项目案例](https://nqbmotoki.github.io/zh-cn/projects/l10n-autotrans/) · [源码](https://github.com/NQBMotoki/L10n-autotrans)

## 网站结构

```text
app/
  content.ts                     # 双语内容与项目数据
  components/                    # 共享作品集组件
  en/                            # 英文首页
  zh-cn/                         # 简体中文首页
  [lang]/projects/[slug]/        # 可扩展的双语项目页面
public/images/                   # 项目截图
.github/workflows/deploy.yml     # GitHub Pages 自动部署
```

未来新增项目时，只需在 `app/content.ts` 中添加共享数据和双语文案，将 slug 加入 `projectSlugs`，并把截图放入 `public/images/`。

## 本地开发

需要 Node.js 22.13+ 和 pnpm。

```bash
pnpm install
pnpm dev
```

生成用于 GitHub Pages 的静态网站：

```bash
pnpm build
```

构建结果位于 `out/`。

## 部署

每当 `main` 分支更新时，GitHub Actions 会自动构建并部署到 GitHub Pages。如果仓库没有自动启用 Pages，请在仓库设置中将 Pages 来源选择为 **GitHub Actions**。

## 许可证

[MIT](LICENSE)
