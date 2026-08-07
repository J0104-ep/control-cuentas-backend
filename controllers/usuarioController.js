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





        const {data,error}= await User.obtenerPorId(id);



        if(error){

            return res.status(400).json({

                mensaje:error.message

            });

        }



        if(!data){

            return res.status(404).json({

                mensaje:"Usuario no encontrado"

            });

        }



        res.json(data);




    }catch(error){


        console.error(error);


        res.status(500).json({

            mensaje:"Error del servidor",

            error:error.message

        });

    }

},






// =========================
// LOGIN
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






        const {data,error}=await User.crear(
            nuevoUsuario
        );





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


        let datos={
            ...req.body
        };





        if(datos.estado !== undefined){


            datos.activo =
            datos.estado === "Activo";


            delete datos.estado;


        }






        if(datos.total_ventas !== undefined){


            datos.total_ventas =
            Math.max(
                0,
                Number(datos.total_ventas)
            );


        }







        if(datos.dinero_entregado !== undefined){


            datos.dinero_entregado =
            Math.max(
                0,
                Number(datos.dinero_entregado)
            );


        }







        if(
            datos.total_ventas !== undefined &&
            datos.dinero_entregado !== undefined
        ){


            datos.saldo_pendiente =
            Math.max(

                0,

                datos.total_ventas -
                datos.dinero_entregado

            );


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


        console.error(error);


        res.status(500).json({

            mensaje:"Error del servidor",

            error:error.message

        });


    }


},








// =========================
// REGISTRAR ENTREGA
// =========================

async entregarDinero(req,res){


    try{


        const {id}=req.params;


        const {valor}=req.body;





        if(!valor){


            return res.status(400).json({

                mensaje:"Debe ingresar un valor"

            });


        }






        const valorNumero =
        Number(valor);





        if(valorNumero <= 0){


            return res.status(400).json({

                mensaje:"El valor debe ser mayor a cero"

            });


        }







        const resultado =
        await User.entregarDinero(

            id,

            valorNumero

        );







        if(resultado.error){


            return res.status(400).json({

                mensaje:resultado.error.message

            });


        }







        res.json({

            mensaje:"Dinero registrado correctamente",

            usuario:resultado.data

        });






    }catch(error){


        console.error(
            "Error entrega:",
            error
        );



        res.status(500).json({

            mensaje:"Error del servidor",

            error:error.message

        });


    }


}





};




module.exports = usuarioController;