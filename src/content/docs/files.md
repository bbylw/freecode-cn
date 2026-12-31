# 浏览和编辑项目文件

打开 Files 标签页来查找文件、阅读文件、手动修改并保存，浏览器项目和 freecode Desktop 都适用。

## 打开 Files 标签页

打开 **+** 菜单，选择 **Files**。在 **Project** 面板的 **Overview** 里找到 **Source**，选择文件、点击回复里的文件链接，或在 [Changes](/docs/#review-changes) 里点 **Browse files**，也会打开该标签页。桌面版本地项目中，对话顶部的项目菜单里也有 **Browse files**。

文件树在你阅读的文件旁边。用工具栏里的文件树按钮隐藏或显示它。窄屏上选好某个文件后，文件树会收起。

## 查找文件

- 在文件树里展开文件夹并选择文件。
- 在 Filter 中输入名称的一部分，搜索整个项目。
- 把筛选框旁的菜单从 Files 切到 Changes，只列出最近一次任务动过的文件，按 Modified、Added、Deleted 分组。

在 **Files** 视图里，改动过的文件和包含改动的已折叠文件夹会带彩色圆点。文件上方的路径可以点击，点文件夹名会在文件树中展开该文件夹。

## 编辑和保存

文本文件打开后即可编辑。点进文件直接输入。**Tab** 缩进，**Shift + Tab** 取消缩进。

保存取决于一个设置：从头像菜单打开 **Settings**，选择 **Configuration**，在 **Files** 下找到 **Auto-save files**，它默认开启。

| Auto-save files | 你会看到 | 编辑如何保存 |
| --- | --- | --- |
| 开 | 文件名旁先显示 Saving…，再显示 Saved | 停止输入片刻后，以及离开文件或标签页时 |
| 关 | 文件名旁出现一个圆点和 Save 按钮 | 点 Save 或按 Ctrl + S（Mac 上为 Cmd + S）时 |

要确认保存成功，打开 [Changes](/docs/#review-changes) 或刷新 [Preview](/docs/#preview) 查看你的修改。

适合作为第一次编辑的是一段可见的文字。打开包含应用标题的页面，改一个词，等 **Saved** 出现，然后刷新预览。

## 如果保存失败

文件上方会出现带 **Retry** 的提示。如果文件在你打开后发生了变化，例如智能体在任务中编辑过它，还会出现 **Reload**。选择 **Reload** 会丢弃你未保存的编辑并加载当前文件，所以先把想保留的内容复制出来。

在浏览器或云端项目里，保存文件前请先完成或停止当前任务。桌面版本地项目中，智能体正在处理某个文件时避免同时编辑它。

## 渲染视图

有些文件会以渲染视图打开。用工具栏的切换按钮在两种模式之间切换，在 **Source** 里编辑。

| 文件类型 | 视图 |
| --- | --- |
| Markdown、HTML 和 SVG | 渲染视图和 Source |
| PNG、JPEG 等图片 | Fit 和 Actual size，名称旁显示像素尺寸 |
| PDF | 页面预览 |

## 在其他地方打开文件

点 **Copy path** 复制文件位置。浏览器或云端项目中，**Download** 会保存不超过 10 MB 的文件到电脑。桌面版本地项目中，**Open** 用默认应用打开文件；在 Mac 上点它旁边的箭头可选其他应用。

## 大小限制

| 文件 | 限制 | 超出限制时 |
| --- | --- | --- |
| 文本 | 可编辑上限 256 KB | 标签页显示 Showing part of this file，文件只读 |
| 图片 | 可预览上限 2 MB | 不显示图片，提示 Showing part of this file |
| PDF | 可预览上限 10 MB | 提示 PDF is too large to preview |
| 其他二进制文件 | 不支持预览 | 提示 Preview unavailable |

更大的文件，请[下载源码](/docs/#download-source)或在你的编辑器里打开文件夹。想让智能体帮你改，在[项目对话](/docs/#project-chat)里说明。
