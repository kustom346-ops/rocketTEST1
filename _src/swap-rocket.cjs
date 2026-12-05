const fs = require("fs");

const p = "C:/Users/Phoenix/Desktop/\u041b\u041e\u041c\u0411\u0410\u0420\u0414-\u041f\u0420\u0415\u0412\u042c\u042e/_src/build.cjs";
let s = fs.readFileSync(p, "utf8");

const re = /<div class="orbit__rocket">\s*<svg viewBox="0 0 150 70"[\s\S]*?<\/svg>\s*<\/div>/;
if (!re.test(s)) throw new Error("old rocket block not found");

s = s.replace(re, '<div class="orbit__rocket">${rocketSvg("hero")}</div>');
fs.writeFileSync(p, s, "utf8");
console.log("ok");
