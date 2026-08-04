const supabase = require("../config/supabase");




// =====================================
// DASHBOARD GENERAL
// =====================================

const obtenerDashboard = async(req,res)=>{


try{



// ===============================
// TOTAL CLIENTES
// ===============================


const {count:totalClientes,error:errorClientes}=await supabase

.from("clientes")

.select("*",{count:"exact",head:true});



if(errorClientes)
throw errorClientes;







// ===============================
// OBTENER FACTURAS
// ===============================


const {data:facturas,error}=await supabase

.from("facturas")

.select(`

*,

clientes(nombre),

usuarios(nombre)

`)

.order(

"created_at",

{

ascending:false

}

);





if(error)
throw error;








// ===============================
// TOTAL VENDIDO GENERAL
// ===============================


const totalVentas = facturas.reduce(

(total,factura)=>{

return total + Number(factura.valor || 0);

},

0

);









// ===============================
// TOTAL USUARIOS
// ===============================


const {data:usuarios,error:errorUsuarios}=await supabase

.from("usuarios")

.select(`

id,

nombre,

total_ventas,

dinero_entregado,

saldo_pendiente

`)

.eq(

"activo",

true

);






if(errorUsuarios)
throw errorUsuarios;









// ===============================
// RESUMEN POR PERSONA
// ===============================


const resumenUsuarios = usuarios.map(usuario=>{


const facturasUsuario = facturas.filter(

factura=>

factura.usuario_id === usuario.id

);




const totalVendido = facturasUsuario.reduce(

(total,factura)=>

total + Number(factura.valor || 0),

0

);





const entregado = Number(

usuario.dinero_entregado || 0

);





return{


id:usuario.id,


nombre:usuario.nombre,


totalVendido,


dineroEntregado:entregado,


saldoPendiente:

totalVendido - entregado


};



});









// ===============================
// RESPUESTA
// ===============================


res.json({


totalVentas,


totalClientes,


totalUsuarios:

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