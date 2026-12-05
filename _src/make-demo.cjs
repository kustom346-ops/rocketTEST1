const fs = require("fs");
const path = require("path");

const root = "C:/Users/Phoenix/Documents/MultiTool/HomeChats/Chat-22/preview";
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

const start = html.indexOf('<div class="orbit-panel"');
const end = html.indexOf('<div class="cert"');
if (start < 0 || end < 0) throw new Error("panel not found");
const panel = html.slice(start, end);

const demo = `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>Orbit demo</title>
<link rel="stylesheet" href="assets/css/tokens.css">
<link rel="stylesheet" href="assets/css/preview.css">
<style>
  body { background:#e8ded2; margin:0; padding:36px; display:flex; gap:36px; align-items:flex-start; justify-content:center; flex-wrap:wrap; }
  .w470 { width:470px; }
  .w660 { width:660px; }
</style>
</head>
<body>
<div class="w470">${panel}</div>
<div class="w660">${panel}</div>
<script src="assets/js/lux.js"></script>
</body>
</html>`;

fs.writeFileSync(path.join(root, "_demo.html"), demo, "utf8");
console.log("panel", panel.length, "demo", demo.length);
