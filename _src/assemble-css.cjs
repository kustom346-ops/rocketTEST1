const fs = require("fs");
const path = require("path");

const SRC = __dirname;
const read = (f) => fs.readFileSync(path.join(SRC, f), "utf8").trim();

const previewBase = read("preview.base.css");
const heroCert = read("hero-cert.css");
const orbit = read("orbit.css");

const previewCss = previewBase + "\n\n" + heroCert + "\n";

const siteCss = path.join(SRC, "..", "assets", "css");
const themeCss =
  "C:/Users/Phoenix/Desktop/\u0421\u0410\u0419\u0422-\u0420\u0410\u0411\u041e\u0422\u0410/wp-content/themes/lombard-lux/assets/css";

[siteCss, themeCss].forEach((dir) => {
  fs.writeFileSync(path.join(dir, "preview.css"), previewCss, "utf8");
  fs.writeFileSync(path.join(dir, "orbit.css"), orbit + "\n", "utf8");
  console.log("written", dir);
});
