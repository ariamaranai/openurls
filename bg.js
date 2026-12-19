chrome.omnibox.onInputEntered.addListener(s => {
  let { tabs } = chrome;
  tabs.query({ active: !0, currentWindow: !0 }, ts => {
    let index = ts[0].index;
    while ((match = reg.exec(s)))
      promises.push(
        tabs.create({ url: match[0], active: !1, index: ++index })
      );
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