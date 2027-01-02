# imux-tool-fold

A Claude Code mod that lets you fold or hide tool calls in the terminal. In the default **fold** mode, a shell command with a description gets a second, indented line for the command.

```
⏺ List the files in this directory  ✓ 50ms
│ ·  ls
├ Read src/main.ts  ✓ 12ms
└ Edit src/main.ts  ✓ +3 −1
```

- `…` while the call runs, then `✓` or `✗` with the time taken (file writes and edits show lines added and removed).
- Calls in a row, with nothing from Claude in between, are joined with tree lines; Claude speaking starts a new group.
- Shell commands show the description Claude wrote on the first line and the command indented on the line below, after a small dot; without a description the command takes the first line. Each line takes at most 95% of the terminal width, and what does not fit is cut off.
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

## Display

In `/config`, search for `imux` and set **Tool call display · imux-tool-fold** to `hide`. The first line of the folded summary stays above the prompt. It updates in place with `✓` or `✗` and the duration, or line counts for file changes. Commands moved to the background show `↗`. Each new call replaces the previous one as soon as it starts, even if an earlier call finishes later. The line clears before Claude starts writing ordinary text, including progress messages, or when the turn ends or is interrupted.

Shell commands without a description show the command and its arguments, including spaces inside quotes. Subagent calls show the task description when available.

Tool output, reasoning summaries and the final timing line stay out of the conversation. Questions, permission prompts and ordinary replies remain visible. Press **Ctrl+O** for tool details. Switch back to `fold` to keep summaries. Reopen the session to apply the setting.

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
- If the installed copy loads first, it uses imux's interface language and display setting (`IMUX_TOOL_HIDE=on` for hide).

Outside imux the installed copy works as described above.

## Develop

```
claude --plugin-dir /path/to/imux-tool-fold   # run a session with the working copy
claude plugin validate /path/to/imux-tool-fold
claude plugin test /path/to/imux-tool-fold
```

## License

Apache-2.0

