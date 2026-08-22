// async    await
// https://www.youtube.com/watch?v=vn3tm0quoqE 
const fs = require('fs');
const path = require('path');   
const filePath = path.join(__dirname, 'example.txt');

// Write to a file asynchronously
async function writeFileAsync() {
    return new Promise((resolve, reject) => {
        fs.writeFile(filePath, 'Hello, Async Await World!', (err) => {
            if (err) reject(err);
            else resolve('File written successfully');
        });
    });
}

// Read from a file asynchronously
async function readFileAsync() {
    return new Promise((resolve, reject) => {
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) reject(err);
            else resolve(data);
        });
    });
}


// Check if file exists asynchronously
async function fileExistsAsync() {
    return new Promise((resolve) => {
        fs.access(filePath, fs.constants.F_OK, (err) => {
            resolve(!err);
        });
    });
}