onunhandledrejection = e => e.preventDefault();
onkeyup = e => {
  if (!(e.ctrlKey && e.keyCode === 13))
    return;
  let tabs = chrome.tabs;
  tabs.query({ active: !0, currentWindow: !0 }, ts => {
    let index = ts[0].index;
    while (i < urls.length) {
      let url = urls[i];
      url && URL.canParse(url) &&
      tabs.create({ url, active: !1, index: ++index }),
      ++i;
    }
    return promises.length < 2 ||
      Promise.all(promises).then(tabIds => {
        i = tabIds.length;
        while (i)
          tabIds[--i] = tabIds[i].id;
        return tabs.group({ tabIds });
      });
  });
  let urls = t.value.split("\n");
  let i = urls.length;
  while (i) {
    let url = urls[--i].trim();
    let len = url.length;
    let len_1 = len - 1;
    let c = url[0];
    urls[i] = url.slice(
      (c === '"' || c === "'" || c === "`") ? 1 : 0,
      ((c = url[len_1]) === "," && (((url = url[len - 2]) === '"' || url === "'" || url === "`") && --len_1, 1)) || c === '"' || c === "'" || c === "`"
        ? len_1
        : len
    );
  }
  let promises = [];
}
addEventListener("visibilitychange", () =>
  document.visibilityState === "hidden"
    ? localStorage.setItem("", t.value)
    : t.value = localStorage.getItem("") ?? ""
);