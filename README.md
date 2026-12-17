# SayAll Market · 遥控器方案与配件

为无线麦SayAll.app 选择遥控器键位方案，用按键操作常用 App。
这里也收录全键盘控制方案，以及外壳、底座等配件入口。

当前提供 1.0 键位方案。在线市场尚未上线，社区投稿暂未开放。

## 机器可读数据

官网开放市场读取 [`feeds/market-profiles.json`](feeds/market-profiles.json)。修改键位方案时，同时更新本 README 和该 JSON；`npm run validate` 会检查字段、日期、链接和图片尺寸。

## 常用语

SayAll-Market 提供无线麦SayAll.app 的内置常用语目录：

- [目录说明](common-phrases/README.md)：来源和使用说明。
- [内置常用语源](common-phrases/built-in.md)：12 条中英文常用语及默认五键绑定。
- [常用语导入文件](common-phrases/common-phrases.json)：可用于常用语备份导入。

来源：

- 官网：[sayall.app](https://sayall.app)
- GitHub：[sayall-market/common-phrases](https://github.com/sayall-market/common-phrases)

## 键位方案

**[一键下载全部方案 ZIP](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/sayall-key-profiles-v1.0.14.zip)**

包含下方 12 套 App 方案和 Full Keyboard Access 方案。
这批量产方案只面向 macOS。仓库源文件写明 `macOS` 平台。
本次下载集合为 v1.0.14。旧版附件保留原文件名和内容。

12 个 App 均提供 Windows Draft 方案，可按平台查看和下载：[分平台查看和下载](docs/app-platform-profiles.md)。Windows 方案基于 Windows 端最新代码，未完成真机验收，不在这个 ZIP 中。

下载后先解压，再按需导入其中的方案文件。
方案文件以 `.sayall` 结尾。请使用本次提供的新版客户端。
[查看打包下载与导入说明](docs/download-bundle.html)（[在线文字版](docs/download-bundle.md)）。

## 12 个 App 的 10 键方案

选择常用 App，下载对应方案。每个文件包含一套完整方案。
以下方案适用于小米遥控器 2 Pro（RC003）。专用方案只使用单击。

| App | 常用操作 | 查看 | 下载 |
|---|---|---|---|
| Codex | 侧栏项目切换、查找、提交、删除、翻页、取消 | [查看方案](docs/images/keyboard-profile-codex.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/codex-mac-v1.0.14.sayall) |
| Claude Code desktop | Code 页会话切换、提交、删除、翻页、停止 | [查看方案](docs/images/keyboard-profile-claude-code.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/claude-code-desktop-mac-v1.0.14.sayall) |
| WorkBuddy | 任务切换、搜索、发送、删除、翻页、停止 | [查看方案](docs/images/keyboard-profile-workbuddy.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/workbuddy-mac-v1.0.14.sayall) |
| 微信 | 光标移动、发送、删除、翻页、隐藏窗口 | [查看方案](docs/images/keyboard-profile-wechat.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/wechat-mac-v1.0.14.sayall) |
| 剪映桌面版 | 逐帧移动、播放暂停、删除片段、撤销 | [查看方案](docs/images/keyboard-profile-capcut.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/jianying-mac-v1.0.14.sayall) |
| 抖音 Mac 客户端 | 切换视频、快进后退、播放暂停、音量、隐藏窗口 | [查看方案](docs/images/keyboard-profile-douyin.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/douyin-mac-v1.0.14.sayall) |
| Chrome | 切换标签、刷新、后退、主页、翻页、关闭标签 | [查看方案](docs/images/keyboard-profile-chrome.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/chrome-mac-v1.0.14.sayall) |
| 网易云音乐 | 喜欢歌曲、切换歌曲、播放暂停、音量、隐藏窗口 | [查看方案](docs/images/keyboard-profile-netease-music.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/netease-music-mac-v1.0.14.sayall) |
| WPS 演示放映 | 启动放映、翻页、切换 WPS 窗口、结束放映、黑屏 | [查看方案](docs/images/keyboard-profile-wps-presentation.png) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/wps-presentation-mac-v1.0.14.sayall) |
| cmux | 工作区切换、分屏焦点、删除字符 | [查看方案](examples/profiles/cmux-ten-key-mac.sayall) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/cmux-mac-v1.0.14.sayall) |
| Qoder | 任务切换、搜索、插话、确认、新任务 | [查看方案](examples/profiles/qoder-ten-key-mac.sayall) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/qoder-mac-v1.0.14.sayall) |
| DeepSeek Harness | 会话切换、搜索、插话、发送、停止 | [查看方案](examples/profiles/deepseek-harness-ten-key-mac.sayall) | [下载方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/deepseek-harness-mac-v1.0.14.sayall) |

### 方案配图

以下图片按每行三张显示。图片文件保留原始尺寸，README 只缩小显示宽度。

