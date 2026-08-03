const supabase = require("../config/supabase");



// =====================================
// DASHBOARD JEFE
// =====================================

const obtenerDashboard = async(req,res)=>{


try{


const {count:totalClientes}=await supabase

.from("clientes")

.select("*",{count:"exact",head:true});






const {count:totalTrabajadores}=await supabase

.from("usuarios")

.select("*",{count:"exact",head:true})

.eq(
"rol",
"trabajador"
);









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







const totalVentas = facturas.reduce(

(total,factura)=>

total + Number(factura.valor),

0

);








res.json({


totalVentas,


totalClientes,


totalTrabajadores,


totalFacturas:
facturas.length,



ultimasFacturas:

facturas.slice(0,5)



});





}catch(error){


console.error(error);



res.status(500).json({

mensaje:error.message

});


}



};











// =====================================
// DASHBOARD TRABAJADOR
// =====================================


const obtenerDashboardTrabajador = async(req,res)=>{


try{


const {id}=req.params;





const hoy = new Date()

.toISOString()

.split("T")[0];









// ===============================
// FACTURAS DEL TRABAJADOR HOY
// ===============================


const {data:facturas,error}=await supabase


.from("facturas")


.select(`

*,

clientes(nombre),

usuarios(nombre)

`)


.eq(

"usuario_id",

id

)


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









// ===============================
// TOTAL VENDIDO HOY
// ===============================


const totalVentas = facturas.reduce(

(total,factura)=>

total + Number(factura.valor),

0

);









// ===============================
// DATOS FINANCIEROS TRABAJADOR
// ===============================


const {data:usuario,error:errorUsuario}=await supabase


.from("usuarios")


.select(`

total_ventas,

dinero_entregado,

saldo_pendiente

`)


.eq(

"id",

id

)


.single();







if(errorUsuario)
throw errorUsuario;









// Calcular pendiente real


const dineroEntregado =

Number(
usuario.dinero_entregado || 0
);





const saldoPendiente =

Number(totalVentas)

-

dineroEntregado;









// Actualizar valores del trabajador


await supabase

.from("usuarios")

.update({

total_ventas:totalVentas,

saldo_pendiente:saldoPendiente

})

.eq(

"id",

id

);









res.json({


totalVentas,



totalFacturas:

facturas.length,




dineroEntregado,



saldoPendiente,



ultimasFacturas:

facturas.slice(0,5)



});







}catch(error){


console.error(

"Error dashboard trabajador:",

error

);



res.status(500).json({

mensaje:error.message

});



}



};









module.exports={


obtenerDashboard,


obtenerDashboardTrabajador


};