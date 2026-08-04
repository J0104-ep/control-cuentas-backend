const express = require("express");

const router = express.Router();

const usuarioController = require("../controllers/usuarioController");



// OBTENER TODOS
router.get(
    "/",
    usuarioController.obtenerTodos
);



// OBTENER POR ID
router.get(
    "/:id",
    usuarioController.obtenerPorId
);



// CREAR
router.post(
    "/",
    usuarioController.crear
);



// ACTUALIZAR
router.put(
    "/:id",
    usuarioController.actualizar
);



// ELIMINAR
router.delete(
    "/:id",
    usuarioController.eliminar
);



module.exports = router;