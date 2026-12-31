# 安装 freecode Desktop

下载 freecode Desktop，打开本地项目文件夹或云端项目，并更新应用。

## 安装应用

打开[下载页](https://freecode.sh/download)选择你的版本。

- Mac（Apple 芯片）：打开 DMG，把 freecode 拖进“应用程序”。
- Windows x64：运行安装包。如果下载的是 ZIP，先完整解压再打开 `freecode.exe`。
- Ubuntu 和 Debian x64：安装 `.deb` 包，从应用菜单打开 freecode。
- Arch Linux x64：选择 Arch Linux，用 `sudo pacman -U` 安装下载的 `.pkg.tar.zst`。
- 便携版 Linux x64：解压整个压缩包，在解压出的 `freecode` 文件夹里运行 `./freecode`。便携版需要 Chromium 的用户命名空间沙箱。

没有适合你电脑的版本？可以[直接在浏览器里使用 freecode](/docs/#browser-projects)。

## 打开文件夹

登录后选择 **New project**，再选择 **New local project**，挑一个存放项目的文件夹。新项目可以先建一个空文件夹。智能体会编辑该文件夹里的文件，所以提修改前先确认路径。

对于不熟悉的项目，先从提问开始：“哪个文件设置页面标题？改之前先告诉我它在哪。”

## 本地项目和云端项目

**New project** 提供两种项目。

| 类型 | 运行位置 | 你会得到 |
| --- | --- | --- |
| New local project | 电脑上的文件夹 | 智能体直接编辑你的文件。工作区面板有 Changes、Files、Browser、Agents 和 Side chat。 |
| New cloud project | 托管工作区 | 与在 freecode.sh 打开的相同项目，带[预览](/docs/#preview)、[发布](/docs/#publish)和 [Terminal 标签页](/docs/#workspace-terminal)。 |

两种项目共用一个侧边栏，来回切换无需重新登录。

## 选择审批程度

本地对话中，消息输入框里的控件决定智能体可以不询问就做什么。

| 设置 | 含义 |
| --- | --- |
| Full access | 在沙箱外运行命令、编辑文件都不询问 |
| Ask for approval | 命令或文件访问需要权限时暂停 |

在存放尚未备份的工作的文件夹里，先用 **Ask for approval**。

## 接下来可以尝试

- 在 Files 标签页[浏览和编辑文件](/docs/#files)，也可以在你自己的应用里打开任何文件。
- [在 Git worktree 里开始对话](/docs/#desktop-worktrees)，把较大的修改放在独立分支上。
- [选择模型](/docs/#models)。在 Mac 上还可以接入你已有的 Claude Code、Codex 或 Antigravity 套餐。
- [添加项目指令和技能](/docs/#project-instructions)，让每段对话都从你的规则开始。
- 处理长任务时，在 **Settings** 里打开 **Configuration**，再选择 **This computer**，开启 **Chat completion notifications** 或 **Prevent sleep while running**。
- 同一台电脑上打开 Discord 时，应用打开期间你的资料会显示 “Coding with freecode”，不会提及你的项目或文件名。在同一位置关闭 **Show on Discord** 即可隐藏。

## 更新应用

有更新就绪时，侧边栏会出现 **Update**，点它再点 **Restart to update**。更新期间本地对话会暂停，重启后 freecode 会尝试恢复。

- Mac 和 Windows：更新在后台下载，重启时安装。
- Linux x64：支持更新的版本会在后台下载并校验更新，重启时自动安装，无需手动命令或输入密码——无论你是用 `.deb`、Arch `pacman`、AUR 还是便携版 `.tar.gz` 安装的。原安装文件夹保持不变，`apt`、`pacman` 和本地文件都保持干净；之后用 `apt` 或 `pacman` 升级时，freecode 会直接切换到更新的系统包并清理旧的覆盖层。如果你在加入更新器之前装过较旧的 Linux 版本，请安装一次最新版本（已有 APT 源的话运行 `sudo apt upgrade`）。

在 Ubuntu 和 Debian x64 上，`/etc/apt/sources.list.d/freecode.sources` 也让系统的软件更新器或 `sudo apt update && sudo apt upgrade` 能和其他包一起更新 freecode。无人值守安装取决于系统设置。要关闭该软件源，在该文件里加上 `Enabled: no`。

如果较旧的 `.deb` 不包含这个文件，安装更新的 `.deb` 会自动添加，也可以手动添加软件源：

```
(
  set -e
  dir=$(mktemp -d)
  trap 'rm -rf "$dir"' EXIT
  cd "$dir"
  base=https://releases.freecode.sh/native/desktop-linux
  curl -fsS "$base/freecode-desktop.asc" -o freecode-desktop.asc
  curl -fsS "$base/freecode.sources" -o freecode.sources
  echo '8a3cbab71c5b814ee7ca3ed7921e65258254cf0c4d9a794121c400240fed2cf3  freecode-desktop.asc' | sha256sum -c -
  echo 'd026f87ca7211bffafeea72a5dacb155b5b15619f9c17f153a523f42e2590be2  freecode.sources' | sha256sum -c -
  sudo install -m 644 freecode-desktop.asc /usr/share/keyrings/
  sudo install -m 644 freecode.sources /etc/apt/sources.list.d/
  sudo apt update
)
```

如果你的版本没有更新器（例如便携版 Windows ZIP、Nix 或 Flatpak），通过包管理器更新，或安装最新的下载包。项目和登录信息与应用程序分开保存，不会丢失。
