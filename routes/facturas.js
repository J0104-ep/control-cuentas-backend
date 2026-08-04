const express = require("express");

const router = express.Router();

const facturaController = require("../controllers/facturaController");

const upload = require("../middleware/upload");



// =====================================
// OBTENER TODAS LAS FACTURAS
// =====================================

router.get(
  "/",
  facturaController.obtenerTodas
);




// =====================================
// OBTENER FACTURA POR ID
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
// ACTUALIZAR PAGO DE FACTURA
// =====================================
// Ejemplo:
// PUT /facturas/id/pago
// Body:
// {
//    "dinero_entregado":30000
// }

router.put(
  "/:id/pago",
  facturaController.actualizarPago
);




// =====================================
// ELIMINAR FACTURA
// =====================================

router.delete(
  "/:id",
  facturaController.eliminar
);



module.exports = router;