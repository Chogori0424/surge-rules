# surge-rules

Chogori 的 Surge 规则与模块，Mac / iOS 通过远程地址拉取。

## AI 分流规则

按服务拆分，数据来自 [v2fly/domain-list-community](https://github.com/v2fly/domain-list-community)，GitHub Actions 每天北京时间 04:00 自动同步。

| 文件 | 内容 | v2fly 来源 |
| --- | --- | --- |
| `rules/OpenAI.list` | ChatGPT、Sora、OpenAI API | `openai` |
| `rules/Claude.list` | Claude、Anthropic | `anthropic` |
| `rules/Gemini.list` | Gemini、AI Studio、NotebookLM、Antigravity、Jules | `google-deepmind` |
| `rules/Grok.list` | Grok、xAI | `xai` |
| `rules/Perplexity.list` | Perplexity | `perplexity` |
| `rules/Copilot.list` | GitHub Copilot、Microsoft Copilot | `github-copilot` + `custom/Copilot.list` |
| `rules/AI-Other.list` | 长尾：Cursor、Mistral、OpenRouter、Hugging Face、Poe 等 | `category-ai-!cn` 去掉以上所有 |

```ini
RULE-SET,https://raw.githubusercontent.com/Chogori0424/surge-rules/main/rules/OpenAI.list,ChatGPT,update-interval=86400
RULE-SET,https://raw.githubusercontent.com/Chogori0424/surge-rules/main/rules/Claude.list,Claude,update-interval=86400
RULE-SET,https://raw.githubusercontent.com/Chogori0424/surge-rules/main/rules/Gemini.list,Gemini,update-interval=86400
RULE-SET,https://raw.githubusercontent.com/Chogori0424/surge-rules/main/rules/Grok.list,Grok,update-interval=86400
RULE-SET,https://raw.githubusercontent.com/Chogori0424/surge-rules/main/rules/Perplexity.list,Perplexity,update-interval=86400
RULE-SET,https://raw.githubusercontent.com/Chogori0424/surge-rules/main/rules/Copilot.list,Copilot,update-interval=86400
RULE-SET,https://raw.githubusercontent.com/Chogori0424/surge-rules/main/rules/AI-Other.list,美国节点,update-interval=86400
```

维护：

- 上游没有的域名写到 `custom/<名称>.list`，推送后 Action 会重新生成。
- 新增一个服务拆分：在 `sources.json` 里加一项。
- 本地生成：`python3 scripts/build.py`

## 模块

| 模块 | 说明 | 订阅地址 |
| --- | --- | --- |
| 社区广告精简 | 按实际在用 App 筛选的广告规则，详见 [modules/startup-ads](modules/startup-ads/README.md) | `https://raw.githubusercontent.com/Chogori0424/surge-rules/main/modules/startup-ads/StartupAds-Lite.sgmodule` |
| [百度网盘开屏去广告](modules/baidu-pan/README.md) | Surge iOS，网盘启动时短暂拦截指定广告服务，需开启脚本和 MITM | `https://raw.githubusercontent.com/Chogori0424/surge-rules/main/modules/baidu-pan/BaiduPan-Splash.sgmodule` |
| [莱充充电去广告](modules/laichong/README.md) | Surge iOS，处理微信小程序首页顶部广告和右侧浮窗素材 | `https://raw.githubusercontent.com/Chogori0424/surge-rules/main/modules/laichong/Laichong.sgmodule` |
| [Google Search Redirect](modules/google-search-redirect/GoogleSearchRedirect.sgmodule) | iOS Safari 谷歌搜索重定向，保留原有 302 规则 | `https://raw.githubusercontent.com/Chogori0424/surge-rules/main/modules/google-search-redirect/GoogleSearchRedirect.sgmodule` |
| [SV7 SMB](modules/sv7-smb/SV7-SMB.sgmodule) | 仅 Mac，依赖本机 53545 端口的 DNS 服务 | `https://raw.githubusercontent.com/Chogori0424/surge-rules/main/modules/sv7-smb/SV7-SMB.sgmodule` |
| [Biliverse gRPC Forward Test](modules/biliverse-grpc/Biliverse-gRPC-Forward-Test.sgmodule) | iOS 播放诊断补丁，需配合相应的策略组及 Global 模块 | `https://raw.githubusercontent.com/Chogori0424/surge-rules/main/modules/biliverse-grpc/Biliverse-gRPC-Forward-Test.sgmodule` |

安装时请选择对应系统，避免同时启用同名本地模块和远程模块。

- Google Search Redirect 需开启 MITM 并信任自己的证书。此模块按域名重写，其他浏览器的匹配请求也会受影响。
- SV7 SMB 是个人环境配置。需要在 Mac 上提供对应的本地解析服务，单独订阅无法建立服务器连接。
- Biliverse 播放补丁的依赖、适用范围与回退方法见[补丁说明](modules/biliverse-grpc/NOTICE.md)。

## 许可

`modules/biliverse-grpc/` 中的脚本基于 Biliverse/Global 修改，按 Apache-2.0 分发，见该目录的 [LICENSE](modules/biliverse-grpc/LICENSE)。

`modules/startup-ads/` 派生自 fmz200/wool_scripts，按 GPL-3.0 分发，见该目录下的 `NOTICE.md` 与 `licenses/`。仓库其余内容（AI 规则生成脚本等）不受此影响。

## 安全

本仓库是公开的：不放节点、订阅链接、token 或任何凭据。
