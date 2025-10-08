// server.js
const express = require("express");
const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Ruta para recibir cualquier JSON
app.post("/", (req, res) => {
    console.log("JSON recibido:");
    console.log(req.body);

    res.json({
        mensaje: "JSON recibido correctamente",
        recibido: req.body
    });
});

// Ruta de prueba GET
app.get("/", (req, res) => {
    res.send("Servidor Node.js funcionando 🚀");
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
