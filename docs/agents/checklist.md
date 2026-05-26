# 浏览器扩展开发安全检查清单

> 每次新增功能时必须逐条检查。从多次修复中提炼的防御性编程教训。

## 消息通信

- [ ] 新功能是否通过 background 中转消息？（不要从 popup 直接调用 content script）
- [ ] 是否使用了 `sendMessageToActiveTab`？（不要直接使用 `tabs.sendMessage`）
- [ ] 返回值是否做了 null check？
- [ ] 是否有 fire-and-forget 的消息？（确认底层已防御）

## Content Script

- [ ] 是否有新消息类型？是否同时在 content script 和 background 中注册了 handler？
- [ ] 消息名是否与现有消息名冲突？（见下方注册列表）
- [ ] Content script 是否会在所有页面上运行？（manifest.json 的 matches 字段）

## 错误处理

- [ ] try-catch 块中的 `toast()` 调用是否安全？（当前是安全的，但不要破坏这个保证）
- [ ] 是否有未处理的 Promise rejection？
- [ ] 如果改动了 `sendMessageToActiveTab`，是否同步更新了所有调用方？

## 测试

- [ ] handler 是否覆盖了 `null` payload 的测试用例？
- [ ] 是否测试了 content script 不可用时的降级行为？
- [ ] Mock 是否覆盖了 `tabs.sendMessage` 失败的情况？

---

## 当前已注册消息列表

| 消息名 | 方向 | 说明 |
|---|---|---|
| `load-script` | Popup → BG | 加载脚本到当前页面 |
| `openNoteInTrilium` | Popup → BG | 在 Trilium 中打开笔记 |
| `save-whole-page` | Popup → BG | 保存整个页面 |
| `trigger-trilium-search` | Popup → BG | 触发 Trilium 搜索 |
| `send-trilium-search-status` | Popup → BG | 请求连接状态 |
| `trigger-trilium-search-note-url` | Popup → BG | 按 URL 搜索笔记 |
| `check-selection` | Popup → BG → CS | 检查是否有选中文本 |
| `save-selection` | Popup → BG → CS | 保存选中文本 |
| `trilium-save-page` | BG → CS | Content script 提取页面内容 |
| `trilium-save-selection` | BG → CS | Content script 提取选中内容 |
| `toast` | BG → CS | 显示 toast 通知 |
| `trilium-search-status` | BG → Popup | 推送连接状态 |

---

## 核心原则

1. **`sendMessageToActiveTab` 是唯一的 `tabs.sendMessage` 调用点** — 不要绕过它
2. **所有响应必须判 null** — content script 不可达是常态，不是异常
3. **fire-and-forget 消息也要防御** — 不关心返回值不代表不需要错误处理
4. **完整追溯调用链** — 错误的真实路径可能比你想的长 2-3 层
