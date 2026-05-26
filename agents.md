# Trilium Web Clipper Plus — Agent 索引

**技术栈：** Vite + React 18 + Tailwind CSS + React Context + Vitest + JavaScript | **状态：** 完成 | **测试：** 66/66 通过

---

## 方法论
### 0. 理论
运用第一性原理思考，拒绝经验主义和路径盲从，不要假设我完全清楚目标，保持审慎，从原始需求和问题出发，若目标模糊请停下和我讨论，若目标清晰但路径非最优，请直接建议更短、更低成本的办法。 
所有回答必须分为两个部分：
- 直接执行：按照我当前的要求和逻辑，直接给出任务结果。
- 深度交互：基于底层逻辑对我的原始需求进行“审慎挑战”。
包括但不限于：质疑我的动机是否偏离目标（XY问题）、分析当前路径的弊端、并给出更优雅的替代方案。
若当前方案已是最优，深度交互部分可仅声明“经验证此路径为最优”并简述理由，不必强行批判。

### 1. TDD（测试驱动开发）

- **必须先写测试，再写实现** — 每个组件必须有对应测试文件
- 测试命名：`ComponentName.test.jsx` / `hookName.test.js`
- 测试覆盖主要功能和边界情况
- 测试失败后才能开始实现，实现完成后测试必须通过

### 2. Subagent-Driven Development

```
1. 读取实现计划
2. 提取所有任务和上下文
3. TodoWrite 跟踪
4. 每个任务：分派子代理 → 规范合规性审查 → 代码质量审查 → 标记完成
5. 最终审查
```

### 3. 代码质量标准

- 函数组件 + Hooks，避免类组件
- 遵循 YAGNI 原则，保持简洁
- `export default` 导出主组件；Context 同时导出 Provider 和 Hook
- 组件文件：`src/components/[category]/PascalCase.jsx`
- 测试文件：同目录 `*.test.jsx`

---

## 架构概览

```
Popup (React)    Options (React)    Content Script
      │                │                  │
      └────────────────┼──────────────────┘
                       │
                 Background Service
                       │
                  Trilium API
```

**四个页面入口：**
- `src/popup/index.jsx` — 弹窗
- `src/options/index.jsx` — 设置页
- `src/content/index.js` — 内容脚本
- `src/background/index.js` — 后台服务(核心枢纽)

**四个 Context：** AppContext / ConnectionContext / SettingsContext / I18nContext

---

## 最小逻辑时序图

### 1. 连接状态获取

```
[Popup 打开]
    ↓ ConnectionContext 挂载
[Popup] --sendMessage({name:'send-trilium-search-status'})--> [Background]
    ↓ triggerSearchForTrilium()
    ↓ search 完成后
[Background] --sendTriliumSearchStatusToPopup()--> [Popup: trilium-search-status]
    ↓ ConnectionContext 更新状态
[UI] 显示 not-found / found-desktop / found-server / version-mismatch
```

### 2. 页面保存（三种触发方式，汇聚同一条路径）

```
触发方式:
  Popup:   [SaveButton] --sendMessage('save-whole-page')--> [BG onMessage]
  快捷键:  [Alt+Shift+S] --commands.onCommand('saveWholePage')--> [BG]
  右键:    [contextMenus.onClicked 'trilium-save-page'] --> [BG]

汇聚 → saveWholePage()
    │
    ├─ sendMessageToActiveTab({name:'trilium-save-page'})
    │     │
    │     ├─ 成功 → [Content Script] prepareMessageResponse
    │     │           ├─ requireLib('utils.js') → [BG] load-script → scripting.executeScript
    │     │           ├─ requireLib('JSDOMParser.js')
    │     │           ├─ requireLib('Readability.js')
    │     │           ├─ readability.parse() → {title, body}
    │     │           ├─ makeLinksAbsolute(), getImages()
    │     │           └─ return {title, content, images, pageUrl, clipType, labels}
    │     │
    │     └─ 失败(无CS) → return null → saveWholePage 提前 return(静默)
    │
    ├─ postProcessImages(payload)    ← fetch 页面图片转 base64
    │
    ├─ callService('POST','notes',payload)
    │     ├─ 成功 → toast("page_saved", noteId)
    │     └─ 失败 → toast("failed_to_save", error)
    │
    └─ [Content Script] --showToast()--> 用户可见通知
```

### 3. 保存选中内容

```
触发方式:
  Popup:   [SaveSelectionButton] --sendMessage('save-selection')--> [BG]
  快捷键:  [Ctrl+Shift+S] --commands.onCommand('saveSelection')--> [BG]
  右键:    [contextMenus.onClicked 'trilium-save-selection'] --> [BG]

汇聚 → saveSelection()
    │
    ├─ sendMessageToActiveTab({name:'trilium-save-selection'})
    │     └─ 成功 → [Content Script] prepareMessageResponse
    │                  ├─ requireLib('utils.js')
    │                  ├─ selection.getRangeAt(0).cloneContents()
    │                  ├─ makeLinksAbsolute(container)
    │                  ├─ getImages(container)
    │                  └─ return {title, content, text, images, pageUrl, clipType}
    │
    ├─ postProcessImages(payload)
    ├─ callService('POST','notes',payload)
    └─ toast()
```

### 4. 库加载 (requireLib)

```
[Content Script] --runtime.sendMessage({name:'load-script', file:path})--> [Background]
    │
    ├─ getActiveTab() → 获取当前标签页(使用 sender.tab.id 更稳妥)
    ├─ scripting.executeScript({target:{tabId}, files:[path]})
    └─ sendResponse({success:true})

失败时回退: 无（不再有 direct injection 回退）
```

### 5. Toast 通知

```
[Background] --sendMessageToActiveTab({name:'toast', message, noteId?})--> [Content Script]
    │
    ├─ requireLib('i18n/i18n.js') → 加载国际化
    ├─ requireLib('lib/toast.js') → 加载 toast 库
    └─ showToast(message, {duration:7000})

toast() 是 fire-and-forget，无 await → 依赖 sendMessageToActiveTab 内部防御
```

### 6. 错误防御链（核心架构原则）

```
                    sendMessageToActiveTab()  ← 单点防御
                    │ 任何失败 return null
                    │ 绝不 throw
                    │
        ┌───────────┼─────────────┬──────────────┐
        │           │             │              │
   saveWholePage  saveSelection check-selection  toast()
   null → return  null → return  result?.hasSel  fire-and-forget
                                 : false        底层已防御
```

**核心原则：**
- `tabs.sendMessage` 只能在 `sendMessageToActiveTab` 中调用
- `sendMessageToActiveTab` 永远返回 `null` 而非 throw
- 所有调用方必须对 `null` 返回值做检查

---

## 开发规范

- **构建：** `npm run dev` / `npm run build`
- **测试：** `npm test`
- **Git 提交：** `feat:` / `fix:` / `chore:` 前缀，原子提交

---

## 二级文档索引

| 文档 | 说明 |
|------|------|
| `docs/agents/fixes.md` | 全部历史修复记录（根因分析） |
| `docs/agents/checklist.md` | 新增功能安全检查清单 + 消息注册表 |
| `docs/agents/progress.md` | 任务进度、组件统计、项目结构 |
| `docs/architecture.md` | 完整架构文档 |
| `docs/components.md` | 组件详细文档 |
| `docs/development.md` | 开发指南 |
