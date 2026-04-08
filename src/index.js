const fs = require('fs');
const path = require('path');
const { Analyzer } = require('./engine/Analyzer');
const { Generator } = require('./engine/Generator');

/**
 * ATGS - Automated Test Generation System
 * Orchestrator script to analyze a target file and produce a Jest test suite.
 */
async function main() {
  const targetFile = process.argv[2] || 'src/calculator.js';
  const absolutePath = path.resolve(targetFile);

  if (!fs.existsSync(absolutePath)) {
    console.error(`Target file not found: ${absolutePath}`);
    process.exit(1);
  }

  console.log(`[ATGS] Analyzing: ${targetFile}...`);
  const content = fs.readFileSync(absolutePath, 'utf-8');
  
  // 1. Analyze
  const analyzer = new Analyzer(content);
  const metadata = analyzer.analyze();
  console.log(`[ATGS] Found ${metadata.length} exported functions.`);

  // 2. Generate
  const generator = new Generator(metadata, path.basename(targetFile));
  const testSuite = generator.generateTestFile();

  // 3. Write Output
  // Change extension logic for JS
  const testFileName = targetFile.replace(/\.(js|ts)$/, '.test.js');
  fs.writeFileSync(testFileName, testSuite);
  
  console.log(`[ATGS] ✅ Test suite generated successfully: ${testFileName}`);
  console.log(`[ATGS] Summary: 
    - Functions Covered: ${metadata.length}
    - Framework: Jest
    - Location: ${testFileName}`);
}

main().catch(err => console.error(`[ATGS] Error: ${err.message}`));
