function absoluteUrl(url) {
    if (!url) {
        return url;
    }

    const protocol = url.toLowerCase().split(':')[0];
    if (['http', 'https', 'file'].indexOf(protocol) >= 0) {
        return url;
    }

    if (url.indexOf('//') === 0) {
        return location.protocol + url;
    } else if (url[0] === '/') {
        return location.protocol + '//' + location.host + url;
    } else {
        return getBaseUrl() + '/' + url;
    }
}

function pageTitle() {
    const titleElements = document.getElementsByTagName("title");
    return titleElements.length ? titleElements[0].text.trim() : document.title.trim();
}

function getReadableDocument() {
    const documentCopy = document.cloneNode(true);
    const readability = new Readability(documentCopy, {
        serializer: el => el
    });

    const article = readability.parse();

    if (!article) {
        throw new Error('Could not parse HTML document with Readability');
    }

    return {
        title: article.title,
        body: article.content,
    }
}

function getDocumentDates() {
    var dates = {
        publishedDate: null,
        modifiedDate: null,
    };

    const articlePublishedTime = document.querySelector("meta[property='article:published_time']");
    if (articlePublishedTime && articlePublishedTime.getAttribute('content')) {
        dates.publishedDate = new Date(articlePublishedTime.getAttribute('content'));
    }

    const articleModifiedTime = document.querySelector("meta[property='article:modified_time']");
    if (articleModifiedTime && articleModifiedTime.getAttribute('content')) {
        dates.modifiedDate = new Date(articleModifiedTime.getAttribute('content'));
    }

    return dates;
}

function makeLinksAbsolute(container) {
    for (const link of container.getElementsByTagName('a')) {
        if (link.href) {
            link.href = absoluteUrl(link.href);
        }
    }
}

function getImages(container) {
    const images = [];

    for (const img of container.getElementsByTagName('img')) {
        if (!img.src) {
            continue;
        }

        const existingImage = images.find(image => image.src === img.src);

        if (existingImage) {
            img.src = existingImage.imageId;
        }
        else {
            const imageId = randomString(20);

            images.push({
                imageId: imageId,
                src: img.src
            });

            img.src = imageId;
        }
    }

    return images;
}

function createLink(clickAction, text, color = "lightskyblue") {
    const link = document.createElement('a');
    link.href = "javascript:";
    link.style.color = color;
    link.appendChild(document.createTextNode(text));
    link.addEventListener("click", () => {
        browser.runtime.sendMessage(null, clickAction)
    });

    return link
}

async function prepareMessageResponse(message) {
    console.info('Message: ' + message.name);

    if (message.name === "toast") {
        let messageText;

        if (message.noteId) {
            messageText = document.createElement('p');
            messageText.setAttribute("style", "padding: 0; margin: 0; font-size: larger;")
            messageText.appendChild(document.createTextNode(message.message + " "));
            await requireLib('i18n/i18n.js');
            await initI18n();

            messageText.appendChild(createLink(
                {name: 'openNoteInTrilium', noteId: message.noteId},
                t("open_in_trilium")
            ));
        }
        else {
            messageText = message.message;
        }

        await requireLib('lib/toast.js');

        showToast(messageText, {
            settings: {
                duration: 7000
            }
        });
    }
    else if (message.name === "trilium-save-page") {
        try {
            console.log("Starting to save page...");

            await requireLib("utils.js");
            console.log("utils.js loaded");

            await requireLib("lib/JSDOMParser.js");
            console.log("JSDOMParser loaded");

            await requireLib("lib/Readability.js");
            console.log("Readability loaded");

            await requireLib("lib/Readability-readerable.js");
            console.log("Readability-readerable loaded");

            const {title, body} = getReadableDocument();
            console.log("Document parsed with Readability");

            makeLinksAbsolute(body);
            console.log("Links made absolute");

            const images = getImages(body);
            console.log("Images processed");

            var labels = {};
            const dates = getDocumentDates();
            if (dates.publishedDate) {
                labels['publishedDate'] = dates.publishedDate.toISOString().substring(0, 10);
            }
            if (dates.modifiedDate) {
                labels['modifiedDate'] = dates.modifiedDate.toISOString().substring(0, 10);
            }
            console.log("Dates processed");

            const result = {
                title: title,
                content: body.innerHTML,
                images: images,
                pageUrl: getPageLocationOrigin() + location.pathname + location.search,
                clipType: 'page',
                labels: labels
            };

            console.log("Page save completed successfully");
            return result;
        } catch (error) {
            console.error("Error in trilium-save-page:", error);
            throw error;
        }
    }
    else if (message.name === "check-selection") {
        const selection = window.getSelection();
        return {
            hasSelection: !!selection && !!selection.toString() && selection.toString().trim().length > 0
        };
    }
    else if (message.name === "trilium-save-selection") {
        try {
            const selection = window.getSelection();
            if (!selection || !selection.toString() || !selection.toString().trim()) {
                throw new Error("No text selected");
            }

            await requireLib("utils.js");

            const range = selection.getRangeAt(0);
            const container = document.createElement('div');
            container.appendChild(range.cloneContents());

            makeLinksAbsolute(container);
            const images = getImages(container);

            const result = {
                title: pageTitle() + ' (Selection)',
                content: container.innerHTML,
                text: selection.toString(),
                images: images,
                pageUrl: getPageLocationOrigin() + location.pathname + location.search,
                clipType: 'selection'
            };

            console.log("Selection save completed successfully");
            return result;
        } catch (error) {
            console.error("Error in trilium-save-selection:", error);
            throw error;
        }
    }
    else {
        throw new Error('Unknown command: ' + JSON.stringify(message));
    }
}

browser.runtime.onMessage.addListener(prepareMessageResponse);

const loadedLibs = [];

async function requireLib(libPath) {
    if (!loadedLibs.includes(libPath)) {
        const libName = libPath.split('/').pop().split('.')[0];

        if (libName === 'JSDOMParser' && typeof JSDOMParser !== 'undefined') {
            loadedLibs.push(libPath);
            return;
        }
        if (libName === 'Readability' && typeof Readability !== 'undefined') {
            loadedLibs.push(libPath);
            return;
        }
        if (libName === 'Readability-readerable' && typeof isProbablyReaderable !== 'undefined') {
            loadedLibs.push(libPath);
            return;
        }

        try {
            console.log(`Loading library: ${libPath}`);

            try {
                const response = await browser.runtime.sendMessage({name: 'load-script', file: libPath});
                console.log(`Response for ${libPath}:`, response);

                if (response && response.success) {
                    loadedLibs.push(libPath);
                    console.log(`Successfully loaded library via background script: ${libPath}`);
                    return;
                }
            } catch (bgError) {
                console.log(`Background script method failed for ${libPath}, trying direct injection:`, bgError);
            }

            const script = document.createElement('script');
            script.src = browser.runtime.getURL(libPath);

            return new Promise((resolve, reject) => {
                script.onload = () => {
                    loadedLibs.push(libPath);
                    console.log(`Successfully loaded library via direct injection: ${libPath}`);
                    document.head.removeChild(script);
                    resolve();
                };

                script.onerror = (error) => {
                    console.error(`Failed to load library via direct injection: ${libPath}`, error);
                    if (document.head.contains(script)) {
                        document.head.removeChild(script);
                    }
                    reject(new Error(`Failed to load ${libPath}`));
                };

                document.head.appendChild(script);
            });

        } catch (error) {
            console.error(`Failed to load library ${libPath}:`, error);
            throw error;
        }
    }
}

