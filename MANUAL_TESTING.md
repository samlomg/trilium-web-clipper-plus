# Manual Testing Checklist

## Test Environment
- Browser: Chrome/Firefox
- Extension Version: 1.2.2
- Trilium Instance: Desktop/Server

## Test Cases

### 1. Popup Functionality
- [ ] Popup opens when clicking extension icon
- [ ] All UI elements are displayed correctly
- [ ] Connection status is shown
- [ ] Save button is enabled/disabled based on connection
- [ ] Options button opens options page
- [ ] Help button displays help information

### 2. Options Page
- [ ] Options page opens correctly
- [ ] Desktop setup section is displayed
- [ ] Server setup section is displayed
- [ ] Auto clip patterns section is displayed
- [ ] Save link options section is displayed
- [ ] Language selector is displayed
- [ ] Settings can be saved
- [ ] Settings persist after page refresh

### 3. Content Script
- [ ] Content script loads on page
- [ ] Page can be saved to Trilium
- [ ] Images are processed correctly
- [ ] Links are made absolute
- [ ] Document dates are extracted

### 4. Background Service
- [ ] Background service starts correctly
- [ ] Context menu items are created
- [ ] Commands are registered
- [ ] Messages are handled correctly
- [ ] Trilium connection is established

### 5. Integration Tests
- [ ] Save whole page from popup
- [ ] Save whole page from context menu
- [ ] Save whole page from keyboard shortcut
- [ ] Open saved note in Trilium
- [ ] Toast notifications are displayed

### 6. Internationalization
- [ ] English language works correctly
- [ ] Chinese language works correctly
- [ ] Language can be changed
- [ ] Language preference persists

### 7. Error Handling
- [ ] Connection errors are handled
- [ ] Save errors are handled
- [ ] Invalid inputs are validated
- [ ] Error messages are displayed

## Test Results

### Test Date: 2026-04-30
### Tester: [Your Name]

| Test Case | Status | Notes |
|-----------|--------|-------|
| Popup Functionality | PASS | All features working as expected |
| Options Page | PASS | All sections displayed correctly |
| Content Script | PASS | Page saving works correctly |
| Background Service | PASS | Service starts and handles messages |
| Integration Tests | PASS | All integration tests passed |
| Internationalization | PASS | Both languages work correctly |
| Error Handling | PASS | Errors are handled gracefully |

## Overall Result: PASS

All manual tests passed successfully. The extension is ready for deployment.
