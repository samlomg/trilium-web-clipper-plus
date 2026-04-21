async function sendMessage(message) {
    try {
        return await browser.runtime.sendMessage(message);
    }
    catch (e) {
        console.log("Calling browser runtime failed:", e);

        alert(t("calling_runtime_failed"));
    }
}

const $showOptionsButton = $("#show-options-button");
const $saveCroppedScreenShotButton = $("#save-cropped-screenshot-button");
const $saveWholeScreenShotButton = $("#save-whole-screenshot-button");
const $saveWholePageButton = $("#save-whole-page-button");
const $saveTabsButton = $("#save-tabs-button");
const $pasteClipboardButton = $("#paste-clipboard-button");

$showOptionsButton.on("click", () => browser.runtime.openOptionsPage());

$saveCroppedScreenShotButton.on("click", () => {
    sendMessage({name: 'save-cropped-screenshot'});

    window.close();
});

$saveWholeScreenShotButton.on("click", () => {
    sendMessage({name: 'save-whole-screenshot'});

    window.close();
});

$saveWholePageButton.on("click", () => sendMessage({name: 'save-whole-page'}));

$saveTabsButton.on("click", () => sendMessage({name: 'save-tabs'}));

$pasteClipboardButton.on("click", async () => {
    try {
        // Check if Clipboard API is available
        if (!navigator.clipboard || !navigator.clipboard.readText) {
            alert(t("clipboard_read_failed") + ": Clipboard API not available in this browser");
            return;
        }

        // Try to read clipboard with user gesture
        const clipboardText = await navigator.clipboard.readText();
        
        if (!clipboardText) {
            alert(t("clipboard_empty"));
            return;
        }

        $("#paste-clipboard-textarea").val(clipboardText);
        $("#paste-clipboard-wrapper").show();
        $("#paste-clipboard-textarea")[0].focus();
        updatePasteClipboardSaveButton();
    } catch (err) {
        console.error("Failed to read clipboard:", err);
        console.error("Error name:", err.name);
        console.error("Error message:", err.message);
        
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
            alert(t("clipboard_permission_denied") + "\n\n" + 
                  t("clipboard_permission_denied_detail") || 
                  "Please click 'Paste' in the browser's permission prompt.");
        } else if (err.name === 'NotFoundError') {
            alert(t("clipboard_empty"));
        } else {
            alert(t("clipboard_read_failed") + ": " + err.message + 
                  "\n\nError type: " + err.name);
        }
    }
});

const $saveLinkWithNoteWrapper = $("#save-link-with-note-wrapper");
const $textNote = $("#save-link-with-note-textarea");
const $keepTitle = $("#keep-title-checkbox");
const $pasteClipboardWrapper = $("#paste-clipboard-wrapper");
const $pasteClipboardTextarea = $("#paste-clipboard-textarea");

$textNote.on('keypress', function (event) {
    if ((event.which === 10 || event.which === 13) && event.ctrlKey) {
        saveLinkWithNote();
        return false;
    }

    return true;
});

$pasteClipboardTextarea.on('input', function() {
    updatePasteClipboardSaveButton();
});

$pasteClipboardTextarea.on('keypress', function (event) {
    if ((event.which === 10 || event.which === 13) && event.ctrlKey) {
        saveClipboardContent();
        return false;
    }

    return true;
});

function updatePasteClipboardSaveButton() {
    const hasContent = $pasteClipboardTextarea.val().trim().length > 0;
    $("#paste-clipboard-save-button").prop('disabled', !hasContent);
}

$("#save-link-with-note-button").on("click", () => {
    $saveLinkWithNoteWrapper.show();

    $textNote[0].focus();
});

$("#cancel-button").on("click", () => {
    $saveLinkWithNoteWrapper.hide();
    $textNote.val("");

    window.close();
});

async function saveLinkWithNote() {
    const textNoteVal = $textNote.val().trim();
    let title, content;

    if (!textNoteVal) {
        title = '';
        content = '';
    }
    else if ($keepTitle[0].checked){
        title = '';
        content = textNoteVal;
    }
    else {
        const match = /^(.*?)([.?!]\s|\n)/.exec(textNoteVal);

        if (match) {
            title = match[0].trim();
            content = textNoteVal.substr(title.length).trim();
        }
        else {
            title = textNoteVal;
            content = '';
        }
    }

    content = escapeHtml(content);

    const result = await sendMessage({name: 'save-link-with-note', title, content});

    if (result) {
        $textNote.val('');

        window.close();
    }
}

$("#save-button").on("click", saveLinkWithNote);

// Paste clipboard functionality
async function generateTitleFromContent(content) {
    const trimmed = content.trim();
    if (!trimmed) return '';

    // Try to find the first sentence (ending with .!?)
    const sentenceMatch = /^(.*?[.!?]\s)/.exec(trimmed);
    if (sentenceMatch) {
        let title = sentenceMatch[0].trim();
        // Remove trailing punctuation
        title = title.replace(/[.!?]$/, '').trim();
        return title;
    }

    // If no sentence found, use first 50 characters or first line
    const firstLineMatch = /^(.*?)(\n|$)/.exec(trimmed);
    if (firstLineMatch) {
        const firstLine = firstLineMatch[0].trim();
        if (firstLine.length <= 50) {
            return firstLine;
        }
        return firstLine.substring(0, 47) + '...';
    }

    return trimmed.substring(0, 47) + '...';
}

