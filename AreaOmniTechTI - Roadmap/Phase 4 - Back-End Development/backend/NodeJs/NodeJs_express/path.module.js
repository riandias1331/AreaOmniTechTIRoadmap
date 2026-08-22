const path = require('path');

// Example usage of path module

// Join paths
const fullPath = path.join(__dirname, 'public', 'images', 'logo.png');

// Get file extension
const ext = path.extname(fullPath);

// Get base name
const base = path.basename(fullPath);

// Get directory name
const dir = path.dirname(fullPath);

module.exports = {
    fullPath,
    ext,
    base,
    dir
};