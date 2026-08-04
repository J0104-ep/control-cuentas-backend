const supabase = require("../config/supabase");
const subirImagenFactura = require("../config/storage");

// ===============================
// FECHA COLOMBIA
// ===============================

const obtenerFechaColombia = () => {
    return new Date().toLocaleDateString("en-CA", {
        timeZone: "America/Bogota"
    });
};

// ===============================
// HORA COLOMBIA
// ===============================

const obtenerHoraColombia = () => {
    return new Date().toLocaleTimeString("en-GB", {
        timeZone: "America/Bogota"
    });
};

// ===============================
// OBTENER TODAS
// ===============================

const obtenerTodas = async (req, res) => {

    try {

        const { data, error } = await supabase
            .from("facturas")
            .select(`
                *,
                clientes(nombre),
                usuarios(nombre)
            `)
            .order("created_at", {
                ascending: false
            });

        if (error) throw error;

        res.json(data);

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }

};

// ===============================
// OBTENER POR ID
// ===============================

const obtenerPorId = async (req, res) => {

    try {

        const { data, error } = await supabase
            .from("facturas")
            .select(`
                *,
                clientes(nombre),
                usuarios(nombre)
            `)
            .eq("id", req.params.id)
            .single();

        if (error) throw error;

        res.json(data);

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }

};

// ===============================
// CREAR
// ===============================

const crear = async (req, res) => {

    try {

        const {
            cliente_id,
            usuario_id,
            valor,
            estado_pago,
            fecha,
            hora
        } = req.body;

        if (!cliente_id || !usuario_id || !valor) {
            return res.status(400).json({
                mensaje: "Faltan datos obligatorios"
            });
        }

        let foto_url = null;

        if (req.file) {
            foto_url = await subirImagenFactura(req.file);
        }

        const estado = estado_pago || "pendiente";

        if (!["pendiente", "pagada"].includes(estado)) {
            return res.status(400).json({
                mensaje: "Estado de pago inválido"
            });
        }

        const { data, error } = await supabase
            .from("facturas")
            .insert([{
                cliente_id,
                usuario_id,
                valor: Number(valor),
                dinero_entregado: 0,
                saldo: Number(valor),
                estado_pago: estado,
                foto_url,
                fecha: fecha || obtenerFechaColombia(),
                hora: hora || obtenerHoraColombia()
            }])
            .select()
            .single();

        if (error) throw error;

        res.status(201).json({
            mensaje: "Factura creada correctamente",
            factura: data
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: error.message
        });

    }

};

// ===============================
// ACTUALIZAR FACTURA
// ===============================

const actualizar = async (req, res) => {

    try {

        console.log("BODY RECIBIDO:");
        console.log(req.body);

        const {
            cliente_id,
            valor,
            estado_pago,
            fecha,
            hora
        } = req.body;

        const datosActualizar = {};

        if (cliente_id) {
            datosActualizar.cliente_id = cliente_id;
        }

        if (valor) {
            datosActualizar.valor = Number(valor);
            datosActualizar.saldo = Number(valor);
        }

        if (estado_pago) {

            const estado = estado_pago.trim();

            if (!["pendiente", "pagada"].includes(estado)) {
                return res.status(400).json({
                    mensaje: "Estado de pago inválido"
                });
            }

            datosActualizar.estado_pago = estado;
        }

        if (fecha) {
            datosActualizar.fecha = fecha;
        }

        if (hora) {
            datosActualizar.hora = hora;
        }

        if (req.file) {
            datosActualizar.foto_url = await subirImagenFactura(req.file);
        }

        const { data, error } = await supabase
            .from("facturas")
            .update(datosActualizar)
            .eq("id", req.params.id)
            .select()
            .single();

        if (error) throw error;

        console.log("FACTURA ACTUALIZADA:");
        console.log(data);

        res.json({
            mensaje: "Factura actualizada correctamente",
            factura: data
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: error.message
        });

    }

};

// ===============================
// ACTUALIZAR SOLO PAGO
// ===============================

const actualizarPago = async (req, res) => {

    try {

        const { estado_pago } = req.body;

        if (!["pendiente", "pagada"].includes(estado_pago)) {
            return res.status(400).json({
                mensaje: "Estado de pago inválido"
            });
        }

        const { data, error } = await supabase
            .from("facturas")
            .update({
                estado_pago
            })
            .eq("id", req.params.id)
            .select()
            .single();

        if (error) throw error;

        res.json(data);

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }

};

// ===============================
// ELIMINAR
// ===============================

const eliminar = async (req, res) => {

    try {

        const { error } = await supabase
            .from("facturas")
            .delete()
            .eq("id", req.params.id);

        if (error) throw error;

        res.json({
            mensaje: "Factura eliminada correctamente"
        });

    } catch (error) {

        res.status(500).json({
            mensaje: error.message
        });

    }

};

module.exports = {
    obtenerTodas,
    obtenerPorId,
    crear,
    actualizar,
    actualizarPago,
    eliminar
};