/*!
 * CELT Advisor widget - one-line embed for WordPress / any website.
 *   <script src="https://advisor.ccc-edu.org/widget.js" defer><\/script>
 * Optional attributes on the script tag:
 *   data-lang="ar"        start the chat in Arabic
 *   data-position="left"  put the bubble on the left
 *   data-label="..."      tooltip text next to the bubble
 *   data-open="true"      open the chat on page load
 *   data-open="auto"      greet the visitor 2.5 s after landing: opens the
 *                         chat panel on desktop; on phones shows a greeting
 *                         bubble instead (never covers the page). Once the
 *                         visitor closes it, it stays closed for the session.
 *   data-delay="2500"     delay in ms before the auto greeting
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
      ".greet{display:none;position:relative;max-width:280px;margin-bottom:12px;padding:12px 38px 12px 14px;border-radius:16px;background:#fff;color:#0c2340;box-shadow:0 12px 34px rgba(12,35,64,.28);border:1px solid rgba(12,35,64,.08);cursor:pointer}",
      ".greet.show{display:block;animation:celtin .22s ease-out}",
      ".greet .gtext b{display:block;font-size:14px;margin-bottom:3px}",
      ".greet .gtext span{display:block;font-size:13px;color:#3d4d66}",
      ".greet .gclose{position:absolute;top:6px;right:6px;width:26px;height:26px;border:0;border-radius:50%;background:#f1f3f7;color:#0c2340;font-size:18px;line-height:1;cursor:pointer}",
      ".greet[dir=rtl]{padding:12px 14px 12px 38px}.greet[dir=rtl] .gclose{right:auto;left:6px}",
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
    bubble.addEventListener("click", function () { if (open) userClose(); else { hideGreet(); setOpen(true); } });
    tip.addEventListener("click", function () { hideGreet(); setOpen(true); });

    /* greeting card for data-open="auto" on phones */
    var greet = document.createElement("div");
    greet.className = "greet";
    greet.setAttribute("role", "status");
    var gText = document.createElement("div");
    gText.className = "gtext";
    var gTitle = document.createElement("b");
    gTitle.textContent = lang === "ar" ? "مرحباً 👋 أنا مستشار CELT" : "Hello 👋 I'm the CELT Advisor";
    var gBody = document.createElement("span");
    gBody.textContent = lang === "ar" ? "كيف يمكنني مساعدتكم اليوم؟" : "How may I assist you today?";
    gText.appendChild(gTitle); gText.appendChild(gBody);
    if (lang === "ar") greet.setAttribute("dir", "rtl");
    var gClose = document.createElement("button");
    gClose.type = "button"; gClose.className = "gclose"; gClose.textContent = "×";
    gClose.setAttribute("aria-label", lang === "ar" ? "إغلاق" : "Dismiss greeting");
    greet.appendChild(gText); greet.appendChild(gClose);
    wrap.insertBefore(greet, row);
    function hideGreet() { greet.className = "greet"; }
    function showGreet() { if (!open) greet.className = "greet show"; }
    gText.addEventListener("click", function () { hideGreet(); setOpen(true); });
    gClose.addEventListener("click", function (e) { e.stopPropagation(); rememberClosed(); hideGreet(); });
    var KEY = "celt-advisor-widget-closed";
    function rememberClosed() { try { sessionStorage.setItem(KEY, "1"); } catch (e) {} }
    function wasClosed() { try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
    function userClose() { rememberClosed(); setOpen(false); hideGreet(); }
    window.addEventListener("message", function (event) {
      if (event.origin !== origin) return;
      var data = event.data;
      if (data && typeof data === "object" && data.type === "celt-advisor-close") userClose();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && open) userClose();
    });
    window.CELTAdvisor = {
      open: function () { setOpen(true); },
      close: function () { setOpen(false); },
      toggle: function () { setOpen(!open); }
    };
    var mode = (script.getAttribute("data-open") || "").toLowerCase();
    if (mode === "true") setOpen(true);
    if (mode === "auto" && !wasClosed()) {
      var delay = parseInt(script.getAttribute("data-delay") || "2500", 10);
      if (isNaN(delay) || delay < 0) delay = 2500;
      setTimeout(function () {
        if (open || wasClosed()) return;
        var phone = window.matchMedia && window.matchMedia("(max-width:480px)").matches;
        if (phone) showGreet(); else setOpen(true);
      }, delay);
    }
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
