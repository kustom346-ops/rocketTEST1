const fs = require("fs");
const path = require("path");

const root = "C:/Users/Phoenix/Documents/MultiTool/HomeChats/Chat-22/preview";
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

const start = html.indexOf('<div class="intro"');
const end = html.indexOf("</div>\n\n<header", start) > 0 ? html.indexOf("</div>\n\n<header", start) : -1;
const introEnd = html.indexOf("нажмите, чтобы войти</span>", start);
const intro = html.slice(start, introEnd + "нажмите, чтобы войти</span>\n</div>".length);

const demo = `<!doctype html>
<html lang="ru" class="intro-pending">
<head>
<meta charset="utf-8">
<title>Intro demo</title>
<link rel="stylesheet" href="assets/css/tokens.css">
<link rel="stylesheet" href="assets/css/preview.css">
<link rel="stylesheet" href="assets/css/orbit.css">
<style>
  html, body { margin: 0; height: 100%; overflow: hidden; }
  .intro { position: relative; inset: auto; display: flex !important; height: 100vh; }
  .intro__hint { display: none; }
</style>
</head>
<body>
${intro}
<script src="assets/js/lux.js"></script>
</body>
</html>`;

fs.writeFileSync(path.join(root, "_intro.html"), demo, "utf8");
console.log("intro demo", demo.length, "panel idx", start);
