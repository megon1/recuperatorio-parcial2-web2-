const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Club = sequelize.define('Club', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  direccion: {
    type: DataTypes.STRING(200),
    allowNull: true,
  },
  telefonoContacto: {
    type: DataTypes.STRING(30),
    allowNull: true,
  },
  capacidadSocios: {
    type: DataTypes.INTEGER,
    allowNull: true,
    defaultValue: 0,
  },
  disciplinaPrincipal: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  urlImagenLogo: {
    type: DataTypes.STRING(500),
    allowNull: true,
  },
  historiaResumida: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'clubes',
  timestamps: false,
});

module.exports = Club;
