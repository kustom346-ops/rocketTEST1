const fs = require("fs");

const file =
  "C:/Users/Phoenix/Desktop/\u041b\u041e\u041c\u0411\u0410\u0420\u0414-\u041f\u0420\u0415\u0412\u042c\u042e/assets/css/tokens.css";
let s = fs.readFileSync(file, "utf8");

const pairs = [
  ["--paper: #faf6f1;", "--paper: #eceae7;"],
  ["--paper-2: #f3ebe2;", "--paper-2: #e2dfdb;"],
  ["--paper-3: #ece1d6;", "--paper-3: #d8d4cf;"],
  ["--surface: #ffffff;", "--surface: #f7f6f4;"],
  ["--ink: #17110f;", "--ink: #2a2d31;"],
  ["--ink-2: #453a35;", "--ink-2: #474b50;"],
  ["--muted: #7c6e67;", "--muted: #7b7f85;"],
  ["--coral: #d65a43;", "--coral: #e2662a;"],
  ["--coral-btn: #c0492f;", "--coral-btn: #d2551b;"],
  ["--coral-deep: #a83b24;", "--coral-deep: #b04410;"],
  ["--coral-ink: #b23f2a;", "--coral-ink: #c2521c;"],
  ["--coral-soft: #f7ded6;", "--coral-soft: #f6dccb;"],
  ["--coral-ghost: #fdf2ed;", "--coral-ghost: #fbf0e8;"],
  ["--gold: #b4915c;", "--gold: #c08a54;"],
  ["--gold-soft: #e9dcc8;", "--gold-soft: #e0d3c3;"],
  ["--line: #e6dad0;", "--line: #d5d2cc;"],
  ["--line-2: #d3c3b6;", "--line-2: #c2beb6;"],
  ["--footer: #17110f;", "--footer: #23262a;"],
  ["rgba(58, 32, 25, 0.55)", "rgba(42, 45, 49, 0.5)"],
  ["rgba(58, 32, 25, 0.45)", "rgba(42, 45, 49, 0.42)"],
  ["--nv-primary-accent: #c0492f;", "--nv-primary-accent: #d2551b;"],
  ["--nv-secondary-accent: #17110f;", "--nv-secondary-accent: #2a2d31;"],
  ["--nv-site-bg: #faf6f1;", "--nv-site-bg: #eceae7;"],
  ["--nv-light-bg: #f3ebe2;", "--nv-light-bg: #e2dfdb;"],
  ["--nv-dark-bg: #17110f;", "--nv-dark-bg: #23262a;"],
  ["--nv-text-color: #453a35;", "--nv-text-color: #474b50;"],
  ["--nv-text-dark-bg: #faf6f1;", "--nv-text-dark-bg: #eceae7;"],
  ["--nv-border-color: #e6dad0;", "--nv-border-color: #d5d2cc;"],
  ["rgba(168, 59, 36, 0.9)", "rgba(196, 78, 20, 0.9)"],
  ["rgba(168, 59, 36, 0.8)", "rgba(196, 78, 20, 0.8)"],
  ["#fdf6f2", "#f3f2ef"],
  ["rgba(253, 246, 242, 0.45)", "rgba(243, 242, 239, 0.45)"],
];

let count = 0;
pairs.forEach(([from, to]) => {
  const parts = s.split(from);
  count += parts.length - 1;
  s = parts.join(to);
});

fs.writeFileSync(file, s, "utf8");
console.log("tokens replaced", count);
