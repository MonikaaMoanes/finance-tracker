const express = require('express');
const app = express();
const cors = require("cors");
require('dotenv').config();

app.use(express.json());
app.use(cors());
// Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/categories', require('./routes/category.routes'));
app.use('/api/transactions', require('./routes/transaction.routes'));

module.exports = app;

