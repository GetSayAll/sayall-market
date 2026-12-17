---
title: 12 个 App · 遥控器 10 键方案
subtitle: 无线麦SayAll.app · 下载 .sayall 后在 Mac App 导入
lang: zh
template: doc
theme: shadcn
status: 1.0 方案，部分真机验收待完成
---

## A 下载方案

**[一键下载全部方案 ZIP](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/sayall-key-profiles-v1.0.14.zip)**

ZIP 包含本页 12 套 App 方案和 Full Keyboard Access 方案。
先解压 ZIP，再按需导入其中的 `.sayall` 文件。
完整步骤见 [打包下载与导入说明](download-bundle.html)。

WPS 是本页第 9 套 macOS 方案。它提供独立下载，也已包含在 v1.0.14 ZIP 中。

每个 `.sayall` 文件包含一套方案及其所需动作。
适用遥控器：小米遥控器 2 Pro（RC003）。
目标平台为 macOS。源文件用现有扩展字段标明平台。

专用方案只使用单击，不设置双击或长按。
这些文件供手动导入，市场尚未上线。

| App | 查看 | 下载 |
|---|---|---|
| Codex | [查看方案](images/keyboard-profile-codex.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/codex-mac-v1.0.14.sayall) |
| Claude Code desktop | [查看方案](images/keyboard-profile-claude-code.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/claude-code-desktop-mac-v1.0.14.sayall) |
| WorkBuddy | [查看方案](images/keyboard-profile-workbuddy.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/workbuddy-mac-v1.0.14.sayall) |
| 微信 | [查看方案](images/keyboard-profile-wechat.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/wechat-mac-v1.0.14.sayall) |
| 剪映桌面版 | [查看方案](images/keyboard-profile-capcut.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/jianying-mac-v1.0.14.sayall) |
| 抖音 Mac 客户端 | [查看方案](images/keyboard-profile-douyin.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/douyin-mac-v1.0.14.sayall) |
| Chrome | [查看方案](images/keyboard-profile-chrome.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/chrome-mac-v1.0.14.sayall) |
| 网易云音乐 | [查看方案](images/keyboard-profile-netease-music.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/netease-music-mac-v1.0.14.sayall) |
| WPS 演示放映 | [查看方案](images/keyboard-profile-wps-presentation.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/wps-presentation-mac-v1.0.14.sayall) |
| cmux | [查看方案](../examples/profiles/cmux-ten-key-mac.sayall) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/cmux-mac-v1.0.14.sayall) |
| Qoder | [查看方案](../examples/profiles/qoder-ten-key-mac.sayall) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/qoder-mac-v1.0.14.sayall) |
| DeepSeek Harness | [查看方案](../examples/profiles/deepseek-harness-ten-key-mac.sayall) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/deepseek-harness-mac-v1.0.14.sayall) |

单套入口下载独立 `.sayall` 附件。
ZIP 不直接导入 Mac App。

格式为 `sayall-transfer 1.0`；方案版本见各文件 `version` 字段（本次集合 `key-profiles-v1.0.14`）。
文件的最低客户端版本字段为 `1.9.21`。
需使用已包含第一版导入功能的客户端。
格式验证不代表已安装客户端的界面验收。

## B 在 Mac App 导入

1. 下载需要的 `.sayall` 文件。
2. 打开无线麦SayAll.app 的「键位方案」。
3. 选择导入，再选择 `.sayall` 文件。
4. 检查方案名称、遥控器型号和全部按键。
5. 确认后保存，再按需要选择或启用方案。

导入需要客户端提供键位方案功能及相应访问权限。
导入器会检查最低版本和遥控器型号。
缺少目标 App 时，导入预览会显示提示。
导入后，App 自动切换规则默认停用。
保存不会立即替换当前正在使用的方案。
启用前，请检查目标 App 和按键效果。

“不设置”表示方案不指定该键的动作。
省略绑定会继承基础映射；需要完全无动作时使用 disabled。
这些方案只调用已有快捷键和系统媒体控制功能。
无需在目标 App 添加快捷键。
不包含复制、粘贴、换行或多步清空操作。

## C AI App 的按键

符号：⌘ = Command，⌃ = Control，⌥ = Option，⇧ = Shift。
⌫ = Backspace，删除光标前的字符。

