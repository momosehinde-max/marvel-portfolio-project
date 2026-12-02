const cors = require('cors');
const express = require('express');
const routfol = require('./Routfol/marvel');
const db = require('./database');

const app = express();

app.use(cors());
app.use(express.json());
app.use(routfol);

app.get('/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

const PORT = process.env.PORT || 3500;

app.listen(PORT, () => {
  console.log(`working backend in port ${PORT}`);
});

