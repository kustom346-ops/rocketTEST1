const fs = require("fs");
const path = require("path");

const SRC = __dirname;
const snippet = fs.readFileSync(path.join(SRC, "orbit.js"), "utf8").trimEnd() + "\n";

const files = [
  path.join(SRC, "..", "assets", "js", "lux.js"),
  "C:/Users/Phoenix/Desktop/\u0421\u0410\u0419\u0422-\u0420\u0410\u0411\u041e\u0422\u0410/wp-content/themes/lombard-lux/assets/js/lux.js",
];

const marker = "/* ---------- orbit scene: rocket around the sphere ---------- */";

files.forEach((file) => {
  let js = fs.readFileSync(file, "utf8");
  const at = js.indexOf(marker);
  if (at < 0) throw new Error("orbit block not found in " + file);
  js = js.slice(0, at) + snippet.trimStart() + "\n})();\n";
  fs.writeFileSync(file, js, "utf8");
  console.log("patched", file, js.length);
});
