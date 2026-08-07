const supabase = require("../config/supabase");



// =====================================
// FECHA COLOMBIA
// =====================================

const obtenerFechaColombia = () => {

    return new Date()
        .toLocaleDateString(
            "en-CA",
            {
                timeZone:"America/Bogota"
            }
        );

};




// =====================================
// DASHBOARD GENERAL
// =====================================

const obtenerDashboard = async(req,res)=>{


try{


const hoy = obtenerFechaColombia();




// =====================================
// TOTAL CLIENTES
// =====================================

const {count:totalClientes,error:errorClientes}=await supabase

.from("clientes")

.select("*",{count:"exact",head:true});



if(errorClientes)
throw errorClientes;






// =====================================
// FACTURAS DEL DIA
// =====================================

const {data:facturas,error}=await supabase

.from("facturas")

.select(`

    *,

    clientes(nombre),

    usuarios(nombre)

`)

.eq(
    "fecha",
    hoy
)

.order(
    "created_at",
    {
        ascending:false
    }
);



if(error)
throw error;






// =====================================
// TOTAL VENDIDO HOY
// =====================================

const totalVentas = facturas.reduce(

(total,factura)=>{

    return total + Number(factura.valor || 0);

},

0

);








// =====================================
// TOTAL ENTREGADO HOY
// =====================================

const {data:entregas,error:errorEntregas}=await supabase

.from("entregas_dinero")

.select("valor")

.eq(
    "fecha",
    hoy
);



if(errorEntregas)
throw errorEntregas;





const totalEntregado = entregas.reduce(

(total,entrega)=>{

    return total + Number(entrega.valor || 0);

},

0

);








// =====================================
// USUARIOS ACTIVOS
// =====================================

const {data:usuarios,error:errorUsuarios}=await supabase

.from("usuarios")

.select(`

    id,

    nombre,

    dinero_entregado,

    saldo_pendiente

`)

.eq(
    "activo",
    true
);



if(errorUsuarios)
throw errorUsuarios;








// =====================================
// RESUMEN POR TRABAJADOR DEL DIA
// =====================================

const resumenUsuarios = usuarios.map(usuario=>{


const facturasUsuario = facturas.filter(

factura =>

factura.usuario_id === usuario.id

);




const totalVendido = facturasUsuario.reduce(

(total,factura)=>{

    return total + Number(factura.valor || 0);

},

0

);




const entregado = Number(

usuario.dinero_entregado || 0

);





return {


id:usuario.id,


nombre:usuario.nombre,


totalVendido,


dineroEntregado:entregado,


saldoPendiente:

Math.max(

totalVendido - entregado,

0

)


};



});









// =====================================
// RESPUESTA
// =====================================

res.json({


fecha:hoy,


totalVentas,


totalEntregado,


totalClientes,



totalTrabajadores:

usuarios.length,



totalFacturas:

facturas.length,



resumenUsuarios,



ultimasFacturas:

facturas.slice(0,5)



});






}catch(error){



console.error(

"Error dashboard:",

error

);



res.status(500).json({

mensaje:error.message

});



}



};





module.exports={

obtenerDashboard

};