const express = require('express');
const app = express();
const bodyparser = require('body-parser');
const cors = require('cors');
const authrouter =require('./routes/authrouter');
const productsrouter =require('./routes/productsrouter');
require('dotenv').config();
require('./models/db');

const PORT = process.env.PORT || 8080;

app.get('/ping', (req , res) => {
    res.send('PONG');
})

app.use(express.json());
app.use(bodyparser.json());
app.use(cors());
app.use('/auth',authrouter);
app.use('/products',productsrouter);

app.listen(PORT, () => {
    console.log(`sever is running on ${PORT}`)
})