# 为 freecode 设置项目指令和技能

把长期规则写在 `AGENTS.md` 里，在 `.agents/skills` 下添加可复用的技能，并在“个性化”里设置整个账户通用的指令。

## 指令的三个位置

| 位置 | 适用范围 | 何时使用 | 最适合 |
| --- | --- | --- | --- |
| 项目里的 `AGENTS.md` | 单个项目 | 每个任务 | 关于这个代码库的事实和规则 |
| `.agents/skills` 里的技能 | 单个项目 | 用 `$` 点名时 | 有固定步骤的可重复流程 |
| Settings 里的个性化 | 整个账户 | 使用 freecode 模型时，所有项目 | 你希望回复怎样写 |

前两者是项目里的文件，会跟着代码走，在浏览器和桌面版里都可用；个性化保存在你的账户上。

## 在 AGENTS.md 里写项目笔记

freecode 在修改之前会读取项目根目录的 `AGENTS.md`。新建的浏览器项目已经带有一个，标题为 **Project notes**。本地文件夹里需要自己创建这个文件。

保持简短、具体，就像给第一天入职的新同事写说明。

```markdown
# Project notes

- This is a Vite and React app. Use TypeScript for new files.
- Run `npm test` after changing anything in `src/cart`.
- Prices are stored in cents. Never use floating point for money.
- Keep page copy friendly and under two sentences per paragraph.
```

要修改它，可以在 [Files 标签页](/docs/#files)打开，或在对话里直接说：“在 AGENTS.md 里加一条：价格以分为单位存储。”

在桌面版中，使用[已连接服务商](/docs/#models)的对话会运行该服务商自己的工具，由它决定读取哪些指令文件。

想确认它生效，可以发起一个会碰到你规则的任务，看回复是否遵守；问一句“项目笔记里关于测试说了什么？”也是快速的验证方法。

## 添加技能

技能是一个包含 `SKILL.md` 文件的文件夹，放在项目的 `.agents/skills` 下，文件夹名就是技能名。

```
.agents/skills/release-notes/SKILL.md
```

文件以一段简短的文件头开始，后面是具体步骤。

```markdown
---
name: release-notes
description: Draft release notes from the changes since the last tag.
---

1. Run `git log` from the latest tag to HEAD.
2. Group the commits under Added, Changed and Fixed.
3. Write one plain sentence per change, newest first.
4. Save the result to CHANGELOG.md above the previous entry.
```

只有符合以下规则的技能才会被 freecode 列出：

| 部分 | 规则 |
| --- | --- |
| 文件夹名 | 小写字母和数字，单词之间用单个连字符，最长 64 个字符 |
| `name` | 与文件夹名相同 |
| `description` | 一行，最长 1,024 个字符，浏览技能时显示的就是它 |
| 文件大小 | 最大 48 KB |
| 嵌套 | 技能最多可以放在四层文件夹下，例如 `.agents/skills/docs/release-notes/SKILL.md` 也可以 |

技能可以引用所在文件夹里的其他文件，例如模板，智能体会从那里读取。

## 在消息中使用技能

在消息输入框输入 `$` 浏览项目里的技能，或输入 `/skills`。选一个技能，然后写下请求的其余部分。

> 示例提示词
>
> $release-notes 整理 v1.2.0 以来的所有改动

智能体会按照该技能的说明完成任务。一条消息最多可以点名八个技能。

`$freecode-visualize` 是内置技能，用来在回复里生成图表或图示，例如 “$freecode-visualize 用 results.csv 展示每周测试失败数”。

## 电脑上的个人技能

桌面版本地项目还会在你的主目录里查找个人技能，让一个技能服务所有项目。`~/.agents/skills` 和 `~/.freecode/skills` 都会被读取，使用相同的文件夹结构。项目技能与个人技能同名时，使用项目里的版本。

有两点只适用于桌面版：

- 技能对 freecode 的模型和[已连接的服务商](/docs/#models)都有效。
- 在[新 worktree](/docs/#desktop-worktrees)里开始对话时，技能列表来自基础分支已提交的文件，所以新技能要先提交再开启该对话。

浏览器项目和云端项目只读取项目自身的 `.agents/skills` 文件夹。

## 为整个账户设置指令

个性化决定 freecode 的模型在你打开的每个项目里如何回应，适合写风格偏好，例如“每个改动先用一小段话解释再给代码”或“注释里使用英式拼写”。

- 登录后从头像菜单打开 **Settings**，选择 **Configuration**。
- 在 **Responses** 下选择 **Personalization**。
- 写下你的指令（最多 3,000 个字符），然后选择 **Save**。

指令的第一行会显示在 Configuration 的 **Personalization** 下，方便一眼确认是否已设置。

freecode 自己的系统指令排在最前，然后是你项目的规则和你刚提出的请求，个性化填补其余部分。它只对 freecode 的模型生效；桌面版里已连接服务商的对话遵循该服务商自己的设置。

## 该用哪一种

- 关于这个代码库的规则，写在 `AGENTS.md`。
- 偶尔才执行一次的流程，做成技能。
- 关于回复怎么写的偏好，放在个性化里。
