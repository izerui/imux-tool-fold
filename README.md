# imux-tool-fold

A Claude Code mod that draws every tool call in the terminal as **one line**, from start to finish. A shell command that comes with a description gets a second, indented line for the command.

```
⏺ List the files in this directory  ✓ 50ms
│   · ls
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
- If the installed copy still loads first while folding is on (for example, it is deployed by your organization), it folds in imux's place, using imux's interface language.

Outside imux the installed copy works as described above.

## Develop

```
claude --plugin-dir /path/to/imux-tool-fold   # run a session with the working copy
claude plugin validate /path/to/imux-tool-fold
claude plugin test /path/to/imux-tool-fold
```

## License

Apache-2.0

