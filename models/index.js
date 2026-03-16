const Usuario = require('./Usuario');
const Tablero = require('./Tablero');
const Lista = require('./Lista');
const Tarjeta = require('./Tarjeta');

// Usuario -> Tablero
Usuario.hasMany(Tablero, {
  as: 'tableros',
  foreignKey: {
    name: 'usuarioId',
    allowNull: false,
  },
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE',
});

Tablero.belongsTo(Usuario, {
  as: 'usuario',
  foreignKey: {
    name: 'usuarioId',
    allowNull: false,
  },
});

// Tablero -> Lista
Tablero.hasMany(Lista, {
  as: 'listas',
  foreignKey: {
    name: 'tableroId',
    allowNull: false,
  },
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE',
});

Lista.belongsTo(Tablero, {
  as: 'tablero',
  foreignKey: {
    name: 'tableroId',
    allowNull: false,
  },
});

// Lista -> Tarjeta
Lista.hasMany(Tarjeta, {
  as: 'tarjetas',
  foreignKey: {
    name: 'listaId',
    allowNull: false,
  },
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE',
});

Tarjeta.belongsTo(Lista, {
  as: 'lista',
  foreignKey: {
    name: 'listaId',
    allowNull: false,
  },
});

module.exports = {
  Usuario,
  Tablero,
  Lista,
  Tarjeta,
};