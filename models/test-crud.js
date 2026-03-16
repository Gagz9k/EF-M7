const { sequelize, conectarDB } = require('./database');
const { Tablero, Lista, Tarjeta } = require('./models');

async function testCRUD() {
  try {
    await conectarDB();
    await sequelize.sync();

    console.log('\n--- CREAR ---');
    const listaExistente = await Lista.findOne();

    if (!listaExistente) {
      throw new Error('No hay listas disponibles. Ejecuta primero: node seed.js');
    }

    const nuevaTarjeta = await Tarjeta.create({
      titulo: 'Nueva tarjeta de prueba',
      descripcion: 'Creada desde test-crud.js',
      estado: 'pendiente',
      prioridad: 'alta',
      listaId: listaExistente.id,
    });

    console.log('Tarjeta creada:', nuevaTarjeta.toJSON());

    console.log('\n--- LEER ---');
    const tablero = await Tablero.findOne({
      include: [
        {
          model: Lista,
          as: 'listas',
          include: [
            {
              model: Tarjeta,
              as: 'tarjetas',
            },
          ],
        },
      ],
    });

    console.log(JSON.stringify(tablero, null, 2));

    console.log('\n--- ACTUALIZAR ---');
    await nuevaTarjeta.update({
      titulo: 'Tarjeta actualizada de prueba',
    });

    console.log('Tarjeta actualizada:', nuevaTarjeta.toJSON());

    console.log('\n--- BORRAR ---');
    await nuevaTarjeta.destroy();
    console.log(`Tarjeta con ID ${nuevaTarjeta.id} eliminada correctamente.`);
  } catch (error) {
    console.error('Error en test CRUD:', error.message);
  } finally {
    await sequelize.close();
    console.log('\nConexión cerrada.');
  }
}

testCRUD();