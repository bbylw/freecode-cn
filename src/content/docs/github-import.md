# 导入 GitHub 代码库

从代码库默认分支的副本开始一个 freecode 项目，并确认导入的是哪个提交。

## 选择代码库

- 在工作区选择 **New project**，然后在提示词下方选择 **Import from GitHub**。在[首页](https://freecode.sh/)则选择 **Connect GitHub**。按提示登录，并选择 freecode 可读取的代码库。
- 在 **Choose a repository** 下输入代码库名称的一部分。每个条目会显示所有者、代码库名、可见性和分支。
- 选择代码库并点 **Import repository**。等导入完成后再让智能体编辑任何内容。

## 检查来源

打开 **+** 菜单，选择 **Project**。在 **Source** 下可以打开代码库链接，或查看导入的提交。选择文件夹可以浏览，选择文件会在 **Files** 里打开。项目拥有默认分支的独立副本，在 freecode 中的编辑只留在该项目里。

要把修改带回你的代码库，请[下载源码](/docs/#download-source)，在本地检查更改后再提交。

如果代码库里有 `AGENTS.md`，或 `.agents/skills` 下有技能，freecode 会在导入的项目里使用它们。见[项目指令与技能](/docs/#project-instructions)。

想在自己的克隆里用 Git 分支工作，可以用 [freecode Desktop](/docs/#desktop) 打开文件夹，让对话在[独立 worktree](/docs/#desktop-worktrees)里运行。

## 如果找不到某个代码库

搜索框只过滤已经加载的代码库。出现 **Load more repositories** 时点它。如果代码库不在你授权的范围内，选择 **Choose more on GitHub**，授予访问权限后回到 freecode。

如果项目打开时导入尚未完成，在对话上方的提示里选择 **Retry import**。

## 分享模板

在公开 GitHub 代码库默认分支的根目录添加 GitHub 认可的 OSI 许可证，以及一个 `freecode.jsonc` 文件。freecode 会先验证这两项，模板才会进入审核。下面这个示例以 Dynamic Worker 启动。

```json
{
  "template": {
    "slug": "worker-starter",
    "title": "Worker starter",
    "kind": "HTTP API starter",
    "description": "A small HTTP API built with web standards.",
    "cover": { "path": "docs/catalog-cover.webp", "caption": "API Starter cover art" },
    "screenshots": [
      {
        "path": "docs/screenshots/api-overview.webp",
        "darkPath": "docs/screenshots/api-overview-dark.webp",
        "caption": "API overview",
        "dimensions": { "width": 1620, "height": 1080 }
      }
    ]
  },
  "workspace": {
    "runtime": "worker"
  }
}
```

如果开发需要 Linux，把 `workspace.runtime` 设为 `"vm"`。还可以添加 `template.homepage`（HTTPS URL），指向在线示例或项目网站。

如果模板需要 Worker 凭据，在根目录 `wrangler.jsonc` 中声明所需的绑定名称。使用该模板的人需要在 **Secrets** 或发布时的安全表单里填入自己的值。[查看 Worker 密钥配置示例](/docs/#publish)。

freecode 从 `template.title` 和 `template.description` 获取展示名称和简介。标题用项目自己的名称，在 `template.kind` 里说明它是什么，例如 “Astro blog template”。搜索结果会同时显示两者。用 `template.cover` 添加封面图作为目录卡片；把重要内容放在中间，以免宽幅裁切时被切掉。模板页的图库最多可在 `template.screenshots` 下放四张应用截图。这两个字段都是可选的；没有封面时，freecode 会显示该模板所属分类的插图。

### 描述项目

每个项目的模板页都有相同的区块，按你的项目实际情况填写。

```jsonc
"overview": {
  "about": "What the project is, what it is built with and who it suits.",
  "useCases": ["A personal blog", "A changelog for a product"],
  "includes": ["Markdown posts", "RSS feed", "Dark mode"]
},
"faq": [
  { "question": "How do I change the colors?", "answer": "Edit the variables in src/styles/theme.css." }
]
```

把这些内容放在 `template` 下。添加 overview 时 `overview.about` 为必填，两个列表可选。`faq` 最多写八条，用人们会搜索的问题，每条用纯文本回答。

### 为模板添加链接

模板上架后，在 README 里加一个按钮，把 `your-slug` 替换为模板的 slug。

```markdown
[![Use on freecode](https://freecode.sh/button.svg)](https://freecode.sh/templates/your-slug)
```

### 推荐图片尺寸

| 图片 | 推荐导出尺寸 |
| --- | --- |
| 目录封面 | 1440 × 600 px（12:5） |
| 图库截图 | 1600 × 900 px（16:9）；想要更高的图库可用 1620 × 1080 px（3:2） |
| 手机截图 | 原生竖屏比例，例如 iPhone Air 的 1260 × 2736 px |

手机截图按手机视口的比例导出为竖屏图片。混合图库中把桌面截图放在最前面。第一张截图的 `dimensions` 决定所有幻灯片的画框大小，默认 16:9。freecode 会按比例缩放截图以填满画框高度；如果截图比画框更宽，则按可用宽度适配。

要启用外观切换，给每张幻灯片都设置 `darkPath`，并用 `path` 指向对应的浅色截图。两张图保持相同尺寸，并展示同一视图。

把 PNG、JPEG、WebP 或 AVIF 图片提交到代码库，用相对路径引用。freecode 会从 GitHub 的 raw 内容主机按与列表相同的提交加载图片。每个路径最长 180 个字符，只能使用字母、数字、句点、下划线和连字符，文件夹之间用 `/`。每条说明最长 120 个字符。

登录后在[模板库](https://freecode.sh/templates)选择 **Submit a template**。表单里最多可建议两个标签，最终展示的标签由审核者决定。每 24 小时最多提交两个代码库，最多两个等待审核。模板通过后，任何人都可以用它开始项目。从 GitHub 同步会更新新项目可用的版本，已有项目保留启动时的副本。
