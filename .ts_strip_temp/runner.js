const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;

const mobileDir = path.resolve(__dirname, '../mobile');

function findTSFiles(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        if (file === 'node_modules' || file === '.expo' || file === 'scripts' || file === '.git') continue;
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            findTSFiles(filePath, fileList);
        } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
            if (file === 'expo-env.d.ts') continue;
            fileList.push(filePath);
        }
    }
    return fileList;
}

function processFile(filePath) {
    try {
        const code = fs.readFileSync(filePath, 'utf-8');

        const ast = parser.parse(code, {
            sourceType: 'module',
            plugins: ['typescript', 'jsx']
        });

        let nodesToRemove = [];

        traverse(ast, {
            TSTypeAnnotation(path) {
                nodesToRemove.push({ start: path.node.start, end: path.node.end });
            },
            TSTypeAliasDeclaration(path) {
                if (path.parentPath.isExportNamedDeclaration()) {
                    nodesToRemove.push({ start: path.parentPath.node.start, end: path.parentPath.node.end });
                } else {
                    nodesToRemove.push({ start: path.node.start, end: path.node.end });
                }
            },
            TSInterfaceDeclaration(path) {
                if (path.parentPath.isExportNamedDeclaration()) {
                    nodesToRemove.push({ start: path.parentPath.node.start, end: path.parentPath.node.end });
                } else {
                    nodesToRemove.push({ start: path.node.start, end: path.node.end });
                }
            },
            TSTypeParameterInstantiation(path) {
                if (path.parentPath.isCallExpression() || path.parentPath.isJSXOpeningElement()) {
                    nodesToRemove.push({ start: path.node.start, end: path.node.end });
                }
            },
            TSTypeParameterDeclaration(path) {
                nodesToRemove.push({ start: path.node.start, end: path.node.end });
            },
            TSAsExpression(path) {
                nodesToRemove.push({ start: path.node.expression.end, end: path.node.end });
            },
            TSNonNullExpression(path) {
                nodesToRemove.push({ start: path.node.expression.end, end: path.node.end });
            },
            TSDeclareFunction(path) {
                if (path.parentPath.isExportNamedDeclaration()) {
                    nodesToRemove.push({ start: path.parentPath.node.start, end: path.parentPath.node.end });
                } else {
                    nodesToRemove.push({ start: path.node.start, end: path.node.end });
                }
            }
        });

        nodesToRemove.sort((a, b) => a.start - b.start);
        let merged = [];
        for (let node of nodesToRemove) {
            if (merged.length === 0) {
                merged.push(node);
            } else {
                let last = merged[merged.length - 1];
                if (node.start < last.end) {
                    last.end = Math.max(last.end, node.end);
                } else {
                    merged.push(node);
                }
            }
        }

        merged.sort((a, b) => b.start - a.start);

        let newCode = code;
        for (const node of merged) {
            newCode = newCode.slice(0, node.start) + newCode.slice(node.end);
        }

        // Rename the file
        let newFilePath;
        if (filePath.endsWith('.tsx')) {
            newFilePath = filePath.slice(0, -4) + '.jsx';
        } else {
            newFilePath = filePath.slice(0, -3) + '.js';
        }

        fs.writeFileSync(newFilePath, newCode, 'utf-8');
        if (filePath !== newFilePath) {
            fs.unlinkSync(filePath);
        }
        
        console.log('Processed and renamed: ' + path.basename(filePath) + ' -> ' + path.basename(newFilePath));
    } catch (err) {
        console.error('Failed processing ' + filePath, err);
    }
}

const files = findTSFiles(mobileDir);
console.log(`Found ${files.length} TS files to convert.`);
files.forEach(processFile);
console.log('Conversion complete!');
