const fs = require('fs').promises // podemmos ultilizar promessas
//permite que você use todas as funcionalidades do módulo fs, como ler e escrever arquivos, manipular diretórios, entre outras operações relacionadas ao sistema de arquivos.

const path = require('path')

// fs.readdir('./') // leu todas as pastas 'programaçao vscode'


async function readdir(rootDir){
    rootDir = rootDir || path.resolve(__dirname) // se a rootDir for enviada(use ela) , se nao.. 
    const files = await fs.readdir(rootDir)
    walk(files, rootDir)
}


async function walk(files, rootDir){
    for(let file of files){
        const FileFullpath = path.resolve(rootDir, file)
        const stats = await fs.stat(FileFullpath)

        if(stats.isDirectory()){
            readdir(FileFullpath)
            continue
        }

        
        console.log(file, stats.isDirectory())
    }
}
readdir()

/** console.log abaixo
 * filename and dirname.js
listando arquivos com fs e recursao mutua.js
modules
modulo4.js
npm node  package manager.js
package.json
........
 */

