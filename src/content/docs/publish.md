# 发布和更新站点

把项目发布到网上，发布之后的修改，或让站点下线。

## 第一次发布

- 在 [Preview](/docs/#preview) 里测试项目。
- 当前任务结束后，打开 **+** 菜单，选择 **Project**，再在面板顶部选择 **Site**。
- 为你的 `.freecode.page` 地址输入名称，或留空让 freecode 生成一个易读的链接，例如 `f1-calendar-tracker-sage.freecode.page`。选择 **Publish site**。如提示登录，请先登录。
- freecode 准备发布时跟随对话查看进度。**Site** 里出现线上链接后，先打开并试用页面，再分享地址。

## 修改站点地址

在 **Site** 里点链接旁的 **Edit**，输入新名称并选择 **Save address**，更改立即生效。无论名称是你选的还是 freecode 生成的，旧地址都会停止工作，并继续为你的项目保留。一个项目最多可使用十个不同名称。

## 已发布站点能运行什么？

静态站点可以提供 HTML、CSS、JavaScript 和图片。在可用 Worker 发布的地方，兼容的应用还可以运行服务端路由并使用已配置的存储。如果应用需要 Linux 才能运行，问问智能体需要改什么才能作为 Worker 发布。

如果项目有数据库、文件存储或键值存储，**Resources** 会按应用使用的名称列出它们。

如果项目是一个脚本，告诉智能体访客应该看到什么，例如让它发布一个展示脚本生成的图表的页面。

## 设置 Worker 密钥

如果弹出安全表单，在那里保存要求的值，然后再次点 **Publish site** 或 **Publish changes**。可用共享时，表单默认选中 **Development and published site**。也可以在 **+** 菜单的 **Project** 面板里打开 **Secrets** 直接管理。开发值和共享值供预览和你运行的 Development 测试使用；线上站点要保存 Publish 值或共享值。Worker 会以绑定形式收到这些值。密钥值不会进入项目文件和普通 Linux shell 会话。

如果你维护 Worker，在 `wrangler.jsonc` 里声明需要的绑定名称。例如：

```jsonc
{
  "main": "src/worker.ts",
  "env": {
    "development": { "secrets": { "required": ["API_KEY", "TEST_TOKEN"] } },
    "production": { "secrets": { "required": ["API_KEY", "LIVE_TOKEN"] } }
  }
}
```

freecode 用 `development` 对应预览，用 `production` 对应发布。共享的名称要在两个列表里都写一遍。如果缺少某个命名环境，该目标就使用顶层的 `secrets.required` 列表。其他 Worker 设置留在顶层，凭据值保存在 **Secrets** 里。

智能体读取 Wrangler 配置时，freecode 还会显示每个作用域已保存哪些密钥名称。保存密钥不会改动配置文件。

## 发布之后的修改

访客看到的始终是你上次发布的版本。修改项目后，先在预览里检查新版本。想让访客看到时，打开 **Site** 并选择 **Publish changes**，再打开线上链接确认更新。地址保持不变。

## 查看站点流量

打开 **Site** 可以看到独立访客和页面浏览量。每个浏览器在所选时段内只计一次。面板可见时，最近 1 小时、24 小时和 7 天的数据每分钟更新。选择 **Custom range** 可以指定固定的 UTC 时间范围。

## 连接域名

如果 **Site** 里有 **Custom domain**，输入你拥有的主机名，在 DNS 服务商处添加显示的 DNS 记录，然后点 **Check setup**。设置显示 **Connected** 后域名生效。原来的 freecode 链接仍然可以继续分享。

## 让站点下线

在 **Site** 里打开 **Site options**，选择 **Unpublish**。**Project** 标签页的 **Visibility** 会重新显示 **Private**。你可以继续编辑项目，之后再次发布。
