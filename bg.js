chrome.omnibox.onInputEntered.addListener(s => {
  let { tabs } = chrome;
  tabs.query({ active: !0, currentWindow: !0 }, ts => {
    let index = ts[0].index;
    while ((match = reg.exec(s))) {
      let url = match[0];
      let len_1 = url.length - 1;
      let c = url[len_1];
      let c2;
      ((c === "," || c === "]") && (((c2 = url[len - 2]) === '"' || c2 === "'" || c2 === "`") && --len_1, 1)) ||
      (c === '"' || c === "'" || c === "`") && (url = url.slice(0, len_1));
      URL.canParse(url) &&
      promises.push(tabs.create({ url, active: !1, index: ++index }));
    }
    return promises.length < 2 ||
      Promise.all(promises).then(tabIds => {
        let i = 0;
        while (i < tabIds.length)
          tabIds[i] = tabIds[i].id,
          ++i;
        return tabs.group({ tabIds });
      });
  });
  let promises = [];
  let reg = /https?:\/\/(?:(?!https?:\/\/)\S)+/g;
  let match;
});