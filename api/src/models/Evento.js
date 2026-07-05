const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Evento = sequelize.define('Evento', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  titulo: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  encargadoOrganizacion: {
    type: DataTypes.STRING(150),
    allowNull: true,
  },
  fechaCelebracion: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  costoInscripcion: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0,
  },
  lugarSede: {
    type: DataTypes.STRING(200),
    allowNull: true,
  },
  urlImagenBanner: {
    type: DataTypes.STRING(500),
    allowNull: true,
  },
  reglamentoOpcional: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'eventos',
  timestamps: false,
});

module.exports = Evento;
