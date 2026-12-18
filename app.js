const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
    origin: [
        "https://control-cuentas-frontend-y5h9.vercel.app",
        "http://localhost:5173"
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).send("Backend funcionando correctamente");
});

app.use("/auth", require("./routes/auth"));
app.use("/usuarios", require("./routes/usuarios"));
app.use("/clientes", require("./routes/clientes"));
app.use("/facturas", require("./routes/facturas"));
app.use("/dashboard", require("./routes/dashboard"));

module.exports = app;