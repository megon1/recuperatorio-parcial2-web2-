const sequelize = require('../config/database');
const Club = require('./Club');
const Evento = require('./Evento');

// Los modelos son independientes, no se definen asociaciones entre ellos.

module.exports = {
  sequelize,
  Club,
  Evento,
};
