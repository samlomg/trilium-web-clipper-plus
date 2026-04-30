function randomString(len) {
  let text = "";
  const possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  for (let i = 0; i < len; i++) {
    text += possible.charAt(Math.floor(Math.random() * possible.length));
  }

  return text;
}

function getBaseUrl() {
  let output = getPageLocationOrigin() + location.pathname;

  if (output[output.length - 1] !== '/') {
    output = output.split('/');
    output.pop();
    output = output.join('/');
  }

  return output;
}

function getPageLocationOrigin() {
  return location.protocol === 'file:' ? 'file://' : location.origin;
}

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

// Export for different environments
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { randomString, getBaseUrl, getPageLocationOrigin, absoluteUrl, pageTitle };
}
