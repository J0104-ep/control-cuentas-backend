const Client = require("../models/Client");


const clienteController = {


    // ============================
    // OBTENER TODAS LAS TIENDAS
    // ============================

    async obtenerTodos(req, res) {

        try {


            const { data, error } = await Client.obtenerTodos();


            if(error){

                return res.status(400).json({
                    mensaje:"Error obteniendo tiendas",
                    error:error.message
                });

            }


            res.json(data);



        } catch(error){


            res.status(500).json({

                mensaje:"Error del servidor",
                error:error.message

            });


        }

    },





    // ============================
    // OBTENER TIENDA POR ID
    // ============================


    async obtenerPorId(req,res){


        try{


            const {id}=req.params;



            const {data,error}=await Client.obtenerPorId(id);



            if(error){


                return res.status(404).json({

                    mensaje:"Tienda no encontrada"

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
    // CREAR NUEVA TIENDA
    // SOLO NOMBRE
    // ============================


    async crear(req,res){


        try{


            const {
                nombre
            } = req.body;




            if(!nombre || nombre.trim()===""){


                return res.status(400).json({

                    mensaje:"El nombre de la tienda es obligatorio"

                });


            }




            const nuevaTienda={


                nombre:nombre.trim(),

                telefono:null,

                direccion:null,

                activo:true


            };





            const {data,error}=await Client.crear(
                nuevaTienda
            );




            if(error){


                return res.status(400).json({

                    mensaje:"No fue posible crear la tienda",
                    error:error.message

                });


            }




            res.status(201).json({


                mensaje:"Tienda creada correctamente",

                tienda:data


            });






        }catch(error){



            res.status(500).json({

                mensaje:"Error del servidor",
                error:error.message

            });



        }


    },








    // ============================
    // ACTUALIZAR TIENDA
    // ============================


    async actualizar(req,res){


        try{


            const {id}=req.params;



            const {

                nombre

            }=req.body;




            if(!nombre || nombre.trim()===""){


                return res.status(400).json({

                    mensaje:"El nombre es obligatorio"

                });


            }






            const {data,error}=await Client.actualizar(

                id,

                {

                    nombre:nombre.trim()

                }

            );





            if(error){


                return res.status(400).json({

                    mensaje:"Error actualizando tienda",
                    error:error.message

                });


            }






            res.json({

                mensaje:"Tienda actualizada correctamente",

                tienda:data

            });






        }catch(error){


            res.status(500).json({

                mensaje:"Error del servidor",
                error:error.message

            });



        }


    },









    // ============================
    // ELIMINAR TIENDA
    // ============================


    async eliminar(req,res){


        try{


            const {id}=req.params;




            const {error}=await Client.eliminar(id);




            if(error){


                return res.status(400).json({

                    mensaje:"No fue posible eliminar la tienda",
                    error:error.message

                });


            }




            res.json({

                mensaje:"Tienda eliminada correctamente"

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