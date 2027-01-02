const express = require('express');
const path = require('path');
const routerLivres = require('./routes/routesLivres.js');
const routerChansons = require('./routes/routesChanson.js');
const getDate = require('./utils/date.js');

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/livres', routerLivres);
app.use('/api/chansons', routerChansons);

app.listen(port, () => {
    console.log(`[${getDate()}] Serveur démarré`);
});