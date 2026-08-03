const express = require("express");
const router = express.Router();

const trabajadorController = require("../controllers/trabajadorController");


router.get("/", trabajadorController.obtenerTodos);

router.get("/:id", trabajadorController.obtenerPorId);

router.post("/", trabajadorController.crear);

router.put("/:id", trabajadorController.actualizar);

router.post("/:id/entrega", trabajadorController.registrarEntrega);

router.delete("/:id", trabajadorController.eliminar);


module.exports = router;