const express = require("express");

const router = express.Router();

const clienteController = require("../controllers/clienteController");



// =====================================
// CLIENTES / TIENDAS
// Acceso general para todos los usuarios
// =====================================


// Obtener todas las tiendas
router.get(
    "/",
    clienteController.obtenerTodos
);



// Obtener tienda por ID
router.get(
    "/:id",
    clienteController.obtenerPorId
);



// Crear tienda
router.post(
    "/",
    clienteController.crear
);



// Actualizar tienda
router.put(
    "/:id",
    clienteController.actualizar
);



// Eliminar tienda
router.delete(
    "/:id",
    clienteController.eliminar
);



module.exports = router;