import express from 'express';
const app = express();
const port = 3333

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

import route from './route.js';
app.use(route);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});