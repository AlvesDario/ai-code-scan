const fs = require('fs');

const rules = [
    {
        regex: "(?:[a-z0-9!#$%&'*+\\x2f=?^_`\\x7b-\\x7d~\\x2d]+(?:\\.[a-z0-9!#$%&'*+\\x2f=?^_`\\x7b-\\x7d~\\x2d]+)*|\"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*\")@(?:(?:[a-z0-9](?:[a-z0-9\\x2d]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9\\x2d]*[a-z0-9])?|\\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9\\x2d]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])",
        description: "email",
        message: "email encontrado no arquivo: ", 
        type: "error",
    }
];

const ignore = ['.git', 'node_modules', 'package'];

const FILES = [];

function shouldIgnore(filePath) {
    return ignore.map(i => filePath.includes(i)).includes(true);
}

function recursiveFileMapping(path) {
    if(shouldIgnore(path)) return;
    const files = fs.readdirSync(path);
    files.filter(filePath => !shouldIgnore(filePath)).map(file => `${path}/${file}`).forEach(file => {
        const fileStats = fs.statSync(file);

        const isDir = fileStats.isDirectory();
        // console.log(file);
        if (isDir) {
            return recursiveFileMapping(file);
        };
        FILES.push(file);
    });
}

function main (){
    
    recursiveFileMapping('.');
    // console.log('files: ', FILES);

    FILES.forEach(file => {
        const fileContent = fs.readFileSync(file, {encoding: 'utf-8'});

        rules.forEach(rule => {
            const match = fileContent.match(rule.regex);
            if(match?.length) {
                if(rule.type === "error") console.error(rule.message, file, match[0]);
            }
        });
    });

}
main()