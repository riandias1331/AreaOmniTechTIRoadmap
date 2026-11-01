const fs = require('fs');



// Get file stats

// Example usage of fs module  
const filePath = './example.txt';
// Write to a file
fs.writeFileSync(filePath, 'Hello, World!');



// Delete a file
fs.unlink(filePath, (err) => {
    if (err) throw err;
    console.log('File deleted successfully');
}); 
// Read from a file
const data = fs.readFileSync(filePath, 'utf8');     
// Check if file exists
const exists = fs.existsSync(filePath);

// Get file stats
const stats = fs.statSync(filePath);
console.log(`File Size: ${stats.size} bytes`);

// Delete a file
fs.unlink(filePath, (err) => {
    if (err) throw err;
});

// fs module asynchronous operations
fs.writeFile(filePath, 'Hello, Async World!', (err) => {
    if (err) throw err;
    console.log('File written successfully');
});

fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) throw err;
    console.log('File content:', data);
});
fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
        console.error('File does not exist');
    } else {
        console.log('File exists');
    }
});