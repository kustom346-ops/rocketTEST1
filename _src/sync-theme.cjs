const fs = require("fs");

const themeDir =
  "C:/Users/Phoenix/Desktop/\u0421\u0410\u0419\u0422-\u0420\u0410\u0411\u041e\u0422\u0410/wp-content/themes/lombard-lux";
const previewTokens =
  "C:/Users/Phoenix/Desktop/\u041b\u041e\u041c\u0411\u0410\u0420\u0414-\u041f\u0420\u0415\u0412\u042c\u042e/assets/css/tokens.css";

// 1. токены — в тему
fs.copyFileSync(previewTokens, themeDir + "/assets/css/tokens.css");

// 2. палитра theme.json
const tj = themeDir + "/theme.json";
let s = fs.readFileSync(tj, "utf8");
const pairs = [
  ["#faf6f1", "#eceae7"],
  ["#f3ebe2", "#e2dfdb"],
  ["#17110f", "#2a2d31"],
  ["#453a35", "#474b50"],
  ["#7c6e67", "#7b7f85"],
  ["#c0492f", "#d2551b"],
  ["#a83b24", "#b04410"],
  ["#d65a43", "#e2662a"],
  ["#f7ded6", "#f6dccb"],
  ["#fdf2ed", "#fbf0e8"],
  ["#e6dad0", "#d5d2cc"],
  ["#b4915c", "#c08a54"],
];
pairs.forEach(([a, b]) => {
  s = s.split(a).join(b);
});
fs.writeFileSync(tj, s, "utf8");
console.log("theme tokens + theme.json synced");
