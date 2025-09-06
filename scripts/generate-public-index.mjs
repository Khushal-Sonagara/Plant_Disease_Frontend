import { readdirSync, writeFileSync, existsSync } from "fs";
import { join, relative } from "path";

const baseDir = "public/images";
const outFile = "public/training_index.json";

function scanDir(dir) {
  if (!existsSync(dir)) return []; // 👈 skip if folder missing
  let results = [];
  const list = readdirSync(dir, { withFileTypes: true });
  list.forEach((entry) => {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(scanDir(fullPath));
    } else if (/\.(jpg|jpeg|png|gif)$/i.test(entry.name)) {
      results.push("/" + relative("public", fullPath).replace(/\\/g, "/"));
    }
  });
  return results;
}

const trainingFiles = scanDir(join(baseDir, "training"));
const testingFiles = scanDir(join(baseDir, "testing"));

const indexData = {
  training: trainingFiles,
  testing: testingFiles,
};

writeFileSync(outFile, JSON.stringify(indexData, null, 2));
console.log(`✅ Generated ${outFile} with ${trainingFiles.length} training and ${testingFiles.length} testing images`);
