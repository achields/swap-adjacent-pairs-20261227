import fs from "fs";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const fileName = fs.readdirSync(inputDir)[0];
const text = fs.readFileSync(inputDir + "/" + fileName, "utf8");
const swapped = text.split("\n").map(line => {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    const hold = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = hold;
  }
  return chars.join("");
}).join("\n");
const outputName = fileName.replace(".in", ".out");
fs.writeFileSync(outputDir + "/" + outputName, swapped);
