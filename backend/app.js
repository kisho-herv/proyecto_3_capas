const express = require('express');
const app = express();

// Permite recibir datos del formulario
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
    res.send("Servidor funcionando");
});

// Ruta del formulario
app.post('/api/solicitudes', (req, res) => {
    const { nombre, correo, mensaje } = req.body;

    if (!nombre || !correo || !mensaje) {
        return res.send("Error: faltan datos");
    }

    console.log("Datos recibidos:", req.body);

    res.send("Solicitud enviada correctamente");
});

// Levantar servidor
app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});
