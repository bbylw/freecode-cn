# 选择模型

切换对话使用的模型，查看它用的是哪份额度，并在 freecode Desktop 里接入你自己的 Claude Code、Codex 或 Antigravity 套餐。

## 为对话切换模型

模型选择器位于消息输入框内，显示当前使用的模型名称。点它并从列表中选择另一个模型。也可以在空的消息输入框里输入 `/model` 并按 **Enter**。

选择只属于当前对话，所以两个对话可以使用不同的模型。任务运行期间选择器不可用，等回复结束或选择 **Stop** 后再切换。

比较两个模型的一个好办法，是在不同对话里问它们同一个小问题，例如“用五句话解释这个项目的主文件是做什么的”。

## 列表里显示什么

列表里是 freecode 目前免费提供的模型，使用它们不需要 API 密钥，也不需要付费。模型阵容会随时间变化，有时打开工作区时会看到新模型的上线介绍。

新对话在 Muse Ember 1.1 可用时默认使用它。

## 模型与你的额度

每个免费提供的模型都从你账户上的额度中扣减。

- 每日额度覆盖标准模型。多个模型共用时，标签会显示 **Shared daily allowance** 并列出这些模型。
- 推广额度在模型限时推广时出现，有独立的计量条和重置时间，与每日额度分开。

查看剩余量：点侧边栏底部的头像。想看更详细的信息，打开 **Settings** 并选择 **Usage**，或在消息输入框输入 `/usage`。**Allowances** 会列出每份额度、覆盖的模型、剩余百分比以及距离重置的时间。[额度说明](/docs/#usage-limits)介绍了额度用完后的情况。

## 在桌面版里使用自己的套餐

在 Mac 上，freecode Desktop 可以通过你已有的编程套餐运行对话，目前适用于本地项目。云端对话始终使用 freecode 的模型。

| 服务商 | 使用的套餐 |
| --- | --- |
| Claude Code | Claude Pro、Max 或 Team 套餐，或 Anthropic API 账户 |
| Codex | ChatGPT Plus、Pro 或 Team 套餐，或 OpenAI API 账户 |
| Antigravity | Google Antigravity CLI 订阅 |

freecode 会在你的电脑上运行各服务商官方的命令行工具，绝不会保存你的凭据。

### 连接服务商

- 登录 freecode Desktop，打开 **Settings**，再选择 **Providers**。模型选择器里的 **Add other providers** 也会打开同一页面。
- 在 **Add other providers** 下找到该服务商。如果状态显示 **CLI not installed**，点 **Install**，复制显示的命令并在自己的终端里运行。
- 点 **Refresh**，此时状态会显示 CLI 已安装。
- 点 **Connect** 并完成登录。有的服务商会打开浏览器，有的要求把授权码粘贴回 **Settings**。设置步骤里也会给出可以在终端运行的登录命令。
- 状态变为 **Connected** 后，打开一个本地对话，点模型选择器，在左侧选择服务商，再选它的某个模型。

想切回去，打开模型选择器，选择 **Freecode** 和一个模型。要断开 Claude Code 或 Codex，在 **Providers** 里点它旁边的 **Sign out**。

### 使用自己的套餐会有什么不同

|  | freecode 的模型 | 已连接的服务商 |
| --- | --- | --- |
| 费用 | 免费 | 通过你在该服务商的套餐计费 |
| 限制 | 你的 freecode 额度 | 该服务商套餐的限制 |
| 适用位置 | 浏览器和桌面版 | Mac 桌面版里的本地对话 |
| 用量显示位置 | **Settings** 里的 **Usage** 下的 **Allowances** | **Settings** 里的 **Usage** 下的 **Connected providers** |
| [个性化](/docs/#project-instructions) | 生效 | 不生效 |

**Connected providers** 会显示每个已登录工具上报的用量窗口、剩余百分比和重置时间。点那里的 **Refresh** 获取最新读数。
