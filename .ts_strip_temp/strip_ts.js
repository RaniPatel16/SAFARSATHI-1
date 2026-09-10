const fs = require('fs');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;

const filePath = process.argv[2];
if (!filePath) {
    console.error('No file path provided');
    process.exit(1);
}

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

fs.writeFileSync(filePath, newCode, 'utf-8');
console.log('Successfully stripped types from ' + filePath);
