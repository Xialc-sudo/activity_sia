
const express = require('express');
const db = require('./config/db');

const app = express();
const PORT = 3000;


app.use(express.json());


app.get('/', (req, res) => {
    res.send('Welcome to my SIA Activity!');
});


app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
