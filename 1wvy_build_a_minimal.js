const express = require('express');
const axios = require('axios');
const app = express();

const apiServices = [];

app.post('/api/analyze', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).send({ error: 'URL is required' });

  try {
    const response = await axios.get(url);
    const headers = response.headers;
    const bodySize = Buffer.byteLength(response.data, 'utf8');

    const analysis = {
      url,
      statusCode: response.status,
      headers,
      bodySize,
      responseTime: response.headers['x-response-time']
    };

    apiServices.push(analysis);
    res.send(analysis);
  } catch (error) {
    res.status(500).send({ error: 'Failed to analyze API' });
  }
});

app.get('/api/services', (req, res) => {
  res.send(apiServices);
});

app.listen(3000, () => {
  console.log('API Analyzer listening on port 3000');
});