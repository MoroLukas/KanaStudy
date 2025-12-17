# Guida al Deploy

## Build per la produzione

Prima di deployare, esegui il build:

```bash
cd frontend
npm run build
```

Questo creerà una cartella `dist` con tutti i file ottimizzati per la produzione.

## Gestione delle rotte

L'applicazione usa React Router con `BrowserRouter`, quindi è una **Single Page Application (SPA)**. 

**IMPORTANTE**: Tutte le rotte (`/hiragana`, `/katakana`, `/study`, `/settings`) devono essere reindirizzate a `/index.html` per funzionare correttamente. Altrimenti, quando ricarichi una pagina o accedi direttamente a una rotta, otterrai un errore 404.

## Opzioni di Deploy

### 1. Vercel (Consigliato - Gratuito)

1. Installa Vercel CLI: `npm i -g vercel`
2. Dalla cartella `frontend`, esegui: `vercel`
3. Il file `vercel.json` è già configurato

Oppure:
- Collega il tuo repository GitHub a Vercel
- Vercel rileverà automaticamente la configurazione

### 2. Netlify (Gratuito)

1. Installa Netlify CLI: `npm i -g netlify-cli`
2. Dalla cartella `frontend`, esegui: `netlify deploy --prod`
3. I file `netlify.toml` e `public/_redirects` sono già configurati

Oppure:
- Collega il tuo repository GitHub a Netlify
- Imposta la cartella di build come `dist`
- Netlify userà automaticamente `netlify.toml`

### 3. GitHub Pages

1. Installa `gh-pages`: `npm install --save-dev gh-pages`
2. Aggiungi al `package.json`:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
3. Esegui: `npm run deploy`

**Nota**: Per GitHub Pages, devi usare `HashRouter` invece di `BrowserRouter` (vedi sezione "GitHub Pages" sotto).

### 4. Server Apache

1. Carica il contenuto della cartella `dist` sul tuo server
2. Assicurati che il file `.htaccess` sia nella root del sito
3. Abilita `mod_rewrite` su Apache

### 5. Server Nginx

1. Carica il contenuto della cartella `dist` in `/usr/share/nginx/html`
2. Usa il file `nginx.conf` come riferimento per la configurazione
3. Riavvia Nginx

### 6. Altri hosting (cPanel, etc.)

1. Carica il contenuto della cartella `dist` nella root del tuo sito
2. Assicurati che tutte le richieste vengano reindirizzate a `index.html`
3. Se usi Apache, copia il file `.htaccess` nella root

## GitHub Pages - Modifica necessaria

Se vuoi usare GitHub Pages, devi modificare `App.jsx` per usare `HashRouter`:

```jsx
// Cambia da BrowserRouter a HashRouter
import { HashRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

const App = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <AppContent />
    </HashRouter>
  );
};
```

Con HashRouter, le rotte saranno:
- `/#/hiragana`
- `/#/katakana`
- `/#/study`
- `/#/settings`

## Verifica del Deploy

Dopo il deploy, verifica che:
1. La homepage funzioni correttamente
2. Puoi navigare tra le pagine usando i link
3. Puoi ricaricare una pagina (es. `/study`) senza ottenere un 404
4. Il localStorage funziona (le impostazioni vengono salvate)

## Troubleshooting

### Errore 404 su rotte specifiche
- Verifica che il file di configurazione del server (`.htaccess`, `vercel.json`, `netlify.toml`) sia presente
- Assicurati che tutte le richieste vengano reindirizzate a `index.html`

### Le immagini non si caricano
- Verifica che la cartella `public` sia inclusa nel build
- Controlla i percorsi delle immagini (devono essere relativi)

### Il localStorage non funziona
- Verifica che il sito usi HTTPS (alcuni browser richiedono HTTPS per localStorage)
- Controlla la console del browser per errori