function isHtmlContent(content) {
    // More accurate HTML detection - check for common HTML tags
    // Matches common HTML tags like <p>, <div>, <span>, <a>, <strong>, <em>, etc.
    // Also matches self-closing tags like <br/>, <img />, etc.
    const htmlTagPattern = /<(?:p|div|span|a|h[1-6]|strong|em|b|i|u|ul|ol|li|br|img|table|tr|td|th|blockquote|code|pre)(?:\s[^>]*)?(?:\/?)>/i;
    return htmlTagPattern.test(content);
}

function formatContent(content) {
    if (isHtmlContent(content)) {
        // Content is already HTML, return as is
        return content;
    }
    // Plain text - convert newlines to paragraphs
    const escaped = escapeHtml(content);
    return '<p>' + escaped.replace(/\n\n+/g, '</p><p>').replace(/\n/g, '</p><p>') + '</p>';
}

async function saveClipboardContent() {
    const clipboardText = $pasteClipboardTextarea.val().trim();

    if (!clipboardText) {
        alert(t("clipboard_empty"));
        return;
    }

    // Generate auto-incremental title like s1, s2, s3...
    const { clipboardCount } = await browser.storage.local.get("clipboardCount");
    let count = clipboardCount || 0;
    count += 1;
    const title = "s" + count;
    await browser.storage.local.set({ clipboardCount: count });
    
    const content = formatContent(clipboardText);

    const result = await sendMessage({name: 'save-clipboard', title, content});

    if (result) {
        $pasteClipboardTextarea.val('');
        $pasteClipboardWrapper.hide();
        window.close();
    }
}

$("#paste-clipboard-save-button").on("click", saveClipboardContent);

$("#paste-clipboard-cancel-button").on("click", () => {
    $pasteClipboardWrapper.hide();
    $pasteClipboardTextarea.val('');
    updatePasteClipboardSaveButton();
});

$("#show-help-button").on("click", () => {
    window.open("https://github.com/zadam/trilium/wiki/Web-clipper", '_blank');
});

function escapeHtml(string) {
    const pre = document.createElement('pre');
    const text = document.createTextNode(string);
    pre.appendChild(text);

    const htmlWithPars = pre.innerHTML.replace(/\n/g, "</p><p>");

    return '<p>' + htmlWithPars + '</p>';
}

const $connectionStatus = $("#connection-status");
const $needsConnection = $(".needs-connection");
const $alreadyVisited = $("#already-visited");

browser.runtime.onMessage.addListener(request => {
    if (request.name === 'trilium-search-status') {
        const {triliumSearch} = request;

        let statusText = triliumSearch.status;
        let isConnected;

        if (triliumSearch.status === 'not-found') {
            statusText = `<span style="color: red">${t("not_found")}</span>`;
            isConnected = false;
        }
        else if (triliumSearch.status === 'version-mismatch') {
            const whatToUpgrade = triliumSearch.extensionMajor > triliumSearch.triliumMajor ? t("trilium_notes") : t("this_extension");

            statusText = `<span style="color: orange">${t("version_mismatch", {whatToUpgrade})}</span>`;
            isConnected = true;
        }
        else if (triliumSearch.status === 'found-desktop') {
            statusText = `<span style="color: green">${t("connected_port", {port: triliumSearch.port})}</span>`;
            isConnected = true;
        }
        else if (triliumSearch.status === 'found-server') {
            statusText = `<span style="color: green" title="Connected to ${triliumSearch.url}">${t("connected_server")}</span>`;
            isConnected = true;
        }

        $connectionStatus.html(statusText);

        if (isConnected) {
            $needsConnection.removeAttr("disabled");
            $needsConnection.removeAttr("title");
            browser.runtime.sendMessage({name: "trigger-trilium-search-note-url"});
        }
        else {
            $needsConnection.attr("disabled", "disabled");
            $needsConnection.attr("title", t("action_needs_connection"));
        }
    }
    else if (request.name == "trilium-previously-visited"){
        const {searchNote} = request;
        if (searchNote.status === 'found'){
            const a = createLink({name: 'openNoteInTrilium', noteId: searchNote.noteId},
            t("open_in_trilium"))
            noteFound = t("already_visited");
            $alreadyVisited.html(noteFound);
            $alreadyVisited[0].appendChild(a);
        }else{
            $alreadyVisited.html('');
        }
        

    }
});

const $checkConnectionButton = $("#check-connection-button");

$checkConnectionButton.on("click", () => {
    browser.runtime.sendMessage({
        name: "trigger-trilium-search"
    })
});

// Initialize i18n and then send trilium search status
$(async () => {
    await initI18n();
    browser.runtime.sendMessage({name: "send-trilium-search-status"});
});
