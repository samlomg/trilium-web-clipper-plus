# Trilium Web Clipper Plus

A powerful browser extension for saving web content to Trilium Notes. Built with React and modern web technologies.

## Features

- **Save Whole Pages**: Save entire web pages to Trilium with one click
- **Save Selections**: Save selected text and content
- **Save Images**: Save images directly to Trilium
- **Save Links**: Save links with notes
- **Auto-Clip**: Automatically clip pages matching URL patterns
- **Multiple Connections**: Support for both desktop and server instances
- **Internationalization**: Support for English and Chinese languages
- **Keyboard Shortcuts**: Quick access with Alt+Shift+S

## Installation

### From Source

1. Clone the repository:
```bash
git clone https://github.com/yourusername/trilium-web-clipper-plus.git
cd trilium-web-clipper-plus
```

2. Install dependencies:
```bash
npm install
```

3. Build the extension:
```bash
npm run build
```

4. Load the extension in your browser:
   - Chrome: Go to `chrome://extensions/`, enable Developer mode, and click "Load unpacked"
   - Firefox: Go to `about:debugging#/runtime/this-firefox`, click "Load Temporary Add-on"

### From Release

Download the latest release from the [Releases page](https://github.com/yourusername/trilium-web-clipper-plus/releases) and load it in your browser.

## Configuration

### Desktop Instance

By default, the extension tries to connect to Trilium desktop on port 37740 (dev) or 37840 (production). If you're using a different port:

1. Open the extension options
2. Enter your custom port in the "Trilium desktop port" field
3. Click "Save"

### Server Instance

To configure a server instance as a fallback:

1. Open the extension options
2. Enter your server URL in the "Trilium server URL" field
3. Enter your password
4. Optionally enter a TOTP code if enabled
5. Click "Login to the server instance"

### Auto-Clip Patterns

To automatically clip pages matching specific URL patterns:

1. Open the extension options
2. Enter URL patterns (one per line) in the "Auto-clip URL patterns" field
3. Click "Save patterns"

### Save Link Options

To include the page URL at the beginning of note content when using "Save link with a note":

1. Open the extension options
2. Check the "Include page URL at the beginning of note content" checkbox

### Language

To change the language:

1. Open the extension options
2. Select your preferred language from the dropdown
3. The change takes effect immediately

## Usage

### Saving Pages

1. **From Popup**: Click the extension icon and click "Save whole page"
2. **From Context Menu**: Right-click on the page and select "Save whole page to Trilium"
3. **From Keyboard**: Press Alt+Shift+S

### Saving Selections

1. Select text on the page
2. Right-click and select "Save selection to Trilium"

### Saving Images

1. Right-click on an image
2. Select "Save image to Trilium"

### Saving Links

1. Right-click on a link
2. Select "Save link to Trilium"

## Development

### Prerequisites

- Node.js 18+
- npm or yarn

### Setup

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Run tests:
```bash
npm test
```

4. Build for production:
```bash
npm run build
```

### Project Structure

```
trilium-web-clipper-plus/
├── src/
│   ├── components/       # React components
│   │   ├── popup/      # Popup components
│   │   ├── options/    # Options page components
│   │   ├── content/    # Content script components
│   │   └── background/ # Background service components
│   ├── contexts/       # React contexts
│   ├── hooks/          # Custom React hooks
│   ├── i18n/           # Internationalization
│   ├── lib/            # External libraries
│   ├── styles/         # CSS styles
│   ├── utils.js        # Utility functions
│   ├── popup/          # Popup entry point
│   ├── options/        # Options entry point
│   ├── content/        # Content script entry point
│   └── background/     # Background service entry point
├── scripts/            # Build scripts
├── dist/               # Build output
├── icons/              # Extension icons
└── manifest.json       # Extension manifest
```

### Testing

The project uses Vitest for testing. Run tests with:

```bash
npm test
```

For interactive test UI:

```bash
npm run test:ui
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

Auto-fix issues:

```bash
npm run lint:fix
```

## Architecture

The extension is built with React and follows a component-based architecture:

- **Popup**: Main UI for saving content
- **Options**: Configuration page
- **Content Script**: Injected into web pages to extract content
- **Background Service**: Handles communication with Trilium and browser events

For more details, see [ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Trilium Notes](https://github.com/zadam/trilium) - The note-taking application this extension integrates with
- [Readability](https://github.com/mozilla/readability) - For content extraction
- [React](https://reactjs.org/) - UI framework
- [Vite](https://vitejs.dev/) - Build tool

## Support

For issues and questions:
- Open an issue on GitHub
- Check the [documentation](docs/)
- Join the community discussions

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for a list of changes in each version.
