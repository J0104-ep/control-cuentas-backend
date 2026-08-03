const express = require("express");

const router = express.Router();

const usuarioController = require("../controllers/usuarioController");


// obtener usuarios
router.get(
    "/",
    usuarioController.obtenerTodos
);


// login por nombre
router.post(
    "/login",
    usuarioController.login
);


// crear usuario
router.post(
    "/",
    usuarioController.crear
);


// actualizar usuario
router.put(
    "/:id",
    usuarioController.actualizar
);


// eliminar usuario
router.delete(
    "/:id",
    usuarioController.eliminar
);


// registrar entrega de dinero
router.put(
    "/:id/entrega",
    usuarioController.entregarDinero
);


module.exports = router;