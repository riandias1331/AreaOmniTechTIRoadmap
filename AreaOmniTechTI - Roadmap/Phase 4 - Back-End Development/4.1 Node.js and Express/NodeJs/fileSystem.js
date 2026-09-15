const fs = require('fs');

fs.writeFile('hello.txt', 'Hello from Node.js', (error) => {
    if(error) throw error;
    console.log('File created');
});