| 遥控器按键 | Codex | Claude Code desktop | WorkBuddy |
|---|---|---|---|
| 上 | 不设置（默认 ↑） | 不设置 | 不设置 |
| 下 | ⌘ F：在会话中查找 | 不设置 | ⌘ K：全局搜索 |
| 左 | ⌥ ⌘ [：上一个侧栏项目 | ⌃ ⇧ Tab：上一个会话 | ⌘ [：上一个任务，方向待验 |
| 右 | ⌥ ⌘ ]：下一个侧栏项目 | ⌃ Tab：下一个会话 | ⌘ ]：下一个任务，方向待验 |
| OK | Return：提交 / 确认 | Return：提交 / 确认 | Return：发送 / 确认 |
| 返回 | ⌫：删除字符 | ⌫：删除字符 | ⌫：删除字符 |
| 主页 | 不设置 | 不设置 | 不设置 |
| 音量+ | 向上翻页：内建翻页动作 | 向上翻页：内建翻页动作 | 向上翻页：内建翻页动作 |
| 音量- | 向下翻页：内建翻页动作 | 向下翻页：内建翻页动作 | 向下翻页：内建翻页动作 |
| 关机 | Esc：取消 / 关闭 | Esc：停止回复 | Esc：停止生成 |

Claude 方案面向 Claude Desktop 的 Code 页。
Codex 左右键按当前 App 的 View 菜单读取：Previous Sidebar Item 为 ⌥⌘[，Next Sidebar Item 为 ⌥⌘]。
同一命令还有 ⌥⌘← / ⌥⌘→ 两个默认键。
菜单中没有「上一个 / 下一个会话」；⌃Tab 是 Next Tab 的别名，⌃⇧Tab 是 Previous Tab 的别名，只切换标签页。
当前菜单中「Switch between Chat and tabs」为 ⌘⌥B，与官方快捷键表一致。
Codex 上键不再绑定 ⌘Return；方案省略该键，未使用 disabled。
按合同，省略绑定会继承基础映射，因此上键发送默认的 ↑。
Codex 关机键发送 Esc；Esc 用于拒绝审批、退出全视图和关闭弹层，不停止正在运行的任务。
当前版本没有停止运行的键盘快捷键；停止生成需要点击停止按钮。
WorkBuddy 的任务切换方向仍需实际验收。

## D 微信、剪映、抖音和 Chrome 的按键

| 遥控器按键 | 微信 | 剪映桌面版 | 抖音 Mac 客户端 | Chrome |
|---|---|---|---|---|
| 上 | ↑：光标 / 列表上移 | 不设置 | ↑：上一条视频 | 向上翻页：内建翻页动作 |
| 下 | ↓：光标 / 列表下移 | 不设置 | ↓：下一条视频 | 向下翻页：内建翻页动作 |
| 左 | ←：光标左移 | ←：上一帧 | ←：视频后退 | ⌘ ⌥ ←：上一个标签页 |
| 右 | →：光标右移 | →：下一帧 | →：视频快进 | ⌘ ⌥ →：下一个标签页 |
| OK | 内建回车：发送 / 确认 | Space：播放 / 暂停 | Space：播放 / 暂停 | 不设置，保留原始 Enter |
| 返回 | ⌫：删除字符 | ⌫：删除选中片段，待验 | Esc：退出全屏，候选 | ⌘ T：新建标签页；长按 ⌘ ⇧ T：重新打开关闭的标签页 |
| 主页 | 不设置 | 不设置 | 不设置 | ⌘ ⇧ H：打开主页 |
| 音量+ | 向上翻页：内建翻页动作 | 不设置：放大键值待确认 | 增大系统音量 | 跳到页面顶部：内建滚动动作 |
| 音量- | 向下翻页：内建翻页动作 | 向下翻页：内建翻页动作 | 减小系统音量 | 跳到页面底部：内建滚动动作 |
| 关机 | ⌘ H：隐藏窗口 | ⌘ Z：撤销 | ⌘ H：隐藏窗口 | ⌘ W：关闭当前标签页 |

