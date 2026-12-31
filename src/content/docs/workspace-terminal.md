# 在工作区运行命令

在浏览器或云端项目里打开 Terminal 标签页，在托管工作区运行第一条命令，并在会话中断后重新连接。

## Terminal 标签页是什么

**Terminal** 标签页在项目的托管工作区里运行命令，也就是智能体编辑文件、运行应用的地方。它属于浏览器项目和 freecode Desktop 中的云端项目。

## 开始之前

- 登录。Terminal 标签页仅对已登录账户可用。
- 打开一个浏览器或云端项目。桌面版本地项目使用电脑自己的终端，见下文。

## 打开终端

点右上角面板开关旁的 **Terminal** 图标。freecode 检查工作区时会显示 **Opening terminal…**。

接下来打开什么取决于项目的运行方式。

- 一行提示符。显示当前文件夹和 `$`，旁边有输入框。输入一条命令并按 Enter，命令及其输出会加入上方的历史记录。
- Linux shell。状态先显示 Connecting…，再显示 Connected to your workspace。像在任何终端里一样输入。

如果看到 **This workspace doesn't have a terminal yet**，在[项目对话](/docs/#project-chat)里请求执行命令，智能体会运行它并把输出显示在 **Ran command** 下。

## 运行第一条命令

从只读命令开始。

```
pwd
ls
```

`pwd` 打印当前所在文件夹，`ls` 列出其中的文件。你应该会看到与 [Files 标签页](/docs/#files)相同的顶层文件。

接着重复智能体已经运行过的命令：在对话里展开回复摘要，打开 **Ran command**，复制命令，例如运行测试的那条。自己运行一遍是确认修复的快捷方式。

会修改文件的命令会像其他编辑一样出现在 [Changes](/docs/#review-changes) 里。对 `rm` 这类删除或覆盖命令要小心，因为终端不会询问就执行。

## 命令等待时

- **Getting things ready to run this.** 工作区正在准备，可能需要一点时间。
- **Your command will run after the agent finishes.** 有任务正在使用工作区，命令会在回复结束后开始。
- **This command may need extra setup.** 点 **Set up and retry** 准备工作区并重新运行命令。
- **Check the terminal before running that command again.** freecode 无法确认命令是否已经开始，先查看输出，确保只运行一次。

这些消息旁出现 **Cancel** 时，点它或按 **Ctrl + C**，可以在命令开始前撤回。

## 重新连接

| 消息 | 该怎么做 |
| --- | --- |
| Restoring your workspace… | 等待，工作区正在唤醒。 |
| Waiting for your workspace… | 继续等待，或点 Retry connection。 |
| The terminal disconnected. Reconnect to continue. | 点 Reconnect。 |
| Terminal connection lost. 或 Terminal session ended. | 点 Reconnect。 |
| Terminal connection failed. | 点 Reconnect；如果持续失败，刷新页面。 |

重新连接会在同一批项目文件上打开新会话。

## 密钥与终端

保存在 **Secrets** 里的值不会进入项目文件和普通 shell 会话，预览和已发布站点会以绑定形式收到它们。[设置 Worker 密钥](/docs/#publish)有详细说明。

## 在桌面版本地项目中

本地项目位于电脑上的文件夹里，所以工作区面板没有 Terminal 标签页。打开对话顶部的项目菜单，选择 **Copy path**，再在 Terminal、PowerShell 或编辑器内置终端里进入该文件夹。也可以让智能体运行命令，在对话里读取输出。
