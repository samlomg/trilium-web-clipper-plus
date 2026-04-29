# Component Documentation

This document provides detailed information about all React components in the Trilium Web Clipper Plus extension.

## Table of Contents

- [Popup Components](#popup-components)
- [Options Components](#options-components)
- [Content Components](#content-components)
- [Background Components](#background-components)
- [Context Components](#context-components)

## Popup Components

### PopupContainer

**Location:** `src/components/popup/PopupContainer.jsx`

**Description:** Main container component for the popup UI.

**Props:** None

**State:**
- Uses `useAppContext` for loading and error states
- Uses `useConnectionContext` for connection status
- Uses `useI18nContext` for translations

**Example Usage:**
```jsx
<PopupContainer />
```

**Features:**
- Displays loading state
- Displays error state
- Shows connection status
- Provides save functionality
- Navigation buttons

**Dependencies:**
- `ConnectionStatus`
- `SaveButton`
- `OptionsButton`
- `HelpButton`

---

### ConnectionStatus

**Location:** `src/components/popup/ConnectionStatus.jsx`

**Description:** Displays the current Trilium connection status.

**Props:** None

**State:**
- Uses `useConnectionContext` for connection status

**Example Usage:**
```jsx
<ConnectionStatus />
```

**Features:**
- Shows connection status text
- Displays port number if connected to desktop
- Shows server URL if connected to server
- Handles version mismatch

**Status Types:**
- `unknown`: Connection status unknown
- `searching`: Searching for Trilium
- `found-desktop`: Connected to desktop instance
- `found-server`: Connected to server instance
- `not-found`: Trilium not found
- `version-mismatch`: Version mismatch

---

### SaveButton

**Location:** `src/components/popup/SaveButton.jsx`

**Description:** Button to save the current page to Trilium.

**Props:**
- `onClick` (function): Click handler
- `disabled` (boolean): Whether button is disabled

**Example Usage:**
```jsx
<SaveButton
  onClick={handleSave}
  disabled={!isConnected}
/>
```

**Features:**
- Disabled when not connected
- Shows loading state during save
- Displays save confirmation

---

### OptionsButton

**Location:** `src/components/popup/OptionsButton.jsx`

**Description:** Button to open the options page.

**Props:** None

**Example Usage:**
```jsx
<OptionsButton />
```

**Features:**
- Opens options page on click
- Styled as icon button

---

### HelpButton

**Location:** `src/components/popup/HelpButton.jsx`

**Description:** Button to display help information.

**Props:** None

**Example Usage:**
```jsx
<HelpButton />
```

**Features:**
- Opens help dialog on click
- Styled as icon button

---

## Options Components

### OptionsContainer

**Location:** `src/components/options/OptionsContainer.jsx`

**Description:** Main container component for the options page.

**Props:** None

**State:**
- Uses `useAppContext` for loading and error states
- Uses `useSettingsContext` for settings
- Uses `useI18nContext` for translations

**Example Usage:**
```jsx
<OptionsContainer />
```

**Features:**
- Displays loading state
- Displays error state
- Organizes all options sections
- Provides consistent layout

**Dependencies:**
- `DesktopSetup`
- `ServerSetup`
- `AutoClipPatterns`
- `SaveLinkOptions`
- `LanguageSelector`

---

### DesktopSetup

**Location:** `src/components/options/DesktopSetup.jsx`

**Description:** Component for configuring Trilium desktop instance.

**Props:** None

**State:**
- Uses `useSettingsContext` for settings
- Uses `useI18nContext` for translations

**Example Usage:**
```jsx
<DesktopSetup />
```

**Features:**
- Input for custom port
- Save button
- Validation for port number
- Success/error messages

**Settings:**
- `triliumDesktopPort`: Custom port for desktop instance

---

### ServerSetup

**Location:** `src/components/options/ServerSetup.jsx`

**Description:** Component for configuring Trilium server instance.

**Props:** None

**State:**
- Uses `useSettingsContext` for settings
- Uses `useI18nContext` for translations

**Example Usage:**
```jsx
<ServerSetup />
```

**Features:**
- Server URL input
- Password input
- TOTP code input (optional)
- Login button
- Remove setup option
- Success/error messages

**Settings:**
- `triliumServerUrl`: Server URL
- `authToken`: Authentication token

---

### AutoClipPatterns

**Location:** `src/components/options/AutoClipPatterns.jsx`

**Description:** Component for managing auto-clip URL patterns.

**Props:** None

**State:**
- Uses `useSettingsContext` for settings
- Uses `useI18nContext` for translations

**Example Usage:**
```jsx
<AutoClipPatterns />
```

**Features:**
- Textarea for URL patterns
- Save button
- Success/error messages

**Settings:**
- `autoClipPatterns`: URL patterns for auto-clipping

**Pattern Format:**
- One pattern per line
- Supports wildcards
- Case-sensitive

---

### SaveLinkOptions

**Location:** `src/components/options/SaveLinkOptions.jsx`

**Description:** Component for configuring save link options.

**Props:** None

**State:**
- Uses `useSettingsContext` for settings
- Uses `useI18nContext` for translations

**Example Usage:**
```jsx
<SaveLinkOptions />
```

**Features:**
- Checkbox for including URL
- Description text
- Auto-save on change

**Settings:**
- `includeUrlInNote`: Whether to include URL in note

---

### LanguageSelector

**Location:** `src/components/options/LanguageSelector.jsx`

**Description:** Component for selecting interface language.

**Props:** None

**State:**
- Uses `useI18nContext` for translations

**Example Usage:**
```jsx
<LanguageSelector />
```

**Features:**
- Dropdown for language selection
- Auto-save on change
- Supports English and Chinese

**Supported Languages:**
- English (en)
- Chinese (zh)

---

## Content Components

### ContentScript

**Location:** `src/components/content/ContentScript.jsx`

**Description:** Main component for content script functionality.

**Props:** None

**State:**
- Uses `useAppContext` for loading and error states
- Uses `useConnectionContext` for connection status
- Uses `useI18nContext` for translations

**Example Usage:**
```jsx
<ContentScript />
```

**Features:**
- Displays content script status
- Shows connection status
- Handles page extraction

**Note:** This component is primarily for development and testing. The actual content script functionality is implemented in `src/content/index.js`.

---

## Background Components

### BackgroundService

**Location:** `src/components/background/BackgroundService.jsx`

**Description:** Main component for background service functionality.

**Props:** None

**State:**
- Uses `useAppContext` for loading and error states
- Uses `useConnectionContext` for connection status
- Uses `useI18nContext` for translations

**Example Usage:**
```jsx
<BackgroundService />
```

**Features:**
- Displays service status
- Shows connection status
- Handles background tasks

**Note:** This component is primarily for development and testing. The actual background service functionality is implemented in `src/background/index.js`.

---

## Context Components

### AppProvider

**Location:** `src/contexts/AppContext.jsx`

**Description:** Provider for application-wide state.

**Props:**
- `children` (ReactNode): Child components

**State:**
- `loading`: Loading state
- `error`: Error state

**Example Usage:**
```jsx
<AppProvider>
  <YourComponent />
</AppProvider>
```

**Hook:** `useAppContext()`

---

### ConnectionProvider

**Location:** `src/contexts/ConnectionContext.jsx`

**Description:** Provider for Trilium connection state.

**Props:**
- `children` (ReactNode): Child components

**State:**
- `status`: Connection status
- `isConnected`: Whether connected
- `triliumSearch`: Search results

**Example Usage:**
```jsx
<ConnectionProvider>
  <YourComponent />
</ConnectionProvider>
```

**Hook:** `useConnectionContext()`

---

### SettingsProvider

**Location:** `src/contexts/SettingsContext.jsx`

**Description:** Provider for user settings.

**Props:**
- `children` (ReactNode): Child components

**State:**
- `settings`: User settings
- `loading`: Loading state
- `updateSettings()`: Update settings function
- `reloadSettings()`: Reload settings function

**Example Usage:**
```jsx
<SettingsProvider>
  <YourComponent />
</SettingsProvider>
```

**Hook:** `useSettingsContext()`

---

### I18nProvider

**Location:** `src/contexts/I18nContext.jsx`

**Description:** Provider for internationalization.

**Props:**
- `children` (ReactNode): Child components

**State:**
- `t()`: Translation function
- `language`: Current language
- `changeLanguage()`: Change language function

**Example Usage:**
```jsx
<I18nProvider>
  <YourComponent />
</I18nProvider>
```

**Hook:** `useI18nContext()`

---

## Custom Hooks

### useMessage

**Location:** `src/hooks/useMessage.js`

**Description:** Hook for message passing between components and background service.

**Returns:**
- `sendMessage()`: Send message function

**Example Usage:**
```jsx
const { sendMessage } = useMessage();
await sendMessage({ name: 'save-whole-page' });
```

---

### useBrowserStorage

**Location:** `src/hooks/useBrowserStorage.js`

**Description:** Hook for accessing browser storage APIs.

**Returns:**
- `getItem()`: Get item from storage
- `setItem()`: Set item in storage
- `removeItem()`: Remove item from storage

**Example Usage:**
```jsx
const { getItem, setItem } = useBrowserStorage();
const value = await getItem('key');
await setItem('key', value);
```

---

## Styling

All components use Tailwind CSS for styling. The main style files are:

- `src/styles/popup.css`: Popup styles
- `src/styles/options.css`: Options styles

### Tailwind Classes

Common Tailwind classes used:

- Layout: `flex`, `grid`, `container`, `max-w-*`
- Spacing: `p-*`, `m-*`, `gap-*`
- Colors: `bg-*`, `text-*`, `border-*`
- Typography: `text-*`, `font-*`
- States: `hover:*`, `disabled:*`, `focus:*`

---

## Component Patterns

### Container Components

Container components manage state and business logic:

```jsx
const ContainerComponent = () => {
  const { state } = useContext();
  const handler = useCallback(() => {
    // Handle logic
  }, [dependencies]);

  return <PresentationalComponent prop={state} onAction={handler} />;
};
```

### Presentational Components

Presentational components focus on UI:

```jsx
const PresentationalComponent = ({ prop, onAction }) => {
  return (
    <div className="...">
      <button onClick={onAction}>{prop}</button>
    </div>
  );
};
```

### Higher-Order Components

Context providers wrap components:

```jsx
const withProviders = (Component) => {
  return (props) => (
    <AppProvider>
      <ConnectionProvider>
        <I18nProvider>
          <Component {...props} />
        </I18nProvider>
      </ConnectionProvider>
    </AppProvider>
  );
};
```

---

## Testing

All components have corresponding test files:

```
src/components/
├── popup/
│   ├── PopupContainer.jsx
│   ├── PopupContainer.test.jsx
│   ├── SaveButton.jsx
│   ├── SaveButton.test.jsx
│   └── ...
└── ...
```

### Test Example

```jsx
import { render, screen } from '@testing-library/react';
import Component from './Component';

describe('Component', () => {
  it('should render correctly', () => {
    render(<Component />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });
});
```

---

## Best Practices

1. **Use Context**: Access global state through context hooks
2. **Keep Components Small**: Split large components into smaller ones
3. **Use TypeScript**: Add type definitions for better type safety
4. **Write Tests**: Maintain test coverage for all components
5. **Follow Naming Conventions**: Use clear, descriptive names
6. **Document Props**: Document all props with JSDoc comments
7. **Handle Errors**: Implement proper error handling
8. **Optimize Performance**: Use memoization where appropriate
9. **Accessibility**: Ensure components are accessible
10. **Responsive Design**: Make components work on different screen sizes

---

## Migration Guide

When migrating from vanilla JS to React:

1. **Identify Components**: Break down UI into logical components
2. **Create Contexts**: Set up necessary context providers
3. **Implement State Management**: Use React state and context
4. **Add Event Handlers**: Convert event listeners to React handlers
5. **Update Styles**: Migrate to Tailwind CSS
6. **Write Tests**: Create test files for each component
7. **Test Thoroughly**: Ensure all functionality works correctly

---

## Troubleshooting

### Common Issues

1. **Component Not Rendering**: Check if component is properly exported
2. **State Not Updating**: Verify state is being set correctly
3. **Context Not Available**: Ensure component is wrapped in provider
4. **Styles Not Applying**: Check Tailwind class names
5. **Tests Failing**: Review test setup and mocks

### Debug Mode

Enable debug mode by setting environment variable:

```bash
DEBUG=true npm test
```

---

## References

- [React Documentation](https://reactjs.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Testing Library Documentation](https://testing-library.com/docs/react-testing-library/)
- [Vitest Documentation](https://vitest.dev/)
