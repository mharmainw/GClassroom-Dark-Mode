const $ = (id) => document.getElementById(id);

chrome.storage.local.get({ enabled: true, brightness: 1, contrast: 0.95 }, (s) => {
  $("enabled").checked = s.enabled;
  $("brightness").value = s.brightness;
  $("contrast").value = s.contrast;
});

$("enabled").onchange = (e) => chrome.storage.local.set({ enabled: e.target.checked });
$("brightness").oninput = (e) => chrome.storage.local.set({ brightness: +e.target.value });
$("contrast").oninput = (e) => chrome.storage.local.set({ contrast: +e.target.value });
