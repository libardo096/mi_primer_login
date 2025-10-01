const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public"))); // sirve archivos estáticos

// Conexión MySQL (puedes usar root o liba según prefieras)
const db = mysql.createConnection({
    host: "localhost",
    user: "root",       // si usas el usuario root de XAMPP
    password: "",       // vacío en XAMPP por defecto
    database: "login_db"
});

db.connect(err => {
    if (err) {
        console.error("❌ Error al conectar a MySQL:", err);
        return;
    }
    console.log("✅ Conectado a MySQL");
});

// Ruta para registrar usuario
app.post("/registro", (req, res) => {
    const { usuario, contraseña } = req.body;
    console.log("📥 Datos recibidos:", usuario, contraseña);

    const sql = "INSERT INTO usuarios (usuario, contraseña) VALUES (?, ?)";
    db.query(sql, [usuario, contraseña], (err, result) => {
        if (err) {
            console.error("❌ Error en el registro:", err);
            return res.status(500).send("Error en el registro");
        }
        console.log("✅ Usuario registrado:", result);
        // 🔁 Después de registrarse vuelve al login
        res.redirect("/index.html");
    });
});

// Ruta para login
app.post("/login", (req, res) => {
    const { usuario, contraseña } = req.body;
    console.log("🔑 Intento de login:", usuario, contraseña);

    const sql = "SELECT * FROM usuarios WHERE usuario = ? AND contraseña = ?";
    db.query(sql, [usuario, contraseña], (err, results) => {
        if (err) {
            console.error("❌ Error en el login:", err);
            return res.status(500).send("Error en el login");
        }
        if (results.length > 0) {
            console.log("✅ Login exitoso");
            // 🔁 Después de iniciar sesión va a bienvenido
            res.redirect("/bienvenido.html");
        } else {
            console.log("⚠️ Usuario o contraseña incorrectos");
            res.send("Usuario o contraseña incorrectos");
        }
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
