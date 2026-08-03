const express = require("express");

const router = express.Router();

const {
    obtenerDashboard,
    obtenerDashboardTrabajador
} = require("../controllers/dashboardController");


// Dashboard jefe
router.get("/", obtenerDashboard);


// Dashboard trabajador
router.get(
    "/trabajador/:id",
    obtenerDashboardTrabajador
);



module.exports = router;