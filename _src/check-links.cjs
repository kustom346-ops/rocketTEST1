const fs = require("fs");
const path = require("path");

const dir = path.resolve(__dirname, "..");
const files = fs.readdirSync(dir).filter(function (f) {
  return f.endsWith(".html");
});

const ids = {};
files.forEach(function (f) {
  const html = fs.readFileSync(path.join(dir, f), "utf8");
  ids[f] = new Set(
    Array.from(html.matchAll(/\sid="([^"]+)"/g), function (m) {
      return m[1];
    })
  );
});

const errors = [];

files.forEach(function (f) {
  const html = fs.readFileSync(path.join(dir, f), "utf8");

  const allIds = Array.from(html.matchAll(/\sid="([^"]+)"/g), function (m) {
    return m[1];
  });
  const dupes = allIds.filter(function (v, i) {
    return allIds.indexOf(v) !== i;
  });
  if (dupes.length) errors.push(f + ": duplicate ids " + Array.from(new Set(dupes)).join(", "));

  Array.from(html.matchAll(/href="([^"]+)"/g), function (m) {
    return m[1];
  }).forEach(function (h) {
    if (/^(https?:|tel:|mailto:|data:)/.test(h)) return;
    const parts = h.split("#");
    const file = parts[0];
    const anchor = parts[1];
    if (!file) {
      if (anchor && !ids[f].has(anchor)) errors.push(f + ": missing #" + anchor);
      return;
    }
    if (!file.endsWith(".html")) {
      if (!fs.existsSync(path.join(dir, file))) errors.push(f + ": missing asset " + file);
      return;
    }
    if (!files.includes(file)) {
      errors.push(f + ": missing file " + file);
      return;
    }
    if (anchor && !ids[file].has(anchor)) errors.push(f + ": " + file + " missing #" + anchor);
  });

  Array.from(html.matchAll(/<img[^>]+src="([^"]+)"/g), function (m) {
    return m[1];
  }).forEach(function (src) {
    if (/^https?:/.test(src)) return;
    if (!fs.existsSync(path.join(dir, src))) errors.push(f + ": missing img " + src);
  });
});

if (errors.length) {
  console.log(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("OK: " + files.length + " pages, all links and images resolve");
}
