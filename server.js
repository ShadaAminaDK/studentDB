const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 3000;

mongoose.connect(MONGO_URI)
 .then(() => {
   console.log('Connected to MongoDB');
 })
 .catch((error) => {
   console.error('Error connecting to MongoDB:', error);
 });

 app.listen(PORT, () => {
   console.log(`Server is running on http://localhost:${PORT}`);
 });

 app.get('/', (req, res) => {
   res.send('Hello, World!');
 })