# 修复记录

> 所有历史修复的根因分析，新增功能前建议查阅避免踩坑。

---

## 修复7: sendMessageToActiveTab 键盘快捷键错误 (2026-05-26)

**现象：** Ctrl+Shift+S (saveSelection) 和 Alt+Shift+S (saveWholePage) 快捷键按下后报错：
```
Error in saveSelection: Error: Could not establish connection. Receiving end does not exist.
```

**根因：** sendMessageToActiveTab 在 `tabs.sendMessage()` 失败时重新抛出错误，而非返回 `null`。

**错误链：**
```
用户按下快捷键 (在无 content script 页面)
  → commands.onCommand 触发 saveWholePage()/saveSelection()
  → sendMessageToActiveTab() 调用 tabs.sendMessage()
  → 失败 → catch 块中 throw e           ← 根因
  → 外层 catch 捕获 → 调用 toast()
  → toast() 内部又调用 sendMessageToActiveTab()
  → 第二次失败 → 未处理的 Promise rejection
  → Chrome 输出 "Error in message handler"
```

**修复：**
1. `sendMessageToActiveTab()`: 所有失败路径返回 `null` (替代 throw)
2. `saveWholePage()` / `saveSelection()`: 在 `payload` 为 null 时提前 return

**涉及文件：** `src/background/index.js:86-97, 150-154, 180-184`

**检查清单：** 所有 `tabs.sendMessage` 调用必须通过 `sendMessageToActiveTab` 且调用方必须检查 null。

---

## 修复6: callService 返回 null 时添加用户反馈

**问题：** `saveWholePage()` 和 `saveSelection()` 中 callService 返回 null 时直接 return，用户看不到任何错误提示。

**修复：** 添加 toast 通知。

---

## 修复5: load-script handler 使用 sender.tab.id

**问题：** 非激活标签页使用 clipper 时，库文件被注入到错误的标签页。

**根因：** load-script handler 使用 `getActiveTab()` 获取目标标签，而非 `sender.tab.id`。

**修复：** 改为 `sender.tab.id`。

**影响范围：** requireLib 的所有调用 (utils.js, JSDOMParser.js, Readability.js, toast.js)。

---

## 修复4: sendMessageToActiveTab 防御性编程

**问题：** 无 content script 页面使用插件时产生 "Could not establish connection" 错误。

**根因：** toast() 调用 sendMessageToActiveTab() 无错误处理，产生未处理的 Promise rejection。

**修复：** sendMessageToActiveTab 返回 null；所有调用者检查 null。

**详见：** 修复7 为此问题的延伸修复，已在 `src/background/index.js:86-97` 实施。

---

## 修复3: ConnectionContext 消息监听

**问题：** 点击"检查"按钮后状态一直显示"未知"。

**根因：** React popup 没有监听来自 background 的 `trilium-search-status` 消息。

**修复：** 在 ConnectionContext 中添加 `useEffect` 监听消息，初始化时主动请求状态。

**时序：**
```
Popup 打开 → ConnectionContext 挂载 → 发送 send-trilium-search-status
  → Background → sendTriliumSearchStatusToPopup()
  → 发送 trilium-search-status → ConnectionContext 接收 → 更新状态 → UI 显示
```

---

## 修复2: manifest.json 路径

**问题：** manifest.json 中的路径包含错误的 "dist/" 前缀。

**修复：** 移除所有路径中的 "dist/" 前缀。

---

## 修复1: manifest.json 到 dist 目录

**问题：** 构建后的 dist 目录缺少 manifest.json。

**修复：** scripts/copy-assets.js 中添加 manifest.json 复制逻辑。
