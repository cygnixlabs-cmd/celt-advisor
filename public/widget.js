(function () {
  var current = document.currentScript;
  if (!current || !current.src) return;
  var url = new URL(current.src);
  var root = url.pathname.replace(/\/widget\.js$/, "");
  if (document.getElementById("celt-advisor-widget")) return;

  var root = document.createElement("div");
  root.id = "celt-advisor-widget";
  root.style.cssText = "position:fixed;z-index:2147483000;bottom:16px;right:16px;font-family:Segoe UI,sans-serif;";

  var panel = document.createElement("div");
  panel.style.cssText = "display:none;width:min(400px,calc(100vw - 24px));height:min(680px,calc(100dvh - 96px));margin-bottom:10px;border-radius:24px;overflow:hidden;box-shadow:0 18px 50px rgba(12,35,64,.28);background:#fff;";
  var frame = document.createElement("iframe");
  frame.src = url.origin + root + "/embed/";
  frame.title = "CELT Advisor";
  frame.style.cssText = "width:100%;height:100%;border:0;";
  panel.appendChild(frame);

  var button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-expanded", "false");
  button.textContent = "CELT Advisor";
  button.style.cssText = "display:block;margin-left:auto;border:0;border-radius:999px;background:#0c2340;color:#fff;padding:12px 16px;font-weight:700;cursor:pointer;box-shadow:0 8px 24px rgba(12,35,64,.3);";
  button.addEventListener("click", function () {
    var open = panel.style.display !== "block";
    panel.style.display = open ? "block" : "none";
    button.setAttribute("aria-expanded", open ? "true" : "false");
    button.textContent = open ? "Close" : "CELT Advisor";
  });

  root.appendChild(panel);
  root.appendChild(button);
  document.body.appendChild(root);
})();
