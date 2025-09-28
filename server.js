const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);

// Get all invoices
app.get('/invoices', (req, res) => {
  const file = path.join(DATA_DIR, 'invoices.json');
  if (!fs.existsSync(file)) return res.json([]);
  const data = fs.readFileSync(file, 'utf8');
  res.json(JSON.parse(data || '[]'));
});

// Save new invoice
app.post('/invoices', (req, res) => {
  const file = path.join(DATA_DIR, 'invoices.json');
  let invoices = [];
  if (fs.existsSync(file)) {
    invoices = JSON.parse(fs.readFileSync(file, 'utf8') || '[]');
  }
  invoices.push(req.body);
  fs.writeFileSync(file, JSON.stringify(invoices, null, 2));
  res.json({ status: 'success', saved: req.body });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Invoice backend running on port ${PORT}`));
