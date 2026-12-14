/*!
 * CELT Advisor widget - one-line embed for WordPress / any website.
 *   <script src="https://advisor.ccc-edu.org/widget.js" defer><\/script>
 * Optional attributes on the script tag:
 *   data-lang="ar"        start the chat in Arabic
 *   data-position="left"  put the bubble on the left
 *   data-label="..."      tooltip text next to the bubble
 *   data-open="true"      open the chat on page load
 * The chat itself is the advisor at /embed/ (same engine as advisor.ccc-edu.org).
 */
(function () {
  "use strict";
  if (window.__celtAdvisorWidgetLoaded) return;
  window.__celtAdvisorWidgetLoaded = true;

  var script = document.currentScript;
  if (!script) {
    var all = document.querySelectorAll('script[src*="widget.js"]');
    script = all[all.length - 1];
  }
  if (!script || !script.src) return;
  var src = new URL(script.src, window.location.href);
  var origin = src.origin;
  var basePath = src.pathname.replace(/\/widget\.js.*$/, "");
  var lang = (script.getAttribute("data-lang") || "").toLowerCase() === "ar" ? "ar" : "";
  var left = (script.getAttribute("data-position") || "").toLowerCase() === "left";
  var label = script.getAttribute("data-label") || (lang === "ar" ? "تحدث مع مستشار CELT" : "Chat with CELT Advisor");
  var embedUrl = origin + basePath + "/embed/?panel=1&widget=1" + (lang ? "&lang=ar" : "");
  var logoUrl = origin + basePath + "/celt-logo-256.png";

  function start() {
    if (document.getElementById("celt-advisor-widget")) return;
    var host = document.createElement("div");
    host.id = "celt-advisor-widget";
    var shadow = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;

    var style = document.createElement("style");
    style.textContent = [
      ":host{all:initial}",
      ".wrap{position:fixed;z-index:2147483000;bottom:18px;" + (left ? "left:18px;" : "right:18px;") + "font-family:'Segoe UI',Tahoma,Arial,sans-serif;display:flex;flex-direction:column;align-items:" + (left ? "flex-start" : "flex-end") + "}",
      ".panel{display:none;width:min(400px,calc(100vw - 24px));height:min(680px,calc(100dvh - 110px));margin-bottom:12px;border-radius:22px;overflow:hidden;box-shadow:0 18px 50px rgba(12,35,64,.32);background:#fff;border:1px solid rgba(12,35,64,.08)}",
      ".panel.open{display:block;animation:celtin .18s ease-out}",
      "@keyframes celtin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}",
      "iframe{width:100%;height:100%;border:0;display:block}",
      ".row{display:flex;align-items:center;gap:10px;flex-direction:" + (left ? "row-reverse" : "row") + "}",
      ".tip{background:#0c2340;color:#fff;font-size:13px;font-weight:600;padding:8px 12px;border-radius:999px;box-shadow:0 6px 18px rgba(12,35,64,.25);cursor:pointer;white-space:nowrap}",
      ".tip.hide{display:none}",
      ".bubble{position:relative;width:64px;height:64px;border-radius:50%;border:3px solid #e0a11b;background:#fff;cursor:pointer;box-shadow:0 10px 28px rgba(12,35,64,.35);padding:4px;display:flex;align-items:center;justify-content:center}",
      ".bubble img{width:100%;height:100%;object-fit:contain;border-radius:50%}",
      ".bubble .x{display:none;color:#0c2340;font-size:30px;line-height:1;font-weight:400}",
      ".bubble.open img{display:none}.bubble.open .x{display:block}",
      ".dot{position:absolute;top:2px;" + (left ? "left:2px;" : "right:2px;") + "width:13px;height:13px;border-radius:50%;background:#25d366;border:2px solid #fff}",
      ".bubble.open .dot{display:none}",
      "@media (max-width:480px){.panel{position:fixed;inset:0;width:100vw;height:100dvh;margin:0;border-radius:0}.tip{display:none}.wrap{bottom:14px}}",
      "@media (prefers-reduced-motion:reduce){.panel.open{animation:none}}"
    ].join("");

    var wrap = document.createElement("div");
    wrap.className = "wrap";

    var panel = document.createElement("div");
    panel.className = "panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "CELT Advisor");
    var frame = document.createElement("iframe");
    frame.title = "CELT Advisor";
    frame.setAttribute("allow", "clipboard-write");
    panel.appendChild(frame);

    var row = document.createElement("div");
    row.className = "row";
    var tip = document.createElement("div");
    tip.className = "tip";
    tip.textContent = label;
    var bubble = document.createElement("button");
    bubble.type = "button";
    bubble.className = "bubble";
    bubble.setAttribute("aria-label", label);
    bubble.setAttribute("aria-expanded", "false");
    var img = document.createElement("img");
    img.src = logoUrl;
    img.alt = "CELT";
    var x = document.createElement("span");
    x.className = "x";
    x.setAttribute("aria-hidden", "true");
    x.textContent = "\u00d7";
    var dot = document.createElement("span");
    dot.className = "dot";
    bubble.appendChild(img);
    bubble.appendChild(x);
    bubble.appendChild(dot);
    row.appendChild(tip);
    row.appendChild(bubble);
    wrap.appendChild(panel);
    wrap.appendChild(row);
    shadow.appendChild(style);
    shadow.appendChild(wrap);
    document.body.appendChild(host);

    var open = false;
    function setOpen(next) {
      open = next;
      if (open && !frame.src) frame.src = embedUrl;
      panel.className = open ? "panel open" : "panel";
      bubble.className = open ? "bubble open" : "bubble";
      bubble.setAttribute("aria-expanded", open ? "true" : "false");
      tip.className = open ? "tip hide" : "tip";
      try {
        window.dispatchEvent(new CustomEvent(open ? "celt-advisor-opened" : "celt-advisor-closed"));
      } catch (e) {}
    }
    bubble.addEventListener("click", function () { setOpen(!open); });
    tip.addEventListener("click", function () { setOpen(true); });
    window.addEventListener("message", function (event) {
      if (event.origin !== origin) return;
      var data = event.data;
      if (data && typeof data === "object" && data.type === "celt-advisor-close") setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && open) setOpen(false);
    });
    window.CELTAdvisor = {
      open: function () { setOpen(true); },
      close: function () { setOpen(false); },
      toggle: function () { setOpen(!open); }
    };
    if ((script.getAttribute("data-open") || "") === "true") setOpen(true);
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
