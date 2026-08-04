const User = require("../models/User");


const usuarioController = {



// =========================
// OBTENER TODOS LOS USUARIOS
// =========================

async obtenerTodos(req,res){

    try{


        const {data,error} = await User.obtenerTodos();



        if(error){

            return res.status(400).json({

                mensaje:error.message

            });

        }



        res.json(data);



    }catch(error){


        res.status(500).json({

            mensaje:"Error del servidor",

            error:error.message

        });


    }


},







// =========================
// OBTENER USUARIO POR ID
// =========================

async obtenerPorId(req,res){

    try{


        const {id}=req.params;



        if(!id){

            return res.status(400).json({

                mensaje:"El id es obligatorio"

            });

        }






        const respuesta = await User.obtenerPorId(id);



        if(respuesta.error){


            return res.status(400).json({

                mensaje:respuesta.error.message

            });


        }







        if(!respuesta.data){


            return res.status(404).json({

                mensaje:"Usuario no encontrado"

            });


        }







        res.json(respuesta.data);





    }catch(error){


        console.error(
            "Error obteniendo usuario:",
            error
        );


        res.status(500).json({

            mensaje:"Error del servidor",

            error:error.message

        });


    }


},







// =========================
// LOGIN POR NOMBRE
// =========================

async login(req,res){

    try{


        const {nombre}=req.body;



        if(!nombre){

            return res.status(400).json({

                mensaje:"El nombre es obligatorio"

            });

        }





        const {data,error}=await User.buscarPorNombre(nombre);





        if(error || !data){


            return res.status(404).json({

                mensaje:"Usuario no encontrado"

            });


        }






        res.json({

            mensaje:"Ingreso correcto",

            usuario:data

        });





    }catch(error){


        res.status(500).json({

            mensaje:"Error del servidor",

            error:error.message

        });


    }


},







// =========================
// CREAR USUARIO
// =========================

async crear(req,res){

    try{


        const {
            nombre,
            estado
        } = req.body;





        if(!nombre){

            return res.status(400).json({

                mensaje:"El nombre es obligatorio"

            });

        }






        const nuevoUsuario={


            nombre,


            activo:

            estado === "Inactivo"

            ?

            false

            :

            true,


            total_ventas:0,


            dinero_entregado:0,


            saldo_pendiente:0


        };







        const {data,error}=await User.crear(nuevoUsuario);






        if(error){

            return res.status(400).json({

                mensaje:error.message

            });

        }







        res.json({

            mensaje:"Usuario creado correctamente",

            usuario:data

        });







    }catch(error){


        res.status(500).json({

            mensaje:"Error del servidor",

            error:error.message

        });


    }


},







// =========================
// ACTUALIZAR USUARIO
// =========================

async actualizar(req,res){

    try{


        const {id}=req.params;



        const datos={

            ...req.body

        };





        if(datos.estado){


            datos.activo =
            datos.estado === "Activo";


            delete datos.estado;


        }







        const {data,error}=await User.actualizar(

            id,

            datos

        );






        if(error){


            return res.status(400).json({

                mensaje:error.message

            });


        }






        res.json({

            mensaje:"Usuario actualizado correctamente",

            usuario:data

        });






    }catch(error){


        res.status(500).json({

            mensaje:"Error del servidor",

            error:error.message

        });


    }


},







// =========================
// ELIMINAR USUARIO
// =========================

async eliminar(req,res){

    try{


        const {id}=req.params;



        const {error}=await User.eliminar(id);





        if(error){


            return res.status(400).json({

                mensaje:error.message

            });


        }






        res.json({

            mensaje:"Usuario eliminado correctamente"

        });






    }catch(error){


        res.status(500).json({

            mensaje:"Error del servidor",

            error:error.message

        });


    }


},







// =========================
// REGISTRAR DINERO ENTREGADO
// =========================

async entregarDinero(req,res){

    try{


        const {id}=req.params;


        const {valor}=req.body;






        if(!valor){


            return res.status(400).json({

                mensaje:"El valor es obligatorio"

            });


        }







        const {data,error}=await User.entregarDinero(

            id,

            valor

        );






        if(error){


            return res.status(400).json({

                mensaje:error.message

            });


        }






        res.json({

            mensaje:"Dinero registrado correctamente",

            usuario:data

        });






    }catch(error){


        res.status(500).json({

            mensaje:"Error del servidor",

            error:error.message

        });


    }


}



};


module.exports = usuarioController;