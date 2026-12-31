# 免费使用与每日额度

了解是否需要 API 密钥、达到每日额度后会发生什么，以及如何使用重置。

## 我需要 API 密钥吗？

不需要。用 freecode 账户登录即可，不用购买模型点数，也不用填服务商的 API 密钥。想了解这与付费工具的区别，可以阅读 [freecode 对比 Claude Code](https://freecode.sh/comparisons/claude) 或 [freecode 对比 Codex](https://freecode.sh/comparisons/codex)。

如果你已经为 Claude Code、Codex 或 Antigravity 付费，Mac 上的 freecode Desktop 可以通过该套餐运行本地对话，这些对话会计入对应服务商的额度。见[在桌面版里使用自己的套餐](/docs/#models)。

## 达到额度后会怎样？

每日额度从你第一次向 DeepSeek 这类每日模型发出请求起，24 小时后重置。重置后，下一次请求会开启新的 24 小时窗口。较长的任务会消耗更多余额。

## 查看剩余量

工作区侧边栏底部头像外的圆环显示每日额度的剩余量。点头像打开资料菜单，**Daily allowance** 会给出百分比。

想看更详细的信息，在该菜单里选择 **Settings** 并打开 **Usage**，或在消息输入框输入 `/usage`。

| 区块 | 显示内容 |
| --- | --- |
| Allowances | 每份额度、覆盖的模型、剩余百分比以及距离重置的时间 |
| Cloud project time | 云端项目剩余的总时长，以及你所在时区的重置时间。当天使用或预留过云端时长后才会出现 |
| Connected providers | 桌面版中，已连接的 Claude Code、Codex 或 Antigravity 套餐上报的限额 |
| Activity | 你最近的 token 用量 |
| Account storage | 项目存储已使用的空间 |

## 为什么还有 AI 用量，云端项目却停了？

云端项目每个账户每天共享 8 小时运行时长，按 UTC 零点重置。运行中的项目会提前预留时长，停止时退还未使用的时间。如果剩余时间不足以开启新会话，可能会看到额度提示。

想在电脑上继续工作，请[下载源码](/docs/#download-source)，解压后[在桌面版打开文件夹](/docs/#desktop)。本地项目不消耗云端时长，但本地副本的修改不会自动同步回去。

## 模型推广怎么算？

打开 [Account](https://freecode.sh/account)，选择 **Usage** 查看你的优惠。列在 **Shared daily allowance** 下的模型共用同一份余额，模型推广则是单独的。

- **Promo allowance** 显示该模型的余额，以及已安排的下次重置时间。
- **One-time allowance** 不会在每日重置时回满。
- **Unlimited** 适用于在显示的时间之前用该模型开始的新对话。优惠结束后，开始新对话前先查看每日额度。

每日重置不会让推广额度回满，也不会延长它的截止时间。[选择模型](/docs/#models)介绍了如何切换。

## 使用重置

打开 [Account](https://freecode.sh/account)，选择 **Rewards**，找到 **Usage resets**。在 **Available** 下点 **Claim reset**，再点 **Use reset** 确认。这会把每日余额恢复满，但不改变计划的重置时间，原本剩余的额度不会保留。**History** 列出你用过的重置记录。

## 为什么会出现赞助卡片？

赞助卡片用来支付免费访问的成本。它们在界面里有明确标注，绝不会写进你的项目文件。[常见问题](https://freecode.sh/faq)里有更多关于 freecode 如何保持免费的说明，[隐私政策](https://freecode.sh/privacy)解释了会话数据如何被使用。

如果工作区提示你的广告拦截器，请[允许 freecode 展示广告](/docs/#allow-ads)并刷新。
