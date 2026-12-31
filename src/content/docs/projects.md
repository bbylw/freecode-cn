# 查找和管理项目

项目会把对话、源文件和运行中的预览放在一起。了解工作区布局，并找回较早的项目。

## 项目里有什么

托管项目把对话、源文件和预览放在一起。后续请求作用在同一批文件上，所以你可以分多次完成一个应用。在[桌面版本地项目](/docs/#desktop)中，文件保存在电脑上的文件夹里。

要新建项目，[在浏览器里创建](/docs/#browser-projects)或[导入 GitHub 代码库](/docs/#github-import)。要继续已有项目，打开[工作区](https://freecode.sh/app)并在侧边栏选择它。

## 熟悉工作区

项目列在左侧边栏，对话占据中间区域，右侧的工作区面板放着已打开工具的标签页，首先是 **Preview**。

![行李打包清单项目：左侧项目列表、中间对话、右侧预览](/docs/img/workspace.png)

点标签页旁的 **+** 可以打开其他工具。在 **Files** 里，可以在面板顶部的 **Browse files** 和 **Changes** 之间切换。在 **Project** 里，同样的控件用于切换 **Overview**、**Site** 和 **Secrets**。点标签页的 **×** 关闭它，或点右上角按钮隐藏整个面板。

![Add workspace 标签菜单，包含 Side chat、Preview、Files 和 Project](/docs/img/workspace-tabs.png)

| 工具 | 用途 |
| --- | --- |
| Preview | [试用运行中的应用](/docs/#preview)，切换到手机尺寸，或在新标签页打开。 |
| Changes | [查看上一个任务改了什么](/docs/#review-changes)，并恢复单个文件。 |
| Files | [浏览项目、阅读并手动编辑文件](/docs/#files)。图片、PDF、Markdown、HTML 和 SVG 可渲染显示。 |
| Project | 查看存储和最近保存时间、浏览文件夹，或[下载源码](/docs/#download-source)。在 Source 下选择文件会在 Files 中打开。GitHub 导入会显示原始代码库和提交。 |
| Site | [把项目发布到网上](/docs/#publish)、更新站点或下线。 |
| Secrets | 为预览和已发布站点保存 API 密钥等私密值。见 [Worker 密钥](/docs/#publish)。登录后可用。 |
| Terminal | 点右上角终端图标，[在项目工作区运行命令](/docs/#workspace-terminal)。登录后可用。 |
| Side chat | 在独立面板里询问当前对话的问题。登录后可用。 |
| Agents | 对话有子智能体时，右上角会出现 Agents 图标。实心圆点表示有任务在运行，圆环表示有任务排队。点某个智能体查看其活动。 |

对话下方的消息输入框用来[提出修改](/docs/#project-chat)、附加截图、语音输入、[选择模型](/docs/#models)或停止当前任务。

在 freecode Desktop 中，本地项目的面板有 **Changes**、**Files**、**Browser**、**Agents** 和 **Side chat**。

## 查找项目

点侧边栏顶部的 **Search projects**，输入名称的一部分。右键或长按项目并选择 **Pin project**，把它固定在侧边栏顶部。指向某段对话并选择 **Pin chat**，把它固定在该项目顶部。

如果项目或对话不见了，从侧边栏底部的头像菜单打开 **Settings**，在 **Archived projects** 或 **Archived chats** 下找到它并选择 **Restore**。

## 使用多个对话

在 **Settings** 中选择 **Configuration**，把 **Multiple chats per project** 设为 **Cloud only**、**Local only** 或 **Cloud and local**。在侧边栏选择一个文件夹即可显示它的对话。指向文件夹并选择 **New chat**，或在右键 / 长按菜单里找到它。在消息输入框输入 `/new` 也能新建对话。在对话上打开同样的菜单，可以看到固定、重命名和归档操作。

每段对话有自己的聊天记录和[模型选择](/docs/#models)。在桌面版中，本地 Git 项目的对话还可以在[独立 worktree](/docs/#desktop-worktrees)里启动。

## 重命名、归档或删除项目

打开项目，点对话顶部的项目名称打开项目菜单。

- 重命名项目：输入新名称并选择 **Save name**。新名称会显示在对话上方和侧边栏中。
- 归档项目：将项目从侧边栏隐藏，之后可以恢复。
- 删除项目：永久删除项目、对话、文件以及已发布的站点，无法撤销；如果以后可能还要用，请先[下载源码](/docs/#download-source)。

## 分享你的作品

托管项目在发布前保持私密。想要公开链接时打开 [Publish](/docs/#publish) 标签页。要把代码本身给别人，打开 **Project** 标签页并选择 **Download source**。
