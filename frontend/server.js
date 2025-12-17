import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Serve i file statici dalla cartella dist
app.use(express.static(path.join(__dirname, 'dist')));

// Gestisce tutte le rotte reindirizzandole a index.html (necessario per React Router)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server avviato sulla porta ${PORT}`);
  console.log(`Apri http://localhost:${PORT} nel browser`);
});