微信方向键用于光标或列表导航，不保证切换聊天。
四个方向键的按住效果统一为「重复点击」：按住时持续发出该方向键，等效于连续单击。
微信 OK 键使用内建回车动作，不依赖自定义快捷键；发送时机遵循微信现有输入行为。
「允许连续快速按」不在方案传输格式内，导入后如需连续快按，请在 App 的键位设置里手动为方向键开启。
剪映放大时间线的默认键值未确认，音量+暂不发送动作。
剪映音量-改为内建向下翻页，不将它解释为缩小时间线。

抖音 Esc 的资料来自网页版，Mac 客户端效果待验。
抖音音量键改变系统音量，不改变播放器音量滑块。
⌘ H 隐藏目标 App 的全部窗口，App 继续运行。
抖音方案不能用于网页标签，否则会隐藏浏览器。
Chrome 上下翻页与跳顶/跳底使用 App 内建滚动动作，不依赖键盘焦点，deepseek 这类嵌套滚动页面也能生效。
Chrome 返回键长按依赖按住能力（buttonHoldModes），旧客户端会拒绝导入该方案，需更新到带按住能力的版本。

Chrome 主页键使用 ⌘ ⇧ H 打开主页。
关闭最后一个标签页时，Chrome 可能关闭窗口。
12 个 App 均有基于 Windows 端最新代码编写的 Draft 方案，见 [分平台查看和下载](app-platform-profiles.md)。

## E 网易云音乐 · 第 8 套方案

适用 macOS 网易云音乐。
上键和主页键均用于喜欢歌曲。
喜欢歌曲使用用户提供的快捷键页中的全局键值。

| 遥控器按键 | 操作 | 发出的键值 |
|---|---|---|
| 上 | 喜欢歌曲 | ⌥ ⌘ L |
| 下 | 不设置 | — |
| 左 | 上一曲 | 系统 Previous Track 媒体键 |
| 右 | 下一曲 | 系统 Next Track 媒体键 |
| OK | 播放 / 暂停 | 系统 Play / Pause 媒体键 |
| 返回 | 返回 / 取消 | Esc |
| 主页 | 喜欢歌曲 | ⌥ ⌘ L |
| 音量+ | 增大系统音量 | 系统 Volume Up 媒体键 |
| 音量- | 减小系统音量 | 系统 Volume Down 媒体键 |
| 关机 | 隐藏窗口 | ⌘ H |

上键和主页键引用同一个快捷键。
无需修改网易云音乐的快捷键设置。
使用现有全局快捷键时，需网易云音乐接受该键。
再次按喜欢歌曲键的效果取决于目标 App 的现有行为。

播放和切歌作用于系统当前媒体会话。
它们可能控制其他播放器，不能保证总是控制网易云音乐。
音量键改变系统输出音量，不改变网易云音乐的音量滑块。
Esc 的效果取决于当前界面或弹层。
⌘ H 隐藏 App 窗口，App 继续运行。

来源：用户提供的网易云音乐 Mac 快捷键页。
尚未完成实体遥控器和目标 App 的可见响应验收。

## F WPS 演示放映 · 第 9 套方案

适用 macOS WPS Office 演示放映。
本机「放映」菜单显示「从头开始」为 ⇧⌘↵（Shift + Command + Enter），方案不再使用 F5。
方案文件为 `examples/profiles/wps-presentation-mac.sayall`。
文件使用 `app.sayall:platform = macOS` 声明平台。
该方案仍待真实遥控器和 WPS 验收。

| 遥控器按键 | 操作 | 发出的键值 |
|---|---|---|
| 上 | 上一页候选 | ↑ |
| 下 | 下一页 | ↓ |
| 左 | 上一个窗口 | ⌃ ⇧ Tab |
| 右 | 下一个窗口 | ⌃ Tab |
| OK | 下一页 | Space |
| 返回 | 结束放映并回到编辑状态 | Esc |
| 主页单击 | 从头放映 | ⇧⌘↵ |
| 音量+ | 增大系统音量 | 系统 Volume Up |
| 音量- | 减小系统音量 | 系统 Volume Down |
| 关机 | 黑屏切换 | ⌘ B |
| 三条横线 | 不设置 | 需要用户目录和新的白名单能力 |
| 语音键 | 不设置 | 需要新的转写和批注能力 |

查看 [WPS Mac 快捷键调研](wps-presentation-mac-shortcuts.html)。
固定目录跳转和语音转写批注暂不绑定。
从当前页放映的 `⌘↵` 未绑定。专用方案只执行单击动作。


