const express = require('express');
const app = express();
const PORT = 3000;

// MIDDLEWARE
app.use(express.json());

// Base de datos en memoria con la estructura exacta de image_17c01d.png
let estudiantes = [
    {
        id: 1,
        firstName: "Juan",
        lastName: "Pérez",
        age: 20,
        email: "juan.perez@email.com",
        phone: "+503 7000 0000",
        address: {
            country: "El Salvador",
            city: "San Salvador"
        },
        isActive: true,
        courses: ["Matemáticas", "Programación", "Base de Datos"]
    },
    {
        id: 2,
        firstName: "Ana",
        lastName: "García",
        age: 22,
        email: "ana.garcia@email.com",
        phone: "+503 7111 1111",
        address: {
            country: "El Salvador",
            city: "Santa Ana"
        },
        isActive: true,
        courses: ["Diseño UI/UX", "Programación"]
    }
];

// Contador para ID autoincremental
let proximoId = 3;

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
    const { firstName, lastName, age, email, phone, address, isActive, courses } = req.body;

    // Validación de campos obligatorios principales y anidados
    if (!firstName || !lastName || !age || !email || !phone || !address || !address.country || !address.city || isActive === undefined || !courses) {
        return res.status(400).json({
            error: "Todos los campos del modelo (firstName, lastName, age, email, phone, address con country/city, isActive, courses) son obligatorios."
        });
    }

    // Creación siguiendo la estructura de image_17c01d.png
    const nuevoEstudiante = {
        id: proximoId++,
        firstName,
        lastName,
        age: parseInt(age),
        email,
        phone,
        address: {
            country: address.country,
            city: address.city
        },
        isActive: Boolean(isActive),
        courses: Array.isArray(courses) ? courses : [courses]
    };

    estudiantes.push(nuevoEstudiante);
    res.status(201).json(nuevoEstudiante);
});

// ==========================================
// 4. PUT /api/estudiantes/:id (Actualizar estudiante)
// ==========================================
app.put('/api/estudiantes/:id', (req, res) => {
    const idBuscar = parseInt(req.params.id);
    const { firstName, lastName, age, email, phone, address, isActive, courses } = req.body;

    const index = estudiantes.findIndex(e => e.id === idBuscar);

    if (index === -1) {
        return res.status(404).json({
            error: `No se puede actualizar. Estudiante con ID ${idBuscar} no encontrado.`
        });
    }

    // Validación completa para la actualización
    if (!firstName || !lastName || !age || !email || !phone || !address || !address.country || !address.city || isActive === undefined || !courses) {
        return res.status(400).json({
            error: "Todos los campos son requeridos para actualizar el registro."
        });
    }

    // Actualización manteniendo el ID original
    estudiantes[index] = {
        id: idBuscar,
        firstName,
        lastName,
        age: parseInt(age),
        email,
        phone,
        address: {
            country: address.country,
            city: address.city
        },
        isActive: Boolean(isActive),
        courses: Array.isArray(courses) ? courses : [courses]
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

    const estudianteEliminado = estudiantes[index];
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