const express = require("express");
const router = express.Router();

const clienteController = require("../controllers/clienteController");

// Obtener todos los clientes
router.get("/", clienteController.obtenerTodos);

// Obtener un cliente por ID
router.get("/:id", clienteController.obtenerPorId);

// Crear cliente
router.post("/", clienteController.crear);

// Actualizar cliente
router.put("/:id", clienteController.actualizar);

// Eliminar cliente
router.delete("/:id", clienteController.eliminar);

module.exports = router;