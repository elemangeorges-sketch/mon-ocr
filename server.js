
const express = require('express');
const multer = require('multer');

const app = express();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 }
});

app.post('/api/ocr', upload.single('file'), async (req, res) => {
  try {
    if (!process.env.OCR_API_KEY) {
      return res.status(500).json({
        error: 'Clé OCR non configurée.'
      });
    }

    if (!req.file) {
      return res.status(400).json({
        error: 'Aucun fichier reçu.'
      });
    }

    const form = new FormData();

    form.append(
      'file',
      new Blob([req.file.buffer], { type: req.file.mimetype }),
      req.file.originalname
    );

    form.append('language', 'fre');
    form.append('OCREngine', '2');
    form.append('scale', 'true');

    const response = await fetch(
      'https://api.ocr.space/parse/image',
      {
        method: 'POST',
        headers: {
          apikey: process.env.OCR_API_KEY
        },
        body: form
      }
    );

    if (!response.ok) {
      return res.status(502).json({
        error: 'Service OCR temporairement indisponible.'
      });
    }

    const result = await response.json();

    if (result.IsErroredOnProcessing) {
      return res.status(422).json({
        error: result.ErrorMessage?.[0] || 'Erreur OCR.'
      });
    }

    res.json({
      text: result.ParsedResults?.[0]?.ParsedText || ''
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: 'Erreur pendant le traitement OCR.'
    });
  }
});

app.use(express.static('public'));

app.listen(process.env.PORT || 3000, () => {
  console.log('ADV FMI démarré.');
});
