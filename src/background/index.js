importScripts('lib/browser-polyfill.min.js', 'utils.js', 'trilium_server_facade.js', 'i18n/i18n.js');

function getTriliumServerFacade() {
  return globalThis.triliumServerFacade || window?.triliumServerFacade;
}

let i18nInitialized = false;
async function ensureI18nInitialized() {
  if (!i18nInitialized) {
    await initI18n();
    i18nInitialized = true;
  }
}

browser.commands.onCommand.addListener(async function (command) {
  if (command === "saveWholePage") {
    await saveWholePage();
  } else if (command === "saveSelection") {
    await saveSelection();
  } else {
    console.log("Unrecognized command", command);
  }
});

async function setDevIcon() {
  if (isDevEnv()) {
    try {
      await browser.action.setIcon({
        path: {
          "16": "../icons/logo3-dev_16x16.png",
          "48": "../icons/logo3-dev_48x48.png",
          "128": "../icons/logo3-dev_128x128.png"
        }
      });
      console.log("Development icon set successfully");
    } catch (error) {
      console.error("Failed to set development icon:", error);
    }
  }
}

async function createContextMenus() {
  try {
    await ensureI18nInitialized();
    
    // Remove all existing context menus to avoid duplicates
    await browser.contextMenus.removeAll();

    // Create the context menu
    browser.contextMenus.create({
      id: "trilium-save-page",
      title: t("save_page_context"),
      contexts: ["page"]
    });

    browser.contextMenus.create({
      id: "trilium-save-selection",
      title: t("save_selection_context"),
      contexts: ["selection"]
    });

    console.log("Context menus created successfully");
  } catch (error) {
    console.error("Error creating context menus:", error);
  }
}

browser.runtime.onInstalled.addListener(async () => {
  await setDevIcon();
  await createContextMenus();
});

browser.runtime.onStartup.addListener(async () => {
  await setDevIcon();
  await createContextMenus();
});

async function getActiveTab() {
  const tabs = await browser.tabs.query({
    active: true,
    currentWindow: true
  });
  return tabs[0];
}

async function sendMessageToActiveTab(message) {
  const activeTab = await getActiveTab();
  if (!activeTab) {
    return null;
  }
  try {
    return await browser.tabs.sendMessage(activeTab.id, message);
  }
  catch (e) {
    return null;
  }
}

function toast(message, noteId = null) {
  sendMessageToActiveTab({
    name: 'toast',
    message: message,
    noteId: noteId
  });
}

function blob2base64(blob) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onloadend = function() {
      resolve(reader.result);
    };
    reader.readAsDataURL(blob);
  });
}

async function fetchImage(url) {
  const resp = await fetch(url);
  const blob = await resp.blob();
  return await blob2base64(blob);
}

async function postProcessImage(image) {
  if (image.src.startsWith("data:image/")) {
    image.dataUrl = image.src;
    image.src = "inline." + image.src.substr(11, 3);
  }
  else {
    try {
      image.dataUrl = await fetchImage(image.src, image);
    }
    catch (e) {
      console.log(`Cannot fetch image from ${image.src}`);
    }
  }
}

async function postProcessImages(resp) {
  if (resp.images) {
    for (const image of resp.images) {
      await postProcessImage(image);
    }
  }
}

async function saveWholePage() {
  try {
    console.log("Starting saveWholePage...");

    const payload = await sendMessageToActiveTab({name: 'trilium-save-page'});
    if (!payload) {
      console.log("Content script not available on this page");
      return;
    }
    console.log("Received payload from content script:", payload);

    await postProcessImages(payload);
    console.log("Images post-processed");

    const resp = await getTriliumServerFacade().callService('POST', 'notes', payload);
    console.log("Response from Trilium:", resp);

    if (!resp) {
      console.log("No response from Trilium server");
      await ensureI18nInitialized();
      toast(t("failed_to_save", {error: "Trilium server not reachable"}));
      return;
    }

    await ensureI18nInitialized();
    toast(t("page_saved"), resp.noteId);
    console.log("Page save completed successfully");
  } catch (error) {
    console.error("Error in saveWholePage:", error);
    await ensureI18nInitialized();
    toast(t("failed_to_save", {error: error.message}));
  }
}

