# 在桌面版里使用 Git worktree

在独立的 Git worktree 里开始 freecode Desktop 对话，让智能体在单独的分支和文件夹上工作，完成后再把改动带回来。

## 什么时候适合用 worktree

Git worktree 是同一个代码库的第二个文件夹，检出在独立分支上。在新 worktree 里开始的对话会在这个文件夹里进行编辑。

三种情况适合用 worktree：

- 想尝试较大或有风险的修改，例如“把每个页面都迁移到新的布局组件”，之后再决定是否保留。
- 你有自己未提交的工作，同时想让智能体做别的事。
- 想在同一代码库上同时开两个对话，各自在独立分支上。

对于马上要审查的小改动，直接在工作文件夹里更简单。

## 开始之前

- 使用 freecode Desktop 的本地项目，还没有的话先[打开文件夹](/docs/#desktop)。
- 文件夹本身是 Git 代码库，或位于某个 Git 代码库中。
- 代码库至少有一次提交。没有提交时，freecode 会先让你创建初始提交。

## 在新 worktree 里开始对话

- 在侧边栏点项目上的 **New chat**（如果显示）。也可以选择 **New project**，再选择 **New local project**，然后挑文件夹。开始界面显示 **What should we build in**，后面是项目名。
- 找到消息输入框附近的分支控件，它显示文件夹当前所在的分支。
- 打开它，选择 **New Worktree**，控件现在显示 **New Worktree**。
- 要选择起点，再次打开控件。**Default base** 使用代码库的默认分支（例如 `main`），列表里的任意本地分支也可以。
- 写下提示词并发送。**Creating worktree…** 会显示文件检出的进度，随后打开对话。

freecode 从你选择的基础分支创建名为 `freecode-chat-` 加短 ID 的分支。对话会显示在侧边栏对应项目下。

freecode 会记住你在下一次对话的选择。想回到工作文件夹，打开分支控件并取消 **New Worktree**。

**Default base** 读取的是你电脑上次 fetch 到的默认分支。需要最新提交的话，先在自己的终端运行 `git fetch`。

## 工作文件夹还是 worktree

|  | 现有工作文件夹 | 新 worktree |
| --- | --- | --- |
| 智能体在哪里编辑 | 你打开的文件夹 | freecode 管理的独立文件夹 |
| 分支 | 当前所在分支；在控件里选别的分支会把文件夹切过去 | 从所选基础分支新建的 `freecode-chat-` 分支 |
| 你未提交的改动 | 与智能体的编辑在同一文件夹 | 不受影响 |

要找到 worktree 文件夹，打开对话顶部的项目菜单。**Copy path** 复制位置；Mac 上 **Open in Finder**，其他系统上 **Open path**，会在文件管理器中显示它。

## 把完成的改动带回来

- 在 [Changes](/docs/#review-changes) 里查看并试用结果。[Files 标签页](/docs/#files)显示的是 worktree 里的文件。
- 让智能体提交：“用一句简短的话说明改了什么，然后提交这些更改。”
- 在自己的终端进入工作文件夹并合并分支。

```
git branch --list "freecode-chat-*"
git merge freecode-chat-1a2b3c4d5e6f
```

把分支名换成第一条命令打印出来的名字。如果代码库在 GitHub 上共享，也可以推送分支并开 Pull Request。

如果决定不要这个改动，就让分支保持未合并。

## 归档和恢复

完成后在侧边栏的对话菜单里归档该对话。如果 worktree 里的内容都已提交，freecode 会删除 worktree 文件夹但保留分支；有未提交文件的 worktree 会保留在磁盘上。

之后打开已归档的 worktree 对话会显示 **Restore this chat's worktree to keep working.**，点 **Restore worktree** 会在原位置重新检出该分支。

## 遇到问题时

| 消息 | 该怎么做 |
| --- | --- |
| Make an initial commit before creating a worktree. | 至少提交一个文件，再重新开始对话。 |
| The selected base does not contain this project folder. | 选择包含你打开的文件夹的分支。 |
| The selected branch needs files that Git has not downloaded. | 在 Git 客户端里打开该分支以下载文件，然后重试。 |
| This chat's worktree has moved or is missing. | 把文件夹放回原位置，或开始新对话。 |
