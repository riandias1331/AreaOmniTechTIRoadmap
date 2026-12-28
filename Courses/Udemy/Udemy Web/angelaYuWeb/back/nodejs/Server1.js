const axios = require('axios');
const https = require('https');

// Example: GET request to fetch data from a public API
    axios.get('https://jsonplaceholder.typicode.com/posts/1')
        .then(response => {
            console.log('Data:', response.data);
        })
        .catch(error => {
            console.error('Error:', error);
        });

        //

// Example: Using Node.js built-in https module to make the same GET request

    https.get('https://jsonplaceholder.typicode.com/posts/1', (res) => {
        let data = '';

        // A chunk of data has been received.
        res.on('data', (chunk) => {
            data += chunk;
        });

        // The whole response has been received.
        res.on('end', () => {
            try {
                const parsedData = JSON.parse(data);
                console.log('Data (https):', parsedData);
            } catch (e) {
                console.error('Error parsing JSON:', e);
            }
        });
    }).on('error', (err) => {
        console.error('Error:', err);
    });
    