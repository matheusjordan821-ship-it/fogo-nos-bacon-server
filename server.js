'use strict';
// Mantém a localização dos dados da instalação anterior na raiz do repositório.
const path = require('node:path');
process.env.FNB_DATA_FILE ||= path.join(__dirname, 'data', 'social.json');
const game = require('./server/server.js');
if (require.main === module) game.startServer();
module.exports = game;
