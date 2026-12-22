addEventListener("visibilitychange", () =>
  document.visibilityState === "hidden"
    ? localStorage.setItem("", t.value)
    : t.value = localStorage.getItem("") ?? ""
);
onkeyup = e => {
  if (!(e.ctrlKey && e.keyCode === 13))
    return;
  let tabs = chrome.tabs;
  tabs.query({ active: !0, currentWindow: !0 }, ts => {
    let index = ts[0].index;
    let i = 0;
    while (i < urls.length)
      promises.push(
        tabs.create({ url: urls[i], active: !1, index: ++index })
      ),
      ++i;
    return promises.length < 2 ||
      Promise.all(promises).then(tabIds => {
        i = 0;
        while (i < tabIds.length)
          tabIds[i] = tabIds[i].id,
          ++i;
        return tabs.group({ tabIds });
      });
  });
  let urls = t.value.split("\n").map(v => {
    let url = v.trim();
    let len = url.length;
    let len_1 = len - 1;
    let c = url[0];
    return url.slice(
      (c === '"' || c === "'" || c === "`") ? 1 : 0,
      ((c = url[len_1]) === "," && (((url = url[len - 2]) === '"' || url === "'" || url === "`") && --len_1, 1)) ||
      c === '"' || c === "'" || c === "`"
        ? len_1
        : len
    );
  }).filter(v => v && URL.canParse(v));
  let promises = [];
}