## G 新增 AI App 的按键

| 遥控器按键 | cmux | Qoder | DeepSeek Harness |
|---|---|---|---|
| 上 | ⌃ ⌘ [：上一个工作区 | ⌘ Return：运行中插话 | ⌘ Return：运行中插话 |
| 下 | ⌃ ⌘ ]：下一个工作区 | ⌘ F：搜索当前任务 | ⌘ F：查找会话内容 |
| 左 | ⌥ ⌘ ←：分屏焦点向左 | ⌘ G：切换任务 | ⌘ K：会话快速切换 |
| 右 | ⌥ ⌘ →：分屏焦点向右 | ⌘ G：切换任务 | ⌘ K：会话快速切换 |
| OK | Return：回车 / 确认 | Return：回车 / 确认 | Return：回车 / 发送 |
| 返回 | ⌫：删除字符 | ⌫：删除字符 | ⌫：删除字符 |
| 主页 | 不设置 | 不设置 | 不设置 |
| 音量+ | 向上翻页：内建翻页动作 | 向上翻页：内建翻页动作 | 向上翻页：内建翻页动作 |
| 音量- | 向下翻页：内建翻页动作 | 向下翻页：内建翻页动作 | 向下翻页：内建翻页动作 |
| 关机 | ⌘ W：关闭当前标签页 | ⌘ N：新任务 | ⌘ .：停止当前任务 |

这些方案仍待真实遥控器和目标 App 验收。

## H 验证状态和 App 识别

这些文件是 1.0 数据。

部分实体遥控器和目标 App 仍需验收。
市场合同检查和 16 项合同测试已通过。
Mac 端已有的 8 项导入导出测试已通过。
8 个已发布 App 文件均通过 Debug 和 Release 库的解析、预览和安装准备。

WPS 文件通过格式解析和安装准备，但仍待真实遥控器和 WPS 验收。
已核对全部 80 个按键位置。
重复导入、缺失 App 提示及规则停用检查已通过。

本轮未完成已安装 App 的生产页面验收。
读取 Mac 客户端界面的工具请求超时。

安装准备检查使用模拟宿主动作序列化。
该检查不执行按键，也不证明目标 App 已响应。
尚未完成实体遥控器与全部目标 App 的功能验收。
删除、发送和方向键均受当前焦点影响；音量键的翻页使用内建动作。
文件不包含自动定位输入框或自动切换焦点的步骤。

| App | 用于识别的 App 标识 |
|---|---|
| Codex | `com.openai.codex` |
| Claude Desktop | `com.anthropic.claudefordesktop` |
| WorkBuddy | `com.tencent.workbuddy.mac`；旧版 `com.workbuddy.workbuddy` |
| 微信 | `com.tencent.xinWeChat` |
| 剪映专业版 | `com.lemon.lvpro` |
| 抖音 Mac 客户端 | `com.bytedance.douyin.desktop` |
| Chrome | `com.google.Chrome` |
| 网易云音乐 | `com.netease.163music` |
| WPS 演示放映 | `com.kingsoft.wpsoffice.mac` |
| cmux | `com.cmuxterm.app` |
| Qoder | `com.qoder.app` |
| DeepSeek Harness | `com.deepseek.dsh` |

WorkBuddy 保留当前和已知旧版标识。
只安装其中一个版本时，另一标识可能产生缺失提示。
请在导入预览中核对自己安装的版本。

公开依据：[Codex 命令表](https://developers.openai.com/codex/reference/commands)、[Claude 快捷键](https://code.claude.com/docs/en/desktop#keyboard-shortcuts)、[Chrome 快捷键](https://support.google.com/chrome/answer/157179?co=GENIE.Platform%3DDesktop&hl=en)、[Apple 通用快捷键](https://support.apple.com/en-us/102650)。
App 标识补充依据：[Claude Cask](https://formulae.brew.sh/cask/claude)、[抖音 Cask](https://formulae.brew.sh/cask/douyin)、[剪映 App Store](https://apps.apple.com/cn/app/id1529999940)。
WorkBuddy 键值参考本机已有快捷键设置。
部分映射来自用户选定操作，实际效果仍需验收。

本页的 Markdown 是内容稿，HTML 是生成的阅读页面。
只导入下载表中的 JSON，不导入文档。
