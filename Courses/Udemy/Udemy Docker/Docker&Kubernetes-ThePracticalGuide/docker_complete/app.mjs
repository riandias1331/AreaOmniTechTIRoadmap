import express from 'express';
const app = express();

// const database = require('./database'); // Assuming you have a database module
// database(); // Call the database function to simulate a service

app.get('/', (req, res) => {
  res.send('Hello World from Dockerized Node.js app!');
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});