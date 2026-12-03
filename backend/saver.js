require('dotenv').config();

const cors = require('cors');
const express = require('express');
const routfol = require('./Routfol/marvel');
const setupDatabase = require('./config/setupDatabase');

const app = express();

app.use(cors());
app.use(express.json());
app.use(routfol);

app.get('/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

const PORT = process.env.PORT || 3500;

async function startServer() {
  try {
    await setupDatabase();

    app.listen(PORT, () => {
      console.log(`Working backend on port ${PORT}`);
    });
  } catch (error) {
    console.error('Server could not start:', error.message);
  }
}

startServer();