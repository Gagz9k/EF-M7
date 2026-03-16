# 🍳📋 Proyecto Integrador — Sprint 1 + Sprint 2

Este proyecto reúne dos etapas de trabajo dentro del mismo repositorio:

- **Sprint 1:** maqueta visual de un **Buscador de Recetas**
- **Sprint 2:** construcción de la **capa de datos** con PostgreSQL + Sequelize para un modelo tipo **Kanban**

La idea fue mantener el frontend del Sprint 1 funcionando como prototipo visual, mientras que en el Sprint 2 se desarrolló la lógica de persistencia de forma desacoplada, usando scripts de Node.js.

---

## ✨ Qué incluye este proyecto

### Sprint 1 — Prototipo visual
Se construyó una página estática y responsiva para un buscador de recetas, usando:

- HTML
- CSS
- Bootstrap 5

La interfaz incluye:

- encabezado principal
- barra de búsqueda
- botón de acción
- galería de recetas de ejemplo
- diseño responsivo para móvil, tablet y desktop

> En esta etapa no hay lógica real ni conexión a APIs. Todo es visual y con datos simulados.

---

### Sprint 2 — Arquitectura de datos
Se agregó una capa de persistencia con:

- Node.js
- PostgreSQL
- Sequelize

Se modelaron estas entidades:

- **Usuario**
- **Tablero**
- **Lista**
- **Tarjeta**

Y se definieron relaciones **uno a muchos** entre ellas:

- Usuario → muchos Tableros
- Tablero → muchas Listas
- Lista → muchas Tarjetas

Además, se incluyeron scripts para:

- crear y sincronizar la base de datos
- poblarla con datos de ejemplo
- probar operaciones CRUD directamente desde consola

---

## 🛠 Tecnologías usadas

### Frontend
- HTML5
- CSS3
- Bootstrap 5

### Backend / Persistencia
- Node.js
- PostgreSQL
- Sequelize
- dotenv
- pg
- pg-hstore

---

## 📁 Estructura del proyecto

```bash
proyecto-integrador/
├─ index.html
├─ style.css
├─ app.js
├─ package.json
├─ .env.example
├─ .gitignore
├─ database.js
├─ seed.js
├─ test-crud.js
└─ models/
   ├─ Usuario.js
   ├─ Tablero.js
   ├─ Lista.js
   ├─ Tarjeta.js
   └─ index.js