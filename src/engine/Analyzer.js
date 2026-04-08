/**
 * Analyzes source code to extract function definitions and metadata.
 */
class Analyzer {
  fileContent;

  constructor(fileContent) {
    this.fileContent = fileContent;
  }

  analyze() {
    const functions = [];
    
    // Updated regex to find functions in JS/TS files
    const functionRegex = /function\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)\s*(?::\s*([^\{]+))?/g;
    
    let match;
    while ((match = functionRegex.exec(this.fileContent)) !== null) {
      const [_, name, paramsRaw, returnType] = match;
      
      const parameters = paramsRaw.split(',').filter(p => p.trim()).map(p => {
        const [pName, pType] = p.split(':').map(part => part.trim());
        return { name: pName, type: pType || 'any' };
      });

      functions.push({
        name,
        parameters,
        isExported: true,
        returnType: returnType ? returnType.trim() : 'unknown'
      });
    }

    return functions;
  }

  getImports() {
    const importRegex = /import\s+.*\s+from\s+['"](.*)['"]/g;
    const imports = [];
    let match;
    while ((match = importRegex.exec(this.fileContent)) !== null) {
      imports.push(match[1]);
    }
    return imports;
  }
}

module.exports = { Analyzer };
