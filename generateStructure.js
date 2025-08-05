const fs = require("fs");
const path = require("path");

function walk(dir, indent = "") {
  const files = fs.readdirSync(dir);
  let output = "";
  files.forEach((file) => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    output += `${indent}|-- ${file}\n`;
    if (stat.isDirectory()) {
      output += walk(fullPath, indent + "   ");
    }
  });
  return output;
}

const result = walk(".");
fs.writeFileSync("structure.txt", result);
console.log("✅ File structure saved to structure.txt");
