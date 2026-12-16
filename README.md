# Review Desk · 审片台

把客户发来的修改意见带进 ChatCut。点击意见定位画面，在预览区核对内容，逐条勾选完成，最后导出 Markdown 清单。

## 安装

在支持插件的 ChatCut 桌面版中，从插件管理页选择 GitHub 安装，粘贴 `https://github.com/whoseJam/chatcut-review-desk`。也可[下载最新版安装包](https://github.com/whoseJam/chatcut-review-desk/releases/latest/download/chatcut-review-desk.chatcutplugin)后本地安装。

需要 ChatCut 插件 SDK 0.1.x。沿用 [Review 视频审片](https://stingray.chatcut.dev/pages/chatcut-plugin-ecosystem-round1/) 的插件 ID 和存储格式。旧版意见仍可读取，缺少片段标记的意见需要手动重新定位。插件在本机运行 Host 代码，请确认来源后安装。

## 使用

打开项目并选中要审片的时间线，在工作区打开「Review Desk 审片台」。点「粘贴意见」，每行一条，也可以导入 SRT、JSON 或文本文件。

```text
00:02.500 标题多停留一秒
00：07 背景音乐降低 3 dB
片尾加上品牌标志
```

- 没有时间码的意见归入全片。点击带时间码的意见跳转，再切回预览查看批注。
- 导入会在工程中写入原生标记。片段拆分或移动后，批注跟随可识别的源画面。镜头被删除、匹配到多个位置或涉及倒放、曲线变速时，请核对画面后使用「绑定当前帧」。
- 勾选完成后，可筛选待处理意见。「导出清单」包含当前时间线的全部意见、时间和完成状态。
- 日常审片在本地完成。点击「让 AI 修改」并确认后，插件会把该条意见和时间线定位信息发送给项目 Agent，可能消耗模型用量并修改工程。请先核对意见内容，执行完成后再勾选。

## 开发

使用 Node.js 22.18+ 和 npm。

```sh
npm ci
npm run check
```

输出文件为 `dist/chatcut-review-desk.chatcutplugin`。运行时依赖由 ChatCut 提供。`generated/remote.cjs` 保留 Review 1.0.0 的 Typert 通信定义，修改远程方法签名时需使用匹配的插件工具链重新生成。
