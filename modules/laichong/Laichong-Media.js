// Reject identified assets locally. Never log request headers or query strings.
(function () {
  let result = {};
  try {
    const {method, url, headers} = $request;
    const path = url.split("?")[0];
    const key = Object.keys(headers || {}).find(k => k.toLowerCase() === "referer");
    const ref = key ? headers[key] : "";
    const local = /^https:\/\/servicewechat\.com\/wxa68db1dabe823e7e\/\d+\/page-frame\.html$/.test(ref);
    const image = /^https:\/\/wximg\.wxs\.qq\.com\/(?:141\/20204\/snscosdownload\/SZ\/reserved\/[\w.-]+|131\/20204\/snssvpdownload\/SH\/reserved\/ads_svp_video__[\w.-]+\.jpeg)$/.test(path);
    const video = /^https:\/\/wxsmw\.wxs\.qq\.com\/131\/20210\/snssvpdownload\/SH\/reserved\/ads_svp_video__[\w.-]+\.mp4$/.test(path);
    const slot = /[?&]posid=5060180989186180(?:&|$)/.test(url);
    if (method === "GET" && ((image && (local || (!ref && slot))) || (video && slot && (!ref || local)))) {
      result = {response: {status: 404, headers: {"Cache-Control": "no-store"}, body: ""}};
      console.log(video ? "Laichong video 404" : "Laichong image 404");
    }
  } catch (_) {}
  $done(result);
})();
