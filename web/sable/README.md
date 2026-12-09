# Sable

安静的对话空间。落地页 + 聊天界面，纯静态前端，浏览器直接请求 DeepSeek（或任意 OpenAI 兼容接口），不需要自建后端。

## 目录

```
src/landing/        落地页（单文件 HTML，构建时原样复制成 index.html）
src/app/            聊天界面外壳与主题
src/components/     输入框、消息、侧边栏、设置、命令面板等
src/services/       会话存储（IndexedDB）、API 客户端、Markdown、语音
rspack.config.ts    构建配置：聊天页输出 sable.html，落地页复制成 index.html
```

## 跑起来

准备 Node.js 22.12+ 与 pnpm：

```sh
pnpm install
pnpm dev     # http://localhost:8090/sable.html
pnpm build   # 产物在 dist/
```

`dist/` 是纯静态文件，首次进入聊天页在设置里填自己的 API Key。也可以用「自定义服务」填任意 OpenAI 兼容的地址、Key 和模型。

## 功能

- 会话存本机 IndexedDB，可导出整份 ZIP、导入还原
- 命令面板（Ctrl/⌘ + K）、F2 重命名会话、Esc 停止生成
- 单会话导出 Markdown、删除后 5 秒撤销
- 深浅色与中英文切换，Markdown / 代码高亮 / 数学公式渲染

## 与上游的差异

改动清单见 [SABLE.md](./SABLE.md)。

## 许可

MIT。基于 [deepseek-ai/chat-demo](https://github.com/deepseek-ai/chat-demo)（提交 `cdf9617`），LICENSE 随产物一起分发，请保留。
