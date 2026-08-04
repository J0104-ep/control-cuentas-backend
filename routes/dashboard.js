const express = require("express");

const router = express.Router();

const {
    obtenerDashboard
} = require("../controllers/dashboardController");



// =====================================
// DASHBOARD GENERAL
// Todos los usuarios pueden ver la información
// =====================================

router.get(
    "/",
    obtenerDashboard
);



module.exports = router;