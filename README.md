# Orange ADV Scan — correctif OCR

## Correction
Le navigateur envoie maintenant les fichiers vers `/api/ocr` sur le même domaine. La fonction serveur transmet ensuite le fichier à OCR.space. La clé API n'est plus incluse dans le HTML.

## Déploiement
1. Décompressez le ZIP et poussez tout le contenu du dossier dans un dépôt GitHub.
2. Importez ce dépôt dans Vercel.
3. Dans Vercel > Settings > Environment Variables, créez `OCR_SPACE_API_KEY` avec votre clé OCR.space personnelle.
4. Activez la variable pour Production (et Preview si nécessaire).
5. Redéployez le projet.
6. Ouvrez l'URL Vercel et testez un JPG/PNG puis un PDF.

## Important
- N'ouvrez pas `public/index.html` directement depuis l'ordinateur : le proxy `/api/ocr` nécessite un serveur.
- La limite côté serveur est de 20 Mo.
- Ne partagez jamais votre clé API dans le code HTML ou dans un dépôt GitHub.
