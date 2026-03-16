const { sequelize, conectarDB } = require('./database');
const { Usuario, Tablero, Lista, Tarjeta } = require('./models');

async function seed() {
  try {
    await conectarDB();
    await sequelize.sync({ force: true });
    console.log('Base de datos sincronizada.');

    const usuario1 = await Usuario.create({
      nombre: 'Ana Torres',
      email: 'ana@kanbanpro.com',
    });

    const usuario2 = await Usuario.create({
      nombre: 'Luis Rojas',
      email: 'luis@kanbanpro.com',
    });

    const tablero1 = await Tablero.create({
      nombre: 'Lanzamiento MVP',
      descripcion: 'Tareas del primer lanzamiento',
      usuarioId: usuario1.id,
    });

    const tablero2 = await Tablero.create({
      nombre: 'Marketing Q2',
      descripcion: 'Planificación de campañas',
      usuarioId: usuario1.id,
    });

    const tablero3 = await Tablero.create({
      nombre: 'Soporte Interno',
      descripcion: 'Seguimiento de mejoras del equipo',
      usuarioId: usuario2.id,
    });

    const lista1 = await Lista.create({
      nombre: 'Pendiente',
      orden: 1,
      tableroId: tablero1.id,
    });

    const lista2 = await Lista.create({
      nombre: 'En progreso',
      orden: 2,
      tableroId: tablero1.id,
    });

    const lista3 = await Lista.create({
      nombre: 'Completado',
      orden: 3,
      tableroId: tablero1.id,
    });

    const lista4 = await Lista.create({
      nombre: 'Ideas',
      orden: 1,
      tableroId: tablero2.id,
    });

    const lista5 = await Lista.create({
      nombre: 'Backlog',
      orden: 1,
      tableroId: tablero3.id,
    });

    await Tarjeta.bulkCreate([
      {
        titulo: 'Definir alcance del MVP',
        descripcion: 'Alinear funcionalidades iniciales',
        estado: 'pendiente',
        prioridad: 'alta',
        listaId: lista1.id,
      },
      {
        titulo: 'Diseñar landing page',
        descripcion: 'Preparar prototipo visual',
        estado: 'en progreso',
        prioridad: 'media',
        listaId: lista2.id,
      },
      {
        titulo: 'Configurar repositorio',
        descripcion: 'Crear estructura inicial del proyecto',
        estado: 'completado',
        prioridad: 'alta',
        listaId: lista3.id,
      },
      {
        titulo: 'Proponer campaña de email',
        descripcion: 'Definir asunto y segmentación',
        estado: 'pendiente',
        prioridad: 'media',
        listaId: lista4.id,
      },
      {
        titulo: 'Documentar incidencias',
        descripcion: 'Registrar bugs reportados por el equipo',
        estado: 'pendiente',
        prioridad: 'baja',
        listaId: lista5.id,
      },
    ]);

    console.log('Datos de prueba creados con éxito.');
  } catch (error) {
    console.error('Error al poblar la base de datos:', error.message);
  } finally {
    await sequelize.close();
    console.log('Conexión cerrada.');
  }
}

seed();