async function saveSelection() {
  try {
    console.log("Starting saveSelection...");

    const payload = await sendMessageToActiveTab({name: 'trilium-save-selection'});
    if (!payload) {
      console.log("Content script not available on this page");
      return;
    }
    console.log("Received selection payload from content script:", payload);

    await postProcessImages(payload);
    console.log("Images post-processed");

    const resp = await getTriliumServerFacade().callService('POST', 'notes', payload);
    console.log("Response from Trilium:", resp);

    if (!resp) {
      console.log("No response from Trilium server");
      await ensureI18nInitialized();
      toast(t("failed_to_save", {error: "Trilium server not reachable"}));
      return;
    }

    await ensureI18nInitialized();
    toast(t("selection_saved"), resp.noteId);
    console.log("Selection save completed successfully");
  } catch (error) {
    console.error("Error in saveSelection:", error);
    await ensureI18nInitialized();
    toast(t("failed_to_save", {error: error.message}));
  }
}

browser.contextMenus.onClicked.addListener(async function(info, tab) {
  try {
    if (info.menuItemId === 'trilium-save-page') {
      await saveWholePage();
    }
    else if (info.menuItemId === 'trilium-save-selection') {
      await saveSelection();
    }
    else {
      console.log("Unrecognized menuItemId", info.menuItemId);
    }
  } catch (error) {
    console.error("Error in context menu handler:", error);
    await ensureI18nInitialized();
    toast(t("failed_to_save", {error: error.message}) || "Failed to save: " + error.message);
  }
});

browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log("=== BACKGROUND MESSAGE HANDLER ===");
  console.log("Received message:", request);

  if (request.name === 'load-script') {
    console.log("=== LOAD-SCRIPT HANDLER TRIGGERED ===");
    console.log("File to load:", request.file);

    (async () => {
      try {
        const activeTab = await getActiveTab();
        console.log("Active tab ID:", activeTab.id);

        const result = await browser.scripting.executeScript({
          target: { tabId: activeTab.id },
          files: [request.file]
        });
        console.log("Script executed successfully:", request.file);
        sendResponse({success: true, result: result});
      } catch (error) {
        console.error("Failed to execute script:", error);
        sendResponse({success: false, error: error.message});
      }
    })();

    return true;
  }

  (async () => {
    try {
      if (request.name === 'openNoteInTrilium') {
        const resp = await getTriliumServerFacade().callService('POST', 'open/' + request.noteId);

        if (!resp) {
          sendResponse({success: false});
          return;
        }

        if (resp.result === 'open-in-browser') {
          const {triliumServerUrl} = await browser.storage.sync.get("triliumServerUrl");

          if (triliumServerUrl) {
            const noteUrl = triliumServerUrl + '/#' + request.noteId;
            console.log("Opening new tab in browser", noteUrl);
            browser.tabs.create({ url: noteUrl });
          }
          else {
            console.error("triliumServerUrl not found in local storage.");
          }
        }
        sendResponse({success: true});
      }
      else if (request.name === 'save-whole-page') {
        const result = await saveWholePage();
        sendResponse({success: true, result: result});
      }
      else if (request.name === 'trigger-trilium-search') {
        getTriliumServerFacade().triggerSearchForTrilium();
        sendResponse({success: true});
      }
      else if (request.name === 'send-trilium-search-status') {
        getTriliumServerFacade().sendTriliumSearchStatusToPopup();
        sendResponse({success: true});
      }
      else if (request.name === 'trigger-trilium-search-note-url') {
        const activeTab = await getActiveTab();
        getTriliumServerFacade().triggerSearchNoteByUrl(activeTab.url);
        sendResponse({success: true});
      }
      else if (request.name === 'check-selection') {
        const result = await sendMessageToActiveTab({name: 'check-selection'});
        sendResponse({success: true, hasSelection: result ? result.hasSelection : false});
      }
      else if (request.name === 'save-selection') {
        const result = await saveSelection();
        sendResponse({success: true, result: result});
      }
      else {
        console.log("=== UNKNOWN COMMAND ===");
        console.log("Request name:", request.name);
        sendResponse({success: false, error: 'Unknown command: ' + request.name});
      }
    } catch (error) {
      console.error("Error in message handler:", error);
      sendResponse({success: false, error: error.message});
    }
  })();

  return true;
});

