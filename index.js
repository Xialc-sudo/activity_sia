
const express = require('express');
const db = require('./config/db');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = 3000;


app.use(express.json());
app.use('/api/users', userRoutes);


app.get('/', (req, res) => {
    res.send('Welcome to my SIA Activity!');
});


app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
