const express = require("express");

const router = express.Router();

const facturaController = require("../controllers/facturaController");

const upload = require("../middleware/upload");

// Obtener todas las facturas
router.get("/", facturaController.obtenerTodas);

// Obtener una factura por ID
router.get("/:id", facturaController.obtenerPorId);

// Crear factura
router.post(
  "/",
  upload.single("imagen"),
  facturaController.crear
);

// Actualizar factura (permite cambiar la imagen)
router.put(
  "/:id",
  upload.single("imagen"),
  facturaController.actualizar
);

// Eliminar factura
router.delete(
  "/:id",
  facturaController.eliminar
);

module.exports = router;