const express = require('express');
const app = express();
const PORT = 3000;

// MIDDLEWARE: Crucial para que el servidor pueda leer el body en formato JSON
app.use(express.json());

// Base de datos en memoria (Datos quemados)
let estudiantes = [
    { id: 1, nombre: "Ana García", edad: 21, carrera: "Desarrollo de Software" },
    { id: 2, nombre: "Luis Martínez", edad: 23, carrera: "Diseño UI/UX" },
    { id: 3, nombre: "Sofía Rodríguez", edad: 20, carrera: "Marketing Digital" }
];

// Contador para ID autoincremental
let proximoId = 4;

// ==========================================
// 1. GET /api/estudiantes (Obtener todos)
// ==========================================
app.get('/api/estudiantes', (req, res) => {
    res.status(200).json({
        total: estudiantes.length,
        estudiantes: estudiantes
    });
});

// ==========================================
// 2. GET /api/estudiantes/:id (Obtener por ID)
// ==========================================
app.get('/api/estudiantes/:id', (req, res) => {
    const idBuscar = parseInt(req.params.id);
    const estudiante = estudiantes.find(e => e.id === idBuscar);

    if (!estudiante) {
        return res.status(404).json({
            error: `Estudiante con ID ${idBuscar} no encontrado.`
        });
    }

    res.status(200).json(estudiante);
});

// ==========================================
// 3. POST /api/estudiantes (Crear estudiante)
// ==========================================
app.post('/api/estudiantes', (req, res) => {
    const { nombre, edad, carrera } = req.body;

    // Validación de campos obligatorios
    if (!nombre || !edad || !carrera) {
        return res.status(400).json({
            error: "Todos los campos (nombre, edad, carrera) son obligatorios."
        });
    }

    // Creación del nuevo estudiante con ID autoincremental
    const nuevoEstudiante = {
        id: proximoId++,
        nombre,
        edad: parseInt(edad),
        carrera
    };

    estudiantes.push(nuevoEstudiante);
    res.status(201).json(nuevoEstudiante);
});

// ==========================================
// 4. PUT /api/estudiantes/:id (Actualizar estudiante)
// ==========================================
app.put('/api/estudiantes/:id', (req, res) => {
    const idBuscar = parseInt(req.params.id);
    const { nombre, edad, carrera } = req.body;

    const index = estudiantes.findIndex(e => e.id === idBuscar);

    if (index === -1) {
        return res.status(404).json({
            error: `No se puede actualizar. Estudiante con ID ${idBuscar} no encontrado.`
        });
    }

    // Validación de campos obligatorios para la actualización
    if (!nombre || !edad || !carrera) {
        return res.status(400).json({
            error: "Todos los campos (nombre, edad, carrera) son requeridos para actualizar."
        });
    }

    // Actualización del registro manteniendo el ID original
    estudiantes[index] = {
        id: idBuscar,
        nombre,
        edad: parseInt(edad),
        carrera
    };

    res.status(200).json({
        mensaje: "Estudiante actualizado con éxito",
        estudiante: estudiantes[index]
    });
});

// ==========================================
// 5. DELETE /api/estudiantes/:id (Eliminar estudiante)
// ==========================================
app.delete('/api/estudiantes/:id', (req, res) => {
    const idBuscar = parseInt(req.params.id);
    const index = estudiantes.findIndex(e => e.id === idBuscar);

    if (index === -1) {
        return res.status(404).json({
            error: `No se puede eliminar. Estudiante con ID ${idBuscar} no encontrado.`
        });
    }

    // Guardamos una copia del estudiante antes de eliminarlo para retornarlo en la respuesta
    const estudianteEliminado = estudiantes[index];
    
    // Eliminamos del array usando splice
    estudiantes.splice(index, 1);

    res.status(200).json({
        mensaje: "Estudiante eliminado correctamente",
        estudiante: estudianteEliminado
    });
});

// Inicio del servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo exitosamente en http://localhost:${PORT}`);
});