const express = require('express');
const path = require('path');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;
const BACKEND_URL = process.env.BACKEND_URL || 'http://backend:5000';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.render('form');
});

app.post('/send', async (req, res) => {
  try {
    const payload = req.body;
    const resp = await axios.post(`${BACKEND_URL}/submit`, payload);
    return res.render('success', { result: resp.data });
  } catch (err) {
    console.error('Error forwarding to backend:', err.message || err);
    return res.render('error', { error: err.message || 'Unknown error' });
  }
});

app.listen(PORT, () => {
  console.log(`Frontend started at http://0.0.0.0:${PORT} (BACKEND_URL=${BACKEND_URL})`);
});
