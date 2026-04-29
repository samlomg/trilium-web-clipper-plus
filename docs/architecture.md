# Architecture Documentation

## Overview

Trilium Web Clipper Plus is a browser extension built with React that enables users to save web content to Trilium Notes. The extension follows a modern component-based architecture with clear separation of concerns.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Browser                              │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │    Popup     │  │   Options    │  │   Content    │     │
│  │   (React)    │  │   (React)    │  │   Script     │     │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘     │
│         │                  │                  │             │
│         └──────────────────┼──────────────────┘             │
│                            │                                │
│                    ┌───────▼────────┐                      │
│                    │  Background    │                      │
│                    │   Service      │                      │
│                    └───────┬────────┘                      │
│                            │                                │
│                    ┌───────▼────────┐                      │
│                    │  Trilium API   │                      │
│                    └────────────────┘                      │
└─────────────────────────────────────────────────────────────┘
```

## Components

### 1. Popup

The popup is the main UI component that users interact with when clicking the extension icon.

**Responsibilities:**
- Display connection status
- Provide save options
- Show navigation buttons (Options, Help)
- Handle user interactions

**Key Components:**
- `PopupContainer`: Main container
- `ConnectionStatus`: Shows Trilium connection status
- `SaveButton`: Triggers save action
- `OptionsButton`: Opens options page
- `HelpButton`: Displays help information

**Entry Point:** `src/popup/index.jsx`

### 2. Options

The options page allows users to configure the extension.

**Responsibilities:**
- Configure desktop instance settings
- Configure server instance settings
- Set up auto-clip patterns
- Configure save link options
- Select language

**Key Components:**
- `OptionsContainer`: Main container
- `DesktopSetup`: Desktop instance configuration
- `ServerSetup`: Server instance configuration
- `AutoClipPatterns`: Auto-clip pattern management
- `SaveLinkOptions`: Save link options
- `LanguageSelector`: Language selection

**Entry Point:** `src/options/index.jsx`

### 3. Content Script

The content script is injected into web pages to extract content.

**Responsibilities:**
- Extract page content using Readability
- Process images
- Make links absolute
- Extract document metadata
- Handle save requests

**Key Functions:**
- `getReadableDocument()`: Extract readable content
- `getImages()`: Process page images
- `makeLinksAbsolute()`: Convert relative links to absolute
- `getDocumentDates()`: Extract publication dates

**Entry Point:** `src/content/index.js`

### 4. Background Service

The background service handles extension-wide events and communication.

**Responsibilities:**
- Manage Trilium connection
- Handle context menu events
- Process keyboard shortcuts
- Handle message passing
- Manage icon state

**Key Functions:**
- `saveWholePage()`: Save entire page
- `createContextMenus()`: Create context menu items
- `handleMessage()`: Process incoming messages
- `setDevIcon()`: Set development icon

**Entry Point:** `src/background/index.js`

## Data Flow

### Save Page Flow

```
User Action
    ↓
Popup/Context Menu
    ↓
Background Service
    ↓
Content Script (extract content)
    ↓
Background Service (process images)
    ↓
Trilium API (save note)
    ↓
Toast Notification
```

### Configuration Flow

```
User Input
    ↓
Options Page
    ↓
Settings Context
    ↓
Browser Storage
    ↓
Background Service (read settings)
    ↓
Trilium Connection
```

## Contexts

### AppContext

Provides application-wide state and functionality.

**State:**
- `loading`: Loading state
- `error`: Error state

**Usage:**
```jsx
const { loading, error } = useAppContext();
```

### ConnectionContext

Manages Trilium connection state.

**State:**
- `status`: Connection status ('unknown', 'searching', 'found-desktop', 'found-server', 'not-found', 'version-mismatch')
- `isConnected`: Whether connected to Trilium
- `triliumSearch`: Trilium search results

**Usage:**
```jsx
const { status, isConnected } = useConnectionContext();
```

### SettingsContext

Manages user settings and preferences.

**State:**
- `settings`: User settings object
- `loading`: Loading state
- `updateSettings()`: Update settings function
- `reloadSettings()`: Reload settings function

**Default Settings:**
```javascript
{
  triliumDesktopPort: '',
  triliumServerUrl: '',
  authToken: '',
  autoClipPatterns: '',
  includeUrlInNote: false,
  language: 'en'
}
```

**Usage:**
```jsx
const { settings, updateSettings } = useSettingsContext();
```

### I18nContext

Provides internationalization support.

**State:**
- `t()`: Translation function
- `language`: Current language
- `changeLanguage()`: Change language function

**Supported Languages:**
- English (en)
- Chinese (zh)

**Usage:**
```jsx
const { t, language } = useI18nContext();
```

## Hooks

### useMessage

Handles message passing between components and background service.

**Functions:**
- `sendMessage()`: Send message to background service

**Usage:**
```jsx
const { sendMessage } = useMessage();
await sendMessage({ name: 'save-whole-page' });
```

### useBrowserStorage

Provides access to browser storage APIs.

**Functions:**
- `getItem()`: Get item from storage
- `setItem()`: Set item in storage
- `removeItem()`: Remove item from storage

**Usage:**
```jsx
const { getItem, setItem } = useBrowserStorage();
const value = await getItem('key');
await setItem('key', value);
```

## Communication

### Message Passing

The extension uses Chrome's message passing API for communication between components.

**Message Types:**
- `save-whole-page`: Save entire page
- `openNoteInTrilium`: Open note in Trilium
- `trigger-trilium-search`: Trigger Trilium search
- `send-trilium-search-status`: Send search status
- `trigger-trilium-search-note-url`: Search for note by URL
- `toast`: Display toast notification
- `load-script`: Load script in content script

**Example:**
```javascript
// Send message
browser.runtime.sendMessage({ name: 'save-whole-page' });

