# imux-tool-fold

A Claude Code mod that draws every tool call in the terminal as **one line**, from start to finish.

```
⏺ List the files in this directory · ls                 ✓ 50ms
├ Read src/main.ts                                       ✓ 12ms
└ Edit src/main.ts                                       ✓ +3 −1
```

- `…` while the call runs, then `✓` or `✗` with the time taken (file writes and edits show lines added and removed).
- Calls in a row, with nothing from Claude in between, are joined with tree lines; Claude speaking starts a new group.
- Shell commands show the description Claude wrote, then the start of the command.
- Output and error text are hidden. Press **ctrl+o** (or run with `--verbose`) to see everything exactly as Claude Code draws it.
- Only the drawing changes: what runs, what the model reads and what the transcript stores are untouched. Subagents, questions, plans and permission prompts are drawn as usual. The Claude mobile and desktop apps are unaffected.

It is the same mod that the [imux](https://github.com/izerui/imux) JetBrains plugin bundles, published for use in any terminal.

## Install

At the prompt of a Claude Code session in a terminal:

```
/plugin install imux-tool-fold --marketplace izerui/imux-tool-fold
```

Answer `y` to add the marketplace, then pick a scope (user scope folds in every session you start). It takes effect in that session right away.

Requires **Claude Code 2.1.352 or later**.

## Language

`/config` → **imux-tool-fold.language**: `auto` (default), `en`, `zh-CN`, `zh-TW`, `ja`, `ko`, `de`, `es`, `fr`, `pt-BR`, `ru`.

The language sets the status words (`failed`, `interrupted`, …) and asks Claude to write shell command descriptions, which are what the folded line shows, in that language. `auto` follows the system locale (`LC_ALL`, `LC_MESSAGES`, `LANG`) and falls back to English; on Windows, where these are usually unset, pick a language explicitly. Nothing is added to the prompt for English.

## Turn it off

- `/plugin` → select **imux-tool-fold** → Disable (or Uninstall).
- Or `claude plugin disable imux-tool-fold` / `claude plugin uninstall imux-tool-fold`.

## Using it alongside imux

Nothing to configure. In sessions that imux starts, imux decides:

- Folding on in imux: imux loads its bundled copy with `--plugin-dir`. Claude Code loads only one plugin of a name, and that copy comes first, so the installed one is not loaded in that session.
- Folding off in imux: imux sets `IMUX_TOOL_FOLD=off`; the installed copy sees it and does nothing.

Outside imux the installed copy works as described above.

## Develop

```
claude --plugin-dir /path/to/imux-tool-fold   # run a session with the working copy
claude plugin validate /path/to/imux-tool-fold
claude plugin test /path/to/imux-tool-fold
```

## License

Apache-2.0

---

# imux-tool-fold（中文）

一个 Claude Code mod：在终端里把每次工具调用从开始到做完都画成**一行**。

- 运行中行尾显示 `…`，做完换成 `✓` / `✗` 和用时；写文件、改文件显示增删的行数。
- 同一轮里连着的几次调用用树形连线串起来，Claude 一说话就另起一串。
- 终端命令显示 Claude 写的用途说明，后面跟命令开头。
- 输出和错误信息不显示，按 **ctrl+o**（或用 `--verbose` 启动）看 Claude Code 原样的完整内容。
- 只改显示：执行什么、模型读到什么、会话记录存什么都不变；子任务、提问、计划、权限确认照原样；手机 App、桌面 App 不受影响。

它就是 [imux](https://github.com/izerui/imux)（JetBrains 插件）内置的那个 mod，单独发布出来，任何终端都能用。

## 安装

在终端里的 Claude Code 会话中输入：

```
/plugin install imux-tool-fold --marketplace izerui/imux-tool-fold
```

按 `y` 添加市场，再选安装范围（选用户级则之后每个会话都生效）。装完当前会话立即生效。需要 **Claude Code 2.1.352 及以上**。

## 语言

`/config` → **imux-tool-fold.language**：`auto`（默认）、`en`、`zh-CN`、`zh-TW`、`ja`、`ko`、`de`、`es`、`fr`、`pt-BR`、`ru`。

决定行尾文案（失败、已中断……），并要求 Claude 用这种语言写终端命令的用途说明（折叠后那一行显示的就是它）。`auto` 按系统区域设置（`LC_ALL`、`LC_MESSAGES`、`LANG`），认不出用英文；Windows 上通常没有这些变量，请手动选。英文不往提示词里加内容。

## 关闭

`/plugin` 里选中 **imux-tool-fold** → 停用或卸载；或 `claude plugin disable imux-tool-fold` / `claude plugin uninstall imux-tool-fold`。

## 和 imux 一起用

不用任何设置。imux 启动的会话一律以 imux 为准：imux 里开着折叠时只加载 imux 自带的那份（同名插件只加载先带上的一份），装的这份不加载；imux 里关了折叠时，imux 设 `IMUX_TOOL_FOLD=off`，装的这份看到后什么都不做。imux 之外照常生效。

## 许可

Apache-2.0
