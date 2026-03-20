const express = require('express');
const scan = require('./scanner');

const app = express();
app.use(express.json());

app.post('/scan', async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    const result = await scan(url);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Scan failed' });
  }
});

app.listen(3001, () => {
  console.log('Worker running at http://localhost:3001');
});