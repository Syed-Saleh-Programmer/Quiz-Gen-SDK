import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distPath = path.join(__dirname, '..', 'dist');

console.log('\n📦 QuizGen.js Bundle Sizes:\n');
console.log('━'.repeat(50));

const files = [
  'quizgen.js',
  'quizgen.esm.js',
  'quizgen.min.js'
];

let totalSize = 0;

files.forEach(file => {
  const filePath = path.join(distPath, file);
  
  if (fs.existsSync(filePath)) {
    const stats = fs.statSync(filePath);
    const sizeKB = (stats.size / 1024).toFixed(2);
    totalSize += stats.size;
    
    const icon = file.includes('.min.') ? '🗜️' : '📄';
    const status = stats.size <= 50 * 1024 ? '✅' : '⚠️';
    
    console.log(`${icon} ${file.padEnd(20)} ${sizeKB.padStart(8)} KB  ${status}`);
  } else {
    console.log(`❌ ${file.padEnd(20)} NOT FOUND`);
  }
});

console.log('━'.repeat(50));

const targetSize = 50 * 1024; // 50KB
const minFilePath = path.join(distPath, 'quizgen.min.js');

if (fs.existsSync(minFilePath)) {
  const minStats = fs.statSync(minFilePath);
  const percentage = ((minStats.size / targetSize) * 100).toFixed(1);
  
  console.log(`\n🎯 Target: ≤50KB`);
  console.log(`📊 Actual: ${(minStats.size / 1024).toFixed(2)}KB (${percentage}% of target)`);
  
  if (minStats.size <= targetSize) {
    console.log(`\n✅ SUCCESS! Bundle is within target size.\n`);
  } else {
    console.log(`\n⚠️  WARNING! Bundle exceeds target by ${((minStats.size - targetSize) / 1024).toFixed(2)}KB\n`);
  }
} else {
  console.log('\n❌ quizgen.min.js not found!\n');
}
