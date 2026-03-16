const { DataTypes } = require('sequelize');
const { sequelize } = require('../database');

const Tablero = sequelize.define(
  'Tablero',
  {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'tableros',
    timestamps: true,
  }
);

module.exports = Tablero;