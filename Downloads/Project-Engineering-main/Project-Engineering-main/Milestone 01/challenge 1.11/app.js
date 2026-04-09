const express = require('express');
require('dotenv').config();

const app = express();

app.use(express.json());

const confessionRoutes = require('./routes/confessionRoutes');

app.use('/api', confessionRoutes);

app.get('/', (req, res) => {
  res.send('API is running');
});

module.exports = app;