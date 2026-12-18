addEventListener("visibilitychange", () =>
  document.visibilityState === "hidden"
    ? (localStorage.setItem(0, t.value))
    : t.value = localStorage.getItem(0) ?? ""
);
onkeyup = e => {
  if (!(e.ctrlKey && e.keyCode === 13))
    return;
  let { create, group } = chrome.tabs;
  let urls = t.value.split("\n");
  let promises = [];
  let i = 0;
  while (i < urls.length) {
    let url = urls[i];
    url &&
    URL.canParse(url) &&
    promises.push(create({ url: urls[i], active: !1 }));
    ++i;
  }
  return promises.length < 2 ||
    Promise.all(promises).then(tabs => {
      i = 0;
      while (i < tabs.length)
        tabs[i] = tabs[i].id,
        ++i;
      return group({ tabIds: tabs });
    });
}