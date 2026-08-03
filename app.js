const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const usuarioRoutes = require("./routes/usuarios");
const clienteRoutes = require("./routes/clientes");
const facturaRoutes = require("./routes/facturas");
const dashboardRoutes = require("./routes/dashboard");
const trabajadorRoutes = require("./routes/trabajadores");


const app = express();


app.use(cors());

app.use(express.json());



// ======================
// RUTAS
// ======================


app.use("/auth", authRoutes);

app.use("/usuarios", usuarioRoutes);

app.use("/clientes", clienteRoutes);

app.use("/facturas", facturaRoutes);

app.use("/dashboard", dashboardRoutes);

app.use("/trabajadores", trabajadorRoutes);



module.exports = app;