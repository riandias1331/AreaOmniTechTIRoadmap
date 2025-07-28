const http = require('http');
const fs = require('fs');

// Example usage of http module
const server1 = http.createServer((req, res) => {
    console.log(req)
    res.write('welcome to our page')
    res.end()    
})
server1.listen(3000)



// Create an HTTP server
const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/') {
        // Read the index.html file
        fs.readFile('index.html', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Server Error');
                return;
            }
            // Send the HTML content
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    } else {    
        // Handle 404 Not Found
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }  
});

// Start the server
const PORT = 3000;  
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});