// Receive message
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.name === 'save-whole-page') {
    // Handle message
  }
});
```

## Storage

### Browser Storage

The extension uses Chrome's storage API for persisting settings and data.

**Storage Areas:**
- `sync`: Synchronized across devices (for settings)
- `local`: Local to device (for temporary data)

**Stored Data:**
- User settings
- Authentication tokens
- Auto-clip patterns
- Language preference

**Example:**
```javascript
// Save to storage
await browser.storage.sync.set({ key: value });

// Read from storage
const { key } = await browser.storage.sync.get('key');
```

## Security

### Content Security Policy

The extension enforces a strict Content Security Policy to prevent security vulnerabilities.

**Policy:**
```json
{
  "content_security_policy": {
    "extension_pages": "script-src 'self'; object-src 'self'"
  }
}
```

### Permissions

The extension requests the following permissions:

- `activeTab`: Access to the active tab
- `tabs`: Access to tab information
- `storage`: Access to browser storage
- `contextMenus`: Create context menu items
- `scripting`: Inject scripts into pages

### Host Permissions

The extension can access all URLs for content extraction:

```json
{
  "host_permissions": [
    "http://*/",
    "https://*/",
    "<all_urls>"
  ]
}
```

## Performance

### Optimization Strategies

1. **Code Splitting**: Components are split into separate chunks
2. **Lazy Loading**: Libraries are loaded on demand
3. **Image Processing**: Images are processed asynchronously
4. **Caching**: Settings and data are cached
5. **Debouncing**: User inputs are debounced

### Build Optimization

The build process includes:
- Minification of JavaScript and CSS
- Tree shaking to remove unused code
- Asset optimization
- Source map generation for debugging

## Testing

### Test Structure

Tests are organized by component and functionality:

```
src/
├── components/
│   ├── popup/
│   │   ├── PopupContainer.test.jsx
│   │   ├── SaveButton.test.jsx
│   │   └── ...
│   ├── options/
│   │   ├── OptionsContainer.test.jsx
│   │   ├── DesktopSetup.test.jsx
│   │   └── ...
│   └── ...
├── contexts/
│   ├── AppContext.test.jsx
│   ├── ConnectionContext.test.jsx
│   └── ...
└── hooks/
    ├── useMessage.test.js
    └── useBrowserStorage.test.js
```

### Test Coverage

The project aims for high test coverage across all components and functionality.

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

## Deployment

### Build Process

1. **Development Build**: `npm run dev` - Starts development server
2. **Production Build**: `npm run build` - Creates optimized production build
3. **Asset Copy**: Copies necessary assets to dist directory

### Distribution

The extension can be distributed as:
- Unpacked extension (for development)
- CRX file (for Chrome)
- XPI file (for Firefox)
- ZIP file (for manual installation)

## Future Enhancements

### Planned Features

1. **Enhanced Image Processing**: Better image handling and optimization
2. **Markdown Support**: Save content as Markdown
3. **Custom Templates**: Support for custom note templates
4. **Batch Operations**: Save multiple pages at once
5. **Cloud Sync**: Sync settings across devices
6. **Advanced Filtering**: More sophisticated content filtering

### Technical Improvements

1. **Performance**: Further optimization of content extraction
2. **Accessibility**: Improve accessibility features
3. **Mobile Support**: Better support for mobile browsers
4. **Offline Mode**: Support for offline operation
5. **Plugin System**: Support for third-party plugins

## Troubleshooting

### Common Issues

1. **Connection Issues**: Check Trilium is running and accessible
2. **Save Failures**: Verify permissions and network connectivity
3. **UI Issues**: Clear browser cache and reload extension
4. **Performance Issues**: Disable auto-clip patterns if needed

### Debug Mode

Enable debug mode by setting the extension name to end with "(dev)" in manifest.json.

## References

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [React Documentation](https://reactjs.org/docs/)
- [Trilium API Documentation](https://github.com/zadam/trilium/wiki/Trilium-API)
- [Readability Documentation](https://github.com/mozilla/readability)
