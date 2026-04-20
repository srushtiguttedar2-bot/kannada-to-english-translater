const express = require('express');
const cors = require('cors');
const translate = require('google-translate-api-next');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/api/translate', async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Text is required for translation.' });
  }

  try {
    // Translate from Kannada ('kn') to English ('en')
    const result = await translate(text, { from: 'kn', to: 'en' });
    res.json({ translation: result.text });
  } catch (error) {
    console.error('Translation Error:', error);
    res.status(500).json({ error: 'Failed to translate text.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
