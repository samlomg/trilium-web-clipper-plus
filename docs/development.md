# Development Guide

This guide provides comprehensive information for developers working on the Trilium Web Clipper Plus extension.

## Table of Contents

- [Getting Started](#getting-started)
- [Development Environment](#development-environment)
- [Project Structure](#project-structure)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Building](#building)
- [Debugging](#debugging)
- [Contributing](#contributing)
- [Deployment](#deployment)

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 18 or higher
- **npm**: Version 9 or higher (comes with Node.js)
- **Git**: For version control
- **Browser**: Chrome or Firefox for testing

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/trilium-web-clipper-plus.git
cd trilium-web-clipper-plus
```

2. **Install dependencies:**
```bash
npm install
```

3. **Verify installation:**
```bash
npm run dev
```

4. **Load extension in browser:**
   - Chrome: Go to `chrome://extensions/`, enable Developer mode, click "Load unpacked", select `dist` directory
   - Firefox: Go to `about:debugging#/runtime/this-firefox`, click "Load Temporary Add-on", select `dist/manifest.json`

## Development Environment

### Development Server

Start the development server with hot module replacement:

```bash
npm run dev
```

The development server will:
- Watch for file changes
- Automatically rebuild on changes
- Provide source maps for debugging
- Run in development mode

### File Watching

The development server watches for changes in:
- `src/` directory
- `public/` directory
- Configuration files

### Environment Variables

Create a `.env` file in the root directory for environment-specific settings:

```env
NODE_ENV=development
DEBUG=true
```

## Project Structure

```
trilium-web-clipper-plus/
├── src/                      # Source code
│   ├── components/           # React components
│   │   ├── popup/           # Popup components
│   │   ├── options/         # Options page components
│   │   ├── content/         # Content script components
│   │   └── background/      # Background service components
│   ├── contexts/            # React contexts
│   ├── hooks/               # Custom React hooks
│   ├── i18n/                # Internationalization
│   │   └── locales/         # Translation files
│   ├── lib/                 # External libraries
│   ├── styles/              # CSS styles
│   ├── utils.js             # Utility functions
│   ├── popup/               # Popup entry point
│   ├── options/             # Options entry point
│   ├── content/             # Content script entry point
│   └── background/          # Background service entry point
├── scripts/                 # Build and utility scripts
│   └── copy-assets.js       # Asset copying script
├── dist/                    # Build output (generated)
├── icons/                   # Extension icons
├── docs/                    # Documentation
│   ├── architecture.md      # Architecture documentation
│   ├── components.md        # Component documentation
│   └── development.md       # This file
├── tests/                   # Test files
├── .gitignore              # Git ignore rules
├── package.json            # Project configuration
├── vite.config.js          # Vite configuration
├── vitest.config.js        # Vitest configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── manifest.json           # Extension manifest
└── README.md               # Project README
```

## Coding Standards

### Code Style

Follow these coding standards for consistency:

#### JavaScript/JSX

- Use 2 spaces for indentation
- Use single quotes for strings
- Use semicolons at the end of statements
- Use const/let instead of var
- Use arrow functions for callbacks
- Use template literals for string interpolation

**Good:**
```jsx
const MyComponent = ({ prop }) => {
  const handleClick = () => {
    console.log('Clicked!');
  };

  return <button onClick={handleClick}>{prop}</button>;
};
```

**Bad:**
```jsx
var MyComponent = function(props) {
  function handleClick() {
    console.log("Clicked!");
  }

  return <button onClick={handleClick}>{props.prop}</button>;
}
```

#### CSS

- Use Tailwind CSS classes
- Avoid inline styles
- Use utility classes for common patterns
- Use custom CSS only when necessary

**Good:**
```jsx
<div className="p-4 bg-white rounded-lg shadow">
  <h1 className="text-xl font-bold">Title</h1>
</div>
```

**Bad:**
```jsx
<div style={{ padding: '16px', backgroundColor: 'white' }}>
  <h1 style={{ fontSize: '20px', fontWeight: 'bold' }}>Title</h1>
</div>
```

### Naming Conventions

#### Components

- Use PascalCase for component names
- Use descriptive names
- Prefix with type if necessary

**Good:**
```jsx
const PopupContainer = () => { ... };
const SaveButton = () => { ... };
const ConnectionStatus = () => { ... };
```

**Bad:**
```jsx
const popupContainer = () => { ... };
const button = () => { ... };
const status = () => { ... };
```

#### Functions

- Use camelCase for function names
- Use descriptive verbs
- Prefix with handle for event handlers

**Good:**
```jsx
const handleClick = () => { ... };
const savePage = () => { ... };
const validateInput = () => { ... };
```

**Bad:**
```jsx
const click = () => { ... };
const save = () => { ... };
const check = () => { ... };
```

#### Variables

- Use camelCase for variable names
- Use descriptive names
- Use const by default, let only when necessary

**Good:**
```jsx
const isConnected = true;
const errorMessage = 'Error occurred';
let counter = 0;
```

**Bad:**
```jsx
const connected = true;
const msg = 'Error occurred';
var count = 0;
```

### File Organization

#### Component Files

Each component should have:
- Component file: `ComponentName.jsx`
- Test file: `ComponentName.test.jsx`
- Styles file (if needed): `ComponentName.css`

**Example:**
```
src/components/popup/
├── PopupContainer.jsx
├── PopupContainer.test.jsx
├── SaveButton.jsx
├── SaveButton.test.jsx
└── ...
```

#### Context Files

Each context should have:
- Context file: `ContextName.jsx`
- Test file: `ContextName.test.jsx`

**Example:**
```
src/contexts/
├── AppContext.jsx
├── AppContext.test.jsx
├── ConnectionContext.jsx
├── ConnectionContext.test.jsx
└── ...
```

### Comments

#### JSDoc Comments

Use JSDoc comments for functions and components:

```jsx
/**
 * Component description
 * @param {Object} props - Component props
 * @param {string} props.title - Component title
 * @param {Function} props.onClick - Click handler
 * @returns {JSX.Element} Rendered component
 */
const MyComponent = ({ title, onClick }) => {
  return <button onClick={onClick}>{title}</button>;
};
```

#### Inline Comments

Use inline comments sparingly for complex logic:

```jsx
// Calculate the total price including tax
const totalPrice = price * (1 + taxRate);
```

### Error Handling

#### Try-Catch Blocks

Always use try-catch for async operations:

```jsx
const handleSave = async () => {
  try {
    await savePage();
    showSuccess('Page saved successfully');
  } catch (error) {
    console.error('Failed to save page:', error);
    showError('Failed to save page');
  }
};
```

#### Error Boundaries

Use error boundaries for component error handling:

```jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <div>Something went wrong.</div>;
    }
    return this.props.children;
  }
}
```

## Testing

### Test Structure

Tests should be organized alongside components:

```
src/components/
├── popup/
│   ├── PopupContainer.jsx
│   └── PopupContainer.test.jsx
└── ...
```

### Writing Tests

#### Unit Tests

Test individual components and functions:

```jsx
import { render, screen } from '@testing-library/react';
import Component from './Component';

describe('Component', () => {
  it('should render correctly', () => {
    render(<Component />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });

  it('should handle click events', () => {
    const handleClick = vi.fn();
    render(<Component onClick={handleClick} />);
    screen.getByRole('button').click();
    expect(handleClick).toHaveBeenCalled();
  });
});
```

#### Integration Tests

Test component interactions:

```jsx
import { render, screen, fireEvent } from '@testing-library/react';
import ParentComponent from './ParentComponent';

describe('ParentComponent', () => {
  it('should update child component on button click', () => {
    render(<ParentComponent />);
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByText('Updated')).toBeInTheDocument();
  });
});
```

### Running Tests

#### Run All Tests

```bash
npm test
```

#### Run Tests in Watch Mode

```bash
npm test -- --watch
```

#### Run Tests with Coverage

```bash
npm test -- --coverage
```

#### Run Specific Test File

```bash
npm test -- Component.test.jsx
```

### Test Best Practices

1. **Test Behavior, Not Implementation**: Test what the component does, not how it does it
2. **Use Descriptive Test Names**: Make test names clear and specific
3. **Test Edge Cases**: Test error states and edge cases
4. **Mock External Dependencies**: Mock APIs, contexts, and hooks
5. **Keep Tests Independent**: Each test should be independent of others
6. **Use Testing Library Queries**: Prefer getByRole, getByLabelText over getByText

## Building

### Development Build

Build for development with source maps:

```bash
npm run dev
```

### Production Build

Build optimized production bundle:

```bash
npm run build
```

The production build will:
- Minify JavaScript and CSS
- Remove unused code (tree shaking)
- Optimize assets
- Generate source maps

### Build Output

The build output is placed in the `dist/` directory:

```
dist/
├── popup.html              # Popup HTML
├── popup.js                # Popup JavaScript
├── popup.css               # Popup styles
├── options.html            # Options HTML
├── options.js              # Options JavaScript
├── options.css             # Options styles
├── content.js              # Content script
├── background.js           # Background service
├── lib/                    # External libraries
├── i18n/                   # Internationalization files
├── icons/                  # Extension icons
└── ...
```

### Build Configuration

Build configuration is in `vite.config.js`:

```javascript
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        popup: path.resolve(__dirname, 'src/popup/index.html'),
        options: path.resolve(__dirname, 'src/options/index.html'),
        content: path.resolve(__dirname, 'src/content/index.js'),
        background: path.resolve(__dirname, 'src/background/index.js')
      }
    }
  }
});
```

## Debugging

### Browser DevTools

#### Chrome DevTools

1. Open DevTools (F12)
2. Go to Extensions tab
3. Find the extension and click "Inspect views: background page"
4. Use console and debugger

#### Firefox DevTools

1. Open DevTools (F12)
2. Go to Debugger tab
3. Find the extension in the list
4. Set breakpoints and debug

### Console Logging

Use console.log for debugging:

```jsx
const handleSave = async () => {
  console.log('Starting save...');
  try {
    const result = await savePage();
    console.log('Save successful:', result);
  } catch (error) {
    console.error('Save failed:', error);
  }
};
```

### Source Maps

Source maps are generated in development builds for easier debugging:

```bash
npm run dev
```

### Debug Mode

Enable debug mode by setting environment variable:

```bash
DEBUG=true npm run dev
```

### Common Debugging Scenarios

#### Extension Not Loading

1. Check manifest.json for errors
2. Verify all files are in dist directory
3. Check browser console for errors
4. Reload the extension

#### Component Not Rendering

1. Check if component is exported
2. Verify component is imported correctly
3. Check for React errors in console
4. Use React DevTools to inspect component tree

#### State Not Updating

1. Check if state is being set correctly
2. Verify useEffect dependencies
3. Check for stale closures
4. Use React DevTools to inspect state

#### Tests Failing

1. Check test setup and mocks
2. Verify test environment
3. Check for async issues
4. Use test runner's debug mode

## Contributing

### Workflow

1. **Create a branch:**
```bash
git checkout -b feature/your-feature-name
```

2. **Make changes:**
   - Write code following coding standards
   - Add tests for new features
   - Update documentation

3. **Test changes:**
```bash
npm test
npm run build
```

4. **Commit changes:**
```bash
git add .
git commit -m "feat: add your feature"
```

5. **Push changes:**
```bash
git push origin feature/your-feature-name
```

6. **Create pull request:**
   - Go to GitHub
   - Create pull request
   - Describe your changes
   - Request review

### Commit Messages

Follow conventional commit format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Test changes
- `chore`: Build process or auxiliary tool changes

**Examples:**
```
feat(popup): add save button functionality

Add save button to popup component with proper error handling
and loading states.

Closes #123
```

```
fix(options): resolve port validation issue

Fix port validation in desktop setup to properly handle
invalid port numbers.

Fixes #456
```

### Code Review

When reviewing code:

1. **Check for bugs**: Look for potential issues
2. **Verify tests**: Ensure tests are adequate
3. **Check documentation**: Verify docs are updated
4. **Check style**: Ensure code follows standards
5. **Provide feedback**: Give constructive feedback

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] Manual testing completed

## Checklist
- [ ] Code follows project style guidelines
- [ ] Tests pass locally
- [ ] Documentation updated
- [ ] No console errors or warnings
```

## Deployment

### Pre-Deployment Checklist

- [ ] All tests pass
- [ ] Build completes successfully
- [ ] Manual testing completed
- [ ] Documentation updated
- [ ] Version number updated
- [ ] Changelog updated

### Versioning

Follow semantic versioning:

- **MAJOR**: Breaking changes
- **MINOR**: New features (backwards compatible)
- **PATCH**: Bug fixes (backwards compatible)

**Example:**
```
1.2.3 -> 1.2.4 (patch)
1.2.3 -> 1.3.0 (minor)
1.2.3 -> 2.0.0 (major)
```

### Release Process

1. **Update version in package.json:**
```json
{
  "version": "1.2.4"
}
```

2. **Update version in manifest.json:**
```json
{
  "version": "1.2.4"
}
```

3. **Build production version:**
```bash
npm run build
```

4. **Test build:**
   - Load extension in browser
   - Test all features
   - Check for errors

5. **Create release:**
   - Tag commit: `git tag v1.2.4`
   - Push tag: `git push origin v1.2.4`
   - Create release on GitHub

6. **Publish:**
   - Upload to Chrome Web Store
   - Upload to Firefox Add-ons

### Distribution

#### Chrome Web Store

1. Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
2. Click "New Item"
3. Upload `dist` directory as ZIP
4. Fill in store listing
5. Submit for review

#### Firefox Add-ons

1. Go to [Firefox Add-ons Developer Hub](https://addons.mozilla.org/en-US/developers/)
2. Click "Submit a New Add-on"
3. Upload `dist` directory as ZIP
4. Fill in listing details
5. Submit for review

## Troubleshooting

### Common Issues

#### Build Fails

**Problem:** Build fails with errors

**Solution:**
1. Check Node.js version (should be 18+)
2. Clear node_modules and reinstall: `rm -rf node_modules && npm install`
3. Clear cache: `npm run build -- --force`
4. Check error messages for specific issues

#### Tests Fail

**Problem:** Tests fail unexpectedly

**Solution:**
1. Check test environment setup
2. Verify mocks are correct
3. Check for async issues
4. Run tests in verbose mode: `npm test -- --verbose`

#### Extension Not Loading

**Problem:** Extension won't load in browser

**Solution:**
1. Check manifest.json for errors
2. Verify all files are in dist directory
3. Check browser console for errors
4. Reload extension

#### Styles Not Applying

**Problem:** Tailwind styles not working

**Solution:**
1. Check Tailwind configuration
2. Verify PostCSS configuration
3. Check if CSS file is imported
4. Clear browser cache

### Getting Help

If you encounter issues:

1. **Check documentation:** Review relevant documentation files
2. **Search issues:** Check GitHub issues for similar problems
3. **Ask for help:** Create a new issue with details
4. **Join community:** Participate in discussions

## Resources

### Documentation

- [React Documentation](https://reactjs.org/docs/)
- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Firefox Add-ons Documentation](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/)
- [Vitest Documentation](https://vitest.dev/)

### Tools

- [React DevTools](https://react.dev/learn/react-developer-tools)
- [Chrome Extension DevTools](https://developer.chrome.com/docs/extensions/mv3/tut_debugging/)
- [ESLint](https://eslint.org/)
- [Prettier](https://prettier.io/)

### Community

- [GitHub Issues](https://github.com/yourusername/trilium-web-clipper-plus/issues)
- [GitHub Discussions](https://github.com/yourusername/trilium-web-clipper-plus/discussions)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/trilium-web-clipper-plus)

## Best Practices Summary

1. **Write Clean Code**: Follow coding standards and best practices
2. **Test Thoroughly**: Write tests for all new features
3. **Document Well**: Keep documentation up to date
4. **Review Code**: Get code reviews before merging
5. **Communicate**: Keep team informed of changes
6. **Learn Continuously**: Stay updated with best practices
7. **Be Professional**: Maintain professional conduct
8. **Help Others**: Assist team members when needed
9. **Think User-Focused**: Consider user experience
10. **Ship Quality**: Deliver high-quality code

---

Happy coding! 🚀
