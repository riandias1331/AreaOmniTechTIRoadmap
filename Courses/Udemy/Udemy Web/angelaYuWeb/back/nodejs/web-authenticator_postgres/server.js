// app.js (or your main entry file)
import 'dotenv/config'; // Shorter way to load dotenv in ES modules
import express from 'express';
import path from 'path';
import mongoose from 'mongoose';

// Import your routes
import routes from './routes/index.js'; // Assuming your routes are in routes/index.js or just routes.js

const app = express();
const port = process.env.PORT || 3000;

// __dirname is not directly available in ES modules.
// We can recreate it using import.meta.url
const __filename = new URL(import.meta.url).pathname;
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(routes);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));

mongoose.connect(process.env.DATABASE_URL)
  .then(() => {
    console.log('Connected to the database');
    app.emit('DataBase');
  })
  .catch(err => {
    console.error('Database connection error:', err);
  });

app.on('DataBase', () => {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
});