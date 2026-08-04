const express = require("express");

const router = express.Router();

const usuarioController = require("../controllers/usuarioController");



// ===============================
// PRUEBA DE RUTA
// ===============================

router.get(
    "/prueba",
    (req, res) => {

        res.json({

            mensaje: "Ruta usuarios funcionando correctamente"

        });

    }
);



// ===============================
// OBTENER TODOS LOS USUARIOS
// ===============================

router.get(
    "/",
    usuarioController.obtenerTodos
);



// ===============================
// OBTENER USUARIO POR ID
// ===============================

router.get(
    "/:id",
    usuarioController.obtenerPorId
);



// ===============================
// CREAR USUARIO
// ===============================

router.post(
    "/",
    usuarioController.crear
);



// ===============================
// ACTUALIZAR USUARIO
// ===============================

router.put(
    "/:id",
    usuarioController.actualizar
);



// ===============================
// ELIMINAR USUARIO
// ===============================

router.delete(
    "/:id",
    usuarioController.eliminar
);



module.exports = router;