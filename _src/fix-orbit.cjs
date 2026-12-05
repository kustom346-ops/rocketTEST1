const fs = require("fs");

const build = "C:/Users/Phoenix/Desktop/\u041b\u041e\u041c\u0411\u0410\u0420\u0414-\u041f\u0420\u0415\u0412\u042c\u042e/_src/build.cjs";
const orbitCss = "C:/Users/Phoenix/Desktop/\u041b\u041e\u041c\u0411\u0410\u0420\u0414-\u041f\u0420\u0415\u0412\u042c\u042e/_src/orbit.css";
const orbitJs = "C:/Users/Phoenix/Desktop/\u041b\u041e\u041c\u0411\u0410\u0420\u0414-\u041f\u0420\u0415\u0412\u042c\u042e/_src/orbit.js";
const jsFiles = [
  "C:/Users/Phoenix/Desktop/\u041b\u041e\u041c\u0411\u0410\u0420\u0414-\u041f\u0420\u0415\u0412\u042c\u042e/assets/js/lux.js",
  "C:/Users/Phoenix/Desktop/\u0421\u0410\u0419\u0422-\u0420\u0410\u0411\u041e\u0422\u0410/wp-content/themes/lombard-lux/assets/js/lux.js",
];

let b = fs.readFileSync(build, "utf8");
b = b.replace("M -160 0 A 160 82 0 0 0 160 0", "M -168 0 A 168 76 0 0 1 168 0");
b = b.replace("M -160 0 A 160 82 0 0 1 160 0", "M -168 0 A 168 76 0 0 0 168 0");
fs.writeFileSync(build, b, "utf8");
console.log("sweep fixed:", b.includes("A 168 76 0 0 1"), b.includes("A 168 76 0 0 0"));

let o = fs.readFileSync(orbitCss, "utf8");
o = o.replace("width: 47.5%;", "width: 46%;");
fs.writeFileSync(orbitCss, o, "utf8");

let j = fs.readFileSync(orbitJs, "utf8");
j = j.replace("var RX = 0.4;", "var RX = 0.42;").replace("var RY = 0.205;", "var RY = 0.19;");
fs.writeFileSync(orbitJs, j, "utf8");

jsFiles.forEach((file) => {
  let s = fs.readFileSync(file, "utf8");
  s = s.replace("var RX = 0.4;", "var RX = 0.42;").replace("var RY = 0.205;", "var RY = 0.19;");
  fs.writeFileSync(file, s, "utf8");
});
console.log("js updated");
