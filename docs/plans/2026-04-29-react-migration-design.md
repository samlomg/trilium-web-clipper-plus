# Trilium Web Clipper Plus React Migration Design

## 1. 项目架构

**技术栈：**
- 构建工具：Vite
- 前端框架：React 18
- 样式方案：Tailwind CSS
- 状态管理：React Context
- 测试框架：Vitest + React Testing Library
- 语言：JavaScript

**项目结构：**
```
trilium-web-clipper-plus/
├── src/
│   ├── components/          # React 组件
│   │   ├── popup/          # Popup 页面组件
│   │   ├── options/        # Options 页面组件
│   │   ├── content/        # Content script 组件
│   │   └── background/     # Background script 组件
│   ├── contexts/           # React Context
│   ├── hooks/              # 自定义 Hooks
│   ├── utils/              # 工具函数
│   ├── lib/                # 第三方库
│   ├── i18n/               # 国际化
│   └── main.js            # 入口文件
├── public/                # 静态资源
├── dist/                  # 构建输出
├── manifest.json          # 扩展配置
└── vite.config.js         # Vite 配置
```

## 2. 组件设计

### Popup 页面组件
- `PopupContainer`: 主容器组件
- `ConnectionStatus`: 连接状态显示
- `SaveButton`: 保存按钮
- `OptionsButton`: 选项按钮
- `HelpButton`: 帮助按钮

### Options 页面组件
- `OptionsContainer`: 主容器组件
- `DesktopSetup`: 桌面端配置
- `ServerSetup`: 服务器配置
- `AutoClipPatterns`: 自动剪贴模式
- `SaveLinkOptions`: 保存链接选项
- `LanguageSelector`: 语言选择器

### Content Script 组件
- `ContentScript`: 主内容脚本
- `PageParser`: 页面解析器
- `ImageProcessor`: 图片处理器
- `LinkProcessor`: 链接处理器

### Background Script 组件
- `BackgroundService`: 后台服务
- `MessageHandler`: 消息处理器
- `ContextMenuManager`: 上下文菜单管理
- `IconManager`: 图标管理

## 3. 数据流

### Popup 页面数据流
```
用户操作 → React 组件 → Context 状态更新 → Background Script → Trilium Server
```

### Options 页面数据流
```
用户配置 → React 组件 → Browser Storage → Context 状态同步
```

### Content Script 数据流
```
页面内容 → Page Parser → Image Processor → Background Script → Trilium Server
```

### Background Script 数据流
```
消息接收 → Message Handler → 业务逻辑 → Trilium Server → 响应返回
```

## 4. 状态管理

### Context 设计
- `AppContext`: 全局应用状态
- `ConnectionContext`: 连接状态管理
- `SettingsContext`: 设置状态管理
- `I18nContext`: 国际化状态管理

## 5. 错误处理

### 错误处理策略
- 网络错误：显示用户友好的错误消息
- 解析错误：提供详细的错误日志
- 权限错误：引导用户进行权限设置
- 未知错误：记录详细日志并提供通用错误消息

### 错误边界
- 为每个主要组件添加 Error Boundary
- 提供降级 UI 和错误恢复选项

## 6. 测试策略

### 单元测试
- 组件渲染测试
- 状态管理测试
- 工具函数测试
- Hook 测试

### 集成测试
- 页面交互测试
- 消息传递测试
- 存储操作测试

### E2E 测试
- 完整用户流程测试
- 跨页面功能测试

## 7. 性能优化

### 代码分割
- 按路由进行代码分割
- 懒加载非关键组件

### 缓存策略
- 利用浏览器缓存
- 合理使用 React.memo

### 资源优化
- 图片懒加载
- CSS 压缩
- JS 压缩

## 8. 安全考虑

### CSP 配置
- 更新 manifest.json 的 CSP 策略
- 允许必要的内联脚本

### 数据验证
- 输入验证
- 输出编码
- XSS 防护

### 权限管理
- 最小权限原则
- 明确的权限请求

## 9. 国际化

### 支持语言
- 英语 (en)
- 中文 (zh)

### i18n 实现
- 使用 React Context 进行语言切换
- 动态加载语言包
- 组件级别的翻译支持

## 10. 文档要求

### 代码文档
- 每个组件必须有 JSDoc 注释
- 复杂函数必须有详细说明
- 关键算法必须有注释

### 用户文档
- 安装指南
- 使用说明
- 配置指南
- 故障排除

### 开发文档
- 架构说明
- 组件文档
- API 文档
- 贡献指南