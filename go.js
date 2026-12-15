/* Hump Day Hack has moved to https://walkingit.com/hack/ (Walking IT by Dean Baker. © 2026 Dean Baker. All rights reserved.)
   Browsers keep saved progress per address, so this page packs up what you'd saved here (streaks, answers, theme,
   walk progress) into the link and hands it to the new address, which saves it there. The link only travels
   inside your own browser: the part after # is never sent to any server. */
(function () {
  "use strict";
  var KEY = /^(walkingit|hdh|attackx|ticketwalk|cloudwalk|packetwalk|wit):[A-Za-z0-9:._-]{1,60}$/;
  var dest = /[?&]to=home(&|$)/.test(location.search) ? "https://walkingit.com/" : "https://walkingit.com/hack/";
  var route = (location.hash || "").replace(/^#/, "").replace(/[^A-Za-z0-9\/_-]/g, "");
  var keep = {}, n = 0, frag = route;
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (!KEY.test(k)) continue;
      var v = localStorage.getItem(k);
      if (v !== null && v.length < 100000 && n < 100) { keep[k] = v; n++; }
    }
  } catch (e) { n = 0; }
  if (n) {
    try {
      var bytes = new TextEncoder().encode(JSON.stringify({v: 1, d: keep})), bin = "";
      for (var j = 0; j < bytes.length; j++) bin += String.fromCharCode(bytes[j]);
      frag = "carry=" + btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") + (route ? "&to=" + encodeURIComponent(route) : "");
    } catch (e) { frag = route; }
  }
  location.replace(dest + (frag ? "#" + frag : ""));
})();
