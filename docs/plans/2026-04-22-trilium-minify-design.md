# Trilium Web Clipper Plus 精简版实施计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 精简扩展功能，只保留「整个页面保存到Trilium」核心功能，便于理解核心业务逻辑。

**Architecture:** 保留页面保存核心逻辑(background+popup+content协作)，删除截图/选中文本/剪贴板等辅助功能入口及相关代码。

**Tech Stack:** Vanilla JavaScript (ES6+), Chrome Manifest V3

---

## Task 1: 精简 manifest.json - 删除多余 permissions 和 commands

**Files:**
- Modify: `manifest.json`

**Step 1: 编辑 manifest.json**

将 permissions 改为:
```json
"permissions": [
  "activeTab",
  "tabs",
  "storage",
  "contextMenus",
  "scripting"
],
```

将 commands 改为只保留 saveWholePage:
```json
"commands": {
  "saveWholePage": {
    "description": "Save the current page",
    "suggested_key": {
      "default": "Alt+Shift+S"
    }
  }
}
```

---

## Task 2: 精简 background.js - 删除非核心函数

**Files:**
- Modify: `background.js` (约810行 → 约200行)

**Step 1: 删除以下函数**
- cropImage()
- takeCroppedScreenshot()
- takeWholeScreenshot()
- saveCroppedScreenshot()
- saveWholeScreenshot()
- saveImage()
- getImagePayloadFromSrc()
- saveSelection()
- saveLinkWithNote()
- saveTabs()
- getTabsPayload()
- pasteFromClipboard()
- saveClipboardContent()
- generateTitleFromContent()
- isHtmlContent()
- formatContent()

**Step 2: 简化 contextMenus.onClicked**
只保留 trilium-save-page 分支

**Step 3: 简化 createContextMenus()**
只创建"保存页面"菜单项

**Step 4: 简化键盘快捷键处理**
只保留 saveWholePage

---

## Task 3: 简化 popup/popup.html

**Files:**
- Modify: `popup/popup.html`

**Step 1: 删除以下按钮**
- save-cropped-screenshot-button
- save-whole-screenshot-button
- save-link-with-note-button
- save-tabs-button
- paste-clipboard-button

**Step 2: 删除相关 wrapper**
- save-link-with-note-wrapper
- paste-clipboard-wrapper

**Step 3: 保留**
- save-whole-page-button
- show-options-button
- show-help-button
- connection-status 相关

---

## Task 4: 简化 popup/popup.js

**Files:**
- Modify: `popup/popup.js`

**Step 1: 删除以下代码**
- $saveCroppedScreenShotButton 相关
- $saveWholeScreenShotButton 相关
- $saveTabsButton 相关
- $pasteClipboardButton 相关
- $saveLinkWithNoteWrapper 相关
- saveLinkWithNote() 函数
- saveClipboardContent() 函数
- generateTitleFromContent() 函数
- isHtmlContent() 函数
- formatContent() 函数

**Step 2: 保留**
- $showOptionsButton 事件
- $saveWholePageButton 事件
- 连接状态检测代码

---

## Task 5: 简化 content.js

**Files:**
- Modify: `content.js`

**Step 1: 删除以下函数/代码**
- getRectangleArea()
- prepareMessageResponse 中的:
  - trilium-get-rectangle-for-screenshot
  - read-clipboard
  - trilium-save-selection

**Step 2: 保留**
- trilium-save-page 消息处理
- getReadableDocument()
- getImages()
- makeLinksAbsolute()
- getDocumentDates()

---

## Task 6: 删除 offscreen.html 和 offscreen.js

**Files:**
- Delete: `offscreen.html`
- Delete: `offscreen.js`

---

## Task 7: 简化 popup/popup.css

**Files:**
- Modify: `popup/popup.css`

**Step 1: 删除不需要的样式**
- #save-link-with-note-wrapper
- #save-link-with-note-textarea
- #save-button (如果仅用于保存链接)

---

## 预期结果

- 代码行数减少约60%
- 保留完整的「页面保存」核心逻辑
- 保留服务器配置入口
- 保持右键菜单和快捷键入口
