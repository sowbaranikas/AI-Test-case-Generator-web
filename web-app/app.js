/**
 * ATGS Browser Engine - Simple Test Generation
 */

class Analyzer {
    constructor(fileContent) {
        this.fileContent = fileContent;
    }

    analyze() {
        const functions = [];
        // Regex to find standard function definitions
        const functionRegex = /function\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)/g;
        
        let match;
        while ((match = functionRegex.exec(this.fileContent)) !== null) {
            const [_, name, paramsRaw] = match;
            const parameters = paramsRaw.split(',').map(p => p.trim()).filter(p => p);

            functions.push({ name, parameters });
        }
        return functions;
    }
}

class Generator {
    constructor(functions) {
        this.functions = functions;
    }

    generateSuite() {
        let content = `/**\n * Simple Test Suite\n * Run this file in Node.js or the browser console\n */\n\n`;

        this.functions.forEach(fn => {
            content += `// --- Testing ${fn.name} ---\n`;
            content += `console.log("Running tests for ${fn.name}...");\n`;
            content += `try {\n`;
            content += `    // Test Case: Standard execution\n`;
            content += `    const result = ${fn.name}(${fn.parameters.map(() => 'null').join(', ')});\n`;
            content += `    console.log("✅ ${fn.name} executed successfully. Result:", result);\n`;
            content += `} catch (err) {\n`;
            content += `    console.error("❌ ${fn.name} failed:", err.message);\n`;
            content += `}\n\n`;
        });

        return content;
    }
}

// UI Controller
document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const sourceInput = document.getElementById('source-input');
    const outputCode = document.getElementById('output-code');
    const copyBtn = document.getElementById('copy-btn');
    const panelTitle = document.querySelectorAll('.panel-title')[1];

    if (panelTitle) panelTitle.textContent = 'Simple JS Test Suite';

    generateBtn.addEventListener('click', () => {
        const code = sourceInput.value.trim();
        if (!code) {
            outputCode.textContent = '// Please enter some code first.';
            return;
        }

        const analyzer = new Analyzer(code);
        const metadata = analyzer.analyze();
        
        if (metadata.length === 0) {
            outputCode.textContent = '// No function definitions detected.';
        } else {
            const generator = new Generator(metadata);
            outputCode.textContent = generator.generateSuite();
        }
    });

    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(outputCode.textContent);
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'COPIED!';
        setTimeout(() => copyBtn.textContent = originalText, 2000);
    });
});