<table>
<tr>
<td align="center"><img src="docs/images/keyboard-profile-codex.png" alt="Codex 键位方案" width="220"><br><sub>Codex</sub></td>
<td align="center"><img src="docs/images/keyboard-profile-claude-code.png" alt="Claude Code desktop 键位方案" width="220"><br><sub>Claude Code desktop</sub></td>
<td align="center"><img src="docs/images/keyboard-profile-workbuddy.png" alt="WorkBuddy 键位方案" width="220"><br><sub>WorkBuddy</sub></td>
</tr>
<tr>
<td align="center"><img src="docs/images/keyboard-profile-wechat.png" alt="微信键位方案" width="220"><br><sub>微信</sub></td>
<td align="center"><img src="docs/images/keyboard-profile-capcut.png" alt="剪映桌面版键位方案" width="220"><br><sub>剪映桌面版</sub></td>
<td align="center"><img src="docs/images/keyboard-profile-douyin.png" alt="抖音 Mac 客户端键位方案" width="220"><br><sub>抖音 Mac 客户端</sub></td>
</tr>
<tr>
<td align="center"><img src="docs/images/keyboard-profile-chrome.png" alt="Chrome 键位方案" width="220"><br><sub>Chrome</sub></td>
<td align="center"><img src="docs/images/keyboard-profile-netease-music.png" alt="网易云音乐键位方案" width="220"><br><sub>网易云音乐</sub></td>
<td align="center"><img src="docs/images/keyboard-profile-wps-presentation.png" alt="WPS 演示放映键位方案" width="220"><br><sub>WPS 演示放映</sub></td>
</tr>
</table>

10 个位置为：上、下、左、右、OK、返回、主页、音量+、音量-、关机。
没有合适动作的位置设为“不设置”。
这些方案使用已有快捷键，无需在目标 App 添加快捷键。

查看 [完整按键和导入说明](docs/seven-app-10-key-presets.html)（[在线文字版](docs/seven-app-10-key-presets.md)）。
剪映的音量+暂不设置，待确认放大时间线的默认按键。
WPS 方案提供独立下载，也已包含在 v1.0.14 ZIP 中。
[查看 WPS Mac 快捷键调研](docs/wps-presentation-mac-shortcuts.html)。

## Full Keyboard Access · 全键盘控制

用遥控器选择屏幕上的按钮、输入框和其他可操作项目。
此方案适用于小米遥控器 2 Pro（RC003），供手动选择使用。

[查看全键盘控制方案](examples/profiles/full-keyboard-access-mac.sayall) · [下载全键盘控制方案](https://github.com/GetSayAll/sayall-market/releases/download/key-profiles-v1.0.14/full-keyboard-access-mac-v1.0.14.sayall)

使用前，打开 Mac 的「系统设置 → 辅助功能 → 键盘」。
开启「全键盘控制」，再导入并选择此方案。
方案不会自动开启系统设置。

方案配置以下 6 个单击按键：

| 遥控器按键 | 操作 |
|---|---|
| 上 | 选择上一个可操作项目 |
| 下 | 选择下一个可操作项目 |
| 左 | 向左移动 |
| 右 | 向右移动 |
| OK | 执行当前选中的项目 |
| 返回 | 返回 / 取消 |

上下键按界面的选择顺序移动，不一定对应屏幕上的上下方向。
左右键的效果取决于当前选中的控件。
此方案仍待实体遥控器和目标 App 验收。

## 如何导入方案

1. 下载单套方案，或下载全部方案 ZIP。
2. 若下载了 ZIP，先解压。
3. 打开无线麦SayAll.app 的「键位方案」。
4. 选择「导入」，再选择下载的文件。
5. 检查方案名称、遥控器型号和全部按键。
6. 保存后，按需要选择或启用方案。

导入解压后的 `.sayall` 方案文件，不直接导入 ZIP。

需要使用已提供键位方案导入功能的客户端。
若没有导入入口，请检查客户端版本及功能权限。
导入后，请检查预览中的提示，再启用所需方案。

## 配件

| 内容 | 用途 | 入口 |
|---|---|---|
| 3D 打印外壳与底座 | 查看相关配件和制作项目 | [查看官网市场](https://sayall.app/market/) |

配件入口指向无线麦SayAll.app 官网市场。
请在具体项目页面核对适配型号、制作说明及作者许可。

## 使用提示

这些方案属于 1.0 内容。请先检查每个按键的实际效果，再用于日常操作。

翻页、删除和方向移动会受到当前选中位置的影响。
Codex 的上键不设置，回落到默认的 ↑。
Codex 的关机键发送 Esc，只取消或关闭界面；停止运行需要点击停止按钮。
微信和抖音的关机键用于隐藏窗口，App 会继续运行。
抖音方案面向 Mac 客户端，请勿用于浏览器中的抖音网页。
网易云的上键和主页键均设为喜欢歌曲。

网易云的播放与切歌使用系统当前媒体会话。
这些按键可能作用于其他播放器，音量键调整系统音量。

需要帮助或反馈使用问题，可在 [Issues](https://github.com/GetSayAll/sayall-market/issues) 中说明。
请写明 App、遥控器型号、按键和实际结果。

## 技术与维护文档

开发和维护人员请查看 [技术与维护说明](docs/maintainer-guide.html)（[在线文字版](docs/maintainer-guide.md)）。

## 使用许可

本站整理的内容采用 [CC BY-NC 4.0](LICENSE) 许可。
分享或改编时，请署名并标明修改。商业使用需另行取得书面许可。
外部配件、图片和模型按原作者及平台规则使用。

Copyright © 2026 GetSayAll.
