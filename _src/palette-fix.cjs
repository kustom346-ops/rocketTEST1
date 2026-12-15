const fs = require("fs");

const file =
  "C:/Users/Phoenix/Desktop/\u041b\u041e\u041c\u0411\u0410\u0420\u0414-\u041f\u0420\u0415\u0412\u042c\u042e/_src/preview.base.css";
let s = fs.readFileSync(file, "utf8");

const pairs = [
  ["rgba(90, 96, 104", "rgba(226, 102, 42"],
  ["rgba(44, 49, 54", "rgba(196, 78, 20"],
  ["rgba(59, 65, 71", "rgba(210, 85, 27"],
];

let count = 0;
pairs.forEach(([from, to]) => {
  const parts = s.split(from);
  count += parts.length - 1;
  s = parts.join(to);
});

fs.writeFileSync(file, s, "utf8");
console.log("restored accent", count);
