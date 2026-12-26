// Change only these URLs after each replacement Space passes testing.
// MarCom is a recorded run, not a public live service.
const DEMO_URLS = {
  "fraud": "https://sreeja-applied-ml.lustroustrout2049.chatgpt.site/",
  "edgevision": "https://sreeja-ml-demos.lustroustrout2049.chatgpt.site/",
  "regintel": "https://sreeja-ml-demos.lustroustrout2049.chatgpt.site/regintel",
  "document": "https://sreeja-applied-ml.lustroustrout2049.chatgpt.site/documents",
  "marcom": "https://github.com/Mulasreeja15/marcom-ai/blob/main/docs/LIVE_SCENARIO_RESULTS.md"
};

document.querySelectorAll('[data-demo]').forEach(link => {
  const url = DEMO_URLS[link.dataset.demo];
  if (url) link.href = url;
});
