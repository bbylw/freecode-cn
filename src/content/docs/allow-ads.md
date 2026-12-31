# 允许 freecode 展示广告

为 freecode.sh 关闭广告拦截器，刷新页面，继续写刚才的提示词。

## 当 freecode 要求你允许广告

如果工作区显示 **Allow ads to keep building**，点 **Show me how**，会打开针对你浏览器的步骤，下面也列出了同样的内容。

你只需要在这个站点允许广告，拦截器在其他网站上照常工作。

### Chrome

![Chrome 图标](/docs/img/browsers/chrome.png)

- 点工具栏的拼图图标（扩展程序），然后点你的广告拦截器。
- 对 freecode.sh 关闭该扩展。

### Edge

![Edge 图标](/docs/img/browsers/edge.png)

- 点工具栏的拼图图标（扩展程序），然后点你的广告拦截器。
- 对 freecode.sh 关闭该扩展。

### Arc

![Arc 图标](/docs/img/browsers/arc.svg)

- 点地址栏右侧的站点控制按钮，然后点你的广告拦截器。
- 对 freecode.sh 关闭该扩展。

### Firefox

![Firefox 图标](/docs/img/browsers/firefox.png)

- 点工具栏中的广告拦截器。如果看不到，先点拼图图标（扩展程序）。
- 对 freecode.sh 关闭该扩展。

**浏览器自带保护**

- 点地址栏左侧的盾牌。
- 关闭 “Enhanced Tracking Protection” 开关，它只对当前站点生效。

它只在“严格”模式或隐私窗口中拦截广告。

### Safari

![Safari 图标](/docs/img/browsers/safari.png)

- 点地址栏左侧的页面菜单按钮，然后点 “Website Settings”。
- 关闭 “Enable content blockers”。

在较旧的 macOS 版本上，从菜单栏选择 Safari，再选 “Settings for freecode.sh…”。在 iPhone 或 iPad 上，点页面菜单，再点 “Turn Off Content Blockers”。

### Brave

![Brave 图标](/docs/img/browsers/brave.png)

- 点地址栏里的 Brave 狮子图标。
- 关闭开关，使其显示 “Shields down for this site”。Brave 会自动重新加载页面。

**如果你使用拦截扩展**

- 点工具栏的拼图图标（扩展程序），然后点你的广告拦截器。
- 对 freecode.sh 关闭该扩展。

### Vivaldi

![Vivaldi 图标](/docs/img/browsers/vivaldi.png)

- 点地址栏左侧的盾牌。
- 在 “Ad and Tracker Blocker” 下选择 “Off”。Vivaldi 会自动重新加载页面。

**如果你使用拦截扩展**

- 点工具栏的拼图图标（扩展程序），然后点你的广告拦截器。
- 对 freecode.sh 关闭该扩展。

### Opera

![Opera 图标](/docs/img/browsers/opera.png)

- 点地址栏右侧的盾牌。
- 点 “Turn off on this site”。

**如果你使用拦截扩展**

- 点工具栏的立方体图标（扩展程序），然后点你的广告拦截器。
- 对 freecode.sh 关闭该扩展。

### Dia

![Dia 图标](/docs/img/browsers/dia.png)

- 点窗口左上角的滑块按钮。
- 点 “Block Ads & Trackers” 取消勾选。
- 点 “Turn Off Ad Blocker” 确认，仅对当前站点生效。

**如果你使用拦截扩展**

- 点工具栏的拼图图标（扩展程序），然后点你的广告拦截器。
- 对 freecode.sh 关闭该扩展。

### DuckDuckGo

![DuckDuckGo 图标](/docs/img/browsers/duckduckgo.svg)

- 从地址栏打开隐私仪表盘。
- 关闭 “Protections are ON for this site” 开关。

## 网络级或 DNS 广告拦截器

Pi-hole、NextDNS 这类拦截器会过滤网络或设备上的所有应用，改浏览器设置没用。提示会显示 **Allow ads on your network to keep building**。请放行以下域名，其余内容继续拦截：

```
app.koah.ai
gw.vlcapi.net
server.trygravity.ai
ssp.thrad.ai
api.freecode.sh
pagead2.googlesyndication.com
googleads.g.doubleclick.net
adservice.google.com
```

### Pi-hole

- 打开 Pi-hole 仪表盘，进入 Domains。
- 把每个域名加入允许列表。旧版本叫 whitelist。

### AdGuard Home

- 打开 Filters，进入 Custom filtering rules。
- 为每个域名添加一条规则，写成 `@@||app.koah.ai^`。AdGuard Home 会拦截单独列出的域名。
- 点 Apply。

在 AdGuard 应用里，把同样的规则加到用户规则中。

### NextDNS

- 打开 [my.nextdns.io](https://my.nextdns.io) 上的配置，进入 Allowlist。
- 添加每个域名。

### 路由器 DNS

在路由器设置里查找广告或威胁拦截，把域名加入允许列表，或关闭该拦截。

### Hosts 文件

删除包含这些域名的行并保存文件。Mac 和 Linux 上是 `/etc/hosts`，Windows 上是 `C:\Windows\System32\drivers\etc\hosts`。

### 再次检查

在桌面应用中，更新过滤规则后直接点 **Check again**，不需要重启。网页上刷新页面即可。更改可能需要一分钟才到达你的设备。

## 刷新并继续

改完设置后，点 **Reload**，或在桌面应用中点 **Check again**。草稿会保存。

如果提示又出现了，可能还有第二个拦截器在起作用，请同时检查浏览器自带设置和安装的拦截扩展。

## 为什么 freecode 会这样要求

freecode 之所以免费，是因为赞助商为智能体背后的 AI 付费。赞助卡片有明确标注，绝不会写进你的项目文件。额度和重置时间见[额度说明](/docs/#usage-limits)。
