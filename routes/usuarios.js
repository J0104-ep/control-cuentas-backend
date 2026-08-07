const express = require("express");

const router = express.Router();

const usuarioController = require("../controllers/usuarioController");



// Obtener todos

router.get(
    "/",
    usuarioController.obtenerTodos
);



// Obtener por ID

router.get(
    "/:id",
    usuarioController.obtenerPorId
);



// Crear

router.post(
    "/",
    usuarioController.crear
);



// Actualizar

router.put(
    "/:id",
    usuarioController.actualizar
);



// Registrar entrega

router.post(
    "/:id/entrega",
    usuarioController.entregarDinero
);



module.exports = router;