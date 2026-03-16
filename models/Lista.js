const { DataTypes } = require('sequelize');
const { sequelize } = require('../database');

const Lista = sequelize.define(
  'Lista',
  {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    orden: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    tableName: 'listas',
    timestamps: true,
  }
);

module.exports = Lista;