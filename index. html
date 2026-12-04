<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mon Extracteur de Texte</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: system-ui, -apple-system, sans-serif;
      max-width: 700px;
      margin: 0 auto;
      padding: 30px 20px;
      background: #f9fafb;
      color: #111;
    }
    h1 { text-align: center; font-size: 1.8rem; }
    .subtitle { text-align: center; color: #666; margin-bottom: 30px; }
    #drop {
      border: 3px dashed #cbd5e1;
      background: white;
      border-radius: 16px;
      padding: 50px 20px;
      text-align: center;
      cursor: pointer;
      transition: 0.2s;
      font-size: 1.1rem;
      color: #64748b;
    }
    #drop:hover, #drop.hover {
      border-color: #2563eb;
      background: #eff6ff;
      color: #2563eb;
    }
    #drop .icon { font-size: 3rem; display: block; margin-bottom: 10px; }
    #preview {
      max-width: 100%;
      max-height: 300px;
      border-radius: 8px;
      margin-top: 20px;
      display: none;
    }
    .status {
      text-align: center;
      margin: 20px 0;
      font-weight: 600;
      min-height: 24px;
    }
    .status.error { color: #dc2626; }
    .status.success { color: #16a34a; }
    textarea {
      width: 100%;
      min-height: 200px;
      padding: 15px;
      border: 2px solid #e2e8f0;
      border-radius: 12px;
      font-family: inherit;
      font-size: 1rem;
      resize: vertical;
      margin-top: 20px;
    }
    .btn-row { display: flex; gap: 10px; margin-top: 15px; flex-wrap: wrap; }
    button {
      padding: 12px 20px;
      border: none;
      border-radius: 10px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: 0.2s;
    }
    .btn-copy { background: #2563eb; color: white; flex: 1; }
    .btn-copy:hover { background: #1d4ed8; }
    .btn-clear { background: #e5e7eb; color: #374151; }
    .btn-clear:hover { background: #d1d5db; }
    footer { text-align: center; margin-top: 40px; color: #9ca3af; font-size: 0.85rem; }
  </style>
</head>
<body>

  <h1>📄 Mon Extracteur de Texte</h1>
  <p class="subtitle">Extrayez le texte de vos images gratuitement</p>

  <div id="drop">
    <span class="icon">📁</span>
    Glissez une image ici<br>ou cliquez pour choisir un fichier
  </div>

  <input type="file" id="fileInput" accept="image/*" hidden>

  <img id="preview" alt="Aperçu">

  <div class="status" id="status"></div>

  <textarea id="result" placeholder="Le texte extrait apparaîtra ici..."></textarea>

  <div class="btn-row">
    <button class="btn-copy" onclick="copyText()">📋 Copier le texte</button>
    <button class="btn-clear" onclick="clearAll()">🗑️ Effacer</button>
  </div>

  <footer>
    Propulsé par <a href="https://ocr.space" target="_blank">OCR.space</a> · 
    Vos images ne sont pas conservées
  </footer>

  <script>
    // ⚠️ REMPLACE LA LIGNE CI-DESSOUS PAR TA PROPRE CLÉ API
    const API_KEY = - [ ] 'K8129081870315288957';

    const drop = document.getElementById('drop');
    const fileInput = document.getElementById('fileInput');
    const preview = document.getElementById('preview');
    const status = document.getElementById('status');
    const result = document.getElementById('result');

    drop.addEventListener('click', () => fileInput.click());

    drop.addEventListener('dragover', (e) => {
      e.preventDefault();
      drop.classList.add('hover');
    });

    drop.addEventListener('dragleave', () => {
      drop.classList.remove('hover');
    });

    drop.addEventListener('drop', (e) => {
      e.preventDefault();
      drop.classList.remove('hover');
      if (e.dataTransfer.files.length > 0) {
        handleFile(e.dataTransfer.files[0]);
      }
    });

    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) {
        handleFile(fileInput.files[0]);
      }
    });

    function handleFile(file) {
      if (!file.type.startsWith('image/')) {
        showStatus('❌ Veuillez choisir une image.', 'error');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        showStatus('❌ Image trop lourde (max 5 Mo).', 'error');
        return;
      }

      // Aperçu
      const reader = new FileReader();
      reader.onload = (e) => {
        preview.src = e.target.result;
        preview.style.display = 'block';
      };
      reader.readAsDataURL(file);

      // Envoi à l'API
      showStatus('⏳ Extraction en cours...', '');
      result.value = '';

      const formData = new FormData();
      formData.append('file', file);
      formData.append('language', 'fre'); // français
      formData.append('isOverlayRequired', 'false');
      formData.append('OCREngine', '2'); // moteur plus précis

      fetch('https://api.ocr.space/parse/image', {
        method: 'POST',
        headers: { 'apikey': API_KEY },
        body: formData
      })
      .then(response => response.json())
      .then(data => {
        if (data.IsErroredOnProcessing) {
          const msg = Array.isArray(data.ErrorMessage) 
            ? data.ErrorMessage.join(' ') 
            : data.ErrorMessage;
          showStatus('❌ ' + (msg || 'Erreur de traitement'), 'error');
          return;
        }
        const text = data.ParsedResults?.[0]?.ParsedText;
        if (text && text.trim()) {
          result.value = text.trim();
          showStatus('✅ Texte extrait avec succès !', 'success');
        } else {
          showStatus('⚠️ Aucun texte détecté dans cette image.', 'error');
        }
      })
      .catch(err => {
        showStatus('❌ Erreur réseau : ' + err.message, 'error');
      });
    }

    function showStatus(msg, type) {
      status.textContent = msg;
      status.className = 'status ' + (type || '');
    }

    function copyText() {
      if (!result.value.trim()) {
        showStatus('⚠️ Rien à copier.', 'error');
        return;
      }
      navigator.clipboard.writeText(result.value)
        .then(() => showStatus('📋 Texte copié !', 'success'))
        .catch(() => showStatus('❌ Copie impossible.', 'error'));
    }

    function clearAll() {
      result.value = '';
      preview.style.display = 'none';
      preview.src = '';
      fileInput.value = '';
      showStatus('', '');
    }
  </script>
</body>
</html>
