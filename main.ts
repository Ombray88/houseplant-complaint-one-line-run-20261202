import fs from 'node:fs';
import path from 'node:path';

const line = "I've started licking condensation off the window. We are not okay.";
const outputPath = path.join('/output', 'entry.txt');
const outputDir = path.dirname(outputPath);

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(outputPath, line + '\n', 'utf-8');
console.log(`Successfully wrote entry to ${outputPath}`);
