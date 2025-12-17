# Deploy su Server Node.js Infomaniak

## Prerequisiti

1. Assicurati di avere Node.js installato sul server Infomaniak
2. Assicurati di avere accesso SSH al server

## Passo 1: Build dell'applicazione

Esegui il build dell'applicazione:

```bash
cd frontend
npm install
npm run build
```

Questo creerà la cartella `dist` con tutti i file ottimizzati.

## Passo 2: Installazione delle dipendenze del server

Installa Express (necessario per il server Node.js):

```bash
npm install express
```

Oppure se vuoi installare tutte le dipendenze:

```bash
npm install
```

## Passo 3: Configurazione su Infomaniak

### Opzione A: Usando il pannello Infomaniak

1. Accedi al pannello di controllo Infomaniak
2. Vai alla sezione "Node.js"
3. Imposta:
   - **Cartella di avvio**: `frontend` (o il percorso relativo alla root)
   - **File di avvio**: `server.js`
   - **Porta**: Lascia quella predefinita o usa quella assegnata da Infomaniak
   - **Variabile d'ambiente PORT**: Se Infomaniak usa una porta specifica, verrà letta automaticamente

### Opzione B: Deploy manuale via SSH

1. Connettiti via SSH al server Infomaniak
2. Carica tutti i file nella cartella del tuo sito
3. Esegui:
```bash
cd /percorso/del/tuo/sito/frontend
npm install
npm run build
npm start
```

### Opzione C: Usando PM2 (consigliato per produzione)

PM2 è un process manager per Node.js che mantiene l'applicazione sempre attiva:

```bash
# Installa PM2 globalmente
npm install -g pm2

# Avvia l'applicazione con PM2
cd frontend
npm run build
pm2 start server.js --name "japanese-study"

# Salva la configurazione PM2
pm2 save

# Configura PM2 per avviarsi al riavvio del server
pm2 startup
```

## Passo 4: Verifica

Dopo il deploy, verifica che:
1. La homepage funzioni: `https://tuodominio.com/`
2. Le rotte funzionino: `https://tuodominio.com/study`, `/hiragana`, `/katakana`, `/settings`
3. Puoi ricaricare una pagina senza ottenere errori 404
4. Il localStorage funziona (le impostazioni vengono salvate)

## Gestione delle rotte

Il file `server.js` è già configurato per:
- Servire i file statici dalla cartella `dist`
- Reindirizzare tutte le richieste a `index.html` (necessario per React Router)
- Funzionare con qualsiasi porta (usa la variabile d'ambiente `PORT`)

## Script disponibili

- `npm run build` - Crea il build di produzione
- `npm start` - Avvia il server Node.js
- `npm run start:prod` - Build + avvio del server

## Troubleshooting

### Errore "Cannot find module 'express'"
```bash
npm install express
```

### Errore 404 sulle rotte
- Verifica che `server.js` sia nella cartella corretta
- Controlla che il percorso in `server.js` punti a `dist`
- Assicurati che il file `index.html` esista in `dist`

### Porta già in uso
- Verifica quale porta sta usando Infomaniak
- Modifica `PORT` nel file `server.js` o usa la variabile d'ambiente

### L'applicazione non si avvia
- Controlla i log di Infomaniak
- Verifica che Node.js sia installato e alla versione corretta
- Assicurati che tutti i file siano stati caricati correttamente

## Aggiornamento dell'applicazione

Per aggiornare l'applicazione dopo aver fatto modifiche:

```bash
cd frontend
npm run build
# Se usi PM2:
pm2 restart japanese-study
# Altrimenti riavvia il server tramite il pannello Infomaniak
```

## Note importanti

- La cartella `dist` viene creata dal build e contiene i file ottimizzati
- Non modificare manualmente i file in `dist`
- Dopo ogni modifica al codice, esegui `npm run build` prima di deployare
- Il file `server.js` deve essere nella stessa cartella di `package.json`

