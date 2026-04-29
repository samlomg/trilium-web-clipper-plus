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
const $saveWholePageButton = $("#save-whole-page-button");

$showOptionsButton.on("click", () => browser.runtime.openOptionsPage());

$saveWholePageButton.on("click", () => sendMessage({name: 'save-whole-page'}));

$("#show-help-button").on("click", () => {
    window.open("https://github.com/zadam/trilium/wiki/Web-clipper", '_blank');
});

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
    else if (request.name === "trilium-previously-visited") {
        const {searchNote} = request;
        if (searchNote.status === 'found') {
            const a = createLink({name: 'openNoteInTrilium', noteId: searchNote.noteId}, t("open_in_trilium"));
            noteFound = t("already_visited");
            $alreadyVisited.html(noteFound);
            $alreadyVisited[0].appendChild(a);
        } else {
            $alreadyVisited.html('');
        }
    }
});

function createLink(clickAction, text) {
    const link = document.createElement('a');
    link.href = "javascript:";
    link.style.color = "lightskyblue";
    link.appendChild(document.createTextNode(text));
    link.addEventListener("click", () => {
        browser.runtime.sendMessage(null, clickAction);
    });
    return link;
}

const $checkConnectionButton = $("#check-connection-button");

$checkConnectionButton.on("click", () => {
    browser.runtime.sendMessage({
        name: "trigger-trilium-search"
    })
});

$(async () => {
    await initI18n();
    browser.runtime.sendMessage({name: "send-trilium-search-status"});
});
