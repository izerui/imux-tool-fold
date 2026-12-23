import { expect, test } from 'claude-code/testing'

// 在 Claude Code 引擎里跑：`claude plugin test .`
// 测试里的 `on` 挂在插件下面，替引擎回答插件问的环境变量与版本。

const START = { cwd: '/work/app', surface: 'terminal', isInteractive: true } as any
const VERSION = { version: '2.1.352' } as const

function fakeEnv(on: any, env: Record<string, string>) {
  on('env.get', (_: unknown, e: { name: string }) => ({ value: env[e.name] }))
  on('session.version', () => ({ value: VERSION }))
  on('session.id', () => ({ value: 'session-1' }))
  on('session.cwd', () => ({ value: '/work/app' }))
  on('session.messages', () => ({ value: [] }))
  on('store.get', () => ({ value: undefined }))
  on('ui.invalidate', () => ({ value: undefined }))
  on('session.start', (_: unknown, e: any) => ({ cwd: e.cwd }))
  on('prompt.compose', () => ({ sections: [{ id: 'base', text: 'base', scope: 'shared' }] }))
}

const BASH = {
  plugin: 'imux-tool-fold',
  surface: 'terminal',
  component: 'ToolUse',
  props: {
    tool: 'Bash',
    tool_use_id: 'toolu_1',
    input: { command: 'ls', description: 'List files' },
  },
} as const

async function compose($: any) {
  return $.prompt.compose({ model: 'm', promptModel: 'm', surfaces: ['terminal'], tools: [], outputStyle: null, traits: [] })
}

/** 那次终端命令是不是被画成了折叠的一行（命令跟在说明后面：「List files · ls」）。 */
async function foldedRow($: any) {
  const ui = await $.ui.mount(BASH as any)
  const row = await ui.find({ type: 'Text', text: / · ls/ })
  await ui.unmount()
  return row !== undefined
}

function hasGuidance(result: any, needle: string) {
  return (result?.sections ?? []).some((s: any) => s.id === 'imux-tool-fold:description-language' && s.text.includes(needle))
}

test('没有 imux 时折叠成一行，并按所选语言要求写命令说明', { options: { language: 'zh-CN' } }, async ($, on) => {
  fakeEnv(on, {})
  await $.session.start(START)
  expect(await foldedRow($)).toBe(true)
  expect(hasGuidance(await compose($), '简体中文')).toBe(true)
})

test('imux 关了折叠（IMUX_TOOL_FOLD=off）：既不折叠，也不加提示词', { options: { language: 'zh-CN' } }, async ($, on) => {
  fakeEnv(on, { IMUX_TOOL_FOLD: 'off' })
  await $.session.start(START)
  expect(await foldedRow($)).toBe(false)
  expect(hasGuidance(await compose($), '简体中文')).toBe(false)
})

test('imux 开着却轮到这一份（IMUX_TOOL_FOLD=on，imux 那份被挤掉）：照常折叠、用 imux 的文案，不重复加提示词', { options: { language: 'en' } }, async ($, on) => {
  fakeEnv(on, { IMUX_TOOL_FOLD: 'on', IMUX_TOOL_FOLD_TEXTS: '{"failed":"失败"}' })
  await $.session.start(START)
  expect(await foldedRow($)).toBe(true)
  expect(hasGuidance(await compose($), '')).toBe(false)
  const ui = await $.ui.mount({ ...BASH, props: { ...BASH.props, isErrored: true, output: 'boom' } } as any)
  expect(await ui.find({ type: 'Text', text: /失败/ })).toBeDefined()
  await ui.unmount()
})

test('英文不加命令说明的要求', { options: { language: 'en' } }, async ($, on) => {
  fakeEnv(on, {})
  await $.session.start(START)
  expect(hasGuidance(await compose($), '')).toBe(false)
})

test('auto 按系统区域设置选语言', { options: { language: 'auto' } }, async ($, on) => {
  fakeEnv(on, { LANG: 'zh_TW.UTF-8' })
  await $.session.start(START)
  expect(hasGuidance(await compose($), '繁體中文')).toBe(true)
})
