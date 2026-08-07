const Client = require("../models/Client");

const clienteController = {


// ============================
// OBTENER TODOS LOS CLIENTES
// ============================

async obtenerTodos(req,res){

    try{


        const {data,error} = await Client.obtenerTodos();



        if(error){

            return res.status(400).json({

                mensaje:"Error obteniendo clientes",
                error:error.message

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





// ============================
// OBTENER CLIENTE POR ID
// ============================

async obtenerPorId(req,res){

    try{


        const {id}=req.params;



        const {data,error}=await Client.obtenerPorId(id);



        if(error){


            return res.status(404).json({

                mensaje:"Cliente no encontrado"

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





// ============================
// CREAR CLIENTE
// ============================

async crear(req,res){

    try{


        const {

            nombre,
            telefono,
            direccion,
            dia

        } = req.body;





        if(!nombre || nombre.trim()===""){


            return res.status(400).json({

                mensaje:"El nombre del cliente es obligatorio"

            });


        }





        const nuevoCliente={


            nombre:nombre.trim(),


            telefono:
            telefono || null,


            direccion:
            direccion || null,


            dia:
            dia || null,


            activo:true


        };








        const {data,error}=await Client.crear(
            nuevoCliente
        );






        if(error){


            return res.status(400).json({

                mensaje:"No fue posible crear el cliente",

                error:error.message

            });


        }







        res.status(201).json({


            mensaje:"Cliente creado correctamente",

            cliente:data


        });







    }catch(error){


        res.status(500).json({

            mensaje:"Error del servidor",

            error:error.message

        });


    }

},






// ============================
// ACTUALIZAR CLIENTE
// ============================

async actualizar(req,res){

    try{


        const {id}=req.params;



        const {

            nombre,
            telefono,
            direccion,
            dia

        }=req.body;






        if(!nombre || nombre.trim()===""){


            return res.status(400).json({

                mensaje:"El nombre es obligatorio"

            });


        }







        const {data,error}=await Client.actualizar(

            id,

            {


                nombre:nombre.trim(),


                telefono:
                telefono || null,


                direccion:
                direccion || null,


                dia:
                dia || null


            }

        );







        if(error){


            return res.status(400).json({

                mensaje:"Error actualizando cliente",

                error:error.message

            });


        }







        res.json({


            mensaje:"Cliente actualizado correctamente",

            cliente:data


        });







    }catch(error){


        res.status(500).json({

            mensaje:"Error del servidor",

            error:error.message

        });


    }

},






// ============================
// ELIMINAR CLIENTE
// ============================

async eliminar(req,res){

    try{


        const {id}=req.params;





        const {error}=await Client.eliminar(id);






        if(error){


            return res.status(400).json({

                mensaje:"No fue posible eliminar cliente",

                error:error.message

            });


        }







        res.json({

            mensaje:"Cliente eliminado correctamente"

        });







    }catch(error){


        res.status(500).json({

            mensaje:"Error del servidor",

            error:error.message

        });


    }

}



};



module.exports = clienteController;