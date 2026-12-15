const fs = require("fs");

const file =
  "C:/Users/Phoenix/Desktop/\u0421\u0410\u0419\u0422-\u0420\u0410\u0411\u041e\u0422\u0410/wp-content/themes/lombard-lux/assets/css/neve.css";
let s = fs.readFileSync(file, "utf8");

const pairs = [
  ["rgba(250, 246, 241", "rgba(238, 236, 232"],
  ["rgba(58, 32, 25", "rgba(42, 45, 49"],
  ["rgba(168, 59, 36", "rgba(196, 78, 20"],
  ["rgba(214, 90, 67", "rgba(226, 102, 42"],
  ["#faf6f1", "#eceae7"],
];

let count = 0;
pairs.forEach(([from, to]) => {
  const parts = s.split(from);
  count += parts.length - 1;
  s = parts.join(to);
});

fs.writeFileSync(file, s, "utf8");
console.log("neve replaced", count);
