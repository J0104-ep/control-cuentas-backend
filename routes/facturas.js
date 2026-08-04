const express = require("express");

const router = express.Router();

const facturaController = require("../controllers/facturaController");
const upload = require("../middleware/upload");


// =====================================
// OBTENER TODAS
// =====================================
router.get(
    "/",
    facturaController.obtenerTodas
);


// =====================================
// ACTUALIZAR SOLO EL ESTADO DE PAGO
// Debe ir antes de /:id
// =====================================
router.put(
    "/:id/pago",
    facturaController.actualizarPago
);


// =====================================
// OBTENER POR ID
// =====================================
router.get(
    "/:id",
    facturaController.obtenerPorId
);


// =====================================
// CREAR FACTURA
// =====================================
router.post(
    "/",
    upload.single("imagen"),
    facturaController.crear
);


// =====================================
// ACTUALIZAR FACTURA
// =====================================
router.put(
    "/:id",
    upload.single("imagen"),
    facturaController.actualizar
);


// =====================================
// ELIMINAR FACTURA
// =====================================
router.delete(
    "/:id",
    facturaController.eliminar
);


module.exports = router;